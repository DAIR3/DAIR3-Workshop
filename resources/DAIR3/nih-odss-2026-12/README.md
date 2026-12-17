# DAIR³ briefing for NIH program officers, December 2026

A candidate deck. Open `index.html` in a current browser (Chrome, Edge, Safari, Firefox; a laptop or a phone) and press F for full screen. It works offline. Press ? for the keys, N for the speaker notes, O for all slides. On a phone: tap for the next step, swipe left for next and right for back, and hold the phone sideways.

- Base: `DAIR3 NIH presentation v2 Dec 2026.pptx-Ver4.pdf` (19 pages), the fourth version of the base deck. The deck follows its order and its wording; the section "Where this deck differs from version 4" lists every difference.
- The base decks (versions 1 to 4), `johann_demo.md` and the two files on the Jackson Heart Study unit are not in the repository since December 17, 2026, at the speaker's request. They stay on the speaker's disk, one folder up, and `../.gitignore` keeps them out. Everything the deck needs is in this folder and in `resources/deck`.
- Also used: `johann_demo.md` (the demonstration of the reproducible workflow), `JHS_Rigor_and_Reproducibility_Unit.pdf` (Unit 8, slide 22), `curriculum/unit7_LLMs.tex` and `data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf` (slide 11) at the root of the repository, and slides S17 and S18 of the talk "The Flaws of Others" (UT Health San Antonio, December 2026).
- Text and running order: `deck.js`. After an edit, rebuild with `node resources/deck/build.mjs resources/DAIR3/nih-odss-2026-12`.
- The slide modules are the common kit in `resources/deck` (see its README).
- 30 slides, 61 steps. The talk is slides 1 to 29; slide 30 holds the settings of the deck and is not presented. The speaker notes mark each statement `BASE` (from the base deck), `NEW` (drafted for this candidate) or `CHECK` (to confirm before the talk).
- The deck plays the same motion on every device. It does not follow the "Reduce Motion" setting of a phone or a laptop. For a still deck, open `index.html?calm`.
- The eye at the top right of every slide opens a list of palettes for color vision: standard, protanopia, deuteranopia, tritanopia. The key C steps through them. The eye turns maize while a palette other than the standard one is in use, so a palette left on by accident is seen at once.

## Running order

Rebuilt on December 15, 2026 on version 4 of the base deck (the fourth revision of that day). On December 16 a slide of screenshots was added as slide 21, and the three cards and the four steps of slide 22 were given one click each. On December 17, at the speaker's request: a QR code to the deck itself on slide 1; on slide 8 the title on one line, with a second line and the band of the four parts at the click; five screenshots of ALICE moved from slide 21 to slide 10, which loses three of its earlier steps; and four screenshots of the pre-workshop materials on slide 11 in place of the board of counts. The deck has 61 steps. The column "Ver4" gives the page of the base deck.

