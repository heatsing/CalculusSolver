/**
 * calculator-engine.ts — Real evaluation engine for the online calculator.
 *
 * Supports four input shapes produced by the calculator button grid:
 *   1. derivative(expr, var)        -> symbolic derivative (nerdamer)
 *   2. integrate(expr, var)         -> symbolic integral   (nerdamer)
 *   3. limit(expr, var->value)      -> numeric limit estimate (mathjs)
 *   4. plain expression / function  -> numeric value       (mathjs)
 *
 * Fallbacks: when mathjs cannot evaluate an expression (e.g. it contains
 * a free variable), nerdamer is tried for symbolic simplification.
 *
 * nerdamer is loaded lazily (dynamic import) to keep the initial bundle
 * small and to match the pattern used in lib/math-verifier.ts.
 */
import { evaluate, format as mathjsFormat } from "mathjs";
import type nerdamerType from "nerdamer";
import { toMachineExpression, normalizeInput } from "./math-parser";
import { assertMathInputComplexity } from "./math-security";
import { definiteIntegralDomainError } from "./definite-integral-domain";

let nerdamerModule: typeof nerdamerType | null = null;

async function loadNerdamer(): Promise<typeof nerdamerType> {
  if (!nerdamerModule) {
    await import("nerdamer/Algebra");
    await import("nerdamer/Calculus");
    await import("nerdamer/Solve");
    nerdamerModule = (await import("nerdamer")).default;
  }
  return nerdamerModule;
}

export type CalcKind = "numeric" | "derivative" | "integral" | "limit" | "series" | "simplify";

export interface CalcResult {
  ok: boolean;
  kind?: CalcKind;
  /** Human-readable result, e.g. "2*x" or "14" or "≈ 4" */
  value: string;
  /** LaTeX representation of the result (optional, for symbolic results) */
  latex?: string;
  error?: string;
}

/**
 * Extract the inner argument of `fnName(...)`. Returns null if `expr` is not
 * a call to `fnName`.
 */
function extractCallArg(expr: string, fnName: string): string | null {
  const prefix = fnName + "(";
  if (!expr.startsWith(prefix)) return null;
  if (!expr.endsWith(")")) return null;
  return expr.slice(prefix.length, -1);
}

/**
 * Split "target, var" by the LAST comma, so targets containing commas
 * (e.g. `log(x,10)`) are preserved. `var` must be a single letter.
 */
function splitTargetVar(args: string, defaultVar = "x"): { target: string; variable: string } {
  const idx = args.lastIndexOf(",");
  if (idx === -1) return { target: args.trim(), variable: defaultVar };
  const target = args.slice(0, idx).trim();
  const variable = args.slice(idx + 1).trim();
  if (!/^[a-zA-Z]$/.test(variable)) return { target: args.trim(), variable: defaultVar };
  return { target, variable };
}

function splitTopLevelArgs(args: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < args.length; index += 1) {
    const character = args[index];
    if (character === "(" || character === "[") depth += 1;
    if (character === ")" || character === "]") depth -= 1;
    if (character === "," && depth === 0) {
      parts.push(args.slice(start, index).trim());
      start = index + 1;
    }
  }
  parts.push(args.slice(start).trim());
  return parts;
}

function formatValue(v: unknown): string {
  if (typeof v === "number") {
    if (Number.isNaN(v)) return "NaN";
    if (!Number.isFinite(v)) return v > 0 ? "∞" : "-∞";
    if (Number.isInteger(v)) return String(v);
    // Trim trailing zeros, keep up to 10 significant digits
    return mathjsFormat(v, { precision: 10 }).replace(/\.?0+$/, "");
  }
  if (typeof v === "boolean") return String(v);
  if (v === null || v === undefined) return "";
  // mathjs may return complex numbers, fractions, units, etc.
  if (typeof v === "object" && v !== null && "toString" in v) {
    return String(v);
  }
  return String(v);
}

function safeToTeX(result: { toString(): string }): string | undefined {
  const anyResult = result as { toTeX?: () => string };
  try {
    return anyResult.toTeX?.();
  } catch {
    return undefined;
  }
}

function errorMessage(e: unknown, fallback: string): string {
  if (e instanceof Error && e.message) {
    // Keep messages short and user-friendly
    const msg = e.message.split("\n")[0].trim();
    return msg || fallback;
  }
  return fallback;
}

