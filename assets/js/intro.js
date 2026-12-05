/* Rita Etología — intro animada y portada.
   Dibuja las partículas, las ondas y los rayos en el <canvas>, y dirige la
   secuencia olfato → oído → vista. Expone window.RitaIntro para app.js. */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const SENSES = window.RITA_DATA.senses;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stage = $("#stage");
  const canvas = $("#fx");
  const ctx = canvas.getContext("2d");
  let W, H, cx, cy, R;

  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = $("#lensWrap").getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
    R = r.width / 2;
  }
  addEventListener("resize", size);

  /* marcas del anillo */
  (function ticks() {
    let t = "";
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const major = i % 10 === 0;
      const l = major ? 6 : i % 5 === 0 ? 3.5 : 1.6;
      const x = (r) => (100 + Math.cos(a) * r).toFixed(2);
      const y = (r) => (100 + Math.sin(a) * r).toFixed(2);
      t += `<line x1="${x(86)}" y1="${y(86)}" x2="${x(86 - l)}" y2="${y(86 - l)}" stroke="${major ? "#d9a25f" : "rgba(236,228,214,.35)"}" stroke-width="${major ? 0.7 : 0.4}"/>`;
    }
    $("#ticks").innerHTML = t;
  })();

  /* ---------- canvas ---------- */
  const AMBER = "217,162,95";
  const BONE = "236,228,214";
  const TAU = Math.PI * 2;
  let mode = "idle"; // idle | smell | hear | see | hero
  let parts = [];
  let rings = [];
  let last = performance.now();
  let T = 0;
  let lastRing = 0;
  let running = true;
  let rafId = 0;

  function spawnSmell() {
    const s = Math.random();
    let x, y;
    if (s < 0.5) { x = -20; y = Math.random() * H; }
    else if (s < 0.75) { x = Math.random() * W; y = H + 20; }
    else { x = W + 20; y = Math.random() * H; }
    parts.push({ k: "s", x, y, vx: 0, vy: 0, life: 1, sz: Math.random() * 1.8 + 0.4, ph: Math.random() * TAU, c: Math.random() < 0.3 ? AMBER : BONE });
  }
  function spawnDust() {
    parts.push({ k: "d", x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.08, vy: -Math.random() * 0.12 - 0.02, life: Math.random(), sz: Math.random() * 1.3 + 0.2, ph: Math.random() * TAU, c: Math.random() < 0.25 ? AMBER : BONE, max: Math.random() * 0.5 + 0.15 });
  }
  function burst() {
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * TAU;
      const s = Math.random() * 5 + 1;
      parts.push({ k: "b", x: cx + Math.cos(a) * R * 0.7, y: cy + Math.sin(a) * R * 0.7, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, sz: Math.random() * 1.8 + 0.3, ph: 0, c: Math.random() < 0.5 ? AMBER : BONE });
    }
  }
  function dot(p, alpha) {
    ctx.fillStyle = `rgba(${p.c},${alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.sz, 0, TAU);
    ctx.fill();
  }

  function frame(now) {
    rafId = 0;
    if (!running) return;
    const dt = Math.min(50, now - last);
    last = now;
    T += dt;
    ctx.clearRect(0, 0, W, H);

    if (mode === "smell") for (let i = 0; i < 5; i++) spawnSmell();
    if (mode === "hear" && T - lastRing > 380) { rings.push({ r: R * 0.98, a: 0.55 }); lastRing = T; }
    if (mode === "idle" || mode === "hero") {
      const target = mode === "hero" ? (W < 860 ? 50 : 110) : 40;
      let dust = 0;
      for (const p of parts) if (p.k === "d") dust++;
      if (dust < target) spawnDust();
    }

    for (const g of rings) {
      g.r += dt * 0.16;
      g.a -= dt * 0.00045;
      ctx.beginPath(); ctx.arc(cx, cy, g.r, 0, TAU);
      ctx.strokeStyle = `rgba(${AMBER},${Math.max(0, g.a)})`; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, g.r + 6, 0, TAU);
      ctx.strokeStyle = `rgba(${BONE},${Math.max(0, g.a * 0.25)})`; ctx.lineWidth = 0.5; ctx.stroke();
    }
    rings = rings.filter((g) => g.a > 0);

    if (mode === "hear") {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 4) {
        const dx = (x - cx) / W;
        const env = Math.exp(-dx * dx * 9);
        const y = cy + Math.sin(x * 0.045 + T * 0.012) * Math.sin(x * 0.011 - T * 0.004) * 38 * env;
        if (x) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(${BONE},.18)`; ctx.lineWidth = 1; ctx.stroke();
    }

    if (mode === "see") {
      const n = 72;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU + T * 0.00012;
        const r1 = R * 1.08;
        const r2 = R * (1.35 + 0.25 * Math.sin(i * 1.7 + T * 0.003));
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = `rgba(${i % 6 ? BONE : AMBER},${i % 6 ? 0.12 : 0.5})`;
        ctx.lineWidth = i % 6 ? 0.6 : 1.1;
        ctx.stroke();
      }
      const sweep = ((T % 2600) / 2600) * TAU;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.18, sweep, sweep + 0.9);
      ctx.strokeStyle = `rgba(${AMBER},.8)`; ctx.lineWidth = 1.4; ctx.stroke();
      const step = 22;
      for (let y = step / 2; y < H; y += step) {
        for (let x = Math.floor(y / step) % 2 ? step / 2 : 0; x < W; x += step) {
          const d = Math.hypot(x - cx, y - cy);
          if (d < R * 1.5 || d > R * 3.4) continue;
          const f = Math.sin(d * 0.03 - T * 0.004);
          if (f < 0.55) continue;
          ctx.fillStyle = `rgba(${(x * 7 + y * 3) % 5 ? BONE : "181,190,104"},${(f - 0.55) * 0.5})`;
          ctx.fillRect(x, y, 1.4, 1.4);
        }
      }
    }

    for (const p of parts) {
      if (p.k === "s") {
        const dx = cx - p.x, dy = cy - p.y, d = Math.hypot(dx, dy) || 1;
        const curl = Math.sin(p.y * 0.008 + T * 0.001 + p.ph) * 0.9;
        p.vx += (dx / d) * 0.06 + (-dy / d) * curl * 0.05;
        p.vy += (dy / d) * 0.06 + (dx / d) * curl * 0.05;
        p.vx *= 0.965; p.vy *= 0.965;
        p.x += p.vx * dt * 0.09; p.y += p.vy * dt * 0.09;
        if (d < R * 0.85) p.life -= 0.06;
        const a = Math.min(1, p.life) * Math.min(1, (d - R * 0.7) / (R * 0.6)) * 0.85;
        if (a > 0) dot(p, a);
      } else if (p.k === "b") {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.955; p.vy *= 0.955; p.life -= 0.007;
        dot(p, Math.max(0, p.life));
      } else {
        p.x += p.vx * dt * 0.3 + Math.sin(T * 0.0006 + p.ph) * 0.08;
        p.y += p.vy * dt * 0.3;
        p.life += dt * 0.00012;
        if (p.y < -10) p.y = H + 10;
        dot(p, Math.max(0, Math.sin(Math.min(1, p.life) * Math.PI) * p.max));
        if (p.life > 1) p.life = 0;
      }
    }
    parts = parts.filter((p) => p.life > 0 && p.x > -60 && p.x < W + 60 && p.y > -60 && p.y < H + 60);
    rafId = requestAnimationFrame(frame);
  }

  /* El canvas se detiene cuando no se ve: sección abierta o pestaña oculta. */
  function setRunning(on) {
    running = on && !document.hidden;
    if (running && !rafId) {
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    }
  }
  let wanted = true;
  document.addEventListener("visibilitychange", () => setRunning(wanted));

  /* ---------- secuencia ---------- */
  const imgs = $$("#lens img");
  const textIds = ["#sN", "#sW", "#sSp", "#sD", "#sQ"];
  let timers = [];
  let done = false;

  const show = (key) => imgs.forEach((i) => i.classList.toggle("on", i.dataset.k === key));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function setText(o) {
    $("#sN").textContent = o.n;
    $("#sW").textContent = o.w;
    $("#sSp").textContent = o.sp;
    $("#sD").innerHTML = o.d.map((x) => `<li>${x}</li>`).join("");
    $("#sQ").textContent = o.q;
  }
  function swapText(o) {
    const els = textIds.map($);
    els.forEach((e) => e.classList.add("out"));
    at(380, () => {
      setText(o);
      els.forEach((e, i) => at(i * 70, () => e.classList.remove("out")));
    });
  }
  function sense(i, key) {
    swapText(SENSES[i]);
    show(key);
    mode = SENSES[i].m;
    rings = [];
    $$("#counter span").forEach((s, j) => s.classList.toggle("on", j === i));
    $("#arc").style.strokeDashoffset = -(i + 1) * 333;
  }

  function finish() {
    clearTimers();
    done = true;
    stage.classList.add("s-ring", "done");
    show("");
    mode = "hero";
    $("#introTitle").classList.remove("on");
    size();
    setTimeout(size, 1700); // la lente termina de desplazarse
    try { sessionStorage.setItem("rita-intro", "1"); } catch (e) { /* almacenamiento no disponible */ }
  }

  function play() {
    clearTimers();
    done = false;
    stage.classList.remove("done", "s-ring");
    show("");
    mode = "idle";
    parts = [];
    rings = [];
    setText({ n: "", w: "Percibir", sp: "Canis familiaris, Felis catus", d: [], q: "" });
    textIds.forEach((s) => $(s).classList.remove("out"));
    $$("#counter span").forEach((s) => s.classList.remove("on"));
    $("#arc").style.strokeDashoffset = 0;
    requestAnimationFrame(() => { size(); stage.classList.add("s-ring"); });
    at(900, () => sense(0, "nariz"));
    at(3300, () => sense(1, "oreja_gato"));
    at(4600, () => show("perfil_perro"));
    at(5900, () => sense(2, "ojo_gato"));
    at(7100, () => show("ojo_perro"));
    at(8300, () => {
      mode = "idle";
      rings = [];
      $$("#counter span").forEach((s) => s.classList.remove("on"));
      textIds.forEach((s) => $(s).classList.add("out"));
      show("");
      burst();
      $("#introTitle").classList.add("on");
    });
    at(9900, finish);
  }

  $("#skip").addEventListener("click", finish);
  $("#replay").addEventListener("click", play);

  size();
  setRunning(true);

  /* La intro se ve una vez por visita; con enlace directo a una sección o con
     «reducir movimiento» activado se va directamente a la portada. */
  let seen = false;
  try { seen = sessionStorage.getItem("rita-intro") === "1"; } catch (e) { /* sin almacenamiento */ }
  if (reduceMotion || seen || location.hash.length > 1) finish();
  else play();

  window.RitaIntro = {
    play,
    finish,
    isDone: () => done,
    pause: () => { wanted = false; setRunning(false); },
    resume: () => { wanted = true; setRunning(true); },
  };
})();