| # | Slide | Steps | Ver4 | Source |
| --- | --- | --- | --- | --- |
| 1 | Title, with a QR code to dair-3.org and, under the eye at the top right, a card with a QR code to the deck itself and a legend on the palettes for color vision | 1 | 1 | base; both QR codes new; the card and its legend at the speaker's request |
| 2 | The team | 1 | 2 | base |
| 3 | R³ challenges that we see and aim to address: three rows of what exists and what is needed; then a fourth row on cognitive engines | 2 | 3 | base; the fourth row new, at the speaker's request |
| 4 | R³ issues in our curriculum, and what we address | 1 | 4 | base; the marks "Shown today" new |
| 5 | Training components: preparation (environment setup and a data challenge), intensive learning, implementation | 3 | 5 | base; "environment setup" added by the speaker |
| 6 | 225 trainees in 2024–2026: trainees by year, 58 institutions, roles, 89% at public research universities, research areas | 1 | 6 | base; four details from versions 2 and 3 |
| 7 | Every lesson states three things | 3 | none | kept by the speaker; from AID-CIF |
| 8 | An outcome that can be observed has four parts. At the click: the rewrites, the band of the four parts, and a second line of the title, "LLM tutors are deployed to assist learning. They need structure." | 2 | none | kept by the speaker; from AID-CIF and ELEVATE lesson 5; the second line is the speaker's |
| 9 | Cognitive engines personalize; the specification keeps every path inside the course | 2 | none | kept by the speaker; from AID-CIF |
| 10 | ALICE, one view at each click: curricular coherence (drawing), map, lesson content, written assignments with assisted grading (drawing), class performance, metacognition, originality trend | 7 | none | kept by the speaker; five screenshots moved here from slide 21 on December 17 |
| 11 | Hands-on activities, example Texas birth rate data: "Why is reproducibility so hard?" Four screenshots of the pre-workshop materials, one at each click (the structure of the chapters, the data challenge, the data, a program to explore it); then the question, the plot of nineteen answers and the closing sentence | 5 | 7 | a placeholder in the base; screenshots from the speaker (December 17); the plot adapted from "The Flaws of Others", slides `nineteen` and `spread` |
| 12 | Demo 1 of 3: Ethics | 1 | 8 | base, where it is a section title, "AI ethics"; shortened and made the first demonstration by the speaker |
| 13 | How trainees thought about ethics (word cloud) | 1 | 9 | base |
| 14 | We translate these concepts into concrete practices (three questions) | 1 | 10 | base |
| 15 | Demo 2 of 3: Reproducible workflow | 1 | 12 | base |
| 16 | Reproducibility has multiple distinct goals | 2 | none | from `johann_demo.md` |
| 17 | Start with everyday reproducibility | 2 | none | from `johann_demo.md` |
| 18 | Demo 3 of 3: Better use of cognitive engines (generative AI), with verification, attribution, trust and veracity | 1 | 11 | base slide; title and the four lines new, at the speaker's request |
| 19 | No trained model has zero chance of error | 2 | none | adapted from "The Flaws of Others", slide S17 |
| 20 | A model cannot audit itself. Other vendors share fewer of its blind spots | 2 | none | adapted from "The Flaws of Others", slide S18 |
| 21 | Unit 7, on screen: four screenshots, one at each click. ALICE: agent chat, flow; the desktop tool The Flaws of Others; ALICE: raw record | 4 | none | screenshots from the speaker (December 16); captions new |
| 22 | Jackson Heart Study: the study; the three objectives of Unit 8, one at each click; then four steps from data access to a scholar-led project, one at each click | 8 | none | placed here by the speaker; title from versions 1 to 3, content from `JHS_Rigor_and_Reproducibility_Unit.pdf` |
| 23 | What worked in class, and what remains hard? | 1 | 13 | base |
| 24 | Year-long mentored implementation projects: 47, 22 and 13, with one example of each kind; 82 in all | 1 | 14 | base; portraits from version 1 |
| 25 | Implementation project highlight: evidence synthesis in Parkinson's disease | 1 | 15 | base |
| 26 | Evaluation: how we look for changes in practice | 1 | 16 | base |
| 27 | What changed after the bootcamp and mentoring year? 87.5%, 98%, 98%; remaining challenges | 1 | 17 | base; the line of respondents from versions 2 and 3 |
| 28 | How you and your team can get involved, with three QR codes: the data challenge, the curriculum, the application page | 1 | 18 | base; QR codes new, two of them at the speaker's request (December 17) |
| 29 | Discussion: four prompts, and the four words for better use of cognitive engines; QR code to dair-3.org | 1 | 19 | base; the line of four words new, at the speaker's request |
| 30 | Settings: color vision and motion | 1 | none | after the talk |

Removed in this revision, because version 4 has no place for them: the agenda ("Today"), "What gaps we aim to fill", "Why train teams of current researchers" (all three replaced by slide 3), the eight units and three years (replaced by slide 4), the two polls on generative AI, "What trainees valued", "Three years of DAIR³, in six numbers" and "Taking DAIR³ online" (replaced by slides 28 and 29). Their modules stay in the kit (`plan`, `statements`, `split`, `hive`, `polls`, `feature`, `quotes`, `mosaic`, `roadmap`, `outcomes`, and the earlier `towers`, `regroup`, `timeline`, `board`, `spread`, `slo`, `pairs`, `tally`, `followup`), and their text is in the history of `deck.js` (commit `45db6a9` and the working copy before this revision).

## Where this deck differs from version 4

Decided by the speaker on December 15, 2026:

1. **Slides 7 to 10 and slide 22 are kept, and slide 21 is added.** The design of the curriculum (three slides) and ALICE stand after the trainees and before the hands-on example; the Jackson Heart Study stands after the third demonstration, as slide 22. Slide 21, added on December 16, walks through screenshots as part of the third demonstration; since December 17 it has four (three of ALICE and one of the desktop tool The Flaws of Others), and the five other screenshots of ALICE stand on slide 10. Version 4 has none of them.
2. **Slide 3 has a fourth row**, shown at the click: cognitive engines in everyday research, with LLM accuracy and cognitive offloading as current issues, and "better use of cognitive engines: verification, attribution, trust, veracity" as what is needed.
3. **Order of the demonstrations.** Version 4 has "Demo: generative AI" (page 11) before "Demo: reproducible workflow" (page 12). Here the reproducible workflow comes before it, and each of the two is followed by slides of content (16 and 17; 19 and 20, and the screenshots of slide 21) that version 4 does not have. Since December 16 the demonstrations are numbered 1 to 3 at the speaker's request: ethics (slides 12 to 14), reproducible workflow (15 to 17), cognitive engines (18 to 21).
4. **The term "cognitive engines".** It stands where this deck's own text said "AI": slide 3 (fourth row), slide 9 (title), slide 10 (the step on written assignments and its drawing), slide 18 (title), the kickers of slides 19 and 20, the line at the bottom of slide 29, and the speaker notes of those slides. "AI" is unchanged in the name of the program, in the texts of version 4 ("AI-assisted work" on slide 27), in the four prompts of ODSS on slide 29, in the names of the two ethics sessions, and in the titles of cited works. The section title of slide 12 and the lines above the titles of slides 13 and 14 read "Ethics" where version 4 has "AI ethics" (the speaker, December 16).

Made in drafting, each marked `CHECK` in the notes:

5. **Corrections of the base text.** Slide 3: "Researchers struggle to keep up, which creates new R³ issues and exacerbates existing ones" (base: "struggling", "exacerbating"). Slide 4: "Whether the analysis supports the claim" and "Catching machine-generated error". Slide 6: "Primary research areas span the entire range of biomedical research, from omics to epidemiology". Slide 26: "collect data" (base: "date"). Slide 27: "data sharing and other practices" (base: "data sharing etc").
6. **Kept from versions 2 and 3 although version 4 dropped them.** Slide 6: the three cohorts (67, 69, 89), 58 institutions (version 4: "more than 50"), the 10% and 1% of the other institutions, and the six percentages of research areas. Slide 27: "50 of 69 trainees responded; 42 of 48 answered the item on research practice" as a line of small type. Slide 24: the three portraits. Remove any of them if the team dropped it on purpose.
7. **Not carried over from version 4.** The photograph of the room on page 6, and the sentence "Let's show one concrete example that the audience can follow during the presentation" of page 11, which is in the notes of slide 18.
8. **Slide 11.** Version 4 has a placeholder ("Example: Texas birth rate data: showcasing the complexity of seemingly simple data"). The slide keeps the speaker's title, "Why is reproducibility so hard?", and names the hands-on activities in the line above it. Since December 17 it walks through four screenshots of the pre-workshop materials before the plot of the answers.

## To confirm before the talk

New in this revision:

