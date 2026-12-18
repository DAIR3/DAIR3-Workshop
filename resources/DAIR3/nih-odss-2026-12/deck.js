// DAIR3 briefing for NIH program officers and R25 training programs, December 2026.
//
// The running order and all the text. Every slide is a reusable module from resources/deck/modules.
// Base: "DAIR3 NIH presentation v2 Dec 2026.pptx-Ver4.pdf", the fourth version of the base deck, 19 slides. The base decks
// and the two source files named below stay on the speaker's disk, one folder up; since December 17, 2026 they are not in the repository.
// This deck follows its order and its wording. It differs from it in four ways, all decided by the speaker on December 15, 2026:
//   1. the slides on the design of the curriculum, on ALICE and on the Jackson Heart Study are kept (the base deck has none);
//   2. slide 3 has a fourth row, on cognitive engines: LLM accuracy and cognitive offloading as current issues;
//   3. the demonstration of the reproducible workflow comes before the one of generative AI, and each has slides of content;
//   4. the term "cognitive engines" stands where this deck's own text said "AI".
// Also one folder up: johann_demo.md (the reproducible workflow) and JHS_Rigor_and_Reproducibility_Unit.pdf (Unit 8,
// slide 22). The screenshots of ALICE (slides 10 and 21) and of the data challenge (slide 11) are in assets/. Two slides are adapted from the talk "The Flaws of Others" (UT Health San Antonio, December 2026).
// In the notes:
//   BASE   wording and numbers taken from the base deck (version 4 unless another version is named)
//   NEW    drafted for this candidate; the team has not seen it
//   CHECK  a statement to confirm before the talk
"use strict";
(() => {
  const D = DAIR3;
  // pdf: the copy that the arrow at the left of the eye downloads, made from the built page by deck/tools/pdf.mjs
  D.deck({ title: "DAIR3: NIH program officer briefing", pdf: "DAIR3-NIH-ODSS-2026-12.pdf" });
  // full reference: Gutiérrez (2026). AID-CIF: An AI-Enhanced Dynamic Curriculum Integration Framework for Agent-Mediated Education. arXiv:2612.00952
  const AIDCIF = "Gutiérrez (2026). AID-CIF. arXiv:2612.00952";
  const AIDCIF_QR = { url: "https://arxiv.org/abs/2612.00952", label: "arXiv:2612.00952" };
  // the program's site: on the first slide and on the last slide of the talk
  const SITE_QR = { url: "https://dair-3.org", label: "dair-3.org" };
  // this deck, as published from the repository: on the first slide, under the eye
  const DECK_URL = "https://dair3.github.io/DAIR3-Workshop/resources/DAIR3/nih-odss-2026-12/";

  // ------------------------------------------------------------------ opening
  D.use("title", {
    kicker: "NIH program officer briefing",
    by: "The DAIR^3^ team",
    award: "NIGMS research education award R25GM151182",
    photo: "photo_classroom",
    qr: SITE_QR,
    slides: { url: DECK_URL, text: "Follow this link to access the slides. Use the icon [eye] to set protanopia, deuteranopia or tritanopia color schemes." },
    notes:
      "Leave this slide up while the room settles. The name spells the mark: Data, AI, Intensive, Research give DAIR; Research, Rigor and Reproducibility are the three R's of the cube.\n\nBASE: title, award number, photograph. NEW: the QR code at the bottom left, which opens https://dair-3.org. NEW: the animation of the name. NEW: every slide carries, bottom right, the first seven characters of the SHA-256 hash of its own text. Change one word and the hash changes. It is a small demonstration of what Unit 5 teaches. NEW (December 17, 2026, at the speaker's request): the card at the top right, under the eye. Its QR code opens this deck at https://dair3.github.io/DAIR3-Workshop/resources/DAIR3/nih-odss-2026-12/ and its legend is the speaker's: the audience can follow the slides on a phone and choose a palette for protanopia, deuteranopia or tritanopia with the eye. NEW (December 17, 2026, at the speaker's request): the arrow at the left of the eye, on every slide, downloads the deck as a PDF (DAIR3-NIH-ODSS-2026-12.pdf, 44 pages).",
  });

  D.use("people", {
    id: "team", section: "The program", kicker: "Past and current instructors", title: "The team", noun: "instructors",
    people: [
      { name: "Jing Liu", org: "University of Michigan", role: "Joint PI", img: "team_liu" },
      { name: "Juan B. Gutiérrez", org: "UT San Antonio", role: "Joint PI", img: "team_gutierrez" },
      { name: "Kelly Psilidis", org: "University of Michigan", role: "Program manager", img: "team_psilidis" },
      { name: "Clifton Addison", org: "Jackson State University", img: "team_addison" },
      { name: "Yalanda Barner", org: "Jackson State University", img: "team_barner" },
      { name: "Johann Gagnon-Bartsch", org: "University of Michigan", img: "team_gagnon_bartsch" },
      { name: "Xiaosu (Frank) Hu", org: "University of Michigan", img: "team_hu" },
      { name: "Gregory Hunt", org: "William & Mary", img: "team_hunt" },
      { name: "H. V. Jagadish", org: "University of Michigan", img: "team_jagadish" },
      { name: "Brenda Jenkins", org: "Jackson State University", img: "team_jenkins" },
      { name: "Erin Kaleba", org: "University of Michigan", img: "team_kaleba" },
      { name: "Jodyn Platt", org: "University of Michigan", img: "team_platt" },
      { name: "Suraj Rampure", org: "University of Michigan", img: "team_rampure" },
      { name: "Arvind Rao", org: "University of Michigan", img: "team_rao" },
      { name: "Kerby Shedden", org: "University of Michigan", img: "team_shedden" },
      { name: "Marigold VanEseltine", org: "University of Michigan", img: "team_vaneseltine" },
    ],
    notes:
      "Sixteen past and current instructors from four institutions. Name the two PIs and the program manager; do not read the list.\n\nBASE: names, affiliations, roles and photographs. NEW: the two counts, computed from the list. CHECK: the photograph of Marigold VanEseltine is 80 pixels wide in the base deck and is soft at this size; a larger file would fix it.",
  });

  // ------------------------------------------------------------------ the program
  // Slide 3 of the base deck. It takes the place of three slides of the earlier candidate ("plan", "gap", "teams").
  // The fourth row is not in the base deck: the speaker asked for it on December 15, 2026.
  D.use("matrix", {
    id: "challenges", section: "The program", kicker: "The need",
    title: "R^3^ challenges that we see and *aim to address*",
    heads: ["What exists", "What is needed"], link: true, tones: ["quiet", "strong"],
    rows: [
      { cells: ["Guidelines for research rigor and reproducibility.", "Practices that researchers can implement."] },
      { cells: ["Rapidly advancing research methodologies.", "Researchers struggle to keep up, which creates new R^3^ issues and exacerbates existing ones."] },
      { cells: ["Training programs for students.", "Systematic training for the current workforce who shapes today’s research and tomorrow’s workforce."] },
      {
        at: 1, mark: true, grow: 2.2,
        cells: [
          {
            tag: "Current issues", text: "Cognitive engines (large language models and agents) in everyday research.",
            items: [["LLM accuracy", "No trained model has zero chance of error."], ["Cognitive offloading", "Researchers hand reasoning to the tool and check less."]],
          },
          { text: "Better use of *cognitive engines*:", chips: ["Verification", "Attribution", "Trust", "Veracity"] },
        ],
      },
    ],
    notes: [
      "Three challenges, each as what exists and what is needed. Guidelines for rigor and reproducibility exist; what is needed is practices that researchers can implement. Research methodologies advance rapidly; researchers struggle to keep up, and that creates new R-cubed issues and makes existing ones worse. Training programs exist for students; what is needed is systematic training for the current workforce, the people who shape today's research and tomorrow's workforce. That is the place of DAIR-3: teams of faculty and research staff.\n\nBASE: the title, the two headings and the three rows (slide 3). CHECK: the second row reads in the base deck \"Researchers struggling to keep up, which creates new R3 issues and exacerbating existing ones\"; the verbs are corrected here. This slide replaces three slides of the earlier candidate: the agenda, \"What gaps we aim to fill\" and \"Why train teams of current researchers\".",
      "Click. The current issue. Cognitive engines, that is, large language models and agents, are now part of everyday research. Two issues come with them. LLM accuracy: no trained model has zero chance of error; the third demonstration shows why. Cognitive offloading: researchers hand reasoning to the tool and check less. What is needed is better use of cognitive engines, and four words name it: verification, attribution, trust and veracity. They return in the third demonstration and in the discussion.\n\nNEW: this row, at the speaker's request of December 15, 2026 (\"Add LLM accuracy and cognitive offloading as current issue\"; \"better use of cognitive engines\"; \"verification, attribution, trust & veracity\"). The term \"cognitive engines\" is the speaker's; it stands in place of \"AI\" in the text that this deck adds. CHECK: the gloss in parentheses and the two one-line descriptions were drafted for this deck. The first is the title of the slide on the inequality; the second has no source yet.",
    ],
  });

  // Slide 4 of the base deck. It takes the place of the slide of eight units.
  D.use("matrix", {
    id: "issues", section: "The program", kicker: "The curriculum",
    title: "R^3^ issues in our curriculum, and *what we address*",
    heads: ["R³ issue", "What we address"], labelWidth: 520, size: 31,
    rows: [
      { label: "Using and sharing data ethically", tag: "Shown today", cells: ["Data representation and missingness, appropriate consent, potential harms of a study. Data sharing terms and approaches."] },
      { label: "Whether the analysis supports the claim", cells: ["Pre-define the population, comparison and analysis. Justify predictors and report model performance. Check what each study measured before pooling results."] },
      { label: "Catching machine-generated error", tag: "Shown today", cells: ["Check claims against sources and test code. Record what the model or agent produced and what a researcher verified."] },
      { label: "Reproducing analysis", tag: "Shown today", cells: ["Document data sources and variable definitions. Save all components of a workflow and the environment for reproduction."] },
    ],
    notes:
      "Four issues of rigor and reproducibility, and what the curriculum does about each. Using and sharing data ethically: representation and missingness, appropriate consent, the potential harms of a study, and the terms and approaches of data sharing. Whether the analysis supports the claim: pre-define the population, the comparison and the analysis; justify predictors and report model performance; check what each study measured before pooling results. Catching machine-generated error: check claims against sources and test code; record what the model or agent produced and what a researcher verified. That last sentence is verification and attribution. Reproducing analysis: document data sources and variable definitions; save every component of the workflow and the environment. Three of the four are shown today, in the three demonstrations.\n\nBASE: the two headings, the four issues and the four texts (slide 4). CHECK: two issues are corrected in spelling: \"Whether the analysis support the claim\" and \"Catching machine generated error\" in the base deck. NEW: the three marks \"Shown today\", which answer Jing Liu's earlier request to highlight what the demonstrations show. This slide replaces the slide of eight units and three years; the Jackson Heart Study unit has its own slide after the demonstrations.",
  });

  D.use("stages", {
    id: "components", section: "The program", kicker: "How we train", title: "Training components",
    stages: [
      { when: "Before the bootcamp", head: "Preparation", text: "Trainees complete the environment setup and a data challenge." },
      { when: "Six-day bootcamp", head: "Intensive learning", text: "Teams work through hands-on exercises. Each trainee leaves with an implementation plan." },
      { when: "Year after the bootcamp", head: "Implementation", text: "Trainees work on a research or teaching project with a mentor, then share methods at home." },
    ],
    notes: [
      "Three components: preparation, intensive learning, implementation. Before the bootcamp, trainees set up their computing environment and complete a data challenge, so that everyone arrives with working tools and having touched the same data.\n\nBASE: all text on this slide, except \"the environment setup\", added by the speaker on December 15, 2026.",
      "Click. Six days in person. Teams work through hands-on exercises, and each trainee leaves with an implementation plan.",
      "Click. Then a year with a mentor, on a research or teaching project, and the methods go home with them.",
    ],
  });

  D.use("snapshot", {
    id: "reach", section: "The program", kicker: "Reach and participants", title: "*225 trainees* in 2024–2026",
    cohorts: { cap: "Trainees by year", unit: "One dot is one trainee", groups: [{ label: "2024", n: 67 }, { label: "2025", n: 69 }, { label: "2026", n: 89 }] },
    stat: { num: 58, text: "institutions represented" },
    roles: { cap: "Professional roles", rows: [{ label: "Faculty", pct: 36 }, { label: "Staff", pct: 22 }, { label: "Postdocs and graduate students", pct: 40 }] },
    hero: { num: 89, suf: "%", text: "of trainees were at *public research universities*", parts: [{ pct: 89 }, { pct: 10, label: "at private research universities" }, { pct: 1, label: "at liberal arts colleges" }] },
    areas: {
      cap: "Primary research area",
      rows: [{ label: "Clinical or healthcare research", pct: 35 }, { label: "Population / epidemiology", pct: 23 }, { label: "Omics", pct: 16 }, { label: "Molecular / cellular research", pct: 8 }, { label: "Physiology", pct: 8 }, { label: "Other", pct: 10, quiet: true }],
    },
    note: "Primary research areas span the entire range of biomedical research, *from omics to epidemiology*.",
    notes:
      "The trainees in numbers; everything arrives at once, so speak over it. 225 trainees in three years: 67, 69 and 89, from 58 institutions. By role: faculty 36 percent, staff 22 percent, postdocs and graduate students 40 percent. That is the team model: the people who design studies and the people who run them. The number to dwell on: 89 percent were at public research universities; the others were at private research universities and liberal arts colleges. Primary research areas span the entire range of biomedical research, from omics to epidemiology.\n\nBASE: the title, the three roles with their percentages, the 89 percent and the sentence on research areas (slide 6), which reads there \"Primary research area span the entire range of biomedical research from -omics research to epidemiology\". CHECK: version 4 does not carry four things that stand here from versions 2 and 3: the three cohorts (67 + 69 + 89 = 225), the 58 institutions (version 4: \"more than 50 institutions\"), the 10 and 1 percent of the other institutions, and the six percentages of research areas. Remove any of them if the team dropped it on purpose. CHECK: the three roles add to 98 percent. Not here: the photograph of slide 6 of the base deck, and the implementation projects, which now have their own slide after the demonstrations.",
  });

  // ------------------------------------------------------------------ pedagogy: the design of the curriculum
  // Four slides that the base deck does not have. The speaker chose to keep them (December 15, 2026).
  D.use("alignment", {
    id: "three", section: "Curriculum design", kicker: "How the curriculum is designed",
    title: "Every lesson states *three things*. They must describe the same course.",
    qr: AIDCIF_QR,
    localLabel: "In DAIR³:",
    nodes: [
      { name: "Outcomes", sub: "what the trainee will be able to do", def: "A performance that can be observed, on stated content, under stated conditions, to a stated standard.", local: "Learning objectives" },
      { name: "Tasks", sub: "what makes the performance visible", def: "Each task elicits the stated performance under the stated conditions.", local: "Assessment instrument" },
      { name: "Criteria", sub: "how the evidence is judged", def: "The properties of a response that are judged, and the standard that they must meet.", local: "Evaluation rubric" },
    ],
    center: ["One course", "Three\ncourses"],
    failHead: "Four ways the three stop agreeing",
    failures: [
      { name: "Orphan outcome", text: "Stated and never assessed." },
      { name: "Undeclared outcome", text: "Assessed and never stated." },
      { name: "Level mismatch", text: "The outcome asks for reasoning. The task can be solved by recall." },
      { name: "Weight mismatch", text: "The assessment emphasizes what instruction did not." },
    ],
    source: AIDCIF + ". After Mager (1962), Biggs (1996), Wiggins and McTighe (2005).",
    notes: [
      "This is the theory under the curriculum. Every lesson states three things. Outcomes: what the trainee will be able to do. Tasks: what makes that performance visible. Criteria: how the evidence is judged.\n\nNEW: this slide. Source: AID-CIF, section \"Implementation considerations: the curriculum specification\" (outcomes, tasks and evaluative criteria). The definitions are shortened from that section. NEW: the QR code, top right, opens the paper at https://arxiv.org/abs/2612.00952.",
      "Click. When the three agree, they describe one course. In the DAIR-3 curriculum document they are the learning objectives, the assessment instrument and the evaluation rubric of each lesson. Constructive alignment is an old idea: Mager, Biggs, Wiggins and McTighe. What is new is that an agent has to be given it in writing.\n\nCHECK: \"Learning objectives, Assessment instrument, Evaluation rubric\" are the headings of the 2026 curriculum document; every unit has all three.",
      "Click. Four ways the three stop agreeing. An outcome that is stated and never assessed. An outcome that is assessed and never stated. An outcome that asks for reasoning, with a task that can be solved by recall. An assessment that emphasizes what instruction did not. Each one is a relation between documents, so each one can be audited.\n\nNEW. Source: AID-CIF, table \"Failures of alignment\" (four of its six rows, shortened).",
    ],
  });

  D.use("rewrites", {
    id: "slo", section: "Curriculum design", kicker: "Learning outcomes",
    title: "An outcome that can be observed has *four parts*",
    title2: "LLM tutors are deployed to assist learning. *They need structure.*",
    qr: AIDCIF_QR,
    weakLabel: "As often written", strongLabel: "Rewritten",
    parts: [
      { name: "Verb", def: "A response that a scorer can point to." },
      { name: "Content", def: "The boundary of the outcome." },
      { name: "Conditions", def: "What is given, and what is allowed." },
      { name: "Criterion", def: "What counts as adequate." },
    ],
    examples: [
      {
        weak: "Understand reproducible workflows.", weakVerb: "Understand",
        strong: [["k", "Given a colleague’s analysis repository,"], ["", " "], ["v", "rebuild"], ["", " "], ["c", "its computational environment"], ["", " and "], ["v", "rerun"], ["", " "], ["c", "the pipeline"], ["", " "], ["s", "so that every reported number matches the original."]],
        origin: "Illustration drafted for this briefing",
      },
      {
        weak: "Be aware of ethical issues in data science.", weakVerb: "Be aware of",
        strong: [["k", "Given a study proposal that uses county-level vital statistics,"], ["", " "], ["v", "identify"], ["", " "], ["c", "ethical concerns in the secondary use of the data"], ["", ": "], ["s", "at least three, each with the stakeholders that it affects."]],
        origin: "Illustration drafted for this briefing",
      },
      {
        weak: "Appreciate the limits of large language models.", weakVerb: "Appreciate",
        strong: [["v", "Apply"], ["", " "], ["c", "the four-type invalidation taxonomy (factual, logical, normative, and structural)"], ["", " "], ["k", "to concrete scenarios involving the NCHS vital statistics database,"], ["", " and "], ["v", "identify"], ["", " "], ["c", "the appropriate verification strategy"], ["", " "], ["s", "for each type."]],
        origin: "DAIR³ 2026 curriculum, Unit 7",
      },
    ],
    notes: [
      "Three outcomes as they are often written: understand reproducible workflows, be aware of ethical issues in data science, appreciate the limits of large language models. Every syllabus has them. Ask the room: how would you know that a trainee has it? An outcome that can be observed has four parts; they are named at the click.\n\nNEW: this slide. Source: AID-CIF, section \"Learning outcomes\": an outcome that an agent can serve has an observable verb, specific content, the conditions of performance and a criterion of success. The QR code, top right, opens the paper. Changed on December 15, 2026 at the speaker's request: the three examples stand side by side and the slide has two steps; the earlier candidate examined them one at a time, in seven steps, with the stamps \"Not observable\" and \"Not measurable\". Changed on December 17, 2026 at the speaker's request: the title stands on one line, and the band of the four parts arrives at the click, with the rewrites.",
      "Click. The second line of the title says why this matters now: LLM tutors are deployed to assist learning, and they need structure. The three outcomes, rewritten; the colors are the four parts, named in the band under the list: a verb with a response that a scorer can point to, content with a boundary, conditions, and a criterion. A caution from the paper: no verb is banned. The defect is a process with no stated response. Given a colleague's repository, the condition. Rebuild and rerun, verbs with a visible response. The environment and the pipeline, the content. Every reported number matches, the criterion. Now two instructors would grade the same work the same way. The second: given a study proposal that uses county-level vital statistics, identify at least three ethical concerns in the secondary use of the data, each with the stakeholders it affects. The third is in the 2026 curriculum as written, Unit 7; it comes back in the third demonstration.\n\nNEW and CHECK: the first two rewrites are illustrations drafted for this briefing; they are not in the curriculum document. The second follows the assessment instrument of Unit 1 (\"Identify at least three ethical concerns when projecting underweight newborns and infant mortality by county\"). BASE of the third: curriculum/unit7_LLMs.tex, learning objective 2, word for word. CHECK: the assignment of its phrases to the four parts was made in drafting. \"For each type\" is marked as the criterion; the rubric of the unit carries the rest of the standard. NEW (December 17, 2026): the second line of the title is the speaker's sentence (\"LLMs tutors are deployed to assist learning. They need structure.\"), with \"LLM tutors\" for \"LLMs tutors\".",
    ],
  });

  D.use("admissible", {
    id: "admissible", section: "Curriculum design", kicker: "Why it matters now",
    title: "Cognitive engines personalize. The specification keeps every path *inside the course*.",
    states: [
      { tag: "Without a specification", head: "As many curricula as learners", text: "An agent that is given a vague outcome must invent the missing parts." },
      { tag: "With a specification", head: "Paths differ. Every path stays admissible.", text: "Examples, language, order and pace can vary. The outcome, its conditions and its criterion do not." },
    ],
    labels: { start: "Lesson", end: "Outcome", set: "Admissible set" },
    source: AIDCIF,
    notes: [
      "Why this matters now. A human instructor carries much of a course in their head. A tutor built on a cognitive engine composes its answer at the moment of use, from a model trained without reference to the course. Give it a vague outcome and every learner gets a different course.\n\nNEW: this slide. Source: AID-CIF, sections \"Structural coherence as an invariant\" and \"Learning outcomes\". The drawing is a schematic of the admissible set; it shows no data.",
      "Click. With a specification, personalization is still free to vary examples, language, order and pace. What it cannot do is leave the course. This is the condition for taking DAIR-3 online with the support of cognitive engines, and it is the reason we revised the outcomes before building the virtual course.\n\nRemoved from the slide on December 15, 2026 at the speaker's request, for the voice if wanted: \"An agent given that sentence must invent the missing parts, each invention being a curricular decision made without authority.\" (AID-CIF, section \"Learning outcomes\", word for word).",
    ],
  });

  // Since December 17, 2026, at the speaker's request: curricular coherence stays, the capabilities 2, 4 and 5 of the earlier
  // slide leave, and five screenshots of ALICE come over from slide 21 (map, lesson content, class performance, metacognition,
  // originality trend). The slide uses the module "screens"; its first and fourth steps are drawings.
  D.use("screens", {
    id: "alice", section: "ALICE", kicker: "Interactive system · Adaptive Learning Intelligence via Cognitive Engines",
    title: "In ALICE, the specification becomes *daily practice*",
    col: 640, kickerWide: true,
    items: [
      { name: "Curricular coherence", art: "coherence", text: "Every lesson states its learning outcomes, one or several. Every assessment item attaches to one of them and has a banded rubric." },
      { name: "Map", img: "alice_1_map", text: "The bootcamp as one map of lessons. The route into Unit 7 starts at the ethics lessons of Unit 1." },
      { name: "Lesson content", img: "alice_2_lesson", text: "Lesson 7.1, The Ethics of AI Agents: one hour in four blocks, and a governance protocol that each team writes." },
      { name: "Written assignments with assisted grading", art: "grading", text: "Trainees submit written work. A cognitive engine proposes a score, a rubric band and feedback. The instructor confirms or amends." },
      { name: "Class performance", img: "alice_7_class", text: "Rubric bands by trainee and lesson, names masked. An empty cell means that the work has not been assessed yet." },
      { name: "Metacognition", img: "alice_8_metacognition", text: "One trainee’s responses and the course corpus on the same sphere. Their overlap gives a learning score." },
      { name: "Originality trend", img: "alice_9_originality", text: "Each turn after an agent’s reply, scored from 0 (the trainee echoed the agent) to 1 (the trainee wrote independently)." },
    ],
    notes: [
      "ALICE is the platform where trainees meet the curriculum. Seven views of it, one click each. First, coherence: every lesson states its learning outcomes, and a lesson can have several. Every assessment item attaches to one specific outcome, and every item has a banded rubric. The triangle of three slides ago is built into the platform.\n\nNEW: this slide; the base deck has only the title \"Interactive system: ALICE\". Sources: the speaker's list of five capabilities; for this step, the manuscript \"From elenchus to explanation\", section \"The alignment chain\" (\"every assessment item attaches to a specific SLO. The lesson at large is too coarse an attachment\"). The drawing shows one lesson with three outcomes and five items as an example; the speaker stated on December 14, 2026 that a lesson can have several outcomes. The expansion of the name, Adaptive Learning Intelligence via Cognitive Engines, was given by the speaker.\n\nChanged on December 17, 2026 at the speaker's request: curricular coherence stays; the map, the lesson content, class performance, metacognition and the originality trend come over from slide 21 as screenshots; the earlier steps 2, 4 and 5 leave. Removed from the slide, for the voice if wanted: \"Verification by several agents. In learner mode, critics check each reply of the tutor against the outcomes of the lesson. In researcher mode, independent agents examine a draft before it is used.\" (slide 21 shows it on screen); \"Measures of metacognition. Each trainee is compared with the cohort, for one lesson or for the whole course.\"; \"Visual maps and agile navigation. The course is a map. A trainee sees where they are and reaches any lesson in one step.\" CHECK: the order. The speaker placed the map after coherence and named the four other screenshots; the place of the step on written assignments, between the lesson content and class performance, was chosen in drafting.",
      "Click. The map: every unit of the bootcamp is a path on one map, and a trainee reaches any lesson from it. The highlighted route goes from Unit 1 (1.1 What are Ethics?, 1.2 RCR in the Context of Biomedical Data Science) into Unit 7 and its three lessons: 7.1 The Ethics of AI Agents, 7.2 AI Agents for Technical Tasks, 7.3 AI Agents for Grant Review and Manuscript Preparation.\n\nNEW (December 16, 2026): the speaker supplied the screenshots of ALICE; the captions on the slide were drafted from what each screenshot shows. CHECK: every caption. The screenshots show the speaker's own account in researcher mode; the names of trainees are masked in the screenshots as supplied.",
      "Click. The content of one lesson, 7.1, The Ethics of AI Agents: one hour (50 minutes of instruction, 10 minutes of protocol construction), four instructional blocks, and the product: a Research AI Governance Protocol that governs the team's own use of LLM tools in the lessons that follow. Its second block is the taxonomy of invalidation, which returns in the third demonstration.",
      "Click. Written assignments. The trainee submits; the work is sealed; a cognitive engine proposes a score, a rubric band and feedback for each item; the instructor confirms or amends, and closes the round. A resubmission opens a new round.\n\nSource: \"From elenchus to explanation\", section \"The evidence workflow\". This step is a drawing; the speaker supplied no screenshot of it.",
      "Click. The instructor's side. Class performance: one row for each trainee, one column for each lesson, darker for a higher rubric band. The page states its own limits: these are summaries of rubric bands and not grades, and an empty cell means that the work has not been assessed; it is never a zero. On this screen, 456 of 5,130 trainee and lesson pairs are assessed.\n\nCHECK: the figures are those of the screenshot (all sections); say which cohort they describe.",
      "Click. Metacognition for one trainee: their responses across the platform and the course corpus are projected onto the same sphere, and the overlap gives a learning score (0.618 against the DAIR-3 Bootcamp corpus in this screenshot). The panel separates mastery, gaps in knowledge, and thinking outside the corpus.",
      "Click. The originality trend: each point is one turn of the trainee after a turn of the agent, scored from 0 (echo: the trainee copied the agent) to 1 (novel: the trainee wrote independently), from a blend of semantic distance and word overlap. It is a measure of cognitive offloading, turn by turn, for the instructor and for the trainee. The third demonstration returns to the platform, with the agent of a lesson and the record behind its reply.",
    ],
  });

  // ------------------------------------------------------------------ hands-on activities
  // Slide 7 of the base deck, a placeholder there ("Hands-on activities throughout the summer school. Example: Texas birth rate
  // data: showcasing the complexity of seemingly simple data"). The answers are adapted from the talk "The Flaws of Others"
  // (UT Health San Antonio, December 2026), slides "nineteen" and "spread"; the counts are in the order of that talk.
  const COUNTS = ["112,565", "113,310", "29,124", "112,565", "112,565", "95,708", "112,565 or 43,453", "112,565", "180,103", "1,387", "1,800,103", "112,565", "34,267", "6", "6", "113,310", "112,565", "113,310", "108,770"];

  D.use("answers", {
    id: "answers", section: "Hands-on", kicker: "Hands-on activities throughout the summer school · example: Texas birth rate data",
    title: "Why is reproducibility *so hard?*",
    // Four screenshots of the pre-workshop materials (data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf), in place of the board
    // of nineteen counts, at the speaker's request of December 17, 2026. The plot of the counts stays, at the last click.
    shots: [
      { name: "Pre-workshop materials", img: "challenge_1_chapters", text: "Eleven optional chapters, sent before the bootcamp. The data challenge, Chapters 9 and 10, builds on the first four." },
      { name: "The data challenge", img: "challenge_2_problem", text: "Each team acts as a consultancy to a planning commission for the State of Texas, which is budgeting State services for 2030." },
      { name: "The data", img: "challenge_3_data", text: "Birth records of 1969 from the National Center for Health Statistics, as a flat file: each record is one line of characters, read with a data dictionary." },
      { name: "A program to explore it", img: "challenge_4_program", join: true, text: "Six lines of Python that count records. The conditions are left to the trainee." },
    ],
    label: "The question, sent before the bootcamp",
    question: "How many live births occurred in Texas in 1969 to mothers residing in Texas?",
    answers: COUNTS, modal: "112,565", decades: 7,
    range: "Range: 6 to 1,800,103", ratio: "about 300,000×",
    close: {
      head: "The dataset did not support the question, yet it was answered *by humans and machines*.",
      text: "No field of the file says “live birth”, and “residing in Texas” has three readings in the data dictionary.",
    },
    notes: [
      "Before the bootcamp every participant receives optional materials: eleven chapters, from the setup of the computing environment to the data challenge. The drawing is their own map of dependencies. A solid arrow is a hard dependency: the data challenge, Chapter 9, and its analysis activities, Chapter 10, need the first four chapters, up to Python environments.\n\nBASE: slide 7 of version 4, a placeholder there: \"Hands-on activities throughout the summer school. Example: Texas birth rate data: showcasing the complexity of seemingly simple data\". The kicker follows it; the title is the speaker's. NEW (December 17, 2026, at the speaker's request): four screenshots in place of the board of nineteen counts, in the speaker's order: the structure of the optional pre-workshop materials, the description of the data challenge, the data, and the program to explore it. Three are rendered from data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf (pages 9, 108 and 114 of the file), at a higher resolution than the screenshots supplied and with the same content; the lines of data are cut from images/Excel.png, the figure of that document. The captions were drafted from the document. CHECK: every caption.",
      "Click. The challenge, as the trainees read it. Your team is part of a consultancy supporting a planning commission for the State of Texas, which is planning budgetary requirements for State services in 2030. The commission asks for projections of underweight newborns by county, projections of newborn mortality by county, the socioeconomic factors associated with both outcomes, and a comparison to other states. The product is an executive report with a technical appendix.\n\nSource: the same file, section 9.1, \"Problem Description\".",
      "Click. The data. Since 1969, births recorded in the United States are available as digital records from the National Center for Health Statistics. The file for 1969 is about 380 megabytes: a flat file, where every line is a continuous chain of characters, and a data dictionary gives the columns where each variable begins and ends. More than 100 variables are recorded. Simple to look at, and that is the point of the example: seemingly simple data.\n\nSource: the same file, section 10.1, \"A single year of vital statistics\". The screenshot is the preview of US1969.dat in the figure of that section.",
      "Click. And the program that the materials offer to start with: six lines of Python that open the file and count the lines that meet a condition. The condition is left open, and that is where the decisions are. With it comes the first question, on the next click.\n\nSource: the same file, section 10.1. In the materials this section asks the trainees to use no form of AI for the analysis tasks; the reason is explained in the first hour of the bootcamp.",
      "Click. The question: how many live births occurred in Texas in 1969 to mothers residing in Texas? In the first hour of the bootcamp the participants find all the answers side by side. Every answer has its place on one axis, logarithmic, from one to ten million. Each dot is an analyst; everyone opened the same file, with the same data dictionary. Seven agree on 112,565; the tower is that answer and its near neighbors. Two analysts reported six births in Texas in 1969. The range is 6 to 1,800,103: a ratio of about 300,000. Eleven different answers to one question about one file. Why so many? The dataset did not support the question, yet it was answered by humans and machines. The file has no flag for a live birth; it is the absence of certain mortality indicators, which were encoded differently across years. And \"residing in Texas\" has three readings: the resident flag, the place-of-residence field and the reporting-area field. Three readings, three counts. Nobody wrote back that the question needed a decision before it could be answered, and a count that does not state its decisions cannot be reproduced. The bootcamp starts here: in Unit 7 each team returns to this count and delivers annotated code that explains each decision.\n\nADAPTED from the talk \"The Flaws of Others\" (UT Health San Antonio, December 2026), slides \"nineteen\" and \"spread\": the question, the nineteen counts, the plot, the range and the ratio. The question is item R3 of data_challenge/Assessment.tex, and Unit 7, Block B, returns to it; the materials word it \"from mothers residing in Texas\". Eleven counts the distinct values, the second number of the analyst who reported two (43,453, the hollow dot) included. The sentence on the band was given by the speaker on December 15, 2026. NEW: the line under it, shortened from the two reasons of the earlier candidate (source: the notes of the San Antonio talk, and curriculum/unit7_LLMs.tex, Block B). Since December 17, 2026 the nineteen counts are no longer shown as a board of tiles; they stand on the plot only, and the dots drop onto the axis.\n\nCHECK: the speaker asked for the screenshots \"instead of the table with numbers\"; the plot was kept as the last click. Say if it should leave too. CHECK: the source of the nineteen counts. The notes of the San Antonio talk say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). If the plot should show the answers of a DAIR-3 cohort, replace the list COUNTS in deck.js. CHECK: the DAIR-3 curriculum speaks of \"different correct implementations\" and of \"the most defensible interpretation\"; the band says that the dataset did not support the question.",
    ],
  });

  // ------------------------------------------------------------------ Ethics
  D.use("demo", {
    id: "ethics", section: "Demonstrations", n: 1, of: 3, title: "Ethics",
    lead: "Unit 1 · Responsible conduct and ethics",
    notes: "The first of the three demonstrations, and the first of the three parts of the curriculum shown today. Two slides follow: what trainees bring to the ethics sessions, and the three questions that the sessions build on.\n\nBASE: the title (slide 8), which reads \"AI ethics\" there; the speaker shortened it to \"Ethics\" on December 16, 2026. It is a section title in the base deck. On December 16, 2026 the speaker made it \"Demo 1 of 3\", so it is drawn as the two other demonstration slides are, with the mark \"LIVE DEMO\". NEW: the line that names the unit.",
  });

  D.use("cloud", {
    id: "ethics-words", section: "Demonstrations", kicker: "Demo 1 · Ethics · where trainees start",
    title: "How trainees thought about *ethics*",
    question: "What comes to mind when you think about ethics in data science?",
    rows: [
      [["Privacy", 3], ["IRB", 2], ["Confidentiality", 2]],
      [["Reproducibility", 2], ["Truth and honesty", 2], ["Transparency", 2]],
      [["Protecting patient data", 2], ["Integrity", 1], ["Security", 1], ["Fairness", 1]],
      [["Beneficence", 1], ["Safety", 1], ["Reliability", 1], ["Informed consent", 1], ["Health equity", 1]],
    ],
    source: "Slido word cloud from two sessions: Ann Arbor (May 18, 2026, 45 participants) and San Antonio (June 8, 2026, 27 participants).",
    notes: "At the start of the ethics session we ask one question: what comes to mind when you think about ethics in data science? The words arrive from the least frequent to the most frequent. Fairness, beneficence and health equity are there, in small type. The largest word is privacy, with IRB, confidentiality and protecting patient data around it. Trainees arrive thinking about privacy and compliance.\n\nBASE: the title (slide 9 of version 4; versions 2 and 3 read \"Trainees arrive thinking about privacy and compliance\"), the question, the fifteen words, their three sizes, their rows and the source line. NEW: the order in which the words arrive, and the shape of the tiles.",
  });

  D.use("questions", {
    id: "ethics-questions", section: "Demonstrations", kicker: "Demo 1 · Ethics · the sessions",
    title: "We translate these concepts into *concrete practices*",
    from: "Ethics of Biomedical Data Science (Ann Arbor, May 2026) and Responsible Conduct of Research with AI (San Antonio, June 2026)",
    items: [
      { q: "How do core bioethical principles apply?", points: ["Autonomy, beneficence, nonmaleficence and justice", "Consent, privacy and secondary use of data", "Cases: the Havasupai, Henrietta Lacks, and the DAIR^3^ challenge with Texas birth data"] },
      { q: "How do principles expand in a sociotechnical systems framework?", points: ["Links among people, institutions and technology", "Effects on individuals and on populations", "Who the data represent, and who is left out"] },
      { q: "How are principles put into practice through governance?", points: ["Organizational, state and federal policy", "Community engagement and anticipatory governance", "Trainees draft a governance framework for public health data"] },
    ],
    once: true,
    notes:
      "The two ethics sessions of 2026 build on three questions; they arrive together. First: how do the core bioethical principles apply? Autonomy, beneficence, nonmaleficence and justice; consent, privacy and the secondary use of data. The cases are the Havasupai, Henrietta Lacks, and our own data challenge with Texas birth data. Second: how do the principles expand in a sociotechnical systems framework? The links among people, institutions and technology; effects on individuals and on populations; who the data represent, and who is left out. Third: how are principles put into practice through governance? Organizational, state and federal policy; community engagement and anticipatory governance. And the trainees draft a governance framework for public health data.\n\nBASE: all text on this slide. The third point of the first question reads in the base deck: \"Cases: the Havasupai, Henrietta Lacks, DAIR3 Challenge: using Texas birthrate data\". One step since December 15, 2026, at the speaker's request (it had a step for each question).",
  });

  // ------------------------------------------------------------------ demonstrations
  // The base deck has "Demo: generative AI" before "Demo: reproducible workflow". The speaker keeps the order below.
  D.use("demo", {
    id: "demo-repro", section: "Demonstrations", n: 2, of: 3, title: "Reproducible workflow",
    lead: "Unit 5 · Reproducible workflows",
    links: [{ label: "Full set of slides:", url: "https://github.com/gjhunt/repro_course" }, { label: "For today:", url: "https://github.com/gjhunt/repro_course/blob/main/slides/00_goals.pdf" }],
    notes: "The second demonstration. This slide stays up while it runs. The two links open in the browser. The two slides that follow hold its content.\n\nBASE: the title and the two links (slide 12). CHECK: the base deck has this demonstration after \"Demo: generative AI\"; the speaker keeps it first (December 15, 2026).",
  });

  // The content of the second demonstration, from ../johann_demo.md ("Everyday Reproducibility": reproducibility and its goals).
  D.use("honeycomb", {
    id: "repro-goals", section: "Demonstrations", kicker: "Demo 2 · Reproducible workflow · what are we really trying to achieve?",
    title: "Reproducibility has *multiple distinct goals*", backLabel: "GOAL",
    units: [
      { name: "Exactly reproducible", does: "The code produces every plot, table and number in the paper, from the most original data." },
      { name: "User friendly", does: "Easy to access, install and run, with minimal disruption to the user’s system." },
      { name: "Transparent", does: "Easy to inspect, understand and modify. Key analytical choices are highlighted." },
      { name: "Reusable", does: "Portable and modular, so that others may build upon the project." },
      { name: "Archived", does: "In file and physical formats suitable for long-term preservation." },
      { name: "Version controlled", does: "This aids transparency. Ultimately, it is most valuable for you." },
    ],
    side: {
      note: "Our focus: *computational reproducibility*",
      close: "These are distinct goals.\nThey pose\n*distinct challenges*.",
    },
    notes: [
      "The opening of the unit on reproducible workflows. To say, since it is no longer on the slide: reproducibility is one of several words that start with R (replicability, repeatability, robustness, rigor). Our focus is computational reproducibility. Then the question of the unit: what are we really trying to achieve? Multiple goals, six of them here: exactly reproducible, user friendly, transparent, reusable, archived, version controlled.\n\nNEW: this slide, made on December 15, 2026 from johann_demo.md (\"Everyday Reproducibility\", sections \"Reproducibility...\" and \"Goals\"), so that the content of the demonstration is in the deck. The focus and the six goals are from that file, in its order. On December 16, 2026 the speaker changed \"six\" to \"multiple\" in the title and removed the column \"Words that start with R\" (the five words of that file); the line on the focus and the closing band stay. CHECK: with the presenter, whether the demonstration uses these slides or the slides at github.com/gjhunt/repro_course.",
      "Click. Each goal turned over, with what it asks of a project. Exactly reproducible: all the code from the most original data to the final results, producing the plots, tables and numbers of the paper, with dependencies and random seeds specified. User friendly: minimal effort to install and run. Transparent: organized and documented, with the key analytical choices highlighted. Reusable: portable and modular. Archived: in formats suitable for long-term preservation. Version controlled: it aids transparency, and it is most valuable for you. These are distinct goals, and they pose distinct challenges.\n\nSource: johann_demo.md, one section for each goal; each back is shortened from its section. \"These are distinct goals. They pose distinct challenges.\" is from the file.",
    ],
  });

  D.use("discuss", {
    id: "repro-everyday", section: "Demonstrations", kicker: "Demo 2 · Reproducible workflow · the focus of the unit",
    title: "Start with *everyday reproducibility*",
    head: "Most of these goals are readily achievable for *everyday projects*.",
    listCap: "The harder challenges",
    list: ["Restricted-access datasets", "Massive datasets", "Proprietary software", "Highly computationally intensive code"],
    panelCap: "Discussion · try it with your own team",
    questions: [
      "Which reproducibility goals have you attempted on a project? Which do you regularly strive for?",
      "What challenges have you run into?",
      "Any interesting or notable experiences?",
      "What lessons have you learned?",
      "What tools do you find helpful?",
    ],
    notes: [
      "The focus of the unit is everyday reproducibility: most of these goals are readily achievable for everyday projects. The harder challenges are named and set aside: restricted-access datasets, massive datasets, proprietary software, and highly computationally intensive code.\n\nNEW: this slide, from johann_demo.md, section \"Focus: Everyday reproducibility\". The title was drafted for this deck.",
      "Click. The unit opens with a discussion, and the same five questions work in any research group. Which goals have you attempted, and which do you regularly strive for? What challenges have you run into? Any notable experiences? What lessons have you learned? What tools do you find helpful? Put one or two to the room.\n\nSource: johann_demo.md, section \"Discussion\", word for word except \"interesting or notable\" for \"interesting / notable\". NEW: the label \"try it with your own team\", after the request of ODSS for something attendees could reuse with their own teams.",
    ],
  });

  D.use("demo", {
    id: "demo-genai", section: "Demonstrations", n: 3, of: 3, title: "Better use of *cognitive engines*",
    lead: "Generative AI · Unit 7 · Large language models and agents",
    points: [
      "*Verification*: check each claim against the data and the sources.",
      "*Attribution*: record what a model produced and what a researcher verified.",
      "*Trust*: rely on an output as far as it has been checked.",
      "*Veracity*: judge a statement by its evidence, however fluent the text.",
    ],
    notes: "The third demonstration. The subject is the better use of cognitive engines, and four words organize it. Verification: check each claim against the data and the sources. Attribution: record what a model produced and what a researcher verified. Trust: rely on an output as far as it has been checked. Veracity: judge a statement by its evidence, however fluent the text. The two slides that follow belong to it: why every output of a model is verified, and how several models check one another.\n\nBASE: the slide \"Demo: generative AI\" (slide 11), which reads \"Let's show one concrete example that the audience can follow during the presentation\". CHECK: that example is not chosen yet; the two slides that follow are this deck's proposal. NEW, at the speaker's request of December 15, 2026: the title, \"Better use of cognitive engines\", and the four words. CHECK: the four one-line glosses were drafted for this deck; the second follows slide 4 of the base deck (\"Record what the model or agent produced and what a researcher verified\").",
  });
  // Two slides adapted from the talk "The Flaws of Others" (UT Health San Antonio, December 2026): its slides S17 ("floor":
  // no trained model has zero chance of error) and S18 ("foo": a model cannot audit itself). The base deck has neither.
  D.use("theorem", {
    id: "llm-floor", section: "Demonstrations", kicker: "Demo 3 · Cognitive engines · why every output is verified",
    title: "No trained model has *zero chance of error*",
    premises: [
      { math: "q_{corp} > 0", gloss: "the corpus contains invalid statements" },
      { math: "KL(Q || P_θ) < ∞", gloss: "the model stays within finite divergence of the corpus" },
    ],
    result: { math: "p_θ > 0", gloss: "the model assigns positive probability to invalid outputs" },
    askLabel: "The question to ask", ask: "“Are its failure modes *acceptable*, and are they *visible*?”",
    doThis: "Name the failure. Check for that one.", notThis: "Say only “Double-check it.” That names no failure.",
    types: [
      { name: "factual", text: "A variable named as a field that the file does not have." },
      { name: "logical", text: "A rate denominator that contradicts the population of the research question." },
      { name: "normative", text: "An answer to a question that cannot be answered from the data.", from: "The data challenge" },
      { name: "structural", text: "A query for APGAR scores before 1977, when the file had no such columns." },
    ],
    source: "Gutiérrez (2025). A mathematical theory of discursive networks. arXiv:2507.06565",
    notes: [
      "One line of mathematics, in words first. Read each term as it arrives. The corpus contains invalid statements: it is human writing. The model stays within finite divergence of that corpus; that is what training on it means. Therefore the model assigns positive probability to invalid outputs. It is a property of the setting, and no product escapes it. Unit 7 opens with this: invalidation is mathematically inevitable in any output of a language model, so human verification is not optional.\n\nADAPTED from the talk \"The Flaws of Others\" (UT Health San Antonio, December 2026), slide S17 (\"floor\"): the title (without its number), the inequality, the three glosses, the question, the two rows and the four types. Two steps here; five in that talk. NEW: the inequality is drawn by the deck itself (no mathematics font), in the DAIR-3 look. The sentence on Unit 7 follows curriculum/unit7_LLMs.tex, introduction (\"mathematically inevitable in any LLM-generated output; human verification is therefore not optional\"). The citation at the bottom left is from the notes of that talk.",
      "Click. Deployed systems add retrieval, verification and review, and that is the point: reliability cannot come from the model alone. So the question to ask of a model is whether its failure modes are acceptable, and whether they are visible. The instruction is the taxonomy. The reflex of a room is the word hallucination, which names only the first type. Name the failure, then check for that one. Factual: a variable named as a field that the file does not have. Logical: a rate denominator that contradicts the population of the research question. Normative: an answer to a question that cannot be answered from the data, which is what the room saw in the data challenge. Structural: a query for APGAR scores before 1977, when the file had no such columns. This is the outcome of Unit 7 that stood on the slide of learning outcomes, and each type has its own way of verification.\n\nADAPTED: the question and the rows DO THIS and NOT THIS, word for word from slide S17. The examples of that slide came from other parts of the San Antonio talk (the Florida iBudget case); here the factual, logical and structural examples are the NCHS examples of curriculum/unit7_LLMs.tex, section \"The Ethics of AI Agents\", block 2, shortened. The normative example is the one of slide S17 and points to the data challenge. CHECK: the curriculum gives another normative example (an LLM that reads racial disparities in birthweight as biological differences and not as the consequences of racism); replace the text if that one should be shown. CHECK: the wording of the three shortened examples.",
    ],
  });

  D.use("loop", {
    id: "llm-loop", section: "Demonstrations", kicker: "Demo 3 · Cognitive engines · the Flaws of Others loop",
    title: "A model cannot audit itself.\n*Other vendors share fewer of its blind spots.*",
    labels: { request: "Request", distribute: "Distribute", model: "LLM", assemble: "Assemble", differ: "Differ?", yes: "Yes", no: "No", verify: "Verify", respond: "Respond", again: "Add consensus instructions", rounds: "A fixed number of rounds; then report the disagreement." },
    caption: "*Flaws of Others*: broadcast, cross-examination, harmonization, revision.",
    head: "Blind spots are shared within a model family.",
    noteLabel: "In Unit 7", note: "Teams run this loop on the Texas birth count, their own model report, a public NIH proposal and a Specific Aims page.",
    doThis: "Give the draft to an approved model from another vendor.", notThis: "Ask a model to review its own work.",
    notes: [
      "The loop that Unit 7 teaches, the Flaws of Others. A request is distributed to several models; each produces an output; the outputs are assembled; if they differ, consensus instructions go back around. Broadcast, cross-examination, harmonization, revision. Agreement alone proves nothing: in the data challenge seven analysts agreed on an answer that cannot be justified. So the agreed answer is verified against the data and the sources before it goes out, and the number of rounds is fixed in advance; when the rounds run out, the disagreement is reported.\n\nADAPTED from the talk \"The Flaws of Others\" (UT Health San Antonio, December 2026), slide S18 (\"foo\"): the title (without its number), the loop with the step Verify before Respond, the line on the fixed number of rounds, the four words, and the moving tokens. Redrawn in the DAIR-3 look, with the models as hexagons. Two steps here; three in that talk. The curriculum names the same algorithm (curriculum/unit7_LLMs.tex, section \"AI Agents for Technical Tasks\": \"multiple agents independently produce outputs, each critiques the others' responses, and a harmonizer synthesizes the critiques\").",
      "Click. Blind spots are shared within a model family, so the critics must come from elsewhere: the three models take three colors, three vendors. Do this: give the draft to an approved model from another vendor; approved, because the second vendor also needs clearance for the data. Never ask a model to review its own work. In Unit 7 the teams run this loop four times: on the Texas birth count, on their own model report from Unit 4, on a public NIH proposal, and on a Specific Aims page with Jackson Heart Study data. Every interaction is logged and every failure is classified with the four types of the slide before.\n\nADAPTED: the statement and the two rows, word for word from slide S18. Not carried over: the example \"The two mathematicians used models from two vendors\", which refers to an earlier part of that talk. NEW: the three colors of the models at this step, and the line \"In Unit 7\", which keeps on the slide the four tasks of the slide that this one replaces (source: curriculum/unit7_LLMs.tex, sections \"AI Agents for Technical Tasks\" and \"AI Agents for Grant Review and Manuscript Preparation\"). CHECK with Jing Liu: her comment of December 15 asked for examples of what trainees ask an LLM to do and what we guide them to do; the slide that answered it (id \"genai-tasks\") was replaced by these two, and its text is in the history of the repository.",
    ],
  });

  // Not in version 4 of the base deck: screenshots that the speaker supplied on December 16, 2026, shown after the loop as
  // part of the third demonstration: three of ALICE and, after the one of the flow, one of the desktop tool "The Flaws of
  // Others". One step for each screenshot. On December 17, 2026 the speaker moved five other screenshots of ALICE to slide 10.
  D.use("screens", {
    id: "llm-alice", section: "Demonstrations", kicker: "Demo 3 · Cognitive engines",
    title: "Unit 7, *on screen*",
    items: [
      { name: "Agent chat", img: "alice_3_chat", text: "Asked for a summary to save time, the agent points to what the trainee has to produce and asks where they are stuck." },
      { name: "Flow", img: "alice_4_flow", text: "Behind that reply, critics examine the reasoner’s draft and a harmonizer reconciles them. Round 1: 6 substantive flaws, 2 minor." },
      { name: "The Flaws of Others", img: "alice_5_foo", text: "The same loop as a desktop tool: six named agents, each with its own provider and model, and one of them set as harmonizer." },
      { name: "Raw record", img: "alice_6_raw", text: "The full record of every agent’s message: its model, its tokens and its cost." },
    ],
    notes: [
      "The same unit, on screen. Four screens, one click each. First the agent of lesson 7.1, The Ethics of AI Agents, asked what a trainee in a hurry asks: \"Summarize this for me, save me time.\" The reply declines the summary, names the two things the trainee produces in session (a classification exercise on four invalidation scenarios and the one-page governance protocol), lists the materials attached to the lesson, and asks where the trainee is stuck. This is the answer of the platform to cognitive offloading, the current issue of slide 3: the engine sends the reasoning back to the person.\n\nNEW (December 16, 2026): the speaker supplied the screenshots and their order. On December 17, 2026 the speaker moved the map, the lesson content, class performance, metacognition and the originality trend to slide 10; the agent chat, the flow, the desktop tool and the raw record stay here. The captions on the slide were drafted from what each screenshot shows. CHECK: every caption. The screenshots of ALICE show the speaker's own account in researcher mode.",
      "Click. What stands behind that one reply. The reasoner drafted (1,436 characters); the critics examined the draft; the harmonizer reconciled the critiques; the reasoner revised (1,123 characters). The summary of round 1 reads 6 substantive and 2 minor. It is the Flaws of Others loop of the slide before, running inside the platform, and the trainee can step through it.\n\nCHECK: the agent graph of the screenshot draws five critic nodes and the list of round 1 shows three critics; the caption says \"critics\" without a number.",
      "Click. The same loop outside the platform: The Flaws of Others, the multi-agent consensus tool. Six agents, each a tab with its own provider and model; the one in view runs an OpenAI model in the role of harmonizer, with retrieval over three sources. A message can go to one agent or be broadcast to all the active ones, and the buttons at the bottom ask for vulnerability, judgment and reflection.\n\nCHECK: the caption says that each agent has its own provider and model; the screenshot shows the settings of one agent only. Say which vendors the six agents use.",
      "Click. Back in ALICE, the raw record: for each message of each agent, the model that wrote it, the tokens in and out, and the cost. In this thread the harmonizer and the reasoner ran on different models. This is attribution in practice: what a model produced stays on record and open to inspection. Then the data for in-depth projects.",
    ],
  });

  // ------------------------------------------------------------------ data for in-depth projects
  // Not in version 4 of the base deck: the speaker placed the Jackson Heart Study after the demonstrations on December 15, 2026 (slide 22 since the slide of screenshots was added).
  // From ../JHS_Rigor_and_Reproducibility_Unit.pdf (Unit 8: "Rigor & Reproducibility with Jackson Heart Study Data", three pages).
  D.use("feature", {
    id: "jhs", section: "Data", each: true, kicker: "Powerful datasets that we leverage · Unit 8",
    title: "Jackson Heart Study: comprehensive data for *in-depth projects*",
    lead: "The study investigates genetic and environmental risk factors for cardiovascular disease in African American adults, paired with community outreach and biomedical research training.",
    cards: [
      { cap: "Theory to practice", head: "Units 1 to 7 on real data", text: "Trainees apply the data science skills of the earlier units directly to authentic Jackson Heart Study datasets." },
      { cap: "Data architecture", head: "Exam cycles and codebooks", text: "Exams, follow-up, surveillance, biomarkers and multi-omics. Trainees match research questions to exact variables." },
      { cap: "Research pathways", head: "Governance and ethics", text: "Proposals, data use agreements and repositories, so that scholars can launch their own projects." },
    ],
    path: {
      cap: "From data access to a scholar-led project",
      steps: [
        { head: "Proposal review", text: "To the JHS Publications and Presentations Subcommittee." },
        { head: "Data use agreement", text: "Data request form, agreements, and human subjects ethics." },
        { head: "Repository retrieval", text: "Approved data or specimens from a JHS or NIH repository." },
        { head: "Scholar outcome", text: "A reproducible analysis, then a JHS project or manuscript." },
      ],
      foot: "Access taught: *JHS Coordinating Center*, *NIH BioLINCC*, *NIH dbGaP*",
    },
    notes: [
      "After the three demonstrations, the data for in-depth projects. The Jackson Heart Study investigates genetic and environmental risk factors for cardiovascular disease in African American adults, paired with community outreach and biomedical research training. The unit has been part of the curriculum since the first year. It has three objectives, one at each click.\n\nVersion 4 of the base deck has no slide on the Jackson Heart Study; the speaker placed this one after the demonstrations on December 15, 2026 (slide 22 since December 16, when the slide of screenshots of ALICE was added before it). BASE (versions 1 to 3): the title (\"Powerful datasets that we leverage: Jackson Heart Study: comprehensive data for in-depth projects\"). The sentence on the study is from JHS_Rigor_and_Reproducibility_Unit.pdf, page 1 (\"About the Jackson Heart Study\"), nearly word for word; the cards are shortened from page 1 (\"Core unit objectives\") and page 2 (\"Mastering JHS Data Architecture & Codebooks\"). Eight steps since December 16, 2026, at the speaker's request: the three cards are revealed one at a time, and then the four steps of the path.",
      "Click. Theory to practice: trainees apply the skills of Units 1 to 7 to authentic JHS datasets.",
      "Click. Data architecture: the three longitudinal exams, annual follow-up, surveillance of cardiovascular events and mortality, clinical biomarkers, whole-genome and exome sequencing, and the TOPMed multi-omics; the hands-on exercise matches research questions to exact variables across exam cycles, using the codebooks.",
      "Click. Research pathways: governance, ethics and repositories, so that scholars can launch their own projects. The next four clicks show the way there.",
      "Click. From data access to a scholar-led project, in four steps, one at each click. The unit teaches three access pathways, named at the right of the strip: the JHS Coordinating Center, NIH BioLINCC for phenotype data and biospecimens, and NIH dbGaP for genotype and multi-omics data. First: a manuscript or ancillary study proposal goes to the Publications and Presentations Subcommittee.\n\nSource: the same file, page 3 (\"From Data Access to Scholar Research Outcomes\"). CHECK with the Jackson State colleagues: the wording of the four steps, shortened here; the second step is headed \"Governance & Ethics\" in the file and \"Data use agreement\" on the slide, because the third card already carries the words governance and ethics.",
      "Click. Second: the data request form, the data use agreements, and human subjects ethics.",
      "Click. Third: retrieval of the approved data or specimens from the appropriate repository.",
      "Click. Fourth: a reproducible analysis that becomes a project or a manuscript after the bootcamp. From here to what we learned in the classroom.",
    ],
  });

  // ------------------------------------------------------------------ results
  // Slide 13 of the base deck.
  D.use("matrix", {
    id: "class", section: "Results", kicker: "Lessons from the classroom",
    title: "What worked in class, and *what remains hard?*",
    heads: ["", "What trainees told us", "How we’re responding"], labelWidth: 330, tones: ["quiet", ""], size: 33,
    rows: [
      { label: "Hands-on practice", cells: ["Trainees valued demos and real data and still asked for more time to practice.", "We added a Data Challenge and set aside class time for guided practice."] },
      { label: "Preparation and pace", cells: ["Uneven starting points needed scaffolding.", "We provided pre-training readings, offered more technical support during the summer school, and adjusted the pace of technical sessions."] },
      { label: "Peers and mentors", cells: ["Trainees appreciated networking and collaboration time with peers, and mentoring in the implementation year.", null] },
    ],
    notes:
      "What we learned from teaching mixed backgrounds. Hands-on practice: trainees valued the demonstrations and the real data, and still asked for more time to practice; we added a data challenge and set aside class time for guided practice. Preparation and pace: uneven starting points needed scaffolding; we provided pre-training readings, offered more technical support during the summer school, and adjusted the pace of the technical sessions. Peers and mentors: trainees appreciated the time for networking and collaboration with peers, and the mentoring in the implementation year.\n\nBASE: the title, the two headings, the three labels and every text (slide 13). CHECK: the third row has no response in the base deck; its right cell is empty here as well. This slide answers the request of ODSS for lessons from teaching mixed backgrounds and for what has been harder to change.",
  });

  // Slide 14 of the base deck: the three kinds of project, each with its count and one example. It joins the slide of
  // counts and the slide of samples of the earlier candidate.
  D.use("samples", {
    id: "projects", section: "Results", kicker: "The year after the bootcamp", title: "Year-long mentored *implementation projects*",
    once: true,
    cols: [
      { num: 47, cap: "Biomedical research", text: "Temitope Olorunfemi’s computer vision workflow reduced relative neuron-counting error from *16%* to *8%*.", name: "Temitope Olorunfemi", org: "University of Minnesota Duluth", img: "trainee_olorunfemi" },
      { num: 22, cap: "Research resources", text: "Yunting Yin prepared metadata and a documented workflow for sharing veterans’ voice data and created a public repository.", name: "Yunting Yin", org: "Stony Brook University", img: "trainee_yin" },
      { num: 13, cap: "Teaching", text: "Bryan Fowler designed three neuroscience assignments in which students assess answers from large language models.", name: "Bryan Fowler", org: "UT San Antonio", img: "trainee_fowler" },
    ],
    close: "*82* completed implementation projects in the 2024–2025 cohorts",
    notes:
      "The third component is the year after, with a mentor. The 2024 and 2025 cohorts completed 82 implementation projects; everything arrives at once. Forty-seven in biomedical research: Temitope Olorunfemi, University of Minnesota Duluth, built a computer vision workflow that reduced the relative error of neuron counting from 16 percent to 8 percent. Twenty-two built research resources: Yunting Yin, Stony Brook University, prepared metadata and a documented workflow for sharing veterans' voice data, and created a public repository. Thirteen in teaching: Bryan Fowler, UT San Antonio, designed three neuroscience assignments in which students assess answers from large language models.\n\nBASE: the title, the three counts, the three kinds, the three examples, the three institutions and the closing line (slide 14; 47 + 22 + 13 = 82). NEW: the three photographs, from the first version of the base deck. One step.",
  });

  D.use("highlight", {
    id: "highlight", section: "Results", kicker: "Implementation project highlight",
    title: "Strengthening evidence synthesis in *Parkinson’s disease*",
    people: [{ name: "Giulia Carli", img: "trainee_carli" }, { name: "Prabesh Kanel", img: "trainee_kanel" }], org: "University of Michigan",
    questionLabel: "Research question",
    question: "How does white matter lesion burden relate to motor and cognitive outcomes in Parkinson’s disease?",
    helpHead: "How DAIR^3^ helped",
    help: [
      "The team focused the question by defining the population, exposure and outcomes. They set eligibility criteria before screening studies.",
      "They searched the literature systematically and used independent, blinded data extraction.",
    ],
    funnel: [{ n: 2042, label: "records identified" }, { n: 456, label: "abstracts screened" }, { n: 96, label: "studies selected for full-text review" }],
    close: "Carli and Kanel also applied these practices when supervising students and research staff.",
    once: true,
    notes:
      "One project in detail; the slide arrives complete. Giulia Carli and Prabesh Kanel, University of Michigan. Their question: how does white matter lesion burden relate to motor and cognitive outcomes in Parkinson's disease? How DAIR-3 helped: they focused the question by defining the population, the exposure and the outcomes, and they set eligibility criteria before screening. They searched systematically, and the data extraction was independent and blinded. Units 3 and 6 at work. The search identified 2,042 records; each square is one record. 456 abstracts were screened, and 96 studies were selected for full-text review. And the practice went further than the paper: Carli and Kanel applied it when supervising students and research staff.\n\nBASE: all text on this slide, the three numbers and the two photographs. The title of the base slide is \"Implementation project highlight: Strengthening evidence synthesis in Parkinson's disease\"; its first part is the line above the title here. NEW: the drawing, one square for each record. One step since December 15, 2026, at the speaker's request (it had six). CHECK: \"Units 3 and 6\" is the speaker's line, not on the slide; confirm or drop. CHECK: the drawing shows the 456 as part of the 2,042, and the 96 as part of the 456. Confirm that this is the flow of the review.",
  });

  // ------------------------------------------------------------------ evaluation
  // Slide 16 of the base deck.
  D.use("matrix", {
    id: "evaluation", section: "Evaluation", kicker: "Evaluation", title: "How we look for *changes in practice*",
    labelWidth: 600, size: 35,
    rows: [
      { over: "During the bootcamp", label: "What can trainees do?", cells: ["Unit exercises and assessments ask teams to explain technical choices."] },
      { over: "During the mentoring year", label: "What did teams implement?", cells: ["Plans and project summaries show what teams tried. Mentor meetings give them a place to revisit decisions."] },
      { over: "At follow-up", label: "What carried over into their work?", cells: ["Alumni report changes in research, teaching and supervision. Their examples show where they applied a practice."] },
    ],
    close: "We still need to collect data on *long-term research practice changes*.",
    notes:
      "How we look for changes in practice, at three moments. During the bootcamp the question is what trainees can do: unit exercises and assessments ask teams to explain their technical choices. During the mentoring year: what did teams implement? Plans and project summaries show what teams tried, and mentor meetings give them a place to revisit decisions. At follow-up: what carried over into their work? Alumni report changes in research, teaching and supervision, and their examples show where they applied a practice. What we do not have yet: data on long-term changes in research practice.\n\nBASE: all text on this slide (slide 16). CHECK: the last line reads \"collect date\" in the base deck; \"data\" here.",
  });

  // Slide 17 of the base deck.
  D.use("change", {
    id: "change", section: "Evaluation", kicker: "Evaluation · what trainees report",
    title: "What changed after the bootcamp and *mentoring year?*",
    left: {
      cap: "Self-reported change", hero: { n: 87.5, dec: 1, suf: "%", text: "said they changed how they conduct research" },
      rings: [{ pct: 98, label: "better understood R^3^ principles" }, { pct: 98, label: "better able to apply those principles" }],
    },
    right: {
      cap: "Remaining challenges",
      done: "Individual teams documented changes in study design, data sharing and other practices through the implementation projects.",
      needHead: "We still need data on", needs: ["which practices last across labs", "how consistently researchers check AI-assisted work"],
    },
    source: "Follow-up survey, 2025 cohort: 50 of 69 trainees responded; 42 of 48 answered the item on research practice.",
    notes:
      "What trainees report a year later; everything arrives at once. 87.5 percent said they changed how they conduct research. Ninety-eight percent better understood the principles of rigor and reproducibility, and ninety-eight percent were better able to apply them. These are self-reports. What remains: individual teams documented changes in study design, data sharing and other practices through their implementation projects. We still need data on which practices last across labs, and on how consistently researchers check AI-assisted work. That last question is verification, and it is where the discussion can start.\n\nBASE: the title, the two headings, the three percentages with their labels, and the text of the remaining challenges (slide 17), which reads \"study design, data sharing etc\" in the base deck. NEW: the division of its second sentence into two items. CHECK: the line at the bottom (the cohort, 50 of 69, 42 of 48) is from versions 2 and 3 of the base deck; version 4 does not carry it. Not on the slide any more: the third ring of the earlier candidate (92 percent better able to apply data science and AI methods), which version 4 omits.",
  });

  // ------------------------------------------------------------------ next
  // Slides 18 and 19 of the base deck. They take the place of "Three years of DAIR3, in six numbers" and "Taking DAIR3 online".
  D.use("tiles", {
    id: "involve", section: "Next", kicker: "Next steps", title: "How you and your team can *get involved*", ground: "navy",
    // three codes at the top right; the two to the materials were added at the speaker's request of December 17, 2026
    qr: [
      { url: "https://github.com/DAIR3/DAIR3-Workshop/blob/main/data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf", label: "Data challenge" },
      { url: "https://github.com/DAIR3/DAIR3-Workshop/blob/main/curriculum/2026DAIR3_Curriculum.pdf", label: "Curriculum" },
      { url: "https://dair-3.org/application/", label: "Application" },
    ],
    items: [
      { head: "Share the 2027 bootcamp call", text: "Ann Arbor, May 24–29 · San Antonio, June 14–19\nPriority deadline: January 28, 2027.", link: "https://dair-3.org/application/" },
      { head: "Take the upcoming virtual course", text: "Available later in 2027." },
      { head: "Use DAIR^3^ in your own teaching", text: "We will share our curriculum, teaching materials and exercises at any time." },
      { head: "Tell us where you’re stuck", text: "What R^3^ challenges do you need to address?" },
    ],
    contact: [["Contact the DAIR³ team:", "dair3-contact@umich.edu"]],
    notes:
      "Four ways to get involved. Share the call for the 2027 bootcamps: Ann Arbor, May 24 to 29, and San Antonio, June 14 to 19; the priority deadline is January 28, 2027. Take the virtual course, available later in 2027. Use DAIR-3 in your own teaching: we will share the curriculum, the teaching materials and the exercises at any time. And tell us where you are stuck: which challenges of rigor and reproducibility do you need to address?\n\nBASE: all text on this slide (slide 18). NEW: the QR code at the top right, which opens https://dair-3.org/application/. NEW (December 17, 2026, at the speaker's request): two more QR codes beside it, to the data challenge (https://github.com/DAIR3/DAIR3-Workshop/blob/main/data_challenge/2026DAIR3_DataChall_Pre-reqs.pdf) and to the curriculum (https://github.com/DAIR3/DAIR3-Workshop/blob/main/curriculum/2026DAIR3_Curriculum.pdf); they go with the third invitation, to use DAIR-3 in your own teaching. The title takes two lines to make room for them. CHECK: the dates and the deadline, before the talk. No longer on a slide: the plan for years 4 and 5 (\"Taking DAIR-3 online\") and \"English and Spanish materials in year 5\", which version 4 does not carry.",
  });

  D.use("tiles", {
    id: "discussion", section: "Next", kicker: "Questions for the room", title: "Discussion", qr: SITE_QR,
    items: [
      { head: "Emerging uses", text: "How are researchers using AI beyond traditional machine learning, computer vision and natural language processing?" },
      { head: "Rigor and reproducibility", text: "When AI is part of a study, what concerns you most about rigor or reproducibility?" },
      { head: "Training and guidance", text: "What training or guidance is available for rigorous, reproducible AI use? What has helped your teams in practice?" },
      { head: "Potential benefits and harms", text: "Where could AI improve biomedical research, and where could its use cause harm?" },
    ],
    foot: { cap: "For better use of cognitive engines", words: ["Verification", "Attribution", "Trust", "Veracity"] },
    notes:
      "The discussion. Four prompts: emerging uses, rigor and reproducibility, training and guidance, and potential benefits and harms. Let the room choose. Our entry to the conversation is the line at the bottom: better use of cognitive engines needs verification, attribution, trust and veracity. This is the last slide of the talk; the QR code at the top right opens https://dair-3.org, the same code as on the first slide. The slide after it holds the settings of the deck.\n\nBASE: the title, the four headings and the four prompts, word for word (slide 19); they are the prompts of ODSS, so they keep the word \"AI\". NEW: the line at the bottom, at the speaker's request of December 15, 2026 (\"We need to enter verification, attribution, trust and veracity into the conversation\").",
  });

  // ------------------------------------------------------------------ settings (after the talk)
  D.use("settings", {
    id: "settings", section: "Settings", kicker: "This deck", title: "Settings",
    vision: { head: "Color vision", text: "A palette for each kind of color blindness. The eye at the top right offers the same choice on every slide." },
    motion: { head: "Motion", text: "For a viewer who prefers a still screen.", on: ["Full motion", "Steps animate, the same on every device."], off: ["Still", "Every step appears complete, at once."] },
    foot: "In the address: ?cv=protan, ?cv=deutan, ?cv=tritan, ?calm. The key C steps through the palettes.",
    notes: "After the talk; do not present it. The slide holds the two choices a viewer can make. Color vision: the standard palette, and one each for protanopia, deuteranopia and tritanopia; a choice changes every slide at once, and the eye at the top right turns maize while a palette other than the standard one is in use. Motion: full, or still. The choices are kept in the address of the page and nowhere else.\n\nNEW: this slide, the three palettes and the eye.",
  });
})();
