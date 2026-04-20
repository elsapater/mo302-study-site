import React, { useMemo, useState } from "react";
import MajorConceptsPanel from "../components/MajorConceptsPanel";

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickRandom(array, count) {
  return shuffleArray(array).slice(0, Math.min(count, array.length));
}

const flashcards = [
  {
    term: "Hierarchical Structure",
    definition:
      "A traditional top-to-bottom chain of command with clearly defined authority and reporting relationships.",
  },
  {
    term: "Functional Hierarchy",
    definition:
      "An organizational structure that groups employees by specialized functions such as finance, marketing, or operations within a hierarchy.",
  },
  {
    term: "Divisional Structure",
    definition:
      "An organizational form that separates the organization into relatively autonomous units based on product, service, or geography.",
  },
  {
    term: "Flat Structure",
    definition:
      "A structure with few or no levels of middle management between top leadership and frontline employees.",
  },
  {
    term: "Matrix Organization",
    definition:
      "A structure that combines functional expertise with product, project, or divisional responsibility, often giving employees multiple reporting relationships.",
  },
  {
    term: "Team-Based Structure",
    definition:
      "A structure built around small cross-functional teams that make decisions and coordinate work more directly.",
  },
  {
    term: "Hybrid Structure",
    definition:
      "A structure that combines elements of multiple organizational forms rather than relying on a single pure model.",
  },
  {
    term: "Network Structure",
    definition:
      "A structure in which multiple organizations or external partners connect to produce a good or service, often with a focal coordinating firm.",
  },
  {
    term: "Rational Perspective",
    definition:
      "A view of organizations as mechanisms designed to accomplish goals efficiently.",
  },
  {
    term: "Natural Perspective",
    definition:
      "A view of organizations as social systems with internal relationships, informal structures, and survival needs.",
  },
  {
    term: "Open Perspective",
    definition:
      "A view of organizations as systems adapting to and interacting with their external environment.",
  },
  {
    term: "Control Orientation",
    definition:
      "A design feature emphasizing clear authority, standardization, and oversight.",
  },
  {
    term: "Accountability",
    definition:
      "Clarity about who is responsible for what outcomes, decisions, or performance.",
  },
  {
    term: "Economies of Scale",
    definition:
      "Efficiency gains that come from producing or operating at larger scale with shared resources.",
  },
  {
    term: "Silo Mentality",
    definition:
      "A problem where units or departments become overly inward-focused and fail to coordinate effectively with others.",
  },
  {
    term: "Collaboration",
    definition:
      "The coordination of people or units across roles, functions, or boundaries to work toward shared goals.",
  },
  {
    term: "Formal Structure Has Gaps",
    definition:
      "The idea from organizational theory that no formal structure perfectly captures real workflows, relationships, and coordination needs.",
  },
  {
    term: "Why Organizations Exist",
    definition:
      "Organizations exist because they can be effective, innovative, durable, reliable, and accountable in ways individuals alone often cannot.",
  },
];

