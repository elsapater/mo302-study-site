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
    term: "Six Sigma",
    definition:
      "A quality-improvement approach focused on reducing defects, lowering variation, and improving process performance in a disciplined way.",
  },
  {
    term: "3.4 Defects Per Million Opportunities",
    definition:
      "The iconic Six Sigma benchmark, meaning an extremely low defect rate in a process.",
  },
  {
    term: "Defect",
    definition:
      "A failure to meet a required standard, customer expectation, or process specification.",
  },
  {
    term: "Variation",
    definition:
      "Differences or inconsistency in process performance that can create defects and lower quality.",
  },
  {
    term: "Process Improvement",
    definition:
      "Systematically changing the way work is done in order to improve quality, consistency, speed, or cost.",
  },
  {
    term: "DMAIC",
    definition:
      "Define, Measure, Analyze, Improve, Control: the Six Sigma method used to improve an existing process.",
  },
  {
    term: "Define",
    definition:
      "Clarify the problem, goals, customer requirements, and project scope.",
  },
  {
    term: "Measure",
    definition:
      "Collect data on the current process so performance and defects can be understood accurately.",
  },
  {
    term: "Analyze",
    definition:
      "Study the data to identify the root causes of problems, defects, or variation.",
  },
  {
    term: "Improve",
    definition:
      "Develop and implement solutions that address the root causes and improve process performance.",
  },
  {
    term: "Control",
    definition:
      "Put monitoring and safeguards in place so improvements last instead of fading away.",
  },
  {
    term: "DMADV",
    definition:
      "Define, Measure, Analyze, Design, Verify: the Six Sigma approach used when designing a new process or product.",
  },
  {
    term: "Design",
    definition:
      "Create the new process or system structure so it can meet desired performance requirements.",
  },
  {
    term: "Verify",
    definition:
      "Test and confirm that the new design performs as intended before broader rollout.",
  },
  {
    term: "Existing Process vs New Process",
    definition:
      "DMAIC is generally for fixing an existing process, while DMADV is generally for designing a new one.",
  },
  {
    term: "Root Cause",
    definition:
      "The underlying source of a problem rather than just the visible symptom.",
  },
  {
    term: "Netflix Risk-Taking Culture",
    definition:
      "A culture that tolerates thoughtful risk-taking and honest mistakes when the organization actually learns from them.",
  },
  {
    term: "Learning from Failure",
    definition:
      "Treating mistakes as useful only when people openly analyze them, share lessons, and improve future action.",
  },
];

const mcqBank = [
  {
    question: "What is Six Sigma mainly trying to do?",
    options: [
      "Increase variation in a process",
      "Reduce defects and improve consistency",
      "Eliminate all human judgment",
      "Encourage random experimentation only",
    ],
    answer: 1,
    explanation:
      "Six Sigma is fundamentally about reducing defects, improving quality, and controlling variation.",
  },
  {
    question: "The famous Six Sigma benchmark is:",
    options: [
      "34 defects per thousand",
      "3.4 defects per million opportunities",
      "0.34 defects per hundred",
      "34 defects per million hours",
    ],
    answer: 1,
    explanation:
      "The standard benchmark people associate with Six Sigma is 3.4 defects per million opportunities.",
  },
  {
    question: "DMAIC is most appropriate when you are:",
    options: [
      "Designing a brand-new process from scratch",
      "Improving an existing process",
      "Building a social network",
      "Choosing a negotiation anchor",
    ],
    answer: 1,
    explanation:
      "DMAIC is the improvement framework used for existing processes that are underperforming.",
  },
  {
    question: "DMADV is most appropriate when you are:",
    options: [
      "Fixing a known existing process",
      "Designing a new process or product",
      "Running a premortem",
      "Making a first offer",
    ],
    answer: 1,
    explanation:
      "DMADV is used when the goal is to create a new process or design rather than repair an old one.",
  },
  {
    question: "What does the D in DMAIC stand for?",
    options: ["Design", "Define", "Defect", "Develop"],
    answer: 1,
    explanation:
      "DMAIC begins with Define: clarifying the problem, goals, and scope.",
  },
  {
    question: "What happens in the Measure phase?",
    options: [
      "The team guesses the root cause",
      "The team collects data about current performance",
      "The team launches the final design",
      "The team stops using metrics",
    ],
    answer: 1,
    explanation:
      "Measure is about understanding the current state through actual process data.",
  },
  {
    question: "What is the main goal of the Analyze phase?",
    options: [
      "To identify root causes of defects or poor performance",
      "To celebrate success early",
      "To ignore the data and trust instinct",
      "To assign formal titles",
    ],
    answer: 0,
    explanation:
      "Analyze asks why the problem is happening rather than just reacting to symptoms.",
  },
  {
    question: "Why is the Control phase important?",
    options: [
      "Because otherwise improvements may fade or the process may drift back",
      "Because it eliminates the need for learning",
      "Because it replaces measurement",
      "Because it is only symbolic",
    ],
    answer: 0,
    explanation:
      "Control helps make sure the gains stick instead of disappearing after the project ends.",
  },
  {
    question: "In DMADV, what does the final V stand for?",
    options: ["Variation", "Verify", "Value", "Vision"],
    answer: 1,
    explanation:
      "DMADV ends with Verify, where the new design is tested and confirmed.",
  },
  {
    question: "Variation matters in quality management because:",
    options: [
      "Inconsistent performance often creates defects",
      "Variation always improves customer satisfaction",
      "Variation makes measurement unnecessary",
      "Only averages matter, not spread",
    ],
    answer: 0,
    explanation:
      "Six Sigma cares deeply about reducing unwanted variation because variation produces defects and inconsistency.",
  },
  {
    question: "A root cause is:",
    options: [
      "The underlying source of the problem",
      "The loudest complaint in the room",
      "The final metric only",
      "A temporary symptom",
    ],
    answer: 0,
    explanation:
      "Root-cause thinking tries to fix the real cause, not just patch the visible symptom.",
  },
  {
    question: "What is the main difference between DMAIC and DMADV?",
    options: [
      "DMAIC is for existing processes; DMADV is for new design",
      "DMAIC is for marketing only; DMADV is for engineering only",
      "They are exactly the same thing",
      "DMADV avoids measurement entirely",
    ],
    answer: 0,
    explanation:
      "That existing-process versus new-design distinction is the big one.",
  },
  {
    question: "What makes a risk-taking culture healthy rather than reckless?",
    options: [
      "People hide mistakes so they can move on quickly",
      "The organization actually learns from informed mistakes",
      "Every failure is automatically celebrated",
      "No one is ever evaluated again",
    ],
    answer: 1,
    explanation:
      "The point is not glorifying failure; the point is learning from thoughtful bets and sharing the lesson.",
  },
  {
    question: "In the Netflix-style culture idea, failure is acceptable when:",
    options: [
      "It comes from laziness and no preparation",
      "It comes from informed risk-taking and generates real learning",
      "It is hidden from everyone else",
      "It is repeated over and over without adjustment",
    ],
    answer: 1,
    explanation:
      "Failure is treated as acceptable only when it reflects a real attempt, transparency, and learning—not sloppiness.",
  },
  {
    question: "One central lesson of Module 22 is:",
    options: [
      "Quality systems and bold culture are unrelated",
      "Strong organizations improve processes carefully and also learn from informed risk-taking",
      "Variation never matters",
      "Every mistake should be punished equally",
    ],
    answer: 1,
    explanation:
      "The module pairs disciplined quality improvement with a smarter view of failure and learning.",
  },
];

