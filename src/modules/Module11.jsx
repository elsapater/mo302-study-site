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
    term: "Team Effectiveness",
    definition:
      "How well a team performs, learns, coordinates, and sustains productive collaboration over time.",
  },
  {
    term: "Why Teams Don't Work",
    definition:
      "Teams often fail because of poor design, weak structure, unclear authority, low psychological safety, and unproductive discussion patterns.",
  },
  {
    term: "Psychological Safety",
    definition:
      "A shared belief that people can take interpersonal risks, speak up, ask questions, and admit mistakes without being punished or humiliated.",
  },
  {
    term: "Learning Behavior",
    definition:
      "Behaviors like asking for help, admitting error, seeking feedback, and sharing concerns that allow teams to improve.",
  },
  {
    term: "Authority Balance Beam",
    definition:
      "The idea that both too much authority and too little authority can hurt team performance.",
  },
  {
    term: "Too Much Authority",
    definition:
      "A situation where hierarchy is so strong that people hesitate to speak up, challenge ideas, or surface problems.",
  },
  {
    term: "Too Little Authority",
    definition:
      "A situation where lack of clarity or leadership creates confusion, drift, and weak accountability.",
  },
  {
    term: "Temporal Stability",
    definition:
      "The consistency of team membership over time, which helps people learn how to work together effectively.",
  },
  {
    term: "Structured Discussion",
    definition:
      "Discussion organized around logic, evidence, and reasons rather than vague agreement or random conversation.",
  },
  {
    term: "Unstructured Discussion",
    definition:
      "Loose, unfocused discussion that often increases the risk of groupthink, repetition, and weak reasoning.",
  },
  {
    term: "Groupthink",
    definition:
      "A flawed group decision process in which conformity and agreement pressures crowd out criticism and better reasoning.",
  },
  {
    term: "Real Team",
    definition:
      "A team with clear boundaries, stable enough membership, and a meaningful collective task.",
  },
  {
    term: "Team Design",
    definition:
      "The way a team is structured, including roles, authority, boundaries, and tasks.",
  },
  {
    term: "Enabling Conditions",
    definition:
      "The features that make team success more likely, such as clarity, support, structure, and safety.",
  },
  {
    term: "Calling a Group a Team",
    definition:
      "A warning that simply labeling a collection of people as a team does not automatically make it function like one.",
  },
  {
    term: "Interpersonal Risk",
    definition:
      "The social risk involved in speaking up, asking for help, disagreeing, or admitting uncertainty in front of others.",
  },
  {
    term: "Accountability",
    definition:
      "Clear responsibility for work and follow-through, which can weaken when authority is too vague.",
  },
  {
    term: "Silence Problem",
    definition:
      "The danger that people withhold concerns, mistakes, or ideas because they feel unsafe or constrained by hierarchy.",
  },
];

