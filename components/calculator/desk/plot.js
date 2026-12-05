const safe = (f, ...args) => {
  try {
    const n = f(...args);
    return Number.isFinite(n) ? n : NaN;
  } catch {
    return NaN;
  }
};
function frame(canvas) {
  const w = canvas.clientWidth,
    h = canvas.clientHeight,
    dpi = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpi);
  canvas.height = Math.round(h * dpi);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpi, dpi);
  ctx.fillStyle = "#172820";
  ctx.fillRect(0, 0, w, h);
  ctx.lineJoin = "round";
  ctx.font = "11px ui-monospace,monospace";
  return { w, h, c: ctx };
}
function line(c, x1, y1, x2, y2, color, width = 1) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}
function nice(n) {
  const base = 10 ** Math.floor(Math.log10(n)),
    a = n / base;
  return (a < 1.45 ? 1 : a < 3.35 ? 2 : a < 7.5 ? 5 : 10) * base;
}
function curve(canvas, f, span, pointer) {
  const { c, w, h } = frame(canvas);
  if (!w || !h) return;
  const pts = Array.from({ length: Math.ceil(w) + 1 }, (_, i) =>
    safe(f, ((2 * i) / w - 1) * span),
  );
  const sorted = pts.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) throw Error("No real points in this window.");
  const quant = (p) => sorted[Math.floor((sorted.length - 1) * p)];
  let low = Math.min(quant(0.025), 0),
    high = Math.max(quant(0.975), 0);
  const range = high - low || Math.max(1, Math.abs(high) * 0.2);
  if (
    !Number.isFinite(range) ||
    Math.max(Math.abs(low), Math.abs(high)) > 1e300
  )
    throw Error(
      "Values exceed the plot range. Adjust the expression or domain.",
    );
  if (range < 1e-280) {
    low = -1e-280;
    high = 1e-280;
  }
  low -= range * 0.22;
  high += range * 0.22;
  const py = (y) => (h * (high - y)) / (high - low),
    px = (x) => (w * (x / span + 1)) / 2;
  const xStep = nice((2 * span) / 6),
    yStep = nice((high - low) / 4);
  for (
    let i = Math.ceil(-span / (xStep / 4));
    i <= Math.floor(span / (xStep / 4));
    i++
  ) {
    const x = px((i * xStep) / 4);
    line(c, x, 0, x, h, i % 4 === 0 ? "#32483a" : "#23382c");
  }
  for (
    let i = Math.ceil(low / (yStep / 4));
    i <= Math.floor(high / (yStep / 4));
    i++
  ) {
    const y = py((i * yStep) / 4);
    line(c, 0, y, w, y, i % 4 === 0 ? "#32483a" : "#23382c");
  }
  const zeroY = py(0),
    zeroX = px(0);
  line(c, 0, zeroY, w, zeroY, "#708976");
  line(c, zeroX, 0, zeroX, h, "#708976");
  c.fillStyle = "#9cb3a0";
  c.textAlign = "center";
  for (let i = Math.ceil(-span / xStep); i <= Math.floor(span / xStep); i++) {
    const x = px(i * xStep);
    if (i !== 0 && x > 12 && x < w - 13)
      c.fillText(
        Number((i * xStep).toPrecision(3)),
        x,
        Math.max(12, Math.min(h - 5, zeroY + 14)),
      );
  }
  c.textAlign = "right";
  for (let i = Math.ceil(low / yStep); i <= Math.floor(high / yStep); i++) {
    const y = py(i * yStep);
    if (i !== 0 && y > 10 && y < h - 6)
      c.fillText(Number((i * yStep).toPrecision(3)), zeroX - 6, y + 4);
  }
  c.fillText("0", zeroX - 5, zeroY + 13);
  c.fillStyle = "#b3c8b7";
  c.fillText("x", w - 5, zeroY - 5);
  c.fillText("y", zeroX - 5, 12);
  c.save();
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  c.beginPath();
  let previous = NaN;
  pts.forEach((v, i) => {
    const y = py(v);
    if (!Number.isFinite(y) || y < -2 * h || y > 3 * h) {
      previous = NaN;
      return;
    }
    let join = Number.isFinite(previous) && Math.abs(y - previous) < h * 0.72;
    if (join && Math.abs(y - previous) > h * 0.1) {
      const mid = py(safe(f, (((i - 0.5) * 2) / w - 1) * span));
      join =
        Number.isFinite(mid) && Math.abs(mid - (y + previous) / 2) < h * 0.1;
    }
    if (join) c.lineTo(i, y);
    else c.moveTo(i, y);
    previous = y;
  });
  c.strokeStyle = "#99ecc0";
  c.lineWidth = 2.6;
  c.shadowBlur = 5;
  c.shadowColor = "#91e4b537";
  c.stroke();
  c.restore();
  if (pointer !== null && pointer !== undefined) {
    const x = (pointer * 2 - 1) * span,
      v = safe(f, x),
      y = py(v);
    if (Number.isFinite(y) && y >= 0 && y <= h) {
      c.setLineDash([3, 4]);
      line(c, px(x), 0, px(x), h, "#a0bca6");
      c.setLineDash([]);
      c.beginPath();
      c.arc(px(x), y, 4, 0, Math.PI * 2);
      c.fillStyle = "#f29b63";
      c.fill();
      return (
        "x = " + Number(x.toPrecision(4)) + "   y = " + Number(v.toPrecision(4))
      );
    }
  }
  return "";
}
function surface(canvas, f, span, azimuth) {
  const { c, w, h } = frame(canvas);
  if (!w || !h) return;
  const N = 28;
  const rows = Array.from({ length: N + 1 }, (_, j) =>
    Array.from({ length: N + 1 }, (_, i) => {
      const x = (2 * i) / N - 1,
        y = (2 * j) / N - 1;
      return { x, y, z: safe(f, x * span, y * span) };
    }),
  );
  const zs = rows
    .flat()
    .map((v) => v.z)
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  if (zs.length < 2) throw Error("No real surface in this window.");
  let zmin = zs[0],
    zmax = zs.at(-1),
    zspan = zmax - zmin || 1;
  const cs = Math.cos(azimuth),
    sn = Math.sin(azimuth),
    sz = Math.min(w * 0.235, h * 0.4);
  function proj(x, y, z) {
    const depth = x * sn + y * cs;
    return [
      w / 2 + sz * (x * cs - y * sn),
      h * 0.55 + sz * (depth * 0.42 - z * 0.7),
      depth,
    ];
  }
  const view = (v) => proj(v.x, v.y, ((v.z - zmin) / zspan) * 1.5 - 0.68);
  for (let k = -4; k <= 4; k++) {
    const a = proj(k / 4, -1, -0.78),
      b = proj(k / 4, 1, -0.78),
      d = proj(-1, k / 4, -0.78),
      e = proj(1, k / 4, -0.78);
    line(c, a[0], a[1], b[0], b[1], "#364e3e");
    line(c, d[0], d[1], e[0], e[1], "#364e3e");
  }
  const faces = [];
  for (let j = 0; j < N; j++)
    for (let i = 0; i < N; i++) {
      const vs = [
        rows[j][i],
        rows[j][i + 1],
        rows[j + 1][i + 1],
        rows[j + 1][i],
      ];
      if (vs.some((v) => !Number.isFinite(v.z))) continue;
      const pts = vs.map(view),
        level = vs.reduce((a, v) => a + (v.z - zmin) / zspan, 0) / 4;
      faces.push({ pts, level, depth: pts.reduce((a, p) => a + p[2], 0) / 4 });
    }
  if (!faces.length) throw Error("No continuous surface in this window.");
  faces.sort((a, b) => a.depth - b.depth);
  for (const face of faces) {
    const { level, pts } = face;
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    pts.slice(1).forEach((p) => c.lineTo(p[0], p[1]));
    c.closePath();
    c.fillStyle =
      "hsl(" +
      Math.round(160 - level * 18) +
      " 28% " +
      Math.round(16 + level * 21) +
      "%)";
    c.fill();
    c.strokeStyle = "rgba(155,232,187,.55)";
    c.lineWidth = 0.65;
    c.stroke();
  }
  c.fillStyle = "#bdd7c4";
  c.font = "italic 13px Georgia";
  for (const [s, v] of [
    ["x", proj(1.15, -1.04, -0.82)],
    ["y", proj(-1.08, 1.14, -0.82)],
  ])
    c.fillText(s, v[0], v[1]);
  return (
    "z ∈ [" +
    Number(zmin.toPrecision(4)) +
    ", " +
    Number(zmax.toPrecision(4)) +
    "]"
  );
}
export { curve, surface };