const matchingBank = [
  {
    term: "Six Sigma",
    options: [
      "Quality method focused on defect reduction",
      "A negotiation framework",
      "A personality trait model",
      "A network theorem",
    ],
    answer: "Quality method focused on defect reduction",
  },
  {
    term: "DMAIC",
    options: [
      "Framework for improving an existing process",
      "Framework for designing a new process",
      "A crowd forecasting rule",
      "A team psychological safety model",
    ],
    answer: "Framework for improving an existing process",
  },
  {
    term: "DMADV",
    options: [
      "Framework for designing a new process",
      "Framework for fixing an existing process",
      "A creativity test",
      "A leadership principle",
    ],
    answer: "Framework for designing a new process",
  },
  {
    term: "Analyze",
    options: [
      "Identify root causes of problems",
      "Launch the final product immediately",
      "Ignore process data",
      "Choose the first available solution",
    ],
    answer: "Identify root causes of problems",
  },
  {
    term: "Control",
    options: [
      "Keep improvements from fading away",
      "Create more variation",
      "Replace measurement with intuition",
      "Hide mistakes from leadership",
    ],
    answer: "Keep improvements from fading away",
  },
  {
    term: "Variation",
    options: [
      "Inconsistency in process performance",
      "A perfectly stable output",
      "A moral principle only",
      "A kind of network bridge",
    ],
    answer: "Inconsistency in process performance",
  },
  {
    term: "Root Cause",
    options: [
      "Underlying source of the problem",
      "Most visible symptom only",
      "A vague complaint",
      "A post-hoc excuse",
    ],
    answer: "Underlying source of the problem",
  },
  {
    term: "Netflix Risk-Taking Culture",
    options: [
      "Thoughtful risk-taking plus learning from failure",
      "Punishing every mistake equally",
      "Avoiding all bold decisions",
      "Celebrating sloppiness",
    ],
    answer: "Thoughtful risk-taking plus learning from failure",
  },
];

const fillBlankBank = [
  { prompt: "Six Sigma famously targets about _____ defects per million opportunities.", answer: "3.4" },
  { prompt: "DMAIC is used to improve an _____ process.", answer: "existing" },
  { prompt: "DMADV is used when designing a _____ process.", answer: "new" },
  { prompt: "In DMAIC, the A stands for _____.", answer: "Analyze" },
  { prompt: "In DMAIC, the C stands for _____.", answer: "Control" },
  { prompt: "The D in DMADV that differs from DMAIC is _____.", answer: "Design" },
  { prompt: "The final step in DMADV is _____.", answer: "Verify" },
  { prompt: "An inconsistency in process performance is called _____.", answer: "variation" },
  { prompt: "The underlying source of a problem is the root _____.", answer: "cause" },
  { prompt: "A Netflix-style culture values learning from informed _____-taking.", answer: "risk" },
  { prompt: "A failure matters productively only when the organization actually _____.", answer: "learns" },
  { prompt: "Six Sigma focuses on reducing _____ in processes.", answer: "defects" },
];

export default function MO302Module22SixSigmaRiskCultureReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 22 — Six Sigma, DMAIC, DMADV, and Risk-Taking Culture</h1>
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
          <MajorConceptsPanel moduleNumber={22} />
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
