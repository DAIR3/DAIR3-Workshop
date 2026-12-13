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
| Right arrow, space, click | next step |
| Left arrow, right click | back |
| O | all slides |
| N | speaker notes and clock |
| F | full screen |
| B | black screen |
| T | restart the clock |
| Home, End | first slide, last slide |
| ? | list of keys |

- The address carries the position: `index.html#slo.3` opens the slide `slo` at its fourth step.
- `index.html?print` lays out every slide at its last step, one to a page. Print to PDF from the browser for a paper copy.
- The marks at the bottom center are one per slide; hover for the title, click to go there.
- The footer of each slide shows the first seven characters of the SHA-256 hash of the slide's own text. A change of one word changes the hash.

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

For what CSS cannot do, a slide may define `setup(ctx)`, `onStep(k, ctx)` and `onLeave(ctx)`. `onStep` is called with `k = -1` when the slide is entered, as a reset. `ctx.instant` is true when nothing should animate (stepping back, `?print`, `?headless`).

### Layout

The frame is 1920 by 1080 and is scaled to the window. `K.head(options, K, maxWidth)` writes the kicker, the title and an optional `lead`. The engine measures that heading and sets `--hy` on the slide, the vertical position of its bottom edge. Content inside `<div class="area">` starts below the heading for a title of one, two or three lines. Scripts read the same number as `ctx.hy`.

### Notes

`notes` is a string, or a list with one string per step. In the first deck each note marks its statements `BASE`, `NEW` or `CHECK`.

## Modules

| Module | File | What it shows | Steps |
| --- | --- | --- | --- |
| `title` | title.js | The opening: the initials of the long name light up and form the mark | 1 |
| `section` | title.js | A divider on the hexagon ground | 1 |
| `plan` | text.js | One sentence, then the parts of the talk as stations | 2 |
| `statements` | text.js | Statements that arrive one at a time; optional drawing of guidelines, gap and practice | one per line |
| `split` | text.js | Numbered statements beside a photograph | one per line |
| `quotes` | text.js | One quotation with its author, then a second | 2 |
| `roadmap` | text.js | What comes next in columns, a question, contact lines | columns + 1 |
| `people` | people.js | Portraits in hexagons, with counts of people and institutions | 1 |
| `stories` | people.js | People in rows, each with what they did | one per row |
| `stages` | curriculum.js | Stages on one track | one per stage |
| `honeycomb` | curriculum.js | Units as hexagons that turn over to show what trainees do | 2 |
| `timeline` | curriculum.js | Years down a line | one per year |
| `alignment` | alignment.js | Outcomes, tasks and criteria join into a triangle, then stop agreeing | 3 |
| `slo` | alignment.js | A weak outcome is examined against four parts, then rewritten | 2 per example + 1 |
| `admissible` | alignment.js | Personalized paths wander; with a specification they stay in the course | 2 |
| `towers` | data.js | One dot per person in towers, then a callout | 2 |
| `regroup` | data.js | The same dots sorted in several ways | one per view |
| `tally` | data.js | A total and its parts as squares | parts + 1 |
| `followup` | data.js | Response dots, ring gauges, a callout | 3 |
| `case` | data.js | One person and one measure, before and after | 3 |
| `mosaic` | data.js | Numbers in hexagons | 1 |
| `board` | answers.js | A question, then every answer on a board of tiles; the most frequent answer lights up | 3 |
| `spread` | answers.js | The same answers as dots on a logarithmic axis, why they differ, what follows | points + 2 |
| `tour` | showcase.js | A list of capabilities with a drawing for the one in focus | one per item |
| `feature` | showcase.js | A lead, cards, and optionally sources on an axis of years | 2 or 3 |
| `demo` | showcase.js | The slide that stands while a live demonstration runs | 1 |

Any module that draws its heading with `K.head` also accepts `qr: "https://..."` or `qr: { url, label }`: a QR code is drawn in the top right corner by `00-qr.js` (its own encoder, no outside service) and the title is kept clear of it.

The options of each module are listed in the comment at the top of its file. `K.hexfield(ctx, options)` in `00-hexfield.js` draws the animated hexagon ground used by the navy slides. The drawings of the `tour` module are functions in `DAIR3.kit.art`; an item may also give its own HTML.

Limits to know: `honeycomb`, `timeline`, `towers` and `mosaic` fill the height of the frame and expect a title of one line.

## Look

| Token | Value | Use |
| --- | --- | --- |
| navy | `#0a2540` | dark ground, ink of numbers |
| teal | `#00756f`, `#17b3a1` | accent on paper, accent on navy |
| maize | `#ffc627` | the one bright accent |
| paper | `#faf8f3` | light ground |
| coral | `#e2553d` | faults only |

Type is IBM Plex Sans, with Plex Mono for labels and Plex Serif italic for quotations. The hexagon comes from the DAIR³ logo and is the only ornament: ground, portraits, unit cells, rail marks and the wipe between sections.

Rules followed in the first deck: a title is a sentence where the slide makes a claim; one mark is one person or one project wherever a count is drawn; a drawing that shows no data says so.

## Check a deck

```
node resources/deck/tools/shoot.mjs <deck>/index.html <out dir>            # one image per step
node resources/deck/tools/shoot.mjs <deck>/index.html <out dir> --walk     # walks every step with the keyboard, forward and back
python -I resources/deck/tools/sheet.py <out dir> <sheets dir> 2 3         # contact sheets
```

`shoot.mjs` needs `puppeteer-core` in a folder outside the repository (`DECK_TOOLS`, by default `~/.local/share/maestra-deck-tools`) and Chrome or Edge. It refuses every request that is not a local file and reports it, so a clean run also shows that the page works offline. `sheet.py` needs Pillow.
