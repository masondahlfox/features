/* Multi-hero content. Only titles with a folder in assets/titles/ are listed; the carousel loops through them.
   Art is the real asset per title (assets/titles/<id>/): key-16x9.jpg + logo.png. Still images only, no video.
   Metadata text (meta, taglines, scores, social lines) is still MOCK for prototyping — swap for feed values.
   type: 'live' | 'show' | 'special'
   (no video: every title is a still image)
         { kind:'img', src }                    (key art)
   Offsets (startedMinAgo) are relative to page load so the demo always reads "live". */
(function () {
  const A = (id, f) => `assets/titles/${id}/${f}`;
  /* No video anywhere (TV hardware): every title shows its still 16:9 key art. */
  const T = (id, o) => Object.assign({
    id, focusX: 0.6, logo: A(id, "logo.png"), art: { kind: "img", src: A(id, "key-16x9.jpg") },
    type: "show", meta: ["FOX"], ctas: [{ label: "Watch Now", icon: "play" }, { icon: "plus", label: "My Stuff" }, { icon: "info", label: "Info" }], dwell: 8000,
  }, o);
  window.HERO_DATA = [
    T("eagles-cowboys", { focusX: 0.5, accent: "#00a5b5", type: "live", typeLabel: "Live Sports", logoAlt: "Eagles vs Cowboys", status: { badge: "Live" },
      live: { startedMinAgo: 98, durationMin: 210 }, meta: ["FOX", "NFL"], tagline: "NFL Thanksgiving 2026", dwell: 12000 }),
    T("best-medicine", { focusX: 0.62, accent: "#f2a46b", typeLabel: "Comedy Series", logoAlt: "Best Medicine", tagline: "The science behind laughter" }),
    T("memory-of-a-killer", { focusX: 0.45, accent: "#c99a5b", typeLabel: "Drama Series", logoAlt: "Memory of a Killer" }),
    T("accused", { focusX: 0.6, accent: "#c58b5a", typeLabel: "Drama Series", logoAlt: "Accused" }),
    T("name-that-tune", { focusX: 0.5, accent: "#cd3dea", typeLabel: "Game Show", logoAlt: "Celebrity Name That Tune" }),
    T("fc-juarez", { focusX: 0.5, accent: "#7ed957", typeLabel: "Liga MX", logoAlt: "FC Juárez" }),
    T("running-wild", { focusX: 0.4, accent: "#79cf60", typeLabel: "Adventure", logoAlt: "Bear Grylls Is Running Wild" }),
  ];
})();
