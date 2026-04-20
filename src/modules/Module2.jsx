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
    term: "Dimensional Reduction",
    definition:
      "The process of reducing the number of variables under consideration by compressing them into a smaller set of principal dimensions.",
  },
  {
    term: "Principal Component (PC)",
    definition:
      "A linear combination of variables that captures variation in the data. The first component captures the most variance.",
  },
  {
    term: "First Principal Component",
    definition:
      "The direction in the data with the maximum variance.",
  },
  {
    term: "Higher-Dimensional Space",
    definition:
      "The original space containing many variables before PCA compresses them into fewer dimensions.",
  },
  {
    term: "Low-Dimensional Space",
    definition:
      "The simplified space PCA projects the data into while trying to preserve broad trends.",
  },
  {
    term: "Variance-Covariance Structure",
    definition:
      "The overall pattern of how variables vary and move together in a dataset.",
  },
  {
    term: "Scree Plot",
    definition:
      "A graph used to help determine how many components or factors should be retained.",
  },
  {
    term: "Biplot",
    definition:
      "A visualization showing both observations and variables on the same plot.",
  },
  {
    term: "Orthogonal",
    definition:
      "At right angles. Later principal components are orthogonal to earlier ones, meaning they capture different variance directions.",
  },
  {
    term: "Maximum Residual Variance",
    definition:
      "After the first component is found, each later component captures the greatest remaining variance left unexplained.",
  },
  {
    term: "Algebraic Interpretation of PCA",
    definition:
      "PCA can be understood as fitting a line that minimizes squared distances from the data points to that line while spreading the points out along it.",
  },
  {
    term: "PCA vs Regression",
    definition:
      "PCA is designed to summarize variance in many variables, while regression predicts a specific dependent variable.",
  },
  {
    term: "PCA vs Exploratory Factor Analysis",
    definition:
      "PCA is descriptive and summarizes observed data, while exploratory factor analysis assumes latent underlying traits generate the observed variables.",
  },
  {
    term: "Signal vs Noise",
    definition:
      "PCA does not explicitly separate common signal from unique error variance the way factor analysis attempts to.",
  },
  {
    term: "Data Projection",
    definition:
      "Projecting observations from a high-dimensional space into a lower-dimensional one while trying to preserve broad patterns.",
  },
  {
    term: "Dimensional Reduction in Personality Tests",
    definition:
      "The idea that many human behaviors or traits can be compressed into a smaller set of factors or types, as in Myers-Briggs or Big Five style thinking.",
  },
];

const mcqBank = [
  {
    question: "What is the main goal of PCA?",
    options: [
      "Predict a dependent variable",
      "Summarize variance in many variables using fewer components",
      "Measure fairness in organizations",
      "Set performance incentives",
    ],
    answer: 1,
    explanation:
      "PCA is mainly used to summarize a large variance-covariance structure with fewer dimensions.",
  },
  {
    question: "The first principal component captures:",
    options: ["Minimum variance", "Maximum variance", "Only noise", "Only error variance"],
    answer: 1,
    explanation:
      "The first principal component is the direction of maximum variance in the data.",
  },
  {
    question: "Why do later principal components matter?",
    options: [
      "They repeat the first component",
      "They capture the greatest remaining variance",
      "They directly predict y-values",
      "They eliminate all noise",
    ],
    answer: 1,
    explanation:
      "Later components capture the maximum residual variance left after earlier components are extracted.",
  },
  {
    question: "Why are principal components orthogonal to each other?",
    options: [
      "To make them identical",
      "To ensure each captures different variance",
      "To reduce sample size",
      "To remove all bias",
    ],
    answer: 1,
    explanation:
      "Orthogonality helps keep components distinct so they do not duplicate the same variance direction.",
  },
  {
    question: "Which graph helps decide how many components to keep?",
    options: ["Scree plot", "RACI chart", "Decision tree", "Payoff matrix"],
    answer: 0,
    explanation:
      "A scree plot is the standard graph used to help decide how many components to retain.",
  },
  {
    question: "A biplot is especially useful because it:",
    options: [
      "Shows only the variables",
      "Shows only the observations",
      "Shows both variables and observations together",
      "Replaces regression entirely",
    ],
    answer: 2,
    explanation:
      "A biplot combines both observations and variables in a single display.",
  },
  {
    question: "How does PCA differ from regression?",
    options: [
      "PCA predicts a dependent variable",
      "Regression summarizes variance without predicting",
      "PCA explains variance while regression predicts a dependent variable",
      "There is no difference",
    ],
    answer: 2,
    explanation:
      "PCA is for dimensional reduction and summarization, while regression is for prediction.",
  },
  {
    question: "How does PCA differ from exploratory factor analysis?",
    options: [
      "PCA assumes hidden factors cause the data",
      "Factor analysis is purely visual",
      "PCA is descriptive while factor analysis assumes latent causes",
      "They are always interchangeable",
    ],
    answer: 2,
    explanation:
      "PCA summarizes the observed data, while factor analysis assumes hidden factors produce the observed variables.",
  },
  {
    question: "What does the phrase 'data projection' mean in PCA?",
    options: [
      "Projecting data from high-dimensional space into lower-dimensional space",
      "Predicting future values",
      "Assigning observations to managers",
      "Changing the sample size",
    ],
    answer: 0,
    explanation:
      "PCA projects complex data into fewer dimensions while trying to preserve broad trends.",
  },
  {
    question: "What does the algebraic interpretation of PCA emphasize?",
    options: [
      "Maximizing salaries",
      "Minimizing squared distances to a line",
      "Counting social ties",
      "Choosing negotiation anchors",
    ],
    answer: 1,
    explanation:
      "One way to interpret PCA is as fitting a line that minimizes squared distances from the points to that line.",
  },
  {
    question: "Why is PCA useful for personality testing frameworks?",
    options: [
      "It compresses many traits into a smaller set of factors or dimensions",
      "It proves there are no personality differences",
      "It predicts exact life outcomes",
      "It eliminates cultural differences",
    ],
    answer: 0,
    explanation:
      "The module frames dimensional reduction as a way to compress many human traits into fewer core factors.",
  },
  {
    question: "Which statement best captures the signal-vs-noise issue?",
    options: [
      "PCA cleanly separates signal from noise",
      "Factor analysis tries to separate common variance from unique error more directly than PCA",
      "PCA only works with noise",
      "Noise is irrelevant in all methods",
    ],
    answer: 1,
    explanation:
      "PCA summarizes total variance, whereas factor analysis is more focused on distinguishing common variance from error.",
  },
  {
    question: "What is the variance-covariance structure of a dataset?",
    options: [
      "The pattern of how variables vary and move together",
      "The exact ranking of cases",
      "A list of job roles",
      "A social network diagram",
    ],
    answer: 0,
    explanation:
      "Variance-covariance structure refers to how variables spread out and co-move in relation to one another.",
  },
  {
    question: "Which of the following best describes dimensional reduction?",
    options: [
      "Adding more variables to improve precision",
      "Reducing many variables into fewer principal dimensions",
      "Predicting a dependent variable from one independent variable",
      "Grouping people into departments",
    ],
    answer: 1,
    explanation:
      "Dimensional reduction means compressing many variables into a smaller number of dimensions or components.",
  },
  {
    question: "If later principal components are orthogonal to earlier ones, that means they:",
    options: [
      "Capture the exact same direction",
      "Capture different directions of remaining variance",
      "Ignore variance completely",
      "Must always be fewer than two",
    ],
    answer: 1,
    explanation:
      "Orthogonality means the components point in distinct directions and do not duplicate the same variance direction.",
  },
];