const mcqBank = [
  {
    question: "What is psychological safety?",
    options: [
      "A guarantee that no one will ever disagree",
      "A shared belief that interpersonal risk-taking will not be punished",
      "A way to avoid all accountability",
      "A form of emotional contagion",
    ],
    answer: 1,
    explanation:
      "Psychological safety is the belief that people can speak up, ask questions, and admit mistakes without being punished or humiliated.",
  },
  {
    question: "Why is psychological safety important for teams?",
    options: [
      "It makes teams silent and cautious",
      "It supports learning behaviors like asking for help and admitting error",
      "It removes the need for structure",
      "It guarantees zero conflict",
    ],
    answer: 1,
    explanation:
      "Teams learn better when people feel safe enough to surface problems, ask questions, and admit mistakes.",
  },
  {
    question: "The authority balance beam means that:",
    options: [
      "Only strong hierarchy works",
      "Only total equality works",
      "Both too much and too little authority can hurt teams",
      "Authority never matters",
    ],
    answer: 2,
    explanation:
      "The module stresses that too much authority can suppress voice, while too little can create chaos and weak accountability.",
  },
  {
    question: "What is a likely danger of too much authority?",
    options: [
      "People speak up too freely",
      "People hesitate to challenge ideas or surface problems",
      "Too much experimentation",
      "Too much role clarity",
    ],
    answer: 1,
    explanation:
      "Excessive hierarchy can make people reluctant to raise concerns or disagree.",
  },
  {
    question: "What is a likely danger of too little authority?",
    options: [
      "Too much fear",
      "Confusion, drift, and weak accountability",
      "Too much silence",
      "Excessive respect for hierarchy",
    ],
    answer: 1,
    explanation:
      "Without enough authority or role clarity, teams can lose direction and accountability.",
  },
  {
    question: "Temporal stability matters because:",
    options: [
      "Teams work best when membership changes constantly",
      "Stable membership helps people learn how to coordinate over time",
      "It eliminates all conflict",
      "It makes authority irrelevant",
    ],
    answer: 1,
    explanation:
      "Stable membership helps teams build working relationships and learn how to collaborate better.",
  },
  {
    question: "Why can unstructured discussion be harmful?",
    options: [
      "It is always too logical",
      "It can increase groupthink and weak reasoning",
      "It makes evidence too strong",
      "It always leads to dissent",
    ],
    answer: 1,
    explanation:
      "Unstructured discussion is more vulnerable to repetition, conformity, and weak reasoning patterns.",
  },
  {
    question: "Structured discussion is valuable because it focuses on:",
    options: ["Status and personality", "Logic, evidence, and reasons", "Only leader preferences", "Avoiding all conflict"],
    answer: 1,
    explanation:
      "The module emphasizes structured discussion centered on evidence and reasons rather than vague agreement.",
  },
  {
    question: "What is groupthink?",
    options: [
      "A process where groups reason better than individuals",
      "A conformity-driven decision process that crowds out criticism",
      "A personality trait",
      "A form of forecasting bias",
    ],
    answer: 1,
    explanation:
      "Groupthink occurs when conformity pressure suppresses critical evaluation and better reasoning.",
  },
  {
    question: "Why is simply calling a group a team not enough?",
    options: [
      "Because names do not create the structure and conditions real teams need",
      "Because teams are always bad",
      "Because groups never work",
      "Because labels eliminate accountability",
    ],
    answer: 0,
    explanation:
      "The notes stress that a team requires design, boundaries, tasks, and enabling conditions—not just a label.",
  },
  {
    question: "A real team is most closely associated with:",
    options: [
      "Clear boundaries and stable enough membership",
      "Random attendance",
      "No shared task",
      "Total absence of roles",
    ],
    answer: 0,
    explanation:
      "A real team has boundaries, a collective task, and enough stability to function as a team.",
  },
  {
    question: "Interpersonal risk refers to the risk of:",
    options: ["Losing money in a market", "Speaking up, asking questions, or admitting mistakes in front of others", "Using the wrong heuristic", "Missing a deadline only"],
    answer: 1,
    explanation:
      "Psychological safety matters because team members face interpersonal risk when they speak up or admit uncertainty.",
  },
  {
    question: "What is one sign that a team has poor psychological safety?",
    options: [
      "People ask lots of questions",
      "People hide concerns and mistakes",
      "People engage in evidence-based debate",
      "People challenge weak ideas constructively",
    ],
    answer: 1,
    explanation:
      "A low-safety team often has a silence problem, where people hold back concerns or mistakes.",
  },
  {
    question: "The silence problem refers to:",
    options: [
      "A team working quietly and efficiently",
      "People withholding concerns, ideas, or errors because speaking up feels risky",
      "A lack of meetings",
      "A form of emotional contagion",
    ],
    answer: 1,
    explanation:
      "The silence problem is when people do not speak up because the interpersonal risk feels too high.",
  },
  {
    question: "Why do enabling conditions matter?",
    options: [
      "They make effective teamwork more likely",
      "They eliminate all uncertainty",
      "They guarantee perfect outcomes",
      "They make authority unnecessary",
    ],
    answer: 0,
    explanation:
      "Teams are more likely to succeed when the design, support, clarity, and safety conditions are in place.",
  },
  {
    question: "What is one core tension in team design highlighted in this module?",
    options: [
      "No tradeoff exists",
      "Teams need enough authority for accountability but enough safety for voice and learning",
      "Teams should always maximize hierarchy",
      "Teams should always remove leadership entirely",
    ],
    answer: 1,
    explanation:
      "The challenge is balancing structure and authority with voice, learning, and psychological safety.",
  },
  {
    question: "A strong team discussion process should ideally:",
    options: [
      "Reward vague agreement only",
      "Encourage logic, evidence, and constructive challenge",
      "Avoid questions and criticism",
      "Depend entirely on the highest-status member",
    ],
    answer: 1,
    explanation:
      "The module argues for structured discussion built on evidence and reasons, not just harmony or rank.",
  },
];

