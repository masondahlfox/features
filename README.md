# Fox One · Multi-Hero prototypes

Open `index.html` in Chrome or Safari. Everything runs locally from `file://` with no server or network.

## What's here
| File | What it is |
|---|---|
| `c1-magnify-conveyor.html` | Bell-curve "dock" conveyor on a shared baseline (from the Over-Stimulated reference). Uses the vertical asset. |
| `c5-depth-queue.html` | Rotation as a 3D queue; the camera flies forward through it. |
| `c7-game-dash.html` | Game-console dashboard: full-bleed backdrop, tile row with a glowing focus ring (← → move along it, OK plays), minimal metadata and ambient particles under the FOX One nav. |
| `c9-spine-shelf.html` | Shelf: the current title is an open panel, the rest stand beside it as angled spines; the next spine's edge fills as the timer. |
| `01–07-*.html` | Archive: card-based transition variants inside the current home template card. |

## Controls (every prototype)
`← →` slide · `Space` pause · `S` safe zones · `G` grid · `O` overlay home template · `N` nav · `R` next rail · `F` fit ↔ 1:1 · `[ ]` prev/next prototype.
Extras: C1 `M` marquee mode, `T` light theme · C2 `Enter` dive · C7 `Enter` launch, `P` particles · 06 `Enter` takeover.

Shared design system: `shared/base.css` holds the FOX One tokens and components (nav, badges, meta row, buttons, tiles, Up-next peek) measured from the home template; `shared/stage.js` renders them (`HeroKit.ui`) and runs the D-pad focus model: ← → across the hero buttons (past the end pages the hero), ↑ to the nav, ↓ to the Live Lineup row.

## Swapping content
The carousel shows only the titles that have a folder in `assets/titles/` and loops through them:
Eagles vs Cowboys, Best Medicine, Accused, FC Juárez and FOX Soul. Each folder holds the processed files the prototypes use:

| File | Use |
|---|---|
| `logo.png` | Title art (transparent PNG). FC Juárez has no supplied title art, so its logo is typeset. The FOX Soul logo was lifted out of its key art. |
| `key-16x9.jpg` | 1920×1080 key art, used for stills and thumbnails (FOX Soul's has the logo removed so it isn't shown twice). |
| `video.mp4` + `video-poster.jpg` | Looping muted background, H.264 1920 wide, 30fps, no audio. |

Raw source files (screen recordings, 4K PNGs, AVIF) stay in a git-ignored `_source/` folder next to them.
All metadata text in `shared/data.js` is still mock. Title art for C2's masks is embedded in `shared/logo-data.js` as data URIs
(Chrome blocks CSS mask images from `file://`); regenerate it from each `logo.png` after replacing a logo.

## Notes
- Stage is authored at 1920×1080 and scaled to fit the window. Press `F` for true 1:1 pixels.
- Videos are transcoded to H.264 because source HEVC clips won't play reliably in Chrome.
- The nav strip and rail strip are cropped from `22LR.template.home`.

## App (iOS) concepts
The index has an **LR / App** slider. LR = the living-room (TV) concepts above. App = iPhone hero concepts at 390×844 (portrait), built from the FOX One app template: status bar, FOX One logo top center, hub chips, rails, floating tab bar (Home, Live, Shorts, My Stuff) + search button.
| File | LR source | Idea |
|---|---|---|
| `a1-magnify-swipe.html` | C1 Magnify Conveyor | Big portrait card with the lockup inside; the next card waits smaller on the right. |
| `a2-depth-stack.html` | C5 Depth Queue | 16:9 card stack (trailer plays in the front card); lockup below. |
| `a3-game-dash.html` | C7 Game Dash | Full-bleed art, lockup, and a tile row (selected tile leftmost and larger). |
| `a4-slit-reel.html` | C13 Slit Reel | Open panel with the next titles as slits off the right edge. |
| `a5-card-stack.html` | Mason's card-stack reference | Big front card; next titles stacked straight up behind it, centered. |
| `a6-scroll-wheel.html` | Mason's scroll-wheel reference | Cards on the rim of a wheel; swipe turns it one notch. |
| `a7-flex-row.html` | Mason's flex-row reference | Wide centered card with narrow strips on both sides; cards trade widths as you swipe. |
Swipe left/right on the hero (or ← → on desktop). Shared code: `shared/app.css` + `shared/app.js` (AppKit); lockups come from `shared/lockups-data.js` via `HeroKit.ui`.
