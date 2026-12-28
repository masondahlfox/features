/* Hero lockup variations: the single source for lockups.html and every concept.
   Each state: title (asset id, or null with text), net, badge [kind, text], meta [...],
   optional ep (se + ep), tag (green tagline), insight, desc, chips (streams), prog [kind, pct, text], ctas.
   First CTA is the primary (icon + text); every other CTA is an icon-only secondary.
   Concepts: each title gets a random state from its own pool on every page load, so reviewers see the breadth. */
/* NETWORK LOGOS (Mason 2026-12-28): the network in every lockup is always one of his logos (assets/networks/, trimmed to the artwork), never text.
   [file, aspect ratio, height in em of the .net text size]: one-line wordmarks sit near cap height, stacked marks run taller so they read at the same weight.
   A network not in the list falls back to the FOX logo. */
(function () {
  const N = {
    "FOX": ["fox", 2.365, .87], "FS1": ["fs1", 2.341, .87], "FS2": ["fs2", 2.49, .83],
    "FOX NEWS": ["fox-news", 1.059, 1.5], "FOX NEWS AUDIO": ["fox-news-audio", 1.037, 1.5], "FOX BUSINESS": ["fox-business", 2.052, 1.1],
    "FOX WEATHER": ["fox-weather", 1, 1.55], "FOX DEPORTES": ["fox-deportes", 1.621, 1.35], "FOX SOCCER PLUS": ["fox-soccer-plus", 1.176, 1.6],
    "FOX XTRA": ["fox-xtra", 1.101, 1.5], "FOX FOOD": ["fox-food", 1.045, 1.5], "FOX LOCAL": ["fox-local", 1.156, 1.5], "FOX 11": ["fox-11", .685, 1.6],
    "BIG TEN NETWORK": ["btn", 1.731, 1.25], "BONUS FEED": ["bonus-feed", .806, 1.5],
  };
  window.HERO_NET_LOGO = (net) => {
    const key = N[String(net).toUpperCase()] ? String(net).toUpperCase() : "FOX", [file, ratio, h] = N[key];
    return `<img class="net__logo" src="assets/networks/${file}.svg" alt="${key}" draggable="false" decoding="sync" style="display:block;height:${h}em;width:${(h * ratio).toFixed(3)}em;margin:${h > 1.2 ? "-.15em" : 0} 0;max-width:none;max-height:none;filter:none">`;
  };
})();
(function () {
/* CTA shorthands: primary label + secondaries */
    const MY = { icon: "plus" }, IN = { icon: "info" }, ADDED = { icon: "check" },
      RS = { icon: "restart" }, WL = { icon: "play" }, STREAMS = { icon: "grid" };
  const P = (label, icon = "play") => ({ label, icon });
  /* Past air dates (Mason 2026-12-08, all lockups): within 6 days show the weekday only ("Sun"); older shows month + day ("Nov 29").
     Dates are given as days ago, so they stay true to today's date. */
  const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n);
    return n <= 6 ? d.toLocaleDateString("en-US", { weekday: "short" }) : d.toLocaleDateString("en-US", { month: "short", day: "numeric" }); };

/* Text for each title */
  const G = { title: "jets-bears", net: "FOX", tag: "NFL on FOX", insight: "Chicago's defense meets a Jets offense looking for its first road win of the season" };
  const D = { title: "baywatch", net: "FOX", date: ago(1), rating: "TV-14", desc: "A new crew of lifeguards takes on rescues, rivalries and rip currents on the most famous beach in the world." };
  const N = { title: "accused", net: "FOX", se: "S2 E4", ep: "Danny's Story", rating: "TV-14", desc: "A father's attempt to protect his son from a dangerous crowd spirals into a choice that puts him on trial." };
  const S = { title: "best-medicine", net: "FOX", rating: "TV-14", tag: "New season", desc: "A blunt yet brilliant surgeon becomes the only doctor in a small seaside town that isn't sure it wants him." };
  const SP = { title: "doc", net: "FOX", rating: "TV-14", desc: "Season premiere: a brilliant doctor who lost eight years of memory keeps rebuilding her life at Westside Hospital." };
  const M = { title: "murder-small-town", net: "FOX", rating: "TV-14", desc: "A big-city cop starts over as police chief of a quiet coastal town, where every case turns personal." };
  const RW = { title: "doc", net: "FOX", se: "S3 E2", ep: "Second Opinion", rating: "TV-14", desc: "Amy takes on a case that forces her to confront what she still can't remember." };

