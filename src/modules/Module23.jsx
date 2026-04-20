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
    term: "Institution",
    definition:
      "A durable way of organizing behavior, rules, decisions, and coordination across people.",
  },
  {
    term: "Coordination Problem",
    definition:
      "A situation in which people need some mechanism, rule, or structure to align actions and expectations.",
  },
  {
    term: "Market",
    definition:
      "An institution that coordinates behavior primarily through prices, exchange, and decentralized choices.",
  },
  {
    term: "Price Mechanism",
    definition:
      "The way markets communicate information about supply, demand, and relative value through prices.",
  },
  {
    term: "Decentralized Information",
    definition:
      "Information that is dispersed across many people rather than concentrated in one central authority.",
  },
  {
    term: "Hierarchy",
    definition:
      "An institution that coordinates through authority, chain of command, formal roles, and rules.",
  },
  {
    term: "Authority",
    definition:
      "The recognized power to direct action, assign roles, and make decisions within a structure.",
  },
  {
    term: "Democracy",
    definition:
      "An institution that coordinates through participation, voice, representation, and collective choice procedures such as voting.",
  },
  {
    term: "Voting Rule",
    definition:
      "A decision rule in which outcomes are determined by collective choice rather than prices or command.",
  },
  {
    term: "Community",
    definition:
      "An institution that coordinates through shared norms, identity, trust, mutual obligation, and informal enforcement.",
  },
  {
    term: "Norms",
    definition:
      "Shared expectations about acceptable behavior that help coordinate conduct without always requiring formal rules.",
  },
  {
    term: "Informal Enforcement",
    definition:
      "Social approval, disapproval, trust, reputation, or belonging used to reinforce norms without formal legal or hierarchical sanctions.",
  },
  {
    term: "Algorithm",
    definition:
      "A rule-based system that converts inputs into outputs through a defined procedure.",
  },
  {
    term: "Rule-Based Coordination",
    definition:
      "Coordination that happens through fixed procedural logic rather than direct human discretion each time.",
  },
  {
    term: "Institutional Tradeoff",
    definition:
      "The idea that each institution solves coordination problems differently and brings strengths and weaknesses rather than universal superiority.",
  },
  {
    term: "Market Strength",
    definition:
      "Markets can aggregate decentralized information efficiently through prices and voluntary exchange.",
  },
  {
    term: "Hierarchy Strength",
    definition:
      "Hierarchies can make decisions clearly and coordinate action quickly when roles and authority are defined.",
  },
  {
    term: "Democracy Strength",
    definition:
      "Democracy can increase voice, legitimacy, and collective participation in decision-making.",
  },
  {
    term: "Community Strength",
    definition:
      "Communities can create trust, belonging, norm compliance, and informal cooperation.",
  },
  {
    term: "Algorithm Strength",
    definition:
      "Algorithms can scale decisions, apply rules consistently, and process large volumes of inputs quickly.",
  },
  {
    term: "Market Weakness",
    definition:
      "Markets may overlook fairness, public goods, or values that prices do not capture well.",
  },
  {
    term: "Hierarchy Weakness",
    definition:
      "Hierarchies may become rigid, slow, overly centralized, or disconnected from local information.",
  },
  {
    term: "Democracy Weakness",
    definition:
      "Democracy can be slow, noisy, vulnerable to collective biases, or difficult when expertise is uneven.",
  },
  {
    term: "Community Weakness",
    definition:
      "Communities can exclude outsiders, enforce conformity, and depend heavily on trust and shared identity.",
  },
  {
    term: "Algorithm Weakness",
    definition:
      "Algorithms can scale error or bias, ignore context, and appear objective even when their rules are flawed.",
  },
];

