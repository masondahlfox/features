/* HeroOptions (Mason 2026-12-14): collapsible review panel at the top right of the three main Multihero prototypes
   (LR c15, App a7, Web w1). Load right after lockups-data.js; the page calls HeroOptions.init({ root, refresh, rows }) once it is built.
   - Single Hero: hides every card except the selected one (no peeks).
   - Lockup Variant: puts one Hero Lockups board state on every title (each keeps its own art + logo); Random = each title's own random pick.
   - Show character count: labels each text field of the lockup in view with "chars / max" (max = what fits the field at its font).
   - Language: English / Spanish; every UI and lockup string on the page is swapped in place.
   Choices persist (localStorage) across reloads and platforms. Off inside the Safezones previews. */
(function () {
  let off = false;
  try { off = window.parent !== window && /safezones/.test(window.parent.location.pathname); } catch (e) {}
  const KEY = "hero.opt.";
  const get = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v == null ? d : v; } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(KEY + k, v); } catch (e) {} };
  const O = { single: get("single", "0") === "1", variant: get("variant", ""), count: get("count", "0") === "1", lang: get("lang", "en"), fallback: get("fallback", "0") === "1", desc: get("desc", "0") === "1", open: get("open", "0") === "1" };
  if (off) { window.HeroOptions = { init() {}, state: O, off: true }; return; }

  /* Fallback (Mason 2026-12-14): every title's logo art becomes its plain text title ("Memory Of A Killer"; "vs" stays lowercase) */
  const titleText = (d) => String(d.logoAlt || d.id).split(" ").map((w) => w.toLowerCase() === "vs" ? "vs" : w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  /* variant + fallback go into the data before the page draws its first lockup, and again (then the page redraws) on a change */
  function dataApply() {
    if (window.HERO_LOCKUPS && HERO_LOCKUPS.apply) HERO_LOCKUPS.apply(O.variant || null);
    (window.HERO_DATA || []).forEach((d) => { d.logoPlain = false; if (O.fallback && d.logo) { d.logo = null; d.logoText = titleText(d); d.logoPlain = true; } });
  }
  if (O.variant || O.fallback) dataApply();
  window.HERO_DESC_ON = O.desc;   // read by HeroKit.ui.extra (shared/stage.js)

  /* ---------- Spanish ---------- */
  const ES = {
    // nav, tabs, chips, rails
    "Home": "Inicio", "Live": "En vivo", "Hubs": "Hubs", "My Stuff": "Mi lista", "Shorts": "Shorts", "Search": "Buscar",
    "News": "Noticias", "Sports": "Deportes", "Reality": "Reality", "Movies": "Películas", "Kids": "Niños", "Comedy": "Comedia", "Docs": "Documentales",
    "Fast Laughs": "Risas rápidas", "All Things Gordon": "Todo sobre Gordon",
    "Live Lineup": "En vivo ahora", "Trending": "Tendencias", "Continue Watching": "Seguir viendo",
    "Days": "Días", "Hrs": "Hrs", "Min": "Min", "Sec": "Seg",
    // badges
    "Upcoming": "Próximamente", "Just Ended": "Recién terminado", "Replay": "Repetición", "New Episode": "Nuevo episodio", "Premiere": "Estreno",
    "New": "Nuevo", "Recorded": "Grabado", "Featured": "Destacado", "Breaking News": "Última hora", "Upgrade": "Mejorar plan",
    "Included with FOX One": "Incluido con FOX One",
    // meta
    "Final": "Final", "Full Game": "Partido completo", "Full Ep": "Ep. completo", "Hub": "Hub", "Live Coverage": "Cobertura en vivo", "NFL ON FOX": "NFL EN FOX",
    // taglines
    "NFL on FOX": "NFL en FOX", "Big Ten on FOX": "Big Ten en FOX", "New season": "Nueva temporada",
    // episode names
    "Danny's Story": "La historia de Danny", "Docked": "Atracados", "Bedside Manner": "Trato al paciente", "Second Opinion": "Segunda opinión",
    "Pilot": "Piloto", "Old Habits": "Viejos hábitos",
    // insights
    "Chicago's defense meets a Jets offense looking for its first road win of the season": "La defensa de Chicago recibe a una ofensiva de los Jets que busca su primera victoria como visitante de la temporada",
    "Defense ruled the first half. The second half is worth the full replay.": "La defensa dominó la primera mitad. La segunda mitad vale la repetición completa.",
    "Indiana's unbeaten run meets a UCLA defense that hasn't allowed a second-half touchdown in five weeks": "El invicto Indiana se enfrenta a una defensa de UCLA que no ha permitido un touchdown en la segunda mitad en cinco semanas",
    // descriptions
    "A new crew of lifeguards takes on rescues, rivalries and rip currents on the most famous beach in the world.": "Un nuevo equipo de salvavidas enfrenta rescates, rivalidades y corrientes en la playa más famosa del mundo.",
    "A father's attempt to protect his son from a dangerous crowd spirals into a choice that puts him on trial.": "El intento de un padre por proteger a su hijo de un grupo peligroso desemboca en una decisión que lo lleva a juicio.",
    "A blunt yet brilliant surgeon becomes the only doctor in a small seaside town that isn't sure it wants him.": "Un cirujano brusco pero brillante se convierte en el único médico de un pequeño pueblo costero que no está seguro de quererlo.",
    "Season premiere: a brilliant doctor who lost eight years of memory keeps rebuilding her life at Westside Hospital.": "Estreno de temporada: una brillante doctora que perdió ocho años de memoria sigue reconstruyendo su vida en el Hospital Westside.",
    "A big-city cop starts over as police chief of a quiet coastal town, where every case turns personal.": "Un policía de la gran ciudad empieza de nuevo como jefe de policía de un tranquilo pueblo costero, donde cada caso se vuelve personal.",
    "Amy takes on a case that forces her to confront what she still can't remember.": "Amy asume un caso que la obliga a enfrentar lo que aún no puede recordar.",
    "Week 13 · Soldier Field": "Semana 13 · Soldier Field",
    "Every game on FOX, plus schedules and replays.": "Todos los partidos en FOX, además de horarios y repeticiones.",
    "Live coverage as the story develops.": "Cobertura en vivo mientras se desarrolla la noticia.",
    "A hitman with early-onset Alzheimer's races to cover his tracks as his memory slips and the FBI closes in.": "Un sicario con alzhéimer precoz corre para borrar sus huellas mientras pierde la memoria y el FBI lo acorrala.",
    "The Jets visit Soldier Field as Chicago's defense looks to stay perfect at home.": "Los Jets visitan el Soldier Field mientras la defensa de Chicago busca seguir invicta en casa.",
    "Unbeaten Indiana meets UCLA in Indianapolis with the Big Ten title on the line.": "El invicto Indiana se enfrenta a UCLA en Indianápolis con el título del Big Ten en juego.",
    "Will Cain takes on the day's biggest stories with candid conversation and the newsmakers behind them.": "Will Cain aborda las noticias más importantes del día con conversaciones francas y sus protagonistas.",
    "Sean Hannity breaks down the day's top political stories with guests from across Washington.": "Sean Hannity analiza las principales noticias políticas del día con invitados de todo Washington.",
    "The NASCAR season opens with 200 laps of the Great American Race at Daytona.": "La temporada de NASCAR arranca con 200 vueltas de la Gran Carrera Americana en Daytona.",
    "Big Ten Championship · Lucas Oil Stadium": "Campeonato Big Ten · Lucas Oil Stadium",
    "Jesse Watters breaks down the day's biggest stories with sharp commentary and newsmaker interviews.": "Jesse Watters analiza las noticias más importantes del día con comentarios agudos y entrevistas a protagonistas.",
    "The day's late-breaking news, live from the West Coast, with reporting from across the country.": "Las últimas noticias del día, en vivo desde la Costa Oeste, con reportajes de todo el país.",
    "Main feed · Alt cast · Sideline cam": "Señal principal · Narración alternativa · Cámara de banda",
    // CTAs
    "Watch Preview": "Ver avance", "Watch Live": "Ver en vivo", "From Start": "Desde el inicio", "Watch Replay": "Ver repetición", "Resume": "Reanudar",
    "Watch Free for 3 Days": "Ver gratis por 3 días", "Watch Now": "Ver ahora", "Watch Latest": "Ver lo más reciente", "Play Recording": "Ver grabación",
    "Explore NFL": "Explorar NFL", "Upgrade to Watch": "Mejora tu plan para ver", "Watch 3 Days Free": "Ver 3 días gratis",
  };
  const DAY = { Mon: "lun", Tue: "mar", Wed: "mié", Thu: "jue", Fri: "vie", Sat: "sáb", Sun: "dom" };
  const MON = { Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "sept", Oct: "oct", Nov: "nov", Dec: "dic" };
  const RX = [
    [/^S(\d+) E(\d+) · (.+)$/, (m, s, e, t) => `T${s} E${e} · ${ES[t] || t}`],
    [/^Watch S(\d+) E(\d+)$/, (m, s, e) => `Ver T${s} E${e}`],
    [/^S(\d+) · (.+)$/, (m, s, r) => `T${s} · ${tr(r)}`],
    [/^Kickoff in (.+)$/, (m, t) => `Comienza en ${t}`],
    [/^Ended (.+) Ago$/, (m, t) => `Terminó hace ${t}`],
    [/^(.+) left$/, (m, t) => `Quedan ${t}`],
    [/^Tonight (.+)$/, (m, t) => `Esta noche ${t}`],
    [/^Weeknights (.+)$/, (m, t) => `Entre semana ${t}`],
    [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)( .+)?$/, (m, d, r) => DAY[d] + (r || "")],
    [/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2})$/, (m, mo, d) => `${d} ${MON[mo]}`],
    [/^(\d)(st|nd|rd|th) · (.+)$/, (m, n, x, c) => `${n}.º · ${c}`],
  ];
  function tr(t) {
    if (Object.prototype.hasOwnProperty.call(ES, t)) return ES[t];
    for (const [r, f] of RX) if (r.test(t)) return t.replace(r, f);
    return null;
  }
  const orig = new WeakMap(), mine = new WeakMap();
  const skip = (n) => { const p = n.parentElement; return !p || p.closest(".hopt, .hcc, script, style"); };
  function swapNode(n) {
    if (skip(n)) return;
    const cur = n.nodeValue;
    if (O.lang === "es") {
      if (mine.get(n) === cur) return;   // already ours
      const t = cur.trim(); if (!t) return;
      const x = tr(t); if (x == null) return;
      orig.set(n, cur);
      const v = cur.replace(t, x); mine.set(n, v); n.nodeValue = v;
    } else if (orig.has(n)) { const v = orig.get(n); orig.delete(n); if (mine.get(n) === cur) { mine.set(n, v); n.nodeValue = v; } }
  }
  function walk(root) {
    if (root.nodeType === 3) return swapNode(root);
    if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) swapNode(n);
  }
  let mo = null;
  function langApply() {
    document.documentElement.lang = O.lang;
    walk(document.body);
    if (O.lang === "es" && !mo) {
      mo = new MutationObserver((ms) => ms.forEach((m) => { if (m.type === "characterData") swapNode(m.target); else m.addedNodes.forEach(walk); }));
      mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  /* ---------- Character count ---------- */
  const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d");
  const SAMPLE = "The quick brown fox jumps over the lazy dog while Watch Live Tonight 8pm";
  function avgChar(el) {   // average glyph width of the element's font, in CSS px
    const cs = getComputedStyle(el);
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const ls = parseFloat(cs.letterSpacing) || 0;
    return ctx.measureText(SAMPLE).width / SAMPLE.length + ls;
  }
  const scaleOf = (el) => (el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1) || 1;
  const textRect = (el) => { const r = document.createRange(); r.selectNodeContents(el); const rs = [...r.getClientRects()].filter((x) => x.width > 0); return rs.length ? rs : [el.getBoundingClientRect()]; };
  const visible = (el, root) => { for (let n = el; n && n !== root.parentElement; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < .1 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  const FIELDS = [
    [".logo--type, .logo--txt, .lk-title", "Title", 2],
    [".meta .badge", "Badge", 1],
    [".meta", "Meta", 1],
    [".ep", "S/E", 1],
    [".tagline", "Tagline", 1],
    [".insight span", "Insight", 2],
    [".desc", "Desc", 2],
    [".lk-prog", "Progress", 1],
    [".btn--primary", "CTA", 1],
  ];
  let hcc = null, rootFn = null, raf = 0, lastT = 0;
  function countFields(root) {
    const out = [], rr = root.getBoundingClientRect();
    FIELDS.forEach(([sel, name, lines]) => root.querySelectorAll(sel).forEach((el) => {
      if (!visible(el, root)) return;
      const sc = scaleOf(el), cw = avgChar(el) * sc, rects = textRect(el), er = el.getBoundingClientRect();
      let text = el.textContent.replace(/\s+/g, " ").trim(), avail;
      const cs = getComputedStyle(el), clamp = parseInt(cs.webkitLineClamp || cs.getPropertyValue("-webkit-line-clamp"), 10);
      if (clamp > 0) lines = clamp;
      if (name === "Meta") {   // the row without its badge; pieces count with a " · " between them
        const parts = [...el.children].filter((c) => !c.classList.contains("badge")).map((c) => c.textContent.trim()).filter(Boolean);
        text = parts.join(" · ");
        const first = [...el.children].find((c) => !c.classList.contains("badge"));
        avail = rr.right - (first ? first.getBoundingClientRect().left : er.left);
      } else if (name === "CTA") {   // the label's room: the lockup width minus the other buttons, gaps and this button's icon + padding
        const row = el.parentElement, lab = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join("").trim();
        text = lab;
        const rng = document.createRange(); [...el.childNodes].filter((n) => n.nodeType === 3).forEach((n, k, a) => { if (!k) rng.setStartBefore(n); if (k === a.length - 1) rng.setEndAfter(n); });
        const lw = lab ? rng.getBoundingClientRect().width : 0;
        const rowW = Math.min(rr.width, row.parentElement.getBoundingClientRect().width);
        const others = row.getBoundingClientRect().width - er.width;
        avail = rowW - others - (er.width - lw);
      } else {
        const maxW = parseFloat(cs.maxWidth);
        avail = Math.min(rr.right - er.left, isFinite(maxW) ? maxW * sc : Infinity);
        if (name === "Insight") avail = Math.min(avail, er.width || avail);
      }
      const shown = rects.filter((r) => r.bottom <= er.bottom + 1), last = (shown.length ? shown : rects)[(shown.length ? shown : rects).length - 1];
      const max = Math.max(1, Math.floor(avail * lines / cw));
      const x = name === "CTA" ? el.parentElement.getBoundingClientRect().right : last.right;   // CTA: label sits right of the whole button row
      out.push({ name, n: text.length, max, x, y: last.top + last.height / 2, lines });
    }));
    return out;
  }
  function drawCount(t) {
    raf = requestAnimationFrame(drawCount);
    if (t - lastT < 120) return; lastT = t;
    const root = rootFn && rootFn();
    if (!root || !O.count) { hcc.innerHTML = ""; return; }
    const f = countFields(root);
    /* one column right of the lockup's content; fields on the same line share a label; a faint leader runs from the text to it */
    const rows = [];
    f.forEach((x) => { const r = rows.find((r) => Math.abs(r.y - x.y) < 8); if (r) { r.items.push(x); r.x = Math.max(r.x, x.x); } else rows.push({ y: x.y, x: x.x, items: [x] }); });
    const lab = (r) => r.items.map((x) => `<span class="${x.n > x.max ? "over" : ""}"><b>${x.name}</b> ${x.n}/${x.max}${x.lines > 1 ? ` (${x.lines} lines)` : ""}</span>`).join("<i>·</i>");
    const want = Math.max(...rows.map((r) => r.x), 0) + 28, wide = Math.max(0, ...rows.map((r) => r.items.length)) > 1 ? 250 : 170;
    if (want + wide > innerWidth) {   // no room right of the lockup (phone widths): one list card pinned to the bottom of the window
      hcc.innerHTML = rows.length ? `<div class="hcc__box">${rows.map((r) => `<div class="hcc__r${r.items.some((x) => x.n > x.max) ? " over" : ""}">${lab(r)}</div>`).join("")}</div>` : "";
      return;
    }
    const col = want;
    hcc.innerHTML = rows.map((r) => {
      const lw = col - r.x - 12;
      return `${lw > 4 ? `<span class="hcc__l" style="left:${(r.x + 6).toFixed(0)}px;top:${r.y.toFixed(0)}px;width:${lw.toFixed(0)}px"></span>` : ""}<span class="hcc__t${r.items.some((x) => x.n > x.max) ? " over" : ""}" style="left:${col.toFixed(0)}px;top:${r.y.toFixed(0)}px">${lab(r)}</span>`;
    }).join("");
  }
  function countApply() {
    cancelAnimationFrame(raf);
    if (O.count) { raf = requestAnimationFrame(drawCount); } else if (hcc) hcc.innerHTML = "";
  }

  /* ---------- Panel ---------- */
  const CSS = `
  .hopt { position: fixed; z-index: 2147483000; top: 12px; right: 12px; font: 500 13px/1.2 Inter, system-ui, sans-serif; color: #fff; }
  .hopt * { box-sizing: border-box; }
  .hopt__btn { display: flex; align-items: center; gap: 6px; margin-left: auto; height: 32px; padding: 0 12px; border-radius: 10px; border: 0; cursor: pointer;
    background: rgba(20,20,24,.82); color: #fff; font: 600 12px/1 Inter, system-ui, sans-serif; box-shadow: inset 0 0 0 1px rgba(255,255,255,.14);
    -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
  .hopt__btn svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
  .hopt__btn .dot { width: 6px; height: 6px; border-radius: 50%; background: #3d8bff; display: none; }
  .hopt.dirty .hopt__btn .dot { display: block; }
  .hopt__pn { display: none; width: 264px; margin-top: 8px; padding: 14px 14px 16px; border-radius: 14px; background: rgba(20,20,24,.92);
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), 0 18px 50px rgba(0,0,0,.5); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); }
  .hopt.open .hopt__pn { display: block; }
  .hopt__row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .hopt__row + .hopt__row { margin-top: 14px; }
  .hopt__row.col { display: block; }
  .hopt__row.col > span { display: block; margin-bottom: 7px; }
  .hopt__row > span { color: rgba(255,255,255,.78); font-weight: 600; font-size: 12px; }
  .hopt__sw { position: relative; flex: none; width: 38px; height: 22px; border-radius: 11px; border: 0; padding: 0; cursor: pointer; background: #3a3a40; transition: background .2s; }
  .hopt__sw::after { content: ""; position: absolute; left: 3px; top: 3px; width: 16px; height: 16px; border-radius: 50%; background: #fff; transition: transform .2s; }
  .hopt__sw.on { background: #3d8bff; } .hopt__sw.on::after { transform: translateX(16px); }
  .hopt select { width: 100%; height: 34px; padding: 0 10px; border-radius: 9px; border: 0; background: #2a2a30; color: #fff; font: 500 13px/1 Inter, system-ui, sans-serif;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); outline: none; cursor: pointer; }
  .hopt__ext:empty { display: none; }
  .hopt__ext { margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(255,255,255,.1); }
  .hopt__ext .set-row > span { display: block; color: rgba(255,255,255,.78); font: 600 12px/1.2 Inter, system-ui, sans-serif; margin-bottom: 7px; }
  .hopt__ext .set-row + .set-row { margin-top: 14px; }
  .hopt__ext .settings { position: static; transform: none; width: auto; padding: 0; border-radius: 0; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; display: block !important; }
  .hopt__ext .settings h4 { display: none; }
  body.ho-single .gc:not(.cur) { opacity: 0 !important; pointer-events: none !important; }
  .hcc { position: fixed; inset: 0; z-index: 2147482000; pointer-events: none; }
  .hcc__t { position: absolute; transform: translateY(-50%); white-space: nowrap; padding: 3px 7px; border-radius: 6px; background: rgba(0,0,0,.82);
    color: #9fe8a8; font: 600 11px/1.2 Inter, system-ui, sans-serif; box-shadow: inset 0 0 0 1px rgba(159,232,168,.5); }
  .hcc__t b { color: #fff; font-weight: 700; margin-right: 2px; }
  .hcc__t i { font-style: normal; color: rgba(255,255,255,.4); margin: 0 6px; }
  .hcc__t .over { color: #ff8a80; }
  .hcc__t.over { box-shadow: inset 0 0 0 1px rgba(255,138,128,.7); }
  .hcc__box { position: absolute; left: 12px; right: 12px; bottom: 12px; padding: 8px 10px; border-radius: 10px; background: rgba(0,0,0,.88);
    box-shadow: inset 0 0 0 1px rgba(159,232,168,.5); color: #9fe8a8; font: 600 11px/1.6 Inter, system-ui, sans-serif; }
  .hcc__box b { color: #fff; font-weight: 700; margin-right: 2px; } .hcc__box i { font-style: normal; color: rgba(255,255,255,.4); margin: 0 6px; }
  .hcc__box .over { color: #ff8a80; }
  .hcc__l { position: absolute; height: 0; border-top: 1px dashed rgba(159,232,168,.45); }`;

  function variantOptions() {
    const H = window.HERO_LOCKUPS; if (!H) return "";
    return `<option value="">Random per title</option>` + H.types.map(([k, name]) =>
      `<optgroup label="${name}">${Object.keys(H.states[k]).map((st) => { const v = `${name}/${st}`; return `<option value="${v}"${v === O.variant ? " selected" : ""}>${st}</option>`; }).join("")}</optgroup>`).join("");
  }
  const sw = (k, on) => `<button class="hopt__sw${on ? " on" : ""}" data-k="${k}" type="button" role="switch" aria-checked="${on}"></button>`;
  let panel, refreshFn;
  const dirty = () => panel && panel.classList.toggle("dirty", O.single || !!O.variant || O.count || O.fallback || O.desc || O.lang !== "en");

  function init(cfg = {}) {
    rootFn = cfg.root; refreshFn = cfg.refresh;
    document.head.insertAdjacentHTML("beforeend", `<style>${CSS}</style>`);
    document.body.insertAdjacentHTML("beforeend", `<div class="hcc" aria-hidden="true"></div><aside class="hopt${O.open ? " open" : ""}" aria-label="Prototype options">
      <button class="hopt__btn" type="button" aria-expanded="${O.open}"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>Options<i class="dot"></i></button>
      <div class="hopt__pn">
        <div class="hopt__row"><span>Single Hero</span>${sw("single", O.single)}</div>
        <div class="hopt__row col"><span>Lockup Variant</span><select data-k="variant">${variantOptions()}</select></div>
        <div class="hopt__row"><span>Fallback (text title)</span>${sw("fallback", O.fallback)}</div>
        <div class="hopt__row"><span>Show Description</span>${sw("desc", O.desc)}</div>
        <div class="hopt__row"><span>Show character count</span>${sw("count", O.count)}</div>
        <div class="hopt__row col"><span>Language</span><select data-k="lang"><option value="en"${O.lang === "en" ? " selected" : ""}>English</option><option value="es"${O.lang === "es" ? " selected" : ""}>Spanish</option></select></div>
        <div class="hopt__ext"></div>
      </div></aside>`);
    panel = document.querySelector(".hopt"); hcc = document.querySelector(".hcc");
    if (cfg.rows) panel.querySelector(".hopt__ext").append(...[].concat(cfg.rows));
    /* keys typed in the panel never reach the prototype's D-pad / arrow handlers */
    ["keydown", "keyup"].forEach((t) => panel.addEventListener(t, (e) => e.stopPropagation()));
    panel.addEventListener("click", (e) => e.stopPropagation());
    panel.querySelector(".hopt__btn").addEventListener("click", () => {
      O.open = !O.open; set("open", O.open ? "1" : "0"); panel.classList.toggle("open", O.open);
      panel.querySelector(".hopt__btn").setAttribute("aria-expanded", O.open);
    });
    panel.querySelectorAll(".hopt__sw").forEach((b) => b.addEventListener("click", () => {
      const k = b.dataset.k; O[k] = !O[k]; set(k, O[k] ? "1" : "0"); b.classList.toggle("on", O[k]); b.setAttribute("aria-checked", O[k]);
      if (k === "single") document.body.classList.toggle("ho-single", O.single);
      else if (k === "fallback") { dataApply(); if (refreshFn) refreshFn(); }
      else if (k === "desc") { window.HERO_DESC_ON = O.desc; if (refreshFn) refreshFn(); }
      else countApply();
      dirty(); b.blur();
    }));
    panel.querySelectorAll("select").forEach((s) => s.addEventListener("change", () => {
      const k = s.dataset.k; O[k] = s.value; set(k, s.value);
      if (k === "variant") { dataApply(); if (refreshFn) refreshFn(); }
      else langApply();
      dirty(); s.blur();
    }));
    document.body.classList.toggle("ho-single", O.single);
    countApply(); langApply(); dirty();
  }

  window.HeroOptions = { init, state: O, tr };
})();
