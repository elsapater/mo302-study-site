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
    term: "System 1",
    definition: "Fast, intuitive, automatic thinking.",
  },
  {
    term: "System 2",
    definition: "Slow, deliberate, effortful reasoning.",
  },
  {
    term: "Inside View",
    definition: "Judging a case mainly from its own internal details rather than from comparable cases.",
  },
  {
    term: "Outside View",
    definition: "Using similar past cases and base rates to make more realistic judgments.",
  },
  {
    term: "Premortem",
    definition: "Imagining that a project failed and working backward to identify why.",
  },
  {
    term: "Trip Wire",
    definition: "A preset trigger that forces a pause, review, or action before bias takes over.",
  },
  {
    term: "Planning Fallacy",
    definition: "The tendency to underestimate how long, difficult, or costly tasks will be.",
  },
  {
    term: "Confirmation Bias",
    definition: "The tendency to seek, notice, and favor evidence that supports what we already believe.",
  },
  {
    term: "Anchoring",
    definition: "The tendency for an initial value or idea to shape later judgment too strongly.",
  },
  {
    term: "Base Rate Neglect",
    definition: "Ignoring general background frequencies when making a judgment about a case.",
  },
  {
    term: "Availability Heuristic",
    definition: "Judging likelihood based on how easily examples come to mind.",
  },
  {
    term: "Escalation of Commitment",
    definition: "Continuing to invest in a bad path because of past investments or sunk costs.",
  },
];

const mcqBank = [
  {
    question: "Which system is fast, intuitive, and automatic?",
    options: ["System 1", "System 2", "Outside View", "Premortem"],
    answer: 0,
    explanation: "System 1 is fast and automatic, while System 2 is slower and more deliberate.",
  },
  {
    question: "Which system is slow, deliberate, and effortful?",
    options: ["System 1", "System 2", "Anchoring", "Trip Wire"],
    answer: 1,
    explanation: "System 2 is the slower, more analytical mode of reasoning.",
  },
  {
    question: "The outside view improves judgment by using:",
    options: ["Only the current case details", "Similar past cases and base rates", "Pure intuition", "Only expert confidence"],
    answer: 1,
    explanation: "The outside view grounds judgment in comparable cases instead of relying only on the unique story of the present case.",
  },
  {
    question: "A premortem is useful because it:",
    options: ["Celebrates success early", "Imagines future failure to surface risks", "Removes all uncertainty", "Forces unanimous agreement"],
    answer: 1,
    explanation: "A premortem helps teams identify hidden risks before they become real failures.",
  },
  {
    question: "A trip wire is best understood as:",
    options: ["A type of bias", "A preset trigger for reassessment", "A personality trait", "A forecasting theorem"],
    answer: 1,
    explanation: "Trip wires are precommitted triggers that force a review or intervention before bias takes over.",
  },
  {
    question: "The planning fallacy is the tendency to:",
    options: ["Overestimate costs", "Underestimate time and difficulty", "Use too many base rates", "Avoid all planning"],
    answer: 1,
    explanation: "The planning fallacy leads people to be too optimistic about timelines and effort.",
  },
  {
    question: "Confirmation bias is the tendency to:",
    options: ["Look for disconfirming evidence first", "Favor evidence that supports prior beliefs", "Ignore all evidence", "Use probabilities too often"],
    answer: 1,
    explanation: "Confirmation bias pushes people toward evidence that confirms what they already think.",
  },
  {
    question: "Anchoring happens when:",
    options: ["People revise quickly with new evidence", "An initial value shapes later judgment too much", "Groups avoid first offers", "A project is decomposed into steps"],
    answer: 1,
    explanation: "Anchoring means the first number or idea has too much influence on later thinking.",
  },
  {
    question: "Base rate neglect means:",
    options: ["Using too many statistics", "Ignoring background frequencies", "Only using the outside view", "Updating too quickly"],
    answer: 1,
    explanation: "Base rate neglect happens when people ignore general frequencies that should inform judgment.",
  },
  {
    question: "The availability heuristic relies on:",
    options: ["Formal models only", "Ease of recall", "Long-run averages only", "Group consensus"],
    answer: 1,
    explanation: "People judge likelihood by how easily examples come to mind.",
  },
  {
    question: "Escalation of commitment means:",
    options: ["Stopping bad projects early", "Continuing a bad path because of prior investment", "Using better forecasting tools", "Avoiding all risk"],
    answer: 1,
    explanation: "Escalation of commitment happens when people double down because of sunk costs or prior effort.",
  },
  {
    question: "One major lesson of Module 5 is that better decisions often require:",
    options: ["Moving faster with intuition only", "Slowing down and building safeguards against bias", "Avoiding all uncertainty", "Ignoring base rates"],
    answer: 1,
    explanation: "The module emphasizes slowing down and using tools like the outside view, premortems, and trip wires.",
  },
];

