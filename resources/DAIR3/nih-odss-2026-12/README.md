# DAIR³ briefing for NIH program officers, December 2026

A candidate deck. Open `index.html` in a current browser (Chrome, Edge, Safari, Firefox; a laptop or a phone) and press F for full screen. It works offline. Press ? for the keys, N for the speaker notes, O for all slides. On a phone: tap for the next step, swipe left for next and right for back, and hold the phone sideways.

- Base: `../DAIR3-NIH-ODSS presentation Dec. 2026.pptx-Ver3.pdf` (24 pages). It differs from version 2 in the two quotations of "What trainees valued" and in one corrected word. Versions 1 and 2 are kept beside it.
- Also used: `../johann_demo.md` (the third demonstration, "Everyday Reproducibility"), `../JHS_Rigor_and_Reproducibility_Unit.pdf` (Unit 8) and `curriculum/unit7_LLMs.tex` at the root of the repository (the second demonstration).
- Text and running order: `deck.js`. After an edit, rebuild with `node resources/deck/build.mjs resources/DAIR3/nih-odss-2026-12`.
- The slide modules are the common kit in `resources/deck` (see its README).
- 31 slides, 81 steps. The talk is slides 1 to 30; slide 31 holds the settings of the deck and is not presented. The speaker notes mark each statement `BASE` (from the base deck), `NEW` (drafted for this candidate) or `CHECK` (to confirm before the talk).
- The deck plays the same motion on every device. It does not follow the "Reduce Motion" setting of a phone or a laptop. For a still deck, open `index.html?calm`.
- The eye at the top right of every slide opens a list of palettes for color vision: standard, protanopia, deuteranopia, tritanopia. The key C steps through them. The eye turns maize while a palette other than the standard one is in use, so a palette left on by accident is seen at once.

## Running order

Revised twice on December 15, 2026.

At the speaker's request: three slides of numbers became one slide after the training components (7); the curriculum and its yearly changes became one slide (13); the slide that described the data challenge was removed and its two slides of answers became one (12); the Jackson Heart Study moved after the third demonstration (23), followed by the projects (24).

After the comments of Jing Liu: the order is pedagogy, ALICE, the pre-bootcamp challenge, the curriculum overview, the demonstrations, then the Jackson Heart Study; the four units shown are marked on the curriculum slide; and the second and third demonstrations and the Jackson Heart Study now show what is taught (19, 21, 22, 23).

| # | Slide | Steps | Source |
| --- | --- | --- | --- |
| 1 | Title, with a QR code to dair-3.org | 1 | base; QR code new |
| 2 | Today: one sentence and three parts | 2 | new |
| 3 | The team | 1 | base |
| 4 | What gaps we aim to fill | 3 | base text, new drawing |
| 5 | Why train teams of current researchers | 5 | base |
| 6 | Training components: preparation (environment setup and a data challenge), intensive learning, implementation | 3 | base; "environment setup" added by the speaker |
| 7 | Six bootcamps and 225 trainees in three years: trainees by year, 58 institutions, roles, 89% at public research universities, research areas, 82 projects | 1 | base numbers; one slide in place of three; every mark starts at once |
| 8 | Every lesson states three things | 3 | new, from AID-CIF |
| 9 | An outcome that can be observed has four parts | 7 | new, from AID-CIF and ELEVATE lesson 5 |
| 10 | AI tutors personalize; the specification keeps every path inside the course | 2 | new, from AID-CIF |
| 11 | ALICE: five capabilities | 5 | base title, new content |
| 12 | Why is reproducibility so hard? The question and the board of nineteen answers; the tiles travel to a logarithmic axis; the closing sentence | 3 | adapted from the talk "The Flaws of Others" (UTHSCSA, December 2026), slides `nineteen` and `spread`; closing sentence by the speaker |
| 13 | Eight units, revised every year: the units as a cluster of hexagons (four marked "Shown today"), the three years beside them; the cells turn over | 2 | base; one slide in place of two |
| 14 | Demo 1: AI ethics | 1 | base |
| 15 | Trainees arrive thinking about privacy and compliance (word cloud) | 1 | base |
| 16 | The ethics sessions build on three questions | 3 | base |
| 17 | Trainees use generative AI often but lack clear lab norms (two polls) | 3 | base |
| 18 | Demo 2: Generative AI | 1 | base |
| 19 | Trainees use LLMs on real research tasks and verify every output: four tasks, what trainees ask an LLM ensemble to do, what we guide them to do | 3 | new, from `curriculum/unit7_LLMs.tex` |
| 20 | Demo 3: Reproducible workflow | 1 | base |
| 21 | Reproducibility has six distinct goals (the cells turn over); words that start with R | 2 | new, from `johann_demo.md` |
| 22 | Start with everyday reproducibility: the harder challenges, and five questions for discussion | 2 | new, from `johann_demo.md` |
| 23 | Jackson Heart Study: the study, three objectives of Unit 8, four steps from data access to a scholar-led project | 3 | base title; content from `JHS_Rigor_and_Reproducibility_Unit.pdf` |
| 24 | What trainees did after the bootcamp | 4 | base |
| 25 | Implementation project highlight: evidence synthesis in Parkinson's disease | 6 | base |
| 26 | A sample of implementation projects | 3 | base |
| 27 | What the 2025 cohort reported at follow-up | 3 | base |
| 28 | What trainees valued | 2 | base (version 3: both quotations) |
| 29 | Three years of DAIR³, in six numbers | 1 | new, numbers from earlier slides |
| 30 | Taking DAIR³ online, with the same QR code | 3 | base; QR code new |
| 31 | Settings: color vision and motion | 1 | new; after the talk |