const mcqBank = [
  {
    question: "What is the main idea of Module 23?",
    options: [
      "Only one institutional form works well",
      "Different institutions solve coordination problems in different ways",
      "Markets replace every other institution",
      "Algorithms eliminate politics and values",
    ],
    answer: 1,
    explanation:
      "The module is about different institutional forms and the distinct ways they coordinate behavior.",
  },
  {
    question: "Markets mainly coordinate through:",
    options: ["Prices", "Voting", "Titles only", "Shared ritual only"],
    answer: 0,
    explanation:
      "Markets use prices and exchange to coordinate decentralized actors.",
  },
  {
    question: "Why are markets often powerful?",
    options: [
      "They aggregate decentralized information through prices",
      "They eliminate all inequality",
      "They always produce legitimacy",
      "They require no trust or rules at all",
    ],
    answer: 0,
    explanation:
      "A classic strength of markets is that prices can collect dispersed information from many people.",
  },
  {
    question: "Hierarchies mainly coordinate through:",
    options: ["Authority and formal roles", "Only friendship", "Only prices", "Random experimentation"],
    answer: 0,
    explanation:
      "Hierarchy relies on chain of command, role clarity, and formal authority.",
  },
  {
    question: "A likely strength of hierarchy is:",
    options: [
      "Fast, clear decision-making under defined authority",
      "Perfect use of all local information",
      "Maximum participation by default",
      "No need for rules or structure",
    ],
    answer: 0,
    explanation:
      "Hierarchy can be especially useful when clear direction and coordinated action are needed.",
  },
  {
    question: "A likely weakness of hierarchy is:",
    options: [
      "Too much price competition",
      "Rigidity, overcentralization, or weak use of local information",
      "Too much community belonging",
      "Too much voice from every member",
    ],
    answer: 1,
    explanation:
      "Hierarchies can become rigid or detached from local knowledge.",
  },
  {
    question: "Democracy mainly coordinates through:",
    options: ["Collective choice and participation", "Prices only", "Command only", "Pure algorithmic automation"],
    answer: 0,
    explanation:
      "Democracy relies on voice, participation, representation, and collective decision rules.",
  },
  {
    question: "One strength of democracy is:",
    options: [
      "Voice and legitimacy",
      "Guaranteed expertise in every decision",
      "Perfect speed",
      "No disagreement",
    ],
    answer: 0,
    explanation:
      "Democratic systems can increase legitimacy and participation by including more voices.",
  },
  {
    question: "One weakness of democracy is:",
    options: [
      "It never includes enough people",
      "It can be slow, noisy, and vulnerable to collective bias",
      "It always ignores fairness",
      "It is the same thing as hierarchy",
    ],
    answer: 1,
    explanation:
      "Democratic systems can struggle with speed, expertise gaps, or crowd-like distortions.",
  },
  {
    question: "Communities mainly coordinate through:",
    options: ["Shared norms, trust, and identity", "Only prices", "Formal hierarchy only", "Pure math"],
    answer: 0,
    explanation:
      "Community coordination depends heavily on norms, belonging, reputation, and informal enforcement.",
  },
  {
    question: "A likely strength of community is:",
    options: [
      "Trust and informal cooperation",
      "Perfect objectivity",
      "Fast rule execution at scale",
      "Always maximizing profit",
    ],
    answer: 0,
    explanation:
      "Communities can coordinate effectively through trust, belonging, and informal obligations.",
  },
  {
    question: "A likely weakness of community is:",
    options: [
      "Too much formal neutrality",
      "Conformity pressure or outsider exclusion",
      "Too many prices",
      "Too much data processing",
    ],
    answer: 1,
    explanation:
      "Communities can become exclusionary or conformity-heavy.",
  },
  {
    question: "Algorithms mainly coordinate through:",
    options: ["Fixed rules mapping inputs to outputs", "Friendship", "Voting rituals", "Charismatic speeches"],
    answer: 0,
    explanation:
      "Algorithms follow defined procedural logic rather than ad hoc human discretion each time.",
  },
  {
    question: "A likely strength of algorithms is:",
    options: [
      "Consistency and scale",
      "Perfect fairness in all contexts",
      "Automatic trust and legitimacy",
      "Total immunity from bad data",
    ],
    answer: 0,
    explanation:
      "Algorithms can apply rules consistently at large scale and high speed.",
  },
  {
    question: "A likely weakness of algorithms is:",
    options: [
      "They are too human-driven every time",
      "They can scale flawed rules or biased inputs",
      "They never use data",
      "They always increase community trust",
    ],
    answer: 1,
    explanation:
      "Algorithms can amplify mistakes or bias when the underlying rules or data are flawed.",
  },
  {
    question: "What is the key institutional tradeoff idea in this module?",
    options: [
      "One form is always best everywhere",
      "Each form solves some coordination problems better than others",
      "Markets and hierarchies are the only real institutions",
      "Community and democracy are identical",
    ],
    answer: 1,
    explanation:
      "The module is about fit and tradeoffs, not universal winners.",
  },
  {
    question: "Why do institutions matter at all?",
    options: [
      "Because people never need coordination",
      "Because institutions help align expectations, decisions, and behavior",
      "Because all action is random without them",
      "Because culture makes them irrelevant",
    ],
    answer: 1,
    explanation:
      "Institutions matter because they create repeatable ways to coordinate behavior and solve collective problems.",
  },
];

