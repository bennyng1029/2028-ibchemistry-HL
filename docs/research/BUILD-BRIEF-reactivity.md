# Build brief: Reactivity topic pages

This is the shared brief for everyone building a Reactivity page. It adds to `docs/AUTHORING.md`. It does
not replace it.

## What you own

For each page id in your assignment, exactly three files:

- `topics/<id>.html`
- `data/questions-<id>.js` (`S1.questions.register('<id>', [...])`, ids `<id>-q001` …)
- `assets/js/widgets-<id>.js` (widget names `<id>.something`)

Do **not** edit anything else: `core.js`, `site.css`, `quiz.js`, `chem.js`, `mol.js`, `chart.js`,
`index.html`, `practice.html`, the README, `i18n/` and other pages are the manager's. The registry entries
for the Reactivity topics already exist in `S1.topics` in `assets/js/core.js` (`ready: false`; the
manager sets `ready: true`). Your page works anyway. If you need something in the shell, say so in your
final report and do not work around it by editing the shell.

## Page ids, titles and guiding questions

| id | Eyebrow | h1 | Level | Tile sym |
|---|---|---|---|---|
| `r1-1` | Reactivity 1.1 | Measuring enthalpy changes | SL core | Eh |
| `r1-2` | Reactivity 1.2 | Energy cycles in reactions | SL core with inline AHL blocks | Hs |
| `r1-3` | Reactivity 1.3 | Energy from fuels | SL core | Fu |
| `r1-4` | Reactivity 1.4 | Entropy and spontaneity | AHL-only page | Gi |
| `r2-1` | Reactivity 2.1 | How much? The amount of chemical change | SL core | Am |
| `r2-2` | Reactivity 2.2 | How fast? The rate of chemical change | SL core | Rt |
| `r2-2h` | Reactivity 2.2 | How fast? Additional HL | AHL-only page | Rt |
| `r2-3` | Reactivity 2.3 | How far? The extent of chemical change | SL core with inline AHL blocks | Eq |
| `r3-1` | Reactivity 3.1 | Proton transfer reactions | SL core | Ab |
| `r3-1h` | Reactivity 3.1 | Proton transfer reactions: Additional HL | AHL-only page | Ab |
| `r3-2` | Reactivity 3.2 | Electron transfer reactions | SL core | Rx |
| `r3-2h` | Reactivity 3.2 | Electron transfer reactions: Additional HL | AHL-only page | Rx |
| `r3-3` | Reactivity 3.3 | Electron sharing reactions | SL core (check the research file for any AHL) | Rd |
| `r3-4` | Reactivity 3.4 | Electron-pair sharing reactions | SL core | Ep |
| `r3-4h` | Reactivity 3.4 | Electron-pair sharing reactions: Additional HL | AHL-only page | Ep |

The guiding question is the one in the research file for that subtopic. The section codes read
`Reactivity 2.2.4` and so on. Question `syllabus` fields read `'Reactivity 2.2.4'`, and quiz embeds filter
with `data-syllabus="Reactivity 2.2.4"`.

Split pages follow the `s2-2` / `s2-2h` pattern. The SL page holds all the SL+HL understandings and ends
with an `id="next-hl"` section that links to the HL page. The HL page holds only the AHL understandings,
is a whole AHL page (its sections are not each marked `data-level="ahl"`), opens with a short "before you
start" section that links back to the SL page, and its checklist items are all `data-level="ahl"` and
its questions all `level: 'ahl'`. A page with inline AHL (`r1-2`, `r2-3`) marks each AHL section
`data-level="ahl"` and must still read sensibly in "SL core only" mode.

## Sources of truth (read before writing)

1. `docs/AUTHORING.md`, all of it.
2. Your strand's research files: `docs/research/syllabus-reactivity<N>.md` (scope, what is NOT
   required, definitions, data booklet items) and `docs/research/exam-style-reactivity<N>.md`
   (archetypes, misconceptions, markscheme conventions, the question blueprint).
3. Reference pages for style and depth: `topics/s1-4.html` with `data/questions-s1-4.js` and
   `assets/js/widgets-s1-4.js` (calculation-heavy), `topics/s2-2.html` and `topics/s2-2h.html` (the SL /
   HL split), `topics/s3-2.html` and `topics/s3-2h.html` (organic and mechanism-like content, `mol.js`
   figures). Match their structure, voice, density and component use.

