// DAIR3 briefing for NIH program officers and R25 training programs, December 2026.
//
// The running order and all the text. Every slide is a reusable module from resources/deck/modules.
// Base: "DAIR3-NIH-ODSS presentation Dec. 2026.pptx-Ver3.pdf" (one folder up), the third version of the base deck. It differs from the
// second in the quotations of "What trainees valued" and in one corrected word. Also one folder up: johann_demo.md (third
// demonstration) and JHS_Rigor_and_Reproducibility_Unit.pdf (Unit 8).
// In the notes:
//   BASE   wording and numbers taken from the base deck
//   NEW    drafted for this candidate; the team has not seen it
//   CHECK  a statement to confirm before the talk
"use strict";
(() => {
  const D = DAIR3;
  D.deck({ title: "DAIR3: NIH program officer briefing" });
  // full reference: Gutiérrez (2026). AID-CIF: An AI-Enhanced Dynamic Curriculum Integration Framework for Agent-Mediated Education. arXiv:2612.00952
  const AIDCIF = "Gutiérrez (2026). AID-CIF. arXiv:2612.00952";
  const AIDCIF_QR = { url: "https://arxiv.org/abs/2612.00952", label: "arXiv:2612.00952" };
  // the program's site: on the first slide and on the last slide of the talk
  const SITE_QR = { url: "https://dair-3.org", label: "dair-3.org" };

  // ------------------------------------------------------------------ opening
  D.use("title", {
    kicker: "NIH program officer briefing",
    by: "The DAIR^3^ team",
    award: "NIGMS research education award R25GM151182",
    photo: "photo_classroom",
    qr: SITE_QR,
    notes:
      "Leave this slide up while the room settles. The name spells the mark: Data, AI, Intensive, Research give DAIR; Research, Rigor and Reproducibility are the three R's of the cube.\n\nBASE: title, award number, photograph. NEW: the QR code at the bottom left, which opens https://dair-3.org. NEW: the animation of the name. NEW: every slide carries, bottom right, the first seven characters of the SHA-256 hash of its own text. Change one word and the hash changes. It is a small demonstration of what Unit 5 teaches.",
  });

  D.use("plan", {
    id: "plan", section: "Opening", kicker: "Today",
    title: "Guidelines for rigor are plentiful. DAIR^3^ trains *the practice*.",
    parts: [
      { name: "The program", tag: "Whom we train, how we train them, and who has come." },
      { name: "The curriculum", tag: "Its design, its tools and its data. Three live demonstrations." },
      { name: "The results", tag: "What trainees did next, and the plan to go online." },
    ],
    notes: [
      "One sentence for the whole briefing: guidelines exist; what researchers lack is the practice, and the practice is what DAIR-3 trains.\n\nNEW: this slide and its sentence. The base deck has no agenda slide.",
      "Click. Three parts. The program: who we train, how, and who has come in three years. The curriculum: how it is designed, the platform, the data challenge, the eight units, three short demonstrations of what we teach, and the Jackson Heart Study. The results: what trainees did afterwards, and where we go in years 4 and 5.\n\nNEW: the three parts and their wording, revised on December 15, 2026 for the new running order (reach and participants now belong to the first part).",
    ],
  });

  // ------------------------------------------------------------------ the program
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

  D.use("statements", {
    id: "gap", section: "The program", kicker: "The need", title: "What gaps we aim to fill",
    lines: [
      "Guidelines and standards about research rigor and reproducibility are plentiful.",
      "However, their impact is limited.",
      "Researchers need to figure out how to translate guidelines into actual practice, implement in their actual work, and pass along this learning to trainees and colleagues.",
    ],
    picture: { docs: ["FAIR", "CONSORT", "STROBE", "PRISMA", "ARRIVE", "TRIPOD", "MIAME"], gap: "The gap", bridge: "Translate + implement", practice: "Daily\npractice", reach: ["Trainees", "Colleagues"] },
    notes: [
      "Guidelines are plentiful. The pile on the right holds seven that most of this room knows.\n\nBASE: the three sentences, word for word. NEW: the drawing. CHECK: the seven names in the pile (FAIR, CONSORT, STROBE, PRISMA, ARRIVE, TRIPOD, MIAME) are examples chosen in drafting.",
      "Click. However, their impact is limited: between the documents and what happens at the bench or at the keyboard there is a gap.",
      "Click. Researchers have to work out how to translate a guideline into practice, implement it in their own work, and pass that learning to trainees and colleagues. That is the design of the program.\n\nCHECK: the sentence is word for word from the base deck, \"implement in their actual work\" included. NEW: the label on the bridge, \"Translate + implement\".",
    ],
  });

  D.use("split", {
    id: "teams", section: "The program", kicker: "Whom we train", title: "Why train teams of current researchers", photo: "photo_teams",
    lines: [
      { head: "Faculty shape the study." },
      { head: "Research staff shape the workflow “on the ground”." },
      { head: "They provide complementary perspectives and skills to shape the current research practices." },
      { head: "They also need to train the future research workforce." },
      { head: "But they have *few dedicated upskilling opportunities*.", close: true },
    ],
    notes: [
      "We train people who are already doing research. Faculty decide the design of the study.\n\nBASE: the five statements and the photograph.",
      "Click. Research staff decide how the work is actually done.",
      "Click. Together they bring complementary perspectives and skills, and they shape how research is done today.",
      "Click. They are also the people who train the next research workforce.",
      "Click. And yet few upskilling opportunities are made for them. That is the place of DAIR-3.\n\nCHECK: the base deck reads \"little dedicated upskilling opportunities\"; this slide reads \"few\".",
    ],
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

  // Reach, participants and projects on one slide (three slides of the earlier candidate). One step: every mark starts at once.
  D.use("snapshot", {
    id: "reach", section: "The program", kicker: "Reach and participants", title: "Six bootcamps and *225 trainees* in three years",
    cohorts: { cap: "Trainees by year", unit: "One dot is one trainee", groups: [{ label: "2024", n: 67 }, { label: "2025", n: 69 }, { label: "2026", n: 89 }] },
    stat: { num: 58, text: "institutions represented" },
    roles: { cap: "Professional roles", rows: [{ label: "Faculty", pct: 36 }, { label: "Staff", pct: 22 }, { label: "Postdocs and graduate students", pct: 40 }] },
    hero: { num: 89, suf: "%", text: "of trainees were at *public research universities*", parts: [{ pct: 89 }, { pct: 10, label: "at private research universities" }, { pct: 1, label: "at liberal arts colleges" }] },
    areas: {
      cap: "Primary research area",
      rows: [{ label: "Clinical or healthcare research", pct: 35 }, { label: "Population / epidemiology", pct: 23 }, { label: "Omics", pct: 16 }, { label: "Molecular / cellular research", pct: 8 }, { label: "Physiology", pct: 8 }, { label: "Other", pct: 10, quiet: true }],
    },
    projects: { cap: "Implementation projects\n2024 and 2025 cohorts", total: 82, parts: [{ n: 47, label: "Biomedical research" }, { n: 22, label: "Research resources" }, { n: 13, label: "Teaching" }] },
    notes:
      "The program in numbers; everything arrives at once, so speak over it. Six bootcamps in three years: 67, 69 and 89 trainees, 225 in all, from 58 institutions. By role: faculty 36 percent, staff 22 percent, postdocs and graduate students 40 percent. That is the team model: the people who design studies and the people who run them. The number to dwell on: 89 percent were at public research universities. By research area, clinical and healthcare research leads, then population research and epidemiology, then omics. And the first two cohorts carried out 82 implementation projects; we come back to them after the demonstrations.\n\nBASE: every number and label (67 + 69 + 89 = 225; 47 + 22 + 13 = 82; 89%, 10% and 1% from the sentence \"89% were at public research universities, 10% at private research universities and 1% at liberal arts colleges\"). NEW: this slide, which joins three slides of the earlier candidate (reach, who participated, projects) at the speaker's request of December 15, 2026; the title; the bars, all on one scale. CHECK: the three roles add to 98 percent in the base deck. CHECK: the base deck names no cohort and no number of trainees for the percentages. CHECK: the base title reads \"from more than 50 institutions\"; the slide gives the number of the base deck, 58. The research areas are in order of size with \"Other\" last; the base deck lists omics before population research.",
  });

  // ------------------------------------------------------------------ pedagogy: the design of the curriculum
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
      "Click. When the three agree, they describe one course. In the DAIR-3 curriculum document they are the learning objectives, the assessment instrument and the evaluation rubric of each lesson. Constructive alignment is an old idea: Mager, Biggs, Wiggins and McTighe. What is new is that an AI agent has to be given it in writing.\n\nCHECK: \"Learning objectives, Assessment instrument, Evaluation rubric\" are the headings of the 2026 curriculum document; every unit has all three.",
      "Click. Four ways the three stop agreeing. An outcome that is stated and never assessed. An outcome that is assessed and never stated. An outcome that asks for reasoning, with a task that can be solved by recall. An assessment that emphasizes what instruction did not. Each one is a relation between documents, so each one can be audited.\n\nNEW. Source: AID-CIF, table \"Failures of alignment\" (four of its six rows, shortened).",
    ],
  });

  D.use("slo", {
    id: "slo", section: "Curriculum design", kicker: "Learning outcomes",
    title: "An outcome that can be observed has *four parts*",
    qr: AIDCIF_QR,
    weakLabel: "As often written", strongLabel: "Rewritten", stamps: ["Not observable", "Not measurable"],
    parts: [
      { name: "Verb", def: "A response that a scorer can point to." },
      { name: "Content", def: "The boundary of the outcome." },
      { name: "Conditions", def: "What is given, and what is allowed." },
      { name: "Criterion", def: "What counts as adequate." },
    ],
    examples: [
      {
        weak: "Understand reproducible workflows.", weakVerb: "Understand",
        verdict: [["bad", "names a process; no response"], ["meh", "a topic with no boundary"], ["bad", "none stated"], ["bad", "none stated"]],
        strong: [["k", "Given a colleague’s analysis repository,"], ["", " "], ["v", "rebuild"], ["", " "], ["c", "its computational environment"], ["", " and "], ["v", "rerun"], ["", " "], ["c", "the pipeline"], ["", " "], ["s", "so that every reported number matches the original."]],
        found: ["rebuild, rerun", "environment, pipeline", "a colleague’s repository", "every number matches"],
        origin: "Illustration drafted for this briefing",
      },
      {
        weak: "Be aware of ethical issues in data science.", weakVerb: "Be aware of",
        verdict: [["bad", "awareness cannot be scored"], ["meh", "a topic with no boundary"], ["bad", "none stated"], ["bad", "none stated"]],
        strong: [["k", "Given a study proposal that uses county-level vital statistics,"], ["", " "], ["v", "identify"], ["", " "], ["c", "ethical concerns in the secondary use of the data"], ["", ": "], ["s", "at least three, each with the stakeholders that it affects."]],
        found: ["identify", "secondary use of data", "a study proposal", "three, with stakeholders"],
        origin: "Illustration drafted for this briefing",
      },
      {
        weak: "Appreciate the limits of large language models.", weakVerb: "Appreciate",
        verdict: [["bad", "names an attitude; no response"], ["meh", "a topic with no boundary"], ["bad", "none stated"], ["bad", "none stated"]],
        strong: [["v", "Apply"], ["", " "], ["c", "the four-type invalidation taxonomy (factual, logical, normative, and structural)"], ["", " "], ["k", "to concrete scenarios involving the NCHS vital statistics database,"], ["", " and "], ["v", "identify"], ["", " "], ["c", "the appropriate verification strategy"], ["", " "], ["s", "for each type."]],
        found: ["apply, identify", "four-type taxonomy", "NCHS scenarios", "a strategy for each type"],
        origin: "DAIR³ 2026 curriculum, Unit 7",
      },
    ],
    notes: [
      "Start with an outcome as it is often written: understand reproducible workflows. Every syllabus has one. Ask the room: how would you know that a trainee has it?\n\nNEW: this slide. Source: AID-CIF, section \"Learning outcomes\": an outcome that an agent can serve has an observable verb, specific content, the conditions of performance and a criterion of success. The QR code, top right, opens the paper.",
      "Click. Examine it against the four parts. Understand names a process inside the trainee's head, and no response that a scorer can point to. The content is a topic with no boundary. No conditions. No criterion. So it is not observable, and it is not measurable. A caution from the paper: no verb is banned. The defect is a process with no stated response.",
      "Click. Rewritten. Given a colleague's repository, the condition. Rebuild and rerun, verbs with a visible response. The environment and the pipeline, the content. Every reported number matches, the criterion. Now two instructors would grade the same work the same way.\n\nNEW and CHECK: this rewrite is an illustration drafted for this briefing. It is not in the curriculum document.",
      "Click. A second one: be aware of ethical issues. Awareness cannot be scored.",
      "Click. Rewritten: given a study proposal that uses county-level vital statistics, identify at least three ethical concerns in the secondary use of the data, each with the stakeholders it affects.\n\nNEW and CHECK: an illustration drafted for this briefing. It follows the assessment instrument of Unit 1 (\"Identify at least three ethical concerns when projecting underweight newborns and infant mortality by county\").",
      "Click. A third: appreciate the limits of large language models. An attitude, with no response.",
      "Click. And this one is in the 2026 curriculum as written, Unit 7: apply the four-type invalidation taxonomy to concrete scenarios involving the NCHS vital statistics database, and identify the appropriate verification strategy for each type.\n\nBASE of the sentence: curriculum/unit7_LLMs.tex, learning objective 2, word for word. CHECK: the assignment of its phrases to the four parts was made in drafting. \"For each type\" is marked as the criterion; the rubric of the unit carries the rest of the standard.",
    ],
  });

  D.use("admissible", {
    id: "admissible", section: "Curriculum design", kicker: "Why it matters now",
    title: "AI tutors personalize. The specification keeps every path *inside the course*.",
    states: [
      { tag: "Without a specification", head: "As many curricula as learners", text: "An agent that is given a vague outcome must invent the missing parts." },
      { tag: "With a specification", head: "Paths differ. Every path stays admissible.", text: "Examples, language, order and pace can vary. The outcome, its conditions and its criterion do not." },
    ],
    labels: { start: "Lesson", end: "Outcome", set: "Admissible set" },
    quote: "“An agent given that sentence must invent the missing parts, each invention being a curricular decision made without authority.”",
    source: AIDCIF,
    notes: [
      "Why this matters now. A human instructor carries much of a course in their head. An AI tutor composes its answer at the moment of use, from a model trained without reference to the course. Give it a vague outcome and every learner gets a different course.\n\nNEW: this slide. Source: AID-CIF, sections \"Structural coherence as an invariant\" and \"Learning outcomes\". The drawing is a schematic of the admissible set; it shows no data.",
      "Click. With a specification, personalization is still free to vary examples, language, order and pace. What it cannot do is leave the course. This is the condition for taking DAIR-3 online with AI support, and it is the reason we revised the outcomes before building the virtual course.\n\nThe quotation is from AID-CIF, section \"Learning outcomes\", word for word.",
    ],
  });

  D.use("tour", {
    id: "alice", section: "ALICE", kicker: "Interactive system · Adaptive Learning Intelligence via Cognitive Engines",
    title: "In ALICE, the specification becomes *daily practice*",
    items: [
      { name: "Curricular coherence", art: "coherence", text: "Every lesson states its learning outcomes, one or several. Every assessment item attaches to one of them and has a banded rubric." },
      { name: "Verification by several agents", art: "agents", text: "In learner mode, critics check each reply of the tutor against the outcomes of the lesson. In researcher mode, independent agents examine a draft before it is used." },
      { name: "Written assignments with AI-assisted grading", art: "grading", text: "Trainees submit written work. AI proposes a score, a rubric band and feedback. The instructor confirms or amends." },
      { name: "Measures of metacognition", art: "meta", note: "Schematic. It shows no data.", text: "Each trainee is compared with the cohort, for one lesson or for the whole course." },
      { name: "Visual maps and agile navigation", art: "map", text: "The course is a map. A trainee sees where they are and reaches any lesson in one step." },
    ],
    notes: [
      "ALICE is the platform where trainees meet the curriculum. Five things it does. First, coherence: every lesson states its learning outcomes, and a lesson can have several. Every assessment item attaches to one specific outcome, and every item has a banded rubric. The triangle of three slides ago is built into the platform.\n\nNEW: this slide; the base deck has only the title \"Interactive system: ALICE\". Sources: the speaker's list of five capabilities; for capability 1, the manuscript \"From elenchus to explanation\", section \"The alignment chain\" (\"every assessment item attaches to a specific SLO. The lesson at large is too coarse an attachment\"). The drawing shows one lesson with three outcomes and five items as an example; the speaker stated on December 14, 2026 that a lesson can have several outcomes. The expansion of the name, Adaptive Learning Intelligence via Cognitive Engines, was given by the speaker.",
      "Click. Second, verification by several agents. One agent writes; independent critics examine the draft; a harmonizer reconciles them; every critique is kept on record. In learner mode the critics check the tutor: did it question first, and explain only once the outcome was demonstrated? In researcher mode the same pattern examines a draft before it is used.\n\nSource for learner mode: \"From elenchus to explanation\", sections \"Two policies, one platform\" and \"Adversarial review of the gate\". CHECK: the sentence on researcher mode was drafted from the speaker's list; no document was read for it. CHECK: in the deployed learner mode the review is advisory (verdicts are recorded and the draft is delivered); the drawing therefore shows a record and no revision loop.",
      "Click. Third, written assignments. The trainee submits; the work is sealed; AI proposes a score, a rubric band and feedback for each item; the instructor confirms or amends, and closes the round. A resubmission opens a new round.\n\nSource: \"From elenchus to explanation\", section \"The evidence workflow\".",
      "Click. Fourth, measures of metacognition: each trainee compared with the cohort, for one lesson or for the whole course.\n\nCHECK: drafted from the speaker's list; no document was read for it. The drawing is a schematic and shows no data. Replace it with a screenshot if one is available.",
      "Click. Fifth, visual maps and agile navigation: the course as a map, with the trainee's position on it. Then go to the live system.\n\nCHECK: drafted from the speaker's list; no document was read for it. A screenshot of the real map would be stronger than this drawing.",
    ],
  });

  // ------------------------------------------------------------------ the data challenge
  // The answers to the question sent before the bootcamp. Adapted from the talk "The Flaws of Others"
  // (UT Health San Antonio, December 2026), slides "nineteen" and "spread"; the counts are in the order of that talk.
  const COUNTS = ["112,565", "113,310", "29,124", "112,565", "112,565", "95,708", "112,565 or 43,453", "112,565", "180,103", "1,387", "1,800,103", "112,565", "34,267", "6", "6", "113,310", "112,565", "113,310", "108,770"];

  // The board and the spread on one slide (two slides of the earlier candidate; the slide on the challenge itself was removed).
  D.use("answers", {
    id: "answers", section: "Data challenge", kicker: "Pre-bootcamp data challenge · Texas birth data · the first hour of the bootcamp",
    title: "Why is reproducibility *so hard?*",
    label: "The question, sent before the bootcamp",
    question: "How many live births occurred in Texas in 1969 to mothers residing in Texas?",
    lines: [
      "*Nineteen analysts.* The same file. The same data dictionary. The same source code.",
      "Seven agree on *112,565*.\nThere are *eleven* different answers.",
    ],
    answers: COUNTS, modal: "112,565", decades: 7,
    range: "Range: 6 to 1,800,103", ratio: "about 300,000×",
    close: {
      head: "The dataset did not support the question, yet it was answered *by humans and machines*.",
      text: "No field of the file says “live birth”, and “residing in Texas” has three readings in the data dictionary.",
    },
    notes: [
      "Before the bootcamp every participant receives a data challenge on Texas birth records, and with it one question: how many live births occurred in Texas in 1969 to mothers residing in Texas? In the first hour of the bootcamp they find all the answers side by side. Read the question aloud. Nineteen analysts; everyone opened the same file, with the same data dictionary and the same source code.\n\nADAPTED from the talk \"The Flaws of Others\" (UT Health San Antonio, December 2026), slides \"nineteen\" and \"spread\": the question, the nineteen counts, the plot, the range and the ratio. The question is item R3 of data_challenge/Assessment.tex, and Unit 7, Block B, returns to it. NEW: one slide in place of two, and the removal of the slide that described the challenge itself, at the speaker's request of December 15, 2026; the title, from the speaker's description of the first hour (\"Why is reproducibility so hard?\"); the tiles that turn like a departures board. The analyst who reported two numbers is shown one place later than in the San Antonio talk, so that both numbers stay in one row.\n\nCHECK: the source of the nineteen counts. The notes of the San Antonio talk say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). If the board should show the answers of a DAIR-3 cohort, replace the list COUNTS in deck.js. CHECK: \"the same source code\" follows the speaker's description of the challenge.",
      "Click. Every answer goes to its place on one axis, logarithmic, from one to ten million. Each dot is an analyst. Seven agree on 112,565; the tower is that answer and its near neighbors. Two analysts reported six births in Texas in 1969. The range is 6 to 1,800,103: a ratio of about 300,000. Eleven different answers to one question about one file. So the first question of the bootcamp is theirs: why so many?\n\nADAPTED: \"Seven agree on 112,565. Eleven different answers.\" Eleven counts the distinct values, the second number of the analyst who reported two (43,453, the hollow dot) included. NEW: the tiles travel to the axis and become the dots.",
      "Click. The dataset did not support the question, yet it was answered by humans and machines. The file has no flag for a live birth; it is the absence of certain mortality indicators, which were encoded differently across years. And \"residing in Texas\" has three readings: the resident flag, the place-of-residence field and the reporting-area field. Three readings, three counts. Nobody wrote back that the question needed a decision before it could be answered, and a count that does not state its decisions cannot be reproduced. The bootcamp starts here: in Unit 7 each team returns to this count and delivers annotated code that explains each decision.\n\nThe sentence on the band was given by the speaker on December 15, 2026; it replaces \"The variance is in the interpretation, and the interpretation was never written down.\" NEW: the line under it, shortened from the two reasons of the earlier candidate (source: the notes of the San Antonio talk, and curriculum/unit7_LLMs.tex, Block B). CHECK: the DAIR-3 curriculum speaks of \"different correct implementations\" and of \"the most defensible interpretation\"; the band now says that the dataset did not support the question.",
    ],
  });

  // ------------------------------------------------------------------ the curriculum
  // The eight units and the three years on one slide (two slides of the earlier candidate).
  D.use("hive", {
    id: "curriculum", section: "The curriculum", kicker: "The curriculum", title: "Eight units, *revised every year*",
    markLabel: "Shown today", flipLabel: "Turned over: what trainees do",
    units: [
      { name: "Responsible conduct and ethics", does: "Evaluate consent, representation and potential harms.", mark: true },
      { name: "Data management", does: "Document variables, provenance and conditions for sharing." },
      { name: "Rigorous statistical design", does: "Define the population, comparison and analysis." },
      { name: "Interpretable predictive models", does: "Justify features and report model performance." },
      { name: "Reproducible workflows", does: "Version code and rebuild the analysis environment.", mark: true },
      { name: "Data integration and meta-analysis", does: "Assess whether findings can be combined across studies." },
      { name: "Large language models and agents", does: "Check model outputs and document human review.", mark: true },
      { name: "Jackson Heart Study", does: "Use cohort documentation to interpret variables.", mark: true },
    ],
    years: [
      { year: "2024", head: "Launched the bootcamps", text: "Introduced the core curriculum and the digital learning system. Added content on large language models." },
      { year: "2025", head: "Refined preparation and assessment", text: "Revised learning objectives, assessments and pre-bootcamp materials. Expanded the curriculum to include agentic systems." },
      { year: "2026", head: "Added a common data challenge", text: "Relaunched a newly designed digital learning system." },
    ],
    notes: [
      "Eight units, from responsible conduct to the Jackson Heart Study. The four marked units are the ones shown today: ethics, reproducible workflows, large language models, and the Jackson Heart Study. On the left, what changed each year. 2024: the first bootcamps, with the core curriculum, the digital learning system, and content on large language models from the start. 2025: we revised the learning objectives, the assessments and the pre-bootcamp materials, and expanded the curriculum to include agentic systems. 2026: a common data challenge for everyone, the one you just saw, and the digital learning system relaunched with a new design; that system is ALICE. The revision of 2025 followed the method of the slides on outcomes, tasks and criteria.\n\nBASE: the eight titles, the eight descriptions and the three rows of years (as revised by the speaker on December 14, 2026). NEW: one slide in place of two, at the speaker's request of December 15, 2026; the title. Placed after the data challenge and directly before the demonstrations, the order proposed by Jing Liu (pedagogy, ALICE, pre-bootcamp challenge, curriculum overview, demos, then JHS). NEW: the mark \"Shown today\" on units 1, 5, 7 and 8, from the comment of Jing Liu (\"highlight the units that we will show in the demo: ethics, LLM, workflow, JHS\"). CHECK: that these are the four.",
      "Click. Every cell turns over. The front is the topic; the back is what a trainee does. Each of these is a verb that we can observe, as the slides on outcomes asked. The four marked units come next.",
    ],
  });


  // ------------------------------------------------------------------ demos
  D.use("demo", {
    id: "demo-ethics", section: "Demonstrations", n: 1, of: 3, title: "AI ethics",
    lead: "Unit 1 · Responsible conduct and ethics",
    notes: "The first demonstration. The three slides that follow belong to it: what trainees bring to the ethics sessions, the three questions the sessions build on, and what the room said about generative AI.\n\nBASE: the title \"Demo: AI ethics\". CHECK: the presenter, and whether anything runs live here; the mark on the right reads \"LIVE DEMO\".",
  });

  D.use("cloud", {
    id: "ethics-words", section: "Demonstrations", kicker: "Demo 1 · AI ethics · where trainees start",
    title: "Trainees arrive thinking about *privacy and compliance*",
    question: "What comes to mind when you think about ethics in data science?",
    rows: [
      [["Privacy", 3], ["IRB", 2], ["Confidentiality", 2]],
      [["Reproducibility", 2], ["Truth and honesty", 2], ["Transparency", 2]],
      [["Protecting patient data", 2], ["Integrity", 1], ["Security", 1], ["Fairness", 1]],
      [["Beneficence", 1], ["Safety", 1], ["Reliability", 1], ["Informed consent", 1], ["Health equity", 1]],
    ],
    source: "Slido word cloud from two sessions: Ann Arbor (May 18, 2026, 45 participants) and San Antonio (June 8, 2026, 27 participants).",
    notes: "At the start of the ethics session we ask one question: what comes to mind when you think about ethics in data science? The words arrive from the least frequent to the most frequent. Fairness, beneficence and health equity are there, in small type. The largest word is privacy, with IRB, confidentiality and protecting patient data around it. Trainees arrive thinking about privacy and compliance.\n\nBASE: the title, the question, the fifteen words, their three sizes, their rows and the source line. NEW: the order in which the words arrive, and the shape of the tiles.",
  });

  D.use("questions", {
    id: "ethics-questions", section: "Demonstrations", kicker: "Demo 1 · AI ethics · the sessions",
    title: "The ethics sessions build on *three questions*",
    from: "Ethics of Biomedical Data Science (Ann Arbor, May 2026) and Responsible Conduct of Research with AI (San Antonio, June 2026)",
    items: [
      { q: "How do core bioethical principles apply?", points: ["Autonomy, beneficence, nonmaleficence and justice", "Consent, privacy and secondary use of data", "Cases: the Havasupai, Henrietta Lacks, and the DAIR^3^ challenge with Texas birth data"] },
      { q: "How do principles expand in a sociotechnical systems framework?", points: ["Links among people, institutions and technology", "Effects on individuals and on populations", "Who the data represent, and who is left out"] },
      { q: "How are principles put into practice through governance?", points: ["Organizational, state and federal policy", "Community engagement and anticipatory governance", "Trainees draft a governance framework for public health data"] },
    ],
    notes: [
      "The two ethics sessions of 2026 build on three questions. First: how do the core bioethical principles apply? Autonomy, beneficence, nonmaleficence and justice; consent, privacy and the secondary use of data. The cases are the Havasupai, Henrietta Lacks, and our own data challenge with Texas birth data.\n\nBASE: all text on this slide. The third point of the first question reads in the base deck: \"Cases: the Havasupai, Henrietta Lacks, DAIR3 Challenge: using Texas birthrate data\".",
      "Click. Second: how do the principles expand in a sociotechnical systems framework? The links among people, institutions and technology; effects on individuals and on populations; who the data represent, and who is left out.",
      "Click. Third: how are principles put into practice through governance? Organizational, state and federal policy; community engagement and anticipatory governance. And the trainees draft a governance framework for public health data.",
    ],
  });

  D.use("polls", {
    id: "genai-norms", section: "Demonstrations", kicker: "Demo 1 · AI ethics · what the room said",
    title: "Trainees use generative AI often but lack *clear lab norms*",
    bars: {
      q: "How do you use generative AI in your research?", sub: "Top five of nine options. Select all that apply. 34 respondents.",
      rows: [
        { label: "Editing manuscripts for grammar or clarity", pct: 88 }, { label: "Writing emails or letters", pct: 71 }, { label: "Writing code", pct: 62 },
        { label: "Summarizing literature", pct: 59 }, { label: "Creating images", pct: 32 },
      ],
    },
    shares: {
      q: "Have you discussed appropriate uses of LLMs with your lab or research group?", unit: "27 respondents. One mark is one respondent.",
      rows: [
        { pct: 15, n: 4, label: "Yes, and it is very clear how I should be using LLMs", tone: "alert" },
        { pct: 52, n: 14, label: "Yes, but I am still uncertain about how to use LLMs appropriately" },
        { pct: 33, n: 9, label: "No", tone: "quiet" },
      ],
    },
    close: "DAIR^3^ trains faculty and staff together to *set norms in local settings*",
    source: "Slido polls, Responsible Conduct of Research with AI session, UT San Antonio, June 8, 2026.",
    notes: [
      "In San Antonio we asked the room how they use generative AI in their research. Thirty-four people answered and could choose several options. Eighty-eight percent edit manuscripts with it. Seventy-one percent write emails or letters. Sixty-two percent write code. Fifty-nine percent summarize literature.\n\nBASE: the title, both questions, every label and every percentage, and the source line; its two counts of respondents stand here under the two questions.",
      "Click. Then we asked: have you discussed appropriate uses of LLMs with your lab or research group? Fifteen percent said yes, and it is very clear how I should be using them. Fifty-two percent said yes, but I am still uncertain. A third said no.\n\nNEW and CHECK: the marks, one for each respondent. The base deck gives percentages of 27 respondents; 4, 14 and 9 respondents are the only whole numbers that give 15, 52 and 33 percent.",
      "Click. This is the case for training faculty and staff together: the norm is set in the lab, by the people who work there.\n\nBASE: the sentence, word for word.",
    ],
  });

  D.use("demo", {
    id: "demo-genai", section: "Demonstrations", n: 2, of: 3, title: "Generative AI",
    lead: "Unit 7 · Large language models and agents",
    notes: "Live demonstration. This slide stays up while it runs.\n\nBASE: the title \"Demo: generative AI\". CHECK: the presenter, and one line on what the room will see.",
  });
  // What trainees do with language models in Unit 7, and what the unit asks them to check. From curriculum/unit7_LLMs.tex.
  D.use("pairs", {
    id: "genai-tasks", section: "Demonstrations", kicker: "Demo 2 · Generative AI · Unit 7 in practice",
    title: "Trainees use LLMs on real research tasks and *verify every output*",
    cols: ["The task", "What trainees ask an LLM ensemble to do", "What we guide them to do"],
    rows: [
      { name: "Query a data dictionary", a: "Identify every field behind the Texas birth count, flag ambiguous wording, and write the query.", b: "Run the query, compare counts across teams, and deliver code that explains each decision." },
      { name: "Critique their own model report", a: "Find claims in the methods that cannot be reproduced from the text, or that conflict with a stated limitation.", b: "Check each critique against the model code before accepting or rejecting it." },
      { name: "Review an NIH grant", a: "Review a public proposal with one prompt for each of the five NIH review criteria.", b: "Compare with the actual panel summary: what the ensemble detected and what it missed." },
      { name: "Draft Specific Aims", a: "Given a Jackson Heart Study question and three candidate aims, evaluate which is most defensible.", b: "Verify every claim against the published papers, revise, and write the disclosure statement." },
    ],
    close: {
      head: "Every interaction is logged. Every failure is classified: *factual, logical, normative or structural*.",
      text: "The log, a governance protocol and a disclosure statement are deliverables of the unit.",
    },
    notes: [
      "What we teach in Unit 7, by example. Four tasks that trainees give to an ensemble of language models: several models answer, and each critiques the others. First, the data dictionary: identify every field behind the Texas birth count, flag ambiguous wording, write the query. Second, their own model report from Unit 4: find claims that cannot be reproduced from the text or that conflict with a stated limitation. Third, a public NIH proposal, with one prompt for each of the five review criteria. Fourth, a Specific Aims page on Jackson Heart Study data; the prompt we teach never says \"write my Specific Aims\". It gives the question, the prior work and three candidate aims, and asks which structure is most defensible.\n\nNEW: this slide, made on December 15, 2026 after the comment of Jing Liu (\"examples of what we ask students to use LLM to do and then what we guide them for\"). Source: curriculum/unit7_LLMs.tex, section \"AI Agents for Technical Tasks\" (Block B and the model report critique) and section \"AI Agents for Grant Review and Manuscript Preparation\" (Blocks A and B). The sentences are shortened from that text. CHECK: with the presenter of this demonstration, that these four are the examples to show.",
      "Click. And what we guide them to do with each answer. Run the query and compare counts across teams; the deliverable is code that explains each decision. Check each critique against the model code before accepting or rejecting it. Compare the ensemble's review with the actual summary statement of the panel: what it detected, what it missed. Verify every claim about the Jackson Heart Study against the published papers, revise, and write the disclosure statement. One rule to say aloud: federal agencies prohibit uploading unpublished proposals to unapproved AI systems; the proposals used in class are public examples.\n\nSource: the same sections; the rule on unpublished proposals is in the introduction of the section on grant review.",
      "Click. The frame around all four: every interaction with the ensemble is logged, and every failure of a model is classified as factual, logical, normative or structural, each with its own way of verification. The log, the governance protocol of the team and a disclosure statement fit for a publication are deliverables of the unit.\n\nSource: curriculum/unit7_LLMs.tex, section \"The Ethics of AI Agents\" (the four types of invalidation; assessment items 2, 4 and 9). The curriculum's word is \"invalidation\"; the slide says \"failure\".",
    ],
  });

  D.use("demo", {
    id: "demo-repro", section: "Demonstrations", n: 3, of: 3, title: "Reproducible workflow",
    lead: "Unit 5 · Reproducible workflows",
    links: [{ label: "Full set of slides:", url: "https://github.com/gjhunt/repro_course" }, { label: "For today:", url: "https://github.com/gjhunt/repro_course/blob/main/slides/00_goals.pdf" }],
    notes: "Live demonstration. This slide stays up while it runs. The two links open in the browser.\n\nBASE: the title and the two links.",
  });

  // The content of the third demonstration, from ../johann_demo.md ("Everyday Reproducibility": reproducibility and its goals).
  D.use("honeycomb", {
    id: "repro-goals", section: "Demonstrations", kicker: "Demo 3 · Reproducible workflow · what are we really trying to achieve?",
    title: "Reproducibility has *six distinct goals*", backLabel: "GOAL",
    units: [
      { name: "Exactly reproducible", does: "The code produces every plot, table and number in the paper, from the most original data." },
      { name: "User friendly", does: "Easy to access, install and run, with minimal disruption to the user’s system." },
      { name: "Transparent", does: "Easy to inspect, understand and modify. Key analytical choices are highlighted." },
      { name: "Reusable", does: "Portable and modular, so that others may build upon the project." },
      { name: "Archived", does: "In file and physical formats suitable for long-term preservation." },
      { name: "Version controlled", does: "This aids transparency. Ultimately, it is most valuable for you." },
    ],
    side: {
      cap: "Words that start with R", items: ["Reproducibility", "Replicability", "Repeatability", "Robustness", "Rigor"], mark: 0,
      note: "Our focus: *computational reproducibility*",
      close: "These are distinct goals.\nThey pose\n*distinct challenges*.",
    },
    notes: [
      "The opening of the unit on reproducible workflows. Reproducibility, and other words that start with R: replicability, repeatability, robustness, rigor. Our focus is computational reproducibility. Then the question of the unit: what are we really trying to achieve? Six goals: exactly reproducible, user friendly, transparent, reusable, archived, version controlled.\n\nNEW: this slide, made on December 15, 2026 from johann_demo.md (\"Everyday Reproducibility\", sections \"Reproducibility...\" and \"Goals\"), so that the content of the demonstration is in the deck. The five words, the focus and the six goals are from that file, in its order. CHECK: with the presenter, whether the demonstration uses these slides or the slides at github.com/gjhunt/repro_course.",
      "Click. Each goal turned over, with what it asks of a project. Exactly reproducible: all the code from the most original data to the final results, producing the plots, tables and numbers of the paper, with dependencies and random seeds specified. User friendly: minimal effort to install and run. Transparent: organized and documented, with the key analytical choices highlighted. Reusable: portable and modular. Archived: in formats suitable for long-term preservation. Version controlled: it aids transparency, and it is most valuable for you. These are distinct goals, and they pose distinct challenges.\n\nSource: johann_demo.md, one section for each goal; each back is shortened from its section. \"These are distinct goals. They pose distinct challenges.\" is from the file.",
    ],
  });

  D.use("discuss", {
    id: "repro-everyday", section: "Demonstrations", kicker: "Demo 3 · Reproducible workflow · the focus of the unit",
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
      "The focus of the unit is everyday reproducibility: most of the six goals are readily achievable for everyday projects. The harder challenges are named and set aside: restricted-access datasets, massive datasets, proprietary software, and highly computationally intensive code.\n\nNEW: this slide, from johann_demo.md, section \"Focus: Everyday reproducibility\". The title was drafted for this deck.",
      "Click. The unit opens with a discussion, and the same five questions work in any research group. Which goals have you attempted, and which do you regularly strive for? What challenges have you run into? Any notable experiences? What lessons have you learned? What tools do you find helpful? Put one or two to the room.\n\nSource: johann_demo.md, section \"Discussion\", word for word except \"interesting or notable\" for \"interesting / notable\". NEW: the label \"try it with your own team\", after the request of ODSS for something attendees could reuse with their own teams.",
    ],
  });

  // ------------------------------------------------------------------ data for in-depth projects
  // From ../JHS_Rigor_and_Reproducibility_Unit.pdf (Unit 8: "Rigor & Reproducibility with Jackson Heart Study Data", three pages).
  D.use("feature", {
    id: "jhs", section: "Data", kicker: "Powerful datasets that we leverage · Unit 8",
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
      "After the three demonstrations, the fourth unit shown today. The Jackson Heart Study investigates genetic and environmental risk factors for cardiovascular disease in African American adults, paired with community outreach and biomedical research training. It is the data set for in-depth projects, and the unit has been part of the curriculum since the first year.\n\nBASE: the title (\"Powerful datasets that we leverage: Jackson Heart Study: comprehensive data for in-depth projects\"). The sentence on the study is from JHS_Rigor_and_Reproducibility_Unit.pdf, page 1 (\"About the Jackson Heart Study\"), nearly word for word. The slide was rewritten from that file on December 15, 2026; the earlier version followed curriculum/unit8_JHS.tex.",
      "Click. The three objectives of the unit. Theory to practice: apply the skills of Units 1 to 7 to authentic JHS datasets. Data architecture: the three longitudinal exams, annual follow-up, surveillance of cardiovascular events and mortality, clinical biomarkers, whole-genome and exome sequencing, and the TOPMed multi-omics; the hands-on exercise matches research questions to exact variables across exam cycles, using the codebooks. Research pathways: governance, ethics and repositories.\n\nSource: the same file, page 1 (\"Core unit objectives\") and page 2 (\"Mastering JHS Data Architecture & Codebooks\"). The text of the cards is shortened from those pages.",
      "Click. From data access to a scholar-led project, in four steps: a manuscript or ancillary study proposal to the Publications and Presentations Subcommittee; the data request form, data use agreements and human subjects ethics; retrieval from the appropriate repository; and a reproducible analysis that becomes a project or a manuscript after the bootcamp. The unit teaches three access pathways: the JHS Coordinating Center, NIH BioLINCC for phenotype data and biospecimens, and NIH dbGaP for genotype and multi-omics data. From here to what trainees did after the bootcamp.\n\nSource: the same file, page 3 (\"From Data Access to Scholar Research Outcomes\"). CHECK with the Jackson State colleagues: the wording of the four steps, shortened here; the second step is headed \"Governance & Ethics\" in the file and \"Data use agreement\" on the slide, because the third card already carries the words governance and ethics.",
    ],
  });

  // ------------------------------------------------------------------ results
  D.use("tally", {
    id: "projects", section: "Results", kicker: "The year after", title: "What trainees did after the bootcamp",
    total: { n: 82, text: "implementation projects by the 2024 and 2025 cohorts" },
    parts: [{ n: 47, label: "Biomedical research projects" }, { n: 22, label: "Research-resource projects" }, { n: 13, label: "Teaching projects" }],
    notes: [
      "From data for in-depth projects to the projects themselves. The third component is the year after. The 2024 and 2025 cohorts carried out 82 implementation projects; the room saw this number on the slide of reach and participants.\n\nBASE: all numbers and labels (47 + 22 + 13 = 82). Placed after the Jackson Heart Study at the speaker's request of December 15, 2026. CHECK: the same numbers are also on slide 7 (reach and participants); if once is enough, delete this slide here or the block \"projects\" there.",
      "Click. Forty-seven were biomedical research projects.",
      "Click. Twenty-two built research resources.",
      "Click. Thirteen were teaching projects: the practice passed on.",
    ],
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
    notes: [
      "One project in detail. Giulia Carli and Prabesh Kanel, University of Michigan. Their question: how does white matter lesion burden relate to motor and cognitive outcomes in Parkinson's disease?\n\nBASE: all text on this slide, the three numbers and the two photographs. The title of the base slide is \"Implementation project highlight: Strengthening evidence synthesis in Parkinson's disease\"; its first part is the line above the title here.",
      "Click. How DAIR-3 helped. They focused the question by defining the population, the exposure and the outcomes, and they set eligibility criteria before screening. They searched systematically, and the data extraction was independent and blinded. Units 3 and 6 at work.\n\nCHECK: \"Units 3 and 6\" is the speaker's line, not on the slide; confirm or drop.",
      "Click. The search identified 2,042 records. Each square is one record.\n\nNEW: the drawing, one square for each record.",
      "Click. 456 abstracts were screened.\n\nCHECK: the drawing shows the 456 as part of the 2,042, and the 96 as part of the 456. Confirm that this is the flow of the review.",
      "Click. 96 studies were selected for full-text review.",
      "Click. And the practice went further than the paper: Carli and Kanel applied it when supervising students and research staff.",
    ],
  });

  // The first version of the base deck had a slide for one trainee, Temitope Olorunfemi ("Improving a neuron-counting
  // workflow", 16% and 8% as two bars). The second version moves that project into the sample below. To bring the slide back, add:
  //   D.use("case", { id: "olorunfemi", section: "Results", kicker: "One trainee", title: "Improving a neuron-counting workflow",
  //     img: "trainee_olorunfemi", name: "Temitope Olorunfemi", org: "University of Minnesota Duluth",
  //     measure: "Relative error in the trainee’s neuron-counting pipeline", unit: "%",
  //     before: { v: 16, label: "Earlier workflow" }, after: { v: 8, label: "Revised workflow" },
  //     also: "Olorunfemi also incorporated DAIR^3^ materials into university courses.", notes: ["", "", ""] });

  D.use("samples", {
    id: "samples", section: "Results", kicker: "One of each kind", title: "A sample of implementation projects",
    cols: [
      { cap: "Biomedical research", head: "More accurate neuron counts", text: "A computer vision workflow cut relative counting error from *16%* to *8%*.", name: "Temitope Olorunfemi", org: "University of Minnesota Duluth", img: "trainee_olorunfemi" },
      { cap: "Research resources", head: "Sharing data on vocal aging", text: "A public repository that supports responsible sharing of voice data from veterans.", name: "Yunting Yin", org: "Stony Brook University", img: "trainee_yin" },
      { cap: "Teaching", head: "Evaluating AI answers", text: "Neuroscience class assignments to guide students to assess answers from large language models.", name: "Bryan Fowler", org: "University of Texas San Antonio", img: "trainee_fowler" },
    ],
    notes: [
      "One project of each kind. Biomedical research: Temitope Olorunfemi, University of Minnesota Duluth, counts neurons. A computer vision workflow cut the relative counting error from 16 percent to 8 percent. Half the error.\n\nBASE: all text on this slide. NEW: the three photographs, which the first version of the base deck showed and the second does not.",
      "Click. Research resources: Yunting Yin, Stony Brook University, built a public repository that supports responsible sharing of voice data from veterans.",
      "Click. Teaching: Bryan Fowler, University of Texas San Antonio, wrote neuroscience class assignments that guide students to assess answers from large language models. The practice reached the classroom.",
    ],
  });

  D.use("followup", {
    id: "followup", section: "Results", kicker: "Follow-up survey", title: "What the 2025 cohort reported at follow-up",
    asked: 69, answered: 50, lead: "*50 of 69* trainees responded. The program enabled the following:",
    rings: [
      { pct: 98, label: "Better understanding of rigor and reproducibility" },
      { pct: 98, label: "Better able to ensure rigor and reproducibility in their work" },
      { pct: 92, label: "Better able to apply data science and AI methods" },
    ],
    callout: { num: "87.5%", text: "changed how they do research", sub: "42 of 48 respondents to this item" },
    notes: [
      "The 2025 cohort, a year later. Fifty of 69 trainees answered the follow-up survey.\n\nBASE: the title, \"n=50\", \"The program enabled the following\", the four percentages and their labels. CHECK: \"50 of 69\" and \"42 of 48 respondents to this item\" are from the first version of the base deck; the second version gives only n=50 and 87.5%. They are kept here because 87.5% is 42 of 48, not a share of 50.",
      "Click. Ninety-eight percent reported a better understanding of rigor and reproducibility. Ninety-eight percent, better able to ensure it in their own work. Ninety-two percent, better able to apply data science and AI methods.",
      "Click. The number that matters most: 87.5 percent changed how they do research. These are self-reports; the discussion at the end can take up what stronger evidence would look like.",
    ],
  });

  D.use("quotes", {
    id: "valued", section: "Results", kicker: "In their words", title: "What trainees valued",
    main: {
      text: "The DAIR^3^ program played a pivotal role in this transition. Through its emphasis on reproducible workflows and AI‑driven biomedical data analysis, I was able to strengthen my research and teaching portfolio well beyond my previous role as a Systems Analyst. I am truly grateful for the support and opportunities the DAIR^3^ experience provided, and I look forward to applying these skills in my new role.",
      name: "Khodeza Begum Mitchell", role: "Assistant Professor of Research\nUniversity of Texas at El Paso", img: "trainee_mitchell",
    },
    side: { text: "We especially came away with newfound knowledge about how to ensure that we are handling our metadata and statistical approaches in a reproducible and effective manner.… We both have since incorporated these data considerations into research grants that we have submitted to the NIH and other foundations.", by: "Anonymous 2025 cohort respondent" },
    notes: [
      "In their words. Khodeza Begum Mitchell, now Assistant Professor of Research at the University of Texas at El Paso. Read the middle sentence: through its emphasis on reproducible workflows and AI-driven biomedical data analysis, I was able to strengthen my research and teaching portfolio well beyond my previous role as a Systems Analyst.\n\nBASE: both quotations, the attribution and the photograph, from version 3 of the base deck (December 15, 2026), which gives the first quotation at full length and replaces the second.",
      "Click. And a team: what they learned about handling metadata and statistical approaches reproducibly has since gone into grant applications submitted to the NIH and to foundations.\n\nBASE: word for word, the mark of omission included.",
    ],
  });

  // ------------------------------------------------------------------ next
  D.use("mosaic", {
    id: "numbers", section: "Next", kicker: "What we told you", title: "Three years of DAIR^3^, in six numbers",
    cells: [
      { n: 3, label: "years of bootcamps" }, { n: 6, label: "bootcamps in three cities" }, { n: 225, label: "trainees" },
      { n: 58, label: "institutions represented" }, { n: 82, label: "implementation projects, 2024 and 2025 cohorts" }, { n: 8, label: "curriculum units" },
    ],
    notes: "Tell them what you told them. Three years, six bootcamps, 225 trainees from 58 institutions; 82 projects from the first two cohorts; eight units, each with outcomes, tasks and criteria that agree.\n\nNEW: this slide. Every number is on an earlier slide of the base deck.",
  });

  D.use("roadmap", {
    id: "online", section: "Next", kicker: "Next steps and discussion", title: "Taking DAIR^3^ online",
    qr: SITE_QR,
    cols: [
      { tag: "Year 4", head: "Offer the last in-person training and develop the virtual course", text: "Refine preparation and mentoring. Adapt the hands-on exercises and feedback for remote learners." },
      { tag: "Year 5", head: "Offer the course online", text: "Plan a formal online offering, followed by freely available, self-paced materials. English and Spanish materials in year 5." },
    ],
    ask: "Discussion: How to better advance NIH goals?",
    contact: [["Program and curriculum:", "dair-3.org"], ["Contact:", "dair3-contact@umich.edu"]],
    notes: [
      "Next. Year 4: the last in-person training, and the development of the virtual course. Refine preparation and mentoring, and adapt the hands-on exercises and the feedback for remote learners.\n\nBASE: the two headings and the discussion question. CHECK: the sentence under each heading and the contact line are from the first version of the base deck; the second version does not carry them. \"English and Spanish materials in year 5\" was set by the speaker.",
      "Click. Year 5: offer it online, then release freely available, self-paced materials, with English and Spanish materials in year 5.",
      "Click. And the discussion: how can this program better advance NIH goals? Stop here and listen. The QR code at the top right opens https://dair-3.org, the same code as on the first slide. This is the last slide of the talk; the one after it holds the settings of the deck.",
    ],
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
