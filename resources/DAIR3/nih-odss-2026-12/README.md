# DAIR³ briefing for NIH program officers, December 2026

A candidate deck. Open `index.html` in Chrome or Edge and press F for full screen. It works offline. Press ? for the keys, N for the speaker notes, O for all slides.

- Base: `../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf`. Every statement and number of the base deck is kept.
- Text and running order: `deck.js`. After an edit, rebuild with `node resources/deck/build.mjs resources/DAIR3/nih-odss-2026-12`.
- The slide modules are the common kit in `resources/deck` (see its README).
- 28 slides, 73 steps. The speaker notes mark each statement `BASE` (from the base deck), `NEW` (drafted for this candidate) or `CHECK` (to confirm before the talk).

## Running order

| # | Slide | Source |
| --- | --- | --- |
| 1 | Title | base |
| 2 | Today: one sentence and three parts | new |
| 3 | The team | base |
| 4 | What gaps we aim to fill | base text, new drawing |
| 5 | Why train teams of current researchers | base |
| 6 | Training components | base |
| 7 | The curriculum (eight units; each cell turns over) | base |
| 8 | How the curriculum changed each year | base |
| 9 | Every lesson states three things | new, from AID-CIF |
| 10 | An outcome that can be observed has four parts | new, from AID-CIF and ELEVATE lesson 5 |
| 11 | AI tutors personalize; the specification keeps every path inside the course | new, from AID-CIF |
| 12 | ALICE: five capabilities | base title, new content |
| 13 | Jackson Heart Study | base title, new content from Unit 8 |
| 14 | Data challenge: Texas birth data | base title, new content from the challenge document |
| 15 | The bootcamp opens with every answer on one board | adapted from the talk "The Flaws of Others" (UTHSCSA, December 2026), slide `nineteen` |
| 16 | Why so many answers? Why is reproducibility so hard? | adapted from the same talk, slide `spread`; close from Unit 7, Block B |
| 17 to 19 | Demonstrations: AI ethics, generative AI, reproducible workflow | base |
| 20 | Six bootcamps have reached 225 researchers | base |
| 21 | Who participated in 2026? | base |
| 22 | What trainees did after the bootcamp | base |
| 23 | Improving a neuron-counting workflow | base |
| 24 | How trainees changed research and teaching | base |
| 25 | What the 2025 cohort reported at follow-up | base |
| 26 | What trainees valued | base |
| 27 | Three years of DAIR³, in six numbers | new, numbers from earlier slides |
| 28 | Taking DAIR³ online | base |

## To confirm before the talk

1. **Unit 7 title.** The base deck reads "Large language models and SI agents". The slide reads "AI agents".
2. **Guideline names (slide 4).** FAIR, CONSORT, STROBE, PRISMA, ARRIVE, TRIPOD and MIAME were chosen in drafting as examples.
3. **Outcome rewrites (slide 10).** Examples 1 and 2 are illustrations drafted for this briefing and are labeled so on the slide. Example 3 is Unit 7, learning objective 2, word for word; the assignment of its phrases to the four parts was made in drafting.
4. **ALICE (slide 12).** Capabilities 1 to 3 follow the manuscript "From elenchus to explanation". The sentence on researcher mode, the measures of metacognition and the visual maps were drafted from the list of five capabilities alone; no document was read for them. Their drawings are schematics. Screenshots of the live system would be stronger for capabilities 4 and 5.
5. **Dots on slide 21.** The base deck gives percentages. The number of dots in each row was computed from the rounded percentages of 89 and may differ from the true count by one.
6. **Birth records (slide 14).** The challenge document gives two end years for the NCHS records (1986 and 1988). The bar fades near 1988 and no end year is stated.
7. **Jackson Heart Study (slide 13).** The slide describes what Unit 8 teaches. It says nothing on the size or history of the cohort, because the repository does not state them.
8. **Demonstrations (slides 17 to 19).** Each needs the presenter's name and one line on what the room will see.
9. **Photograph of Marigold VanEseltine.** The file in the base deck is 80 pixels wide and is soft at the size of the team slide.
10. **Citation.** AID-CIF is cited as arXiv:2612.00952, as in the UTHSCSA deck.
11. **The nineteen answers (slides 15 and 16).** The counts are those of the UTHSCSA talk, whose notes say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). The slides present them as the answers to the pre-bootcamp question. If the answers of a DAIR³ cohort should be shown, replace the list `COUNTS` in `deck.js`; both slides are drawn from it.
12. **Wording on slide 16.** The UTHSCSA slide reads "The question was ill-posed" and "No answer can be justified." The DAIR³ curriculum (Unit 7, Block B) speaks of different correct implementations and of the most defensible interpretation, so this slide reads "The question leaves decisions open" and "A count that does not state its decisions cannot be checked, and cannot be reproduced."

## Before this folder is committed

The repository is public. `assets/` and `index.html` contain the photographs of instructors and trainees taken from the base deck. Commit them only if those photographs may be published.

## Assets

`tools/extract_assets.py` takes the photographs out of the base PDF by page and position:

```
python -I tools/extract_assets.py "../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" assets
```
