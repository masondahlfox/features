/* Multi-hero content. Only titles with a folder in assets/titles/ are listed; the carousel loops through them.
   Art is Mason's content folder, one folder per title (assets/titles/<id>/): key-16x9.jpg, logo.png, bg-blur.jpg, video.mp4 (its own trailer). Still key art; after 4s the trailer (shared/stage.js) plays over it.
   Metadata text (meta, taglines, scores, social lines) is still MOCK for prototyping — swap for feed values.
   type: 'live' | 'show' | 'special'
   (no video: every title is a still image)
         { kind:'img', src }                    (key art)
   Offsets (startedMinAgo) are relative to page load so the demo always reads "live". */
(function () {
  const A = (id, f) => `assets/titles/${id}/${f}`;
  /* Every title shows its still 16:9 key art; the shared trailer player takes over after 4s. */
  const T = (id, o) => Object.assign({
    id, focusX: 0.6, logo: A(id, "logo.png"), art: { kind: "img", src: A(id, "key-16x9.jpg") },
    type: "show", meta: ["FOX"], ctas: [{ label: "Watch Now", icon: "play" }, { icon: "plus", label: "My Stuff" }, { icon: "info", label: "Info" }], dwell: 8000,
  }, o);
  window.HERO_DATA = [
    /* Mason 2026-12-10: new titles, listed FIRST (Mason 2026-12-10 order: Memory of a Killer, UCLA vs Indiana, Jesse Watters, Fox News @ Night, then the older titles). One backdrop art (key-16x9.jpg) for every platform and breakpoint, no key-lr / portrait variants.
       No trailer yet (noTrailer): the hero stays on the static key art and the lockup never collapses. */
    T("memory-of-a-killer", { focusX: 0.48, accent: "#9a7b5c", typeLabel: "Drama Series", logoAlt: "Memory of a Killer", noTrailer: true }),
    T("big-ten-championship", { focusX: 0.5, accent: "#c8102e", typeLabel: "Live Sports", logoAlt: "UCLA vs Indiana", noTrailer: true }),
    T("jesse-watters", { focusX: 0.46, accent: "#1f4fa8", typeLabel: "News", logoAlt: "Jesse Watters Primetime", noTrailer: true }),
    T("fox-news-at-night", { focusX: 0.52, accent: "#2a5fd0", typeLabel: "News", logoAlt: "Fox News @ Night", noTrailer: true }),
    T("jets-bears", { focusX: 0.55, accent: "#1f9e5a", type: "live", typeLabel: "Live Sports", logoAlt: "Jets vs Bears", status: { badge: "Live" },
      live: { startedMinAgo: 98, durationMin: 210 }, meta: ["FOX", "NFL"], tagline: "NFL on FOX", dwell: 12000 }),
    T("best-medicine", { focusX: 0.62, accent: "#f2a46b", typeLabel: "Comedy Series", logoAlt: "Best Medicine" }),
    T("doc", { focusX: 0.55, accent: "#d9b27c", typeLabel: "Drama Series", logoAlt: "Doc" }),
    T("accused", { focusX: 0.55, accent: "#c58b5a", typeLabel: "Drama Series", logoAlt: "Accused" }),
    T("baywatch", { focusX: 0.6, accent: "#e8392b", typeLabel: "Drama Series", logoAlt: "Baywatch" }),
    T("murder-small-town", { focusX: 0.55, accent: "#6f9fb8", typeLabel: "Drama Series", logoAlt: "Murder in a Small Town" }),
  ];
  /* Asset Testing (Mason 2026-12-10): ?set=asset-test keeps only the four new titles, in this order (/multihero/<platform>/asset-test/). */
  if (new URLSearchParams(location.search).get("set") === "asset-test") {
    const ids = ["memory-of-a-killer", "big-ten-championship", "jesse-watters", "fox-news-at-night"];
    window.HERO_DATA = ids.map((id) => window.HERO_DATA.find((d) => d.id === id)).filter(Boolean);
    /* Asset overrides (Mason 2026-12-10): every asset Mason sends for testing goes in assets/asset-test/<id>/ and is used ONLY here. */
    window.ASSET_TEST = {
      appPortrait: {   // iOS App card art (portrait, top-aligned)
        "big-ten-championship": "assets/asset-test/big-ten-championship/app-portrait.jpg",
        "jesse-watters": "assets/asset-test/jesse-watters/app-portrait.jpg",
      },
      keyLR: {   // right-weighted 16:9 art for LR and the left-aligned Web breakpoints (>=960)
        "big-ten-championship": "assets/asset-test/big-ten-championship/key-lr.jpg",
        "jesse-watters": "assets/asset-test/jesse-watters/key-lr.jpg",
      },
    };
  }
})();
