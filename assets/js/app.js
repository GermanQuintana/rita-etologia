/* Rita Etología — navegación y secciones.
   Abre y cierra las secciones, y pinta la guía de motivos de consulta, el
   glosario de métodos, el currículum, el mapa y el formulario de contacto. */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const DATA = window.RITA_DATA;
  const intro = window.RitaIntro;
  const BASE_TITLE = document.title;

  /* ---------- secciones ---------- */
  const GROUPS = [
    ["Para las familias", ["servicios", "consultar", "metodos", "sentidos", "lecturas"]],
    ["La etóloga", ["rita", "trayectoria", "gemca", "proximo", "contacto"]],
  ];
  const ORDER = GROUPS.flatMap((g) => g[1]);
  const panel = (id) => document.getElementById("p-" + id);
  const titleOf = (id) => panel(id).dataset.title;
  const stage = $("#stage");
  const menu = $("#mmenu");
  let current = null;
  let opener = null;
  let z = 60;

  function setHash(id) {
    try {
      const url = id ? "#" + id : location.pathname + location.search;
      history[id && !current ? "pushState" : "replaceState"](null, "", url);
    } catch (e) { /* visores sin acceso al historial */ }
  }

  function openPanel(id, ev, fromHistory) {
    const p = panel(id);
    if (!p || p === current) return;
    if (!intro.isDone()) intro.finish();
    let x = 50, y = 50;
    if (ev && ev.clientX > 0) { x = (ev.clientX / innerWidth) * 100; y = (ev.clientY / innerHeight) * 100; }
    p.style.setProperty("--cx", x + "%");
    p.style.setProperty("--cy", y + "%");
    if (!fromHistory) setHash(id);
    const prev = current;
    if (!prev) opener = document.activeElement;
    current = p;
    p.style.zIndex = ++z;
    p.scrollTop = 0;
    void p.offsetWidth; // fija el origen del círculo antes de animar
    p.classList.add("open");
    if (prev) setTimeout(() => { if (current !== prev) prev.classList.remove("open"); }, 950);
    menu.classList.remove("open");
    stage.inert = true;
    intro.pause();
    document.title = titleOf(id) + " · Rita Etología";
    p.focus({ preventScroll: true });
  }

  function closeAll(fromHistory) {
    if (!current) return;
    $$(".panel.open").forEach((p) => p.classList.remove("open"));
    current.classList.remove("open");
    current = null;
    stage.inert = false;
    intro.resume();
    document.title = BASE_TITLE;
    if (!fromHistory) setHash(null);
    if (opener && opener.focus) opener.focus({ preventScroll: true });
    opener = null;
  }

  function openMenu(on) {
    menu.classList.toggle("open", on);
    $("#menuBtn").setAttribute("aria-expanded", on);
    if (on) $("#mClose").focus();
  }

  function syncWithHash() {
    const id = location.hash.slice(1);
    if (ORDER.includes(id)) openPanel(id, null, true);
    else closeAll(true);
  }

  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openPanel(o.dataset.open, e); return; }
    if (e.target.closest("[data-close]") || e.target.closest("[data-home]")) closeAll();
  });
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (menu.classList.contains("open")) openMenu(false);
    else closeAll();
  });
  addEventListener("popstate", syncWithHash);
  addEventListener("hashchange", syncWithHash);

  ORDER.forEach((id, i) => {
    const prev = ORDER[(i - 1 + ORDER.length) % ORDER.length];
    const next = ORDER[(i + 1) % ORDER.length];
    panel(id).querySelector(".pager").innerHTML =
      `<button data-open="${prev}"><small>Anterior</small><span>${titleOf(prev)}</span></button>` +
      `<button data-open="${next}"><small>Siguiente</small><span>${titleOf(next)}</span></button>`;
  });

  $("#mItems").innerHTML = GROUPS.map((g) =>
    `<p class="grp">${g[0]}</p>` + g[1].map((id) => `<button class="item" data-open="${id}">${titleOf(id)}</button>`).join("")
  ).join("");
  $("#menuBtn").setAttribute("aria-expanded", "false");
  $("#menuBtn").addEventListener("click", () => openMenu(true));
  $("#mClose").addEventListener("click", () => openMenu(false));

  /* ---------- ¿cuándo consultar? ---------- */
  const qlist = $("#qlist");
  const answer = $("#answer");
  qlist.innerHTML = DATA.concerns.map((c, i) => `<li><button aria-pressed="${i === 0}" data-i="${i}">${c.k}</button></li>`).join("");
  function renderConcern(i) {
    const c = DATA.concerns[i];
    answer.innerHTML = `<div class="fade-in"><h3>${c.t}</h3><p class="p">${c.why}</p>
<h4>Mientras tanto</h4><ul>${c.now.map((x) => `<li>${x}</li>`).join("")}</ul>
<h4>Mejor evitar</h4><p class="p avoid">${c.no}</p>
<div class="act"><button class="btn solid" data-open="contacto">Pedir consulta</button>${c.link ? `<a class="inl" href="${c.link[0]}" target="_blank" rel="noopener">${c.link[1]}</a>` : ""}</div></div>`;
  }
  qlist.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("#qlist button").forEach((x) => x.setAttribute("aria-pressed", "false"));
    b.setAttribute("aria-pressed", "true");
    renderConcern(+b.dataset.i);
  });
  renderConcern(0);

  /* ---------- glosario ---------- */
  const gloss = $("#gloss");
  gloss.innerHTML = DATA.glossary.map((g, i) =>
    `<div class="gi${i === 0 ? " open" : ""}"><button aria-expanded="${i === 0}"><span class="gt"><span class="pm" aria-hidden="true"></span>${g[0]}</span><span class="gs">${g[1]}</span></button>
<div class="gb"><div><div class="in"><p>${g[2]}</p><div class="side"><em>Para quién</em><p>${g[3]}</p><em>Dónde se formó Rita</em><p>${g[4]}</p></div></div></div></div></div>`
  ).join("");
  gloss.addEventListener("click", (e) => {
    const b = e.target.closest(".gi>button");
    if (!b) return;
    b.setAttribute("aria-expanded", b.parentElement.classList.toggle("open"));
  });

  /* ---------- trayectoria ---------- */
  const TYPES = DATA.types;
  const EVENTS = DATA.events;
  const legend = $("#legend");
  let solo = null;
  legend.innerHTML = Object.entries(TYPES).map(([k, v]) => `<button data-t="${k}" aria-pressed="true" style="--c:${v[1]}"><i></i>${v[0]}</button>`).join("");
  const years = [...new Set(EVENTS.map((e) => e[0]))].sort((a, b) => b - a);
  $("#timeline").innerHTML = years.map((y) =>
    `<div class="yr"><div class="yy">${y}</div><div>${EVENTS.filter((e) => e[0] === y).map((e) =>
      `<div class="ev" data-t="${e[1]}" style="--c:${TYPES[e[1]][1]}"><i></i><div><b>${e[2]}</b><span><span class="sr">${TYPES[e[1]][0]}. </span>${e[3]}</span></div></div>`
    ).join("")}</div></div>`
  ).join("");
  legend.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    solo = solo === b.dataset.t ? null : b.dataset.t;
    $$("#legend button").forEach((f) => {
      f.setAttribute("aria-pressed", !solo || f.dataset.t === solo);
      f.classList.toggle("solo", f.dataset.t === solo);
    });
    $$(".ev").forEach((v) => v.classList.toggle("hide", !!solo && v.dataset.t !== solo));
    $$(".yr").forEach((y) => y.classList.toggle("empty", !y.querySelector(".ev:not(.hide)")));
  });

  /* ---------- mapa esquemático de San Francisco ---------- */
  (function map() {
    let s = '<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa esquemático de San Francisco con la SPCA señalada"><defs><radialGradient id="gl" cx="56%" cy="58%" r="40%"><stop offset="0" stop-color="#d9a25f" stop-opacity=".22"/><stop offset="1" stop-color="#d9a25f" stop-opacity="0"/></radialGradient></defs>';
    s += '<path d="M40 40 C90 30 140 36 168 52 C200 60 230 48 262 60 C300 70 330 64 372 78 L372 300 L40 300 Z" fill="#0e0d0b" stroke="rgba(236,228,214,.18)" stroke-width=".8"/>';
    for (let i = 0; i < 26; i++) s += `<line x1="${50 + i * 12.5}" y1="70" x2="${60 + i * 12.5}" y2="300" stroke="rgba(236,228,214,.06)" stroke-width=".6"/>`;
    for (let j = 0; j < 18; j++) s += `<line x1="40" y1="${80 + j * 12.5}" x2="372" y2="${70 + j * 12.5}" stroke="rgba(236,228,214,.06)" stroke-width=".6"/>`;
    s += '<path d="M40 112 C120 120 200 160 372 150" stroke="rgba(236,228,214,.18)" fill="none" stroke-width="1.4"/><path d="M210 70 L236 300" stroke="rgba(236,228,214,.16)" fill="none" stroke-width="1.4"/>';
    s += '<rect width="400" height="320" fill="url(#gl)"/><circle cx="224" cy="186" r="22" fill="none" stroke="#d9a25f" stroke-opacity=".35"><animate attributeName="r" values="6;34;6" dur="3.4s" repeatCount="indefinite"/><animate attributeName="stroke-opacity" values=".6;0;.6" dur="3.4s" repeatCount="indefinite"/></circle><circle cx="224" cy="186" r="4" fill="#d9a25f"/>';
    s += '<text x="236" y="183" fill="#ece4d6" font-family="Instrument Serif,serif" font-style="italic" font-size="13">SF SPCA, Mission</text><text x="40" y="24" fill="#958c80" font-family="Instrument Serif,serif" font-style="italic" font-size="12">San Francisco, California</text><text x="48" y="292" fill="#5e584f" font-family="Instrument Serif,serif" font-style="italic" font-size="11">Océano Pacífico</text></svg>';
    $("#sfmap").innerHTML = s;
  })();

  /* ---------- formulario: prepara un correo, no envía ni guarda nada ---------- */
  function mailtoFor(form) {
    const f = new FormData(form);
    const body = `Nombre: ${f.get("n")}\nTeléfono: ${f.get("t")}\nEspecie: ${f.get("e")}\nAnimal: ${f.get("a")}\nQué necesito: ${f.get("m")}\n\n${f.get("d")}`;
    const subject = `Consulta: ${f.get("m")} (${f.get("e")})`;
    return `mailto:ritaetologia@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  $("#cf").addEventListener("submit", (e) => {
    e.preventDefault();
    const url = mailtoFor(e.target);
    e.target.dataset.mailto = url;
    try { location.href = url; } catch (err) { /* visores que bloquean mailto */ }
  });

  window.RitaApp = { openPanel, closeAll, order: ORDER };
  syncWithHash();
})();