const matchingBank = [
  {
    term: "Market",
    options: [
      "Coordinates through prices and exchange",
      "Coordinates through voting only",
      "Coordinates through shared identity only",
      "Coordinates through fixed chain of command only",
    ],
    answer: "Coordinates through prices and exchange",
  },
  {
    term: "Hierarchy",
    options: [
      "Coordinates through authority and formal roles",
      "Coordinates through prices and exchange",
      "Coordinates through reputation only",
      "Coordinates through ballots only",
    ],
    answer: "Coordinates through authority and formal roles",
  },
  {
    term: "Democracy",
    options: [
      "Coordinates through participation and collective choice",
      "Coordinates through command only",
      "Coordinates through supply and demand only",
      "Coordinates through algorithmic output only",
    ],
    answer: "Coordinates through participation and collective choice",
  },
  {
    term: "Community",
    options: [
      "Coordinates through norms, trust, and identity",
      "Coordinates through only salary incentives",
      "Coordinates through only chain of command",
      "Coordinates through only code execution",
    ],
    answer: "Coordinates through norms, trust, and identity",
  },
  {
    term: "Algorithm",
    options: [
      "Rule-based system mapping inputs to outputs",
      "A vote-counting ritual only",
      "A norm-enforcement clique",
      "A price signal only",
    ],
    answer: "Rule-based system mapping inputs to outputs",
  },
  {
    term: "Price Mechanism",
    options: [
      "Market signal for coordinating decentralized information",
      "Formal reporting relationship",
      "Collective identity cue",
      "A coaching tactic",
    ],
    answer: "Market signal for coordinating decentralized information",
  },
  {
    term: "Informal Enforcement",
    options: [
      "Norm reinforcement through reputation, trust, and social response",
      "Automatic code execution",
      "A formal court only",
      "A quarterly budget cycle",
    ],
    answer: "Norm reinforcement through reputation, trust, and social response",
  },
  {
    term: "Institutional Tradeoff",
    options: [
      "Each institution has strengths and weaknesses",
      "One institution is always best",
      "Institutions do not affect coordination",
      "All institutions are identical in practice",
    ],
    answer: "Each institution has strengths and weaknesses",
  },
];

const fillBlankBank = [
  { prompt: "Markets mainly coordinate through _____.", answer: "prices" },
  { prompt: "Hierarchies mainly coordinate through formal roles and _____.", answer: "authority" },
  { prompt: "Democracy mainly coordinates through participation and collective _____.", answer: "choice" },
  { prompt: "Communities mainly coordinate through shared norms, trust, and _____.", answer: "identity" },
  { prompt: "An algorithm maps _____ into outputs through rules.", answer: "inputs" },
  { prompt: "A classic strength of markets is aggregating _____ information.", answer: "decentralized" },
  { prompt: "A classic strength of hierarchy is clear decision-making through chain of _____.", answer: "command" },
  { prompt: "A classic strength of democracy is increasing voice and _____.", answer: "legitimacy" },
  { prompt: "A classic strength of community is trust and informal _____.", answer: "cooperation" },
  { prompt: "A classic strength of algorithms is consistency at _____.", answer: "scale" },
  { prompt: "A major weakness of algorithms is that they can scale flawed rules or _____ data.", answer: "biased" },
  { prompt: "The big idea is that each institution involves a different _____.", answer: "tradeoff" },
];

export default function MO302Module23InstitutionsReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 23 — Markets, Hierarchies, Democracies, Communities, and Algorithms</h1>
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
          <MajorConceptsPanel moduleNumber={23} />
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
