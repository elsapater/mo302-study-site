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
    term: "Forecasting",
    definition:
      "Estimating what is likely to happen in the future, ideally using evidence, probabilities, and updates rather than pure intuition.",
  },
  {
    term: "Superforecasting",
    definition:
      "A style of forecasting associated with accuracy, updating, probabilistic thinking, and careful decomposition of problems.",
  },
  {
    term: "Fermi-izing",
    definition:
      "Breaking a large, difficult estimation problem into smaller, more manageable pieces that can be estimated separately.",
  },
  {
    term: "Bayesian Updating",
    definition:
      "Revising beliefs gradually as new evidence arrives rather than treating your first guess as fixed.",
  },
  {
    term: "Calibration",
    definition:
      "How well your probability judgments match actual outcomes. Good calibration means your confidence fits reality.",
  },
  {
    term: "Resolution / Discrimination",
    definition:
      "The ability to distinguish more likely outcomes from less likely ones rather than giving everyone the same bland probability.",
  },
  {
    term: "Base Rate",
    definition:
      "The background frequency of an event in similar past cases, used to ground predictions in reality.",
  },
  {
    term: "Inside View",
    definition:
      "Focusing mainly on the details of the current case instead of comparable cases and historical frequencies.",
  },
  {
    term: "Outside View",
    definition:
      "Using similar historical cases and base rates to make more realistic predictions.",
  },
  {
    term: "Wisdom of Crowds",
    definition:
      "The idea that groups can outperform individuals when member judgments are diverse and sufficiently independent.",
  },
  {
    term: "Independence",
    definition:
      "A crucial condition for crowd wisdom: people's judgments should not merely copy one another.",
  },
  {
    term: "Diversity Prediction Theorem",
    definition:
      "The idea that collective error can be reduced when diverse judgments offset one another's mistakes.",
  },
  {
    term: "Aggregation",
    definition:
      "Combining separate judgments into one collective estimate, often producing a better forecast than many individuals alone.",
  },
  {
    term: "Probabilistic Thinking",
    definition:
      "Thinking in percentages and likelihoods rather than in absolute yes/no certainty.",
  },
  {
    term: "Overprecision",
    definition:
      "A form of overconfidence where people are too certain that their estimate is exact or narrowly correct.",
  },
  {
    term: "Fox and Hedgehog",
    definition:
      "Tetlock's contrast between flexible thinkers who use many small ideas (foxes) and rigid thinkers who rely on one big idea (hedgehogs).",
  },
  {
    term: "Reference Class Forecasting",
    definition:
      "Forecasting by looking at a class of similar past cases rather than only at the details of the present project.",
  },
  {
    term: "Forecast Decomposition",
    definition:
      "Breaking a major prediction into sub-questions so each part can be reasoned through more clearly.",
  },
];

