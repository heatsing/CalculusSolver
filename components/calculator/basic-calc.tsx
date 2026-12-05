"use client";

import { useEffect, useState, useRef, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { compile, format } from "./desk/engine";
import styles from "./basic-calc.module.css";

const ScientificDesk = dynamic(
  () => import("./scientific-desk").then((m) => m.ScientificDesk),
  {
    loading: () => <p role="status">Opening scientific calculator…</p>,
  },
);
const keys = [
  "C",
  "√",
  "÷",
  "×",
  "7",
  "8",
  "9",
  "−",
  "4",
  "5",
  "6",
  "+",
  "1",
  "2",
  "3",
  "=",
  "0",
  ".",
];
const operators = ["+", "−", "×", "÷"];
const initialCode = "A = 12\nB = 5\nsqrt(A^2 + B^2)";

const expressionExamples = [
  { label: "Order of operations", source: "(2 + 3) * 4" },
  { label: "15% of 80", source: "80 * 15%" },
  { label: "Right triangle hypotenuse", source: "sqrt(3^2 + 4^2)" },
];
const worksheetExamples = [
  { label: "Right triangle sides", source: initialCode },
  { label: "Floor area in square metres", source: "A = 4.2\nB = 3.6\nA * B" },
  { label: "Apply a 15% discount", source: "A = 80\nB = 0.15\nA * (1 - B)" },
];

function runWorksheet(source: string, previous: number) {
  const registers: Record<string, number> = {};
  const output: string[] = [];
  let ans = previous;
  const lines = source.split(/\r?\n/);
  if (lines.length > 100) throw Error("Use up to 100 lines per worksheet.");
  for (const [i, raw] of lines.entries()) {
    const line = raw.trim();
    if (!line) continue;
    try {
      const assignment = /^([A-FXY])\s*=\s*(.+)$/.exec(line);
      ans = compile(assignment?.[2] ?? line)({ angle: "DEG", ans, registers });
      if (assignment)
        registers[
          assignment[1] === "E" ? "reg_e" : assignment[1].toLowerCase()
        ] = ans;
      output.push((assignment ? assignment[1] + " = " : "") + format(ans));
    } catch (error) {
      throw Error(
        "Line " +
          (i + 1) +
          ": " +
          (error instanceof Error ? error.message : "Invalid expression."),
      );
    }
  }
  if (!output.length) throw Error("Enter at least one expression.");
  return { output: output.join("\n"), ans };
}

export function BasicCalc() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [scientific, setScientific] = useState(false);
  const [codeMode, setCodeMode] = useState(false);
  const [expr, setExpr] = useState("");
  const [last, setLast] = useState(0);
  const [done, setDone] = useState(false);
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const expressionInput = useRef<HTMLInputElement>(null);
  const worksheetInput = useRef<HTMLTextAreaElement>(null);

  function loadExample(source: string) {
    setError("");
    if (codeMode) {
      setCode(source);
      setOutput("");
      worksheetInput.current?.focus();
    } else {
      setExpr(source);
      setDone(false);
      expressionInput.current?.focus();
    }
  }

  function run() {
    try {
      if (codeMode) {
        const value = runWorksheet(code, last);
        setLast(value.ans);
        setOutput(value.output);
      } else {
        const source = expr || "0";
        const balance = Array.from(source).reduce(
          (n, c) => n + (c === "(" ? 1 : c === ")" ? -1 : 0),
          0,
        );
        const closed = source + ")".repeat(Math.max(0, balance));
        const value = compile(closed)({ angle: "DEG", ans: last });
        setExpr(closed);
        setLast(value);
        setDone(true);
      }
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Check the expression.");
    }
  }
  function press(key: string) {
    setError("");
    if (key === "C") {
      setExpr("");
      setDone(false);
      return;
    }
    if (key === "=") {
      run();
      return;
    }
    if (key === "√") {
      const value = done ? String(last) : expr;
      if (value && !/[+−×÷*/^(\-]$/.test(value)) {
        try {
          const root = compile("sqrt(" + value + ")")({
            angle: "DEG",
            ans: last,
          });
          setExpr("sqrt(" + value + ")");
          setLast(root);
          setDone(true);
        } catch (err) {
          setError(err instanceof Error ? err.message : "Invalid square root.");
        }
      } else {
        setExpr(value + "sqrt(");
        setDone(false);
      }
      return;
    }
    const start = done ? (operators.includes(key) ? String(last) : "") : expr;
    if (start.length >= 300) return;
    setExpr(start + key);
    setDone(false);
  }
  function onBasicKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === "=") {
      e.preventDefault();
      run();
    }
    if (e.key === "Escape") {
      e.preventDefault();
      press("C");
    }
    if (done && !e.ctrlKey && !e.metaKey && /^[\d.()+*/^%-]$/.test(e.key)) {
      e.preventDefault();
      const op = ["+", "-", "*", "/", "^", "%"].includes(e.key);
      setExpr((op ? String(last) : "") + e.key);
      setDone(false);
      setError("");
    }
  }
  return (
    <fieldset disabled={!ready} aria-busy={!ready} aria-label="CalcSolver workspace" className={styles.workspace}>
      <noscript>Enable JavaScript to use the keypad.</noscript>
      <div className={styles.switches} role="group" aria-label="Calculator layout">
        <button
          type="button"
          aria-pressed={!scientific}
          onClick={() => setScientific(false)}
        >
          Basic
        </button>
        <button
          type="button"
          aria-pressed={scientific}
          onClick={() => setScientific(true)}
        >
          Scientific
        </button>
      </div>
      {scientific ? (
        <ScientificDesk />
      ) : (
        <div className={styles.workbench}>
          <div className={styles.device}>
            <div className={styles.top}>
              <span>CalcSolver</span>
              <button
                type="button"
                role="switch"
                aria-checked={codeMode}
                className={styles.toggle}
                onClick={() => {
                  setCodeMode(!codeMode);
                  setError("");
                }}
              >
                Code Mode <i aria-hidden="true" />
              </button>
            </div>
            {codeMode ? (
              <div className={styles.code}>
                <label htmlFor="calc-lines">Math expressions</label>
                <textarea
                  ref={worksheetInput}
                  id="calc-lines"
                  rows={6}
                  value={code}
                  spellCheck={false}
                  maxLength={5000}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setOutput("");
                    setError("");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                      e.preventDefault();
                      run();
                    }
                  }}
                />
                <p>
                  One expression per line. Assign A–F, X or Y. Ans recalls the
                  previous line. Angles use degrees.
                </p>
                <button type="button" onClick={run}>
                  Run expressions
                </button>
                {output && !error && (
                  <output aria-label="Worksheet results" aria-live="polite">
                    {output}
                  </output>
                )}
              </div>
            ) : (
              <>
                <div className={styles.lcd}>
                  <label className="sr-only" htmlFor="calc-basic-expression">
                    Basic expression
                  </label>
                  <input
                    ref={expressionInput}
                    id="calc-basic-expression"
                    value={expr}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="0"
                    maxLength={300}
                    onChange={(e) => {
                      setExpr(e.target.value);
                      setDone(false);
                      setError("");
                    }}
                    onKeyDown={onBasicKey}
                  />
                  {done && (
                    <output aria-label="Basic result" aria-live="polite">
                      {format(last)}
                    </output>
                  )}
                </div>
                <div className={styles.keys}>
                  {keys.map((key) => (
                    <button
                      key={key}
                      type="button"
                      data-key={key}
                      onClick={() => press(key)}
                    >
                      {key}
                    </button>
                  ))}
                </div>
              </>
            )}
            {error && (
              <p role="alert" className={styles.error}>
                {error}
              </p>
            )}
          </div>
          <section className={styles.examples} aria-labelledby="calcsolver-examples-title">
            <h2 id="calcsolver-examples-title">{codeMode ? "Try a worksheet" : "Try an expression"}</h2>
            <p>{codeMode ? "Load a worksheet, edit the values, then select Run expressions." : "Load an example, then press = or Enter to calculate."}</p>
            <ul>
              {(codeMode ? worksheetExamples : expressionExamples).map(({ label, source }) => (
                <li key={label}>
                  <button type="button" onClick={() => loadExample(source)}>
                    <span>{label}</span>
                    <code>{source}</code>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </fieldset>
  );
}
