# DAIR³ deck kit

A small kit for slides that run in a browser. A deck is one HTML file that works offline: fonts, images and scripts are inside it. The kit has no third-party code; the fonts are IBM Plex under the SIL Open Font License (see `fonts/`).

The first deck made with it is `resources/DAIR3/nih-odss-2026-12`. The modules are written to be reused in DAIR³ lessons.

## Build a deck

```
node resources/deck/build.mjs <deck folder>
```

The deck folder holds `deck.js` (the running order and all the text) and, if needed, `assets/` (images, addressed by file name without extension). The build writes `index.html` in that folder. It needs Node 18 or later and nothing else.

## Present

| Key | Action |
| --- | --- |
| Right arrow, space, click, tap | next step |
| Left arrow, right click | back |
| Swipe left, swipe right | next step, back (touch screens) |
| O | all slides |
| N | speaker notes and clock |
| F | full screen |
| B | black screen |
| T | restart the clock |
| C, or the eye at the top right | palette for color vision |
| The arrow at the left of the eye | the slides as a PDF (when the deck names one) |
| Home, End | first slide, last slide |
| ? | list of keys |

- The address carries the position: `index.html#slo.3` opens the slide `slo` at its fourth step.
- `index.html?print` lays out every slide at its last step, one to a page, and also at every earlier step after which something leaves the slide (a picture replaced by the next one, a draft by its rewrite), so that a copy on paper holds all the content. A slide may name its own steps for print: `print: [0, 3]`.
- A deck may name a PDF of itself, `DAIR3.deck({ title, pdf: "name.pdf" })`, a file next to `index.html`. An arrow at the left of the eye downloads it. `tools/pdf.mjs` prints `?print` into that file (see "Check a deck"); the build says when the file is missing or older than the deck.
- The eye and the arrow are placed from the top right corner of the window. On a screen of the shape of the frame, that is the corner of the frame; on a phone they sit in the band that the frame leaves free, clear of the slide.
- The marks at the bottom center are one per slide; hover for the title, click to go there.
- `index.html?calm` plays the deck with no motion: each step is shown complete, at once.
- `index.html?cv=protan` (or `deutan`, `tritan`) opens the deck in the palette for that color vision. It combines with the others: `?print&cv=deutan` prints in that palette.
- The footer of each slide shows the first seven characters of the SHA-256 hash of the slide's own text. A change of one word changes the hash.

### The same on every browser

A deck is meant to look and move the same in Chrome, Edge, Safari and Firefox, on a laptop and on a phone. Four choices of the engine serve that:

- **Motion does not follow the device.** The engine does not read the "Reduce Motion" setting of the operating system. A deck that followed it showed no step animation on any iPhone with that setting on. A viewer who wants a still deck opens `?calm`.
- **Line breaks are set by the engine.** Text marked `text-wrap: balance` in a module's CSS is also balanced by the engine itself (it searches the narrowest width that keeps the number of lines), so a title breaks at the same word with or without browser support.
- **Motion runs on the clock.** A drawing loop receives the time since the last frame, `loop((t, ctx, dt) => ...)`, and eases with it, so a 60 Hz and a 120 Hz screen show the same motion.
- **A canvas holds pixels only while its slide is on screen.** Phones limit the memory of all canvases together. `K.canvas`, `K.bgCanvas` and `K.boxCanvas` are sized when their slide is shown and released after it leaves.

Two rules for new modules follow from Safari. Do not rely on `backface-visibility` for a card that turns over when the faces are clipped (see the two-half turn in `honeycomb`). Give a delay (`--d`) to the arrival of an element only, in its `.on` rule: an element that leaves should be gone in about 0.3 s, before what replaces it is read.

### Color vision

The standard palette is not safe for every viewer. Simulated without red or green cones, teal-2, rose and the greys come within a few units of one another, and teal and coral (the colors of "sound" and "fault") nearly meet for protanopia. Without blue cones, teal-2 meets sky and maize meets rose. Most slides also say with a label, an icon or a position what the color says, but some do so less than others.

The deck therefore carries three more palettes, for protanopia, deuteranopia and tritanopia. Each keeps navy, maize and the neutrals and moves the other accents (teal, teal-2, coral, sky, rose). The eye at the top right of every slide opens the list; the key C steps through it; the module `settings` shows it on a slide. The eye turns maize while a palette other than the standard one is in use. The choice is kept in the address of the page (`?cv=`) and nowhere else.

