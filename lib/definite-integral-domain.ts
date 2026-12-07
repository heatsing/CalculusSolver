import { parse, type MathNode } from "mathjs";

type Range = [number, number];
type Affine = { slope: number; offset: number };
export const boundedIntegralInput = /^(?:integrate|find the integral of|integral of|evaluate the definite integral)\s+(.+?)\s+from\s+([^\s]+)\s+to\s+([^\s]+)\s*$/i;

const unverified = "Unable to verify that this definite integral converges over the requested interval. Check the integrand's domain and any improper limits.";

function unwrap(node: MathNode): MathNode {
  return node.type === "ParenthesisNode" ? unwrap((node as MathNode & { content: MathNode }).content) : node;
}

function operator(node: MathNode) {
  return node.type === "OperatorNode" ? node as MathNode & { op: string; args: MathNode[] } : undefined;
}

function namedFunction(node: MathNode) {
  if (node.type !== "FunctionNode") return;
  const call = node as MathNode & { fn: MathNode & { name?: string }; args: MathNode[] };
  if (call.fn.type === "SymbolNode") return { name: call.fn.name, args: call.args };
}

function constant(raw: MathNode): number | undefined {
  const node = unwrap(raw);
  if (node.type === "ConstantNode") {
    const value = (node as MathNode & { value: unknown }).value;
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
  }
  if (node.type === "SymbolNode") {
    const { name } = node as MathNode & { name: string };
    return name === "pi" ? Math.PI : name === "e" ? Math.E : undefined;
  }
  const call = namedFunction(node);
  if (call?.args.length === 1 && call.name === "sqrt") {
    const arg = constant(call.args[0]);
    return arg !== undefined && arg >= 0 ? Math.sqrt(arg) : undefined;
  }
  const o = operator(node);
  if (!o) return;
  const a = constant(o.args[0]);
  const b = o.args.length === 2 ? constant(o.args[1]) : undefined;
  if (a === undefined) return;
  if (o.args.length === 1) return o.op === "-" ? -a : o.op === "+" ? a : undefined;
  if (b === undefined) return;
  const result = o.op === "+" ? a + b : o.op === "-" ? a - b : o.op === "*" ? a * b
    : o.op === "/" ? a / b : o.op === "^" ? a ** b : NaN;
  return Number.isFinite(result) ? result : undefined;
}

function affine(raw: MathNode, variable: string): Affine | undefined {
  const node = unwrap(raw);
  const c = constant(node);
  if (c !== undefined) return { slope: 0, offset: c };
  if (node.type === "SymbolNode" && (node as MathNode & { name: string }).name === variable) return { slope: 1, offset: 0 };
  const o = operator(node);
  if (!o) return;
  const [lhs, rhs] = o.args;
  const a = affine(lhs, variable);
  if (!a) return;
  if (!rhs) return o.op === "+" ? a : o.op === "-" ? { slope: -a.slope, offset: -a.offset } : undefined;
  const b = affine(rhs, variable);
  if (!b) return;
  if (o.op === "+" || o.op === "-") {
    const sign = o.op === "+" ? 1 : -1;
    return { slope: a.slope + sign * b.slope, offset: a.offset + sign * b.offset };
  }
  if (o.op === "*" && (a.slope === 0 || b.slope === 0)) {
    return { slope: a.slope * b.offset + b.slope * a.offset, offset: a.offset * b.offset };
  }
  if (o.op === "/" && b.slope === 0 && b.offset !== 0) return { slope: a.slope / b.offset, offset: a.offset / b.offset };
}

function range(raw: MathNode, variable: string, interval: Range): Range | undefined {
  const node = unwrap(raw);
  const a = affine(node, variable);
  const ordered = (...v: number[]): Range | undefined => v.every(Number.isFinite) ? [Math.min(...v), Math.max(...v)] : undefined;
  if (a) return ordered(a.slope * interval[0] + a.offset, a.slope * interval[1] + a.offset);
  const o = operator(node);
  if (o) {
    const l = range(o.args[0], variable, interval);
    if (!l) return;
    if (o.args.length === 1) return o.op === "-" ? [-l[1], -l[0]] : o.op === "+" ? l : undefined;
    if (o.op === "^") {
      const n = constant(o.args[1]);
      if (n === undefined || !Number.isInteger(n) || n < 0) return;
      if (n === 0) return [1, 1];
      const ends = [l[0] ** n, l[1] ** n];
      if (n % 2 === 0 && includesZero(l)) ends.push(0);
      return ordered(...ends);
    }
    const r = range(o.args[1], variable, interval);
    if (!r) return;
    if (o.op === "+") return ordered(l[0] + r[0], l[1] + r[1]);
    if (o.op === "-") return ordered(l[0] - r[1], l[1] - r[0]);
    if (o.op === "*") return ordered(...l.flatMap(x => r.map(y => x * y)));
    if (o.op === "/" && !includesZero(r)) return ordered(...l.flatMap(x => r.map(y => x / y)));
  }
  const call = namedFunction(node);
  if (call?.args.length === 1) {
    if (call.name === "sin" || call.name === "cos") return [-1, 1];
    const arg = range(call.args[0], variable, interval);
    if (arg && call.name === "exp") return ordered(Math.exp(arg[0]), Math.exp(arg[1]));
    if (arg && call.name === "sqrt" && arg[0] >= 0) return ordered(Math.sqrt(arg[0]), Math.sqrt(arg[1]));
  }
}

