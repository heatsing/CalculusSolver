const fail = (message) => {
  throw new Error(message);
};
const checked = (value) =>
  Number.isFinite(value)
    ? value
    : fail("The result is outside the real-number range.");
const functions = new Set(
  "sin cos tan asin acos atan asinh acosh atanh sinh cosh tanh sqrt cbrt abs ln log exp floor ceil round".split(
    " ",
  ),
);
function lex(input) {
  const source = input
    .trim()
    .replace(/\bE\b/g, "reg_e")
    .toLowerCase()
    .replace(/[×·]/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, " pi ")
    .replace(/√/g, "sqrt")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3");
  if (!source.trim()) fail("Enter an expression.");
  if (source.length > 360) fail("The expression is too long.");
  const pattern =
    /\s+|(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|asinh|acosh|atanh|asin|acos|atan|sinh?|cosh?|tanh?|sqrt|cbrt|abs|floor|ceil|round|reg_e|logb|root|ncr|npr|exp|log|ln|ans|pi|[a-fxyzmt]|[(),+*/!%^\-]/gy;
  const tokens = [];
  for (let i = 0; i < source.length; ) {
    pattern.lastIndex = i;
    const match = pattern.exec(source);
    if (!match) fail("Unrecognized character: " + source[i] + "");
    i = pattern.lastIndex;
    if (!match[0].trim()) continue;
    const raw = match[0];
    tokens.push({ raw, number: /^[\d.]/.test(raw) });
  }
  return tokens;
}
function compile(source, variables = []) {
  const tokens = lex(source);
  let pos = 0;
  const peek = () => tokens[pos]?.raw;
  function take(raw) {
    if (peek() === raw) {
      pos++;
      return true;
    }
    return false;
  }
  function primary() {
    const token = tokens[pos++];
    if (!token) fail("Complete the expression.");
    const symbol = token.raw;
    if (token.number) {
      if (tokens[pos]?.number) fail("Separate numbers with an operator.");
      const value = checked(Number(symbol));
      return () => value;
    }
    if (symbol === "(") {
      const inner = sum();
      if (!take(")")) fail("Missing a closing parenthesis.");
      return inner;
    }
    if (["logb", "root", "ncr", "npr"].includes(symbol)) {
      if (!take("(")) fail("Use two arguments in parentheses.");
      const first = sum();
      if (!take(",")) fail("Separate the two arguments with a comma.");
      const second = sum();
      if (!take(")")) fail("Missing a closing parenthesis.");
      return (state) => {
        const n = first(state),
          r = second(state);
        if (symbol === "logb") {
          if (n <= 0 || r <= 0 || r === 1)
            fail("Invalid argument or logarithm base.");
          return checked(Math.log(n) / Math.log(r));
        }
        if (symbol === "root") {
          if (!r) fail("Root index must be nonzero.");
          return checked(
            n < 0 && Number.isInteger(r) && Math.abs(r % 2) === 1
              ? -((-n) ** (1 / r))
              : n ** (1 / r),
          );
        }
        if (
          !Number.isInteger(n) ||
          !Number.isInteger(r) ||
          r < 0 ||
          n < r ||
          n > 1000
        )
          fail("Use integers with 0 ≤ r ≤ n ≤ 1000.");
        const k = symbol === "ncr" ? Math.min(r, n - r) : r;
        let v = 1n;
        for (let i = 1; i <= k; i++)
          v =
            symbol === "ncr"
              ? (v * BigInt(n - i + 1)) / BigInt(i)
              : v * BigInt(n - i + 1);
        return checked(Number(v));
      };
    }
    if (functions.has(symbol)) {
      if (!take("(")) fail(symbol + " requires parentheses.");
      const argument = sum();
      if (!take(")")) fail("Missing a closing parenthesis.");
      return (state) => {
        const arg = argument(state),
          unit =
            state.angle === "DEG"
              ? Math.PI / 180
              : state.angle === "GRAD"
                ? Math.PI / 200
                : 1;
        if (["sin", "cos", "tan"].includes(symbol)) {
          let t = arg * unit;
          if (symbol === "tan" && Math.abs(Math.cos(t)) < 1e-14)
            fail("Tangent is undefined at this angle.");
          return Math[symbol](t);
        }
        if (["asin", "acos", "atan"].includes(symbol))
          return checked(Math[symbol](arg)) / unit;
        if (symbol === "log") return checked(Math.log10(arg));
        if (symbol === "ln") return checked(Math.log(arg));
        return checked(Math[symbol](arg));
      };
    }
    if (symbol === "pi") return () => Math.PI;
    if (symbol === "e") return () => Math.E;
    if (["ans", "m", ...variables].includes(symbol))
      return (state) => checked(state[symbol] ?? 0);
    if (/^[a-fxyzt]$/.test(symbol) || symbol === "reg_e")
      return (state) =>
        checked(
          state.registers?.[symbol] ??
            fail("Store a value in the variable first."),
        );
    fail("Check " + symbol + " in the expression.");
  }
  function postfix() {
    let a = primary();
    while (["!", "%"].includes(peek())) {
      const op = tokens[pos++].raw,
        left = a;
      a = (state) => {
        const v = left(state);
        if (op === "%") return v / 100;
        if (!Number.isInteger(v) || v < 0 || v > 170)
          fail("Factorials require a whole number from 0 to 170.");
        let r = 1;
        for (let n = 2; n <= v; n++) r *= n;
        return r;
      };
    }
    return a;
  }
  function power() {
    const base = postfix();
    if (!take("^")) return base;
    const exponent = unary();
    return (state) => checked(base(state) ** exponent(state));
  }
  function unary() {
    if (take("+")) return unary();
    if (take("-")) {
      const v = unary();
      return (s) => -v(s);
    }
    return power();
  }
  function product() {
    let a = unary();
    while (pos < tokens.length) {
      const token = tokens[pos];
      const explicit = ["*", "/"].includes(token.raw);
      if (!explicit && !(token.number || /^[a-z(]/.test(token.raw))) break;
      if (explicit) pos++;
      const b = unary(),
        left = a;
      a = (s) => {
        const x = left(s),
          y = b(s);
        if (token.raw === "/" && y === 0) fail("Cannot divide by zero.");
        return checked(token.raw === "/" ? x / y : x * y);
      };
    }
    return a;
  }
  function sum() {
    let a = product();
    while (["+", "-"].includes(peek())) {
      const op = tokens[pos++].raw,
        b = product(),
        left = a;
      a = (s) => checked(op === "+" ? left(s) + b(s) : left(s) - b(s));
    }
    return a;
  }
  const tree = sum();
  if (pos !== tokens.length) fail("Check the parentheses and operators.");
  return (state = {}) => checked(tree(state));
}
function integral(f, a, b) {
  if (a === b) return 0;
  let budget = 40000;
  const sample = (x) => {
    if (--budget <= 0)
      fail("Integral did not converge. Try a smaller interval.");
    return checked(f(x));
  };
  function adapt(l, r, fl, fm, fr, area, tol, depth) {
    const mid = (l + r) / 2,
      v = sample((l + mid) / 2),
      w = sample((mid + r) / 2);
    const first = ((mid - l) * (fl + 4 * v + fm)) / 6,
      second = ((r - mid) * (fm + 4 * w + fr)) / 6;
    const delta = first + second - area;
    if (Math.abs(delta) <= 15 * tol) return first + second + delta / 15;
    if (depth === 0)
      fail("Integral did not converge. Check the function and bounds.");
    return (
      adapt(l, mid, fl, v, fm, first, tol / 2, depth - 1) +
      adapt(mid, r, fm, w, fr, second, tol / 2, depth - 1)
    );
  }
  // Probe several panels before adaptive subdivision to reduce oscillation aliasing.
  let total = 0;
  for (let i = 0; i < 17; i++) {
    const l = a + ((b - a) * i) / 17,
      r = i === 16 ? b : a + ((b - a) * (i + 1)) / 17;
    const fl = sample(l),
      fm = sample((l + r) / 2),
      fr = sample(r);
    const area = ((r - l) * (fl + 4 * fm + fr)) / 6;
    total += adapt(l, r, fl, fm, fr, area, 1e-10 * (1 + Math.abs(area)), 19);
  }
  return checked(total);
}
function format(value) {
  return Number(value.toPrecision(12)).toString().replace("e+", "e");
}
export { compile, integral, format };
