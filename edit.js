// Edit mode: Shift + E. Click to select, drag to move, arrows nudge, sliders change size and spacing.
// Changes save in this browser automatically. "Download layout" saves layout.json: drop it in this folder to keep them for good.
(function () { try {
  const KEY = "1ea-layout-v3", OLD = "1ea-layout-v2";
  const sel = ".scr .h, .scr .big, .scr .p, .scr .dia, .scr .beat4, .scr .fact, .scr .num, .rig .stage, .rig .panel";
  const els = [...document.querySelectorAll(sel)];
  const secsAll = [...document.querySelectorAll("section")];
  els.forEach(e => { const sec = e.closest("section"); const si = secsAll.indexOf(sec); const k = [...sec.querySelectorAll(sel)].indexOf(e); e.dataset.ed = si + "-" + k; });
  const isText = e => e.matches(".h, .big, .p, .num");
  els.forEach(e => { const cs = getComputedStyle(e); e._base = { fs: parseFloat(cs.fontSize), lh: parseFloat(cs.lineHeight) / parseFloat(cs.fontSize) || 1.2, ls: parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize) || 0, w: e.getBoundingClientRect().width }; });
  let L = {};
  const norm = v => Array.isArray(v) ? { x: v[0], y: v[1] } : (v || {});
  function applyOne(e) {
    const v = norm(L[e.dataset.ed]); const b = e._base;
    e.style.translate = (v.x || v.y) ? `${v.x || 0}px ${v.y || 0}px` : "";
    if (isText(e)) {
      e.style.fontSize = v.size ? `${(b.fs * v.size / 100).toFixed(2)}px` : "";
      e.style.letterSpacing = v.ls != null ? `${(v.ls / 100).toFixed(3)}em` : "";
      e.style.lineHeight = v.lh ? (v.lh / 100).toFixed(2) : "";
      e.style.scale = "";
    } else e.style.scale = v.size ? String(v.size / 100) : "";
    e.style.maxWidth = v.w ? `${(b.w * v.w / 100).toFixed(0)}px` : ""; e.style.width = v.w ? `${(b.w * v.w / 100).toFixed(0)}px` : "";
    e.style.textAlign = v.al || "";
    e.style.marginTop = v.mt ? `${v.mt}px` : ""; e.style.marginBottom = v.mb ? `${v.mb}px` : "";
    if (e.matches(".dia")) spaceDots(e, (v.dx || 100) / 100, (v.dy || 100) / 100, v.items || {});
  }
  // spread or tighten the dots of a diagram without stretching them
  function spaceDots(box, fx, fy, items) {
    const g = box.querySelector("svg > g"); if (!g) return;
    const kids = [...g.children];
    if (!box._orig) {
      try { const bb = g.getBBox(); box._c = [bb.x + bb.width / 2, bb.y + bb.height / 2]; } catch (e) { return; }
      box._orig = kids.map(k => { const o = {}; for (const a of ["cx", "cy", "x", "y", "x1", "x2", "y1", "y2"]) if (k.hasAttribute(a)) o[a] = parseFloat(k.getAttribute(a)); return o; });
    }
    const [cx, cy] = box._c;
    kids.forEach((k, i) => { const o = box._orig[i]; if (!o) return; const off = items[i] || [0, 0];
      for (const a in o) { const isX = a[0] === "x" || a === "cx"; const c = isX ? cx : cy, f = isX ? fx : fy; k.setAttribute(a, (c + (o[a] - c) * f + (isX ? off[0] : off[1])).toFixed(2)); } });
  }
  const apply = () => els.forEach(applyOne);
  setTimeout(() => els.forEach(e => e.matches('.dia') && applyOne(e)), 600);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(L)); } catch (e) { } };
  try { const s = localStorage.getItem(KEY) || localStorage.getItem(OLD); if (s) { L = JSON.parse(s); apply(); } } catch (e) { }
  if (!Object.keys(L).length) fetch("layout.json").then(r => r.ok ? r.json() : {}).then(j => { L = j || {}; apply(); }).catch(() => { });

  const $ = id => document.getElementById(id), panel = $("edpanel");
  const F = [["edDx", "dx", 100, v => v + "%"], ["edDy", "dy", 100, v => v + "%"], ["edSize", "size", 100, v => v + "%"], ["edW", "w", 100, v => v + "%"], ["edLs", "ls", null, v => (v / 100).toFixed(2)], ["edLh", "lh", null, v => (v / 100).toFixed(2)], ["edMt", "mt", 0, v => v + "px"], ["edMb", "mb", 0, v => v + "px"]];
  function fill() {
    panel.classList.toggle("none", !cur);
    if (!cur) { $("edName").textContent = "Select something"; return; }
    document.querySelectorAll("#edAlign button").forEach(bt => bt.classList.toggle("on", norm(L[cur.dataset.ed]).al === bt.dataset.a)); $("edAlign").style.display = isText(cur) ? "" : "none";
    $("edName").textContent = (cur.matches(".big") ? "Title" : cur.matches(".h") ? "Heading" : cur.matches(".p") ? "Text" : cur.matches(".num") ? "Number" : "Block") + ": " + (cur.textContent || "").trim().slice(0, 24);
    const v = norm(L[cur.dataset.ed]), b = cur._base;
    for (const [id, k, def, fmt] of F) {
      let val = v[k]; if (val == null) val = k === "ls" ? Math.round(b.ls * 100) : k === "lh" ? Math.round(b.lh * 100) : def;
      $(id).value = val; $(id + "V").textContent = fmt(+val);
      const textOnly = (k === "ls" || k === "lh"), diaOnly = (k === "dx" || k === "dy"); $(id).parentElement.style.display = (textOnly && !isText(cur)) || (diaOnly && !cur.matches(".dia")) ? "none" : "";
    }
  }
  for (const [id, k, , fmt] of F) $(id).addEventListener("input", e => {
    if (!cur) return; const id2 = cur.dataset.ed; const v = norm(L[id2]); v[k] = +e.target.value; L[id2] = v; $(id + "V").textContent = fmt(+e.target.value); applyOne(cur); save();
  });
  document.querySelectorAll("#edAlign button").forEach(bt => bt.onclick = () => { if (!cur) return; const v = norm(L[cur.dataset.ed]); v.al = v.al === bt.dataset.a ? undefined : bt.dataset.a; L[cur.dataset.ed] = v; applyOne(cur); save(); fill(); });
  $("edClear").onclick = () => { if (!cur) return; delete L[cur.dataset.ed]; applyOne(cur); save(); fill(); };

  let on = false, cur = null, drag = null, itemDrag = null, resize = null;
  const handle = document.createElement("div"); handle.id = "edHandle"; document.body.appendChild(handle);
  (function place() { requestAnimationFrame(place); const show = on && cur && isText(cur); handle.classList.toggle("show", !!show); if (!show) return; const r = cur.getBoundingClientRect(); handle.style.left = r.right + "px"; handle.style.top = (r.top + r.height / 2) + "px"; })();
  function toggle() {
    on = !on; document.body.classList.toggle("editing", on);
    els.forEach(e => e.classList.toggle("ed", on));
    if (!on && cur) { cur.classList.remove("sel"); cur = null; }
    fill();
  }
  addEventListener("keydown", e => {
    if (e.shiftKey && (e.key === "E" || e.key === "e")) { e.preventDefault(); toggle(); return; }
    if (!on || !cur || !e.key.startsWith("Arrow") || e.target.tagName === "INPUT") return;
    e.preventDefault(); const st = e.shiftKey ? 10 : 1, id = cur.dataset.ed, v = norm(L[id]);
    v.x = v.x || 0; v.y = v.y || 0;
    if (e.key === "ArrowLeft") v.x -= st; if (e.key === "ArrowRight") v.x += st; if (e.key === "ArrowUp") v.y -= st; if (e.key === "ArrowDown") v.y += st;
    L[id] = v; applyOne(cur); save();
  }, true);
  addEventListener("pointerdown", e => {
    if (!on || e.target.closest("#edpanel, #editbar")) return;
    if (e.target === handle) { e.preventDefault(); e.stopPropagation(); const v = norm(L[cur.dataset.ed]); resize = { x: e.clientX, w0: cur.getBoundingClientRect().width, id: cur.dataset.ed }; return; }
    const t = e.target.closest(".ed"); if (!t) return;
    e.preventDefault(); e.stopPropagation();
    // inside an already selected diagram: grab a single dot or label
    if (t === cur && t.matches(".dia") && /^(circle|text|line)$/.test(e.target.tagName)) {
      const g = t.querySelector("svg > g"), idx = [...g.children].indexOf(e.target), m = t.querySelector("svg").getScreenCTM();
      const v = norm(L[t.dataset.ed]); v.items = v.items || {}; const o = v.items[idx] || [0, 0];
      document.querySelectorAll(".edsel").forEach(x => x.classList.remove("edsel")); e.target.classList.add("edsel");
      itemDrag = { x: e.clientX, y: e.clientY, o0: [...o], idx, k: 1 / (m ? m.a : 1), id: t.dataset.ed }; return;
    }
    if (cur) cur.classList.remove("sel"); cur = t; t.classList.add("sel"); fill();
    const v = norm(L[t.dataset.ed]); drag = { x: e.clientX, y: e.clientY, v0: { ...v }, id: t.dataset.ed };
  }, true);
  addEventListener("pointermove", e => {
    if (itemDrag) { const v = norm(L[itemDrag.id]); v.items = v.items || {}; v.items[itemDrag.idx] = [Math.round((itemDrag.o0[0] + (e.clientX - itemDrag.x) * itemDrag.k) * 10) / 10, Math.round((itemDrag.o0[1] + (e.clientY - itemDrag.y) * itemDrag.k) * 10) / 10]; L[itemDrag.id] = v; applyOne(cur); return; }
    if (resize) { const v = norm(L[resize.id]); v.w = Math.max(15, Math.round((resize.w0 + e.clientX - resize.x) / cur._base.w * 100)); L[resize.id] = v; applyOne(cur); fill(); return; }
    if (!drag) return; const v = norm(L[drag.id]); v.x = Math.round((drag.v0.x || 0) + e.clientX - drag.x); v.y = Math.round((drag.v0.y || 0) + e.clientY - drag.y); L[drag.id] = v; applyOne(cur); });
  addEventListener("pointerup", () => { if (drag || itemDrag || resize) { drag = null; itemDrag = null; resize = null; save(); } });
  $("edExport").onclick = () => {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(L, null, 1)], { type: "application/json" })); a.download = "layout.json"; a.click();
  };
  $("edReset").onclick = () => { if (!confirm("Reset every change on the page?")) return; L = {}; apply(); save(); fill(); };
} catch (err) { console.warn("edit mode could not start", err); } })();