const mcqBank = [
  {
    question: "Why is Fermi-izing useful?",
    options: [
      "It avoids numbers entirely",
      "It breaks a huge estimate into smaller, answerable parts",
      "It makes forecasting purely intuitive",
      "It replaces calibration",
    ],
    answer: 1,
    explanation:
      "Fermi-style reasoning helps by decomposing a big problem into smaller estimates.",
  },
  {
    question: "Bayesian updating means:",
    options: [
      "Never changing your first guess",
      "Revising beliefs as new evidence arrives",
      "Only trusting experts",
      "Eliminating all uncertainty",
    ],
    answer: 1,
    explanation:
      "Bayesian updating is gradual revision of belief as the evidence changes.",
  },
  {
    question: "Calibration measures whether:",
    options: [
      "Your probabilities match actual outcomes",
      "You use enough equations",
      "You have high confidence",
      "You give one exact answer only",
    ],
    answer: 0,
    explanation:
      "Calibration is about matching stated confidence to real-world outcomes.",
  },
  {
    question: "A forecaster with good resolution/discrimination:",
    options: [
      "Gives the same probability to everything",
      "Can meaningfully distinguish more likely outcomes from less likely ones",
      "Avoids numerical estimates",
      "Only uses intuition",
    ],
    answer: 1,
    explanation:
      "Good resolution means a forecaster can separate stronger from weaker possibilities.",
  },
  {
    question: "Why do base rates matter?",
    options: [
      "They ground predictions in how similar cases usually go",
      "They replace all new evidence",
      "They are only useful in sports",
      "They make probabilities unnecessary",
    ],
    answer: 0,
    explanation:
      "Base rates keep forecasts tied to real background frequencies.",
  },
  {
    question: "The outside view helps because it:",
    options: [
      "Uses comparable cases and historical frequencies",
      "Ignores all prior evidence",
      "Only studies the current situation",
      "Makes forecasts more emotional",
    ],
    answer: 0,
    explanation:
      "The outside view corrects the inside view by using similar past cases and base rates.",
  },
  {
    question: "Wisdom of crowds works best when judgments are:",
    options: ["Highly conformist", "Independent and diverse", "Made by one expert", "Emotionally identical"],
    answer: 1,
    explanation:
      "Crowd wisdom requires diversity and enough independence so errors are not fully shared.",
  },
  {
    question: "Why is independence so important in crowd wisdom?",
    options: [
      "It prevents people from simply copying the same mistake",
      "It removes all disagreement",
      "It guarantees every person is correct",
      "It replaces expertise",
    ],
    answer: 0,
    explanation:
      "If people copy each other, the crowd loses the benefit of error-canceling diversity.",
  },
  {
    question: "The Diversity Prediction Theorem suggests that:",
    options: [
      "Diverse judgments can reduce collective error",
      "Similarity is always better than diversity",
      "Groups are always worse than individuals",
      "Only experts should forecast",
    ],
    answer: 0,
    explanation:
      "Different judgments can offset one another's errors and improve the group's performance.",
  },
  {
    question: "Aggregation in forecasting means:",
    options: [
      "Combining separate judgments into one estimate",
      "Throwing out all probabilities",
      "Letting one loud person decide",
      "Using only averages with no thinking",
    ],
    answer: 0,
    explanation:
      "Aggregation combines judgments into a collective forecast, often improving accuracy.",
  },
  {
    question: "Probabilistic thinking means:",
    options: [
      "Thinking only in absolutes",
      "Thinking in percentages and likelihoods",
      "Avoiding numbers",
      "Always using 50%",
    ],
    answer: 1,
    explanation:
      "Good forecasters express uncertainty in probabilities, not just yes/no claims.",
  },
  {
    question: "Overprecision is a form of:",
    options: ["Humility", "Overconfidence", "Calibration", "Aggregation"],
    answer: 1,
    explanation:
      "Overprecision means being too certain that your estimate is exactly right.",
  },
  {
    question: "In Tetlock's contrast, foxes tend to be better forecasters because they:",
    options: [
      "Rely on one big idea",
      "Use multiple small ideas and stay flexible",
      "Never update beliefs",
      "Avoid evidence",
    ],
    answer: 1,
    explanation:
      "Foxes use multiple perspectives and update more flexibly than hedgehogs.",
  },
  {
    question: "Reference class forecasting is best described as:",
    options: [
      "Forecasting based on a class of similar past cases",
      "Forecasting only from gut feeling",
      "Using only the current project's internal story",
      "Ignoring historical evidence",
    ],
    answer: 0,
    explanation:
      "Reference class forecasting looks outward to similar cases rather than relying only on the inside view.",
  },
  {
    question: "Why does decomposition improve forecasting?",
    options: [
      "It turns a giant question into smaller pieces that can be reasoned through",
      "It removes uncertainty completely",
      "It makes evidence unnecessary",
      "It guarantees precision",
    ],
    answer: 0,
    explanation:
      "Breaking a prediction into parts makes each part more manageable and often more accurate.",
  },
  {
    question: "What is a common danger in forecasting?",
    options: [
      "Being too willing to revise beliefs",
      "Clinging too hard to initial views and becoming overconfident",
      "Using base rates",
      "Using percentages",
    ],
    answer: 1,
    explanation:
      "Overconfidence and under-updating are recurring forecasting failures.",
  },
  {
    question: "Why are superforecasters notable?",
    options: [
      "They make perfect predictions",
      "They update, decompose, use probabilities, and outperform many others",
      "They never miss deadlines",
      "They avoid all group input",
    ],
    answer: 1,
    explanation:
      "Superforecasting is about disciplined thinking habits, not magical certainty.",
  },
];