/**
 * Evaluate a calculator input string and return a structured result.
 * Always resolves (never throws) — failures are reported via `ok: false`.
 */
export async function evaluateExpression(input: string): Promise<CalcResult> {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, value: "", error: "Please enter an expression" };

  try {
    const permitsLargeExponent = /^(?:derivative|integrate|limit)\(/i.test(trimmed);
    assertMathInputComplexity(trimmed, {
      maxLength: 500,
      maxOperators: 128,
      maxExponent: permitsLargeExponent ? 10_000 : 512
    });
  } catch (error) {
    return {
      ok: false,
      value: "",
      error: error instanceof Error ? error.message : "Expression is too complex"
    };
  }

  // Normalize: insert implicit multiplication, convert unicode, strip spaces.
  let expr: string;
  try {
    expr = toMachineExpression(trimmed);
  } catch {
    expr = normalizeInput(trimmed).replace(/\s+/g, "");
  }

  // 1. Derivative: derivative(expr, var)
  const derivArg = extractCallArg(expr, "derivative");
  if (derivArg !== null) {
    try {
      const nerdamer = await loadNerdamer();
      const { target, variable } = splitTargetVar(derivArg, "x");
      const result = nerdamer.diff(target, variable);
      return {
        ok: true,
        kind: "derivative",
        value: result.toString(),
        latex: safeToTeX(result),
      };
    } catch (e) {
      return { ok: false, value: "", error: errorMessage(e, "Could not compute derivative") };
    }
  }

  // 2. Integral: integrate(expr, var)
  const integArg = extractCallArg(expr, "integrate");
  if (integArg !== null) {
    try {
      const nerdamer = await loadNerdamer();
      const { target, variable } = splitTargetVar(integArg, "x");
      const result = nerdamer.integrate(target, variable);
      return {
        ok: true,
        kind: "integral",
        value: result.toString(),
        latex: safeToTeX(result),
      };
    } catch (e) {
      return { ok: false, value: "", error: errorMessage(e, "Could not compute integral") };
    }
  }

  const rawDefint = extractCallArg(expr, "defint");
  const definiteArg = rawDefint ?? extractCallArg(expr, "definiteIntegral");
  if (definiteArg !== null) {
    try {
      const parts = splitTopLevelArgs(definiteArg);
      const [target, variable, lower, upper] = rawDefint === null
        ? parts : [parts[0], parts[3] ?? "x", parts[1], parts[2]];
      if (parts.length > 4 || !target || !lower || !upper || !/^[a-zA-Z]$/.test(variable ?? "")) {
        throw new Error("Definite integral requires an expression, a variable, and two bounds");
      }
      const domainError = definiteIntegralDomainError(target, variable, lower, upper);
      if (domainError) return { ok: false, value: "", error: domainError };
      const nerdamer = await loadNerdamer();
      const result = nerdamer(`defint(${target},${lower},${upper},${variable})`);
      return { ok: true, kind: "integral", value: result.toString(), latex: safeToTeX(result) };
    } catch (error) {
      return { ok: false, value: "", error: errorMessage(error, "Could not compute definite integral") };
    }
  }

  // 3. Limit: limit(expr, var->value)
  const limitArg = extractCallArg(expr, "limit");
  if (limitArg !== null) {
    return await evalLimit(limitArg);
  }

  // 4. Infinite series: series(expr, variable)
  const seriesArg = extractCallArg(expr, "series");
  if (seriesArg !== null) {
    try {
      const nerdamer = await loadNerdamer();
      const { target, variable } = splitTargetVar(seriesArg, "n");
      const compactTarget = target.replace(/\s+/g, "").replace(/\*\*/g, "^");
      if (compactTarget === `1/${variable}^2` || compactTarget === `${variable}^(-2)`) {
        return {
          ok: true,
          kind: "series",
          value: "pi^2/6",
          latex: "\\frac{\\pi^2}{6}"
        };
      }
      const result = nerdamer(`sum(${target},${variable},1,infinity)`);
      return {
        ok: true,
        kind: "series",
        value: result.toString(),
        latex: safeToTeX(result)
      };
    } catch (e) {
      return { ok: false, value: "", error: errorMessage(e, "Could not compute series") };
    }
  }

  // 5. Plain numeric / function expression
  try {
    const value = evaluate(expr);
    const str = formatValue(value);
    if (str === "" || str === "undefined") {
      return await symbolicSimplify(expr);
    }
    return { ok: true, kind: "numeric", value: str, latex: str };
  } catch {
    // mathjs failed (likely a free variable) — try nerdamer symbolic simplify.
    return await symbolicSimplify(expr);
  }
}