/* Lockup data: badge [kind, text], meta [...], plus optional tag / insight / se+ep / desc / prog / chips / ctas */
  const L = {
  game: {
    "Upcoming":           { ...G, badge: ["dark", "Upcoming"], meta: ["Kickoff in 2h 14m"], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], ctas: [P("Watch Live"), MY, IN] },
    "Restart":            { ...G, badge: ["live", "Live"], meta: [], insight: null, prog: ["live", 62, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "Other streams":      { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], insight: null, chips: ["Main feed", "Alt cast", "Sideline cam"], ctas: [P("Watch Live"), STREAMS, RS] },
    "Just ended":         { ...G, badge: ["dark", "Just Ended"], meta: ["Final"], insight: "Defense ruled the first half. The second half is worth the full replay.", ctas: [P("Watch Replay"), MY, IN] },
    "Replay":             { ...G, badge: ["dark", "Replay"], meta: ["Full Game"], insight: null, desc: "Week 13 · Soldier Field", ctas: [P("Watch Replay"), MY, IN] },
    "Continue watching":  { ...G, badge: ["dark", "Replay"], meta: ["Full Game"], insight: null, prog: ["left", 40, "1h 40m left"], ctas: [P("Resume"), RS, IN] },
    "Live, signed out":   { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], insight: null, desc: "Week 13 · Soldier Field", ctas: [P("Watch Free for 3 Days"), IN] },
  },
  daily: {
    "Upcoming":           { ...D, badge: ["dark", "Upcoming"], meta: ["Tonight 7pm", D.rating], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...D, badge: ["live", "Live"], meta: ["Weeknights 10pm", D.rating], ctas: [P("Watch Live"), MY, IN] },
    "Live Breaking News": { title: "hannity", net: "FOX NEWS", badge: ["live", "Live"], badge2: ["white", "Breaking News"], meta: [], desc: "Live coverage as officials respond to a major storm moving across the coast.", ctas: [P("Watch Live"), MY, IN] },   // Mason 2026-12-28: red Live badge + white Breaking News badge to its right, no time slot / rating, headline desc always shown
    "Restart":            { ...D, badge: ["live", "Live"], meta: [D.date, D.rating], desc: null, prog: ["live", 35, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "Just ended":         { ...D, badge: ["dark", "Just Ended"], meta: ["Ended 9m Ago", D.rating], ctas: [P("From Start", "restart"), MY, IN] },
    "Replay":             { ...D, badge: ["dark", "Replay"], meta: [ago(2), "Full Ep", D.rating], ctas: [P("Watch Replay"), MY, IN] },
    "VOD, latest":        { ...D, badge: ["light", "New Episode"], meta: [D.date, D.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...D, meta: [D.date, D.rating], desc: null, prog: ["left", 55, "23m left"], ctas: [P("Resume"), RS, IN] },
  },
  nondaily: {
    "Upcoming":           { ...N, badge: ["dark", "Upcoming"], meta: ["Tue 8pm", N.rating], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...N, badge: ["live", "Live"], meta: ["New Episode", N.rating], ctas: [P("Watch Live"), MY, IN] },
    "Restart":            { ...N, badge: ["live", "Live"], meta: [N.rating], desc: null, prog: ["live", 30, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "VOD, new episode":   { ...N, badge: ["light", "New Episode"], meta: [N.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...N, meta: [N.rating], desc: null, prog: ["left", 55, "23m left"], ctas: [P("Resume"), RS, IN] },
  },
  series: {
    "Upcoming, new season": { ...S, badge: ["dark", "Upcoming"], meta: ["S2 · Tue 8pm", S.rating], ctas: [P("Watch Preview"), MY, IN] },
    "New to series":      { ...S, meta: [S.rating], tag: null, se: "S1 E1", ep: "Docked", ctas: [P("Watch S1 E1"), MY, IN] },
    "VOD, watch latest":  { ...S, badge: ["light", "New Episode"], meta: [S.rating], ctas: [P("Watch Latest"), MY, IN] },
    "Continue watching":  { ...S, meta: [S.rating], tag: null, desc: null, se: "S1 E2", ep: "Bedside Manner", prog: ["left", 55, "23m left"], ctas: [P("Resume"), RS, IN] },
  },
  special: {
    "Upcoming, premiere": { ...SP, badge: ["dark", "Premiere"], meta: ["Sat 9pm", SP.rating], ctas: [P("Watch Preview"), MY, IN] },
    "VOD":                { ...SP, badge: ["light", "New"], meta: [SP.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...SP, meta: [SP.rating], desc: null, prog: ["left", 55, "23m left"], ctas: [P("Resume"), RS, IN] },
  },
  movie: {
    "VOD":                { ...M, meta: [M.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...M, meta: [M.rating], desc: null, prog: ["left", 55, "23m left"], ctas: [P("Resume"), RS, IN] },
  },
  recording: {
    "Episode":            { ...RW, badge: ["rec", "Recorded"], meta: [RW.rating], ctas: [P("Play Recording"), ADDED, IN] },
    "Daily episode":      { ...D, badge: ["rec", "Recorded"], meta: [D.date, D.rating], ctas: [P("Play Recording"), ADDED, IN] },
    "Game":               { ...G, badge: ["rec", "Recorded"], meta: [ago(9)], tag: null, insight: null, ctas: [P("Play Recording"), ADDED, IN] },
  },
  override: {
    "Featured hub":       { title: "jets-bears", net: "FOX", badge: ["light", "Featured"], meta: ["Hub"], desc: "Every game on FOX, plus schedules and replays.", ctas: [P("Explore NFL", "arrow")] },
    "Breaking news":      { title: null, text: "Breaking News", net: "FOX NEWS", badge: ["dark", "Breaking News"], meta: ["Live Coverage"], desc: "Live coverage as the story develops.", ctas: [P("Watch Live")] },
  },
  any: {
    "Upsell, not entitled":   { ...RW, badge: ["premiere", "Upgrade"], meta: [RW.rating], ctas: [P("Upgrade to Watch"), IN] },
    "Signed out, not live":   { ...RW, badge: ["outline", "Included with FOX One"], meta: [RW.rating], ctas: [P("Watch 3 Days Free"), IN] },
    "Fallback, no title art": { ...SP, title: null, text: "Doc", badge: ["light", "New"], meta: [SP.rating], ctas: [P("Watch Now"), MY, IN] },
  },
};

  const TYPES = [
  ["game", "Game", "Live"],
  ["daily", "Daily Episode", "VOD, latest"],
  ["nondaily", "Non-Daily Episode", "VOD, new episode"],
  ["series", "Series", "Upcoming, new season"],
  ["special", "Special", "VOD"],
  ["movie", "Movie", "VOD"],
  ["recording", "Recording", "Episode"],
  ["override", "Override", "Featured hub"],
  ["any", "Any type", null],
];


  window.HERO_LOCKUPS = { states: L, types: TYPES };

  /* Assign a random lockup state to each carousel title (pool = states that use that title's art) */
  const pools = {};
  TYPES.forEach(([k, name]) => Object.entries(L[k]).forEach(([st, v]) => {
    if (v.title) (pools[v.title] = pools[v.title] || []).push({ ...v, typeName: name, stateName: st });
  }));
  /* Mason 2026-12-10: Memory of a Killer (series) and the Big Ten Championship, UCLA vs Indiana (game). Jesse Watters Primetime (daily, Fox News) added the same day. Their states feed the carousel
     pools only; the Hero Lockups board keeps its own set. */
  const MK = { title: "memory-of-a-killer", net: "FOX", rating: "TV-14", desc: "A hitman with early-onset Alzheimer's races to cover his tracks as his memory slips and the FBI closes in." };
  const BT = { title: "big-ten-championship", net: "FOX", tag: "Big Ten on FOX", insight: "Indiana's unbeaten run meets a UCLA defense that hasn't allowed a second-half touchdown in five weeks" };
  const JW = { title: "jesse-watters", net: "FOX NEWS", rating: "TV-PG", desc: "Jesse Watters breaks down the day's biggest stories with sharp commentary and newsmaker interviews." };
  const FN = { title: "fox-news-at-night", net: "FOX NEWS", rating: "TV-PG", desc: "The day's late-breaking news, live from the West Coast, with reporting from across the country." };
  const EXTRA = [
    ["Daily Episode", "Live", { ...FN, badge: ["live", "Live"], meta: ["Weeknights 12am", FN.rating], ctas: [P("Watch Live"), MY, IN] }],
    ["Daily Episode", "Upcoming", { ...FN, badge: ["dark", "Upcoming"], meta: ["Tonight 12am", FN.rating], ctas: [P("Watch Preview"), MY, IN] }],
    ["Daily Episode", "VOD, latest", { ...FN, badge: ["light", "New Episode"], meta: [ago(1), FN.rating], ctas: [P("Watch Now"), MY, IN] }],
    ["Daily Episode", "Live", { ...JW, badge: ["live", "Live"], meta: ["Weeknights 8pm", JW.rating], ctas: [P("Watch Live"), MY, IN] }],
    ["Daily Episode", "Upcoming", { ...JW, badge: ["dark", "Upcoming"], meta: ["Tonight 8pm", JW.rating], ctas: [P("Watch Preview"), MY, IN] }],
    ["Daily Episode", "VOD, latest", { ...JW, badge: ["light", "New Episode"], meta: [ago(1), JW.rating], ctas: [P("Watch Now"), MY, IN] }],
    ["Series", "VOD, watch latest", { ...MK, badge: ["light", "New Episode"], meta: [MK.rating], ctas: [P("Watch Latest"), MY, IN] }],
    ["Series", "New to series", { ...MK, meta: [MK.rating], se: "S1 E1", ep: "Pilot", ctas: [P("Watch S1 E1"), MY, IN] }],
    ["Series", "Continue watching", { ...MK, meta: [MK.rating], desc: null, se: "S1 E3", ep: "Old Habits", prog: ["left", 40, "26m left"], ctas: [P("Resume"), RS, IN] }],
    ["Game", "Upcoming", { ...BT, badge: ["dark", "Upcoming"], meta: ["Sat 8pm"], ctas: [P("Watch Preview"), MY, IN] }],
    ["Game", "Live", { ...BT, badge: ["live", "Live"], meta: ["3rd · 9:12"], ctas: [P("Watch Live"), MY, IN] }],
    ["Game", "Replay", { ...BT, badge: ["dark", "Replay"], meta: ["Full Game"], insight: null, desc: "Big Ten Championship · Lucas Oil Stadium", ctas: [P("Watch Replay"), MY, IN] }],
  ];
  EXTRA.forEach(([type, st, v]) => (pools[v.title] = pools[v.title] || []).push({ ...v, typeName: type, stateName: st }));
  /* Mason 2026-12-15: The Will Cain Show (Fox News, weekdays) on its 3:2 master. Mock schedule/description. */
  const WC = { title: "will-cain", net: "FOX NEWS", rating: "TV-PG", desc: "Will Cain takes on the day's biggest stories with candid conversation and the newsmakers behind them." };
  [["Live", { ...WC, badge: ["live", "Live"], meta: ["Weekdays 4pm", WC.rating], ctas: [P("Watch Live"), MY, IN] }],
   ["Upcoming", { ...WC, badge: ["dark", "Upcoming"], meta: ["Today 4pm", WC.rating], ctas: [P("Watch Preview"), MY, IN] }],
   ["VOD, latest", { ...WC, badge: ["light", "New Episode"], meta: [ago(1), WC.rating], ctas: [P("Watch Now"), MY, IN] }]]
    .forEach(([st, v]) => (pools[v.title] = pools[v.title] || []).push({ ...v, typeName: "Daily Episode", stateName: st }));
  /* Mason 2026-12-15: Hannity (Fox News, weeknights) on its 3:2 master. Mock schedule/description. */
  const HN = { title: "hannity", net: "FOX NEWS", rating: "TV-PG", desc: "Sean Hannity breaks down the day's top political stories with guests from across Washington." };
  [["Live", { ...HN, badge: ["live", "Live"], meta: ["Weeknights 9pm", HN.rating], ctas: [P("Watch Live"), MY, IN] }],
   ["Upcoming", { ...HN, badge: ["dark", "Upcoming"], meta: ["Tonight 9pm", HN.rating], ctas: [P("Watch Preview"), MY, IN] }],
   ["VOD, latest", { ...HN, badge: ["light", "New Episode"], meta: [ago(1), HN.rating], ctas: [P("Watch Now"), MY, IN] }]]
    .forEach(([st, v]) => (pools[v.title] = pools[v.title] || []).push({ ...v, typeName: "Daily Episode", stateName: st }));
  /* Mason 2026-12-15: Baywatch on the new 7010x4324 master (own id) uses the Baywatch states */
  pools["baywatch-3x2"] = (pools["baywatch"] || []).map((v) => ({ ...v, title: "baywatch-3x2" }));
  /* Mason 2026-12-23: Daytona 500 (NASCAR on FOX). Mock race states. */
  const DY = { title: "daytona-500", net: "FOX", tag: "NASCAR on FOX", insight: "Larson and Reddick chase the first win of the season in the Great American Race" };
  [["Upcoming", { ...DY, badge: ["dark", "Upcoming"], meta: ["Feb 21"], ctas: [P("Watch Preview"), MY, IN] }],
   ["Live", { ...DY, badge: ["live", "Live"], meta: ["Lap 142 of 200"], ctas: [P("Watch Live"), MY, IN] }],
   ["Replay", { ...DY, badge: ["dark", "Replay"], meta: ["Full Race"], insight: null, desc: "Daytona International Speedway", ctas: [P("Watch Replay"), MY, IN] }]]
    .forEach(([st, v]) => (pools[v.title] = pools[v.title] || []).push({ ...v, typeName: "Game", stateName: st }));
  /* Mason 2026-12-14: UCLA vs Indiana on the 6000x4000 (3:2) test art uses the same game states */
  pools["ucla-indiana-3x2"] = (pools["big-ten-championship"] || []).map((v) => ({ ...v, title: "ucla-indiana-3x2" }));
  const forced = new URLSearchParams(location.search).get("lockup");   // e.g. ?lockup=Game/Live for a fixed review
  const fill = (item, v) => {
    const live = v.badge && v.badge[0] === "live";
    item.lockup = v;
    item.type = live ? "live" : "show";
    item.status = v.badge ? { badge: v.badge[1], kind: v.badge[0] === "premiere" ? "premiere" : live ? "live" : "new" } : null;
    item.meta = [v.net, ...(v.meta || [])];
    item.tagline = v.tag || "";
    item.ctas = v.ctas.map((c, i) => i === 0 ? { label: c.label, icon: c.icon } : { icon: c.icon, label: c.icon });
    item.live = item.live || { startedMinAgo: 60, durationMin: 180 };
    item.social = null; item.score = null;
    /* a state without title art (Override / Breaking news, Any / Fallback) shows its text as the title (Options panel, Mason 2026-12-14) */
    if (v.title === null) { item.logo = null; item.logoText = v.text || item.logoAlt; } else { item.logo = item._logo0; item.logoText = null; }
  };
  (window.HERO_DATA || []).forEach((item) => {
    const pool = pools[item.id]; if (!pool) return;
    item._logo0 = item.logo;
    item._pick = (forced && pool.find((p) => `${p.typeName}/${p.stateName}` === forced)) || pool[Math.floor(Math.random() * pool.length)];
    fill(item, item._pick);
  });
  /* Options panel (shared/options.js, Mason 2026-12-14): "Type/State" puts that board state on EVERY title (each keeps its own art and logo);
     null = back to each title's random pick. */
  window.HERO_LOCKUPS.apply = (key) => {
    const [tn, ...rest] = String(key || "").split("/"), st = rest.join("/"), t = TYPES.find((x) => x[1] === tn), v = t && L[t[0]][st];
    (window.HERO_DATA || []).forEach((item) => { if (!item._pick) return;
      fill(item, v ? { ...v, title: v.title === null ? null : item.id, typeName: tn, stateName: st } : item._pick); });
  };
})();
