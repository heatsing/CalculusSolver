import { NextResponse } from "next/server";
import { buildDeepSeekMessages, buildRepairMessages, callDeepSeek, estimateDeepSeekCost } from "@/lib/deepseek";
import { parseSolverAiResponse } from "@/lib/ai-response";
import { detectOperation, detectPrimaryVariable, normalizeInput, toMachineExpression } from "@/lib/math-parser";
import { computeLocalAnswer, isSpecializedCalculatorInput, verifyResult } from "@/lib/math-verifier";
import { checkResultConsistency } from "@/lib/result-consistency";
import { getClientKey, isRateLimited } from "@/lib/rate-limit";
import { readJsonRequest } from "@/lib/api-security";
import { validateMathInputComplexity } from "@/lib/math-security";
import { solveCache } from "@/lib/request-cache";
import { solveRequestSchema, solverResultSchema, type SolverResultResponse } from "@/lib/solver-schema";
import { generateRequestId } from "@/lib/utils";
import type { SolverResult } from "@/types/solver";

export const dynamic = "force-dynamic";
export const maxDuration = 45;

function createErrorResponse(
  code: string,
  message: string,
  requestId: string,
  status: number
): NextResponse {
  return NextResponse.json(
    {
      error: {
        code,
        message,
        requestId
      }
    },
    { status }
  );
}

function renumberSteps(steps: SolverResultResponse["steps"]): SolverResultResponse["steps"] {
  return steps.map((step, index) => ({
    ...step,
    number: index + 1
  }));
}

function mapSolverResultResponse(
  response: SolverResultResponse,
  localVerification: SolverResult["localVerification"],
  aiVerification: SolverResult["aiVerification"]
): SolverResult {
  return {
    operation: response.operation,
    interpretedProblem: response.interpreted_problem,
    interpretedLatex: response.interpreted_latex,
    answer: response.answer,
    answerLatex: response.answer_latex,
    answerType: response.answer_type,
    steps: response.steps.map((step) => ({
      number: step.number,
      title: step.title,
      explanation: step.explanation,
      rule: step.rule,
      latexBefore: step.latexBefore,
      latexAfter: step.latexAfter
    })),
    aiVerification,
    localVerification,
    graph: response.graph,
    machine: response.machine,
    warnings: response.warnings
  };
}

