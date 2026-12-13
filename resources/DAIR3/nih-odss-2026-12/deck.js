// DAIR3 briefing for NIH program officers and R25 training programs, December 2026.
//
// The running order and all the text. Every slide is a reusable module from resources/deck/modules.
// Base: "DAIR3-NIH-ODSS presentation Dec. 2026.pptx.pdf" (one folder up). In the notes:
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

  // ------------------------------------------------------------------ opening
  D.use("title", {
    kicker: "NIH program officer briefing",
    by: "The DAIR^3^ team",
    award: "NIGMS research education award R25GM151182",
    photo: "photo_classroom",
    notes:
      "Leave this slide up while the room settles. The name spells the mark: Data, AI, Intensive, Research give DAIR; Research, Rigor and Reproducibility are the three R's of the cube.\n\nBASE: title, award number, photograph. NEW: the animation of the name. NEW: every slide carries, bottom right, the first seven characters of the SHA-256 hash of its own text. Change one word and the hash changes. It is a small demonstration of what Unit 5 teaches.",
  });

  D.use("plan", {
    id: "plan", section: "Opening", kicker: "Today",
    title: "Guidelines for rigor are plentiful. DAIR^3^ trains *the practice*.",
    parts: [
      { name: "The program", tag: "Whom we train, and how we train them." },
      { name: "The curriculum", tag: "Its design, its data and its tools. Three live demonstrations." },
      { name: "The results", tag: "Reach, what trainees did next, and the plan to go online." },
    ],
    notes: [
      "One sentence for the whole briefing: guidelines exist; what researchers lack is the practice, and the practice is what DAIR-3 trains.\n\nNEW: this slide and its sentence. The base deck has no agenda slide.",
      "Click. Three parts. The program: who we train and how. The curriculum: how it is designed, the data it uses, the platform, and three short demonstrations. The results: who came, what they did afterwards, and where we go in years 4 and 5.\n\nNEW: the three parts and their wording.",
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
      "Their impact is limited.",
      "Researchers need practical skills and mindset to translate guidelines into actual practices, and pass along such practices to trainees and colleagues.",
    ],
    picture: { docs: ["FAIR", "CONSORT", "STROBE", "PRISMA", "ARRIVE", "TRIPOD", "MIAME"], gap: "The gap", bridge: "Skills + mindset", practice: "Daily\npractice", reach: ["Trainees", "Colleagues"] },
    notes: [
      "Guidelines are plentiful. The pile on the right holds seven that most of this room knows.\n\nBASE: the three sentences, word for word. NEW: the drawing. CHECK: the seven names in the pile (FAIR, CONSORT, STROBE, PRISMA, ARRIVE, TRIPOD, MIAME) are examples chosen in drafting.",
      "Click. Their impact is limited: between the documents and what happens at the bench or at the keyboard there is a gap.",
      "Click. What closes the gap is skills and mindset, and a researcher who has them passes them to trainees and colleagues. That is the design of the program.",
    ],
  });

  D.use("split", {
    id: "teams", section: "The program", kicker: "Whom we train", title: "Why train teams of current researchers", photo: "photo_teams",
    lines: [
      { head: "Faculty shape the study" },
      { head: "Research staff shape the workflow “on the ground”" },
      { head: "Complementary perspectives and skills", text: "Together they shape current research practices and train the future research workforce." },
    ],
    notes: [
      "We train people who are already doing research. Faculty decide the design of the study.\n\nBASE: the three statements and the photograph. The third statement of the base deck reads: \"They provide complementary perspectives and skills to shape the current research practices and train the future research workforce.\" It is split here into a heading and a sentence.",
      "Click. Research staff decide how the work is actually done.",
      "Click. A team that comes together goes home with both views, and trains the next people in the lab.",
    ],
  });

  D.use("stages", {
    id: "components", section: "The program", kicker: "How we train", title: "Training components",
    stages: [
      { when: "Before the bootcamp", head: "Prepare", text: "Trainees complete a data challenge." },
      { when: "Six-day bootcamp", head: "Practice", text: "Teams work through hands-on exercises. Each trainee leaves with an implementation plan." },
      { when: "Year after the bootcamp", head: "Apply and teach", text: "Trainees work on a research or teaching project with a mentor, then share methods at home." },
    ],
    notes: [
      "Three components. Before the bootcamp, trainees complete a data challenge, so that everyone arrives having touched the same data.\n\nBASE: all text on this slide.",
      "Click. Six days in person. Teams work through hands-on exercises, and each trainee leaves with an implementation plan.",
      "Click. Then a year with a mentor, on a research or teaching project, and the methods go home with them.",
    ],
  });

  // ------------------------------------------------------------------ the curriculum
  D.use("honeycomb", {
    id: "curriculum", section: "The curriculum", kicker: "Eight units", title: "The curriculum", flipLabel: "What trainees do in each unit",
    units: [
      { name: "Responsible conduct and ethics", does: "Evaluate consent, representation and potential harms." },
      { name: "Data management", does: "Document variables, provenance and conditions for sharing." },
      { name: "Rigorous statistical design", does: "Define the population, comparison and analysis." },
      { name: "Interpretable predictive models", does: "Justify features and report model performance." },
      { name: "Reproducible workflows", does: "Version code and rebuild the analysis environment." },
      { name: "Data integration and meta-analysis", does: "Assess whether findings can be combined across studies." },
      { name: "Large language models and AI agents", does: "Check model outputs and document human review." },
      { name: "Jackson Heart Study", does: "Use cohort documentation to interpret variables." },
    ],
    notes: [
      "Eight units, from responsible conduct to the Jackson Heart Study. The next slide says what changed each year.\n\nBASE: the eight titles and the eight descriptions. CHECK: the base deck reads \"Large language models and SI agents\"; this slide reads \"AI agents\".",
      "Click. Every cell turns over. The front is the topic; the back is what a trainee does. Each of these is a verb that we can observe. Hold that thought for three slides.",
    ],
  });

  D.use("timeline", {
    id: "changes", section: "The curriculum", kicker: "Three cohorts", title: "How the curriculum changed each year",
    years: [
      { year: "2024", head: "Launched the bootcamps", text: "Introduced the core curriculum and ALICE learning materials in Ann Arbor and Jackson.", chips: ["Ann Arbor", "Jackson", "ALICE"] },
      { year: "2025", head: "Refined preparation and assessment", text: "Revised learning objectives, assessments and pre-bootcamp materials.", chips: ["Learning objectives", "Assessments", "Pre-bootcamp materials"] },
      { year: "2026", head: "Added a common data challenge", text: "Expanded AI-agent instruction, added a Jackson Heart Study unit and updated ALICE.", chips: ["Data challenge", "AI agents", "Jackson Heart Study", "ALICE"] },
    ],
    notes: [
      "2024: the first two bootcamps, in Ann Arbor and Jackson, with the core curriculum and the ALICE learning materials.\n\nBASE: all three rows. NEW: the labels under each row repeat words of the row.",
      "Click. 2025: we revised the learning objectives, the assessments and the materials that trainees receive before the bootcamp. The next three slides show the method behind that revision.",
      "Click. 2026: a common data challenge for everyone, more on AI agents, the Jackson Heart Study unit, and an updated ALICE.",
    ],
  });

  // ------------------------------------------------------------------ design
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
      { name: "Curricular coherence", art: "coherence", text: "Every lesson carries its learning outcome. Every assessment item attaches to one outcome and has a banded rubric." },
      { name: "Verification by several agents", art: "agents", text: "In learner mode, critics check each reply of the tutor against the outcome of the lesson. In researcher mode, independent agents examine a draft before it is used." },
      { name: "Written assignments with AI-assisted grading", art: "grading", text: "Trainees submit written work. AI proposes a score, a rubric band and feedback. The instructor confirms or amends." },
      { name: "Measures of metacognition", art: "meta", note: "Schematic. It shows no data.", text: "Each trainee is compared with the cohort, for one lesson or for the whole course." },
      { name: "Visual maps and agile navigation", art: "map", text: "The course is a map. A trainee sees where they are and reaches any lesson in one step." },
    ],
    notes: [
      "ALICE is the platform where trainees meet the curriculum. Five things it does. First, coherence: every lesson carries its outcome, every assessment item attaches to one outcome, and every item has a banded rubric. The triangle of three slides ago is built into the platform.\n\nNEW: this slide; the base deck has only the title \"Interactive system: ALICE\". Sources: the speaker's list of five capabilities; for capability 1, the manuscript \"From elenchus to explanation\", section \"The alignment chain\". The expansion of the name, Adaptive Learning Intelligence via Cognitive Engines, was given by the speaker.",
      "Click. Second, verification by several agents. One agent writes; independent critics examine the draft; a harmonizer reconciles them; every critique is kept on record. In learner mode the critics check the tutor: did it question first, and explain only once the outcome was demonstrated? In researcher mode the same pattern examines a draft before it is used.\n\nSource for learner mode: \"From elenchus to explanation\", sections \"Two policies, one platform\" and \"Adversarial review of the gate\". CHECK: the sentence on researcher mode was drafted from the speaker's list; no document was read for it. CHECK: in the deployed learner mode the review is advisory (verdicts are recorded and the draft is delivered); the drawing therefore shows a record and no revision loop.",
      "Click. Third, written assignments. The trainee submits; the work is sealed; AI proposes a score, a rubric band and feedback for each item; the instructor confirms or amends, and closes the round. A resubmission opens a new round.\n\nSource: \"From elenchus to explanation\", section \"The evidence workflow\".",
      "Click. Fourth, measures of metacognition: each trainee compared with the cohort, for one lesson or for the whole course.\n\nCHECK: drafted from the speaker's list; no document was read for it. The drawing is a schematic and shows no data. Replace it with a screenshot if one is available.",
      "Click. Fifth, visual maps and agile navigation: the course as a map, with the trainee's position on it. Then go to the live system.\n\nCHECK: drafted from the speaker's list; no document was read for it. A screenshot of the real map would be stronger than this drawing.",
    ],
  });

  // ------------------------------------------------------------------ data
  D.use("feature", {
    id: "jhs", section: "Data", kicker: "Powerful datasets that we leverage",
    title: "Jackson Heart Study: comprehensive data for *in-depth projects*",
    lead: "Unit 8 gives trainees three hours on the cohort, its data and the way to request them.",
    cards: [
      { cap: "Lesson 1", head: "Read the study design", text: "The purpose, population and exams of the cohort. Clinical, survey and genetic data across study phases." },
      { cap: "Lesson 1", head: "Use the codebooks", text: "Trainees locate the variables for a research question and justify each choice." },
      { cap: "Lesson 2", head: "Request the data", text: "Manuscript proposals, data use agreements and ethical considerations. Trainees draft a mock proposal." },
    ],
    notes: [
      "The Jackson Heart Study is the data set for in-depth projects. Unit 8 is new this year.\n\nBASE: the kicker and the title (\"Powerful datasets that we leverage: Jackson Heart Study: comprehensive data for in-depth projects\"). The base slide has no other content.",
      "Click. Three things trainees do: read the study design, use the codebooks to find the variables for a question, and learn how data are requested, with a mock manuscript proposal.\n\nNEW: the lead and the three cards, from curriculum/unit8_JHS.tex (time, learning objectives and assessment instruments). CHECK: add what the Jackson State colleagues want said about the cohort itself; nothing about its size or history is on this slide because the repository does not state it.",
    ],
  });

  D.use("feature", {
    id: "challenge", section: "Data", kicker: "Data challenge · Texas birth data",
    title: "The complexity of *seemingly simple* data",
    lead: "The task: project underweight newborns and newborn mortality, by county in Texas, for *2030*.",
    axis: {
      from: 1969, to: 2100, ticks: [1969, 1990, 2020, 2050, 2075, 2100],
      bars: [
        { label: "NCHS", sub: "birth records, 100+ variables", a: 1969, b: 1989, fade: true },
        { label: "SEER", sub: "county population estimates", a: 1969, b: 2020 },
        { label: "SEDAC", sub: "county population projections", a: 2020, b: 2100 },
      ],
      mark: { year: 2030, label: "2030" },
    },
    cards: [
      { cap: "The request", head: "Projections by county", text: "A planning commission also asks for the socioeconomic factors associated with both outcomes, and a comparison with other states." },
      { cap: "The difficulty", head: "Three sources, chained", text: "Individual births, population estimates and projections do not share units, years or categories." },
      { cap: "The product", head: "An executive report", text: "Accompanied by an appendix of technical material." },
    ],
    notes: [
      "The common data challenge of 2026. Every trainee receives it before the bootcamp. The task sounds simple: project underweight newborns and newborn mortality by county in Texas for 2030.\n\nBASE: the kicker and the title (\"Data challenge: Texas birth rate data: showcasing the complexity of seemingly simple data\"), divided here between the line above the title and the title. NEW: everything else, from data_challenge/DataChallenge.tex.",
      "Click. The data. Individual birth records from the National Center for Health Statistics, from 1969, with over a hundred variables. County population estimates from SEER, 1969 to 2020. County projections from SEDAC, 2020 to 2100. No single source reaches the question.\n\nCHECK: the challenge document gives two end years for the birth records (1986 and 1988). The bar fades out near 1988 and the slide states no end year.",
      "Click. The target is 2030, beyond the birth records by four decades. Trainees must chain three sources that do not share units, years or categories, and deliver an executive report with a technical appendix. A birth certificate looks simple. The analysis has every problem the eight units address.\n\nCHECK: \"do not share units, years or categories\" is a summary made in drafting.",
    ],
  });

  // The answers to the question sent before the bootcamp. Adapted from the talk "The Flaws of Others"
  // (UT Health San Antonio, December 2026), slides "nineteen" and "spread"; the counts are in the order of that talk.
  const COUNTS = ["112,565", "113,310", "29,124", "112,565", "112,565", "95,708", "112,565 or 43,453", "112,565", "180,103", "1,387", "1,800,103", "112,565", "34,267", "6", "6", "113,310", "112,565", "113,310", "108,770"];

  D.use("board", {
    id: "answers", section: "Data", kicker: "Pre-bootcamp data challenge · the first hour",
    title: "The bootcamp opens with *every answer* on one board",
    label: "The question, sent before the bootcamp",
    question: "How many live births occurred in Texas in 1969 to mothers residing in Texas?",
    lines: [
      "*Nineteen analysts.* The same file. The same data dictionary. The same source code.",
      "Seven agree on *112,565*. The board holds *eleven* different answers.",
    ],
    answers: COUNTS, modal: "112,565",
    notes: [
      "Before the bootcamp every participant receives one question with the challenge: how many live births occurred in Texas in 1969 to mothers residing in Texas? In the first hour of the bootcamp they find all the answers side by side. Read the question aloud.\n\nADAPTED from the talk \"The Flaws of Others\" (UT Health San Antonio, December 2026), slide \"nineteen\": the question, the nineteen counts and their order. The question is item R3 of data_challenge/Assessment.tex, and Unit 7, Block B, returns to it. NEW: the title, and the tiles that turn like a departures board.\n\nCHECK: the source of the nineteen counts. The notes of the San Antonio talk say that they come from the ELEVATE workshop (nineteen instructors, each one working with a language model). If the board should show the answers of a DAIR-3 cohort, replace the list COUNTS in deck.js; both slides are drawn from it.",
      "Click. Nineteen analysts. Everyone opened the same file, with the same data dictionary and the same source code.\n\nCHECK: \"the same source code\" follows the speaker's description of the challenge. The challenge document gives the code that opens the file (data_challenge/DataChallenge_Analysis.tex).",
      "Click. Seven agree on 112,565. Eight values appear once. One analyst reported two numbers. Eleven different answers to one question about one file. So the first question of the bootcamp is theirs: why so many?\n\nADAPTED: \"Seven agree on 112,565. Eleven different answers.\" Eleven counts the distinct values on the board, the second number of the analyst who reported two (43,453) included.",
    ],
  });

  D.use("spread", {
    id: "spread", section: "Data", kicker: "Pre-bootcamp data challenge · the same nineteen answers",
    title: "Why so many answers? *Why is reproducibility so hard?*",
    answers: COUNTS, modal: "112,565", decades: 7,
    range: "Range: 6 to 1,800,103", ratio: "about 300,000×",
    points: [
      { head: "The question leaves decisions open", text: "No field says “live birth”. “Residing in Texas” has three readings in the data dictionary." },
      { head: "Nineteen people answered anyway", text: "A count that does not state its decisions cannot be checked, and cannot be reproduced." },
    ],
    close: {
      head: "The variance is in the interpretation, and the interpretation was *never written down*.",
      text: "The bootcamp starts here. In Unit 7 each team returns to this count and delivers code that states every decision.",
    },
    notes: [
      "The same nineteen answers on one axis, logarithmic, from one to ten million. Each dot is an analyst. The tower is the most frequent answer and its near neighbors. The two dots at the far left reported six births in Texas in 1969. The range is 6 to 1,800,103: a ratio of about 300,000.\n\nADAPTED from \"The Flaws of Others\", slide \"spread\": the plot, the range and the ratio. The analyst who reported two numbers appears at both, hollow at 43,453. NEW: the title, which is the question put to the participants.",
      "Click. Why they differ. The file has no flag for a live birth; it is the absence of certain mortality indicators, which were encoded differently across years. And \"residing in Texas\" has three readings: the resident flag records whether the mother resides in the reporting area; the place-of-residence field encodes the mother's state; the reporting-area field records where the birth was registered. Three readings, three counts.\n\nADAPTED: the two reasons, from the notes of the San Antonio talk; the same account is in curriculum/unit7_LLMs.tex, Block B (in a commented paragraph). CHECK: the San Antonio slide reads \"The question was ill-posed. It cannot be answered from the file as asked.\" The DAIR-3 curriculum reads \"different correct implementations of this query return different counts\" and asks for \"the most defensible interpretation\". This slide follows the curriculum: \"The question leaves decisions open.\"",
      "Click. Nineteen people answered anyway. Nobody wrote back that the question needed a decision before it could be answered. A count that does not state its decisions cannot be checked, and it cannot be reproduced. An AI agent will do the same: it follows the instruction that it is given, and the instruction was to count.\n\nADAPTED: \"Nineteen people answered anyway.\" NEW: the sentence under it, drafted for this deck; the San Antonio slide reads \"No answer can be justified.\" The remark on agents is from the San Antonio slide and is left to the speaker.",
      "Click. This is why reproducibility is hard: the variance is in the interpretation, and the interpretation was never written down. Everything in the eight units follows from this hour. In Unit 7 each team returns to this count, and its deliverable is annotated code that explains each decision; that code then enters the reproducible pipeline of Unit 5.\n\nADAPTED: the first sentence, from the keynote sentence recorded in the notes of the San Antonio talk. NEW: the second sentence, from curriculum/unit7_LLMs.tex, Block B (\"annotated, executable code ... with comments explaining each disambiguation decision\").",
    ],
  });

  // ------------------------------------------------------------------ demos
  D.use("demo", {
    id: "demo-ethics", section: "Demonstrations", n: 1, of: 3, title: "AI ethics",
    lead: "Unit 1 · Responsible conduct and ethics",
    notes: "Live demonstration. This slide stays up while it runs.\n\nBASE: the title \"Demo: AI ethics\". CHECK: the presenter, and one line on what the room will see.",
  });
  D.use("demo", {
    id: "demo-genai", section: "Demonstrations", n: 2, of: 3, title: "Generative AI",
    lead: "Unit 7 · Large language models and AI agents",
    notes: "Live demonstration. This slide stays up while it runs.\n\nBASE: the title \"Demo: generative AI\". CHECK: the presenter, and one line on what the room will see.",
  });
  D.use("demo", {
    id: "demo-repro", section: "Demonstrations", n: 3, of: 3, title: "Reproducible workflow",
    lead: "Unit 5 · Reproducible workflows",
    links: [{ label: "Full set of slides:", url: "https://github.com/gjhunt/repro_course" }, { label: "For today:", url: "https://github.com/gjhunt/repro_course/blob/main/slides/00_goals.pdf" }],
    notes: "Live demonstration. This slide stays up while it runs. The two links open in the browser.\n\nBASE: the title and the two links.",
  });

  // ------------------------------------------------------------------ results
  D.use("towers", {
    id: "reach", section: "Results", kicker: "Reach", title: "Six bootcamps have reached *225 researchers*", unit: "One dot is one researcher",
    groups: [{ label: "2024", n: 67 }, { label: "2025", n: 69 }, { label: "2026", n: 89 }],
    callout: { num: 46, text: "institutions represented in the 2026 cohort", sub: "Bootcamp sites across three years: Ann Arbor, Jackson and San Antonio." },
    notes: [
      "Six bootcamps in three years. Each dot is one researcher: 67, 69 and 89. Two hundred twenty-five in all.\n\nBASE: the title and the three counts (67 + 69 + 89 = 225).",
      "Click. The 2026 cohort alone came from 46 institutions. The bootcamps were held in Ann Arbor, Jackson and San Antonio.\n\nBASE: the number 46 and both sentences.",
    ],
  });

  D.use("regroup", {
    id: "who", section: "Results", kicker: "Trainees", title: "Who participated in 2026?", n: 89,
    views: [
      { name: "Professional roles", groups: [{ label: "Faculty", pct: 36, n: 32 }, { label: "Staff", pct: 22, n: 20 }, { label: "Postdocs and graduate students", pct: 42, n: 37 }] },
      { name: "Primary research area", groups: [{ label: "Clinical or healthcare research", pct: 38, n: 34 }, { label: "Omics", pct: 20, n: 18 }, { label: "Population research or epidemiology", pct: 17, n: 15 }, { label: "Molecular or cellular research", pct: 10, n: 9 }, { label: "Physiology", pct: 9, n: 8 }, { label: "Other", pct: 6, n: 5 }] },
    ],
    foot: "90% were at public research universities, 9% at private research universities and 1% at liberal arts colleges.",
    source: "2026 cohort, 89 trainees. Percentages are rounded. Each trainee reported one primary research area.",
    notes: [
      "The same 89 dots of 2026, sorted by role. Faculty 36 percent, staff 22 percent, postdocs and graduate students 42 percent. This is the team model: the people who design studies and the people who run them.\n\nBASE: the percentages, the sentence about institutions and the footnote. CHECK: the base deck gives percentages only. The number of dots in each row (32, 20, 37) was computed from the rounded percentages of 89 and may differ from the true count by one.",
      "Click. The same people by primary research area. Clinical or healthcare research leads, then omics, then population research.\n\nCHECK: the dots in each row (34, 18, 15, 9, 8, 5) were computed from the rounded percentages of 89.",
    ],
  });

  D.use("tally", {
    id: "projects", section: "Results", kicker: "The year after", title: "What trainees did after the bootcamp",
    total: { n: 82, text: "implementation projects reported across the 2024 and 2025 cohorts" },
    parts: [{ n: 47, label: "Biomedical research projects" }, { n: 22, label: "Research-resource projects" }, { n: 13, label: "Teaching projects" }],
    notes: [
      "The third component is the year after. The 2024 and 2025 cohorts reported 82 implementation projects.\n\nBASE: all numbers and labels (47 + 22 + 13 = 82).",
      "Click. Forty-seven were biomedical research projects.",
      "Click. Twenty-two built research resources.",
      "Click. Thirteen were teaching projects: the practice passed on.",
    ],
  });

  D.use("case", {
    id: "olorunfemi", section: "Results", kicker: "One trainee", title: "Improving a neuron-counting workflow",
    img: "trainee_olorunfemi", name: "Temitope Olorunfemi", org: "University of Minnesota Duluth",
    measure: "Relative error in the trainee’s neuron-counting pipeline", unit: "%",
    before: { v: 16, label: "Earlier workflow" }, after: { v: 8, label: "Revised workflow" },
    also: "Olorunfemi also incorporated DAIR^3^ materials into university courses.",
    notes: [
      "One trainee. Temitope Olorunfemi, University of Minnesota Duluth, counts neurons. The relative error of the earlier pipeline was 16 percent.\n\nBASE: all text, both numbers and the photograph.",
      "Click. After revising the workflow: 8 percent. Half the error.",
      "Click. And the materials went into university courses.",
    ],
  });

  D.use("stories", {
    id: "stories", section: "Results", kicker: "Three more", title: "How trainees changed research and teaching",
    rows: [
      { names: "Yunting Yin", org: "Stony Brook University", imgs: ["trainee_yin"], text: "Prepared veterans’ vocal-aging data for sharing with metadata, de-identification and a documented Docker workflow." },
      { names: "Giulia Carli and Prabesh Kanel", org: "University of Michigan", imgs: ["trainee_carli", "trainee_kanel"], text: "Compared LLM-assisted screening with human evaluation in a Parkinson’s disease meta-analysis involving 2,042 search records." },
      { names: "Bryan Fowler", org: "UT San Antonio", imgs: ["trainee_fowler"], text: "Designed three neuroscience assignments that teach students how to evaluate LLM outputs." },
    ],
    notes: [
      "Three more. Yunting Yin prepared veterans' vocal-aging data for sharing: metadata, de-identification, a documented Docker workflow. Units 2 and 5.\n\nBASE: all names, affiliations, texts and photographs.",
      "Click. Giulia Carli and Prabesh Kanel compared LLM-assisted screening with human evaluation in a meta-analysis of Parkinson's disease, 2,042 search records. Units 6 and 7.",
      "Click. Bryan Fowler designed three neuroscience assignments that teach students how to evaluate LLM outputs. The practice reached the classroom.",
    ],
  });

  D.use("followup", {
    id: "followup", section: "Results", kicker: "Follow-up survey", title: "What the 2025 cohort reported at follow-up",
    asked: 69, answered: 50, lead: "*50 of 69* trainees responded to the follow-up survey (72%).",
    rings: [
      { pct: 98, label: "Better understanding of rigor and reproducibility" },
      { pct: 98, label: "Better able to apply rigor and reproducibility in their work" },
      { pct: 92, label: "Better able to apply data science and AI methods" },
    ],
    callout: { num: [42, 48], text: "respondents to this item reported a change in how they conduct research (87.5%)." },
    notes: [
      "The 2025 cohort, a year later. Fifty of 69 trainees answered the follow-up survey, 72 percent.\n\nBASE: all numbers and labels.",
      "Click. Ninety-eight percent reported a better understanding of rigor and reproducibility. Ninety-eight percent, better able to apply it in their work. Ninety-two percent, better able to apply data science and AI methods.",
      "Click. The number that matters most: 42 of the 48 who answered this item reported a change in how they conduct research. These are self-reports; the question on the last slide asks what stronger evidence would look like.",
    ],
  });

  D.use("quotes", {
    id: "valued", section: "Results", kicker: "In their words", title: "What trainees valued",
    main: { text: "I was able to strengthen my research and teaching portfolio well beyond my previous role as a Systems Analyst.", name: "Khodeza Begum Mitchell", role: "Assistant Professor of Research\nUniversity of Texas at El Paso", img: "trainee_mitchell" },
    side: { text: "The cohort model was very nice, I gained a lot of value interacting with peers during the in-person meetings.", by: "Anonymous 2025 cohort respondent" },
    notes: [
      "In their words. Khodeza Begum Mitchell, now Assistant Professor of Research at the University of Texas at El Paso. Read the quotation.\n\nBASE: both quotations, the attribution and the photograph.",
      "Click. And one on the cohort model. Keep this in mind for the next slides: the value of meeting in person is what an online course has to replace.",
    ],
  });

  // ------------------------------------------------------------------ next
  D.use("mosaic", {
    id: "numbers", section: "Next", kicker: "What we told you", title: "Three years of DAIR^3^, in six numbers",
    cells: [
      { n: 3, label: "years of bootcamps" }, { n: 6, label: "bootcamps in three cities" }, { n: 225, label: "researchers trained" },
      { n: 46, label: "institutions in the 2026 cohort" }, { n: 82, label: "implementation projects, 2024 and 2025 cohorts" }, { n: 8, label: "curriculum units" },
    ],
    notes: "Tell them what you told them. Three years, six bootcamps, 225 researchers; 46 institutions this year; 82 projects from the first two cohorts; eight units, each with outcomes, tasks and criteria that agree.\n\nNEW: this slide. Every number is on an earlier slide of the base deck.",
  });

  D.use("roadmap", {
    id: "online", section: "Next", kicker: "Next steps and discussion", title: "Taking DAIR^3^ online",
    cols: [
      { tag: "Year 4", head: "Develop the virtual course", text: "Refine preparation and mentoring. Adapt the hands-on exercises and feedback for remote learners." },
      { tag: "Year 5", head: "Offer the course online", text: "Plan a formal online offering, followed by freely available, self-paced materials. English and Spanish materials in year 5." },
    ],
    ask: "What evidence would help NIH judge whether virtual trainees sustain these practices in their labs six to twelve months later?",
    contact: [["Program and curriculum:", "dair-3.org"], ["Contact:", "dair3-contact@umich.edu"]],
    notes: [
      "Next. Year 4: develop the virtual course. Refine preparation and mentoring, and adapt the hands-on exercises and the feedback for remote learners.\n\nBASE: all text on this slide.",
      "Click. Year 5: offer it online, then release freely available, self-paced materials, with English and Spanish materials in year 5.",
      "Click. And a question for you. What evidence would help NIH judge whether virtual trainees sustain these practices in their labs six to twelve months later? Stop here and listen.",
    ],
  });
})();