const matchingBank = [
  {
    term: "System 1",
    options: ["Fast intuitive thinking", "Slow deliberate reasoning", "Historical comparison", "Preset trigger"],
    answer: "Fast intuitive thinking",
  },
  {
    term: "System 2",
    options: ["Slow deliberate reasoning", "Fast intuitive thinking", "Future-failure exercise", "Ease-of-recall bias"],
    answer: "Slow deliberate reasoning",
  },
  {
    term: "Outside View",
    options: ["Using similar cases and base rates", "Focusing only on current details", "Doubling down on sunk costs", "Judging by ease of recall"],
    answer: "Using similar cases and base rates",
  },
  {
    term: "Premortem",
    options: ["Imagining future failure in advance", "Following first impressions", "Ignoring downside risks", "Setting a first offer"],
    answer: "Imagining future failure in advance",
  },
  {
    term: "Trip Wire",
    options: ["Preset trigger for reassessment", "Tendency to confirm beliefs", "Background frequency", "Slow deliberation"],
    answer: "Preset trigger for reassessment",
  },
  {
    term: "Planning Fallacy",
    options: ["Underestimating time and difficulty", "Overweighting base rates", "Avoiding plans", "Separating issues"],
    answer: "Underestimating time and difficulty",
  },
  {
    term: "Confirmation Bias",
    options: ["Favoring evidence that supports prior beliefs", "Using similar cases", "Balancing evidence equally", "Slowing down reasoning"],
    answer: "Favoring evidence that supports prior beliefs",
  },
  {
    term: "Anchoring",
    options: ["Initial value shapes later judgment", "Ignoring first information", "Updating perfectly", "Preventing escalation"],
    answer: "Initial value shapes later judgment",
  },
];

const fillBlankBank = [
  { prompt: "Fast, intuitive thinking is System _____.", answer: "1" },
  { prompt: "Slow, deliberate thinking is System _____.", answer: "2" },
  { prompt: "Using similar cases and base rates is the _____ view.", answer: "outside" },
  { prompt: "Imagining that a project failed in advance is a _____.", answer: "premortem" },
  { prompt: "A preset trigger for reassessment is a trip _____.", answer: "wire" },
  { prompt: "Underestimating time and difficulty is the planning _____.", answer: "fallacy" },
  { prompt: "Favoring evidence that supports what you already believe is confirmation _____.", answer: "bias" },
  { prompt: "An initial number shaping later judgment is _____.", answer: "anchoring" },
  { prompt: "Ignoring background frequencies is base rate _____.", answer: "neglect" },
  { prompt: "Judging likelihood by ease of recall is the availability _____.", answer: "heuristic" },
  { prompt: "Doubling down because of past investment is escalation of _____.", answer: "commitment" },
  { prompt: "Better decisions often require slowing down and using _____ against bias.", answer: "safeguards" },
];

export default function MO302Module5BiasReviewSite() {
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

  const currentFlashcard = flashcards[flashIndex] || null;
  const currentCardKey = currentFlashcard?.term || "";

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
        (acc, item, i) =>
          acc + (((fillAnswers[i] || "").trim().toLowerCase() === item.answer.toLowerCase()) ? 1 : 0),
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

  if (!currentFlashcard) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FFF8DB] via-[#F8FBFF] to-[#EEF4FA] p-6 md:p-10">
        <div className="mx-auto max-w-7xl rounded-3xl border border-red-200 bg-red-50 p-8 text-red-800 shadow-lg">
          No flashcards are available for this module.
        </div>
      </div>
    );
  }

  const quickReviewCards = useMemo(() => flashcards.slice(0, Math.min(4, flashcards.length)), []);

  const renderQuickReview = (label) => (
    <div className="mt-6 rounded-3xl border border-[#FFCB05] bg-[#FFF8DB] p-5 shadow-sm">
      <h3 className="text-lg font-bold text-[#00274C]">Quick Review</h3>
      <p className="mt-1 text-sm text-slate-700">
        You missed part of this {label}. Review these core ideas, then try again.
      </p>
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
              <h1 className="mt-2 text-4xl font-black">Module 5 — Bias Review Site</h1>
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
          <MajorConceptsPanel moduleNumber={5} />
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
                onClick={() => setStarred((prev) => ({ ...prev, [currentCardKey]: !prev[currentCardKey] }))}
                className={`rounded-2xl px-4 py-2 font-bold transition ${
                  starred[currentCardKey]
                    ? "bg-[#FFCB05] text-[#00274C]"
                    : "border border-[#D9E2EC] bg-white text-[#00274C]"
                }`}
              >
                {starred[currentCardKey] ? "★ Starred for Review" : "☆ Star for Review"}
              </button>
            </div>

            <button
              onClick={() => setShowDefinition((prev) => !prev)}
              className="h-80 w-full rounded-3xl border-2 border-[#FFCB05] bg-gradient-to-br from-[#00274C] to-[#123C66] p-8 text-left text-white shadow-2xl transition hover:scale-[1.01]"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFCB05]">
                {showDefinition ? "Definition" : "Term"}
              </p>
              <div className="mt-6 flex h-[75%] items-center justify-center text-center">
                <p className="text-2xl font-bold leading-snug md:text-3xl">
                  {showDefinition ? currentFlashcard.definition : currentFlashcard.term}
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
                    setFlashResults((prev) => ({ ...prev, [currentCardKey]: "missed" }));
                    setShowDefinition(false);
                  }}
                  className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 font-bold text-red-700 transition hover:scale-[1.01]"
                >
                  Missed It
                </button>
                <button
                  onClick={() => {
                    setFlashResults((prev) => ({ ...prev, [currentCardKey]: "known" }));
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