const matchingBank = [
  {
    term: "Fermi-izing",
    options: [
      "Breaking a large estimate into smaller parts",
      "Combining social judgments into one answer",
      "A personality trait framework",
      "A pricing tactic",
    ],
    answer: "Breaking a large estimate into smaller parts",
  },
  {
    term: "Bayesian Updating",
    options: [
      "Revising beliefs as evidence changes",
      "Using only first impressions",
      "Judging by ease of recall",
      "Avoiding historical data",
    ],
    answer: "Revising beliefs as evidence changes",
  },
  {
    term: "Calibration",
    options: [
      "Matching confidence to actual outcomes",
      "Ranking people by confidence",
      "Always predicting 50%",
      "Making one perfect estimate",
    ],
    answer: "Matching confidence to actual outcomes",
  },
  {
    term: "Outside View",
    options: [
      "Using similar cases and base rates",
      "Focusing only on the current case",
      "Avoiding probabilities",
      "Ignoring evidence",
    ],
    answer: "Using similar cases and base rates",
  },
  {
    term: "Wisdom of Crowds",
    options: [
      "Group judgments can outperform individuals under the right conditions",
      "Groups are always wrong",
      "One expert always beats a crowd",
      "All crowd members must agree",
    ],
    answer: "Group judgments can outperform individuals under the right conditions",
  },
  {
    term: "Independence",
    options: [
      "Judgments are not just copies of each other",
      "Everyone must forecast alone forever",
      "No evidence should be shared",
      "Crowds need no diversity",
    ],
    answer: "Judgments are not just copies of each other",
  },
  {
    term: "Diversity Prediction Theorem",
    options: [
      "Diverse judgments can lower collective error",
      "Similarity always beats diversity",
      "Only experts matter",
      "Prediction is purely random",
    ],
    answer: "Diverse judgments can lower collective error",
  },
  {
    term: "Fox and Hedgehog",
    options: [
      "Flexible many-ideas thinker versus one-big-idea thinker",
      "Inside view versus outside view",
      "Emotion versus reason",
      "Tight versus loose culture",
    ],
    answer: "Flexible many-ideas thinker versus one-big-idea thinker",
  },
];

const fillBlankBank = [
  { prompt: "Breaking a huge estimate into smaller parts is called _____-izing.", answer: "Fermi" },
  { prompt: "Revising beliefs with new evidence is _____ updating.", answer: "Bayesian" },
  { prompt: "When your confidence matches reality well, you are well _____.", answer: "calibrated" },
  { prompt: "Using similar historical cases is the _____ view.", answer: "outside" },
  { prompt: "Background frequency in comparable cases is a base _____.", answer: "rate" },
  { prompt: "The idea that groups can outperform individuals is the wisdom of _____.", answer: "crowds" },
  { prompt: "A key condition for crowd wisdom is member _____.", answer: "independence" },
  { prompt: "The theorem saying diversity can reduce group error is the Diversity Prediction _____.", answer: "Theorem" },
  { prompt: "Thinking in percentages instead of certainty is _____ thinking.", answer: "probabilistic" },
  { prompt: "Being too certain that your estimate is exactly right is over_____.", answer: "precision" },
  { prompt: "Tetlock contrasts flexible foxes with rigid _____.", answer: "hedgehogs" },
  { prompt: "Forecasting from a class of similar past cases is reference class _____.", answer: "forecasting" },
];

export default function MO302Module6ForecastingReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 6 — Forecasting and Wisdom of Crowds</h1>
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
          <MajorConceptsPanel moduleNumber={6} />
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
