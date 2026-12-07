// 1e&A site
(function () {
  const Y = "#F3EF12", K = "#231F20", W = "#ECEAE2", F = "#4d4849";
  const S = window.SFX, Dr = S.D;

  // ---------- sound unlock button ----------
  const sb = document.getElementById("sound");
  sb.addEventListener("click", () => S.unlock());
  S.onUnlock(() => { sb.classList.add("on"); setTimeout(() => current && enter(current, true), 300); });

  // ---------- diagram specs: [label, beat, dur, sound, y, r, color, bold, anchor, labelDx] ----------
  // GROOVE: type your own syllables for the Waka Waka hook here
  const GROOVE_LABELS = ["1", "2", "3", "4", "5", "6"];
  const SPEC = {
    key: { theme: "light", h: 200, ly: 182, pitchY: m => 150 - (m - 60) * 9, rad: [7, 4, 12, 8, 8, 12], rows: [{ bpm: 96, x0: 25, sx: 100, back: "waltz", notes: [
      ["Hap", 0, .75, 67], ["py", .75, .25, 67, 0, 0, 0, 0, 0, -10], ["BIRTH", 1, 1, 69, 0, 0, "a", 1, 1, 0, 34], ["day", 2, 1, 67], ["to", 3, 1, 72], ["YOU", 4, 2, 71, 0, 0, "a", 1]] }] },
    rhythm: { h: 120, ly: 100, rows: [{ bpm: 104, x0: 20, sx: 92, y: 55, notes: [
      ["hap", 0, .75, 72, 0, 10, "n", 1], ["py", .75, .25, 72, 0, 0, 0, 0, 0, -9], ["and", 1, .5, 72, 0, 0, 0, 0, 0, 9], ["you", 1.5, .5, 72], ["know", 2, .75, 72, 0, 10, "n", 1], ["it", 2.75, .25, 71, 0, 0, 0, 0, 0, -7],
      ["clap", 3, .5, 72, 0, 0, 0, 0, 0, 10], ["your", 3.5, .5, 74], ["hands", 4, 1, 76, 0, 10, "n", 1], ["CLAP", 5, .5, "clap", 0, 11, "y", 1, 1], ["CLAP", 6, .5, "clap", 0, 11, "y", 1]] }] },
    pitch: { h: 210, ly: 196, pitchY: m => 175 - (m - 60) * 9, rows: [{ bpm: 132, x0: 14, sx: 32, notes: [
      ["we", 0, 1, 62, 0, 5, "n", 1], ["wish", 1, 1, 67, 0, 6, "n", 1], ["", 2, .5, 67, 0, 3], ["", 2.5, .5, 69, 0, 3], ["", 3, .5, 67, 0, 3], ["", 3.5, .5, 66, 0, 3], ["", 4, 1, 64, 0, 3], ["", 5, 1, 64, 0, 3],
      ["we", 6, 1, 64, 0, 6, "n", 1], ["wish", 7, 1, 69, 0, 8, "n", 1], ["", 8, .5, 69, 0, 3.5], ["", 8.5, .5, 71, 0, 3.5], ["", 9, .5, 69, 0, 3.5], ["", 9.5, .5, 67, 0, 3.5], ["", 10, 1, 66, 0, 3.5], ["", 11, 1, 62, 0, 3.5],
      ["we", 12, 1, 62, 0, 7, "n", 1], ["WISH", 13, 1, 71, 0, 13, "y", 1, 1], ["", 14, .5, 71, 0, 4], ["", 14.5, .5, 72, 0, 4], ["", 15, .5, 71, 0, 4], ["", 15.5, .5, 69, 0, 4], ["", 16, 1, 67, 0, 4], ["", 17, 1, 64, 0, 4]] }] },
    beat: { h: 290, rows: [
      { bpm: 100, x0: 30, sx: 90, y: 34, ly: 66, counts: ["1", "2", "3", "1", "2", "3"], cy: 112, notes: [
        ["birth", 0, 1, 69, 0, 10, "y", 1], ["day", 1, 1, 67, 0, 6], ["to", 2, 1, 72, 0, 6], ["you", 3, 2, 71, 0, 10, "y", 1], ["ha", 5, .75, 67, 0, 6], ["ppy", 5.75, .25, 67, 0, 5]] },
      { bpm: 100, x0: 30, sx: 70, y: 180, ly: 212, counts: ["1", "2", "3", "4", "1", "2", "3", "4"], cy: 258, gap: 1, notes: [
        ["jin", 0, 1, 64, 0, 10, "y", 1, 1], ["gle", 1, 1, 64, 0, 6], ["bells", 2, 2, 64, 0, 6], ["jin", 4, 1, 64, 0, 10, "y", 1], ["gle", 5, 1, 64, 0, 6], ["bells", 6, 2, 64, 0, 6]] }] },
    tempo: { h: 230, rows: [
      { bpm: 70, x0: 30, sx: 163 * 60 / 70, y: 45, ly: 82, tag: "slow · 70 bpm", notes: [["jin", 0, 1, 64, 0, 8], ["gle", 1, 1, 64, 0, 6], ["bells", 2, 2, 64, 0, 11, "y", 1, 1]] },
      { bpm: 140, x0: 30, sx: 163 * 60 / 140, y: 165, ly: 202, tag: "fast · 140 bpm", gap: .6, notes: [["jin", 0, 1, 64, 0, 8], ["gle", 1, 1, 64, 0, 6], ["bells", 2, 2, 64, 0, 11, "y", 1], ["jin", 4, 1, 64, 0, 8], ["gle", 5, 1, 64, 0, 6], ["bells", 6, 2, 64, 0, 11, "y", 1]] }] },
    groove: { h: 200, rows: [{ bpm: 108, x0: 60, sx: 160, ly: 95, notes: [
      [GROOVE_LABELS[0], 0, .5, "tap", 62, 6], [GROOVE_LABELS[1], .5, .5, "wood", 42, 6], [GROOVE_LABELS[2], 1, .5, "tap", 62, 6], [GROOVE_LABELS[3], 1.5, .5, "wood", 42, 6],
      [GROOVE_LABELS[4], 2, 1, "hit", 30, 14, "y", 1, 1], [GROOVE_LABELS[5], 3, 1, "hit", 30, 14, "y", 1]], feet: { y: 150, ly: 182, beats: [0, 1, 2, 3] } }] },
    sync: { cycle: 1, h: 140, rows: [{ bpm: 96, x0: 30, sx: 180, y: 55, ly: 100, notes: [
      ["1", 0, .5, "kick", 0, 5], ["and", .5, .5, "clap", 0, 11, "y", 1, 1], ["2", 1, .5, "kick", 0, 5], ["and", 1.5, .5, "clap", 0, 11, "y", 1], ["3", 2, .5, "kick", 0, 5], ["and", 2.5, .5, "clap", 0, 11, "y", 1], ["4", 3, .5, "kick", 0, 5]] }] },
  };
  const NS = "http://www.w3.org/2000/svg";
  const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
  const HOLD = new Set(["YOU", "you", "bells", "WISH", "hands"]);

  function build(box) {
    const spec = SPEC[box.dataset.d], light = spec.theme === "light";
    const col = { n: light ? K : W, a: light ? "#6f6b66" : W, y: light ? K : Y, f: light ? "#b9b41a" : F };
    const svg = el("svg", { viewBox: `0 0 620 ${spec.h}` }, box); const G = el("g", {}, svg);
    const items = [];
    spec.rows.forEach((row, ri) => {
      if (row.tag) el("text", { x: 0, y: row.y - 26, class: "lab" }, G).textContent = row.tag;
      row.notes.forEach((n, ni) => {
        const [lab, t, d, snd, yy, rr, c, bold, anchor, ldx, ddx] = n;
        const x = row.x0 + t * row.sx + (ddx || 0);
        const y = spec.pitchY && typeof snd === "number" ? spec.pitchY(snd) : (yy || row.y || 60);
        const r = rr || (spec.rad ? spec.rad[ni] : 6);
        if (d > 1 && HOLD.has(lab)) el("line", { x1: x + r + 6, x2: Math.min(610, row.x0 + (t + d) * row.sx - 10), y1: y, y2: y, stroke: col.n, "stroke-width": 2.5, "stroke-linecap": "round", opacity: .35 }, G);
        const ci = el("circle", { cx: x, cy: y, r, fill: col[c || "n"] }, G);
        if (anchor) { ci.classList.add("anchor"); ci.dataset.c = col[c || "n"]; }
        const tx = lab === "" ? null : el("text", { x: x + (ldx || 0), y: row.ly || spec.ly, class: bold ? "b" : "" }, G); if (tx) tx.textContent = lab;
        items.push({ ci, tx, row: ri, t, d, snd, vel: spec.vel ? spec.vel[ni] : (r > 9 ? 1 : r < 5 ? .6 : .8) });
      });
      if (row.counts) row.counts.forEach((c, i) => {
        const x = row.x0 + i * row.sx;
        const dot = el("circle", { cx: x, cy: row.cy - 16, r: c === "1" ? 4 : 2.5, fill: c === "1" ? (light ? K : Y) : col.f }, G);
        const tx = el("text", { x, y: row.cy }, G); tx.textContent = c;
        items.push({ ci: dot, tx, row: ri, t: i, d: .3, snd: c === "1" ? "click1" : "click", count: 1 });
      });
      if (row.feet) {
        row.feet.beats.forEach(b => { const ci = el("circle", { cx: row.x0 + b * row.sx, cy: row.feet.y, r: 7, fill: col.f }, G); items.push({ ci, row: ri, t: b, d: .3, snd: "kick2", vel: .8 }); });
      }
    });
    requestAnimationFrame(() => { try { const bb = G.getBBox(); G.setAttribute("transform", `translate(${(620 - bb.width) / 2 - bb.x},0)`); } catch (e) { } });
    let timers = [], bus = null;
    const stop = () => { timers.forEach(clearTimeout); timers = []; if (bus) { const b = bus, t = S.AC.currentTime; b.gain.setTargetAtTime(0, t, 0.04); setTimeout(() => b.disconnect(), 400); bus = null; } items.forEach(it => { it.ci.classList.remove("on"); it.tx && it.tx.classList.remove("on"); }); };
    const play = () => {
      stop(); const AC = S.AC; bus = AC.createGain(); bus.connect(S.master); S.setOut(bus); const t0 = AC.currentTime + 0.1; let off = 0;
      spec.rows.forEach((row, ri) => {
        const spb = 60 / row.bpm; off += (row.gap || 0) * (ri ? spb : 0); let end = 0;
        let its = items.filter(it => it.row === ri);
        if (spec.cycle) {   // pass 1: only the counts, pass 2: only the ands, pass 3: everything
          const pass = box._pass = ((box._pass ?? -1) + 1) % 3;
          const keep = it => pass === 2 || (pass === 0 ? it.snd !== "clap" : it.snd === "clap");
          items.forEach(it => { const m = !keep(it); it.ci.classList.toggle("mute", m); it.tx && it.tx.classList.toggle("mute", m); });
          its = its.filter(keep);
        }
        its.forEach(it => {
          const at = t0 + off + it.t * spb, dur = it.d * spb, s = it.snd;
          if (typeof s === "number") S.piano(s, at, dur, it.vel);
          else if (s === "click1") Dr.click(at, true); else if (s === "click") Dr.click(at, false);
          else Dr[s](at, it.vel || 1);
          const ms = (at - AC.currentTime) * 1000;
          timers.push(setTimeout(() => { it.ci.classList.add("on"); it.tx && it.tx.classList.add("on"); }, ms));
          timers.push(setTimeout(() => { it.ci.classList.remove("on"); it.tx && it.tx.classList.remove("on"); }, ms + Math.max(170, Math.min(dur * 1000, 520))));
          end = Math.max(end, it.t + it.d);
        });
        if (row.back) for (let b = 0; b < Math.ceil(end); b++) { const at = t0 + off + b * spb; row.back === "waltz" ? (b % 3 === 0 ? Dr.kick(at, .7) : Dr.hat(at, .7)) : (b % 2 === 0 ? Dr.kick(at, .6) : Dr.snareSoft(at, .5)); }
        off += end * spb;
      });
      S.setOut(null);
      timers.push(setTimeout(() => box._loopNext && box._loopNext(), (t0 + off - AC.currentTime) * 1000 + 1600));
    };
    box._play = play; box._stop = stop;
  }
  document.querySelectorAll(".dia").forEach(build);
  // ---------- word-by-word text reveal ----------
  document.querySelectorAll(".scr .p, .scr .h, .scr .big").forEach(blk => {
    blk.classList.remove("rv"); blk.classList.add("words"); let i = 0;
    const wrap = node => { const w = document.createElement("span"); w.className = "w"; const inner = document.createElement("span"); inner.style.setProperty("--i", i++); w.appendChild(inner); return [w, inner]; };
    [...blk.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const [w, inner] = wrap(); inner.textContent = part; frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR" && !n.classList.contains("anchor")) {
        const [w, inner] = wrap(); n.replaceWith(w); inner.appendChild(n);
      }
    });
  });


  // ---------- the 1 e & a beat ----------
  const b4 = [...document.querySelectorAll(".beat4 i")];
  let b4timer = null;
  const b4s = [...document.querySelectorAll(".beat4 .b4")], b4n = document.getElementById("b4n");
  function b4start() {
    b4stop(); const AC = S.AC; let t = AC.currentTime + 0.1, k = 0; const spb = 60 / 94 / 4;   // sixteenth notes at 94 bpm
    const hit = (beat, sub) => {
      if (sub === 0) { Dr.hat(t, 1); if (beat % 2 === 0) Dr.kick(t, 1); else Dr.snare(t, 0.95); }
      else if (sub === 2) { Dr.hat(t, 0.7); if (beat === 2) Dr.kick(t, 0.7); }
      else Dr.hat(t, 0.38);
    };
    const tick = () => {
      while (t < AC.currentTime + 0.15) {
        const sub = k % 4, beat = Math.floor(k / 4) % 4; hit(beat, sub); const ms = (t - AC.currentTime) * 1000;
        setTimeout(() => { b4.forEach(x => x.classList.remove("on")); b4s.forEach(x => x.classList.remove("on")); b4[sub].classList.add("on"); b4s[sub] && b4s[sub].classList.add("on"); if (sub === 0 && b4n) b4n.textContent = beat + 1; }, ms);
        setTimeout(() => { b4[sub].classList.remove("on"); }, ms + 120);
        t += spb; k++;
      }
    };
    tick(); b4timer = setInterval(tick, 40);
  }
  function b4stop() { clearInterval(b4timer); b4timer = null; b4.forEach(x => x.classList.remove("on")); b4s.forEach(x => x.classList.remove("on")); if (b4n) b4n.textContent = 1; }

  // ---------- sections: reveal + autoplay ----------
  const secs = [...document.querySelectorAll("section.scr")];
  let current = null;
  function enter(sec, force) {
    if (current === sec && !force) return;
    current = sec; sec.classList.add("in");
    if (!S.ready) return;
    if (sec.id === "count") setTimeout(() => current === sec && b4start(), 500);
    const d = sec.querySelector(".dia");
    if (d) { d._stop(); d._pass = -1; d._loopNext = () => current === sec && d._play(); clearTimeout(d._t); d._t = setTimeout(() => current === sec && d._play(), 700); }
  }
  function leave(sec) { if (sec.id === "count") b4stop(); const d = sec.querySelector(".dia"); if (d) { d._loopNext = null; clearTimeout(d._t); d._stop(); } }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (current && current !== e.target) leave(current); enter(e.target); } }), { threshold: 0.55 });
  secs.forEach(s => io.observe(s));

  // ---------- heavy smooth scroll with snapping ----------
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.4, smoothWheel: true }); window.__lenis = lenis;
    if (window.Snap) { const snap = new Snap(lenis, { type: "proximity", distanceThreshold: "28%", duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3), debounce: 220 }); snap.addElements(secs.filter(x => !x.closest(".hwrap")), { align: ["start"] }); window.__snap = snap; const ft = document.getElementById("foot"); if (ft) snap.addElement(ft, { align: ["end"] }); }
    (function r(t) { lenis.raf(t); requestAnimationFrame(r); })();
  }

  // ---------- horizontal scroll: the music terms slide left to right while you scroll down ----------
  (function () {
    const wrap = document.getElementById("hwrap"), track = document.getElementById("htrack");
    if (!wrap || !track) return;
    const panels = [...track.children], n = panels.length;
    wrap.style.setProperty("--n", n);
    let snapIds = [];
    function layout() {
      if (window.__snap) {
        snapIds.forEach(f => { try { typeof f === "function" ? f() : window.__snap.remove && window.__snap.remove(f); } catch (e) { } });
        const top = wrap.getBoundingClientRect().top + scrollY;
        snapIds = panels.map((_, k) => window.__snap.add(top + k * innerHeight));
      }
      update();
    }
    function update() {
      const top = wrap.getBoundingClientRect().top, total = wrap.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -top / Math.max(1, total)));
      track.style.transform = `translate3d(${-p * (n - 1) * 100}vw,0,0)`;
    }
    if (lenis) lenis.on("scroll", update); addEventListener("scroll", update, { passive: true });
    addEventListener("resize", layout); setTimeout(layout, 50); layout();
  })();

  // ---------- whole-screen colour change between yellow and black chapters ----------
  (function () {
    const Yc = "#F3EF12", Kc = "#231F20";
    const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const A = hx(a), B = hx(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };
    const blocks = [...document.querySelectorAll("section, .gap, .tz, .fx, .hwrap, footer")];
    const themeOf = el => el.classList.contains("gap") ? (el.classList.contains("light") ? Yc : Kc) : el.classList.contains("hwrap") ? Kc : (el.dataset.theme === "light" ? Yc : Kc);
    const ease = t => t * t * (3 - 2 * t);
    let last = "";
    (function paint() {
      const mid = innerHeight / 2; let col = null;
      for (const el of blocks) {
        if (el.closest(".hwrap") && el !== el.closest(".hwrap")) continue;
        const r = el.getBoundingClientRect(); if (r.top > mid || r.bottom < mid) continue;
        if (el.classList.contains("tz")) col = mix(el.dataset.from, el.dataset.to, ease(Math.min(1, Math.max(0, (mid - r.top) / r.height))));
        else if (el.classList.contains("fx")) col = el.dataset.to;
        else col = themeOf(el);
        break;
      }
      if (col && col !== last) { document.documentElement.style.background = col; document.body.style.background = col; last = col; }
      requestAnimationFrame(paint);
    })();
  })();

  // ---------- dotted bands around the closing page: interactive, like the footer ----------
  (function () {
    document.querySelectorAll(".fx").forEach(fx => {
      const cv = fx.querySelector("canvas"), x = cv.getContext("2d"); let W, H, D, dots = [], mx = -999, my = -999, rings = [], vis = false, heat;
      const A = fx.dataset.from, B = fx.dataset.to;
      function build() {
        D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; x.setTransform(D, 0, 0, D, 0, 0);
        const S = Math.max(14, W / 90); dots = [];
        for (let yy = 0; yy < H; yy += S) for (let xx = (yy / S % 2) * S / 2; xx < W + S; xx += S) {
          const t = yy / H, n = (Math.random() - 0.5) * 0.35, r = S * 0.75 * Math.max(0, Math.min(1.15, 1 - t * 1.25 + n));
          if (r > 0.4) dots.push({ x: xx + (Math.random() - 0.5) * 2, y: yy + (Math.random() - 0.5) * 2, r });
        }
        heat = new Float32Array(dots.length);
      }
      new ResizeObserver(build).observe(cv);
      new IntersectionObserver(es => vis = es[0].isIntersecting).observe(cv);
      fx.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
      fx.addEventListener("pointerleave", () => { mx = my = -999; });
      fx.addEventListener("pointerdown", e => { if (document.body.classList.contains("editing")) return; const r = cv.getBoundingClientRect(); rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() }); });
      (function tick(now) {
        requestAnimationFrame(tick); if (!vis || !dots.length) return;
        x.fillStyle = B; x.fillRect(0, 0, W, H);
        const maxR = Math.hypot(W, H), SPEED = 0.9, BAND = 55;
        rings = rings.filter(r => (now - r.t0) * SPEED < maxR + BAND);
        const p1 = new Path2D(), p2 = new Path2D();
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i]; let px = d.x, py = d.y, push = 0;
          const dx = px - mx, dy = py - my, dd = Math.hypot(dx, dy), R = 150;
          if (dd < R) { const f = 1 - dd / R; heat[i] = Math.max(heat[i], f); px += dx / (dd || 1) * f * 14; py += dy / (dd || 1) * f * 14; }
          for (const rg of rings) { const rad = (now - rg.t0) * SPEED, rx = d.x - rg.x, ry = d.y - rg.y, rd = Math.hypot(rx, ry), band = 1 - Math.abs(rd - rad) / BAND;
            if (band > 0) { push = Math.max(push, band); px += rx / (rd || 1) * band * 10; py += ry / (rd || 1) * band * 10; } }
          heat[i] *= 0.94; const g = Math.max(heat[i], push), r = d.r * (1 + g * 0.8) + g * 2.5;
          const lit = g > 0.25; (lit ? p2 : p1).moveTo(px + r, py); (lit ? p2 : p1).arc(px, py, r, 0, 6.283);
        }
        x.fillStyle = A; x.fill(p1); x.fill(p2);
      })(0);
    });
  })();


  // ---------- hero logo: letter by letter heartbeat (1, e, &, a) ----------
  // The outline itself is warped every frame: each letter scales as a whole from its own base,
  // and only the joins between letters stretch, so the shape stays one piece.
  (function () {
    const P = document.getElementById("logoFull"), dot = document.getElementById("logoDot"); if (!P) return;
    const D0 = P.getAttribute("d"), parts = D0.split(/(-?\d*\.?\d+)/);
    const nums = []; parts.forEach((t, k) => { if (k % 2) nums.push(k); });
    const pts = []; for (let k = 0; k < nums.length; k += 2) pts.push([+parts[nums[k]], +parts[nums[k + 1]], nums[k], nums[k + 1]]);
    // each letter owns a hand traced region; the regions tile the logo and blend softly where letters join
    const POLY = [
      [[-200, -200], [240, -200], [240, 440], [-200, 760]],
      [[240, -200], [690, -200], [700, 380], [915, 355], [690, 760], [-200, 760], [240, 440]],
      [[690, -200], [945, -200], [965, 195], [915, 355], [700, 380]],
      [[945, -200], [1600, -200], [1600, 760], [690, 760], [915, 355], [965, 195]]];
    const ORG = [[165, 470], [470, 590], [810, 365], [1115, 590]], PEAK = [0.13, 0.11, 0.12, 0.11], SOFT = 26;
    const sd = (poly, x, y) => {   // signed distance, positive inside
      let inside = false, best = 1e9;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
        const dx = xj - xi, dy = yj - yi, t = Math.max(0, Math.min(1, ((x - xi) * dx + (y - yi) * dy) / (dx * dx + dy * dy)));
        best = Math.min(best, Math.hypot(x - xi - t * dx, y - yi - t * dy));
      }
      return inside ? best : -best;
    };
    const M = pts.map(p => { const w = POLY.map(pl => 1 / (1 + Math.exp(-sd(pl, p[0], p[1]) / SOFT))); const sum = w.reduce((a, b) => a + b, 0); return w.map(v => v / sum); });
    const d0 = dot ? [+dot.getAttribute("cx"), +dot.getAttribute("cy"), +dot.getAttribute("r")] : null;
    const STEP = 0.25, CYCLE = STEP * 4 + 0.5, ATT = 0.12;
    const env = t => { if (t < 0) return 0; if (t < ATT) return 0.5 - 0.5 * Math.cos(Math.PI * t / ATT); const u = t - ATT; return Math.exp(-u / 0.17) * Math.cos(u * 6.5); };
    const A = [0, 0, 0, 0];
    function tick(now) {
      const t = (now / 1000) % CYCLE;
      for (let i = 0; i < 4; i++) A[i] = (env(t - i * STEP) + env(t - i * STEP + CYCLE)) * PEAK[i];
      const out = parts.slice();
      pts.forEach((p, j) => {
        let x = p[0], y = p[1]; const m = M[j];
        for (let i = 0; i < 4; i++) if (m[i] > 0.002) { const k = A[i] * m[i]; x += k * 0.92 * (p[0] - ORG[i][0]); y += k * 1.08 * (p[1] - ORG[i][1]); }
        out[p[2]] = x.toFixed(1); out[p[3]] = y.toFixed(1);
      });
      P.setAttribute("d", out.join(""));
      if (d0) { const k = A[0]; dot.setAttribute("cx", (d0[0] + k * 0.92 * (d0[0] - ORG[0][0])).toFixed(1)); dot.setAttribute("cy", (d0[1] + k * 1.08 * (d0[1] - ORG[0][1])).toFixed(1)); dot.setAttribute("r", (d0[2] * (1 + k)).toFixed(2)); }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();
  // ---------- footer logo (same mark as the hero, in yellow) ----------
  (function () {
    const slot = document.querySelector(".flogo"), src = document.getElementById("heroSvg"); if (!slot || !src) return;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", src.getAttribute("viewBox"));
    const path = document.getElementById("logoFull"), dot = document.getElementById("logoDot");
    if (path) { const p = path.cloneNode(true); p.removeAttribute("id"); p.setAttribute("fill", "#F3EF12"); svg.appendChild(p); }
    if (dot) { const c = dot.cloneNode(true); c.removeAttribute("id"); c.removeAttribute("class"); c.setAttribute("fill", "#F3EF12"); svg.appendChild(c); }
    slot.appendChild(svg);
  })();

  // ---------- cursor ----------
  const cur = document.getElementById("cursor"), heroSvg = document.getElementById("heroSvg"), heroCur = document.getElementById("heroCur"), hero = document.querySelector(".hero");
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, lastMove = 0, hr = 0;
  addEventListener("mousemove", e => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); });
  document.addEventListener("mouseover", e => cur.classList.toggle("big", !!e.target.closest("button,select")));

  // ---------- travelling dot ----------
  const travel = document.getElementById("travel");
  const anchors = [...document.querySelectorAll(".anchor")];
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; };
  const smoother = t => t * t * t * (t * (t * 6 - 15) + 10);
  let px = 0, py = 0, last = [];

  function frame(now) {
    // cursor: fluid follow, dissolves when idle
    cx += (mx - cx) * 0.16; cy += (my - cy) * 0.16;
    const idle = now - lastMove > 1400;
    cur.style.transform = `translate(${cx}px,${cy}px)`;
    const box = hero.getBoundingClientRect(), inHero = cy > box.top && cy < box.bottom;
    hr += ((inHero && !idle ? 34 : 0) - hr) * 0.12;
    if (inHero) { const pt = heroSvg.createSVGPoint(); pt.x = cx; pt.y = cy; const p = pt.matrixTransform(heroSvg.getScreenCTM().inverse()); heroCur.setAttribute("cx", p.x); heroCur.setAttribute("cy", p.y); }
    heroCur.setAttribute("r", hr.toFixed(1));
    cur.classList.toggle("hide", inHero); cur.classList.toggle("idle", idle);
    const under = document.elementFromPoint(Math.max(0, Math.min(innerWidth - 1, cx)), Math.max(0, Math.min(innerHeight - 1, cy)));
    const sec = under && under.closest("[data-theme]");
    cur.classList.toggle("on-light", !!sec && sec.dataset.theme === "light");

    // travelling dot: one stop per section, always visible, curved path
    const vh0 = innerHeight;
    const vw0 = innerWidth;
    document.querySelectorAll(".words").forEach(blk => {
      const r = blk.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh0 + 50 || r.right < -50 || r.left > vw0 + 50) return;
      const hsec = blk._hs !== undefined ? blk._hs : (blk._hs = blk.closest(".hwrap section"));
      const isP = blk.classList.contains("p");
      let p;
      if (hsec) { const L = hsec.getBoundingClientRect().left; p = Math.min(1, Math.max(0, (1 - L / vw0 - (isP ? 0.25 : 0.12)) / 0.55)); }
      else if (isP) {
        p = Math.min(1, Math.max(0, (vh0 * 0.82 - r.top) / Math.max(vh0 * 0.45, r.height + vh0 * 0.2)));
        // once the whole paragraph sits on screen, let it finish filling in by itself
        if (r.top > 0 && r.bottom < vh0 * 0.97 && p > 0.25) blk._auto = Math.min(1, Math.max(blk._auto || 0, p) + 0.012); else if (p < 0.05) blk._auto = 0;
        p = Math.max(p, blk._auto || 0);
      }
      else p = Math.min(1, Math.max(0, (vh0 * 0.98 - r.top) / (vh0 * 0.5)));
      if (blk._p !== undefined && Math.abs(blk._p - p) < 0.002) return; blk._p = p;
      const ws = blk._ws || (blk._ws = [...blk.querySelectorAll(".w>span")]), n = ws.length || 1;
      if (isP && !hsec) {
        // scroll linked: words sit dim and light up one by one
        const head = p * (n + 3);
        ws.forEach((w, k) => { const t = Math.min(1, Math.max(0, (head - k) / 3)); const e = t * t * (3 - 2 * t);
          w.style.transform = e >= 1 ? "" : `translateY(${(1 - e) * 0.18}em)`; w.style.opacity = (0.14 + 0.86 * e).toFixed(3); });
      } else {
        ws.forEach((w, k) => { const t = Math.min(1, Math.max(0, p * 1.6 - (k / n) * 0.6)); const e = 1 - Math.pow(1 - t, 3);
          w.style.transform = e >= 1 ? "" : `translateY(${(1 - e) * 110}%) rotate(${(1 - e) * 5}deg)`; w.style.opacity = e; });
      }
      blk.querySelectorAll(".pd").forEach(d => { d.style.opacity = p > 0.85 ? 1 : 0; });
    });
    const sy = scrollY, vh = innerHeight;
    const A = []; anchors.forEach(a => {
      const r = a.getBoundingClientRect(); const sec = a.closest("section");
      if (r.width < 1) { if (A.length) A.push({ ...A[A.length - 1], a }); return; }
      let st = 0;
      if (sec && sec.closest(".hwrap")) { const hw = sec.closest(".hwrap"), idx = [...sec.parentElement.children].indexOf(sec); st = hw.getBoundingClientRect().top + sy + idx * vh; }
      else if (sec) st = sec.getBoundingClientRect().top + sy;
      A.push({ a, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, s: st, c: a.dataset.c || K });
    });
    if (!A.length) return requestAnimationFrame(frame);
    for (let k = 1; k < A.length; k++) if (A[k].s <= A[k - 1].s) A[k].s = A[k - 1].s + 1;
    let i = 0; while (i < A.length - 1 && sy >= A[i + 1].s) i++;
    const a = A[i], b = A[Math.min(i + 1, A.length - 1)];
    const raw = i < A.length - 1 ? Math.min(1, Math.max(0, (sy - a.s) / (b.s - a.s))) : 0;
    const e = smoother(Math.min(1, Math.max(0, (raw - 0.04) / 0.92)));
    const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy) || 1, sgn = i % 2 ? 1 : -1;
    const amp = Math.min(innerWidth * 0.32, dist * 0.55) * sgn, nx = -dy / dist, ny = dx / dist;
    const p1x = a.x + nx * amp + dx * 0.15, p1y = a.y + ny * amp + dy * 0.15, p2x = b.x + nx * amp * 0.6 - dx * 0.15, p2y = b.y + ny * amp * 0.6 - dy * 0.15;
    const u = 1 - e;
    const x = u * u * u * a.x + 3 * u * u * e * p1x + 3 * u * e * e * p2x + e * e * e * b.x;
    const y = u * u * u * a.y + 3 * u * u * e * p1y + 3 * u * e * e * p2y + e * e * e * b.y;
    let w = a.w + (b.w - a.w) * e; w *= 1 + 0.9 * Math.sin(Math.PI * e);
    let c = mix(a.c, b.c, e);
    const att = e <= 0 ? a : e >= 1 ? b : null;
    if (att && att.a.classList.contains("on")) w *= 1.4;
    const vx = x - px, vy = y - py, sp = Math.hypot(vx, vy); px = x; py = y;
    const st = 1 + Math.min(0.45, sp / 70), ang = Math.atan2(vy, vx);
    const sc = w / 240;
    travel.style.transform = `translate(${x}px,${y}px) rotate(${ang}rad) scale(${sc * st},${sc / st})`;
    travel.style.background = c;
    anchors.forEach((an, k) => an.classList.toggle("hid", (A[i] && an === A[i].a && e < 1) || (A[i + 1] && an === A[i + 1].a && e > 0)));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
