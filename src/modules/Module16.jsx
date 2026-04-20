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
    term: "Negotiation",
    definition:
      "A collaborative problem-solving process in which two or more parties with different interests work together to reach a mutually beneficial agreement.",
  },
  {
    term: "BATNA",
    definition:
      "Best Alternative to a Negotiated Agreement. The best fallback option if no agreement is reached; it determines your bargaining power.",
  },
  {
    term: "Reservation Point",
    definition:
      "Your walk-away point: the worst deal you are willing to accept before preferring your BATNA.",
  },
  {
    term: "Aspiration (Goal)",
    definition:
      "The outcome you hope to achieve in the negotiation.",
  },
  {
    term: "Anchoring Bias",
    definition:
      "The tendency for an initial number or proposal to shape later judgments and bargaining, even when it should not.",
  },
  {
    term: "Positions vs Interest",
    definition:
      "Position is what a person says they want; interest is why they want it.",
  },
  {
    term: "Position",
    definition:
      "What a person says they want in a negotiation.",
  },
  {
    term: "Interest",
    definition:
      "Why a person wants what they say they want.",
  },
  {
    term: "Distributive Bargaining",
    definition:
      "A negotiation focused on dividing a fixed amount of value, where one side’s gain is the other side’s loss.",
  },
  {
    term: "Integrative Bargaining",
    definition:
      "A win-win strategy where parties collaborate to expand the value available and enlarge the pie rather than just fight over a fixed amount.",
  },
  {
    term: "Information Symmetry",
    definition:
      "A situation where one party has relevant information that the other party does not, creating opportunities for value creation in negotiation.",
  },
  {
    term: "Assess",
    definition:
      "Step one of the four-step framework: decide whether negotiating is worth it by weighing potential benefits against costs.",
  },
  {
    term: "Prepare",
    definition:
      "Step two of the four-step framework: identify your interests, BATNA, and reservation point, and understand the other party’s interests.",
  },
  {
    term: "Ask",
    definition:
      "Step three of the four-step framework: initiate the negotiation and exchange information to uncover value and opportunities.",
  },
  {
    term: "Package",
    definition:
      "Step four of the four-step framework: combine multiple issues into bundled offers to create trade-offs and expand mutual value.",
  },
  {
    term: "Four-Step Negotiation Framework",
    definition:
      "Assess, Prepare, Ask, and Package.",
  },
  {
    term: "Lose-Lose Negotiations",
    definition:
      "A trap in which both sides leave money on the table and fail to capture value that could have been created.",
  },
  {
    term: "Winner’s Curse",
    definition:
      "A trap in which one side settles for too little or pays too much.",
  },
  {
    term: "Hubris",
    definition:
      "A trap in which overconfidence causes a party to walk away from the table when a deal would have been better.",
  },
  {
    term: "Agreement Bias",
    definition:
      "A trap in which someone settles for terms that are worse than their current situation or worse than their BATNA.",
  },
];

