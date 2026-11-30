/* Hero lockup variations: the single source for lockups.html and every concept.
   Each state: title (asset id, or null with text), net, badge [kind, text], meta [...],
   optional ep (se + ep), tag (green tagline), insight, desc, chips (streams), prog [kind, pct, text], ctas.
   First CTA is the primary (icon + text); every other CTA is an icon-only secondary.
   Concepts: each title gets a random state from its own pool on every page load, so reviewers see the breadth. */
(function () {
/* CTA shorthands: primary label + secondaries */
    const MY = { icon: "plus" }, IN = { icon: "info" }, ADDED = { icon: "check" },
      RS = { icon: "restart" }, WL = { icon: "play" }, STREAMS = { icon: "grid" };
  const P = (label, icon = "play") => ({ label, icon });

/* Text for each title */
  const G = { title: "eagles-cowboys", net: "FOX", tag: "NFL Thanksgiving 2026", insight: "The Eagles can follow a 19-16 win with another at Dallas and make it into the playoffs" };
  const D = { title: "name-that-tune", net: "FOX", date: "Mon, Nov 30", rating: "TV-PG", desc: "Celebrities race to name songs from the first few notes, playing for the charity of their choice." };
  const N = { title: "accused", net: "FOX", se: "S2 E4", ep: "Danny's Story", rating: "TV-14", desc: "A father's attempt to protect his son from a dangerous crowd spirals into a choice that puts him on trial." };
  const S = { title: "best-medicine", net: "FOX", rating: "TV-14", tag: "The science behind laughter", desc: "A blunt yet brilliant surgeon becomes the only doctor in a small seaside town that isn't sure it wants him." };
  const SP = { title: "running-wild", net: "FOX", rating: "TV-PG", desc: "A two-hour special: Bear Grylls and a celebrity cross the Costa Rican rainforest with only what they carry." };
  const M = { title: "memory-of-a-killer", net: "FOX", rating: "TV-14", desc: "A hitman hiding his trade from his family finds his memory slipping just as his past catches up with him." };
  const RW = { title: "running-wild", net: "FOX", se: "S1 E3", ep: "Into the Rainforest", rating: "TV-PG", desc: "Bear Grylls takes a celebrity deep into the wild for a survival adventure neither will forget." };

/* Lockup data: badge [kind, text], meta [...], plus optional tag / insight / se+ep / desc / prog / chips / ctas */
  const L = {
  game: {
    "Upcoming":           { ...G, badge: ["dark", "Upcoming"], meta: ["Kickoff in 2h 14m"], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], ctas: [P("Watch Live"), MY, IN] },
    "Restart":            { ...G, badge: ["live", "Live"], meta: [], insight: null, prog: ["live", 62, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "Other streams":      { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], insight: null, chips: ["Main feed", "Alt cast", "Sideline cam"], ctas: [P("Watch Live"), STREAMS, RS] },
    "Just ended":         { ...G, badge: ["dark", "Just Ended"], meta: ["Final"], insight: "Defense ruled the first half. The second half is worth the full replay.", ctas: [P("Watch Replay"), MY, IN] },
    "Replay":             { ...G, badge: ["dark", "Replay"], meta: ["Full game"], insight: null, desc: "Week 13 · AT&T Stadium", ctas: [P("Watch Replay"), MY, IN] },
    "Continue watching":  { ...G, badge: ["dark", "Replay"], meta: ["Full game"], insight: null, prog: ["left", 40, "1h 40m left"], ctas: [P("Resume"), RS, IN] },
    "Live, signed out":   { ...G, badge: ["live", "Live"], meta: ["2nd · 1:55"], insight: null, desc: "Week 13 · AT&T Stadium", ctas: [P("Watch Live Free for 3 Days"), IN] },
  },
  daily: {
    "Upcoming":           { ...D, badge: ["dark", "Upcoming"], meta: ["Tonight · 7:00P PT", D.rating], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...D, badge: ["live", "Live"], meta: ["Weeknights 10P ET", D.rating], ctas: [P("Watch Live"), MY, IN] },
    "Restart":            { ...D, badge: ["live", "Live"], meta: [D.date, D.rating], desc: null, prog: ["live", 35, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "Just ended":         { ...D, badge: ["dark", "Just Ended"], meta: ["Ended 9 min ago", D.rating], ctas: [P("From Start", "restart"), MY, IN] },
    "Replay":             { ...D, badge: ["dark", "Replay"], meta: ["Sun, Nov 29", "Full episode", D.rating], ctas: [P("Watch Replay"), MY, IN] },
    "VOD, latest":        { ...D, badge: ["light", "New Episode"], meta: [D.date, D.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...D, meta: [D.date, D.rating], desc: null, prog: ["left", 55, "23 min left"], ctas: [P("Resume"), RS, IN] },
  },
  nondaily: {
    "Upcoming":           { ...N, badge: ["dark", "Upcoming"], meta: ["Tue · 8:00P ET", N.rating], ctas: [P("Watch Preview"), MY, IN] },
    "Live":               { ...N, badge: ["live", "Live"], meta: ["New Episode", N.rating], ctas: [P("Watch Live"), MY, IN] },
    "Restart":            { ...N, badge: ["live", "Live"], meta: [N.rating], desc: null, prog: ["live", 30, "Live"], ctas: [P("From Start", "restart"), WL, IN] },
    "VOD, new episode":   { ...N, badge: ["light", "New Episode"], meta: [N.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...N, meta: [N.rating], desc: null, prog: ["left", 55, "23 min left"], ctas: [P("Resume"), RS, IN] },
  },
  series: {
    "Upcoming, new season": { ...S, badge: ["dark", "Upcoming"], meta: ["Season 2 · Tue 8:00P ET", S.rating], ctas: [P("Watch Preview"), MY, IN] },
    "New to series":      { ...S, meta: [S.rating], tag: null, se: "S1 E1", ep: "Docked", ctas: [P("Watch S1 E1"), MY, IN] },
    "VOD, watch latest":  { ...S, badge: ["light", "New Episode"], meta: [S.rating], ctas: [P("Watch Latest"), MY, IN] },
    "Continue watching":  { ...S, meta: [S.rating], tag: null, desc: null, se: "S1 E2", ep: "Bedside Manner", prog: ["left", 55, "23 min left"], ctas: [P("Resume"), RS, IN] },
  },
  special: {
    "Upcoming, premiere": { ...SP, badge: ["dark", "Upcoming"], meta: ["Premieres Sat · 9:00P ET", SP.rating], ctas: [P("Watch Preview"), MY, IN] },
    "VOD":                { ...SP, badge: ["light", "New"], meta: [SP.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...SP, meta: [SP.rating], desc: null, prog: ["left", 55, "23 min left"], ctas: [P("Resume"), RS, IN] },
  },
  movie: {
    "VOD":                { ...M, meta: [M.rating], ctas: [P("Watch Now"), MY, IN] },
    "Continue watching":  { ...M, meta: [M.rating], desc: null, prog: ["left", 55, "23 min left"], ctas: [P("Resume"), RS, IN] },
  },
  recording: {
    "Episode":            { ...RW, badge: ["rec", "Rec"], meta: ["Recorded", RW.rating], ctas: [P("Play Recording"), ADDED, IN] },
    "Daily episode":      { ...D, badge: ["rec", "Rec"], meta: [D.date, "Recorded", D.rating], ctas: [P("Play Recording"), ADDED, IN] },
    "Game":               { ...G, badge: ["rec", "Rec"], meta: ["Recorded Sun, Nov 29"], tag: null, insight: null, ctas: [P("Play Recording"), ADDED, IN] },
  },
  override: {
    "Featured hub":       { title: "eagles-cowboys", net: "NFL ON FOX", badge: ["light", "Featured"], meta: ["Hub"], desc: "Every game on FOX, plus schedules and replays.", ctas: [P("Explore NFL", "arrow")] },
    "Breaking news":      { title: null, text: "Breaking News", net: "FOX NEWS", badge: ["dark", "Breaking News"], meta: ["Live coverage"], desc: "Live coverage as the story develops.", ctas: [P("Watch Live")] },
  },
  any: {
    "Upsell, not entitled":   { ...RW, badge: ["premiere", "Upgrade"], meta: [RW.rating], ctas: [P("Upgrade to Watch"), IN] },
    "Signed out, not live":   { ...RW, badge: ["outline", "Included with FOX One"], meta: [RW.rating], ctas: [P("Watch 3 Days Free"), IN] },
    "Fallback, no title art": { ...SP, title: null, text: "Running Wild with Bear Grylls", badge: ["light", "New"], meta: [SP.rating], ctas: [P("Watch Now"), MY, IN] },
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
  const forced = new URLSearchParams(location.search).get("lockup");   // e.g. ?lockup=Game/Live for a fixed review
  (window.HERO_DATA || []).forEach((item) => {
    const pool = pools[item.id]; if (!pool) return;
    const v = (forced && pool.find((p) => `${p.typeName}/${p.stateName}` === forced)) || pool[Math.floor(Math.random() * pool.length)];
    const live = v.badge && v.badge[0] === "live";
    item.lockup = v;
    item.type = live ? "live" : "show";
    item.status = v.badge ? { badge: v.badge[1], kind: v.badge[0] === "premiere" ? "premiere" : live ? "live" : "new" } : null;
    item.meta = [v.net, ...(v.meta || [])];
    item.tagline = v.tag || "";
    item.ctas = v.ctas.map((c, i) => i === 0 ? { label: c.label, icon: c.icon } : { icon: c.icon, label: c.icon });
    item.live = item.live || { startedMinAgo: 60, durationMin: 180 };
    item.social = null; item.score = null;
  });
})();