// Footer: a still field of dots, sparse at the top, dense at the bottom.
// Hover lights the dots under the cursor yellow; a click sends a yellow ring rippling out across the field.
(function () {
  const cv = document.getElementById("dotfield"); if (!cv) return;
  const ctx = cv.getContext("2d"); let W, H, D = 1, pts = [], mx = -999, my = -999, heat, rings = [];
  function build() {
    D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0);
    const S = Math.max(18, W / 64); pts = [];
    for (let y = S / 2; y < H - 70; y += S) for (let x = S / 2; x < W; x += S) {
      const depth = y / (H - 70);
      const keep = Math.pow(depth, 1.6) + 0.04;
      if (Math.random() < keep) pts.push({ x, y, depth, s: S });
    }
    heat = new Float32Array(pts.length);
  }
  new ResizeObserver(build).observe(cv);
  const host = cv.parentElement;
  host.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  host.addEventListener("pointerleave", () => { mx = my = -999; });
  host.addEventListener("pointerdown", e => { if (document.body.classList.contains("editing")) return; const r = cv.getBoundingClientRect(); rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() }); });
  let vis = false; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(cv);
  function tick(now) {
    requestAnimationFrame(tick); if (!vis || !pts.length) return;
    ctx.clearRect(0, 0, W, H);
    const maxR = Math.hypot(W, H), SPEED = 0.9, BAND = 55;                 // px per ms, ring thickness
    rings = rings.filter(r => (now - r.t0) * SPEED < maxR + BAND);
    const grey = new Path2D(), yel = new Path2D();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i]; let x = p.x, y = p.y, push = 0;
      const dx = x - mx, dy = y - my, d = Math.hypot(dx, dy), R = 150;
      if (d < R) { const f = 1 - d / R; heat[i] = Math.max(heat[i], f); x += dx / (d || 1) * f * 14; y += dy / (d || 1) * f * 14; }
      for (const r of rings) {
        const rad = (now - r.t0) * SPEED, rx = p.x - r.x, ry = p.y - r.y, rd = Math.hypot(rx, ry), band = 1 - Math.abs(rd - rad) / BAND;
        if (band > 0) { const fade = Math.max(0, 1 - rad / maxR) * 0.6 + 0.4; push = Math.max(push, band * fade); x += rx / (rd || 1) * band * 10 * fade; y += ry / (rd || 1) * band * 10 * fade; }
      }
      heat[i] *= 0.94;
      const glow = Math.max(heat[i], push), r = p.s * (0.14 + 0.2 * p.depth) * (1 + glow * 0.9);
      const lit = heat[i] > 0.12 || push > 0.3; (lit ? yel : grey).moveTo(x + r, y); (lit ? yel : grey).arc(x, y, r, 0, 6.283);
    }
    ctx.fillStyle = "#4a4546"; ctx.fill(grey); ctx.fillStyle = "#F3EF12"; ctx.fill(yel);
  }
  requestAnimationFrame(tick);
})();