## What each page must contain

- The hero: tile, eyebrow, h1, guiding question.
- `goals` checklist: one item per learning outcome in the research file, short student-facing wording,
  with stable `data-id`s.
- One `topic-section` per understanding (or a closely related pair), with a `section-code`. Each one
  leads with the idea, then an example. Where there is any calculation it has a worked example
  (`data-s1-worked`) and a "Try it" (`data-s1-numeric`), and it ends with a pinned quick-check quiz
  (`data-syllabus=…`).
- Callouts used as AUTHORING section 3.2 says: key ideas, common mistakes from the exam-style file, exam
  tips with markscheme wording, a `callout--scope` wherever students over-learn (take these from the
  research file's "not required" lists), and `callout--booklet` for data booklet items.
- At least 2 genuinely useful interactive widgets per page (3 or more on big pages), e.g. an energy
  profile, a calorimetry simulation, a Born–Haber cycle builder, a Maxwell–Boltzmann curve with a
  temperature slider and an Ea marker, a concentration-time plot, an equilibrium shift explorer, a pH
  scale or titration curve, a cell or electrolysis diagram, a mechanism stepper with curly arrows. They
  must follow the widget rules: labels, readouts carrying the numbers, `t()` for every string, tokens for
  colour, at least 328 px wide, no autoplay that cannot be paused.
- A "Linking it up" section (linking questions from the guide, answered briefly in your own words), an
  "Exam-style practice" section with three quizzes (foundation, exam, challenge), then `next-hl` (SL page
  of a split) and the pager.
- Script tags: `chem.js`, `core.js`, `quiz.js`, then `mol.js` and/or `chart.js` if used, then your
  question bank, then your widget file.

## Question bank

Follow AUTHORING section 4 and the blueprint in the exam-style file. Minimum per page: 12 foundation,
12 exam and 6 challenge questions, covering all five types (`mcq`, `numeric`, `multi`, `order`,
`short`). Aim for 35 to 50 on a big page. Every MCQ distractor is a real misconception with its own
`misconception` text. Every numeric answer is checked independently (run the arithmetic in node) with data
booklet values: `S1.chem.constants` holds R = 8.31, NA = 6.02e23, cw = 4.18, Kw = 1.00e-14, F = 96500 and
the rest; Ar values come from `S1.chem.elements`. All questions are original: never copy or closely
paraphrase past IB papers or textbook questions.

## Chemistry and convention rules

- IB conventions: `kJ mol-1`, `J g-1 K-1`, `mol dm-3`, `dm3`, `kPa`, `K`. Standard conditions are
  100 kPa and 298 K, as the guide states (check the research file). ΔH always has a sign and a unit.
- Values that are in the data booklet (bond enthalpies, ΔHf, ΔHc, S°, Ka/pKa, E°, indicator ranges)
  must match the booklet as the research file records them. If the research file has no value for a
  datum you need, choose clearly labelled "given" data in the question rather than inventing a "booklet"
  value.
- Curly arrows and mechanisms: draw them in inline SVG or canvas in the widget (mol.js does not draw
  curly arrows). Arrows start at a lone pair or a bond and end at an atom or bond.
- Keep to the guide. Anything beyond it goes in a scope callout and is not taught.

## Checks before you report back

Use the Playwright script approach in AUTHORING ("Before you hand in a page"). Chromium and Playwright are
installed: `require('playwright')` works and `chromium.launch()` needs no options.

1. Load the page from `file://` at 1280 px and at 360 px. No console errors, no `[S1.questions]`
   warnings, `document.documentElement.scrollWidth` no wider than the viewport.
2. Every widget renders (take screenshots and look at them, light and dark).
3. Switch to SL core only (`localStorage['s1.level'] = 'sl'`) and confirm the page still makes sense.
4. Check that every question in your bank is valid: `S1.questions.byTopic('<id>').length` equals the
   number you wrote.
5. `node --check` each JS file.

Do not commit. In your final report, give the file list and line counts, the number of questions by tier
and type, the widgets, anything in the research file you were unsure about, and any request to the shell.
