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
    term: "Five Pure Institutional Types",
    definition:
      "Market, hierarchy, democracy, community, and algorithm — five idealized coordination mechanisms used to organize decisions and behavior.",
  },
  {
    term: "Market",
    definition:
      "An institutional form that coordinates through prices, supply, demand, and decentralized exchange.",
  },
  {
    term: "Hierarchy",
    definition:
      "An institutional form that coordinates through authority, rules, assigned roles, and chain of command.",
  },
  {
    term: "Democracy",
    definition:
      "An institutional form that coordinates through voting, deliberation, and collective legitimacy.",
  },
  {
    term: "Community",
    definition:
      "An institutional form that coordinates through shared norms, trust, informal pressure, and identity rather than formal roles.",
  },
  {
    term: "Algorithm",
    definition:
      "Decisions dictated by automated rules and data-driven logic (e.g., Uber’s surge pricing, TikTok’s feed).",
  },
  {
    term: "Market Failure",
    definition:
      "A situation where markets produce inefficient outcomes due to market power, externalities, imperfect information, or missing markets.",
  },
  {
    term: "Self-Organization",
    definition:
      "Coordination through informal norms and spontaneous order without strong formal structure, similar to community-style coordination.",
  },
  {
    term: "Culture–Institution Coevolution",
    definition:
      "The idea that institutions and organizational structures shape culture, while culture also influences which institutions work well.",
  },
  {
    term: "Pareto Efficiency",
    definition:
      "No other allocation makes everyone better off.",
  },
  {
    term: "Monotonicity",
    definition:
      "Increasing the number of what is being allocated makes people better off.",
  },
  {
    term: "Consistency",
    definition:
      "If you fix part of an allocation and rerun the algorithm, you'd get the same allocation.",
  },
  {
    term: "Strategy Proof",
    definition:
      "No one can benefit by lying or manipulating.",
  },
  {
    term: "Local Optimization",
    definition:
      "Improving one part of a system or one division’s outcome, even if that does not guarantee the best overall result for the firm.",
  },
];

const mcqBank = [
  {
    question: "What is the main idea of the Double Muddle concept?",
    options: [
      "Institutions always exist in perfectly pure forms",
      "Real institutions mix types and blur theoretical boundaries",
      "Algorithms eliminate all other institutions",
      "Markets always dominate every domain",
    ],
    answer: 1,
    explanation:
      "Double Muddle means the clean categories from theory rarely stay clean in real organizational life.",
  },
  {
    question: "What is an institutional ensemble?",
    options: [
      "A single institution used everywhere",
      "The full mix of institutional types used across domains",
      "A formal election procedure only",
      "A personality test for organizations",
    ],
    answer: 1,
    explanation:
      "The ensemble is the broader portfolio of institutions, and that full mix shapes outcomes and civic capacity.",
  },
  {
    question: "Why does the institutional ensemble matter?",
    options: [
      "Because the best institution in each domain always guarantees the best total system",
      "Because institutions interact, and the full combination can be better or worse than isolated choices suggest",
      "Because only algorithms matter at scale",
      "Because culture does not respond to institutions",
    ],
    answer: 1,
    explanation:
      "The module stresses that optimizing domain by domain can still create a bad overall ensemble.",
  },
  {
    question: "Markets primarily coordinate through:",
    options: ["Shared identity", "Prices", "Votes", "Chain of command"],
    answer: 1,
    explanation:
      "Markets coordinate through price signals and exchange.",
  },
  {
    question: "Hierarchies primarily coordinate through:",
    options: ["Authority and assigned roles", "Only trust", "Only prices", "Only algorithms"],
    answer: 0,
    explanation:
      "Hierarchy uses authority, rules, and formal role structure.",
  },
  {
    question: "Democracies primarily coordinate through:",
    options: ["Voting and deliberation", "Only contracts", "Only informal pressure", "Only supply and demand"],
    answer: 0,
    explanation:
      "Democracy coordinates through voice, participation, and collective choice procedures.",
  },
  {
    question: "Communities primarily coordinate through:",
    options: ["Shared norms and informal pressure", "Prices only", "Formal titles only", "Automated rules only"],
    answer: 0,
    explanation:
      "Community-style coordination depends on trust, norms, belonging, and informal enforcement.",
  },
  {
    question: "Algorithms primarily coordinate through:",
    options: ["Charisma", "Fixed rules mapping inputs to outputs", "Friendship networks only", "Majority voting only"],
    answer: 1,
    explanation:
      "Algorithms are rule-based systems that transform inputs into outputs consistently and at scale.",
  },
  {
    question: "What is the Invisible Hand?",
    options: [
      "The idea that centralized planners know all relevant information",
      "The idea that self-interested action in markets can generate efficient collective outcomes",
      "A hierarchy-based rule of command",
      "A norm-enforcement mechanism in communities",
    ],
    answer: 1,
    explanation:
      "The Invisible Hand is the classic Smith idea that decentralized self-interest can produce useful collective outcomes.",
  },
  {
    question: "Which of the following is a source of market failure?",
    options: ["Perfect information", "Market power or externalities", "Shared identity", "Formal role clarity"],
    answer: 1,
    explanation:
      "The notes identify market power, externalities, imperfect information, and missing markets as key failure sources.",
  },
  {
    question: "What is civic capacity?",
    options: [
      "The stock price of an institution",
      "The behavioral norms, knowledge, beliefs, and networks shaped by institutions",
      "The number of formal rules in a hierarchy",
      "A single metric of market efficiency",
    ],
    answer: 1,
    explanation:
      "Civic capacity is about what kinds of habits, norms, and capabilities institutions cultivate in people over time.",
  },
  {
    question: "Why do nested institutions matter?",
    options: [
      "Because combining institutional types can offset weaknesses",
      "Because institutions must stay pure to work well",
      "Because voting rules should replace all price systems",
      "Because communities cannot coexist with hierarchy",
    ],
    answer: 0,
    explanation:
      "The module emphasizes that institutions can be embedded inside one another to balance strengths and weaknesses.",
  },
  {
    question: "What does the portfolio view of institutions suggest?",
    options: [
      "Choose institutions one at a time with no concern for interaction",
      "Treat institutions as an interacting portfolio rather than isolated decisions",
      "Always prefer the same institutional form everywhere",
      "Culture never changes as institutions change",
    ],
    answer: 1,
    explanation:
      "The institutional portfolio idea is that the mix matters as much as each individual choice.",
  },
  {
    question: "What is a likely strength of algorithms according to the notes?",
    options: ["Consistency at scale", "Perfect contextual judgment", "Automatic fairness in all cases", "High legitimacy by default"],
    answer: 0,
    explanation:
      "Algorithms are good at applying rules consistently and processing many cases quickly.",
  },
  {
    question: "What is a likely weakness of algorithms according to the notes?",
    options: ["Too much human discretion", "Bias reproduction and opacity", "Too much shared identity", "Inability to process data"],
    answer: 1,
    explanation:
      "Algorithms can scale biased rules or biased inputs and can be hard to inspect or challenge.",
  },
  {
    question: "What does culture–institution coevolution mean?",
    options: [
      "Culture and institutions shape each other over time",
      "Culture is fixed and untouched by structure",
      "Institutions matter only economically",
      "Only communities shape behavior",
    ],
    answer: 0,
    explanation:
      "The module emphasizes that institutions shape culture directly and through sorting, while culture also affects institutional fit.",
  },
  {
    question: "One central lesson of Module 24 is:",
    options: [
      "Pure institutional theory maps perfectly onto reality",
      "Institution choice should be based on fit, interaction, and the broader ensemble rather than one clean ideal type",
      "Markets and algorithms are always superior",
      "Institutional design has little effect on culture",
    ],
    answer: 1,
    explanation:
      "The big lesson is that institutional choice is messy, mixed, and portfolio-based rather than clean and one-dimensional.",
  },
];

