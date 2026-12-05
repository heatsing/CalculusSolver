import { compile, integral, format } from "./engine";
import * as MathPlot from "./plot";
import { extraTools, computeTool } from "./instruments";
import { template } from "./template";

const quickVariables = ["a", "b", "c", "d", "z", "f", "x", "y", "m", "t"];

export function mountDesk(host, pageTitle) {
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  root.innerHTML = template;
  const $ = (id) => root.getElementById(id);

  const paths = {
    page: "M3 5h18v14H3z M7 10h10 M7 14h6",
    graph: "M3 3v17h18 M5 15c3 0 3-9 6-9s3 11 6 10 3-8 4-8",
    surface: "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10",
    integral: "M17 4c-1-2-4-2-5 1l-3 14c-.6 3-3.5 3-5 1",
    units: "M3 16L16 3l5 5L8 21z M12 7l3 3 M8 11l2 2",
    variables: "M5 4C1 8 1 16 5 20M19 4c4 4 4 12 0 16M8 9l7 7m0-7-7 7",
    history: "M3 11a9 9 0 1 1 2 7 M3 4v7h7 M12 7v5l4 2",
    more: "M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z",
    keyboard:
      "M3 5h18v14H3z M6 9h1m2 0h1m2 0h1m2 0h1m2 0h.1 M6 12h1m2 0h1m2 0h1m2 0h1m2 0h.1 M8 15h8",
  };
  function icon(key) {
    return (
      '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      paths[key] +
      '"/></svg>'
    );
  }
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
  });
  const panels = {
    ...(pageTitle ? { page: ["Solver", pageTitle, "STEP BY STEP", "∫"] } : {}),
    graph: ["Graph", "Function graph", "FUNCTION PLOTTER", "ƒ"],
    surface: ["3D", "3D surface", "SURFACE PLOTTER", "z"],
    integral: ["Integral", "Definite integral", "DEFINITE INTEGRAL", "∫"],
    units: ["Units", "Unit converter", "UNIT CONVERTER", "↔"],
    variables: ["Variables", "Variables", "VARIABLES", "(x)"],
    history: ["History", "Calculation history", "CALCULATION HISTORY", "≡"],
    more: ["Tools", "All tools", "MATH TOOLS", "±"],
  };
  const state = { angle: "RAD", ans: 0, m: 0, registers: {} },
    expr = $("expression"),
    answer = $("answer");
  const events = new AbortController();
  let alpha = false,
    powered = true,
    overwrite = false,
    recallIndex = -1,
    currentDraft = "";
  let hist = [],
    shift = false,
    mode = 0,
    finished = false,
    result = 0,
    lastError = false,
    active = "graph",
    drawNow = null,
    observ = null,
    redrawId = 0;
  try {
    const saved = JSON.parse(
      localStorage.getItem("calculus-solver:scientific:v1") || "{}",
    );
    if (["RAD", "DEG", "GRAD"].includes(saved.angle)) state.angle = saved.angle;
    for (const name of ["a", "b", "c", "d", "reg_e", "f", "x", "y", "z", "t"]) {
      if (Number.isFinite(saved.registers?.[name]))
        state.registers[name] = saved.registers[name];
    }
    if (Number.isFinite(saved.ans)) state.ans = saved.ans;
    if (Number.isFinite(saved.m)) state.m = saved.m;
    if (Array.isArray(saved.hist))
      hist = saved.hist
        .filter((v) => typeof v.expr === "string" && Number.isFinite(v.value))
        .slice(0, 60);
  } catch {}
  function save() {
    try {
      localStorage.setItem(
        "calculus-solver:scientific:v1",
        JSON.stringify({ ...state, hist }),
      );
    } catch {}
  }
  function refreshModes() {
    $("rad").setAttribute("aria-pressed", state.angle === "RAD");
    $("deg").setAttribute("aria-pressed", state.angle === "DEG");
    $("lcd-angle").textContent = state.angle;
    $("lcd-mem").hidden = state.m === 0;
    const memoryField = $("variable-m");
    if (memoryField && root.activeElement !== memoryField) memoryField.value = String(state.m);
    $("format").textContent = $("lcd-fmt").textContent = [
      "NORM",
      "FRAC",
      "SCI",
      "ENG",
    ][mode];
    $("grad").setAttribute("aria-pressed", state.angle === "GRAD");
    $("shift").setAttribute("aria-pressed", shift);
    $("alpha").setAttribute("aria-pressed", alpha);
    $("lcd-alpha").hidden = !alpha;
    $("lcd-over").hidden = !overwrite;
    $("lcd-shift").hidden = !shift;
    root.querySelector(".device").classList.toggle("shifted", shift);
  }
  function display() {
    let str = format(result);
    if (mode === 3 && result !== 0) {
      const exponent = 3 * Math.floor(Math.log10(Math.abs(result)) / 3);
      str =
        exponent < -308
          ? result.toExponential(7)
          : format(result / 10 ** exponent) + "e" + exponent;
    }
    if (mode === 2)
      str = result
        .toExponential(7)
        .replace(/(\.\d*?[1-9])0+e/, "$1e")
        .replace(/\.0+e/, "e");
    if (mode === 1 && !Number.isInteger(result) && Math.abs(result) < 1e9) {
      for (let q = 2; q <= 2000; q++) {
        const p = Math.round(result * q);
        if (
          p !== 0 &&
          Math.abs(p / q - result) <= 1e-12 * Math.max(1, Math.abs(result))
        ) {
          str = p + " / " + q;
          break;
        }
      }
    }
    lastError = false;
    answer.classList.remove("error");
    answer.textContent = str;
  }
  function calcError(e) {
    lastError = true;
    finished = false;
    answer.classList.add("error");
    answer.textContent = e.message;
  }
  function angleTo(angle) {
    state.angle = angle;
    save();
    refreshModes();
    if (finished && expr.value) {
      try {
        const v = compile(expr.value)(
          lastInputs ? { ...lastInputs, angle } : state,
        );
        result = v;
        state.ans = v;
        display();
        save();
      } catch (e) {
        calcError(e);
      }
    }
    if (active === "graph" || active === "surface") {
      if (drawNow) drawNow();
    }
    if (active === "integral" || active === "more")
      root.querySelector("#tool-body .result-box")?.setAttribute("hidden", "");
  }
  $("grad").onclick = () => angleTo("GRAD");
  $("rad").onclick = () => angleTo("RAD");
  $("deg").onclick = () => angleTo("DEG");
  $("format").onclick = () => {
    mode = (mode + 1) % 4;
    refreshModes();
    if (!lastError) display();
  };
  function selectTool(key, scroll = false) {
    if (observ) observ.disconnect();
    observ = null;
    drawNow = null;
    cancelAnimationFrame(redrawId);
    active = key;
    root
      .querySelectorAll(".tabs button")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.tab === key));
    const [, title, , glyph] = panels[key];
    $("tool-title").textContent = title;
    $("tool-glyph").textContent = glyph;
    if (key === "graph" || key === "surface") graphForm(key === "surface");
    if (key === "page") body.innerHTML = "<slot></slot>";
    if (key === "integral") integralForm();
    if (key === "units") unitsForm();
    if (key === "variables") variablesForm();
    if (key === "history") historyForm();
    if (key === "more") extraForm();
    if (scroll && window.matchMedia("(max-width:700px)").matches)
      $("tools").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  for (const [key, [name, title]] of Object.entries(panels)) {
    const b = document.createElement("button");
    b.dataset.tab = key;
    b.innerHTML = icon(key) + "<span>" + name + "</span>";
    b.title = title;
    b.onclick = () => selectTool(key);
    root.querySelector(".tabs").append(b);
  }
  $("history-short").onclick = () => selectTool("history", true);
  $("help").onclick = () => $("manual").showModal();
  $("close").onclick = () => $("manual").close();
  $("manual").onclick = (e) => {
    if (e.target === $("manual") && !e.target.matches(":hover"))
      e.target.close();
  };
  function clearCalc() {
    recallIndex = -1;
    expr.value = "";
    result = 0;
    finished = false;
    display();
  }
  function edited() {
    recallIndex = -1;
    finished = false;
    if (lastError) {
      result = 0;
      display();
    }
  }
  expr.addEventListener("input", edited);
  function focusAfterKey() {
    if (!window.matchMedia("(pointer: coarse)").matches)
      expr.focus({ preventScroll: true });
  }
  function insert(text) {
    if (finished) {
      expr.value = /^[+/*^!%−×÷-]/.test(text) ? "Ans" : "";
      expr.setSelectionRange(expr.value.length, expr.value.length);
    }
    const start = expr.selectionStart ?? expr.value.length,
      end = expr.selectionEnd ?? start;
    if (expr.value.length - end + start + text.length > 300) return;
    expr.setRangeText(
      text,
      start,
      overwrite && start === end
        ? Math.min(expr.value.length, start + text.length)
        : end,
      "end",
    );
    edited();
    focusAfterKey();
  }
  function removeChar() {
    const a = expr.selectionStart,
      b = expr.selectionEnd;
    expr.setRangeText("", a === b ? Math.max(0, a - 1) : a, b, "end");
    edited();
    focusAfterKey();
  }
  let lastInputs = null;
  function evaluate() {
    if (!expr.value.trim()) return;
    try {
      let source = expr.value.trim();
      const balance = [...source].reduce(
        (n, ch) => n + (ch === "(" ? 1 : ch === ")" ? -1 : 0),
        0,
      );
      if (balance > 0 && balance < 50 && !/[+×÷*/^−(-]$/.test(source))
        source += ")".repeat(balance);
      const snapshot = { ...state, registers: { ...state.registers } };
      if (finished && !lastError) return;
      result = compile(source)(snapshot);
      expr.value = source;
      lastInputs = snapshot;
      state.ans = result;
      finished = true;
      display();
      hist.unshift({
        expr: source,
        value: result,
        angle: state.angle,
        prev: snapshot.ans,
        m: snapshot.m,
        registers: snapshot.registers,
      });
      hist = hist.slice(0, 60);
      save();
      if (active === "history") historyForm();
    } catch (e) {
      calcError(e);
    }
  }
  const fRows = [
    [
      ["CALC", "tool:calc", "SOLVE", "tool:root", "A"],
      ["∫dx", "integral", "d/dx", "tool:derivative", "B"],
      ["x⁻¹", "^(-1)", "x!", "!", "C"],
      ["logₐ", "logb(", "Σ", "tool:sum", "D"],
      ["ƒ(x)", "graph", "3D", "surface", "X"],
      ["π", "π", "e", "e", "Y"],
    ],
    [
      ["a/b", "/", "Mixed", "tool:fraction"],
      ["√", "sqrt(", "ⁿ√", "root("],
      ["x²", "^2", "x³", "^3"],
      ["xʸ", "^", "HEX", "base:Hexadecimal"],
      ["log", "log(", "10ˣ", "10^("],
      ["ln", "ln(", "eˣ", "exp("],
    ],
    [
      ["(−)", "neg", "Abs", "abs("],
      ["° ′ ″", "tool:dms", "Pol", "coord:polar"],
      ["hyp", "tool:hyperbolic", "Rec", "coord:rect"],
      ["sin", "sin(", "sin⁻¹", "asin(", "E"],
      ["cos", "cos(", "cos⁻¹", "acos(", "F"],
      ["tan", "tan(", "tan⁻¹", "atan("],
    ],
    [
      ["RCL", "recall", "STO", "store"],
      ["ENG", "eng", "i", "tool:complex"],
      ["(", "(", "%", "%"],
      [")", ")", ",", ","],
      ["S⇔D", "frac", "a b/c", "tool:fraction"],
      ["M+", "memadd", "M−", "memsub", "M"],
    ],
  ];
  const nRows = [
    [
      ["7", "7", "digit", "CONST", "constants"],
      ["8", "8", "digit", "CONV", "units"],
      ["9", "9", "digit", "CLR", "setup"],
      ["DEL", "del", "edit", "INS", "overwrite"],
      ["AC", "clear", "edit", "OFF", "off"],
    ],
    [
      ["4", "4", "digit", "MATRIX", "tool:matrix"],
      ["5", "5", "digit", "VECTOR", "tool:vector"],
      ["6", "6", "digit", "FACT", "tool:factors"],
      ["×", "×", "op", "nPr", "count:nPr"],
      ["÷", "÷", "op", "nCr", "count:nCr"],
    ],
    [
      ["1", "1", "digit", "STAT", "tool:stats"],
      ["2", "2", "digit", "CMPLX", "tool:complex"],
      ["3", "3", "digit", "BASE", "tool:base"],
      ["+", "+", "op", "Pol", "coord:polar"],
      ["−", "−", "op", "Rec", "coord:rect"],
    ],
    [
      ["0", "0", "digit", "Ran#", "random-dec"],
      [".", ".", "digit", "RanInt", "tool:random"],
      ["×10ˣ", "×10^(", "ans", "π", "π"],
      ["Ans", "Ans", "op ans", "DRG", "angle"],
      ["=", "equals", "equal", "≈", "decimal"],
    ],
  ];
  function refreshKeys() {
    renderKeys();
    makeNumbers();
    refreshModes();
  }
  function recalled(index) {
    if (index < -1 || index >= hist.length) return;
    if (recallIndex === -1) currentDraft = expr.value;
    recallIndex = index;
    if (index === -1) {
      expr.value = currentDraft;
      finished = false;
      result = 0;
      display();
      return;
    }
    const item = hist[index];
    expr.value = item.expr;
    result = item.value;
    finished = true;
    lastInputs = {
      ...state,
      angle: item.angle,
      ans: item.prev,
      m: item.m,
      registers: item.registers || {},
    };
    state.ans = result;
    state.angle = item.angle;
    display();
    refreshModes();
    save();
  }
  function keypadMenu(kind) {
    selectTool("more", true);
    if (kind === "setup") {
      $("tool-title").textContent = "Keypad setup";
      body.replaceChildren();
      for (const [label, act] of [
        ["Clear independent memory", "memclear"],
        ["Clear registers", "clearregs"],
        ["Clear current expression", "clear"],
        ["Cycle angle units", "angle"],
        ["Toggle insert / overwrite", "overwrite"],
      ]) {
        const b = document.createElement("button");
        b.className = "neutral";
        b.textContent = label;
        b.onclick = () => {
          keyAction(act);
          const note = document.createElement("p");
          note.textContent = "Applied: " + label;
          body.querySelector("p")?.remove();
          body.append(note);
        };
        body.append(b);
      }
      return;
    }
    $("tool-title").textContent =
      kind === "constants"
        ? "Constants"
        : kind === "store"
          ? "Store in register"
          : "Recall register";
    body.replaceChildren();
    const list =
      kind === "constants"
        ? [
            ["π", Math.PI],
            ["Euler’s number", Math.E],
            ["Speed of light (m/s)", 299792458],
            ["Standard gravity (m/s²)", 9.80665],
            ["Avogadro constant (mol⁻¹)", 6.02214076e23],
            ["Planck constant (J·s)", 6.62607015e-34],
          ]
        : ["A", "B", "C", "D", "E", "F", "X", "Y", "Z", "T", "M"].map((name) => [
            name,
            name === "M"
              ? state.m
              : state.registers[name === "E" ? "reg_e" : name.toLowerCase()],
          ]);
    for (const [name, value] of list) {
      const b = document.createElement("button");
      b.className = "neutral";
      b.textContent = name + "  " + (value === undefined ? "—" : format(value));
      b.onclick = () => {
        try {
          const k = name === "E" ? "reg_e" : name.toLowerCase();
          if (kind === "store") {
            const v = finished
              ? result
              : expr.value.trim()
                ? compile(expr.value)(state)
                : result;
            if (k === "m") state.m = v;
            else state.registers[k] = v;
            save();
            refreshModes();
            keypadMenu(kind);
          } else if (kind === "constants") insert(String(value));
          else {
            if (value === undefined) throw Error("This register is empty.");
            insert(name);
          }
        } catch (e) {
          calcError(e);
        }
      };
      body.append(b);
    }
  }
  function keyAction(action) {
    if (!powered && action !== "on") return;
    if (action === "shift" || action === "alpha") {
      shift = action === "shift" ? !shift : false;
      alpha = action === "alpha" ? !alpha : false;
      refreshKeys();
      return;
    }
    if (shift || alpha) {
      shift = false;
      alpha = false;
      refreshKeys();
    }
    if (action === "on" || action === "off") {
      powered = action === "on";
      expr.disabled = !powered;
      root.querySelector(".device").classList.toggle("off", !powered);
      clearCalc();
      return;
    }
    if (action === "eng" || action === "frac" || action === "decimal") {
      mode = action === "eng" ? 3 : action === "frac" && mode !== 1 ? 1 : 0;
      refreshModes();
      if (!lastError) display();
      return;
    }
    if (action === "angle") {
      angleTo({ RAD: "DEG", DEG: "GRAD", GRAD: "RAD" }[state.angle]);
      return;
    }
    if (action === "clearregs") {
      state.registers = {};
      save();
      return;
    }
    if (action === "overwrite") {
      overwrite = !overwrite;
      refreshModes();
      return;
    }
    if (["store", "recall", "constants", "setup"].includes(action)) {
      keypadMenu(action);
      return;
    }
    if (action === "units" || action === "more") {
      selectTool(action, true);
      return;
    }
    if (action === "random-dec") {
      insert(String(Math.random()));
      return;
    }
    if (action.startsWith("tool:") || action.includes(":")) {
      const [group, option] = action.split(":");
      extra =
        group === "tool"
          ? option
          : { base: "base", count: "counting", coord: "coords" }[group];
      selectTool("more", true);
      if (group !== "tool") {
        $("arg0").value =
          group === "coord"
            ? option === "polar"
              ? "Rectangular to polar"
              : "Polar to rectangular"
            : option;
        $("arg0").dispatchEvent(new Event("change", { bubbles: true }));
      }
      return;
    }
    if (action === "equals") {
      evaluate();
      return;
    }
    if (action === "clear") {
      clearCalc();
      return;
    }
    if (action === "del") {
      removeChar();
      return;
    }
    if (action === "neg") {
      if (finished) {
        expr.value = "-(" + format(result) + ")";
        finished = false;
        evaluate();
        return;
      }
      const a = expr.selectionStart,
        b = expr.selectionEnd;
      if (a !== b) {
        insert("-(" + expr.value.slice(a, b) + ")");
        return;
      }
      if (expr.value.trim()) {
        expr.value = "-(" + expr.value + ")";
        edited();
        expr.focus();
        return;
      }
      insert("-");
      return;
    }
    if (action === "integral" || action === "graph" || action === "surface") {
      selectTool(action, true);
      return;
    }
    if (action === "derivative") {
      extra = "derivative";
      selectTool("more", true);
      return;
    }
    if (action === "memclear") {
      state.m = 0;
      save();
      refreshModes();
      return;
    }
    if (action === "memadd" || action === "memsub") {
      try {
        const v = finished
          ? result
          : expr.value.trim()
            ? compile(expr.value)(state)
            : result;
        const sum = state.m + (action === "memadd" ? v : -v);
        if (!Number.isFinite(sum)) throw Error("Memory value is out of range.");
        state.m = sum;
        save();
        refreshModes();
      } catch (e) {
        calcError(e);
      }
      return;
    }
    insert(action);
  }
  function renderKeys() {
    $("functions").replaceChildren();
    for (const row of fRows)
      for (const [main, act, alt, second, letter] of row) {
        const slot = document.createElement("div");
        slot.className = "slot";
        const label = document.createElement("span");
        label.className = "upper";
        label.textContent = shift ? main : alt;
        if (letter) {
          const badge = document.createElement("span");
          badge.className = "letter";
          badge.textContent = letter;
          label.append(badge);
        }
        const b = document.createElement("button");
        b.className = "key";
        b.textContent = alpha && letter ? letter : shift ? alt : main;
        b.onclick = () =>
          keyAction(alpha && letter ? letter : shift ? second : act);
        slot.append(label, b);
        $("functions").append(slot);
      }
  }
  function makeNumbers() {
    $("numbers").replaceChildren();
    for (const row of nRows)
      for (const [name, act, style, alt, second] of row) {
        const slot = document.createElement("div");
        slot.className = "slot";
        const cap = document.createElement("span");
        cap.className = "upper";
        cap.textContent = shift ? name : alt;
        const b = document.createElement("button");
        b.className = "key " + style;
        b.textContent = shift ? alt : name;
        b.onclick = () => keyAction(shift ? second : act);
        slot.append(cap, b);
        $("numbers").append(slot);
      }
  }
  $("shift").onclick = () => keyAction("shift");
  $("alpha").onclick = () => keyAction("alpha");
  $("on").onclick = () => keyAction("on");
  $("mode-key").onclick = () => keyAction(shift ? "setup" : "more");
  root.querySelectorAll("[data-nav]").forEach(
    (b) =>
      (b.onclick = () => {
        if (!powered) return;
        const n = b.dataset.nav;
        if (n === "up" || n === "down") {
          recalled(recallIndex + (n === "up" ? 1 : -1));
          return;
        }
        const pos = Math.max(
          0,
          Math.min(
            expr.value.length,
            expr.selectionStart + (n === "left" ? -1 : 1),
          ),
        );
        expr.focus();
        expr.setSelectionRange(pos, pos);
      }),
  );
  root.addEventListener(
    "keydown",
    (e) => {
      if (
        !powered ||
        !root.contains(e.target) ||
        !(e.target instanceof Element) ||
        e.target.closest("slot") ||
        e.isComposing ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        $("manual").open
      )
        return;
      const target = e.target;
      if (
        target.closest("#tools,dialog") ||
        target.matches("a,select,textarea") ||
        (target.matches("input") && target !== expr)
      )
        return;
      if (
        (e.key === "Enter" || e.key === "=") &&
        (!target.matches("button") ||
          target.closest(".number-pad,.function-pad"))
      ) {
        e.preventDefault();
        evaluate();
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        clearCalc();
        return;
      }
      if (
        target === expr &&
        finished &&
        expr.selectionStart === expr.value.length &&
        expr.selectionEnd === expr.value.length &&
        /^[0-9a-z()+.!%^*/+\-]$/i.test(e.key)
      ) {
        e.preventDefault();
        insert(e.key);
        return;
      }
      if (target !== expr && e.key === "Backspace") {
        e.preventDefault();
        removeChar();
        return;
      }
      if (target !== expr && /^[0-9a-z()+.!%^*/+\-]$/i.test(e.key)) {
        e.preventDefault();
        insert(e.key);
      }
    },
    { signal: events.signal },
  );
  const body = $("tool-body"),
    warn = () => root.getElementById("warning");
  const field = (id, label, value = "") =>
    '<div class="field"><label class="caption" for="' +
    id +
    '">' +
    label +
    '</label><input id="' +
    id +
    '" value="' +
    value +
    '" autocomplete="off" spellcheck="false"></div>';
  const resBox =
    '<div id="warning" class="error-text" role="alert"></div><div class="result-box" hidden><small id="res-label">Result</small><strong id="res-value" aria-live="polite"></strong></div>';
  function showRes(label, str) {
    warn().textContent = "";
    $("res-label").textContent = label;
    $("res-value").textContent = str;
    body.querySelector(".result-box").hidden = false;
  }
  function formError(e) {
    warn().textContent = e.message;
    body.querySelector(".result-box")?.setAttribute("hidden", "");
  }
  function mathVal(id) {
    return compile($(id).value)(state);
  }
  const graphs = {
    graph: { formula: "sin(x)", draft: "sin(x)", span: Math.PI * 2 },
    surface: {
      formula: "cos(sqrt(x^2+y^2))",
      draft: "cos(sqrt(x^2+y^2))",
      span: 5,
      az: 0.65,
    },
  };
  function graphForm(is3) {
    const key = is3 ? "surface" : "graph",
      g = graphs[key];
    body.innerHTML =
      '<div class="plot-shell"><div class="plot-top"><span class="trace" id="trace"></span><span id="plot-angle"></span></div><div class="canvas-box"><canvas id="plot" role="img"></canvas></div><div class="plot-foot"><span id="coord"></span><button id="plot-reset" type="button">Reset view</button></div></div><form id="plot-form" class="control-form"><label class="field-label" for="formula">Function</label><div class="form-row"><div class="input-wrap"><span>' +
      (is3 ? "z =" : "y =") +
      '</span><input id="formula" maxlength="300" autocomplete="off" spellcheck="false"></div><button class="primary">Plot</button></div><div class="error-text" role="alert" id="warning"></div></form><div class="toolbar" id="examples"><span class="muted">Try</span></div><div class="plot-settings"><label for="span">Domain' +
      (is3 ? " (x, y)" : " (x)") +
      '</label><select id="span"></select></div>';
    const span = $("span"),
      canvas = $("plot"),
      input = $("formula");
    input.value = g.draft;
    canvas.setAttribute(
      "aria-label",
      is3 ? "3D surface, drag to rotate" : "Function curve",
    );
    canvas.className = is3 ? "surface" : "";
    for (const [v, t] of [
      [2, "−2 … 2"],
      [5, "−5 … 5"],
      [Math.PI * 2, "−2π … 2π"],
      [10, "−10 … 10"],
      [100, "−100 … 100"],
    ])
      span.add(new Option(t, String(v), false, v === g.span));
    let fn = compile(g.formula, is3 ? ["x", "y"] : ["x"]),
      cursor = null,
      drag = null;
    function draw() {
      $("trace").textContent = (is3 ? "z = " : "y = ") + g.formula;
      $("plot-angle").textContent = state.angle;
      try {
        $("coord").textContent = is3
          ? MathPlot.surface(
              canvas,
              (x, y) => fn({ ...state, x, y }),
              g.span,
              g.az,
            ) + " · Drag to rotate"
          : MathPlot.curve(
              canvas,
              (x) => fn({ ...state, x }),
              g.span,
              cursor,
            ) || "Point at the curve to read coordinates";
        if (warn().dataset.plot === "true") {
          warn().textContent = "";
          warn().dataset.plot = "";
        }
      } catch (e) {
        warn().textContent = e.message;
        warn().dataset.plot = "true";
        $("coord").textContent = "No plottable values";
      }
    }
    function schedule() {
      cancelAnimationFrame(redrawId);
      redrawId = requestAnimationFrame(draw);
    }
    function apply() {
      try {
        const f = compile(input.value, is3 ? ["x", "y"] : ["x"]);
        fn = f;
        g.formula = input.value.trim();
        g.draft = input.value;
        warn().textContent = "";
        warn().dataset.plot = "";
        draw();
      } catch (e) {
        warn().textContent = e.message;
        warn().dataset.plot = "false";
      }
    }
    $("plot-form").onsubmit = (e) => {
      e.preventDefault();
      apply();
    };
    input.oninput = () => (g.draft = input.value);
    span.onchange = () => {
      g.span = Number(span.value);
      draw();
    };
    for (const example of is3
      ? ["sin(x)+cos(y)", "x²−y²", "cos(sqrt(x²+y²))"]
      : ["sin(x)", "x²", "cos(x)", "1/x"]) {
      const button = document.createElement("button");
      button.className = "chip";
      button.textContent = example;
      button.onclick = () => {
        input.value = example;
        apply();
      };
      $("examples").append(button);
    }
    $("plot-reset").onclick = () => {
      g.span = is3 ? 5 : Math.PI * 2;
      span.value = String(g.span);
      g.az = 0.65;
      cursor = null;
      draw();
    };
    canvas.onpointerdown = (e) => {
      if (is3) {
        drag = e.clientX;
        canvas.setPointerCapture(e.pointerId);
      }
    };
    canvas.onpointermove = (e) => {
      if (is3) {
        if (drag === null) return;
        g.az += (e.clientX - drag) * 0.015;
        drag = e.clientX;
      } else
        cursor =
          (e.clientX - canvas.getBoundingClientRect().left) /
          canvas.clientWidth;
      schedule();
    };
    canvas.onpointerup = canvas.onpointercancel = () => {
      drag = null;
    };
    canvas.onpointerleave = () => {
      if (!is3) {
        cursor = null;
        schedule();
      }
    };
    drawNow = draw;
    draw();
    observ = new ResizeObserver(schedule);
    observ.observe(canvas);
  }
  const integ = { formula: "x^2", lower: "0", upper: "3" };
  function integralForm() {
    body.innerHTML =
      '<form id="integ"><label class="field-label" for="fx">Integrand</label><div class="input-wrap"><span>f(x) =</span><input id="fx" autocomplete="off" maxlength="300"></div><div class="grid-fields">' +
      field("lower", "Lower bound a") +
      field("upper", "Upper bound b") +
      '</div><button class="primary">Calculate integral</button></form>' +
      resBox +
      '<p class="subtext">Numerical integration of a continuous real function on [a, b].</p>';
    $("fx").value = integ.formula;
    $("lower").value = integ.lower;
    $("upper").value = integ.upper;
    $("integ").oninput = () => {
      Object.assign(integ, {
        formula: $("fx").value,
        lower: $("lower").value,
        upper: $("upper").value,
      });
      body.querySelector(".result-box").hidden = true;
      warn().textContent = "";
    };
    $("integ").onsubmit = (e) => {
      e.preventDefault();
      try {
        const f = compile($("fx").value, ["x"]);
        const a = mathVal("lower"),
          b = mathVal("upper");
        showRes(
          "Definite integral · numerical approximation",
          "≈ " + format(integral((x) => f({ ...state, x }), a, b)),
        );
      } catch (e) {
        formError(e);
      }
    };
  }
  const groups = {
    Length: {
      m: 1,
      cm: 0.01,
      mm: 0.001,
      km: 1000,
      in: 0.0254,
      ft: 0.3048,
      mi: 1609.344,
    },
    Mass: { kg: 1, g: 0.001, mg: 0.000001, lb: 0.45359237, oz: 0.028349523125 },
    Temperature: {
      "°C": [1, 0],
      "°F": [5 / 9, (-32 * 5) / 9],
      K: [1, -273.15],
    },
    Time: { s: 1, min: 60, h: 3600, day: 86400 },
    Area: { "m²": 1, "cm²": 0.0001, "ft²": 0.09290304, "km²": 1000000 },
    Volume: { L: 1, mL: 0.001, "m³": 1000, "US gal": 3.785411784 },
    Speed: { "m/s": 1, "km/h": 1 / 3.6, mph: 0.44704 },
  };
  const unit = { group: "Length", value: "1", from: "m", to: "cm" };
  function unitsForm() {
    body.innerHTML =
      '<label class="field-label" for="unit-group">Measurement</label><div class="field"><select id="unit-group"></select></div><div class="grid-fields"><div class="field"><label class="caption" for="ufrom">From</label><select id="ufrom"></select></div><div class="field"><label class="caption" for="uto">To</label><select id="uto"></select></div></div><button class="neutral swap" id="swap">Swap units</button>' +
      field("uval", "Value or expression") +
      resBox;
    const group = $("unit-group"),
      from = $("ufrom"),
      to = $("uto"),
      input = $("uval");
    Object.keys(groups).forEach((k) => group.add(new Option(k, k)));
    group.value = unit.group;
    input.value = unit.value;
    function populate() {
      from.replaceChildren();
      to.replaceChildren();
      Object.keys(groups[unit.group]).forEach((k) => {
        from.add(new Option(k, k));
        to.add(new Option(k, k));
      });
      from.value = unit.from;
      to.value = unit.to;
    }
    function convert() {
      Object.assign(unit, {
        value: input.value,
        from: from.value,
        to: to.value,
      });
      try {
        const set = groups[group.value],
          a = set[from.value],
          b = set[to.value],
          v = mathVal("uval");
        let n = Array.isArray(a)
          ? (v * a[0] + a[1] - b[1]) / b[0]
          : (v * a) / b;
        if (from.value === to.value) n = v;
        if (Math.abs(n) < 1e-12 && Array.isArray(a)) n = 0;
        if (!Number.isFinite(n)) throw Error("Value out of range.");
        showRes("Converted value", format(n) + " " + to.value);
      } catch (e) {
        formError(e);
      }
    }
    group.onchange = () => {
      unit.group = group.value;
      [unit.from, unit.to] = Object.keys(groups[unit.group]);
      populate();
      convert();
    };
    from.onchange = to.onchange = input.oninput = convert;
    $("swap").onclick = () => {
      const previous = from.value;
      from.value = to.value;
      to.value = previous;
      convert();
    };
    populate();
    convert();
  }
  function variablesForm() {
    body.innerHTML = '<p class="var-help">Enter a number or formula, then press Enter to save. Use + to insert a saved variable into the keypad.</p><div class="var-list"></div><p class="var-status" role="status" aria-live="polite"></p>';
    const list = body.querySelector(".var-list");
    const status = body.querySelector(".var-status");
    for (const name of quickVariables) {
      const row = document.createElement("div");
      row.className = "var-row";
      const label = document.createElement("label");
      const input = document.createElement("input");
      const add = document.createElement("button");
      input.id = "variable-" + name;
      label.htmlFor = input.id;
      label.textContent = name + " =";
      input.setAttribute("aria-label", "Value for " + name);
      input.maxLength = 300;
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("autocapitalize", "off");
      const value = () => name === "m" ? state.m : state.registers[name];
      const valueText = () => String(value() ?? "");
      input.value = valueText();
      add.type = "button";
      add.className = "var-add";
      add.setAttribute("aria-label", "Insert " + name + " into expression");
      add.title = "Insert " + name;
      add.innerHTML = '<span aria-hidden="true">+</span>';

      function commit() {
        const draft = input.value.trim();
        if (draft === valueText()) return true;
        try {
          const next = draft ? compile(draft)(state) : undefined;
          if (name === "m") state.m = next ?? 0;
          else if (next === undefined) delete state.registers[name];
          else state.registers[name] = next;
          input.value = valueText();
          input.removeAttribute("aria-invalid");
          finished = false;
          save();
          refreshModes();
          status.textContent = input.value ? name + " = " + input.value : name + " cleared.";
          return true;
        } catch (error) {
          input.setAttribute("aria-invalid", "true");
          status.textContent = name + ": " + error.message;
          return false;
        }
      }
      input.onchange = commit;
      input.oninput = () => { input.removeAttribute("aria-invalid"); status.textContent = ""; };
      input.onkeydown = (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          commit();
        } else if (event.key === "Escape") {
          input.value = valueText();
          input.removeAttribute("aria-invalid");
          status.textContent = "";
        }
      };
      add.onclick = () => {
        if (!commit() || value() === undefined) {
          if (value() === undefined && !input.value.trim()) status.textContent = "Enter a value for " + name + " first.";
          input.focus();
          return;
        }
        if (!powered) {
          status.textContent = "Press ON to use the keypad.";
          return;
        }
        insert(name);
        status.textContent = "Inserted " + name + " into the keypad.";
      };
      row.append(label, input, add);
      list.append(row);
    }
  }
  function historyForm() {
    body.replaceChildren();
    if (!hist.length) {
      const p = document.createElement("p");
      p.className = "empty";
      p.textContent =
        "Press equals on the keypad to save your first calculation.";
      body.append(p);
      return;
    }
    const bar = document.createElement("div");
    bar.className = "plot-settings";
    bar.style.marginTop = "0";
    const info = document.createElement("span");
    info.textContent =
      hist.length + " entries · Select an expression to recall it";
    const clear = document.createElement("button");
    clear.className = "neutral";
    clear.textContent = "Clear history";
    clear.onclick = () => {
      hist = [];
      save();
      historyForm();
    };
    bar.append(info, clear);
    body.append(bar);
    for (const item of hist) {
      const line = document.createElement("div");
      line.className = "history-line";
      const b = document.createElement("button");
      b.textContent = item.expr;
      b.onclick = () => {
        state.angle = item.angle === "DEG" ? "DEG" : "RAD";
        expr.value = item.expr;
        result = item.value;
        finished = true;
        lastInputs = {
          ...state,
          ans: item.prev ?? state.ans,
          m: item.m ?? state.m,
          registers: item.registers || {},
        };
        state.ans = result;
        refreshModes();
        display();
        save();
        expr.focus();
      };
      const v = document.createElement("strong");
      v.textContent = "= " + format(item.value);
      line.append(b, v);
      body.append(line);
    }
  }
  let extra = "derivative";
  const extras = {
    derivative: "Derivative at a point",
    quadratic: "Quadratic equation",
    ...Object.fromEntries(
      Object.entries(extraTools).map(([key, tool]) => [key, tool.title]),
    ),
  };
  const drafts = {};
  function extraForm() {
    body.innerHTML =
      '<div class="field"><label for="instrument" class="caption">Instrument</label><select id="instrument"></select></div><form id="extra-form"></form>' +
      resBox;
    for (const [k, title] of Object.entries(extras))
      $("instrument").add(new Option(title, k, k === extra, k === extra));
    $("instrument").onchange = () => {
      extra = $("instrument").value;
      extraForm();
    };
    const form = $("extra-form");
    const instrument = extraTools[extra];
    if (instrument) {
      instrument.fields.forEach(({ label, value, options }, i) => {
        const wrap = document.createElement("div");
        wrap.className = "field";
        const caption = document.createElement("label");
        caption.className = "caption";
        caption.htmlFor = "arg" + i;
        caption.textContent = label;
        const input = document.createElement(options ? "select" : "input");
        input.id = caption.htmlFor;
        if (options) options.forEach((v) => input.add(new Option(v, v)));
        else input.maxLength = 512;
        input.value = drafts[extra]?.[i] ?? value;
        wrap.append(caption, input);
        form.append(wrap);
      });
      function adaptFields() {
        if (extra === "matrix" || extra === "vector")
          $("arg2").parentElement.hidden = [
            "Magnitude",
            "Transpose",
            "Inverse",
            "Determinant",
          ].includes($("arg0").value);
        if (extra === "random" || extra === "dms") {
          const hide = $("arg0").value.startsWith("Decimal");
          $("arg1").parentElement.hidden = hide && extra === "random";
          $("arg2").parentElement.hidden = hide;
          if (extra === "dms") $("arg3").parentElement.hidden = hide;
        }
      }
      form.onchange = adaptFields;
      adaptFields();
    }
    if (extra === "derivative")
      form.innerHTML =
        field("der", "Function f(x)", "x^3") +
        '<div class="grid-fields">' +
        field("point", "At x", "2") +
        "</div>";
    if (extra === "quadratic")
      form.innerHTML =
        '<p class="subtext">ax² + bx + c = 0</p><div class="grid-fields">' +
        field("qa", "Coefficient a", "1") +
        field("qb", "Coefficient b", "-3") +
        field("qc", "Constant c", "2") +
        "</div>";
    const submit = document.createElement("button");
    submit.className = "primary";
    submit.textContent = "Calculate";
    submit.style.marginTop = "8px";
    form.append(submit);
    form.oninput = () => {
      if (instrument)
        drafts[extra] = instrument.fields.map((_, i) => $("arg" + i).value);
      body.querySelector(".result-box").hidden = true;
      warn().textContent = "";
    };
    let revision = 0;
    form.addEventListener("input", () => revision++);
    form.onsubmit = async (e) => {
      e.preventDefault();
      const run = ++revision;
      try {
        if (instrument) {
          const values = instrument.fields.map((_, i) => $("arg" + i).value);
          const value = await computeTool(extra, values, state);
          if (form.isConnected && run === revision)
            showRes(instrument.title, value);
          return;
        }
        if (extra === "derivative") {
          const f = compile($("der").value, ["x"]),
            x = mathVal("point"),
            h = Math.max(1, Math.abs(x)) * 1e-5,
            v = f({ ...state, x });
          const right = (f({ ...state, x: x + h }) - v) / h,
            left = (v - f({ ...state, x: x - h })) / h;
          if (
            Math.abs(right - left) >
            1e-3 * Math.max(1, Math.abs(right), Math.abs(left))
          )
            throw Error(
              "The one-sided slopes differ. The derivative may not exist here.",
            );
          showRes(
            "First derivative · numerical approximation",
            "≈ " + Number(((right + left) / 2).toPrecision(9)),
          );
        }
        if (extra === "quadratic") {
          const a = mathVal("qa"),
            b = mathVal("qb"),
            c = mathVal("qc");
          if (!a) throw Error("The quadratic coefficient must be nonzero.");
          const d = b * b - 4 * a * c;
          if (!Number.isFinite(d)) throw Error("Coefficients are too large.");
          if (d < 0)
            showRes(
              "Complex conjugate roots",
              format(-b / (2 * a)) +
                " ± " +
                format(Math.sqrt(-d) / (2 * Math.abs(a))) +
                "i",
            );
          else if (d === 0)
            showRes("Repeated root", "x = " + format(-b / (2 * a)));
          else {
            const q = -0.5 * (b + (b >= 0 ? 1 : -1) * Math.sqrt(d));
            showRes(
              "Real roots",
              [q / a, c / q]
                .sort((x, y) => x - y)
                .map(format)
                .join("，"),
            );
          }
        }
      } catch (err) {
        if (form.isConnected && run === revision) formError(err);
      }
    };
  }
  renderKeys();
  makeNumbers();
  refreshModes();
  selectTool(pageTitle ? "page" : "graph");
  return () => {
    events.abort();
    observ?.disconnect();
    cancelAnimationFrame(redrawId);
    root.replaceChildren();
  };
}