const mcqBank = [
  {
    question: "Negotiation is best described here as:",
    options: [
      "Pure conflict with no cooperation",
      "A collaborative problem-solving process with different interests",
      "A way to force surrender",
      "Only a pricing tactic",
    ],
    answer: 1,
    explanation:
      "The revised definition explicitly frames negotiation as collaborative problem solving, not just fighting.",
  },
  {
    question: "BATNA matters because it:",
    options: [
      "Eliminates conflict",
      "Determines your fallback and bargaining power",
      "Is always your first offer",
      "Replaces preparation",
    ],
    answer: 1,
    explanation:
      "Your BATNA is your fallback if no deal happens, and it determines how strong your position is.",
  },
  {
    question: "Your reservation point is:",
    options: [
      "Your dream outcome only",
      "Your walk-away point",
      "The other side’s first offer",
      "A form of anchoring bias",
    ],
    answer: 1,
    explanation:
      "Reservation point is the worst deal you will still accept before preferring your BATNA.",
  },
  {
    question: "Aspiration (Goal) refers to:",
    options: [
      "The worst deal you will take",
      "What you hope to achieve",
      "Why the other side negotiates",
      "A package of issues",
    ],
    answer: 1,
    explanation:
      "Aspiration is the target you are aiming for.",
  },
  {
    question: "Anchoring Bias means:",
    options: [
      "The first number can shape the whole negotiation",
      "People ignore first offers",
      "Only BATNA matters",
      "All offers are equal",
    ],
    answer: 0,
    explanation:
      "Anchoring bias is the tendency for an initial figure or proposal to shape later thinking.",
  },
  {
    question: "A position is:",
    options: [
      "Why someone wants something",
      "What someone says they want",
      "Their walk-away point",
      "Their final package only",
    ],
    answer: 1,
    explanation:
      "Position is the stated demand; interest is the reason underneath it.",
  },
  {
    question: "An interest is:",
    options: [
      "The number stated out loud",
      "Why a person wants something",
      "A first offer",
      "A sunk cost",
    ],
    answer: 1,
    explanation:
      "Interest explains the motivation behind the position.",
  },
  {
    question: "Integrative bargaining aims to:",
    options: [
      "Split a fixed pie only",
      "Expand value and enlarge the pie",
      "Hide information at all costs",
      "Always reject trade-offs",
    ],
    answer: 1,
    explanation:
      "Integrative bargaining is the classic win-win logic.",
  },
  {
    question: "Which step comes first in the four-step negotiation framework?",
    options: ["Prepare", "Ask", "Assess", "Package"],
    answer: 2,
    explanation:
      "The order is Assess, Prepare, Ask, Package.",
  },
  {
    question: "The Prepare step includes:",
    options: [
      "Only making a first offer",
      "Identifying interests, BATNA, and reservation point",
      "Only splitting the pie",
      "Only accepting the other side’s frame",
    ],
    answer: 1,
    explanation:
      "Preparation includes mapping your own and the other side’s interests and alternatives.",
  },
  {
    question: "The Ask step is about:",
    options: [
      "Bundling multiple issues",
      "Initiating the negotiation and exchanging information",
      "Walking away immediately",
      "Only setting the reservation point",
    ],
    answer: 1,
    explanation:
      "Ask is when the negotiation is opened and information starts to move.",
  },
  {
    question: "The Package step is useful because it:",
    options: [
      "Eliminates all disagreement",
      "Bundles issues to create trade-offs and more value",
      "Avoids all structure",
      "Only helps distributive bargaining",
    ],
    answer: 1,
    explanation:
      "Packaging creates room for trade-offs across issues.",
  },
  {
    question: "Lose-lose negotiation means:",
    options: [
      "Both sides leave value on the table",
      "One side wins everything",
      "The BATNA is too strong",
      "There was too much preparation",
    ],
    answer: 0,
    explanation:
      "Lose-lose means both sides fail to capture value that could have existed.",
  },
  {
    question: "Winner’s Curse is:",
    options: [
      "Paying too little",
      "Settling for too little or paying too much",
      "Avoiding all deals",
      "Only a market term unrelated to negotiation",
    ],
    answer: 1,
    explanation:
      "It is the trap of winning on terms that are actually bad for you.",
  },
  {
    question: "Hubris in negotiation means:",
    options: [
      "Careful realism",
      "Walking away because of overconfidence",
      "Accepting a bad deal too fast",
      "Bundling issues well",
    ],
    answer: 1,
    explanation:
      "Hubris can make someone reject a deal they should have taken.",
  },
  {
    question: "Agreement Bias means:",
    options: [
      "Rejecting all deals",
      "Settling for terms worse than your current situation or BATNA",
      "Always enlarging the pie",
      "Only focusing on interests",
    ],
    answer: 1,
    explanation:
      "Agreement is not automatically good; bad agreement can still be worse than no agreement.",
  },
  {
    question: "One core lesson of Module 16 is:",
    options: [
      "Good negotiation is mostly preparation, diagnosis, and trade-offs",
      "The first offer is all that matters",
      "Only distributive logic matters",
      "Negotiation is just conflict",
    ],
    answer: 0,
    explanation:
      "That is the big idea here: negotiate like a strategist, not like a gambler.",
  },
];