const includesZero = (r: Range) => r[0] <= 0 && r[1] >= 0;

/** Only a nonzero constant times a single affine power can be classified here. */
function affinePower(raw: MathNode, variable: string): { exponent: number; base: Affine; scale: number } | undefined {
  const node = unwrap(raw);
  const o = operator(node);
  if (o && o.args.length === 1 && (o.op === "-" || o.op === "+")) {
    const p = affinePower(o.args[0], variable);
    if (p) return { ...p, scale: o.op === "-" ? -p.scale : p.scale };
  }
  if (o && o.args.length === 2) {
    const [left, right] = o.args;
    const lc = constant(left);
    const rc = constant(right);
    if (o.op === "*" || o.op === "/") {
      if (lc !== undefined) {
        const p = affinePower(right, variable);
        if (p) return o.op === "*" ? { ...p, scale: lc * p.scale }
          : { ...p, scale: lc / p.scale, exponent: -p.exponent };
      }
      if (rc !== undefined && (o.op !== "/" || rc !== 0)) {
        const p = affinePower(left, variable);
        if (p) return { ...p, scale: o.op === "*" ? p.scale * rc : p.scale / rc };
      }
    }
    if (o.op === "^" && rc !== undefined) {
      const base = affine(left, variable);
      if (base?.slope) return { exponent: rc, base, scale: 1 };
    }
  }
  const call = namedFunction(node);
  if (call?.name === "sqrt" && call.args.length === 1) {
    const base = affine(call.args[0], variable);
    if (base?.slope) return { exponent: 0.5, base, scale: 1 };
  }
  const base = affine(node, variable);
  if (base?.slope) return { exponent: 1, base, scale: 1 };
}

export function definiteIntegralDomainError(target: string, variable: string, lower: string, upper: string): string | undefined {
  try {
    const lo = constant(parse(lower));
    const hi = constant(parse(upper));
    if (lo === undefined || hi === undefined) return unverified;
    const interval: Range = [Math.min(lo, hi), Math.max(lo, hi)];
    const root = parse(target);
    const pure = affinePower(root, variable);
    if (pure && interval[0] < interval[1] && pure.scale !== 0 && Number.isFinite(pure.scale)) {
      const { slope, offset } = pure.base;
      const point = -offset / slope;
      if (Number.isFinite(point) && point >= interval[0] && point <= interval[1]) {
        const nonnegative = point === (slope > 0 ? interval[0] : interval[1]);
        if (pure.exponent <= -1 && (Number.isInteger(pure.exponent) || nonnegative)) {
          return "This improper integral diverges: the integrand has a non-integrable singularity in the interval.";
        }
        if (nonnegative && pure.exponent === -0.5) return;
      }
    }
    // Check the original syntax before the symbolic engine can cancel a factor.
    // Enclosures follow the whole interval, rather than missing a pole between samples.
    let uncertain = false;
    root.traverse(raw => {
      const o = operator(raw);
      if (o && o.args.length === 2 && (o.op === "/" || o.op === "^")) {
        const e = o.op === "^" ? constant(o.args[1]) : undefined;
        if (o.op === "^" && e !== undefined && Number.isInteger(e) && e >= 0) return;
        const r = range(o.args[o.op === "/" ? 1 : 0], variable, interval);
        if (!r || (o.op === "/" ? includesZero(r)
          : e !== undefined && Number.isInteger(e) ? includesZero(r)
          : e !== undefined && e > 0 ? r[0] < 0 : r[0] <= 0)) uncertain = true;
      }
      const call = namedFunction(raw);
      if (call && ["tan", "sec", "cot", "csc"].includes(call.name ?? "") && call.args.length === 1) {
        const r = range(call.args[0], variable, interval);
        const phase = call.name === "tan" || call.name === "sec" ? Math.PI / 2 : 0;
        if (!r || Math.ceil((r[0] - phase) / Math.PI) <= Math.floor((r[1] - phase) / Math.PI)) uncertain = true;
      }
      if (call && ["sqrt", "log", "ln", "log10", "log2"].includes(call.name ?? "") && call.args.length) {
        const r = range(call.args[0], variable, interval);
        if (!r || (call.name === "sqrt" ? r[0] < 0 : r[0] <= 0)) uncertain = true;
      }
    });
    return uncertain ? unverified : undefined;
  } catch {
    return unverified;
  }
}