async function createLocalFallback(input: string, mode: string): Promise<SolverResultResponse> {
  const operation = detectOperation(input);
  const variable = detectPrimaryVariable(input);
  const specialist = isSpecializedCalculatorInput(input);
  const specialistLabel = /^solve the inequality/i.test(input) ? "inequality"
    : /^solve the system/i.test(input) ? "system of equations"
      : /^calculate the complex expression/i.test(input) ? "complex-number calculation"
        : /^find the asymptotes/i.test(input) ? "asymptote analysis"
          : /^evaluate the definite integral/i.test(input) ? "definite integral"
            : /^divide using long division/i.test(input) ? "long division"
              : /^apply the pythagorean theorem/i.test(input) ? "Pythagorean theorem calculation"
                : /^analyze the sequence/i.test(input) ? "sequence analysis"
                  : /^(?:find the sum of|sum\s)/i.test(input) ? "series sum"
                    : operation;
  const localAnswer = await computeLocalAnswer(input, operation, variable);
  let sourceExpression = normalizeInput(input);
  const prefixes: Partial<Record<string, RegExp>> = {
    derivative: /^(?:differentiate|find the derivative of|derivative(?: of)?)\s*/i,
    integral: /^(?:integrate|find the integral of|integral of|evaluate the definite integral)\s*/i,
    solve_equation: /^(?:solve|find [xy])\s*/i,
    factor: /^(?:factor|factorise)\s*/i,
    expand: /^expand\s*/i,
    simplify: /^(?:simplify|reduce)\s*/i,
    graph: /^(?:graph|plot|draw)\s*/i
  };
  if (prefixes[operation]) sourceExpression = sourceExpression.replace(prefixes[operation]!, "").trim();
  if (operation === "solve_system") sourceExpression = sourceExpression.replace(/^solve(?:\s+the\s+system(?:\s+of\s+equations)?)?\s*/i, "").trim();
  if (operation === "integral") sourceExpression = sourceExpression.replace(/\s*d[a-z]\s*$/i, "").trim();
  const definiteIntegral = operation === "integral"
    ? sourceExpression.match(/^(.+?)\s+from\s+([^\s]+)\s+to\s+([^\s]+)$/i)
    : null;
  if (definiteIntegral) sourceExpression = definiteIntegral[1].trim();
  let limitMatch: RegExpMatchArray | null = null;
  if (operation === "limit") {
    limitMatch = sourceExpression.match(/(?:evaluate\s+(?:the\s+)?)?limit(?:\s+of)?\s+(.+?)\s+(?:as\s+)?([a-z])\s*(?:approaches|->)\s*([^\s]+)/i);
    if (limitMatch) sourceExpression = limitMatch[1];
  }
  const machineSource = toMachineExpression(sourceExpression);
  const simplifyingFraction = operation === "simplify" && !specialist && sourceExpression.includes("/");
  const linearDenominator = simplifyingFraction && sourceExpression.match(/\/\s*\(\s*([a-z])\s*([+-])\s*(\d+(?:\.\d+)?)\s*\)\s*$/i);
  const restriction = linearDenominator
    ? `The original denominator must stay nonzero, so ${linearDenominator[1]} ≠ ${linearDenominator[2] === "+" ? "-" : ""}${linearDenominator[3]} even after cancellation.`
    : "Keep any value that makes an original denominator zero out of the domain.";
  const equationParts = operation === "solve_equation" ? machineSource.split("=") : [];
  const systemAssignments = operation === "solve_system"
    ? localAnswer.split(",").map((assignment) => assignment.trim()).filter(Boolean)
    : [];
  const solutions = operation === "solve_equation"
    ? localAnswer.split(",").map((value) => value.trim()).filter(Boolean)
    : systemAssignments.map((assignment) => assignment.split("=")[1]?.trim()).filter((value): value is string => Boolean(value));
  const systemVariables = systemAssignments.map((assignment) => assignment.split("=")[0]?.trim()).filter(Boolean);

  return {
    operation: operation as SolverResultResponse["operation"],
    interpreted_problem: input,
    interpreted_latex: (operation === "solve_system" ? sourceExpression : input).replace(/(?<!\\)%/g, "\\%"),
    answer: localAnswer,
    answer_latex: localAnswer.replace(/(?<!\\)%/g, "\\%"),
    answer_type: "exact",
    steps: [
      {
        number: 1,
        title: simplifyingFraction ? "Check the original denominator" : "Interpret the problem",
        explanation: simplifyingFraction ? restriction : `The input was interpreted as a ${specialistLabel} problem.`,
        rule: simplifyingFraction ? "Domain of a quotient" : "Operation detection",
        latexBefore: undefined,
        latexAfter: undefined
      },
      {
        number: 2,
        title: simplifyingFraction ? "Look for common factors" : "Compute locally",
        explanation: simplifyingFraction
          ? `Factor the numerator and denominator. Only matching factors can cancel. On the original domain the expression equals ${localAnswer}.`
          : `Using local symbolic computation, the result is ${localAnswer}.`,
        rule: specialist ? "Dedicated local math engine" : "Nerdamer / math.js",
        latexBefore: undefined,
        latexAfter: undefined
      }
    ],
    verification: {
      status: "uncertain",
      explanation: specialist
        ? "This result was produced by the dedicated local calculator."
        : "This fallback response was generated without AI because the DeepSeek API key is not configured."
    },
    graph: {
      available: operation === "graph" || (operation === "simplify" && !specialist),
      expression: simplifyingFraction ? machineSource : operation === "graph" || (operation === "simplify" && !specialist) ? localAnswer : null,
      variable: operation === "solve_system" ? systemVariables.join(",") : variable,
      domain: [-10, 10]
    },
    machine: {
      source_expression: operation !== "graph" ? machineSource : null,
      answer_expression: operation !== "graph" ? localAnswer.replace(/\s*\+\s*C\s*$/i, "") : null,
      variable: operation === "solve_system" ? systemVariables.join(",") : variable,
      equation_left: equationParts.length === 2 ? equationParts[0] : null,
      equation_right: equationParts.length === 2 ? equationParts[1] : null,
      solutions,
      lower_bound: definiteIntegral?.[2] ?? null,
      upper_bound: definiteIntegral?.[3] ?? null,
      limit_point: limitMatch?.[3]?.replace(/[+-]$/, "") ?? null,
      limit_direction: limitMatch?.[3]?.endsWith("+") ? "right" : limitMatch?.[3]?.endsWith("-") ? "left" : null
    },
    warnings: [specialist
      ? "Answer computed with the dedicated local calculator."
      : "AI unavailable. Results are generated locally and may be limited."]
  };
}