1. **Slide 3, the fourth row.** Three texts were drafted here: the gloss "(large language models and agents)", "No trained model has zero chance of error" under LLM accuracy (the title of slide 19), and "Researchers hand reasoning to the tool and check less" under cognitive offloading, which has no source yet.
2. **Slide 18, the four glosses.** Verification: check each claim against the data and the sources. Attribution: record what a model produced and what a researcher verified (after slide 4 of the base deck). Trust: rely on an output as far as it has been checked. Veracity: judge a statement by its evidence, however fluent the text. All four were drafted here.
3. **Slide 18, the title.** "Better use of cognitive engines" stands in place of "Generative AI", which is now in the line under it. Jing Liu wrote the base title; tell her.
4. **Slide 23, the third row.** "Peers and mentors" has no response in version 4; the cell is empty here as well.
5. **Slide 4, "Shown today".** Three of the four issues carry the mark: ethics (slides 12 to 14), machine-generated error (18 to 20) and reproducing analysis (15 to 17).
6. **Slide 28.** The dates of the 2027 bootcamps, the priority deadline and the address dair-3.org/application/ are those of version 4. The two codes added on December 17 open the pre-workshop document of the data challenge and the 2026 curriculum on github.com, at the addresses the speaker gave. Scan the three QR codes once before the talk.
7. **Slide 12.** "Ethics" ("AI ethics" in version 4) is a section title in version 4. The speaker made it "Demo 1 of 3" on December 16, so it is drawn as slides 15 and 18 are and carries the mark "LIVE DEMO". If nothing runs live on one of the three, its mark should go.
8. **No longer on a slide.** The two polls on generative AI, both quotations of trainees, the plan for years 4 and 5 with "English and Spanish materials in year 5", and the 92% of the follow-up survey.
9. **Slide 22 (Jackson Heart Study).** Made from `JHS_Rigor_and_Reproducibility_Unit.pdf`. The four steps are shortened, and the second is headed "Data use agreement" where the file reads "Governance & Ethics". Confirm with the Jackson State colleagues. Eight steps, at the speaker's request of December 16: the three cards are revealed one at a time, and then the four steps. Slide 4 has no row for this unit, so it carries no mark "Shown today".
10. **Slides 10 and 21 (screenshots of ALICE).** The captions were drafted from what each screenshot shows; none is the speaker's wording. Three to look at: "Round 1: 6 substantive flaws, 2 minor" (slide 21, the summary line of the flow; the graph of that screenshot draws five critic nodes and the round lists three critics, so the caption gives no number of critics); "six named agents, each with its own provider and model" (slide 21; the screenshot of The Flaws of Others shows the settings of one agent only); and "names masked" on class performance (slide 10; masked in the screenshots as supplied). Slide 10 has seven steps and slide 21 has four, one for each view. The screenshots show the speaker's account and name.
11. **Slide 11 (screenshots of the data challenge).** The four captions were drafted from the pre-workshop document. The speaker asked for the screenshots "instead of the table with numbers": the board of nineteen counts is gone, and the plot of the same counts was kept as the last click. Say if the plot should leave too.
12. **Slide 1, the new QR code.** It encodes `https://dair3.github.io/DAIR3-Workshop/resources/DAIR3/nih-odss-2026-12/`, which shows the deck as of the last push to `main`. Scan it once before the talk.

Standing from earlier revisions:

13. **Slides 19 and 20.** They answered, in an earlier form, a comment of Jing Liu, who asked for examples of what trainees ask an LLM to do and what we guide them to do. Slide 20 keeps the four tasks of Unit 7 in one line. On slide 19 the factual, logical and structural examples are the NCHS examples of Unit 7, shortened; the normative example points to the data challenge. The inequality is drawn without a mathematics font; compare it once with the slide of the San Antonio talk.
14. **Slides 16 and 17.** Made from `johann_demo.md`. Confirm with the presenter whether the demonstration runs on these slides or on the slides of github.com/gjhunt/repro_course, which slide 15 links.
15. **Slide 6.** The three roles add to 98% in the base deck.
16. **Slide 11.** The nineteen counts of the plot are those of the San Antonio talk, whose notes say that they come from the ELEVATE workshop. If the answers of a DAIR³ cohort should be shown, replace the list `COUNTS` in `deck.js`. The closing sentence, "The dataset did not support the question, yet it was answered by humans and machines", was given by the speaker.
17. **Slide 8.** Examples 1 and 2 are illustrations drafted for this briefing and are labeled so on the slide. Example 3 is Unit 7, learning objective 2, word for word.
18. **Slide 10.** Seven steps since December 17: curricular coherence (a drawing), the map and the lesson content (screenshots), written assignments with assisted grading (a drawing), then class performance, metacognition and the originality trend (screenshots). The speaker placed the map after coherence and named the four other screenshots; the place of the step on written assignments, between the lesson content and class performance, was chosen in drafting. The two drawings follow the manuscript "From elenchus to explanation". The captions of the screenshots were drafted from what each one shows. The texts of the three steps that left the slide are in its notes.
19. **Slide 25.** The drawing shows the 456 abstracts as part of the 2,042 records, and the 96 studies as part of the 456.
20. **Demonstrations (slides 12, 15 and 18).** Each needs the presenter's name.
21. **Photograph of Marigold VanEseltine.** The file in the base deck is 80 pixels wide and is soft at the size of the team slide.
22. **QR codes.** Slides 1 and 29 encode `https://dair-3.org`; slide 1 also encodes the address of the deck itself; slide 28 encodes `https://dair-3.org/application/` and the addresses on github.com of the data challenge and of the curriculum (the two PDF files of this repository); slides 7 and 8 encode the address of AID-CIF, cited as arXiv:2612.00952. None was tested against the live sites.
23. **Palettes for color vision.** Checked by simulation only (see the kit's README).

## Tested

After the rebuild on version 4 (28 slides then) every state was rendered in Chrome and in WebKit 18.4 (the engine of Safari), with no console message in either, and the two sets of images were compared: the largest difference is on slide 6 (1.6% of the pixels, numbers caught mid-count and text one or two pixels apart), the slide of self-reported change follows (0.7%), and every other slide made or changed in that revision differs by 0.3% or less. The slides made in that revision were also rendered in the phone layout (WebKit, iPhone profile) and inspected. After the Jackson Heart Study was added (slide 22 now), that slide was rendered in Chrome, in WebKit (0.1% and 0.7% apart at its two steps) and in the phone layout. After the slide of screenshots was added (slide 21), the deck was walked forward and back by keyboard in Chrome (55 of 55 states reached; no console message; no request left the page), and the nine steps of slide 21 were rendered in Chrome and in WebKit (no difference above the threshold at any step) and in the phone layout, and inspected. The screenshots are WebP files, which Safari reads from version 14. After the cards and the steps of slide 22 were given one click each, the deck was walked again in Chrome (61 of 61 states reached; no console message) and the eight states of that slide were rendered and inspected in Chrome only. Slide 28, with its three QR codes, was rendered in Chrome, in WebKit and in the phone layout and inspected; its two new codes were not scanned. After the changes of December 17 (slides 1, 8, 10, 11 and 21) the deck was walked forward and back in Chrome (61 of 61 states reached; no console message; no request left the page), and every state of slides 1, 8, 10, 11, 21 and 22 was rendered in Chrome, in WebKit and in the phone layout, with no console message in any of them. Chrome and WebKit differ by 0.2% of the pixels on slide 1, by 0.1% or less on slides 8, 10, 11 and 21, and by 0.1% to 0.7% on slide 22. The frames of Chrome and nine frames of the phone layout were inspected. The return arrow of the drawing on written assignments (slide 10, step 4) had never been drawn, in this revision or before; it is drawn now. The new QR code of slide 1 was not scanned. Not run again: films of the animations with "Reduce Motion" on, tap, swipe, the overview, `?print`, and the three palettes for color vision on the new slides (they use the palette's own colors only). Not tested: a physical iPhone, and Safari older than 18.4. Before the talk, walk the deck once on the phone and the projector that will be used.

## Before this folder is committed

The repository is public. `assets/` and `index.html` contain the photographs of instructors and trainees taken from the base deck. Commit them only if those photographs may be published. They also contain nine screenshots (`assets/alice_*.webp`, slides 10 and 21) that show the speaker's name, lesson text of the bootcamp, the masked names of trainees with their rubric bands, and the costs of model calls.

## Assets

`tools/extract_assets.py` takes the photographs out of the first version of the base PDF by page and position (version 2 has other page numbers and no new photographs):

```
python -I tools/extract_assets.py "../DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" assets
```

That PDF is on the speaker's disk and not in the repository; the photographs it yields are already in `assets/`.

The screenshots of slides 10 and 21 (`alice_1_map.webp` to `alice_9_originality.webp`, numbered in the order in which the speaker supplied them; `alice_5_foo.webp` is the desktop tool The Flaws of Others) were supplied by the speaker on December 16, 2026 and are stored without loss, at their original size. Slide 10 shows numbers 1, 2, 7, 8 and 9; slide 21 shows numbers 3 to 6.

The four images of slide 11 (`challenge_1_chapters.webp`, `challenge_2_problem.webp`, `challenge_3_data.webp`, `challenge_4_program.webp`) reproduce the four screenshots that the speaker supplied on December 17, 2026. Three were rendered at 300 dpi from `data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf` (pages 9, 108 and 114 of the file), so that they stay sharp at the size of the slide. The lines of data were cut from `images/Excel.png`, the figure of that document, and enlarged three times; that picture is small, and the lines are soft on the slide.
