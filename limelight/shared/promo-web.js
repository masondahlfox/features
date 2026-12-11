/* Limelight web promo options (02-05): shared page + unit plumbing.
   The page = Limelight web/01 (Multihero web Glass Card hero + rails) with its promo replaced by the Limelight unit (#ll), then Trending.
   Each option page supplies only its unit:
     LL.init({ build(G, d, el) { el.innerHTML = ...; return { media, lockup } } })
   - lockups come from the Multihero lockup system: HeroKit.metaBlock (>=960, scaled by --s) / AppKit.lockup (<=959)
   - the title: Murder In A Small Town, Upcoming (see Lucas's notes below); countdown to the premiere, ticking every second
   - trailer: still art for 4s once the unit is at least half on screen, then the title's own trailer fades in over the still,
     the unit's backdrop becomes the blurred trailer; >=960 the lockup collapses (meta fades, logo glides down to 32px above the
     buttons, buttons never move; hovering the lockup brings the meta back). Stops when scrolled away. */
(function () {
  const HK = window.HeroKit, AK = window.AppKit, D = window.HERO_DATA;
  Object.keys(AK.FALLBACK).forEach((k) => delete AK.FALLBACK[k]);
  const $ = (s, r = document) => r.querySelector(s), body = document.body, root = document.documentElement;
  const AUD_ON = AK.AUDIO_ON, AUD_OFF = AK.AUDIO_OFF;

  /* Lucas's notes (Mason 2026-12-11): Limelight v1 = entertainment VOD / premieres; states only Upcoming and Available.
     Default title Murder In A Small Town (show), Upcoming. ?promo=<id> pins another title (jets-bears = the sports look-ahead),
     ?state=available shows the Available state. CTAs: Upcoming = Add to My Stuff (also sets the reminder) + info;
     Available = Watch Now + Add to My Stuff + info. Countdown only for Upcoming; subtle for entertainment, bolder for sports. */
  const QP = new URLSearchParams(location.search);
  const PROMO = (() => { const q = QP.get("promo"), k = D.findIndex((d) => d.id === q); return k >= 0 ? k : Math.max(0, D.findIndex((d) => d.id === "murder-small-town")); })();
  const STATE = QP.get("state") === "available" ? "available" : "upcoming";
  const SPORT = D[PROMO].id === "jets-bears";
  const AIR = SPORT ? { day: 0, h: 13, label: "Sun 1pm" } : { day: 2, h: 20, label: "Tue 8pm" };   // premiere: next Tuesday 8pm, at least a day away
  const KICKOFF = (() => { const t = new Date(); t.setHours(AIR.h, 0, 0, 0); t.setDate(t.getDate() + ((AIR.day + 7 - t.getDay()) % 7)); while (t - Date.now() < 864e5) t.setDate(t.getDate() + 7); return t; })();
  const CTA = STATE === "upcoming" ? [{ label: "Add to My Stuff", icon: "plus" }, { icon: "info", label: "info" }]
    : [{ label: "Watch Now", icon: "play" }, { icon: "plus", label: "plus" }, { icon: "info", label: "info" }];
  function item() {
    const base = D[PROMO], all = (window.HERO_LOCKUPS && HERO_LOCKUPS.states) || {};
    if (SPORT) {
      const up = (all.game || {})["Upcoming"] || {}, v = { ...up, meta: [AIR.label], ctas: CTA };
      if (STATE === "available") { v.badge = ["dark", "Replay"]; v.meta = ["Full Game"]; }
      return { ...base, lockup: v, type: "show", status: { badge: v.badge[1], kind: "new" }, meta: [v.net || "FOX", ...v.meta], tagline: v.tag || "", ctas: CTA };
    }
    /* the title's own text (description, rating) from any of its lockup states */
    let desc = "", rating = "TV-14";
    Object.values(all).forEach((g) => Object.values(g).forEach((st) => { if (st.title === base.id) { if (st.desc && !desc) desc = st.desc; } }));
    const v = { title: base.id, net: "FOX", desc, ctas: CTA };
    if (STATE === "upcoming") { v.badge = ["dark", "Upcoming"]; v.meta = [AIR.label, rating]; }
    else v.meta = [rating];
    return { ...base, lockup: v, type: "show", status: v.badge ? { badge: v.badge[1], kind: "new" } : null, meta: [v.net, ...v.meta], tagline: "", ctas: CTA };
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

  const LL = { D, item, KICKOFF, HK, AK, G: null, STATE, SPORT, upcoming: STATE === "upcoming", cdk: SPORT ? 1 : .62 };

  LL.kicker = () => LL.upcoming && SPORT ? `<span class="cd__k">Kickoff in</span>` : "";   // Mason 2026-12-11: no "Premieres in" label on entertainment
  LL.countdown = (cls = "", kicker = "") => !LL.upcoming ? "" : `<div class="cd ${cls}" aria-label="Countdown to kickoff">${kicker ? `<span class="cd__k">${kicker}</span>` : ""}${["Days", "Hrs", "Min", "Sec"].map((l, n) => `${n ? '<span class="cd__c">:</span>' : ""}<span class="cd__u"><b>0</b><i>${l}</i></span>`).join("")}</div>`;
  function tick() {
    let sec = Math.max(0, Math.floor((KICKOFF - Date.now()) / 1000));
    const v = [Math.floor(sec / 86400), Math.floor(sec / 3600) % 24, Math.floor(sec / 60) % 60, sec % 60];
    document.querySelectorAll(".cd").forEach((cd) => cd.querySelectorAll(".cd__u b").forEach((b, n) => { const t = n ? String(v[n]).padStart(2, "0") : String(v[n]); if (b.textContent !== t) b.textContent = t; }));
  }
  setInterval(tick, 1000);
  LL.sponsor = (cls = "") => `<img class="spon ${cls}" src="assets/ui/american.png" alt="Presented by American">`;
  /* lockup from the Multihero lockup system: >=960 the TV lockup (HeroKit.metaBlock) scaled by --s, <=959 the app lockup (AppKit.lockup) */
  /* Mason 2026-12-11: no sponsor in the Limelight lockup (the sponsor belongs to the Multihero only) */
  const noSpon = (h) => h.replace(/<div class="sponsor">[\s\S]*?<\/div>\s*/, "");
  LL.lockup = (d) => LL.G.lr ? `<div class="mw">${HK.metaBlock(d, { noSponsor: true, unfocused: true })}</div>` : noSpon(AK.lockup(d, ""));
  LL.audBtn = () => `<button class="aud" type="button" title="Sound">${AUD_OFF}</button>`;

  let opts = null, unit = null, tr = null, seen = false, audioOn = false;
  function build() {
    stop(true);
    const G = LL.G = geo(), d = item(), el = $("#ll");
    root.style.setProperty("--uf", Math.round(G.rowGap + 46 + G.tw * 9 / 32) + "px");   // backdrop fade: from the unit edge to the middle of the next rail's tiles
    el.classList.toggle("ll--subtle", !SPORT); el.classList.toggle("ll--avail", !LL.upcoming);
    el.innerHTML = `<div class="ubg"><img src="assets/titles/${d.id}/bg-blur.jpg" alt=""></div><div class="u" id="u"></div>`;
    unit = Object.assign({ el, d }, opts.build(G, d, $("#u")) || {});
    tick();
    io.disconnect(); io.observe(el);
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
      /* Mason 2026-12-11: the Limelight lockup never fades or collapses when the trailer starts; it stays complete at all times */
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
  /* Lucas: Add to My Stuff (Upcoming primary) also subscribes to the premiere reminder; tapping it shows it was added */
  const CHECK = '<svg class="st" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></svg>';
  let added = false;
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#ll")) return;
    const p = e.target.closest("#ll .btn--primary");
    if (p && LL.upcoming) { added = !added; p.innerHTML = added ? `${CHECK}Added · Reminder On` : `${HK.ICONS.plus}Add to My Stuff`; return; }
    if (e.target.closest(".btn")) return;
    /* the trailer starts muted on web; the mute button or a tap anywhere on the playing unit toggles the sound (Lucas) */
    const a = $("#ll .aud");
    if (!e.target.closest("#ll .aud") && !(unit && unit.el.classList.contains("is-trailer"))) return;
    audioOn = !audioOn; if (a) a.innerHTML = audioOn ? AUD_ON : AUD_OFF;
    const v = unit && unit.media.querySelector("video.trl"); if (v) { v.muted = !audioOn; v.play().catch(() => {}); }
  });

  /* mounts into the page's #ll section (web/01 page: Multihero web hero, rails, then this unit) */
  LL.init = function (o) {
    opts = o;
    let lastW = root.clientWidth, lastH = innerHeight, rz = 0;
    addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => {
      const W = root.clientWidth, H = innerHeight; if (W === lastW && Math.abs(H - lastH) < 120) return; lastW = W; lastH = H; build(); }, 160); });
    build();
  };
  window.LL = LL;
})();