// Seam between the dark Sources page and the yellow closing page: rows of big dots that grow into yellow
(function () {
  const cv = document.getElementById("seam"); if (!cv) return;
  const ctx = cv.getContext("2d"), sec = cv.parentElement; let W, H, D, S, cols, rows = 7, mx = -999, my = -999, heat;
  function build() { D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; ctx.setTransform(D, 0, 0, D, 0, 0); S = H / rows; cols = Math.ceil(W / S) + 2; heat = new Float32Array(cols * rows); }
  new ResizeObserver(build).observe(cv);
  addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  let vis = false; new IntersectionObserver(es => vis = es[0].isIntersecting).observe(cv);
  function tick(now) {
    requestAnimationFrame(tick); if (!vis) return;
    const t = now / 1000, r0 = sec.getBoundingClientRect();
    const grow = Math.min(1, Math.max(0, (innerHeight - r0.top) / (innerHeight * 0.9)));   // dots swell as the page arrives
    ctx.clearRect(0, 0, W, H); ctx.fillStyle = "#231F20"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#F3EF12"; const path = new Path2D();
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const i = r * cols + c, off = (r % 2) * S / 2;
      const x = c * S - S / 2 + off, y = r * S + S / 2;
      const d = Math.hypot(x - mx, y - my); if (d < 220) heat[i] = Math.max(heat[i], 1 - d / 220); heat[i] *= 0.95;
      const depth = (r + 1) / rows;                                   // 0 near black, 1 at the yellow
      const wave = 0.06 * Math.sin(t * 2.2 + c * 0.45 + r * 0.8);
      let rad = S * (0.06 + 0.66 * Math.pow(depth, 1.5) * (0.55 + 0.45 * grow) + wave * depth + heat[i] * 0.28);
      rad = Math.max(0, rad);
      path.moveTo(x + rad, y); path.arc(x, y, rad, 0, 6.283);
    }
    ctx.fill(path); ctx.fillRect(0, (rows - 0.5) * S, W, H);
  }
  requestAnimationFrame(tick);
})();