const matchingBank = [
  {
    term: "Double Muddle",
    options: [
      "Real institutions mix and blur ideal types",
      "A pure market equilibrium",
      "A formal vote-counting rule",
      "A psychology experiment",
    ],
    answer: "Real institutions mix and blur ideal types",
  },
  {
    term: "Institutional Ensemble",
    options: [
      "The full mix of institutions used across domains",
      "A single institution used everywhere",
      "Only a board voting system",
      "A manager's authority span",
    ],
    answer: "The full mix of institutions used across domains",
  },
  {
    term: "Civic Capacity",
    options: [
      "Norms, knowledge, beliefs, and networks shaped by institutions",
      "Only infrastructure spending",
      "Only legal enforcement power",
      "A market-clearing condition",
    ],
    answer: "Norms, knowledge, beliefs, and networks shaped by institutions",
  },
  {
    term: "Invisible Hand",
    options: [
      "Self-interest in markets can generate efficient collective outcomes",
      "Community trust enforces norms",
      "Hierarchy assigns formal roles",
      "Algorithms check for bias",
    ],
    answer: "Self-interest in markets can generate efficient collective outcomes",
  },
  {
    term: "Market Failure",
    options: [
      "Inefficient market outcome caused by power, externalities, or imperfect information",
      "Perfectly competitive equilibrium",
      "Democratic gridlock only",
      "An informal community sanction",
    ],
    answer: "Inefficient market outcome caused by power, externalities, or imperfect information",
  },
  {
    term: "Nested Institutions",
    options: [
      "Institutional types embedded within one another",
      "One pure institution kept isolated",
      "A personality hierarchy",
      "A process-improvement cycle",
    ],
    answer: "Institutional types embedded within one another",
  },
  {
    term: "Algorithm",
    options: [
      "Rule-based conversion of inputs into outputs",
      "Voting with deliberation",
      "Norm-based coordination",
      "Price-based exchange",
    ],
    answer: "Rule-based conversion of inputs into outputs",
  },
  {
    term: "Community",
    options: [
      "Coordination through trust, norms, and informal pressure",
      "Coordination through prices only",
      "Coordination through chain of command only",
      "Coordination through fixed code only",
    ],
    answer: "Coordination through trust, norms, and informal pressure",
  },
];

const fillBlankBank = [
  { prompt: "The idea that real institutions blur ideal categories is called Double _____.", answer: "Muddle" },
  { prompt: "The full mix of institutions across domains is the institutional _____.", answer: "ensemble" },
  { prompt: "Markets coordinate primarily through _____.", answer: "prices" },
  { prompt: "Hierarchies coordinate through authority and formal _____.", answer: "roles" },
  { prompt: "Democracies coordinate through deliberation and _____.", answer: "voting" },
  { prompt: "Communities coordinate through norms, trust, and informal _____.", answer: "pressure" },
  { prompt: "Algorithms convert information _____ into outputs.", answer: "inputs" },
  { prompt: "Adam Smith's famous market idea is the Invisible _____.", answer: "Hand" },
  { prompt: "When markets produce inefficient outcomes, that is market _____.", answer: "failure" },
  { prompt: "The norms and capacities shaped by institutions are called civic _____.", answer: "capacity" },
  { prompt: "Institutional types embedded within one another are _____ institutions.", answer: "nested" },
  { prompt: "Institutions and culture often _____ over time rather than staying fixed apart.", answer: "coevolve" },
];

export default function MO302Module24ReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 24 — Double Muddle and Institutional Ensembles</h1>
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
          <MajorConceptsPanel moduleNumber={24} />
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
