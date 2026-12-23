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
    /* Mason 2026-12-15: only the titles on the 3:2 (6000x4000) masters, the size going forward. Every other title was removed
       from the hero (their assets stay in assets/titles/ and in git history). Crops come from the Safezones 6000x4000 boxes. */
    T("ucla-indiana-3x2", { focusX: 0.5, accent: "#c8102e", typeLabel: "Live Sports", logoAlt: "UCLA vs Indiana", noTrailer: true }),
    T("will-cain", { focusX: 0.5, accent: "#1f3f8a", typeLabel: "News", logoAlt: "The Will Cain Show", noTrailer: true }),
    T("hannity", { focusX: 0.5, accent: "#2a4fb0", typeLabel: "News", logoAlt: "Hannity", noTrailer: true }),
    /* Mason 2026-12-15: Baywatch on its new 7010x4324 master (own Safezones size group). Own id/folder so no old Baywatch art
       (cached key-lr.jpg, old trailer) can show; no trailer (static art), like the other 3:2 titles. */
    T("baywatch-3x2", { focusX: 0.5, accent: "#e8392b", typeLabel: "Drama Series", logoAlt: "Baywatch" }),
    /* Mason 2026-12-23: Daytona 500 on his 6000x4000 master. logo.png / logo-mobile.png are a typeset Inter title until the real logo arrives. */
    T("daytona-500", { focusX: 0.5, accent: "#f05a1a", typeLabel: "Live Sports", logoAlt: "Daytona 500", noTrailer: true }),
  ];
})();
/* ?start=<id> (Safezones previews, Mason 2026-12-11): open on that title by rotating the list; order is otherwise unchanged. */
(() => {
  const s = new URLSearchParams(location.search).get("start"), D = window.HERO_DATA || [], i = D.findIndex((d) => d.id === s);
  if (i > 0) window.HERO_DATA = [...D.slice(i), ...D.slice(0, i)];
  /* ?static=1 (Safezones previews, Mason 2026-12-15): static key art only, no trailer on any title */
  if (new URLSearchParams(location.search).get("static") === "1") (window.HERO_DATA || []).forEach((d) => { d.noTrailer = true; });
})();

/* ART_EXT (Mason 2026-12-15): master art (downscaled to ext.jpg) + safe-zone crops in its px, so the card shows exactly the crop and the art carries on past the card edge. */
window.ART_EXT = {"ucla-indiana-3x2": {"src": "assets/titles/ucla-indiana-3x2/ext.jpg", "W": 3200, "H": 2133, "red": {"x": 51.2, "y": 45.87, "w": 2403.73, "h": 1324.01}, "green": {"x": 724.0, "y": 0.0, "w": 1752.0, "h": 2133.33}}, "will-cain": {"src": "assets/titles/will-cain/ext.jpg", "W": 3200, "H": 2133, "red": {"x": 51.2, "y": 45.87, "w": 2403.73, "h": 1324.01}, "green": {"x": 724.0, "y": 0.0, "w": 1752.0, "h": 2133.33}}, "hannity": {"src": "assets/titles/hannity/ext.jpg", "W": 3200, "H": 2133, "red": {"x": 51.2, "y": 45.87, "w": 2403.73, "h": 1324.01}, "green": {"x": 724.0, "y": 0.0, "w": 1752.0, "h": 2133.33}}, "baywatch-3x2": {"src": "assets/titles/baywatch-3x2/ext.jpg", "W": 3200, "H": 2133, "red": {"x": 51.2, "y": 45.87, "w": 2403.73, "h": 1324.01}, "green": {"x": 724.0, "y": 0.0, "w": 1752.0, "h": 2133.33}}, "daytona-500": {"src": "assets/titles/daytona-500/ext.jpg", "W": 3200, "H": 2133, "red": {"x": 51.2, "y": 45.87, "w": 2403.73, "h": 1324.01}, "green": {"x": 724.0, "y": 0.0, "w": 1752.0, "h": 2133.33}}};
