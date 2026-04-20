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
    term: "Project Management",
    definition:
      "The planning, coordination, execution, and monitoring of work so a project reaches its goals under real constraints like time, budget, and scope.",
  },
  {
    term: "Waterfall",
    definition:
      "A linear, sequential project approach where work moves through defined stages in order, with less flexibility once the process is underway.",
  },
  {
    term: "Agile",
    definition:
      "An iterative, flexible approach to project work that emphasizes adaptation, feedback, and learning during the process.",
  },
  {
    term: "Scrum",
    definition:
      "A specific Agile framework built around short cycles of work, defined roles, frequent review, and ongoing adjustment.",
  },
  {
    term: "Sprint",
    definition:
      "A short, fixed period of work in Scrum during which a team tries to complete a defined set of tasks or goals.",
  },
  {
    term: "Iteration",
    definition:
      "A repeated cycle of planning, doing, reviewing, and adjusting rather than completing the whole project in one rigid pass.",
  },
  {
    term: "Backlog",
    definition:
      "A prioritized list of tasks, features, or work items that remain to be completed.",
  },
  {
    term: "Product Owner",
    definition:
      "In Scrum, the role responsible for prioritizing work and representing what should be built or delivered.",
  },
  {
    term: "Scrum Master",
    definition:
      "In Scrum, the role that supports the process, clears obstacles, and helps the team follow Scrum practices effectively.",
  },
  {
    term: "Cross-Functional Team",
    definition:
      "A team made up of people with different skills who can handle multiple parts of the work together.",
  },
  {
    term: "Waterfall Tradeoff",
    definition:
      "Waterfall offers structure and predictability but can be slow to adapt once assumptions change.",
  },
  {
    term: "Agile Tradeoff",
    definition:
      "Agile improves flexibility and responsiveness but can create ambiguity or drift if priorities and roles are not managed well.",
  },
  {
    term: "RACI",
    definition:
      "A responsibility-clarity framework standing for Responsible, Accountable, Consulted, and Informed.",
  },
  {
    term: "Responsible",
    definition:
      "The person or people who actually do the work on a task.",
  },
  {
    term: "Accountable",
    definition:
      "The person who owns the outcome, answers for the result, and should usually be singular for a task.",
  },
  {
    term: "Consulted",
    definition:
      "People whose input is actively sought because their expertise or perspective is relevant.",
  },
  {
    term: "Informed",
    definition:
      "People who need to be kept updated on progress or decisions but are not doing the task or making the final call.",
  },
  {
    term: "Role Clarity",
    definition:
      "A clear understanding of who is doing the work, who owns the result, who gives input, and who just needs updates.",
  },
];

const mcqBank = [
  {
    question: "Waterfall is best described as:",
    options: [
      "A linear and sequential project method",
      "A fully decentralized network",
      "A personality model",
      "A bargaining framework",
    ],
    answer: 0,
    explanation:
      "Waterfall is the classic step-by-step, stage-based project approach.",
  },
  {
    question: "Agile is best described as:",
    options: [
      "A rigid one-pass process",
      "An iterative and flexible project approach",
      "A statistical model only",
      "A hierarchy chart",
    ],
    answer: 1,
    explanation:
      "Agile emphasizes feedback, adaptation, and repeated cycles of work.",
  },
  {
    question: "Scrum is:",
    options: [
      "A specific Agile framework",
      "Another word for Waterfall",
      "A forecasting theorem",
      "A matrix structure",
    ],
    answer: 0,
    explanation:
      "Scrum sits under the broader Agile umbrella as a specific way of organizing iterative work.",
  },
  {
    question: "A sprint is:",
    options: [
      "A short fixed period of work in Scrum",
      "The entire project lifecycle",
      "A budgeting tool",
      "A random brainstorming session",
    ],
    answer: 0,
    explanation:
      "Sprints are time-boxed work cycles used in Scrum.",
  },
  {
    question: "What is one advantage of Waterfall?",
    options: [
      "Structure and predictability",
      "Maximum flexibility after every step",
      "No need for role clarity",
      "Instant feedback from changing conditions",
    ],
    answer: 0,
    explanation:
      "Waterfall can be strong when work benefits from structure, order, and predictability.",
  },
  {
    question: "What is one weakness of Waterfall?",
    options: [
      "It adapts too easily to change",
      "It can be slow and rigid when assumptions change",
      "It has too much iteration",
      "It avoids planning entirely",
    ],
    answer: 1,
    explanation:
      "Waterfall can struggle when the environment or requirements change midstream.",
  },
  {
    question: "What is one advantage of Agile?",
    options: [
      "It improves responsiveness and adaptation",
      "It locks all requirements in advance",
      "It eliminates the need for prioritization",
      "It removes all ambiguity automatically",
    ],
    answer: 0,
    explanation:
      "Agile shines when frequent feedback and adjustment are valuable.",
  },
  {
    question: "What is one weakness of Agile if managed poorly?",
    options: [
      "Too much fixed sequence",
      "Ambiguity, drift, or weak prioritization",
      "No team interaction",
      "Excessive hierarchy only",
    ],
    answer: 1,
    explanation:
      "Agile without disciplined priorities and role clarity can get fuzzy fast.",
  },
  {
    question: "What is a backlog?",
    options: [
      "A prioritized list of remaining work",
      "A list of former employees",
      "A reward scheme",
      "A conflict style",
    ],
    answer: 0,
    explanation:
      "The backlog is the ordered list of work still to be done.",
  },
  {
    question: "What does the Product Owner do in Scrum?",
    options: [
      "Owns and prioritizes what should be built or done",
      "Writes every line of code personally",
      "Only informs outsiders",
      "Eliminates all team conflict",
    ],
    answer: 0,
    explanation:
      "The Product Owner helps determine and prioritize the work that matters most.",
  },
  {
    question: "What does the Scrum Master mainly do?",
    options: [
      "Acts as the team's formal boss in all matters",
      "Supports the process and helps remove obstacles",
      "Owns product priorities directly",
      "Only reports status upward",
    ],
    answer: 1,
    explanation:
      "The Scrum Master supports the Scrum process rather than simply bossing everyone around.",
  },
  {
    question: "Why are cross-functional teams valuable in Agile/Scrum settings?",
    options: [
      "They reduce the need for different skills",
      "They bring multiple needed skills into the same team",
      "They eliminate all disagreements",
      "They make accountability impossible",
    ],
    answer: 1,
    explanation:
      "Cross-functional teams can move work forward without waiting on as many handoffs.",
  },
  {
    question: "RACI stands for:",
    options: [
      "Responsible, Accountable, Consulted, Informed",
      "Review, Approve, Coordinate, Initiate",
      "Respond, Assess, Confirm, Implement",
      "Rank, Assign, Control, Inform",
    ],
    answer: 0,
    explanation:
      "RACI is the classic framework for clarifying who does what around a task.",
  },
  {
    question: "In RACI, Responsible means:",
    options: [
      "The person doing the work",
      "The person who merely gets updates",
      "The person giving optional advice only",
      "The final outside stakeholder",
    ],
    answer: 0,
    explanation:
      "Responsible refers to the actual doers of the work.",
  },
  {
    question: "In RACI, Accountable means:",
    options: [
      "The person who owns the outcome and answers for it",
      "Anyone vaguely involved",
      "The person who only receives information",
      "Every person on the team equally",
    ],
    answer: 0,
    explanation:
      "Accountable is the owner of the result, and this should usually be one person.",
  },
  {
    question: "Why should Accountable usually be singular for a task?",
    options: [
      "Because confusion grows when ownership is split everywhere",
      "Because consultation should be banned",
      "Because responsibility and accountability are identical",
      "Because only one person can ever work on a task",
    ],
    answer: 0,
    explanation:
      "If too many people are 'accountable,' often nobody truly owns the result.",
  },
  {
    question: "One central lesson of Module 20 is:",
    options: [
      "Every project should use the same method no matter what",
      "Different project systems fit different situations, and role clarity matters a lot",
      "Agile makes RACI unnecessary",
      "Waterfall always beats Scrum",
    ],
    answer: 1,
    explanation:
      "The big takeaway is fit and clarity: choose the method that fits the work and make roles explicit.",
  },
];

