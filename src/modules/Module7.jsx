import React, { useMemo, useState } from "react";
import MajorConceptsPanel from "../components/MajorConceptsPanel";

function shuffleArray(array) {
  const copy = Array.isArray(array) ? [...array] : [];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(array, count) {
  const safeArray = Array.isArray(array) ? array : [];
  const safeCount = Number.isFinite(count) ? Math.max(0, count) : 0;
  return shuffleArray(safeArray).slice(0, Math.min(safeCount, safeArray.length));
}

const flashcards = [
  {
    term: "Creativity",
    definition:
      "The generation of ideas, combinations, or solutions that are both novel and useful.",
  },
  {
    term: "Margaret Boden",
    definition:
      "A theorist who explicitly treats creativity as operating within conceptual spaces and identifies combinational creativity as one of her three major types.",
  },
  {
    term: "Combinational Creativity",
    definition:
      "One of Boden's core creativity types: producing novelty by combining familiar ideas in new ways within a conceptual space.",
  },
  {
    term: "Dean Keith Simonton",
    definition:
      "A theorist who explains creativity through an evolutionary model of blind variation and selective retention.",
  },
  {
    term: "Blind Variation",
    definition:
      "Generating multiple possible ideas or variants without knowing in advance which will succeed.",
  },
  {
    term: "Selective Retention",
    definition:
      "Keeping, refining, and building on the ideas that prove useful after variation has produced many possibilities.",
  },
  {
    term: "Howard Gardner",
    definition:
      "A theorist who sees creativity as domain-based, meaning recombination happens within the symbol systems and constraints of a specific field.",
  },
  {
    term: "Domain-Specific Constraints",
    definition:
      "The idea that what can be recombined depends on the rules, symbols, and boundaries of a particular domain.",
  },
  {
    term: "Robert J. Sternberg",
    definition:
      "A theorist who emphasizes creativity strategically, especially the role of judgment, persistence, and pursuing ideas that may initially be unpopular.",
  },
  {
    term: "Judgment and Persistence",
    definition:
      "A Sternberg-style creativity theme emphasizing that novel ideas often require strategic judgment and persistence because they may be resisted at first.",
  },
  {
    term: "Carol D. Lee",
    definition:
      "A theorist who treats creativity as culturally grounded, emerging from recombining cultural practices, narratives, and tools.",
  },
  {
    term: "Cultural Recombination",
    definition:
      "Creativity emerging from the recombination of cultural practices, narratives, tools, and shared knowledge.",
  },
  {
    term: "Teresa Amabile",
    definition:
      "A theorist who focuses more on motivation and environment than on recombination as a formal structure of ideas.",
  },
  {
    term: "Mihaly Csikszentmihalyi",
    definition:
      "A theorist who emphasizes selection and validation within a broader system, focusing more on whether creativity is accepted than on the mechanics of generation.",
  },
  {
    term: "James Kaufman",
    definition:
      "A theorist known for the Four-C model of creativity, which classifies where creativity shows up but does not focus much on how ideas are generated.",
  },
  {
    term: "Four-C Model",
    definition:
      "Kaufman's framework for classifying creativity by scale or context rather than explaining the internal mechanics of idea generation.",
  },
  {
    term: "Darwin",
    definition:
      "The foundational evolutionary thinker whose ideas about variation, adaptation, and selection inspire some models of creativity.",
  },
  {
    term: "Variation (Mutation)",
    definition:
      "Differences or changes among candidates, often used as the creativity analogue of mutation in evolutionary models.",
  },
  {
    term: "Survival of the Fittest to Environment",
    definition:
      "The evolutionary principle that survival depends on fit with the environment, echoed in creativity models where useful ideas survive selection.",
  },
  {
    term: "Speciation",
    definition:
      "The branching of forms into distinct lines; in creativity language, this can help explain how idea families diverge.",
  },
  {
    term: "Neo-Darwinism",
    definition:
      "A modern evolutionary framework combining Darwinian selection with genetics and formal mechanisms of inheritance and variation.",
  },
  {
    term: "DNA Recombination",
    definition:
      "The genetic mixing of existing material into new combinations, used as an analogy for creative recombination.",
  },
  {
    term: "DNA Mutation",
    definition:
      "A genetic change that introduces variation, often used as an analogy for creative novelty.",
  },
  {
    term: "DNA Inversion",
    definition:
      "A rearrangement in genetic sequence, included as one example of formal biological variation.",
  },
  {
    term: "Horizontal Transfer",
    definition:
      "Transfer of material across lines rather than only by direct inheritance, included as another evolutionary mechanism relevant to formal variation.",
  },
  {
    term: "Heritability",
    definition:
      "The degree to which traits or variations can be passed onward, important in neo-Darwinian thinking.",
  },
  {
    term: "Math (Formal)",
    definition:
      "A reminder that neo-Darwinian thinking can be formalized mathematically rather than treated only metaphorically.",
  },
  {
    term: "Adjacent Possible",
    definition:
      "The set of new ideas, combinations, or innovations that are one step away from what already exists, given current knowledge, technologies, and social arrangements.",
  },
  {
    term: "Path-Dependent",
    definition:
      "What is possible next depends on what already exists and on the path taken so far.",
  },
  {
    term: "Expanding Adjacent Possible",
    definition:
      "Each new idea enlarges the space of future possibilities.",
  },
  {
    term: "Recombinational",
    definition:
      "Most innovations arise from new combinations of old parts rather than from totally new ideas appearing from nowhere.",
  },
  {
    term: "Cognitive Availability",
    definition:
      "The tendency to think first of associations that are easiest to retrieve, which can limit originality.",
  },
  {
    term: "Anchoring",
    definition:
      "The tendency to get stuck on the first content that comes to mind, narrowing later thinking.",
  },
  {
    term: "Content / Problem Structure",
    definition:
      "One place creativity may primarily reside: in the properties of ideas, conceptual spaces, recombination, or problem structure itself.",
  },
  {
    term: "Person",
    definition:
      "One place creativity may primarily reside: in abilities, traits, motivation, judgment, or individual differences.",
  },
  {
    term: "State or Process",
    definition:
      "One place creativity may primarily reside: in mindset, flow, exploration, development, or other ongoing processes.",
  },
  {
    term: "Social or Cultural System",
    definition:
      "One place creativity may primarily reside: in institutions, communities, fields, cultural validation, and collective systems.",
  },
  {
    term: "Primal Mark",
    definition:
      "The first bit of content used in developing a new idea.",
  },
  {
    term: "Familiar vs Novel",
    definition:
      "An in-class distinction used in evaluating whether products or ideas combine familiarity with novelty and usefulness.",
  },
];

const mcqBank = [
  {
    question: "Which theorist explicitly identifies combinational creativity as one of the core types?",
    options: ["Margaret Boden", "Teresa Amabile", "James Kaufman", "Mihaly Csikszentmihalyi"],
    answer: 0,
    explanation:
      "Boden explicitly and formally identifies combinational creativity as one of her central types.",
  },
  {
    question: "According to Boden, creativity often involves:",
    options: [
      "Novel combinations within a conceptual space",
      "Only emotional expression",
      "Random output with no structure",
      "Pure motivation alone",
    ],
    answer: 0,
    explanation:
      "Boden's framework treats creativity as operating inside conceptual spaces and often through recombination.",
  },
  {
    question: "Dean Keith Simonton is most associated with which view of creativity?",
    options: [
      "Blind variation plus selective retention",
      "Only intrinsic motivation",
      "Only cultural validation",
      "Only personality typing",
    ],
    answer: 0,
    explanation:
      "Simonton explicitly uses an evolutionary model of blind variation and selective retention.",
  },
  {
    question: "Howard Gardner's view emphasizes that creativity happens:",
    options: [
      "Outside all domains",
      "Within domains and their symbol systems",
      "Only in teams",
      "Only through flow states",
    ],
    answer: 1,
    explanation:
      "Gardner sees creativity as domain-specific, with recombination constrained by the field.",
  },
  {
    question: "Robert J. Sternberg emphasizes creativity as requiring:",
    options: [
      "Judgment and persistence around initially unpopular ideas",
      "No resistance from others",
      "Only pure originality",
      "Only formal institutions",
    ],
    answer: 0,
    explanation:
      "Sternberg highlights that novel ideas are often unpopular at first and require strategic persistence.",
  },
  {
    question: "Carol D. Lee emphasizes creativity as:",
    options: [
      "Culturally grounded recombination",
      "Pure individual genius",
      "Only mathematical search",
      "A fixed personality trait",
    ],
    answer: 0,
    explanation:
      "Lee emphasizes creativity emerging from cultural practices, narratives, and tools.",
  },
  {
    question: "Which theorist focuses more on motivation and environment than on idea structure itself?",
    options: ["Teresa Amabile", "Margaret Boden", "Howard Gardner", "Dean Keith Simonton"],
    answer: 0,
    explanation:
      "Amabile is more focused on motivation and environment than on formal recombination theory.",
  },
  {
    question: "Csikszentmihalyi is more focused on:",
    options: [
      "Selection and validation in a broader system",
      "Mutation only",
      "DNA inversion",
      "Only combinational mechanics",
    ],
    answer: 0,
    explanation:
      "Csikszentmihalyi emphasizes system-level validation more than the exact mechanics of idea generation.",
  },
  {
    question: "James Kaufman is associated with which idea?",
    options: ["Four-C model", "Blind variation", "Adjacent possible", "Speciation"],
    answer: 0,
    explanation:
      "Kaufman is associated with the Four-C model, which classifies where creativity shows up.",
  },
  {
    question: "In the Darwinian analogy, variation is closest to:",
    options: [
      "Mutation or change among candidates",
      "Only social approval",
      "A fixed chain of command",
      "A final validated outcome",
    ],
    answer: 0,
    explanation:
      "Variation introduces differences among candidates, just as mutation does in evolutionary thinking.",
  },
  {
    question: "What does survival of the fittest mean in the creativity analogy?",
    options: [
      "Ideas survive if they fit the environment or selection context",
      "Only the smartest person wins",
      "Every idea survives equally",
      "Only cultural ideas survive",
    ],
    answer: 0,
    explanation:
      "The analogy is that useful ideas survive because they fit the environment or selection criteria.",
  },
  {
    question: "Neo-Darwinism adds Darwinian selection to:",
    options: [
      "Genetics and formal mechanisms of inheritance and variation",
      "Pure psychology alone",
      "Only institutions",
      "Only motivation",
    ],
    answer: 0,
    explanation:
      "Neo-Darwinism combines selection with genetic and formal inheritance mechanisms.",
  },
  {
    question: "Which of the following is listed as part of neo-Darwinian material in the notes?",
    options: ["Horizontal Transfer", "Tight Culture", "OCEAN", "BATNA"],
    answer: 0,
    explanation:
      "Horizontal transfer is explicitly listed among the evolutionary mechanisms in your notes.",
  },
  {
    question: "What is the adjacent possible?",
    options: [
      "The set of one-step-away innovations reachable from what already exists",
      "A totally impossible future",
      "Only radical breakthroughs",
      "A final perfect answer",
    ],
    answer: 0,
    explanation:
      "The adjacent possible is the set of next-step innovations reachable from current conditions.",
  },
  {
    question: "Why is the adjacent possible path-dependent?",
    options: [
      "Because what is possible next depends on what already exists",
      "Because the past does not matter",
      "Because only one genius matters",
      "Because selection is irrelevant",
    ],
    answer: 0,
    explanation:
      "The path matters because current knowledge and structures shape what can come next.",
  },
  {
    question: "What does it mean to say the adjacent possible is expanding?",
    options: [
      "Each new idea enlarges future possibilities",
      "The search space always shrinks",
      "Only one answer is correct",
      "No new possibilities ever appear",
    ],
    answer: 0,
    explanation:
      "Each innovation can open up new later innovations.",
  },
  {
    question: "What does it mean to say innovation is recombinational?",
    options: [
      "Most innovations are new combinations of old parts",
      "All innovations come from nowhere",
      "Only mutation matters",
      "Only selection matters",
    ],
    answer: 0,
    explanation:
      "The notes stress that many innovations are recombinations rather than completely new creations.",
  },
  {
    question: "Why do people often avoid the road less traveled in thinking?",
    options: [
      "Because cognitive availability and anchoring narrow thought",
      "Because creativity always requires conformity",
      "Because novelty is bad",
      "Because culture blocks all search",
    ],
    answer: 0,
    explanation:
      "The notes specifically mention cognitive availability and anchoring as reasons thinking gets narrowed.",
  },
  {
    question: "Cognitive availability means:",
    options: [
      "We think first of easy-to-retrieve associations",
      "We deliberately search the hardest possibilities first",
      "We always prefer novel thoughts",
      "We ignore what comes to mind first",
    ],
    answer: 0,
    explanation:
      "Availability makes easy-to-recall associations dominate early thinking.",
  },
  {
    question: "Anchoring means:",
    options: [
      "Getting stuck on the first content that comes to mind",
      "Generating many alternatives",
      "Validating ideas culturally",
      "Combining domains freely",
    ],
    answer: 0,
    explanation:
      "Anchoring narrows later thinking by fixing attention on the initial thought.",
  },
  {
    question: "Which category says creativity primarily resides in properties of ideas and conceptual spaces?",
    options: [
      "Content / Problem Structure",
      "Person",
      "State or Process",
      "Social or Cultural System",
    ],
    answer: 0,
    explanation:
      "That category focuses on ideas, conceptual spaces, and recombination itself.",
  },
  {
    question: "Which category says creativity primarily resides in abilities, traits, and motivation?",
    options: [
      "Person",
      "Content / Problem Structure",
      "State or Process",
      "Social or Cultural System",
    ],
    answer: 0,
    explanation:
      "The person category is about individual-level traits and capacities.",
  },
  {
    question: "Which category says creativity primarily resides in mindset, flow, or exploration?",
    options: [
      "State or Process",
      "Person",
      "Content / Problem Structure",
      "Social or Cultural System",
    ],
    answer: 0,
    explanation:
      "State or process focuses on ongoing mental and developmental processes.",
  },
  {
    question: "Which category says creativity primarily resides in institutions, communities, and validation systems?",
    options: [
      "Social or Cultural System",
      "Person",
      "State or Process",
      "Content / Problem Structure",
    ],
    answer: 0,
    explanation:
      "That category emphasizes creativity as socially and culturally situated.",
  },
  {
    question: "What is Primal Mark in the notes?",
    options: [
      "The first bit of content used in developing a new idea",
      "A final score of usefulness",
      "A type of mutation",
      "A method of forecasting",
    ],
    answer: 0,
    explanation:
      "Primal Mark is the first piece of content used in idea development.",
  },
  {
    question: "The familiar vs novel exercise was used to think about whether products are:",
    options: [
      "Novel and useful",
      "Only familiar",
      "Only mathematically formal",
      "Only culturally validated",
    ],
    answer: 0,
    explanation:
      "The activity focused on products having both novelty and usefulness.",
  },
];

const matchingBank = [
  {
    term: "Margaret Boden",
    options: [
      "Creativity as conceptual-space recombination with combinational creativity as a core type",
      "Creativity as pure motivation",
      "Creativity as only cultural validation",
      "Creativity as a Four-C classification only",
    ],
    answer: "Creativity as conceptual-space recombination with combinational creativity as a core type",
  },
  {
    term: "Dean Keith Simonton",
    options: [
      "Blind variation plus selective retention",
      "Only intrinsic motivation",
      "Domain-specific symbol systems only",
      "Flow and validation only",
    ],
    answer: "Blind variation plus selective retention",
  },
  {
    term: "Howard Gardner",
    options: [
      "Creativity within domains and symbol systems",
      "Creativity through DNA inversion",
      "Creativity as just-world bias",
      "Creativity as market failure",
    ],
    answer: "Creativity within domains and symbol systems",
  },
  {
    term: "Carol D. Lee",
    options: [
      "Creativity as cultural recombination",
      "Creativity as only mutation",
      "Creativity as mathematical formalism only",
      "Creativity as a fixed trait only",
    ],
    answer: "Creativity as cultural recombination",
  },
  {
    term: "Adjacent Possible",
    options: [
      "The set of one-step-away innovations reachable from current conditions",
      "The final best answer",
      "A social network only",
      "A cognitive bias only",
    ],
    answer: "The set of one-step-away innovations reachable from current conditions",
  },
  {
    term: "Cognitive Availability",
    options: [
      "Thinking first of easy-to-retrieve associations",
      "Formal genetic inheritance",
      "A social validation process",
      "The first unpopular idea only",
    ],
    answer: "Thinking first of easy-to-retrieve associations",
  },
  {
    term: "Anchoring",
    options: [
      "Getting stuck on the first content that comes to mind",
      "Expanding future possibilities",
      "Recombining cultural tools",
      "Selecting the best idea after variation",
    ],
    answer: "Getting stuck on the first content that comes to mind",
  },
  {
    term: "Primal Mark",
    options: [
      "The first bit of content used in developing a new idea",
      "A final measure of usefulness",
      "A type of selective retention",
      "A domain-specific constraint",
    ],
    answer: "The first bit of content used in developing a new idea",
  },
];

const fillBlankBank = [
  { prompt: "Boden explicitly includes _____ creativity as one of her core types.", answer: "combinational" },
  { prompt: "Simonton explains creativity through blind variation and selective _____.", answer: "retention" },
  { prompt: "Gardner emphasizes that creativity happens within specific _____.", answer: "domains" },
  { prompt: "Sternberg stresses judgment and _____.", answer: "persistence" },
  { prompt: "Carol D. Lee emphasizes _____ recombination.", answer: "cultural" },
  { prompt: "Amabile focuses more on motivation and the _____ environment.", answer: "work" },
  { prompt: "Kaufman is known for the Four-_____ model.", answer: "C" },
  { prompt: "The set of one-step-away innovations is the adjacent _____.", answer: "possible" },
  { prompt: "What is possible next depends on what already exists; this is path-_____.", answer: "dependent" },
  { prompt: "Each new idea enlarges future possibilities, so the adjacent possible is _____.", answer: "expanding" },
  { prompt: "Most innovations are new combinations of old parts, so innovation is often _____.", answer: "recombinational" },
  { prompt: "Easy-to-retrieve associations dominate early thinking because of cognitive _____.", answer: "availability" },
  { prompt: "Getting stuck on the first thought is called _____.", answer: "anchoring" },
  { prompt: "One place creativity may reside is content / problem _____.", answer: "structure" },
  { prompt: "Another place creativity may reside is the _____, meaning traits, abilities, and motivation.", answer: "person" },
  { prompt: "A third place creativity may reside is state or _____.", answer: "process" },
  { prompt: "A fourth place creativity may reside is the social or _____ system.", answer: "cultural" },
  { prompt: "The first bit of content used in developing a new idea is the Primal _____.", answer: "Mark" },
];

const INITIAL_MCQ_COUNT = 6;
const INITIAL_MATCHING_COUNT = 4;
const INITIAL_FILL_COUNT = 5;

function makeStudySets() {
  return {
    mcqSet: pickRandom(mcqBank, INITIAL_MCQ_COUNT),
    matchingSet: pickRandom(matchingBank, INITIAL_MATCHING_COUNT),
    fillSet: pickRandom(fillBlankBank, INITIAL_FILL_COUNT),
  };
}

export default function MO302Module7CreativityReviewSite() {
  const [tab, setTab] = useState("major");
  const [flashIndex, setFlashIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);
  const [flashResults, setFlashResults] = useState({});
  const [starred, setStarred] = useState({});

  const initialSets = useMemo(() => makeStudySets(), []);
  const [mcqSet, setMcqSet] = useState(initialSets.mcqSet);
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);

  const [matchingSet, setMatchingSet] = useState(initialSets.matchingSet);
  const [matchingAnswers, setMatchingAnswers] = useState({});
  const [matchingSubmitted, setMatchingSubmitted] = useState(false);

  const [fillSet, setFillSet] = useState(initialSets.fillSet);
  const [fillAnswers, setFillAnswers] = useState({});
  const [fillSubmitted, setFillSubmitted] = useState(false);

  const mcqScore = useMemo(
    () => mcqSet.reduce((acc, q, i) => acc + (mcqAnswers[i] === q.answer ? 1 : 0), 0),
    [mcqSet, mcqAnswers]
  );

  const matchingScore = useMemo(
    () => matchingSet.reduce((acc, item, i) => acc + (matchingAnswers[i] === item.answer ? 1 : 0), 0),
    [matchingSet, matchingAnswers]
  );

  const fillScore = useMemo(
    () =>
      fillSet.reduce(
        (acc, item, i) => acc + (((fillAnswers[i] || "").trim().toLowerCase() === item.answer.toLowerCase()) ? 1 : 0),
        0
      ),
    [fillSet, fillAnswers]
  );

  const reviewed = Object.keys(flashResults).length;
  const gotIt = Object.values(flashResults).filter((x) => x === "known").length;
  const missed = Object.values(flashResults).filter((x) => x === "missed").length;
  const starredCount = Object.values(starred).filter(Boolean).length;

  const currentFlashcard = flashcards[flashIndex] || flashcards[0];
  const currentTermKey = currentFlashcard?.term || "";

  const resetAll = () => {
    const nextSets = makeStudySets();
    setTab("major");
    setFlashIndex(0);
    setShowDefinition(false);
    setFlashResults({});
    setStarred({});
    setMcqSet(nextSets.mcqSet);
    setMcqAnswers({});
    setMcqSubmitted(false);
    setMatchingSet(nextSets.matchingSet);
    setMatchingAnswers({});
    setMatchingSubmitted(false);
    setFillSet(nextSets.fillSet);
    setFillAnswers({});
    setFillSubmitted(false);
  };


  const quickReviewCards = useMemo(() => flashcards.slice(0, Math.min(4, flashcards.length)), []);

  const renderQuickReview = (label) => (
    <div className="mt-6 rounded-3xl border border-[#FFCB05] bg-[#FFF8DB] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold text-[#00274C]">Quick Review</h3>
          <p className="text-sm text-slate-700">
            You missed part of this {label}. Review these core ideas, then try again.
          </p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {quickReviewCards.map((card) => (
          <div key={card.term} className="rounded-2xl border border-[#D9E2EC] bg-white p-4">
            <p className="text-sm font-bold text-[#00274C]">{card.term}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{card.definition}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8DB] via-[#F8FBFF] to-[#EEF4FA] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl bg-[#00274C] p-8 text-white shadow-2xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFCB05]">MO 302 Review Site</p>
              <h1 className="mt-2 text-4xl font-black">Module 7 — Creativity, Recombination, and the Adjacent Possible</h1>
              <p className="mt-3 max-w-4xl text-sm text-slate-200 md:text-base">
                This module reviews the key ideas, models, and practice material from the course.
              </p>
            </div>
            <button onClick={resetAll} className="rounded-2xl bg-[#FFCB05] px-5 py-3 font-bold text-[#00274C]">
              Reset Module
            </button>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {[
            ["major", "Major Concepts"],
            ["flashcards", "Flashcards"],
            ["mcq", "Multiple Choice"],
            ["matching", "Matching"],
            ["fill", "Fill in the Blank"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                tab === id
                  ? "bg-[#FFCB05] text-[#00274C] shadow"
                  : "border border-[#D9E2EC] bg-white text-[#00274C] hover:bg-[#F7FAFC]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "major" && (
          <MajorConceptsPanel moduleNumber={7} />
        )}

        {tab === "flashcards" && (
          <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
            <div className="mb-5 grid gap-3 md:grid-cols-4">
              <div className="rounded-2xl border border-[#D9E2EC] bg-white px-4 py-3 text-center">
                <p className="text-sm text-slate-500">Reviewed</p>
                <p className="text-2xl font-bold text-[#00274C]">{reviewed}/{flashcards.length}</p>
              </div>
              <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-center">
                <p className="text-sm text-green-700">Got it</p>
                <p className="text-2xl font-bold text-green-800">{gotIt}</p>
              </div>
              <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-center">
                <p className="text-sm text-red-700">Missed it</p>
                <p className="text-2xl font-bold text-red-800">{missed}</p>
              </div>
              <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] px-4 py-3 text-center">
                <p className="text-sm text-[#8A6A00]">Starred</p>
                <p className="text-2xl font-bold text-[#00274C]">{starredCount}</p>
              </div>
            </div>

            <div className="mb-3 flex justify-end">
              <button
                onClick={() => setStarred((prev) => ({ ...prev, [currentTermKey]: !prev[currentTermKey] }))}
                className={`rounded-2xl px-4 py-2 font-bold transition ${
                  starred[currentTermKey]
                    ? "bg-[#FFCB05] text-[#00274C]"
                    : "border border-[#D9E2EC] bg-white text-[#00274C]"
                }`}
              >
                {starred[currentTermKey] ? "★ Starred for Review" : "☆ Star for Review"}
              </button>
            </div>

            <button
              onClick={() => setShowDefinition((prev) => !prev)}
              className="h-80 w-full rounded-3xl border-2 border-[#FFCB05] bg-gradient-to-br from-[#00274C] to-[#123C66] p-8 text-left text-white shadow-2xl transition hover:scale-[1.01]"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFCB05]">{showDefinition ? "Definition" : "Term"}</p>
              <div className="mt-6 flex h-[75%] items-center justify-center text-center">
                <p className="text-2xl font-bold leading-snug md:text-3xl">
                  {showDefinition ? currentFlashcard?.definition : currentFlashcard?.term}
                </p>
              </div>
            </button>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  setFlashIndex((p) => (p === 0 ? flashcards.length - 1 : p - 1));
                  setShowDefinition(false);
                }}
                className="rounded-2xl border border-[#D9E2EC] bg-white px-5 py-3 font-semibold text-[#00274C]"
              >
                Previous
              </button>
              <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] px-4 py-3 font-semibold text-[#00274C]">
                {flashcards.length === 0 ? 0 : flashIndex + 1} / {flashcards.length}
              </div>
              <button
                onClick={() => {
                  setFlashIndex((p) => (p === flashcards.length - 1 ? 0 : p + 1));
                  setShowDefinition(false);
                }}
                className="rounded-2xl border border-[#D9E2EC] bg-white px-5 py-3 font-semibold text-[#00274C]"
              >
                Next
              </button>
            </div>

            {showDefinition && (
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <button
                  onClick={() => {
                    setFlashResults((prev) => ({ ...prev, [currentTermKey]: "missed" }));
                    setShowDefinition(false);
                  }}
                  className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-red-700 transition hover:scale-[1.01]"
                >
                  Missed It
                </button>
                <button
                  onClick={() => {
                    setFlashResults((prev) => ({ ...prev, [currentTermKey]: "known" }));
                    setShowDefinition(false);
                  }}
                  className="rounded-2xl border border-green-200 bg-green-50 px-5 py-4 font-bold text-green-700 transition hover:scale-[1.01]"
                >
                  Got It
                </button>
              </div>
            )}
          </div>
        )}

        {tab === "mcq" && (
          <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setMcqSet(pickRandom(mcqBank, INITIAL_MCQ_COUNT));
                  setMcqAnswers({});
                  setMcqSubmitted(false);
                }}
                className="rounded-2xl border border-[#00274C] bg-white px-4 py-2 font-bold text-[#00274C]"
              >
                New Quiz Set
              </button>
              <div className="rounded-2xl border border-[#D9E2EC] bg-[#F8FBFF] px-4 py-2 text-sm font-semibold text-[#00274C]">
                {mcqBank.length} total questions
              </div>
            </div>
            <div className="space-y-5">
              {mcqSet.map((q, i) => (
                <div key={`${q.question}-${i}`} className="rounded-2xl border border-[#DCE7F2] bg-[#FCFEFF] p-5">
                  <p className="font-semibold text-[#1F2937]">{i + 1}. {q.question}</p>
                  <div className="mt-4 grid gap-3">
                    {q.options.map((option, j) => {
                      const selected = mcqAnswers[i] === j;
                      const correct = q.answer === j;
                      let className = "border-[#D9E2EC] bg-white text-slate-800 hover:bg-slate-50";
                      if (mcqSubmitted && correct) className = "border-green-500 bg-green-50 text-green-800";
                      else if (mcqSubmitted && selected && !correct) className = "border-red-500 bg-red-50 text-red-800";
                      else if (selected) className = "border-[#00274C] bg-[#EAF2FF] text-[#00274C]";
                      return (
                        <button
                          key={j}
                          onClick={() => !mcqSubmitted && setMcqAnswers((prev) => ({ ...prev, [i]: j }))}
                          className={`rounded-2xl border px-4 py-3 text-left transition ${className}`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  {mcqSubmitted && (
                    <p className="mt-3 text-sm text-slate-600">
                      <span className="font-semibold text-[#00274C]">Explanation:</span> {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button onClick={() => setMcqSubmitted(true)} className="rounded-2xl bg-[#00274C] px-5 py-3 font-bold text-white">
                Submit Multiple Choice
              </button>
              {mcqSubmitted && (
                <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] px-4 py-3 font-semibold text-[#00274C]">
                  Score: {mcqScore} / {mcqSet.length}
                </div>
              )}
              {mcqSubmitted && mcqScore < mcqSet.length && renderQuickReview("multiple choice set")}
            </div>
          </div>
        )}

        {tab === "matching" && (
          <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setMatchingSet(pickRandom(matchingBank, INITIAL_MATCHING_COUNT));
                  setMatchingAnswers({});
                  setMatchingSubmitted(false);
                }}
                className="rounded-2xl border border-[#00274C] bg-white px-4 py-2 font-bold text-[#00274C]"
              >
                New Matching Set
              </button>
              <div className="rounded-2xl border border-[#D9E2EC] bg-[#F8FBFF] px-4 py-2 text-sm font-semibold text-[#00274C]">
                {matchingBank.length} total prompts
              </div>
            </div>
            <div className="space-y-5">
              {matchingSet.map((item, i) => {
                const isCorrect = matchingAnswers[i] === item.answer;
                return (
                  <div key={`${item.term}-${i}`} className="rounded-2xl border border-[#DCE7F2] bg-[#FCFEFF] p-5">
                    <p className="font-semibold text-[#1F2937]">{item.term}</p>
                    <select
                      value={matchingAnswers[i] || ""}
                      onChange={(e) => !matchingSubmitted && setMatchingAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                      className="mt-3 w-full rounded-2xl border border-[#D9E2EC] bg-white px-4 py-3"
                    >
                      <option value="">Select a match</option>
                      {item.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {matchingSubmitted && (
                      <p className={`mt-3 text-sm ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                        {isCorrect ? "Correct." : `Incorrect. Correct answer: ${item.answer}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button onClick={() => setMatchingSubmitted(true)} className="rounded-2xl bg-[#00274C] px-5 py-3 font-bold text-white">
                Submit Matching
              </button>
              {matchingSubmitted && (
                <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] px-4 py-3 font-semibold text-[#00274C]">
                  Score: {matchingScore} / {matchingSet.length}
                </div>
              )}
              {matchingSubmitted && matchingScore < matchingSet.length && renderQuickReview("matching set")}
            </div>
          </div>
        )}

        {tab === "fill" && (
          <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  setFillSet(pickRandom(fillBlankBank, INITIAL_FILL_COUNT));
                  setFillAnswers({});
                  setFillSubmitted(false);
                }}
                className="rounded-2xl border border-[#00274C] bg-white px-4 py-2 font-bold text-[#00274C]"
              >
                New Fill Set
              </button>
              <div className="rounded-2xl border border-[#D9E2EC] bg-[#F8FBFF] px-4 py-2 text-sm font-semibold text-[#00274C]">
                {fillBlankBank.length} total prompts
              </div>
            </div>
            <div className="space-y-5">
              {fillSet.map((item, i) => {
                const value = fillAnswers[i] || "";
                const isCorrect = value.trim().toLowerCase() === item.answer.toLowerCase();
                return (
                  <div key={`${item.prompt}-${i}`} className="rounded-2xl border border-[#DCE7F2] bg-[#FCFEFF] p-5">
                    <p className="font-semibold text-[#1F2937]">{i + 1}. {item.prompt}</p>
                    <input
                      value={value}
                      onChange={(e) => !fillSubmitted && setFillAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                      placeholder="Type your answer"
                      autoComplete="off"
                      spellCheck={false}
                      className="mt-3 w-full rounded-2xl border border-[#D9E2EC] px-4 py-3 outline-none focus:border-[#00274C]"
                    />
                    {fillSubmitted && (
                      <p className={`mt-3 text-sm ${isCorrect ? "text-green-700" : "text-red-700"}`}>
                        {isCorrect ? "Correct." : `Incorrect. Correct answer: ${item.answer}`}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button onClick={() => setFillSubmitted(true)} className="rounded-2xl bg-[#00274C] px-5 py-3 font-bold text-white">
                Submit Fill in the Blank
              </button>
              {fillSubmitted && (
                <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] px-4 py-3 font-semibold text-[#00274C]">
                  Score: {fillScore} / {fillSet.length}
                </div>
              )}
              {fillSubmitted && fillScore < fillSet.length && renderQuickReview("fill-in-the-blank set")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