const mcqBank = [
  {
    question: "A hierarchical structure is best defined by:",
    options: [
      "A direct chain of command from top to bottom",
      "No middle management at all",
      "Only external partners doing the work",
      "No formal authority",
    ],
    answer: 0,
    explanation:
      "A hierarchy is the classic top-to-bottom chain of command model.",
  },
  {
    question: "One major strength of a hierarchical structure is:",
    options: [
      "Perfect flexibility",
      "Clear authority and promotion paths",
      "No communication barriers",
      "No operating costs",
    ],
    answer: 1,
    explanation:
      "Hierarchies create role clarity and clear authority, even if they can be slow and costly.",
  },
  {
    question: "A functional hierarchy groups employees by:",
    options: ["Friend groups", "Specialized functions", "Only geography", "Only social ties"],
    answer: 1,
    explanation:
      "Functional structures organize people by areas like marketing, finance, and operations.",
  },
  {
    question: "One downside of a functional hierarchy is:",
    options: [
      "Too much external adaptation",
      "Competition between departments and narrow scope",
      "No expertise development",
      "No role clarity",
    ],
    answer: 1,
    explanation:
      "Functional specialization can create silos and narrow departmental thinking.",
  },
  {
    question: "A divisional structure is organized around:",
    options: [
      "Only job titles",
      "Products, services, or geographic regions",
      "Only informal friendships",
      "Only one central department",
    ],
    answer: 1,
    explanation:
      "Divisional structures split the organization into semi-autonomous units around outputs or regions.",
  },
  {
    question: "Which structure is most associated with few or no levels of middle management?",
    options: ["Matrix", "Flat", "Divisional", "Functional"],
    answer: 1,
    explanation:
      "Flat structures reduce layers between leaders and employees.",
  },
  {
    question: "A major advantage of a flat structure is:",
    options: [
      "Improved communication and lower operating costs",
      "Perfect scalability for huge organizations",
      "More bureaucracy",
      "Greater secrecy",
    ],
    answer: 0,
    explanation:
      "Flat structures often improve communication and reduce costs, though they can struggle at scale.",
  },
  {
    question: "A matrix organization combines:",
    options: [
      "Functional and divisional logic",
      "Only hierarchy and pricing",
      "Natural and rational perspectives only",
      "Only teams and markets",
    ],
    answer: 0,
    explanation:
      "Matrix structures blend functional expertise with product or divisional responsibilities.",
  },
  {
    question: "A common problem in matrix organizations is:",
    options: [
      "Too little collaboration",
      "Unclear roles and reporting relationships",
      "No skill development",
      "No efficiency gains",
    ],
    answer: 1,
    explanation:
      "Matrix structures can improve coordination but often create ambiguity and overload.",
  },
  {
    question: "A team-based structure emphasizes:",
    options: [
      "Cross-functional teams making decisions",
      "Strict one-way command chains only",
      "No coordination across roles",
      "Eliminating all formal structure",
    ],
    answer: 0,
    explanation:
      "Team-based structures rely on smaller cross-functional groups to coordinate directly.",
  },
  {
    question: "A network structure is most associated with:",
    options: [
      "One organization doing everything internally",
      "Multiple organizations combining to produce value",
      "Only internal reporting lines",
      "No coordination across firms",
    ],
    answer: 1,
    explanation:
      "Network structures rely on connections across firms rather than pure in-house control.",
  },
  {
    question: "The rational perspective sees organizations mainly as:",
    options: [
      "Mechanisms for accomplishing goals",
      "Purely emotional communities",
      "Random social gatherings",
      "Only external ecosystems",
    ],
    answer: 0,
    explanation:
      "The rational perspective emphasizes purposeful design and goal accomplishment.",
  },
  {
    question: "The natural perspective sees organizations mainly as:",
    options: [
      "Social systems with internal life",
      "Only machines for efficiency",
      "Only market exchanges",
      "Purely legal fictions",
    ],
    answer: 0,
    explanation:
      "The natural perspective highlights internal relationships, informal life, and survival needs.",
  },
  {
    question: "The open perspective emphasizes:",
    options: [
      "Environmental adaptation and external interaction",
      "Ignoring outside pressures",
      "Only internal culture",
      "Only fixed hierarchy",
    ],
    answer: 0,
    explanation:
      "Open-systems thinking treats organizations as interacting with their environments.",
  },
  {
    question: "Why do organizations exist according to the module?",
    options: [
      "Only to create hierarchy",
      "Because they can be effective, reliable, durable, innovative, and accountable",
      "Only to reduce communication",
      "Because individuals cannot think",
    ],
    answer: 1,
    explanation:
      "The module argues that organizations exist because they enable coordination and performance beyond isolated individuals.",
  },
  {
    question: "What does it mean to say any formal structure has gaps?",
    options: [
      "Formal charts never fully capture real coordination and workflow",
      "Formal structure is useless",
      "Only informal structure matters",
      "Structure eliminates all ambiguity",
    ],
    answer: 0,
    explanation:
      "The point is that real organizational life always spills beyond the official boxes and lines.",
  },
  {
    question: "One major danger of divisional structures is:",
    options: [
      "No accountability",
      "Rivalries and silo mentality",
      "No local adaptation",
      "No autonomy",
    ],
    answer: 1,
    explanation:
      "Divisions can become inward-looking and competitive with one another.",
  },
  {
    question: "Which concept refers to efficiency gains from larger scale and shared resources?",
    options: ["Accountability", "Economies of scale", "Control orientation", "Silo mentality"],
    answer: 1,
    explanation:
      "Economies of scale come from spreading costs and resources over larger operations.",
  },
];

const matchingBank = [
  {
    term: "Hierarchical Structure",
    options: [
      "Direct chain of command",
      "Few or no middle managers",
      "Multiple firms connected externally",
      "Cross-functional team decision-making",
    ],
    answer: "Direct chain of command",
  },
  {
    term: "Functional Hierarchy",
    options: [
      "Grouped by specialized functions",
      "Grouped by regions only",
      "No formal authority",
      "Only external coordination",
    ],
    answer: "Grouped by specialized functions",
  },
  {
    term: "Divisional Structure",
    options: [
      "Autonomous units by product, service, or geography",
      "Only one central department",
      "No operating costs",
      "Pure informal culture",
    ],
    answer: "Autonomous units by product, service, or geography",
  },
  {
    term: "Flat Structure",
    options: [
      "Few or no levels of middle management",
      "Strict multi-layer hierarchy",
      "A form of external outsourcing only",
      "A cultural perspective",
    ],
    answer: "Few or no levels of middle management",
  },
  {
    term: "Matrix Organization",
    options: [
      "Combines functional and divisional logic",
      "Eliminates all role ambiguity",
      "Has no collaboration",
      "Means no formal reporting lines",
    ],
    answer: "Combines functional and divisional logic",
  },
  {
    term: "Network Structure",
    options: [
      "Multiple organizations linked to produce value",
      "Only one internal hierarchy",
      "Just another name for flat structure",
      "A personality model",
    ],
    answer: "Multiple organizations linked to produce value",
  },
  {
    term: "Rational Perspective",
    options: [
      "Organization as goal-accomplishing mechanism",
      "Organization as social community only",
      "Organization as open ecosystem only",
      "Organization as pure friendship network",
    ],
    answer: "Organization as goal-accomplishing mechanism",
  },
  {
    term: "Open Perspective",
    options: [
      "Organization adapting to environment",
      "Organization as only internal society",
      "Organization ignoring outside pressures",
      "Organization with no boundaries",
    ],
    answer: "Organization adapting to environment",
  },
];