Version 2 of the base deck replaced two slides of version 1 ("Improving a neuron-counting workflow" and "How trainees changed research and teaching") with slides 25 and 26. The call for the first of them is kept as a comment in `deck.js`, before slide 26, and brings it back if wanted.

The kit still holds the modules of the slides that were joined or removed (`towers`, `regroup`, `timeline`, `board`, `spread`, and `feature` with an axis of years). The text of the removed slide on the data challenge is in the history of `deck.js`.

## To confirm before the talk

From the second revision of December 15, 2026 (the comments of Jing Liu):

1. **Pedagogy and ALICE were not shortened.** The comment asks for more of what is taught and less of the backend. The content was added (slides 19, 21, 22, 23); slides 8 to 11 (17 steps) stand as they were, in the place the proposed order gives them.
2. **Slide 19 (what trainees do with LLMs).** Four tasks chosen from Unit 7 and shortened from `curriculum/unit7_LLMs.tex`: the Texas birth count (Block B of the technical session), the critique of the Unit 4 model report, the review of a public NIH proposal, and the Specific Aims on Jackson Heart Study data. The curriculum's word is "invalidation"; the band says "failure". Confirm the choice with the presenter of the second demonstration.
3. **Slides 21 and 22 (reproducibility).** Made from `johann_demo.md`. The backs of the six cells are shortened from the file; the title of slide 22 and the label "try it with your own team" were drafted here. Confirm with the presenter whether the demonstration runs on these slides or on the slides of github.com/gjhunt/repro_course, which slide 20 still links.
4. **Slide 23 (Jackson Heart Study).** Rewritten from `JHS_Rigor_and_Reproducibility_Unit.pdf`; the earlier version followed `curriculum/unit8_JHS.tex`. The four steps are shortened, and the second is headed "Data use agreement" where the file reads "Governance & Ethics". Confirm with the Jackson State colleagues.
5. **Units marked "Shown today" (slide 13).** Units 1, 5, 7 and 8. The demonstration slides still count three demonstrations (1 of 3 to 3 of 3); the Jackson Heart Study follows them as a slide of its own.
6. **Marks "LIVE DEMO" (slides 14, 18, 20).** Each demonstration now has slides of content after it. If nothing runs live, the marks should go.

From the first revision of December 15, 2026:

7. **The 82 projects appear twice.** Slide 7 shows 82 projects by kind in one corner, and slide 24 shows them step by step. If once is enough, delete the block `projects` of slide 7 or the slide `projects`, in `deck.js`.
8. **Slide 7.** The title reads "Six bootcamps and 225 trainees in three years"; the base title reads "from more than 50 institutions" and the slide gives 58. The three roles add to 98% in the base deck. The base deck names no cohort for the percentages. The research areas are in order of size with "Other" last. The sentence on the three sites (Ann Arbor, Jackson, San Antonio), which came from version 1, is no longer on a slide.
9. **Closing sentence of slide 12.** "The dataset did not support the question, yet it was answered by humans and machines", given by the speaker. The line under it was shortened from the earlier slide. The DAIR³ curriculum (Unit 7, Block B) speaks of different correct implementations and of the most defensible interpretation.
10. **The data challenge itself.** With its slide removed, the task (projections for 2030 by county) and the three data sources are no longer shown; slide 12 names the challenge in the line above its title only.
11. **Training components (slide 6).** Version 3 of the base deck still reads "Trainees complete a data challenge"; the slide adds the environment setup, as the speaker asked. Version 3 also keeps the earlier wording of the three years; slide 13 follows the speaker's revision of December 14.