const matchingBank = [
  {
    term: "Psychological Safety",
    options: [
      "Belief that interpersonal risk-taking will not be punished",
      "A reward system",
      "A market structure",
      "A personality score",
    ],
    answer: "Belief that interpersonal risk-taking will not be punished",
  },
  {
    term: "Authority Balance Beam",
    options: [
      "Both too much and too little authority can hurt teams",
      "Authority always improves teams",
      "Teams need no authority at all",
      "Only seniority matters",
    ],
    answer: "Both too much and too little authority can hurt teams",
  },
  {
    term: "Temporal Stability",
    options: [
      "Consistency of team membership over time",
      "A forecasting method",
      "A pricing strategy",
      "A culture dimension",
    ],
    answer: "Consistency of team membership over time",
  },
  {
    term: "Structured Discussion",
    options: [
      "Discussion organized around logic and evidence",
      "Random conversation with no focus",
      "A hierarchy chart",
      "A creativity test",
    ],
    answer: "Discussion organized around logic and evidence",
  },
  {
    term: "Groupthink",
    options: [
      "Conformity crowding out criticism and better reasoning",
      "A sign of perfect teamwork",
      "A personality trait",
      "A form of Bayesian updating",
    ],
    answer: "Conformity crowding out criticism and better reasoning",
  },
  {
    term: "Learning Behavior",
    options: [
      "Asking for help, admitting mistakes, and seeking feedback",
      "Avoiding all uncertainty",
      "Never speaking up",
      "Following only status cues",
    ],
    answer: "Asking for help, admitting mistakes, and seeking feedback",
  },
  {
    term: "Silence Problem",
    options: [
      "People withholding concerns or mistakes because speaking up feels risky",
      "A lack of scheduled meetings",
      "An absence of hierarchy",
      "A forecasting error",
    ],
    answer: "People withholding concerns or mistakes because speaking up feels risky",
  },
  {
    term: "Real Team",
    options: [
      "A group with boundaries, shared task, and enough stability",
      "Any random collection of people",
      "A team with no roles",
      "A group defined only by title",
    ],
    answer: "A group with boundaries, shared task, and enough stability",
  },
];

const fillBlankBank = [
  { prompt: "A shared belief that speaking up will not be punished is psychological _____.", answer: "safety" },
  { prompt: "The consistency of team membership over time is temporal _____.", answer: "stability" },
  { prompt: "Discussion organized around logic and evidence is _____ discussion.", answer: "structured" },
  { prompt: "Conformity crowding out criticism is group_____.", answer: "think" },
  { prompt: "Teams need enough authority for accountability but enough _____ for voice and learning.", answer: "safety" },
  { prompt: "A collection of people is not automatically a real _____.", answer: "team" },
  { prompt: "Admitting mistakes and asking for help are forms of learning _____.", answer: "behavior" },
  { prompt: "When people hold back concerns because speaking up feels risky, that is the _____ problem.", answer: "silence" },
  { prompt: "Too much or too little authority can both hurt teams; this is the authority balance _____.", answer: "beam" },
  { prompt: "A group with clear boundaries and a shared task is more likely to be a real _____.", answer: "team" },
  { prompt: "The social risk of speaking up in front of others is interpersonal _____.", answer: "risk" },
  { prompt: "Without enough authority, teams can drift and lose _____.", answer: "accountability" },
];

export default function MO302Module11TeamsReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 11 — Why Teams Don’t Work and Psychological Safety</h1>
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
          <MajorConceptsPanel moduleNumber={11} />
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
