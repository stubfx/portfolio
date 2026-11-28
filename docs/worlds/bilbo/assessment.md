# Bilbo on Readymag: assessment

Source: https://readymag.website/u2223839342/5522918/4/ (page 4, menu group "ux/ui"). Rendered in the host browser at 1440×900 and 390×844, scrolled slowly; screenshots in `rm/` (`desk-01…10`, `phone-01…03`). Computed styles read from the text widgets (`work/probe.json`, `work/desk-styles.json`).

## What it is

One tall canvas, 1440 × 8313 px, that reads like a product launch page for an app that doesn't exist: a key visual, one sentence on black, then the UX process (market, users, need/concept/idea), the wireframes, a live Figma prototype ("Provami!", try me), all the screens, and an isometric beauty shot. The order is the classic UX case study. The *feeling* comes almost entirely from colour and imagery, not from the type or the layout.

## Palette

| Hex | Where |
| --- | --- |
| `#0C0719` | Key visual, top edge: the night sky the girl sits under. Left edge of the image `#0F081B` |
| `#000000` | Key visual bottom row, and the 664 px black band that carries the one-line thesis (y 870–1534) |
| `#8141C0` → `#1A0D26` | The page background: one SVG linear gradient over the whole 8313 px canvas (`01.svg`, `paint0_linear_26_272`). Nearly horizontal but so tall that it also darkens downwards: sampled top-left of the violet `#743BAD`, top-right `#3A1D56`, bottom-left `#572C81`, bottom-right `#1D0E2A`. Light comes from the left; the night deepens as you scroll |
| `#FFFFFF` | All text; the 1.5–2 px card borders (radius ≈ 24 px); the white band behind the screen strips (y 6427–7503) |
| ≈ `rgba(255,255,255,.03)` | Card fill (`#64388F` inside vs `#60308F` outside): glass, barely |
| `#FC71FF` (`#D25FDE` edge) | The app's only bright colour: the "continue" button in the onboarding (in the key visual and every screen). Button text dark violet |
| `#E6D9F2` | The Bilbo wordmark and tagline, lilac white |
| `#855EB3` → `#331A4C` | The app's own screen gradient (violet top-left, dusk-blue bottom-right); the phone in the key visual `#7A58A6` → `#28143B` |
| `#EC98C8`, `#78B4F8` | The bubbles inside the glass crystals (need / concept / idea icons, onboarding objects) |
| `#ECCBFF`, `#F7EAFF`, `#AB84C0` | Persona boards: lilac headers, pale body, muted title |
| `#0D0A15`, `#0E0F20`, `#4B4156` | The isometric mock-up's dark navy-violet ground |
| `#80FD00` | Hamburger and back-to-top arrow: the Readymag site's own navigation, not the project. Ignore |

## Type

Three faces load (`document.fonts`): Inter 400, Inter 700, Lato 400. The rest of the site's fonts (Bebas Neue, Montserrat, VT323, JetBrains Mono, Inria Serif) are listed but unloaded on this page.

| Role | Computed | Size / line height | Case, tracking, align | Carries |
| --- | --- | --- | --- | --- |
| Section labels ("Context research", "User research", "Provami!") | Inter, renders bold (Inter 700 is the loaded face; computed weight reads 400 on the span) | 24 / 29 px | Sentence case, normal tracking, centred | The UX-deck vocabulary |
| Card titles ("Bisogni", "Concept", "Idea") | Inter bold | 24 / 29 px | Left-aligned in the cards | The three steps |
| Body ("Una nuova app…", "Il progetto ha preso avvio…") | **Lato 400** | 24 / 29 px | Centred, max ≈ 1025 px measure | Everything the project says |
| Card copy | Inter, medium-bold look | 15 / 18 px | Left | The need, concept and idea |
| Wordmark and tagline (inside the key visual, baked) | Bilbo wordmark (a geometric sans with a split, three-bar B) + **Lato Light Italic** "Where dreams become feelings." | n/a | n/a | The product's own voice |
| App UI (in every screen) | Lato (regular, bold, italic) | n/a | n/a | The product |

Pairing: Inter for labels, Lato for sentences. It works, but it is generic: 24 px everywhere, centred, no scale contrast. The only typographic moment with character is the app's own Lato Light Italic tagline, and it is baked into an image. **Lato is the product's typeface**; Inter is Readymag's default-feeling label face. All are open (Google Fonts, OFL): no commercial font to replace.