From the base deck:

12. **Kept from version 1 although later versions dropped it.** "50 of 69" and "42 of 48 respondents to this item" (slide 27; kept because 87.5% is 42 of 48 and is no share of 50); the sentence under each heading and the contact line (slide 30).
13. **Two wordings (slides 4 and 5).** Slide 4 keeps "implement in their actual work" word for word. Slide 5 reads "few dedicated upskilling opportunities"; the base deck reads "little".
14. **Marks on slide 17.** The base deck gives 15%, 52% and 33% of 27 respondents. The marks show 4, 14 and 9 respondents, the only whole numbers that give those percentages.
15. **Squares on slide 25.** The drawing shows the 456 abstracts as part of the 2,042 records, and the 96 studies as part of the 456. The speaker's line "Units 3 and 6 at work" is in the notes only.
16. **Photographs on slide 26.** The base deck shows this slide without portraits. The three portraits are those of version 1.
17. **Quotations (slide 28).** Both are those of version 3, word for word, set in smaller type so that they fit.

Added on December 14, 2026:

- **QR code (slides 1 and 30).** It encodes `https://dair-3.org`, the address in the contact line of slide 30. Scan it once with a phone before the talk; it was not tested against the live site.
- **Palettes for color vision.** The three palettes were checked by simulation only (see the kit's README). No viewer with a color vision deficiency has looked at them.

Standing from the first candidate:

18. **Guideline names (slide 4).** FAIR, CONSORT, STROBE, PRISMA, ARRIVE, TRIPOD and MIAME were chosen in drafting as examples.
19. **Outcome rewrites (slide 9).** Examples 1 and 2 are illustrations drafted for this briefing and are labeled so on the slide. Example 3 is Unit 7, learning objective 2, word for word; the assignment of its phrases to the four parts was made in drafting.
20. **ALICE (slide 11).** Capabilities 1 to 3 follow the manuscript "From elenchus to explanation". The sentence on researcher mode, the measures of metacognition and the visual maps were drafted from the list of five capabilities alone; no document was read for them. Their drawings are schematics. Screenshots of the live system would be stronger for capabilities 4 and 5.
21. **Demonstrations (slides 14, 18 and 20).** Each needs the presenter's name.
22. **Photograph of Marigold VanEseltine.** The file in the base deck is 80 pixels wide and is soft at the size of the team slide.
23. **Citation.** AID-CIF is cited as arXiv:2612.00952, as in the UTHSCSA deck.
24. **The nineteen answers (slide 12).** The counts are those of the UTHSCSA talk, whose notes say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). The slide presents them as the answers to the pre-bootcamp question. If the answers of a DAIR³ cohort should be shown, replace the list `COUNTS` in `deck.js`. The analyst who reported two numbers stands one place later on the board than in that talk, so that both numbers stay in one row.

## Tested

Every one of the 81 states was rendered in Chrome and in WebKit 18.4 (the engine of Safari), and the two sets of images were compared; the three slides made on December 15 were also filmed in WebKit on an iPhone-sized screen with "Reduce Motion" on. Tap, swipe, the overview and `?print` were run in the phone layout. The eye, the list of palettes, the key C and the settings slide were driven by mouse and keyboard in Chrome, in WebKit and in the phone layout. Not tested: a physical iPhone, and Safari older than 18.4. Before the talk, walk the deck once on the phone and the projector that will be used.

## Before this folder is committed

The repository is public. `assets/` and `index.html` contain the photographs of instructors and trainees taken from the base deck. Commit them only if those photographs may be published.

## Assets

`tools/extract_assets.py` takes the photographs out of the first version of the base PDF by page and position (version 2 has other page numbers and no new photographs):

```
python -I tools/extract_assets.py "../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" assets
```