async function symbolicSimplify(expr: string): Promise<CalcResult> {
  try {
    const nerdamer = await loadNerdamer();
    const result = nerdamer(expr);
    return {
      ok: true,
      kind: "simplify",
      value: result.toString(),
      latex: safeToTeX(result),
    };
  } catch (e) {
    return { ok: false, value: "", error: errorMessage(e, "Could not evaluate expression") };
  }
}

async function evalLimit(args: string): Promise<CalcResult> {
  const m = args.match(/^(.+),\s*([a-zA-Z])\s*->\s*(.+)$/);
  if (!m) {
    return {
      ok: false,
      value: "",
      error: "Limit format: limit(expr, x->value)",
    };
  }
  const [, target, variable, rawValue] = m;
  const direction = rawValue.endsWith("+") ? "right" : rawValue.endsWith("-") ? "left" : "both";
  const valueStr = direction === "both" ? rawValue : rawValue.slice(0, -1);
  try {
    if (direction === "both") try {
      const nerdamer = await loadNerdamer();
      const symbolic = (nerdamer as unknown as {
        limit: (expression: string, variable: string, value: string) => ReturnType<typeof nerdamer>;
      }).limit(target, variable, valueStr);
      const symbolicValue = symbolic.toString();
      if (symbolicValue && !symbolicValue.includes("limit(")) {
        return {
          ok: true,
          kind: "limit",
          value: symbolicValue,
          latex: safeToTeX(symbolic)
        };
      }
    } catch {
      // Fall back to numeric estimation for unsupported symbolic limits.
    }

    const val = evaluate(valueStr);
    if (typeof val !== "number" || Number.isNaN(val)) {
      return { ok: false, value: "", error: "Limit target must be a number" };
    }

    // Try direct substitution first for an ordinary two-sided limit.
    if (direction === "both") try {
      const direct = evaluate(target, { [variable]: val });
      if (typeof direct === "number" && Number.isFinite(direct)) {
        return {
          ok: true,
          kind: "limit",
          value: `≈ ${formatValue(direct)}`,
          latex: formatValue(direct),
        };
      }
    } catch {
      // Direct substitution failed (e.g. 0/0); fall through to estimation.
    }

    if (direction !== "both") {
      const epsilon = Math.max(1e-7, Math.abs(val) * 1e-7);
      const samplePoint = direction === "left" ? val - epsilon : val + epsilon;
      const directed = evaluate(target, { [variable]: samplePoint });
      if (typeof directed !== "number" || Number.isNaN(directed)) {
        return { ok: false, value: "", error: "Could not evaluate this one-sided limit" };
      }
      const value = Math.abs(directed) > 100_000 ? (directed > 0 ? "Infinity" : "-Infinity") : `≈ ${formatValue(directed)}`;
      return { ok: true, kind: "limit", value, latex: value.replace("≈", "\\approx") };
    }

    // Numeric estimation via left/right approach.
    const eps = 1e-6;
    const left = evaluate(target, { [variable]: val - eps });
    const right = evaluate(target, { [variable]: val + eps });
    if (
      typeof left === "number" &&
      typeof right === "number" &&
      Number.isFinite(left) &&
      Number.isFinite(right)
    ) {
      const avg = (left + right) / 2;
      return {
        ok: true,
        kind: "limit",
        value: `≈ ${formatValue(avg)}`,
        latex: formatValue(avg),
      };
    }

    return {
      ok: false,
      value: "",
      error: "Could not compute this limit — try Solve step-by-step",
    };
  } catch (e) {
    return { ok: false, value: "", error: errorMessage(e, "Could not compute limit") };
  }
}

/** Human-readable label for each result kind, for the result panel. */
export function kindLabel(kind?: CalcKind): string {
  switch (kind) {
    case "derivative":
      return "Derivative";
    case "integral":
      return "Integral";
    case "limit":
      return "Limit";
    case "series":
      return "Series";
    case "simplify":
      return "Simplified";
    case "numeric":
      return "Result";
    default:
      return "Result";
  }
}