| | Standard | Protanopia | Deuteranopia | Tritanopia |
| --- | --- | --- | --- | --- |
| teal | `#00756f` | `#016fab` | `#006db2` | `#00756f` |
| teal-2 | `#17b3a1` | `#38b18c` | `#6ee6f3` | `#2ad9cf` |
| coral | `#e2553d` | `#e34e12` | `#ca4506` | `#d9442b` |
| sky | `#5bb5ea` | `#66cbfc` | `#26b0ec` | `#7a97dc` |
| rose | `#f08bb0` | `#fc76e4` | `#fd7678` | `#ec62dc` |

How they were made: a search in OKLCH around each standard color, scored by the weakest pair among the colors that a slide asks the eye to tell apart (the categories on navy, the categories on paper, the ramp of the rubric bands), as seen with the vision in question (simulation of Machado, Oliveira and Fernandes, 2009, at full severity) and as seen with standard vision, with the contrast against paper and navy held at the level of the standard palette. Distances below are 100 times the distance in OKLab, the smaller of the two views.

| Weakest pair | Standard palette, as seen with protanopia / deuteranopia / tritanopia | The palette for that vision |
| --- | --- | --- |
| Categories (coral, grey, maize, teal-2, sky, rose) | 4.8 / 7.5 / 4.4 | 14.5 / 15.9 / 13.6 |
| Tints behind marked words (module `slo`) | 3.4 / 0.9 / 1.9 | 8.0 / 8.4 / 8.3 |
| Teal against slate (the emphasis in `towers`) | 5.9 / 3.5 / 6.7 | 9.8 / 10.6 / 6.7 |

The tints remain the weakest element in every palette; the four lamps below them repeat the same information in words. Teal against slate is 8.0 with standard vision, and the tower it marks is also labeled.

What this does not show: the palettes were checked by simulation only, and no viewer with a color vision deficiency has looked at them.

For a new module: name a token (`var(--teal-2)`) and never write the value of an accent. In an SVG, put the token in a `style`, where `var()` is read. A canvas asks at drawing time: `K.color("teal-2")` is a CSS color and `K.rgb("teal-2")` its `[r, g, b]`. The engine marks every canvas `dirty` when the palette changes.

## Write a deck

```js
"use strict";
(() => {
  const D = DAIR3;
  D.deck({ title: "Unit 5: Reproducible workflows" });
  D.use("title", { kicker: "Unit 5", by: "Instructor name", photo: "classroom" });
  D.use("slo", { id: "outcomes", section: "Outcomes", kicker: "...", title: "...", /* see the catalog */ });
  D.slide({ id: "own", section: "Practice", title: "A slide written by hand",
    html: (K) => `${K.head({ kicker: "Practice", title: "A slide written by *hand*" }, K)}
      <div class="area"><p data-at="1" data-fx="rise">Shown at the second step.</p></div>` });
})();
```

Text accepts two marks: `*accent*` and `^superscript^`. Everything else is escaped.

### Steps

An element with `data-at="k"` is shown from step `k` on. `data-until="k"` hides it from step `k` on. `data-dim="k"` dims it. `data-fx` selects the motion (`rise`, `drop`, `left`, `right`, `pop`, `grow-x`, `grow-y`, `wipe`, `blur`, `fade`) and the style `--d` delays it. The picture at a step depends on the step alone, so stepping back is exact. A slide has one step more than the largest number used, unless it sets `steps`.

For what CSS cannot do, a slide may define `setup(ctx)`, `onStep(k, ctx)` and `onLeave(ctx)`. `onStep` is called with `k = -1` when the slide is entered, as a reset. `ctx.instant` is true when nothing should animate (stepping back, `?print`, `?headless`, `?calm`).

### Layout

The frame is 1920 by 1080 and is scaled to the window. `K.head(options, K, maxWidth)` writes the kicker, the title and an optional `lead`. The engine measures that heading and sets `--hy` on the slide, the vertical position of its bottom edge. Content inside `<div class="area">` starts below the heading for a title of one, two or three lines. Scripts read the same number as `ctx.hy`.

### Notes

`notes` is a string, or a list with one string per step. In the first deck each note marks its statements `BASE`, `NEW` or `CHECK`.

## Modules

