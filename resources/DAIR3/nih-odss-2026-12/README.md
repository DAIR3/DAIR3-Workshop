# DAIR³ briefing for NIH program officers, December 2026

A candidate deck. Open `index.html` in a current browser (Chrome, Edge, Safari, Firefox; a laptop or a phone) and press F for full screen. It works offline. Press ? for the keys, N for the speaker notes, O for all slides. On a phone: tap for the next step, swipe left for next and right for back, and hold the phone sideways.

- Base: `../DAIR3-NIH-ODSS presentation Dec. 2026.pptx-Ver2.pdf` (24 pages). The first version, `../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf` (21 pages), is kept beside it.
- Text and running order: `deck.js`. After an edit, rebuild with `node resources/deck/build.mjs resources/DAIR3/nih-odss-2026-12`.
- The slide modules are the common kit in `resources/deck` (see its README).
- 32 slides, 86 steps. The talk is slides 1 to 31; slide 32 holds the settings of the deck and is not presented. The speaker notes mark each statement `BASE` (from the base deck), `NEW` (drafted for this candidate) or `CHECK` (to confirm before the talk).
- The deck plays the same motion on every device. It does not follow the "Reduce Motion" setting of a phone or a laptop. For a still deck, open `index.html?calm`.
- The eye at the top right of every slide opens a list of palettes for color vision: standard, protanopia, deuteranopia, tritanopia. The key C steps through them. The eye turns maize while a palette other than the standard one is in use, so a palette left on by accident is seen at once.

## Running order

| # | Slide | Source |
| --- | --- | --- |
| 1 | Title, with a QR code to dair-3.org | base; QR code new |
| 2 | Today: one sentence and three parts | new |
| 3 | The team | base |
| 4 | What gaps we aim to fill | base text (version 2), new drawing |
| 5 | Why train teams of current researchers | base (version 2: five statements) |
| 6 | Training components: preparation, intensive learning, implementation | base (version 2) |
| 7 | The curriculum (eight units; each cell turns over) | base |
| 8 | How the curriculum changed each year | base (version 2) |
| 9 | Every lesson states three things | new, from AID-CIF |
| 10 | An outcome that can be observed has four parts | new, from AID-CIF and ELEVATE lesson 5 |
| 11 | AI tutors personalize; the specification keeps every path inside the course | new, from AID-CIF |
| 12 | ALICE: five capabilities | base title, new content |
| 13 | Jackson Heart Study | base title, new content from Unit 8 |
| 14 | Data challenge: Texas birth data | base title, new content from the challenge document |
| 15 | The bootcamp opens with every answer on one board | adapted from the talk "The Flaws of Others" (UTHSCSA, December 2026), slide `nineteen` |
| 16 | Why so many answers? Why is reproducibility so hard? | adapted from the same talk, slide `spread`; close from Unit 7, Block B |
| 17 | Demo 1: AI ethics | base |
| 18 | Trainees arrive thinking about privacy and compliance (word cloud) | base, added in version 2 |
| 19 | The ethics sessions build on three questions | base, added in version 2 |
| 20 | Trainees use generative AI often but lack clear lab norms (two polls) | base, added in version 2 |
| 21 | Demo 2: Generative AI | base |
| 22 | Demo 3: Reproducible workflow | base |
| 23 | Six bootcamps, 225 trainees from more than 50 institutions | base (version 2) |
| 24 | Who participated? | base (version 2) |
| 25 | What trainees did after the bootcamp | base (version 2) |
| 26 | Implementation project highlight: evidence synthesis in Parkinson's disease | base, added in version 2 |
| 27 | A sample of implementation projects | base, added in version 2 |
| 28 | What the 2025 cohort reported at follow-up | base (version 2) |
| 29 | What trainees valued | base |
| 30 | Three years of DAIR³, in six numbers | new, numbers from earlier slides |
| 31 | Taking DAIR³ online, with the same QR code | base (version 2); QR code new |
| 32 | Settings: color vision and motion | new; after the talk |

Version 2 of the base deck replaced two slides of version 1 ("Improving a neuron-counting workflow" and "How trainees changed research and teaching") with slides 26 and 27. The call for the first of them is kept as a comment in `deck.js`, before slide 27, and brings it back if wanted.

## To confirm before the talk

From version 2 of the base deck:

1. **Kept from version 1 although version 2 dropped it.** The sentence on the three sites (slide 23); "50 of 69" and "42 of 48 respondents to this item" (slide 28; kept because 87.5% is 42 of 48 and is no share of 50); the sentence under each heading and the contact line (slide 31).
2. **Two wordings (slides 4 and 5).** Slide 4 keeps "implement in their actual work" word for word. Slide 5 reads "few dedicated upskilling opportunities"; the base deck reads "little".
3. **Demo 1 (slides 17 to 20).** Slide 17 still carries the mark "LIVE DEMO". If the ethics part is the three slides that follow and nothing runs live, the mark should go.
4. **Marks on slide 20.** The base deck gives 15%, 52% and 33% of 27 respondents. The marks show 4, 14 and 9 respondents, the only whole numbers that give those percentages.
5. **Dots on slide 24.** Version 2 names no cohort and no number of trainees, so one dot is one percent. The three roles add to 98% in the base deck. The research areas are in order of size with "Other" last; the base deck lists omics before population research.
6. **Squares on slide 26.** The drawing shows the 456 abstracts as part of the 2,042 records, and the 96 studies as part of the 456. The speaker's line "Units 3 and 6 at work" is in the notes only.
7. **Photographs on slide 27.** Version 2 shows this slide without portraits. The three portraits are those of version 1.

Added on December 14, 2026:

- **QR code (slides 1 and 31).** It encodes `https://dair-3.org`, the address in the contact line of slide 31. Scan it once with a phone before the talk; it was not tested against the live site.
- **Palettes for color vision.** The three palettes were checked by simulation only (see the kit's README). No viewer with a color vision deficiency has looked at them.

Standing from the first candidate:

8. **Guideline names (slide 4).** FAIR, CONSORT, STROBE, PRISMA, ARRIVE, TRIPOD and MIAME were chosen in drafting as examples.
9. **Outcome rewrites (slide 10).** Examples 1 and 2 are illustrations drafted for this briefing and are labeled so on the slide. Example 3 is Unit 7, learning objective 2, word for word; the assignment of its phrases to the four parts was made in drafting.
10. **ALICE (slide 12).** Capabilities 1 to 3 follow the manuscript "From elenchus to explanation". The sentence on researcher mode, the measures of metacognition and the visual maps were drafted from the list of five capabilities alone; no document was read for them. Their drawings are schematics. Screenshots of the live system would be stronger for capabilities 4 and 5.
11. **Birth records (slide 14).** The challenge document gives two end years for the NCHS records (1986 and 1988). The bar fades near 1988 and no end year is stated.
12. **Jackson Heart Study (slide 13).** The slide describes what Unit 8 teaches. It says nothing on the size or history of the cohort, because the repository does not state them.
13. **Demonstrations (slides 21 and 22).** Each needs the presenter's name and one line on what the room will see.
14. **Photograph of Marigold VanEseltine.** The file in the base deck is 80 pixels wide and is soft at the size of the team slide.
15. **Citation.** AID-CIF is cited as arXiv:2612.00952, as in the UTHSCSA deck.
16. **The nineteen answers (slides 15 and 16).** The counts are those of the UTHSCSA talk, whose notes say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). The slides present them as the answers to the pre-bootcamp question. If the answers of a DAIR³ cohort should be shown, replace the list `COUNTS` in `deck.js`; both slides are drawn from it.
17. **Wording on slide 16.** The UTHSCSA slide reads "The question was ill-posed" and "No answer can be justified." The DAIR³ curriculum (Unit 7, Block B) speaks of different correct implementations and of the most defensible interpretation, so this slide reads "The question leaves decisions open" and "A count that does not state its decisions cannot be checked, and cannot be reproduced."

## Tested

Every one of the 85 states was rendered in Chrome and in WebKit 18.4 (the engine of Safari), including an iPhone-sized screen with "Reduce Motion" on, and the two sets of images were compared. Tap, swipe, the overview and `?print` were run in the phone layout. The eye, the list of palettes, the key C and the settings slide were driven by mouse and keyboard in Chrome, in WebKit and in the phone layout. Not tested: a physical iPhone, and Safari older than 18.4. Before the talk, walk the deck once on the phone and the projector that will be used.

## Before this folder is committed

The repository is public. `assets/` and `index.html` contain the photographs of instructors and trainees taken from the base deck. Commit them only if those photographs may be published.

## Assets

`tools/extract_assets.py` takes the photographs out of the first version of the base PDF by page and position (version 2 has other page numbers and no new photographs):

```
python -I tools/extract_assets.py "../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" assets
```