const matchingBank = [
  {
    term: "Waterfall",
    options: [
      "Linear and sequential project method",
      "Iterative adaptive method",
      "Responsibility framework",
      "A network bridge",
    ],
    answer: "Linear and sequential project method",
  },
  {
    term: "Agile",
    options: [
      "Iterative and flexible project method",
      "Rigid one-pass process",
      "Fixed hierarchy only",
      "A quality-defect measure",
    ],
    answer: "Iterative and flexible project method",
  },
  {
    term: "Scrum",
    options: [
      "Specific Agile framework",
      "Same thing as PCA",
      "A personality inventory",
      "A market institution",
    ],
    answer: "Specific Agile framework",
  },
  {
    term: "Sprint",
    options: [
      "Short fixed work cycle",
      "Complete project history",
      "A reward category",
      "A network metric",
    ],
    answer: "Short fixed work cycle",
  },
  {
    term: "Backlog",
    options: [
      "Prioritized list of remaining work",
      "A list of finished products only",
      "A type of incentive problem",
      "A culture dimension",
    ],
    answer: "Prioritized list of remaining work",
  },
  {
    term: "RACI",
    options: [
      "Responsible, Accountable, Consulted, Informed",
      "Review, Approve, Confirm, Implement",
      "Rank, Assign, Check, Inform",
      "Respond, Adapt, Change, Iterate",
    ],
    answer: "Responsible, Accountable, Consulted, Informed",
  },
  {
    term: "Accountable",
    options: [
      "Owns the outcome",
      "Does the task only",
      "Receives updates only",
      "Provides optional advice only",
    ],
    answer: "Owns the outcome",
  },
  {
    term: "Consulted",
    options: [
      "Provides input because their perspective matters",
      "Owns the entire task outcome",
      "Does the work directly every time",
      "Is ignored after kickoff",
    ],
    answer: "Provides input because their perspective matters",
  },
];

const fillBlankBank = [
  { prompt: "A linear, stage-by-stage project method is _____.", answer: "Waterfall" },
  { prompt: "An iterative, flexible project method is _____.", answer: "Agile" },
  { prompt: "A specific Agile framework built around short work cycles is _____.", answer: "Scrum" },
  { prompt: "A short fixed work cycle in Scrum is a _____.", answer: "sprint" },
  { prompt: "A prioritized list of remaining tasks is the _____.", answer: "backlog" },
  { prompt: "RACI stands for Responsible, Accountable, Consulted, and _____.", answer: "Informed" },
  { prompt: "The person who does the work is _____.", answer: "Responsible" },
  { prompt: "The person who owns the outcome is _____.", answer: "Accountable" },
  { prompt: "People whose input is actively sought are _____.", answer: "Consulted" },
  { prompt: "People who need updates but are not doing the work are _____.", answer: "Informed" },
  { prompt: "Agile relies more on repeated _____ than one rigid pass.", answer: "iteration" },
  { prompt: "A team with multiple needed skill types is cross-_____.", answer: "functional" },
];

export default function MO302Module20ProjectManagementReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 20 — Waterfall, Agile, Scrum, and RACI</h1>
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
          <MajorConceptsPanel moduleNumber={20} />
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