| Module | File | What it shows | Steps |
| --- | --- | --- | --- |
| `title` | title.js | The opening: the initials of the long name light up and form the mark; optional `qr` at the bottom left; optional `slides`, a card under the eye at the top right with a QR code to the deck itself and a legend | 1 |
| `section` | title.js | A divider on the hexagon ground | 1 |
| `plan` | text.js | One sentence, then the parts of the talk as stations | 2 |
| `statements` | text.js | Statements that arrive one at a time; optional drawing of guidelines, gap and practice | one per line |
| `split` | text.js | Numbered statements beside a photograph; a line with `close: true` is drawn as the closing band | one per line |
| `quotes` | text.js | One quotation with its author, then a second; long quotations are set smaller. `once: true`: both in one step | 2, or 1 |
| `pairs` | text.js | Rows that set two things side by side (what is asked, what is checked), one step for each side, then a closing band | 3 |
| `discuss` | text.js | A statement with a short list, then numbered questions for the room on a navy panel | 2 |
| `roadmap` | text.js | What comes next in columns, a question, contact lines | columns + 1 |
| `people` | people.js | Portraits in hexagons, with counts of people and institutions | 1 |
| `stories` | people.js | People in rows, each with what they did | one per row |
| `stages` | curriculum.js | Stages on one track | one per stage |
| `honeycomb` | curriculum.js | Units as hexagons that turn over to show what trainees do; for six cells or fewer, an optional column on the right (a list, a note, a closing band) | 2 |
| `timeline` | curriculum.js | Years down a line | one per year |
| `hive` | curriculum.js | Units and years on one slide: a cluster of hexagons beside the title (rows of 3, 2, 3), the years in a column; the cells turn over; a unit may carry a mark such as "Shown today" | 2 |
| `alignment` | alignment.js | Outcomes, tasks and criteria join into a triangle, then stop agreeing | 3 |
| `slo` | alignment.js | A weak outcome is examined against four parts, then rewritten | 2 per example + 1 |
| `rewrites` | alignment.js | The same examples at once: every weak outcome on the left, then every rewrite on the right, with the four parts as a key that arrives with the rewrites; optional `title2`, a second line of the title at that step | 2 |
| `admissible` | alignment.js | Personalized paths wander; with a specification they stay in the course | 2 |
| `towers` | data.js | One dot per person in towers, then a callout | 2 |
| `regroup` | data.js | The same dots sorted in several ways | one per view |
| `tally` | data.js | A total and its parts as squares | parts + 1 |
| `followup` | data.js | Response dots, ring gauges, a callout (a number, a pair `[a, b]` or a string such as `"87.5%"`) | 3 |
| `case` | data.js | One person and one measure, before and after | 3 |
| `mosaic` | data.js | Numbers in hexagons | 1 |
| `snapshot` | data.js | A program on one slide: towers of dots by year, bars of shares on one scale, one share as the main number, and projects by kind or a sentence (`note`). Every mark starts at the same moment | 1 |
| `outcomes` | data.js | What came after, on one slide: a total with its parts as rows of squares; a survey with response dots, ring gauges and one share as the main number. Every mark starts at the same moment | 1 |
| `change` | data.js | What was reported and what is still open: one share as the main number and ring gauges; beside them what is documented and what data are still needed. Every mark starts at the same moment | 1 |
| `board` | answers.js | A question, then every answer on a board of tiles; the most frequent answer lights up | 3 |
| `spread` | answers.js | The same answers as dots on a logarithmic axis, why they differ, what follows | points + 2 |
| `answers` | answers.js | `board` and `spread` on one slide: the question and the board; every tile travels to its place on the axis and becomes a dot; a closing band. Without `lines`, the plot and the band arrive together. With `shots`, a walk through screenshots (one click each) stands in place of the board, and the question, the plot and the band arrive at the click after the last one | 3, or 2; with `shots`, one per screenshot and 1 |
| `theorem` | llm.js | An inequality read term by term (drawn by `K.math`, no mathematics font); then a question, an instruction with its DO THIS and NOT THIS rows, and the kinds of failure with one example each | 2 |
| `loop` | llm.js | Several models answer one request, the outputs are assembled, and disagreement goes around again, with work moving through the loop; then a statement and an instruction | 2 |
| `cloud` | polls.js | The words of a poll as tiles in three sizes; the rarest arrive first | 1 |
| `questions` | polls.js | Numbered questions in columns, each with its points. `once: true`: all in one step | one per question, or 1 |
| `polls` | polls.js | One poll as bars, one as shares with a mark per respondent, then a closing band | 3 |
| `highlight` | project.js | One project: who and the question, what helped, a funnel with one square per record, a closing band. `once: true`: all in one step | 3 + funnel stages, or 1 |
| `samples` | project.js | Projects in columns, one of each kind, with portraits. `num`: a count for the column, drawn large; `close`: a band under the columns; `once: true`: all in one step | one per column, or 1 |
| `tour` | showcase.js | A list of capabilities with a drawing for the one in focus | one per item |
| `feature` | showcase.js | A lead, cards, and optionally sources on an axis of years, or a strip of numbered steps under the cards; with `together: true` the cards arrive with the lead; with `each: true` every card and every step of the strip takes its own click | 2 or 3; one fewer with `together`; with `each`, one, plus one per card and per step |
| `screens` | showcase.js | A walk through screenshots: the list of screens with a caption for the one in focus, and the screenshot at nearly the full height of the slide. An item may be a drawing of the kit (`art`) in place of a screenshot; `col` sets the width of the left column, and `kickerWide` lets the line above the title run the full width | one per item |
| `demo` | showcase.js | The slide that stands while a live demonstration runs; optional `points`, in which `*word*` sets a term in maize | 1 |
| `matrix` | matrix.js | Rows of a table: an optional label on a navy block, then one or more cells; with `link: true` two cells and an arrow between them (what exists, what is needed). A row can arrive at a later step (`at`) and be set apart in maize (`mark`); a cell can hold a tag, a text, named items and a list of words; `close` is a band under the table | 1 + the last `at` |
| `tiles` | matrix.js | Numbered tiles in a grid, for invitations or questions, on paper or navy; optional link in a tile, a navy line of words under the grid (`foot`), contact lines | 1 |
| `settings` | settings.js | The choices a viewer can make: the palette for color vision, and motion or stillness. Put it last | 1 |