const matchingBank = [
  {
    term: "BATNA",
    options: [
      "Best fallback if no agreement is reached",
      "Your first offer",
      "Your visible opening demand",
      "A form of hubris",
    ],
    answer: "Best fallback if no agreement is reached",
  },
  {
    term: "Reservation Point",
    options: [
      "Your walk-away point",
      "Your dream outcome",
      "The other side’s BATNA",
      "A type of package",
    ],
    answer: "Your walk-away point",
  },
  {
    term: "Positions vs Interest",
    options: [
      "What someone says they want versus why they want it",
      "The same thing said two ways",
      "Market price versus costs",
      "Goal versus BATNA",
    ],
    answer: "What someone says they want versus why they want it",
  },
  {
    term: "Integrative Bargaining",
    options: [
      "Expanding value and enlarging the pie",
      "Splitting a fixed pie only",
      "Walking away from the table",
      "Using only one issue",
    ],
    answer: "Expanding value and enlarging the pie",
  },
  {
    term: "Four-Step Negotiation Framework",
    options: [
      "Assess, Prepare, Ask, Package",
      "Ask, Demand, Threaten, Win",
      "Open, Anchor, Close, Leave",
      "Think, Feel, React, Settle",
    ],
    answer: "Assess, Prepare, Ask, Package",
  },
  {
    term: "Winner’s Curse",
    options: [
      "Settling for too little or paying too much",
      "Leaving all value uncreated",
      "Rejecting all deals out of ego",
      "Copying the other side’s offer",
    ],
    answer: "Settling for too little or paying too much",
  },
  {
    term: "Hubris",
    options: [
      "Walking away because of overconfidence",
      "Listening carefully",
      "Building a package",
      "Clarifying interests",
    ],
    answer: "Walking away because of overconfidence",
  },
  {
    term: "Agreement Bias",
    options: [
      "Settling for terms worse than your current situation",
      "Avoiding every deal",
      "Always using packages",
      "Creating more value",
    ],
    answer: "Settling for terms worse than your current situation",
  },
];

const fillBlankBank = [
  { prompt: "BATNA stands for Best Alternative to a Negotiated _____.", answer: "Agreement" },
  { prompt: "Your walk-away point is your reservation _____.", answer: "point" },
  { prompt: "What you hope to achieve is your aspiration or _____.", answer: "goal" },
  { prompt: "The tendency for an initial number to shape bargaining is anchoring _____.", answer: "bias" },
  { prompt: "Position is what you say you want; _____ is why you want it.", answer: "interest" },
  { prompt: "The win-win style that enlarges the pie is _____ bargaining.", answer: "integrative" },
  { prompt: "The first step in the framework is _____ whether negotiation is worth it.", answer: "Assess" },
  { prompt: "The second step is _____ by identifying interests, BATNA, and reservation point.", answer: "Prepare" },
  { prompt: "The third step is _____ by initiating the negotiation and exchanging information.", answer: "Ask" },
  { prompt: "The fourth step is _____ by bundling multiple issues into offers.", answer: "Package" },
  { prompt: "Leaving value on the table is a _____-lose negotiation.", answer: "lose" },
  { prompt: "Paying too much or settling for too little is the Winner’s _____.", answer: "Curse" },
  { prompt: "Walking away due to overconfidence is _____.", answer: "hubris" },
  { prompt: "Settling for terms worse than your BATNA is agreement _____.", answer: "bias" },
];

export default function MO302Module16NegotiationReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 16 — Negotiation I</h1>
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
          <MajorConceptsPanel moduleNumber={16} />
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