const matchingBank = [
  {
    term: "Dimensional Reduction",
    options: [
      "Reducing many variables into fewer dimensions",
      "Predicting a dependent variable",
      "Assigning job titles",
      "Setting a reservation price",
    ],
    answer: "Reducing many variables into fewer dimensions",
  },
  {
    term: "Principal Component",
    options: [
      "A linear combination that captures variance",
      "A team leader",
      "A latent factor by definition",
      "A regression coefficient only",
    ],
    answer: "A linear combination that captures variance",
  },
  {
    term: "Scree Plot",
    options: [
      "Graph for deciding how many components to keep",
      "A hierarchy chart",
      "A negotiation tool",
      "A culture scale",
    ],
    answer: "Graph for deciding how many components to keep",
  },
  {
    term: "Biplot",
    options: [
      "Shows variables and observations together",
      "Shows only the dependent variable",
      "Measures fairness in rewards",
      "Maps social ties only",
    ],
    answer: "Shows variables and observations together",
  },
  {
    term: "Orthogonal",
    options: [
      "At right angles; captures different directions of variance",
      "Emotionally intelligent",
      "A random estimate",
      "A formal hierarchy",
    ],
    answer: "At right angles; captures different directions of variance",
  },
  {
    term: "PCA vs Regression",
    options: [
      "PCA summarizes variance while regression predicts outcomes",
      "PCA predicts one y and regression visualizes variables",
      "They are identical",
      "Regression is only descriptive",
    ],
    answer: "PCA summarizes variance while regression predicts outcomes",
  },
  {
    term: "PCA vs Factor Analysis",
    options: [
      "PCA is descriptive while factor analysis assumes latent causes",
      "Both methods always do the exact same thing",
      "Factor analysis never uses hidden factors",
      "PCA always predicts a dependent variable",
    ],
    answer: "PCA is descriptive while factor analysis assumes latent causes",
  },
  {
    term: "Maximum Residual Variance",
    options: [
      "The largest remaining variance captured by later components",
      "A reduction in sample size",
      "The smallest amount of noise possible",
      "A fixed team reward",
    ],
    answer: "The largest remaining variance captured by later components",
  },
];

const fillBlankBank = [
  { prompt: "PCA is a _____ reduction tool.", answer: "dimensional" },
  { prompt: "The first principal component captures maximum _____.", answer: "variance" },
  { prompt: "A _____ plot helps decide how many components to keep.", answer: "scree" },
  { prompt: "A _____ shows both variables and observations together.", answer: "biplot" },
  { prompt: "Later principal components are _____ to the earlier ones.", answer: "orthogonal" },
  { prompt: "Regression predicts a dependent variable, while PCA summarizes _____.", answer: "variance" },
  { prompt: "Projecting data into fewer dimensions is called data _____.", answer: "projection" },
  { prompt: "The process of reducing many variables into fewer dimensions is dimensional _____.", answer: "reduction" },
  { prompt: "Factor analysis assumes hidden or latent _____ behind the observed data.", answer: "factors" },
  { prompt: "Later principal components capture maximum residual _____.", answer: "variance" },
];

export default function MO302Module2PCAReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 2 — Dimensional Reduction and PCA</h1>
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
          <MajorConceptsPanel moduleNumber={2} />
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
