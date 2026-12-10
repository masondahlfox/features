/* Limelight web promo options (02-05): shared page + unit plumbing.
   The page = FOX One web nav, a couple of rails, the Limelight unit, more rails. Each option page supplies only its unit:
     LL.init({ build(G, d, el) { el.innerHTML = ...; return { media, lockup } } })
   - lockups come from the Multihero lockup system: HeroKit.metaBlock (>=960, scaled by --s) / AppKit.lockup (<=959)
   - the title is always Jets vs Bears as an upcoming game (Game / Upcoming, "Sun 1pm"); ?promo=<id> pins another title
   - countdown to kickoff (next Sunday 1pm local, at least a day away), ticking every second
   - trailer: still art for 4s once the unit is at least half on screen, then the title's own trailer fades in over the still,
     the unit's backdrop becomes the blurred trailer; >=960 the lockup collapses (meta fades, logo glides down to 32px above the
     buttons, buttons never move; hovering the lockup brings the meta back). Stops when scrolled away. */
(function () {
  const HK = window.HeroKit, AK = window.AppKit, D = window.HERO_DATA;
  Object.keys(AK.FALLBACK).forEach((k) => delete AK.FALLBACK[k]);
  const $ = (s, r = document) => r.querySelector(s), body = document.body, root = document.documentElement;
  const AUD_ON = AK.AUDIO_ON, AUD_OFF = AK.AUDIO_OFF;

  const PROMO = (() => { const q = new URLSearchParams(location.search).get("promo"), k = D.findIndex((d) => d.id === q); return k >= 0 ? k : Math.max(0, D.findIndex((d) => d.id === "jets-bears")); })();
  const KICKOFF = (() => { const t = new Date(); t.setHours(13, 0, 0, 0); t.setDate(t.getDate() + ((7 - t.getDay()) % 7)); while (t - Date.now() < 864e5) t.setDate(t.getDate() + 7); return t; })();
  function item() {
    const base = D[PROMO], st = (window.HERO_LOCKUPS && HERO_LOCKUPS.states.game) || {}, up = st["Upcoming"];
    if (!up || base.id !== "jets-bears") return base;
    const v = { ...up, meta: ["Sun 1pm"] };
    return { ...base, lockup: v, type: "show", status: { badge: v.badge[1], kind: "new" }, meta: [v.net, ...v.meta], tagline: v.tag || "",
      ctas: v.ctas.map((c, i) => i === 0 ? { label: c.label, icon: c.icon } : { icon: c.icon, label: c.icon }) };
  }

  /* web.template.hub geometry (same as web/01) */
  function geo() {
    const W = root.clientWidth, H = innerHeight, lr = W >= 960;
    const M = lr ? 80 : 32, navH = lr ? 80 : 64;
    const s = W >= 1920 ? .72 : W >= 1280 ? .64 : .6;
    const n = W >= 1920 ? 6 : W >= 1280 ? 5 : W >= 960 ? 4 : 3, tg = lr ? 28 : 16;
    const tw = W >= 600 ? (W - 2 * M - (n - 1) * tg) / n : W * .45;
    const nh = W >= 1280 ? n + 1 : n, hw = W >= 600 ? (W - 2 * M - (nh - 1) * tg) / nh : tw;
    return { W, H, lr, M, navH, s, tw, tg, hw, cw: W - 2 * M, rowGap: lr ? 64 : 48 };
  }

  const LL = { D, item, KICKOFF, HK, AK, G: null };

  LL.countdown = (cls = "", kicker = "") => `<div class="cd ${cls}" aria-label="Countdown to kickoff">${kicker ? `<span class="cd__k">${kicker}</span>` : ""}${["Days", "Hrs", "Min", "Sec"].map((l, n) => `${n ? '<span class="cd__c">:</span>' : ""}<span class="cd__u"><b>0</b><i>${l}</i></span>`).join("")}</div>`;
  function tick() {
    let sec = Math.max(0, Math.floor((KICKOFF - Date.now()) / 1000));
    const v = [Math.floor(sec / 86400), Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60];
    document.querySelectorAll(".cd").forEach((cd) => cd.querySelectorAll(".cd__u b").forEach((b, n) => { const t = n ? String(v[n]).padStart(2, "0") : String(v[n]); if (b.textContent !== t) b.textContent = t; }));
  }
  setInterval(tick, 1000);
  LL.sponsor = (cls = "") => `<img class="spon ${cls}" src="assets/ui/american.png" alt="Presented by American">`;
  /* lockup from the Multihero lockup system: >=960 the TV lockup (HeroKit.metaBlock) scaled by --s, <=959 the app lockup (AppKit.lockup) */
  LL.lockup = (d, { sponsor = false } = {}) => LL.G.lr ? `<div class="mw">${HK.metaBlock(d, { noSponsor: !sponsor, unfocused: true })}</div>` : AK.lockup(d, "");
  LL.audBtn = () => `<button class="aud" type="button" title="Sound">${AUD_OFF}</button>`;

  /* ---------- Rails (web.template.hub) ---------- */
  const N = D.length, order = (ks) => ks.map((k) => D[k % N]);
  const ARR = '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>';
  const tile = (d, { live, prog, badge, white } = {}) => `<a class="tile" href="#"><div class="a"><img src="assets/titles/${d.id}/key-16x9.jpg" alt="" loading="lazy">
      ${live ? '<span class="badge">Live</span>' : badge ? `<span class="badge blk">${badge}</span>` : ""}
      ${prog != null ? `<span class="pr${white ? " w" : ""}" style="--p:${prog}%"><i></i></span>` : ""}</div><div class="l">${AK.titleText(d)}</div></a>`;
  const rail = (title, items, cls = "") => `<div class="rail">${title ? `<h2 class="${cls}">${title}</h2>` : ""}<div class="rowwrap"><button class="rarr l" type="button" hidden>${ARR}</button><div class="row">${items}</div><button class="rarr${title ? "" : " hub-arr"}" type="button">${ARR}</button></div></div>`;
  const P = [45, 70, 30, 55, 20, 60, 35, 50, 25, 65, 40, 15];
  const RAILS = {
    live: () => rail("Live Lineup", order([0, 3, 4, 1, 5, 2, 0, 3, 4, 1]).map((d, n) => tile(d, { live: true, prog: P[n] })).join(""), "live"),
    hubs: () => rail("", ["News", "NFL", "Fast Laughs", "All Things Gordon", "Sports", "Reality", "Movies", "Kids", "Comedy", "Docs"].map((h) => `<div class="hub">${h}</div>`).join("")),
    cont: () => rail("Continue Watching", order([2, 3, 5, 1, 4, 2, 3, 5, 1]).map((d, n) => tile(d, { prog: P[n + 2], white: true })).join("")),
    trend: () => rail("Trending", order([4, 1, 2, 5, 3, 0, 4, 1, 2]).map((d) => tile(d)).join("")),
  };
  function wireRails() {
    document.querySelectorAll(".rowwrap").forEach((w) => {
      const row = w.querySelector(".row"), [l, r] = w.querySelectorAll(".rarr");
      const upd = () => { l.hidden = row.scrollLeft < 4; r.hidden = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4; };
      row.addEventListener("scroll", upd, { passive: true }); upd();
      const page = (dir) => row.scrollBy({ left: dir * (row.clientWidth - 2 * LL.G.M + LL.G.tg), behavior: "smooth" });
      r.addEventListener("click", () => page(1)); l.addEventListener("click", () => page(-1));
    });
  }

  /* ---------- Page ---------- */
  const NAV = `<header class="nav" id="nav">
    <img class="nav__logo" src="assets/ui/fox-one-logo.png" alt="FOX One">
    <button class="nav__dd" type="button">Home<svg viewBox="0 0 10 6"><path d="M0 0h10L5 6z"/></svg></button>
    <nav class="nav__links"><a class="on" href="#">Home</a><a href="#">Live</a><a href="#">Hubs</a><a href="#">My Stuff</a></nav>
    <div class="nav__icons">
      <button type="button" title="Search"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7"/><path d="m15.8 15.8 5.2 5.2"/></svg></button>
      <button type="button" title="Profile"><svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="4.5"/><path d="M3.5 21.5c.6-4.6 4.1-7.5 8.5-7.5s7.9 2.9 8.5 7.5"/></svg></button>
    </div></header>`;

  let opts = null, unit = null, tr = null, seen = false, audioOn = false;
  function build() {
    stop(true);
    const G = LL.G = geo(), d = item();
    body.classList.toggle("lr", G.lr); body.classList.toggle("m", !G.lr);
    const v = { "--W": G.W + "px", "--M": G.M + "px", "--navH": G.navH + "px", "--s": G.s, "--tw": G.tw + "px", "--hw": G.hw + "px", "--gap": G.tg + "px", "--rowGap": G.rowGap + "px", "--cw": G.cw + "px",
      "--uf": Math.round(G.rowGap + 46 + G.tw * 9 / 32) + "px" };   // backdrop fade: from the unit edge to the middle of the next rail's tiles
    Object.entries(v).forEach(([k, x]) => root.style.setProperty(k, x));
    const above = opts.above || ["live", "hubs"], below = opts.below || ["cont", "trend"];
    $("#page").innerHTML = `<div class="rails">${above.map((k) => RAILS[k]()).join("")}</div>
      <section class="ll ${opts.cls || ""}" id="ll" aria-label="Limelight"><div class="ubg"><img src="assets/titles/${d.id}/bg-blur.jpg" alt=""></div><div class="u" id="u"></div></section>
      <div class="rails">${below.map((k) => RAILS[k]()).join("")}</div>`;
    unit = Object.assign({ el: $("#ll"), d }, opts.build(G, d, $("#u")) || {});
    tick(); wireRails();
    io.disconnect(); io.observe(unit.el);
  }

  /* ---------- Trailer ---------- */
  function mkVid(src, cls) { const v = document.createElement("video"); Object.assign(v, { src, muted: true, loop: true, playsInline: true, autoplay: true, preload: "auto" }); v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); if (cls) v.className = cls; return v; }
  function arm() { stop(); const tok = tr = { anims: [], vids: [] }; tok.t = setTimeout(() => start(tok), 4000); }
  function start(tok) {
    if (tok !== tr || !unit) return;
    const src = `assets/titles/${unit.d.id}/video.mp4`, media = unit.media;
    const main = mkVid(src, "trl"); if (unit.videoPos) main.style.objectPosition = unit.videoPos;
    media.querySelector(".aud") ? media.insertBefore(main, media.querySelector(".aud")) : media.append(main);
    const bg = mkVid(src); $(".ubg", unit.el).append(bg);
    tok.vids.push(main, bg);
    main.addEventListener("playing", () => {
      if (tok !== tr) return;
      try { bg.currentTime = main.currentTime; } catch (e) {} bg.play().catch(() => {});
      unit.el.classList.add("is-trailer");
      const a = $(".aud", unit.el); if (a) { a.classList.add("on"); a.innerHTML = audioOn ? AUD_ON : AUD_OFF; }
      if (audioOn) { main.muted = false; main.play().catch(() => { main.muted = true; }); }
      if (LL.G.lr && unit.collapse !== false) collapse(tok);
      unit.onTrailer && unit.onTrailer(true);
    }, { once: true });
    main.play().catch(() => {});
  }
  function collapse(tok) {
    const mb = $(".meta-block", unit.el); if (!mb) return;
    const logo = mb.querySelector(".logo"), ctas = mb.querySelector(".ctas");
    tok.hidden = [...mb.children].filter((e) => e !== logo && e !== ctas);
    tok.logo = logo; tok.dy = 0; tok.open = true;
    if (logo && ctas) { const dy = ctas.offsetTop - (logo.offsetTop + logo.offsetHeight) - Math.round(32 * LL.G.s / .72); if (dy > 2) tok.dy = dy; }
    let t = 0;
    mb.addEventListener("mouseenter", () => { clearTimeout(t); setOpen(tok, true); });
    mb.addEventListener("mouseleave", () => { clearTimeout(t); t = setTimeout(() => setOpen(tok, false), 350); });
    if (!mb.matches(":hover")) setOpen(tok, false);
  }
  function setOpen(tok, open) {
    if (tok !== tr || !tok.hidden || tok.open === open) return; tok.open = open;
    const ease = "cubic-bezier(.2,.7,.2,1)";
    if (tok.logo && tok.dy) { const from = getComputedStyle(tok.logo).transform;
      tok.anims.push(tok.logo.animate([{ transform: from }, { transform: open ? "none" : `translateY(${tok.dy.toFixed(1)}px)` }], { duration: open ? 550 : 700, delay: open ? 0 : 150, easing: ease, fill: "forwards" })); }
    tok.hidden.forEach((e) => tok.anims.push(e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: open ? 1 : 0 }], { duration: 450, delay: open ? 120 : 0, easing: "ease", fill: "forwards" })));
  }
  function stop(now) {
    const t = tr; if (!t) return; tr = null; clearTimeout(t.t);
    if (unit) { unit.el.classList.remove("is-trailer"); const a = $(".aud", unit.el); if (a) a.classList.remove("on"); unit.onTrailer && unit.onTrailer(false); }
    t.anims.forEach((a) => a.cancel());
    setTimeout(() => t.vids.forEach((v) => { v.pause(); v.remove(); }), now ? 0 : 1000);
  }
  const io = new IntersectionObserver((es) => es.forEach((e) => { seen = e.isIntersecting; if (seen) { if (!tr) arm(); } else stop(); }), { threshold: .5 });
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".aud"); if (!a) return;
    audioOn = !audioOn; a.innerHTML = audioOn ? AUD_ON : AUD_OFF;
    const v = unit && unit.media.querySelector("video.trl"); if (v) { v.muted = !audioOn; v.play().catch(() => {}); }
  });

  LL.init = function (o) {
    opts = o;
    body.insertAdjacentHTML("afterbegin", `<div class="bgx" aria-hidden="true"><img src="assets/titles/${item().id}/bg-blur.jpg" alt=""></div>${NAV}<main id="page"></main>`);
    addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 40), { passive: true });
    let lastW = root.clientWidth, lastH = innerHeight, rz = 0;
    addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => {
      const W = root.clientWidth, H = innerHeight; if (W === lastW && Math.abs(H - lastH) < 120) return; lastW = W; lastH = H; build(); }, 160); });
    build();
  };
  window.LL = LL;
})();