const fillBlankBank = [
  { prompt: "A direct top-to-bottom chain of command is a _____ structure.", answer: "hierarchical" },
  { prompt: "Grouping employees by specialized roles creates a _____ hierarchy.", answer: "functional" },
  { prompt: "Separating units by product or region creates a _____ structure.", answer: "divisional" },
  { prompt: "A structure with few or no middle managers is a _____ structure.", answer: "flat" },
  { prompt: "Combining functional and divisional logic creates a _____ organization.", answer: "matrix" },
  { prompt: "When multiple organizations link together to produce value, that is a _____ structure.", answer: "network" },
  { prompt: "The perspective that sees organizations as goal-achieving mechanisms is the _____ perspective.", answer: "rational" },
  { prompt: "The perspective that sees organizations as social systems is the _____ perspective.", answer: "natural" },
  { prompt: "The perspective emphasizing adaptation to the environment is the _____ perspective.", answer: "open" },
  { prompt: "Efficiency gains from shared scale are called economies of _____.", answer: "scale" },
  { prompt: "When departments become inward-looking, that is _____ mentality.", answer: "silo" },
  { prompt: "Organizational theory says any formal structure has _____.", answer: "gaps" },
];

export default function MO302Module14OrgStructureReviewSite() {
  const [tab, setTab] = useState("major");
  const [flashIndex, setFlashIndex] = useState(0);
  const [showDefinition, setShowDefinition] = useState(false);
  const [flashResults, setFlashResults] = useState({});
  const [starred, setStarred] = useState({});

  const [mcqSet, setMcqSet] = useState(() => pickRandom(mcqBank, 6));
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [mcqSubmitted, setMcqSubmitted] = useState(false);

  const [matchingSet, setMatchingSet] = useState(() => pickRandom(matchingBank, 4));
  const [matchingAnswers, setMatchingAnswers] = useState({});
  const [matchingSubmitted, setMatchingSubmitted] = useState(false);

  const [fillSet, setFillSet] = useState(() => pickRandom(fillBlankBank, 5));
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

  const resetAll = () => {
    setTab("major");
    setFlashIndex(0);
    setShowDefinition(false);
    setFlashResults({});
    setStarred({});
    setMcqSet(pickRandom(mcqBank, 6));
    setMcqAnswers({});
    setMcqSubmitted(false);
    setMatchingSet(pickRandom(matchingBank, 4));
    setMatchingAnswers({});
    setMatchingSubmitted(false);
    setFillSet(pickRandom(fillBlankBank, 5));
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
              <h1 className="mt-2 text-4xl font-black">Module 14 — Organizational Structures</h1>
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
          <MajorConceptsPanel moduleNumber={14} />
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
                onClick={() => setStarred((prev) => ({ ...prev, [flashIndex]: !prev[flashIndex] }))}
                className={`rounded-2xl px-4 py-2 font-bold transition ${
                  starred[flashIndex]
                    ? "bg-[#FFCB05] text-[#00274C]"
                    : "border border-[#D9E2EC] bg-white text-[#00274C]"
                }`}
              >
                {starred[flashIndex] ? "★ Starred for Review" : "☆ Star for Review"}
              </button>
            </div>

            <button
              onClick={() => setShowDefinition(!showDefinition)}
              className="h-80 w-full rounded-3xl border-2 border-[#FFCB05] bg-gradient-to-br from-[#00274C] to-[#123C66] p-8 text-left text-white shadow-2xl transition hover:scale-[1.01]"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFCB05]">{showDefinition ? "Definition" : "Term"}</p>
              <div className="mt-6 flex h-[75%] items-center justify-center text-center">
                <p className="text-2xl font-bold leading-snug md:text-3xl">
                  {showDefinition ? flashcards[flashIndex].definition : flashcards[flashIndex].term}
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
                {flashIndex + 1} / {flashcards.length}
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
                    setFlashResults((prev) => ({ ...prev, [flashIndex]: "missed" }));
                    setShowDefinition(false);
                  }}
                  className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-red-700 transition hover:scale-[1.01]"
                >
                  Missed It
                </button>
                <button
                  onClick={() => {
                    setFlashResults((prev) => ({ ...prev, [flashIndex]: "known" }));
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
                  setMcqSet(pickRandom(mcqBank, 6));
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
                  setMatchingSet(pickRandom(matchingBank, 4));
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
                  setFillSet(pickRandom(fillBlankBank, 5));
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