## Composition

- **Grid:** a centred 1040 px column (x 200–1240 of 1440) for text, chart, cards and wireframes; full-bleed for the key visual, the clouds, the white band and the isometric. Everything is centred and symmetric.
- **Rhythm (desktop, scroll order):** key visual (870 px, full bleed) → black band with one 24 px line (664 px of black: a pause) → gradient: "Context research" + chart in a white-rimmed glass frame, with a bank of violet clouds **hung upside down** over it (`03.png` rotated 180°, overlapping the black band's edge) → "User research" + a three-slide persona carousel → one line → three glass cards with crystals (need, concept, idea) → the wireframes as one tall chalk-white sheet on the violet → "Provami!" + the Figma prototype iframe (706 × 630) → a white band with three strips of nine screens each → the isometric mock-up bleeding off the bottom.
- **Scale contrast:** almost none in type (24 px throughout). All contrast is in the images: the huge key visual, the tall wireframe sheet, the full-bleed isometric.
- **Whitespace:** generous and even; 50–100 px between label and media, 150–250 px between blocks. Calm.
- **Images:** the key visual is a composite (AI-generated girl in headphones reading above a sea of clouds + the wordmark + three glass onboarding cards around a phone). Icons are cutouts with soft glow. The wireframes are transparent PNG line art, so the violet shows through like chalk on a dark board. The screen strips are transparent-gap PNGs; they sit on white because violet screens disappear on a violet page.
- **Phone:** Readymag shows the same desktop canvas scaled to 27% (2251 px tall at 390 wide). The 24 px text becomes about 6.5 px: unreadable. There is no phone layout.

## Motion and interaction

- The three screen strips enter **sideways on scroll, in alternating directions** (initial x: −848, +705, −429; they settle at x 100). The best idea on the page: a shelf of screens sliding past.
- The upside-down cloud bank appears as you reach it (not visible on the first frame of the violet, visible a screen later).
- The persona carousel has arrows. The Figma prototype is live and clickable (flows "start 1…4", "Profile onboarding"): splash → sign-up → Google permission → the crystal screen with **"Più ascolti, più guadagni"** → language → categories → Bilbo Essential trial → onboarding cards with **rotating** crystals → home.

## The feeling

**A quiet violet night. A dream you step into, made of soft glass and floating crystals.** Escapist, cozy, a little sleepy; never loud.

What creates it, and must survive:

1. **The night violet, darkening as you go.** One gradient, light from the top left, deeper and darker the further you read; bracketed by true black.
2. **The black pause.** A screen of black with one sentence: reality switched off before the dream.
3. **Clouds.** The key visual's sea of clouds, and the same clouds hung upside down: you go down through them into the work.
4. **Glass and crystals.** White-rimmed translucent panels, iridescent pink-and-blue bubbles in glass shapes; the one magenta button.
5. **The app's own voice:** Lato, and the light italic of "Where dreams become feelings."; plus the screens drifting past sideways.

## What was weak and can go

- **The persona boards.** Two of the three (Luca, Sara) describe the needs of someone buying a **watch** ("Desidera un orologio…", GPS, altimeter, battery): they were carried over from another brief. Only Simone talks about audiobooks. They also show real people's photos. They would undercut the page: out. The research stays as one sentence (surveys, interviews, three personas).
- **The type system:** 24 px Inter labels over 24 px Lato, all centred. It reads as a deck, not a product. Replace with real scale: the tagline's light italic as the display voice.
- **The white band.** It exists so the violet screens don't vanish into a violet page, but it breaks the night. Deep night does the same job and keeps the mood (phones glow in the dark).
- **The live Figma iframe.** It can't come (no third-party requests, and the frame is heavy and grey-chromed). It becomes a silent loop of the prototype, clicked through, plus a plain link to the real thing.
- **The market chart's ten tiny rotated labels.** The chart stays as texture of rigour, framed in glass; its reading goes in the caption.
- **The isometric's top-left corner:** a placeholder "OnlyFans" logo in the payment list. Cropped out (top 140 px).
- **The phone experience:** a scaled canvas. Rebuilt as a real phone layout.
- **The green navigation** belongs to the Readymag site, not to Bilbo.