export async function POST(request: Request): Promise<NextResponse> {
  const requestId = generateRequestId();

  try {
    const bodyResult = await readJsonRequest(request);
    if (!bodyResult.ok) {
      return createErrorResponse(bodyResult.code, bodyResult.message, requestId, bodyResult.status);
    }

    if (isRateLimited(`solve:${getClientKey(request)}`, 20)) {
      return createErrorResponse("RATE_LIMITED", "Too many requests. Please slow down.", requestId, 429);
    }

    const parsedRequest = solveRequestSchema.safeParse(bodyResult.data);
    if (!parsedRequest.success) {
      const issues = parsedRequest.error.issues.map((issue) => issue.message).join("; ");
      return createErrorResponse("INVALID_REQUEST", issues, requestId, 400);
    }

    const { input, mode } = parsedRequest.data;
    const detectedOperation = detectOperation(input);
    const permitsLargeExponent = ["derivative", "integral", "limit"].includes(detectedOperation);
    const complexity = validateMathInputComplexity(input, {
      maxLength: 2000,
      maxExponent: permitsLargeExponent ? 10_000 : 512
    });
    if (!complexity.ok) {
      return createErrorResponse("INPUT_TOO_COMPLEX", complexity.message, requestId, 422);
    }

    const cacheKey = `${mode}:${input.trim()}`;
    const cached = solveCache.get(cacheKey);
    if (cached) {
      return NextResponse.json({
        status: "success",
        requestId,
        result: cached
      });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey || isSpecializedCalculatorInput(input)) {
      const fallback = await createLocalFallback(input, mode);
      const localVerification = await verifyResult(fallback);
      const consistencyWarnings = checkResultConsistency(fallback);
      const result = mapSolverResultResponse(
        {
          ...fallback,
          steps: renumberSteps(fallback.steps),
          warnings: [...fallback.warnings, ...consistencyWarnings]
        },
        localVerification,
        fallback.verification
      );
      return NextResponse.json({
        status: "success",
        requestId,
        result
      });
    }

    const messages = buildDeepSeekMessages({ input, mode });
    const deepseekResponse = await callDeepSeek(messages);

    const usage = (deepseekResponse as { usage?: { prompt_tokens?: number; completion_tokens?: number } }).usage;
    if (usage) {
      const cost = estimateDeepSeekCost(usage);
      console.info(
        `DeepSeek cost estimate: $${cost.estimatedCostUsd.toFixed(6)} (${cost.totalTokens} tokens)`
      );
    }

    const choices = (deepseekResponse as { choices?: Array<{ message?: { content?: string } }> }).choices;
    const content = choices?.[0]?.message?.content;
    if (!content) {
      return createErrorResponse("INVALID_AI_RESPONSE", "AI returned an empty response.", requestId, 502);
    }

    let parsedAiResult = parseSolverAiResponse(content);
    if (!parsedAiResult.success) {
      const repairResponse = await callDeepSeek(buildRepairMessages(content, parsedAiResult.error));
      const repairChoices = (repairResponse as { choices?: Array<{ message?: { content?: string } }> }).choices;
      const repairedContent = repairChoices?.[0]?.message?.content;
      if (!repairedContent) {
        return createErrorResponse("INVALID_AI_RESPONSE", "The solver returned an invalid response. Please try again.", requestId, 502);
      }
      parsedAiResult = parseSolverAiResponse(repairedContent);
      if (!parsedAiResult.success) {
        return createErrorResponse("INVALID_AI_RESPONSE", "The solver returned an invalid response. Please try again.", requestId, 502);
      }
    }

    const aiResult = parsedAiResult.data;
    const consistencyWarnings = checkResultConsistency(aiResult);
    const localVerification = await verifyResult(aiResult);

    const result = mapSolverResultResponse(
      {
        ...aiResult,
        steps: renumberSteps(aiResult.steps),
        warnings: [...aiResult.warnings, ...consistencyWarnings]
      },
      localVerification,
      aiResult.verification
    );

    solveCache.set(cacheKey, result);

    return NextResponse.json({
      status: "success",
      requestId,
      result
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      return createErrorResponse("SOLVE_TIMEOUT", "The request timed out. Please try again.", requestId, 504);
    }
    return createErrorResponse("SOLVE_FAILED", "We could not solve this problem. Please check the expression and try again.", requestId, 500);
  }
}
