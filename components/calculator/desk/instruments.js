import { compile, format } from "./engine";

const field = (label, value, options) => ({ label, value, options });
const choice = (label, options) => field(label, options[0], options);

export const extraTools = {
  matrix: {
    title: "Matrix",
    fields: [
      choice("Operation", [
        "Determinant",
        "Inverse",
        "Transpose",
        "A + B",
        "A × B",
      ]),
      field("Matrix A", "[[1,2],[3,4]]"),
      field("Matrix B", "[[2,0],[0,2]]"),
    ],
  },
  vector: {
    title: "Vector",
    fields: [
      choice("Operation", [
        "Dot product",
        "Cross product",
        "Magnitude",
        "A + B",
        "A − B",
      ]),
      field("Vector A", "[1,2,3]"),
      field("Vector B", "[4,5,6]"),
    ],
  },
  complex: {
    title: "Complex numbers",
    fields: [field("Expression in i", "(3+4i)*(2-i)")],
  },
  base: {
    title: "Number bases",
    fields: [
      choice("Input base", ["Decimal", "Binary", "Octal", "Hexadecimal"]),
      field("Integer", "255"),
    ],
  },
  counting: {
    title: "Permutations & combinations",
    fields: [
      choice("Operation", ["nCr", "nPr"]),
      field("n", "5"),
      field("r", "2"),
    ],
  },
  coords: {
    title: "Polar & rectangular",
    fields: [
      choice("Direction", ["Rectangular to polar", "Polar to rectangular"]),
      field("x or radius", "3"),
      field("y or angle", "4"),
    ],
  },
  dms: {
    title: "Degrees, minutes, seconds",
    fields: [
      choice("Direction", ["Decimal to DMS", "DMS to decimal"]),
      field("Degrees or decimal degrees", "30.5"),
      field("Minutes", "0"),
      field("Seconds", "0"),
    ],
  },
  sum: {
    title: "Finite sums & products",
    fields: [
      choice("Operation", ["Sum (Σ)", "Product (Π)"]),
      field("Term in x", "x^2"),
      field("First integer", "1"),
      field("Last integer", "5"),
    ],
  },
  root: {
    title: "Solve f(x) = 0",
    fields: [
      field("Function f(x)", "x^2 - 2"),
      field("Left endpoint", "0"),
      field("Right endpoint", "2"),
    ],
  },
  calc: {
    title: "Evaluate at x",
    fields: [field("Function f(x)", "2x^2+1"), field("Value of x", "3")],
  },
  logbase: {
    title: "Logarithm & nth root",
    fields: [
      choice("Operation", ["Logarithm", "Nth root"]),
      field("Argument", "8"),
      field("Base or root index", "2"),
    ],
  },
  factors: {
    title: "Prime factors",
    fields: [field("Positive integer", "360")],
  },
  random: {
    title: "Random number",
    fields: [
      choice("Distribution", ["Integer (inclusive)", "Decimal [0, 1)"]),
      field("Minimum integer", "1"),
      field("Maximum integer", "6"),
    ],
  },
  hyperbolic: {
    title: "Hyperbolic functions",
    fields: [
      choice("Function", ["sinh", "cosh", "tanh", "asinh", "acosh", "atanh"]),
      field("Argument", "1"),
    ],
  },
  stats: {
    title: "Statistics",
    fields: [field("Values separated by commas or spaces", "2, 4, 6, 8")],
  },
  fraction: {
    title: "Fractions",
    fields: [field("Numerator", "7"), field("Denominator", "3")],
  },
};
const bases = { Binary: 2, Octal: 8, Decimal: 10, Hexadecimal: 16 };
function requireValue(test, message) {
  if (!test) throw Error(message);
}
function numericList(text, matrix) {
  let values;
  try {
    values = JSON.parse(text);
  } catch {
    throw Error("Use bracket notation, such as [1,2,3] or [[1,2],[3,4]].");
  }
  const row = (x) =>
    Array.isArray(x) &&
    x.length > 0 &&
    x.length <= 12 &&
    x.every(Number.isFinite);
  if (!matrix) {
    requireValue(row(values), "Use a vector of 1–12 finite numbers.");
    return values;
  }
  requireValue(
    Array.isArray(values) &&
      values.length > 0 &&
      values.length <= 12 &&
      values.every((r) => row(r) && r.length === values[0].length),
    "Use a rectangular matrix up to 12 × 12.",
  );
  return values;
}
function integer(value) {
  requireValue(Number.isSafeInteger(value), "Enter a safe whole number.");
  return value;
}
function combination(n, r, permutation) {
  requireValue(
    n >= 0 && r >= 0 && r <= n && n <= 1000,
    "Use integers with 0 ≤ r ≤ n ≤ 1000.",
  );
  let result = 1n;
  const k = permutation ? r : Math.min(r, n - r);
  for (let i = 1; i <= k; i++)
    result = permutation
      ? result * BigInt(n - i + 1)
      : (result * BigInt(n - i + 1)) / BigInt(i);
  return result.toString();
}
export async function computeTool(key, values, state) {
  const [a, b, c, d] = values;
  const val = (s) =>
    compile(
      s,
      Object.keys(state.registers || {}),
    )({ ...state, ...state.registers });
  const fx = (s) => {
    const fn = compile(s, ["x", ...Object.keys(state.registers || {})]);
    return (x) => fn({ ...state, ...state.registers, x });
  };
  const F = (n) => {
    requireValue(
      Number.isFinite(n),
      "The result is outside the supported range.",
    );
    return format(n);
  };
  const unit =
    state.angle === "DEG"
      ? Math.PI / 180
      : state.angle === "GRAD"
        ? Math.PI / 200
        : 1;
  switch (key) {
    case "matrix":
    case "vector":
    case "complex": {
      const math = await import("mathjs");
      if (key === "complex") {
        requireValue(
          a.length > 0 && a.length <= 200,
          "Enter an expression of up to 200 characters.",
        );
        const tree = math.parse(a);
        const names = new Set([
          "i",
          "e",
          "pi",
          "sqrt",
          "abs",
          "conj",
          "arg",
          "re",
          "im",
          "exp",
          "log",
          "sin",
          "cos",
          "tan",
        ]);
        tree.traverse((n) => {
          if (n.isOperatorNode)
            requireValue(
              ["+", "-", "*", "/", "^"].includes(n.op),
              "Unsupported complex operator.",
            );
          else if (n.isFunctionNode)
            requireValue(
              n.fn?.isSymbolNode && names.has(n.name),
              "Unsupported complex function.",
            );
          else if (n.isSymbolNode)
            requireValue(names.has(n.name), "Unknown complex symbol.");
          else
            requireValue(
              n.isParenthesisNode ||
                (n.isConstantNode && typeof n.value === "number"),
              "Use a scalar complex expression.",
            );
        });
        const v = tree.evaluate();
        requireValue(
          (typeof v === "number" && Number.isFinite(v)) ||
            (math.isComplex(v) &&
              Number.isFinite(v.re) &&
              Number.isFinite(v.im)),
          "No finite numeric result.",
        );
        return math.format(v, { precision: 12 });
      }
      const A = numericList(b, key === "matrix");
      let v;
      if (a === "Determinant") v = math.det(A);
      else if (a === "Inverse") v = math.inv(A);
      else if (a === "Transpose") v = math.transpose(A);
      else if (a === "Magnitude") v = math.norm(A);
      else {
        const B = numericList(c, key === "matrix");
        if (a === "Cross product")
          requireValue(
            A.length === 3 && B.length === 3,
            "Cross product requires two 3D vectors.",
          );
        v = {
          "A + B": math.add,
          "A − B": math.subtract,
          "A × B": math.multiply,
          "Dot product": math.dot,
          "Cross product": math.cross,
        }[a](A, B);
      }
      const flat = Array.isArray(v) ? v.flat(Infinity) : [v];
      requireValue(
        flat.every(Number.isFinite),
        "No finite result for these inputs.",
      );
      return math.format(v, { precision: 12 });
    }
    case "base": {
      const t = b.trim(),
        radix = bases[a],
        digits = "0123456789ABCDEF".slice(0, radix);
      requireValue(
        t.length <= 128 && new RegExp("^[-+]?[" + digits + "]+$", "i").test(t),
        "Use digits valid in the selected base.",
      );
      let n = 0n;
      for (const char of t.toUpperCase().replace(/^[-+]/, ""))
        n = n * BigInt(radix) + BigInt(digits.indexOf(char));
      if (t.startsWith("-")) n = -n;
      return Object.entries(bases)
        .map(([name, r]) => name + "  " + n.toString(r).toUpperCase())
        .join("\n");
    }
    case "counting":
      return combination(integer(val(b)), integer(val(c)), a === "nPr");
    case "coords": {
      const u = val(b),
        v = val(c);
      if (a.startsWith("Rectangular"))
        return (
          "r = " +
          F(Math.hypot(u, v)) +
          "\nθ = " +
          (u || v
            ? F(Math.atan2(v, u) / unit) + " " + state.angle
            : "undefined")
        );
      requireValue(u >= 0, "Radius must be nonnegative.");
      return (
        "x = " +
        F(u * Math.cos(v * unit)) +
        "\ny = " +
        F(u * Math.sin(v * unit))
      );
    }
    case "dms": {
      const n = val(b);
      if (a.startsWith("Decimal")) {
        const seconds = Math.round(Math.abs(n) * 3600 * 1e6) / 1e6;
        return (
          (n < 0 ? "−" : "") +
          Math.floor(seconds / 3600) +
          "° " +
          Math.floor((seconds % 3600) / 60) +
          "′ " +
          F(seconds % 60) +
          "″"
        );
      }
      const m = val(c),
        s = val(d);
      requireValue(
        Number.isInteger(n) &&
          m >= 0 &&
          m < 60 &&
          Number.isInteger(m) &&
          s >= 0 &&
          s < 60,
        "Use whole degrees, minutes 0–59 and seconds below 60.",
      );
      return (
        F(
          (n < 0 || Object.is(n, -0) ? -1 : 1) *
            (Math.abs(n) + m / 60 + s / 3600),
        ) + "°"
      );
    }
    case "sum": {
      const left = integer(val(c)),
        right = integer(val(d));
      requireValue(
        right >= left && right - left <= 9999,
        "Use an ordered interval of up to 10,000 terms.",
      );
      const f = fx(b),
        sum = a.startsWith("Sum");
      let n = sum ? 0 : 1;
      for (let j = 0; j <= right - left; j++)
        n = sum ? n + f(left + j) : n * f(left + j);
      return F(n);
    }
    case "calc":
      return F(fx(a)(val(b)));
    case "root": {
      const f = fx(a);
      let l = val(b),
        r = val(c);
      requireValue(l < r, "The left endpoint must be smaller.");
      let fl = f(l),
        fr = f(r);
      if (!fl) return F(l);
      if (!fr) return F(r);
      requireValue(
        Math.sign(fl) !== Math.sign(fr),
        "Choose a continuous interval with opposite signs at its ends.",
      );
      const tol = 1e-10 * Math.min(1, Math.abs(fl), Math.abs(fr));
      for (let i = 0; i < 160; i++) {
        const x = l + (r - l) / 2,
          v = f(x);
        if (Math.abs(v) <= tol) return "x ≈ " + F(x);
        if (x === l || x === r) break;
        if (Math.sign(v) === Math.sign(fl)) {
          l = x;
          fl = v;
        } else r = x;
      }
      throw Error("No root with a sufficiently small residual was found.");
    }
    case "logbase": {
      const u = val(b),
        v = val(c);
      if (a === "Logarithm") {
        requireValue(
          u > 0 && v > 0 && v !== 1,
          "Use a positive argument and a positive base other than 1.",
        );
        return F(Math.log(u) / Math.log(v));
      }
      requireValue(v !== 0, "The root index must be nonzero.");
      return F(
        u < 0 && Number.isInteger(v) && Math.abs(v % 2) === 1
          ? -((-u) ** (1 / v))
          : u ** (1 / v),
      );
    }
    case "factors": {
      let n = integer(val(a));
      requireValue(n >= 2 && n <= 1e12, "Use an integer from 2 to 10¹².");
      const out = [];
      for (let p = 2; p * p <= n; p = p === 2 ? 3 : p + 2) {
        let k = 0;
        while (n % p === 0) {
          n /= p;
          k++;
        }
        if (k) out.push(k === 1 ? String(p) : p + "^" + k);
      }
      if (n > 1) out.push(String(n));
      return out.join(" × ");
    }
    case "random": {
      if (a.startsWith("Decimal")) return F(Math.random());
      const l = integer(val(b)),
        r = integer(val(c));
      requireValue(
        r >= l && Number.isSafeInteger(r - l + 1),
        "Choose a valid integer range.",
      );
      return String(l + Math.floor(Math.random() * (r - l + 1)));
    }
    case "hyperbolic":
      return F(Math[a](val(b)));
    case "stats": {
      const xs = a
        .trim()
        .split(/[\s,;]+/)
        .filter(Boolean)
        .map(val)
        .sort((u, v) => u - v);
      requireValue(xs.length > 0, "Enter one or more numbers.");
      const n = xs.length,
        mean = xs.reduce((s, x) => s + x / n, 0),
        ss = xs.reduce((s, x) => s + (x - mean) ** 2, 0);
      return (
        "Count  " +
        n +
        "\nMean  " +
        F(mean) +
        "\nMedian  " +
        F(n % 2 ? xs[(n - 1) / 2] : xs[n / 2] / 2 + xs[n / 2 - 1] / 2) +
        "\nPopulation SD  " +
        F(Math.sqrt(ss / n)) +
        (n > 1 ? "\nSample SD  " + F(Math.sqrt(ss / (n - 1))) : "")
      );
    }
    case "fraction": {
      let n = integer(val(a)),
        den = integer(val(b));
      requireValue(den !== 0, "The denominator must be nonzero.");
      if (den < 0) {
        den = -den;
        n = -n;
      }
      let x = Math.abs(n),
        y = den;
      while (y) {
        [x, y] = [y, x % y];
      }
      n /= x;
      den /= x;
      const q = Math.trunc(n / den),
        r = Math.abs(n % den);
      return (
        "Reduced  " +
        n +
        "/" +
        den +
        "\nMixed  " +
        (q && r ? q + " " + r + "/" + den : r ? n + "/" + den : String(q)) +
        "\nDecimal  " +
        F(n / den)
      );
    }
    default:
      throw Error("Choose an instrument.");
  }
}