Any module that draws its heading with `K.head` also accepts `qr: "https://..."`, `qr: { url, label }` or a list of them (side by side, each with its label): a QR code is drawn in the top right corner by `00-qr.js` (its own encoder, no outside service) and the title is kept clear of it.

The options of each module are listed in the comment at the top of its file. `.band` (in `engine/theme.css`) is the navy band with a maize edge that closes a slide with one sentence. `K.boxCanvas(parent, w, h)` gives a canvas inside the layout for a drawing with many marks (the 2,042 squares of `highlight`). `K.hexfield(ctx, options)` in `00-hexfield.js` draws the animated hexagon ground used by the navy slides. The drawings of the `tour` module are functions in `DAIR3.kit.art`; an item may also give its own HTML.

Limits to know: in `matrix` the rows share the height of the frame (`grow` gives a row a larger share, `size` sets the type of the cells), so check a table of more than four rows. `honeycomb`, `timeline`, `towers`, `mosaic`, `snapshot`, `outcomes`, `theorem` and `answers` fill the height of the frame and expect a title of one line. `loop` expects a title of at most two lines. `K.math(text)` in `llm.js` sets a short formula: a single letter is a variable, a longer word is upright, `_x` or `_{..}` is a subscript, and `||`, `θ`, `∞` and `=>` are drawn, so that they look the same in every browser. `hive` expects a title of at most two lines, 740 px wide, and draws its cluster for up to eight units.

## Look

| Token | Value | Use |
| --- | --- | --- |
| navy | `#0a2540` | dark ground, ink of numbers |
| teal | `#00756f`, `#17b3a1` | accent on paper, accent on navy |
| maize | `#ffc627` | the one bright accent |
| paper | `#faf8f3` | light ground |
| coral | `#e2553d` | faults only |
| sky, rose | `#5bb5ea`, `#f08bb0` | third and fourth category, where four are needed |

These are the values of the standard palette. See "Color vision" above for the three others.

Type is IBM Plex Sans, with Plex Mono for labels and Plex Serif italic for quotations. The hexagon comes from the DAIR³ logo and is the only ornament: ground, portraits, unit cells, rail marks and the wipe between sections.

Rules followed in the first deck: a title is a sentence where the slide makes a claim; one mark is one person or one project wherever a count is drawn; a drawing that shows no data says so.

## Check a deck

```
node resources/deck/tools/shoot.mjs <deck>/index.html <out dir>            # one image per step
node resources/deck/tools/shoot.mjs <deck>/index.html <out dir> --walk     # walks every step with the keyboard, forward and back
node resources/deck/tools/pdf.mjs <deck>/index.html [<out.pdf>]            # the PDF of the deck, from ?print
python -I resources/deck/tools/sheet.py <out dir> <sheets dir> 2 3         # contact sheets
```

These run in Chrome. For Safari, render the same states with Playwright's WebKit build (`playwright-core`, also kept outside the repository), once with `reducedMotion: "reduce"` and an iPhone device profile, and compare the two sets of images. The page's content security policy refuses scripts passed as strings, so a test must poll with `page.evaluate(() => ...)` and cannot use `page.waitForFunction("...")`. The first deck differs between Chrome and WebKit 18.4 by less than 1% of the pixels in every state.

`pdf.mjs` writes the file the deck names, next to the page, unless another is given; it waits six seconds for the delayed entrances before printing, and lists the pages it printed. `shoot.mjs` and `pdf.mjs` need `puppeteer-core` in a folder outside the repository (`DECK_TOOLS`, by default `~/.local/share/maestra-deck-tools`) and Chrome or Edge. It refuses every request that is not a local file and reports it, so a clean run also shows that the page works offline. `sheet.py` needs Pillow.
