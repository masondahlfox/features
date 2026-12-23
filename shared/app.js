/* AppKit — iOS app hero prototypes (390×844 portrait).
   Shared phone chrome from app.template.home (status bar, FOX One logo, hub chips, rails, floating tab bar + search),
   lockups from HeroKit.ui + shared/lockups-data.js, the immersive blurred backdrop, auto-advance, swipe input,
   and the trailer (still art 0–4s, then the trailer fades in; meta fades, logo glides down onto the buttons, buttons stay put).
   Load order: data.js → lockups-data.js → stage.js (for HeroKit.ui / ICONS only; HeroKit.init is never called) → app.js.
   A page calls AppKit.init({ hero(el, K) { …; return { go(i, prev, dir), trailer(i) → { host, lk } } } }). */
(function () {
  const HK = window.HeroKit, ui = HK.ui, ICONS = HK.ICONS;
  const D = window.HERO_DATA || [], N = D.length;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  const TAB = {
    home: '<svg viewBox="0 0 24 24"><path d="M4 10.4 12 4l8 6.4V19a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19z"/><path d="M11 14.2h2v4h-2z" fill="#3a3a3e"/></svg>',
    live: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="1.8"/><path d="M8.2 8.2a5.4 5.4 0 0 0 0 7.6M15.8 8.2a5.4 5.4 0 0 1 0 7.6M5.4 5.4a9.3 9.3 0 0 0 0 13.2M18.6 5.4a9.3 9.3 0 0 1 0 13.2"/></svg>',
    shorts: '<svg viewBox="0 0 24 24"><rect x="6.5" y="2.8" width="11" height="15" rx="2"/><path d="M10.6 7.6v5l4-2.5z"/><path d="M10 21v.2M14 21v.2"/></svg>',
    mystuff: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11.5" rx="2"/><path d="M6 6.2h12M8 3.5h8M8.8 14.6l2.3 2.3 4.4-4.6"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.8 15.8 4.4 4.4"/></svg>',
    hubs: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="8" height="8" rx="2.4"/><rect x="13" y="3" width="8" height="8" rx="4"/><rect x="3" y="13" width="8" height="8" rx="2.4"/><rect x="13" y="13" width="8" height="8" rx="2.4"/></svg>',
  };
  const SBAR = `<div class="sbar"><b>9:41</b><span>
    <svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="5" y="5.5" width="3" height="6.5" rx=".8"/><rect x="10" y="3" width="3" height="9" rx=".8"/><rect x="15" y="0" width="3" height="12" rx=".8"/></svg>
    <svg viewBox="0 0 16 12"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.3-1.3A10.3 10.3 0 0 0 8 .7 10.3 10.3 0 0 0 .7 3.7L2 5c1.6-1.5 3.7-2.4 6-2.4zm0 3.7c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 0 0 8 4.4c-1.8 0-3.5.7-4.7 1.9l1.3 1.3c.9-.8 2.1-1.3 3.4-1.3zM8 10.8l2-2a2.8 2.8 0 0 0-4 0z"/></svg>
    <svg viewBox="0 0 28 13" style="height:13px"><rect x=".5" y=".5" width="24" height="12" rx="3.6" fill="none" stroke="#fff" stroke-opacity=".4"/><rect x="2" y="2" width="21" height="9" rx="2.2"/><path d="M26 4.5v4c.8-.3 1.4-1 1.4-2s-.6-1.7-1.4-2z" fill-opacity=".45"/></svg>
  </span></div><div class="island"></div>`;

  /* CTA icons + buttons exactly as lockups.html: primary white (icon + text); others icon-only rounded squares, filled grey, no stroke */
  const SVG = {
    play: '<svg viewBox="0 0 24 24"><path d="M6 3.8v16.4c0 .8.9 1.3 1.6.8l12.5-8.2c.6-.4.6-1.3 0-1.7L7.6 3c-.7-.5-1.6 0-1.6.8z"/></svg>',
    plus: '<svg class="st" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg>',
    check: '<svg class="st" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></svg>',
    restart: '<svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 1 1-7.7 10.1l1.9-.6A6 6 0 1 0 7.8 7.8L10 10H3V3l2.4 2.4A8 8 0 0 1 12 4z"/></svg>',
    info: '<svg class="st" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    bell: '<svg class="st" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6zM10 19a2 2 0 0 0 4 0"/></svg>',
    arrow: '<svg class="st" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    grid: '<svg class="st" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
  };
  const ctas = (item) => `<div class="ctas">${item.ctas.map((c, i) => i === 0
    ? `<span class="btn btn--primary">${SVG[c.icon] || ""}${esc(c.label)}</span>`
    : `<span class="btn btn--ico">${SVG[c.icon] || ""}</span>`).join("")}</div>`;

  /* Mobile title logos (Mason 2026-12-08): the logo PNGs exactly as delivered, UNTRIMMED (negative space kept), the whole canvas
     drawn 67px tall. Never trim, fit or scale per logo. logo-mobile.png = logo-tab canvas (3000x720) downsized; Jets uses its
     phone logo (logo-pho, 1800x480 canvas).
     Mason 2026-12-08: mobile uses his phone logos (logo-pho, 1800x480) for every title that has one; TV/LR keeps logo.png. */
  const APP_LOGO = { "jets-bears": "assets/titles/jets-bears/logo-app.png?v=2" };
  /* First opaque row of each mobile logo PNG, as a fraction of the canvas height (measured from the files). The sponsor sits
     exactly 16px above the visible artwork, inside the PNG's negative space (Mason 2026-12-08). Re-measure when a logo changes. */
  const LOGO_TOP = { "accused": .2083, "baywatch": .0708, "baywatch-3x2": .0625, "daytona-500": .3958, "best-medicine": .0042, "doc": .0083, "murder-small-town": .1083, "jets-bears": .575, "memory-of-a-killer": .5125, "big-ten-championship": .1167, "ucla-indiana-3x2": .1167, "will-cain": .0792, "hannity": .2917, "jesse-watters": .1375, "fox-news-at-night": .6125 };
  /* Lockup: title logo (never text) · meta row (badge + net + meta) · lockup lines · CTAs (primary icon+text, others icon-only) */
  /* FALLBACK titles (Mason 2026-12-08): content that only has a poster (portrait) or a 16:9 with the logo baked in. The card becomes a
     blurred, tinted wash of the poster with the poster itself as a small rounded card near the top; the lockup drops the sponsor and
     title logo (the logo is in the art) and keeps meta + lines + CTAs. It still fades to the video preview like every title (Mason 2026-12-08); poster + tint fade out while it plays. Best Medicine stands in for this case. */
  const FB_ASSETS = {
    "best-medicine": { poster: "assets/titles/best-medicine/poster.jpg", wide: "assets/titles/best-medicine/wide.jpg" },
    "baywatch": { poster: "assets/titles/baywatch/poster.jpg", wide: "assets/titles/baywatch/wide.jpg" },
    "accused": { poster: "assets/titles/accused/poster.jpg", wide: "assets/titles/accused/wide.jpg" },
    "doc": { poster: "assets/titles/doc/poster.jpg", wide: "assets/titles/doc/wide.jpg" },
    "jets-bears": { poster: "assets/titles/jets-bears/poster.jpg", wide: "assets/titles/jets-bears/wide.jpg" },
    "murder-small-town": { poster: "assets/titles/murder-small-town/poster.jpg", wide: "assets/titles/murder-small-town/wide.jpg" },
  };
  /* Prototype settings (Mason 2026-12-08): panel at the right of the window. Device = mobile | tablet; Fallback = every title that
     has fallback assets shows its fallback presentation. Read from the URL (?device=tablet&fb=1), else the last choice. */
  const store = { get(k) { try { return localStorage.getItem("hero." + k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem("hero." + k, v); } catch (e) {} } };
  const qp = new URLSearchParams(location.search);
  const SET = { device: qp.get("device") || store.get("device") || "mobile", fb: qp.get("fb") === "1" };   // Mason 2026-12-14: poster-wash fallback is URL-only now (?fb=1); the Options panel Fallback switch (synced, all platforms) shows a plain text title instead
  if (SET.device !== "tablet") SET.device = "mobile";
  const FALLBACK = Object.assign({}, SET.fb ? FB_ASSETS : {});   // its own object: _build refills it from FB_ASSETS
  function lockup(item, cls = "") {
    return `<div class="lk ${FALLBACK[item.id] ? "lk--fb " : ""}${cls}" data-id="${item.id}" style="--ltop:${((LOGO_TOP[item.id] || 0) * 67).toFixed(1)}px"><div class="sponsor"><img src="assets/ui/american.png" alt="Presented by American" draggable="false"></div>
      ${FALLBACK[item.id] || !item.logo ? `<div class="lk-title">${esc(item.logo ? K.titleText(item) : item.logoText || K.titleText(item))}</div>` : `<div class="lk-logo${APP_LOGO[item.id] ? " lk-logo--wide" : ""}"><img src="${APP_LOGO[item.id] || `assets/titles/${item.id}/logo-mobile.png?v=4`}" alt="${esc(item.logoAlt || "")}" draggable="false"></div>`}
      ${ui.metaRow(item)}${ui.extra(item)}${ctas(item)}</div>`;
  }
  const tile = (d) => `<div class="tile"><img class="a" src="assets/titles/${d.id}/key-16x9.jpg" alt="" draggable="false">
      ${d.type === "live" ? '<span class="badge badge--live">Live</span>' : ""}${d.logo ? `<img class="l" src="${d.logo}" alt="">` : ""}</div>`;

  const K = {
    data: D, N, ui, ICONS, lockup, esc, index: 0, ctrl: null, FALLBACK, FB_ASSETS, SET,
    W: 390, H: 844,
    /* Fallback title as plain text (Mason 2026-12-08): Title Case, every word capitalised ("Murder In A Small Town"); "vs" stays lowercase */
    titleText: (d) => String(d.logoAlt || d.id).split(" ").map((w) => w.toLowerCase() === "vs" ? "vs" : w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    DWELL: 16000, TRAILER_AT: 4000, HOLD: 8000, collapseOnTrailer: false,
    reflect: true, audioOn: false,
    AUDIO_ON: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    AUDIO_OFF: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="m16 9.5 5 5"/><path d="m21 9.5-5 5"/></svg>',
    PORTRAIT: { "memory-of-a-killer": "assets/titles/memory-of-a-killer/key-portrait.jpg", "big-ten-championship": "assets/titles/big-ten-championship/key-portrait.jpg", "ucla-indiana-3x2": "assets/titles/ucla-indiana-3x2/key-portrait.jpg", "will-cain": "assets/titles/will-cain/key-portrait.jpg", "hannity": "assets/titles/hannity/key-portrait.jpg", "baywatch-3x2": "assets/titles/baywatch-3x2/key-portrait.jpg", "daytona-500": "assets/titles/daytona-500/key-portrait.jpg", "fox-news-at-night": "assets/titles/fox-news-at-night/key-portrait.jpg", "jesse-watters": "assets/titles/jesse-watters/key-portrait.jpg", "jets-bears": "assets/titles/jets-bears/key-portrait.jpg", "murder-small-town": "assets/titles/murder-small-town/key-portrait.jpg" },   // Mason's mobile static art (2026-12-08); top-aligned
    art: (d) => (FALLBACK[d.id] && FALLBACK[d.id].poster) || K.PORTRAIT[d.id] || `assets/titles/${d.id}/key-16x9.jpg`,
    pos: (d) => K.PORTRAIT[d.id] ? "50% 0%" : `${Math.round((d.focusX ?? .5) * 100)}% 50%`,
    trailerSrc: (i) => `assets/titles/${D[i].id}/video.mp4`,   // every title has its own trailer

    init(opts) {
      this._opts = opts;
      document.body.innerHTML = "";
      if (opts.settings) this._settings(!!opts.tablet);
      this.bgDelay = opts.bgDelay || 0;
      this._fit = () => {
        const phone = innerWidth < 520;
        document.body.classList.toggle("bare", phone);
        const pad = phone ? 0 : 48, side = phone ? 0 : 2 * 280;   // keep the device clear of the settings panel at the right
        document.querySelectorAll(".device").forEach((d) => d.style.setProperty("--s", Math.min((innerWidth - pad - (opts.settings ? side : 0)) / this.W, (innerHeight - pad) / this.H, phone ? 9 : 1.6)));
      };
      addEventListener("resize", this._fit);
      this._build(0);
      addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") this.next(true); else if (e.key === "ArrowLeft") this.prev(true);
        else if (e.key === " ") this.paused = !this.paused; else return;
        e.preventDefault();
      });
      this._loop();
      return this;
    },
    /* Build (or rebuild, for the settings panel) the whole device on title `start`. Rebuilding is seamless (Mason 2026-12-08):
       the old device stays on top, still playing, and dissolves out over the new one, which opens on the same title. */
    _build(start) {
      const opts = this._opts, old = this.device;
      if (old) {
        const t = this._tr; this._tr = null;
        if (t) { clearTimeout(t.t); clearInterval(t.sync); }
        old.removeAttribute("id"); old.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
        old.classList.add("ghost");
        const a = old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 550, delay: 120, easing: "ease", fill: "forwards" });
        a.onfinish = () => { if (t) t.stopDraw = true; old.querySelectorAll("video").forEach((v) => v.pause()); old.remove(); };
      }
      Object.keys(FALLBACK).forEach((k) => delete FALLBACK[k]); if (SET.fb) Object.assign(FALLBACK, FB_ASSETS);
      const tablet = !!(opts.tablet && SET.device === "tablet");
      this.W = tablet ? opts.tablet.w : 390; this.H = tablet ? opts.tablet.h : 844;
      document.body.insertAdjacentHTML("afterbegin", `<div class="device${tablet ? " tablet" : ""}" id="device" style="width:${this.W}px;height:${this.H}px">
        <div class="bgx" aria-hidden="true">${D.map((d) => `<div class="bgp${FALLBACK[d.id] ? " fb" : ""}">${[0, 1, 2, 3].map((n) => `<img class="p${n}" src="${FALLBACK[d.id] ? FALLBACK[d.id].poster : opts.bgArt ? opts.bgArt(d) : `assets/titles/${d.id}/key-16x9.jpg`}" style="object-position:${opts.bgPos ? opts.bgPos(d) : `${Math.round((d.focusX ?? .5) * 100)}% 30%`}" alt="">`).join("")}</div>`).join("")}</div>
        <div class="scroll" id="scroll">
          <div class="hero" id="hero"></div>
          <div class="chips"><div class="chip chip--hubs">${TAB.hubs}Hubs</div><div class="chip">News</div><div class="chip">NFL</div><div class="chip">Sports</div><div class="chip">Reality</div><div class="chip">Movies</div><div class="chip">Kids</div><div class="chip">Comedy</div></div>
          <div class="row"><div class="tiles">${[1, 2, 3, 4, 5].map((k) => tile(D[k % N])).join("")}</div></div>
          <div class="row"><h3 class="live">Live Lineup</h3><div class="tiles">${[0, 4, 5, 1, 2].map((k) => tile(D[k % N])).join("")}</div></div>
          <div class="row"><h3>Trending</h3><div class="tiles">${[3, 2, 1, 0, 5].map((k) => tile(D[k % N])).join("")}</div></div>
          <div class="pad-end"></div>
        </div>
        ${SBAR}<img class="foxlogo" src="assets/ui/fox-one-logo.png" alt="FOX One">
        <nav class="tabbar">
          <div class="tab on">${TAB.home}Home</div><div class="tab">${TAB.live}Live</div><div class="tab">${TAB.shorts}Shorts</div><div class="tab">${TAB.mystuff}My Stuff</div>
        </nav><div class="searchbtn">${TAB.search}</div><div class="homebar"></div></div>`);
      this.device = document.getElementById("device");
      if (opts.heroH) document.documentElement.style.setProperty("--hero-h", (typeof opts.heroH === "function" ? opts.heroH(this) : opts.heroH) + "px");
      this.heroEl = this.device.querySelector("#hero");
      this._bgx = [...this.device.querySelectorAll(".bgx .bgp")];
      this._fit();
      if (old) this.device.classList.add("nt");   // rebuild: land on the title without animating there
      this.ctrl = opts.hero(this.heroEl, this);
      /* Mason 2026-12-07: peek cards show a fully blurred copy of their art; the selected card dissolves to sharp (opacity only, the blur itself never animates) */
      this.heroEl.querySelectorAll("img.art").forEach((im) => {
        const fb = Object.values(FALLBACK).find((f) => im.getAttribute("src") === f.poster);
        if (fb) {   // fallback: blurred wash + the poster as a small rounded card; no progressive layers
          im.classList.add("fb-wash");
          im.insertAdjacentHTML("afterend", `<div class="fb-tint"></div><div class="fb-poster"><img src="${fb.poster}" alt="" draggable="false"></div>`);
          const b = im.cloneNode(); b.className = "art-blur"; b.alt = ""; im.after(b); return;
        }
        /* progressive blur on the still (Mason 2026-12-07): sharp at the top, stronger blurs fade in toward the bottom, so the art "overflows" */
        const layers = [1, 2, 3].map((n) => { const p = im.cloneNode(); p.className = "art-prog ap" + n; p.alt = ""; return p; });
        const b = im.cloneNode(); b.className = "art-blur"; b.alt = ""; im.after(...layers, b); });
      this.index = start;
      if (start) { this._bgFirst = false; this.ctrl.go(start, 0, 1); this.heroEl.querySelectorAll(".lk").forEach((l) => { if (l.classList.contains("leave")) { l.getAnimations().forEach((a) => a.finish()); } else l.classList.remove("enter"); }); }
      this.heroEl.querySelectorAll(".lkhost").forEach((h) => { const l = h.querySelector(".lk:not(.leave)"); if (l) this.centerPoster(h, l); });
      this.setBackdrop(start); this.trailerArm(start);
      if (old) { void this.device.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => this.device.classList.remove("nt"))); }
    },

    /* Settings panel (Mason 2026-12-08): segmented switches like the index; a change rebuilds the prototype in place on the same title */
    _settings(hasTablet) {
      const seg = (key, opts, cur) => `<div class="set-row"><span>${key === "device" ? "Device" : "Fallback"}</span><div class="set-seg${opts.findIndex((o) => o[0] === cur) ? " r" : ""}" data-k="${key}"><i></i>${opts.map(([v, l]) => `<button data-v="${v}"${v === cur ? ' class="on"' : ""}>${l}</button>`).join("")}</div></div>`;
      document.body.insertAdjacentHTML("beforeend", `<aside class="settings"><h4>Settings</h4>
        ${hasTablet ? seg("device", [["mobile", "Mobile"], ["tablet", "Tablet"]], SET.device) : ""}
</aside>`);
      document.querySelector(".settings").addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b || b.classList.contains("on")) return;
        const k = b.parentElement.dataset.k, v = b.dataset.v, g = b.parentElement;
        g.classList.toggle("r", b === g.lastElementChild); g.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
        store.set(k, v);
        if (k === "fb") SET.fb = v === "1"; else SET.device = v;
        const u = new URL(location.href); u.searchParams.set(k, v); history.replaceState(null, "", u);
        this._build(this.index);   // seamless: same title, the old view dissolves into the new one
      });
    },

    /* ---------- Rotation: 16s per title (4s still + trailer); any touch holds it for 8s ---------- */
    elapsed: 0, paused: false, holdUntil: 0, _last: 0, _lastGo: 0,
    go(n, dir = 1, manual = false) {
      const t = performance.now();
      if (manual) { if (t - this._lastGo < 420) return; this.holdUntil = t + this.HOLD; }
      this._lastGo = t;
      const prev = this.index; this.index = ((n % N) + N) % N; this.elapsed = 0;
      this.ctrl.go(this.index, prev, dir);
      this.setBackdrop(this.index); this.trailerArm(this.index);
    },
    /* Crossfade the lockup inside `host` (a bottom-anchored box): old one fades out, new one fades + rises in */
    swapLockup(host, item) {
      host.querySelectorAll(".lk:not(.leave)").forEach((o) => this.fadeOut(o));
      host.insertAdjacentHTML("beforeend", lockup(item, "enter"));
      this.centerPoster(host, host.lastElementChild);
      return host.lastElementChild;
    },
    /* Fallback poster (Mason 2026-12-08): always vertically centered between the card's top edge and the top of the meta stack
       (the sponsor above the title logo), so it stays centered however tall the lockup is. Layout-based
       (offsetTop), so in-flight transforms don't matter. If the space is short, the poster shrinks to keep 16px above and below. */
    centerPoster(host, lk) {
      const card = host.parentElement, fp = card && card.querySelector(":scope > .fb-poster");
      if (!fp || !lk) return;
      const top = lk.querySelector(".sponsor") || lk.firstElementChild;
      const stackTop = host.offsetTop + lk.offsetTop + top.offsetTop;
      fp.style.width = ""; fp.style.marginLeft = "";
      let w = fp.offsetWidth, h = w * 1.5;
      if (h > stackTop - 32) { h = Math.max(120, stackTop - 32); w = h / 1.5; fp.style.width = w + "px"; fp.style.marginLeft = -w / 2 + "px"; }
      fp.style.top = Math.round((stackTop - h) / 2) + "px";
    },
    /* Outgoing lockup: fades out smoothly from wherever it is (mid-entrance or trailer-collapsed), synced to the card move, then is removed */
    fadeOut(o) {
      if (!o || o.classList.contains("leave")) return;
      const op = getComputedStyle(o).opacity;
      o.classList.remove("enter"); o.classList.add("leave");
      o.animate([{ opacity: op }, { opacity: 0 }], { duration: 520, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" }).onfinish = () => o.remove();
    },
    next(m) { this.go(this.index + 1, 1, m); },
    prev(m) { this.go(this.index - 1, -1, m); },
    _loop() {
      const step = (now) => {
        const dt = this._last ? now - this._last : 0; this._last = now;
        if (!this.paused && now > this.holdUntil && !this._touching) this.elapsed += dt;
        // NO auto-advance (Mason 2026-12-01): swipe/tap only; countdown fills always read 0
        this.ctrl.tick && this.ctrl.tick(0, this.index);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    },
    setBackdrop(i) {
      /* opts.bgDelay (A7): the old backdrop dims out right away and the new one fades in only once the card has settled */
      clearTimeout(this._bgT);
      if (!this.bgDelay || this._bgFirst !== true) { this._bgFirst = true; this._bgx.forEach((im, n) => im.classList.toggle("on", n === i)); return; }
      this._bgx.forEach((im) => im.classList.remove("on"));
      this._bgT = setTimeout(() => this._bgx.forEach((im, n) => im.classList.toggle("on", n === i)), this.bgDelay);
    },

    /* ---------- Swipe: horizontal flick on `el` pages the hero; vertical drags still scroll the page ---------- */
    swipe(el, { onTap } = {}) {
      el.classList.add("swipe");
      let x0 = 0, y0 = 0, id = null, moved = false;
      el.addEventListener("pointerdown", (e) => { id = e.pointerId; x0 = e.clientX; y0 = e.clientY; moved = false; this._touching = true; });
      el.addEventListener("pointermove", (e) => { if (e.pointerId === id && Math.abs(e.clientX - x0) > 8) moved = true; });
      const end = (e) => {
        if (e.pointerId !== id) return; id = null; this._touching = false;
        const s = this.device.getBoundingClientRect().width / this.W || 1;
        const dx = (e.clientX - x0) / s, dy = (e.clientY - y0) / s;
        if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? this.next(true) : this.prev(true); }
        else if (!moved && onTap) onTap(e);
      };
      el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
      el.addEventListener("dragstart", (e) => e.preventDefault());
    },

    /* ---------- Trailer: 4s still, then video fades in over the hero art; lockup collapses to logo + buttons ---------- */
    _tr: null,
    trailerArm(i) {
      this.trailerStop();
      if ((D[i] || {}).noTrailer) return;   // title without a trailer: stays on its static art
      const tok = this._tr = { i, anims: [], vid: null };
      tok.t = setTimeout(() => this._trailerStart(tok), this.TRAILER_AT);
    },
    trailerStop() {
      const t = this._tr; if (!t) return; this._tr = null;
      clearTimeout(t.t);
      /* keep the collapsed state on a lockup that is already fading out (no snap back), reset everything else */
      t.anims.forEach((a) => { const el = a.effect && a.effect.target; if (el && el.closest && el.closest(".lk.leave")) return; try { a.cancel(); } catch (e) {} });
      if (t.bg) { const b = t.bg; const a = b.animate([{ opacity: getComputedStyle(b).opacity }, { opacity: 0 }], { duration: 700, fill: "forwards" }); a.onfinish = () => { b.pause(); b.remove(); }; }
      clearInterval(t.sync); t.stopDraw = true;
      if (t.host) t.host.classList.remove("k-refl-on", "k-has-refl");
      if (t.audio) { const ab = t.audio; ab.classList.remove("on"); setTimeout(() => ab.remove(), 400); }
      if (t.vid) t.vid.muted = true;
      if (t.fade) { const f = t.fade; const vids = f.tagName === "VIDEO" ? [f] : [...f.querySelectorAll("video")]; vids.forEach((x) => x.pause());
        const a = f.animate([{ opacity: getComputedStyle(f).opacity }, { opacity: 0 }], { duration: 400, fill: "forwards" }); a.onfinish = () => f.remove(); }
      this.device.classList.remove("is-trailer");
    },
    _trailerStart(tok) {
      if (this._tr !== tok) return;
      const c = this.ctrl.trailer(tok.i); if (!c || !c.host) return;
      const src = this.trailerSrc(tok.i);
      const mk = (cls) => { const e = document.createElement("video");
        Object.assign(e, { src, muted: true, loop: true, playsInline: true, autoplay: true, preload: "auto" });
        e.setAttribute("muted", ""); e.setAttribute("playsinline", ""); if (cls) e.className = cls; return e; };
      const v = mk("k-trailer");
      let media = c.after || [...c.host.children].filter((e) => e.tagName === "IMG").pop();   // c.after: the still the video sits on
      while (media && media.nextElementSibling && media.nextElementSibling.matches("img.art-prog, img.art-blur")) media = media.nextElementSibling;   // above the still's blur layers
      /* Mason 2026-12-07 (reflection): the trailer stays 16:9. It sits at the top of the card, a little wider than the card so
         its sides crop (408 over a 330 card), and a flipped copy below it, blurring more the further down it goes, fills the rest. */
      const reflect = this.reflect && c.reflect !== false;
      let fadeEl = v;
      if (reflect) {
        /* Progressive blur without a seam: canvases repaint the frame tiled (normal, flipped, normal...) so every blur samples
           real neighbours across the seam; layer 0 is the sharp mirror starting right at the seam, then stronger blurs fade in lower down. */
        const w = document.createElement("div"); w.className = "k-refl";
        v.classList.add("k-top"); w.append(v);
        if (media) media.after(w); else c.host.prepend(w);
        c.host.classList.add("k-has-refl");
        const W = c.host.clientWidth * 1.238, hv = W * 9 / 16, H = c.host.clientHeight + 60, dpr = Math.min(2, window.devicePixelRatio || 1);
        const L = [[0, 0, 0, dpr], [3, 0, 26, .5], [8, 16, 70, .34], [16, 54, 135, .25], [28, 110, 210, .25]];   // [blur px, ramp start, ramp end (px below seam), resolution]
        const cv = L.map(([bl, r0, r1, res]) => { const e = document.createElement("canvas");
          e.width = Math.round(W * res); e.height = Math.round(H * res); e.style.height = H + "px";
          if (bl) e.style.filter = `blur(${bl}px) saturate(1.1)`;
          if (bl) { const m = `linear-gradient(180deg, transparent ${(hv + r0).toFixed(1)}px, #000 ${(hv + r1).toFixed(1)}px)`; e.style.webkitMaskImage = e.style.maskImage = m; }
          w.append(e); return e; });   // layer 0 is unmasked and opaque: it draws the top video too, so the seam is inside one image
        const tint = document.createElement("div"); tint.className = "k-tint"; tint.style.top = hv + "px"; w.append(tint);
        /* the trailers carry a darker last row / brighter first row (screen recordings): crop a few source rows so the mirror edge is clean */
        const paint = (e) => { const x = e.getContext("2d"), cw = e.width, th = cw * 9 / 16, vw = v.videoWidth, vh = v.videoHeight, sy = Math.round(vh * .006), sh = vh - sy - Math.round(vh * .014);
          for (let k = 0; k * th < e.height; k++) { if (k % 2) { x.save(); x.translate(0, (k + 1) * th); x.scale(1, -1); x.drawImage(v, 0, sy, vw, sh, 0, 0, cw, th); x.restore(); } else x.drawImage(v, 0, sy, vw, sh, 0, k * th, cw, th); } };
        const tick = () => { if (tok.stopDraw) return; if (v.readyState >= 2) cv.forEach(paint);
          if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(tick); else requestAnimationFrame(tick); };
        v.addEventListener("playing", tick, { once: true });
        fadeEl = w;
        /* audio toggle (Mason 2026-12-07): frosted circle, 16px in from the card's right edge, 16px below the sharp video; only while it plays */
        const ab = document.createElement("button"); ab.className = "k-audio"; ab.type = "button";
        ab.style.top = (hv + 16).toFixed(1) + "px";
        const setIcon = () => { ab.innerHTML = this.audioOn ? K.AUDIO_ON : K.AUDIO_OFF; ab.setAttribute("aria-label", this.audioOn ? "Mute" : "Unmute"); };
        setIcon();
        ["pointerdown", "pointerup", "mousedown", "touchstart"].forEach((ev) => ab.addEventListener(ev, (e) => e.stopPropagation()));
        ab.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); this.audioOn = !this.audioOn; v.muted = !this.audioOn; if (this.audioOn) v.play().catch(() => {}); setIcon(); });
        c.host.append(ab); tok.audio = ab;
      } else {
        v.style.objectPosition = c.pos || "50% 50%";
        if (media) media.after(v); else c.host.prepend(v);
      }
      tok.vid = v; tok.fade = fadeEl; tok.host = reflect ? c.host : null;
      /* Immersive: the page backdrop becomes a large, blurred copy of the playing trailer (fades in over the blurred key art) */
      const bg = mk("bgv");
      this.device.querySelector(".bgx").append(bg); tok.bg = bg;
      const followers = [bg];
      v.addEventListener("playing", () => {
        if (this._tr !== tok) return;
        followers.forEach((f) => { try { f.currentTime = v.currentTime; } catch (e) {} f.play().catch(() => {}); });
        /* keep the copies frame-locked to the main video */
        tok.sync = setInterval(() => followers.forEach((f) => { if (Math.abs(f.currentTime - v.currentTime) > .12) try { f.currentTime = v.currentTime; } catch (e) {} }), 1500);
        tok.anims.push(bg.animate([{ opacity: 0 }, { opacity: .95 }], { duration: 1000, easing: "ease", fill: "forwards" }));
        tok.anims.push(fadeEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease", fill: "forwards" }));
        this.device.classList.add("is-trailer");
        if (tok.host) tok.host.classList.add("k-refl-on");
        if (tok.audio) { tok.audio.classList.add("on"); if (this.audioOn) { v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); } }
        /* Mason 2026-12-07: on mobile the lockup stays fully visible while the trailer plays (no meta fade, no logo move). TV concepts keep the collapse. */
        if (c.lk && this.collapseOnTrailer) this._collapse(tok, c.lk, c.gap ?? 14);
      }, { once: true });
      v.play().catch(() => {});
    },
    /* Meta fades; the logo translates down to sit `gap` px above the CTAs. CTAs never move (lockup is bottom-anchored).
       Distance is layout-based (offsetTop), so it is immune to in-flight transforms. */
    _collapse(tok, lk, gap) {
      const logo = lk.querySelector(".lk-logo"), ctas = lk.querySelector(".ctas");
      [...lk.children].forEach((e) => { if (e !== logo && e !== ctas) tok.anims.push(e.animate([{ opacity: getComputedStyle(e).opacity }, { opacity: 0 }], { duration: 450, easing: "ease", fill: "forwards" })); });
      if (!logo || !ctas) return;
      const dy = ctas.offsetTop - (logo.offsetTop + logo.offsetHeight) - gap;
      if (dy > 2) tok.anims.push(logo.animate([{ transform: "none" }, { transform: `translateY(${dy.toFixed(1)}px)` }], { duration: 700, delay: 150, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }));
    },
  };
  window.AppKit = K;
})();
