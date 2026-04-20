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
    term: "Feedback",
    definition:
      "Information provided about performance or behavior that can help someone improve, maintain, or redirect what they are doing.",
  },
  {
    term: "Feedback Intervention Theory",
    definition:
      "The idea that feedback works best when it directs attention toward the task, and often works worst when it redirects attention toward the self or ego.",
  },
  {
    term: "Task-Focused Feedback",
    definition:
      "Feedback that keeps attention on the work itself, the process, or the strategy being used.",
  },
  {
    term: "Self-Focused Feedback",
    definition:
      "Feedback that pulls attention toward identity, ego, embarrassment, or self-image rather than the task.",
  },
  {
    term: "Task Learning",
    definition:
      "One level of attention in feedback theory in which the person focuses on understanding the task better and improving how the work is done.",
  },
  {
    term: "Task Motivation",
    definition:
      "One level of attention in feedback theory in which the person focuses on effort, persistence, and pushing harder on the task.",
  },
  {
    term: "Self",
    definition:
      "One level of attention in feedback theory in which attention shifts to ego, identity, embarrassment, or self-worth instead of the work.",
  },
  {
    term: "Feedback Sandwich",
    definition:
      "A feedback style that places criticism between two compliments, often criticized for blurring the actual message.",
  },
  {
    term: "Increase Effort",
    definition:
      "A possible response to feedback in which a person works harder in response to the information received.",
  },
  {
    term: "Lower the Goal",
    definition:
      "A possible response to feedback in which a person reduces the target or standard they are aiming for.",
  },
  {
    term: "Reject Feedback",
    definition:
      "A possible response to feedback in which a person dismisses the message as invalid, unfair, or unhelpful.",
  },
  {
    term: "Quit",
    definition:
      "A possible response to feedback in which a person disengages, gives up, or exits the task altogether.",
  },
  {
    term: "Diversity Bonus",
    definition:
      "The performance gain that can come from combining diverse perspectives and heuristics on hard problems.",
  },
  {
    term: "Perspective Diversity",
    definition:
      "Differences in how people represent, frame, or see a problem.",
  },
  {
    term: "Heuristic Diversity",
    definition:
      "Differences in the rules, shortcuts, or search strategies people use to solve problems.",
  },
  {
    term: "AUT",
    definition:
      "Alternative Uses Test, a creativity task in which people list unusual uses for familiar objects.",
  },
  {
    term: "Divergent Thinking",
    definition:
      "The ability to generate multiple possible ideas, uses, or directions rather than converging immediately on one answer.",
  },
  {
    term: "Originality",
    definition:
      "A creativity dimension describing how novel or unusual a response is.",
  },
  {
    term: "Fluency",
    definition:
      "A creativity dimension describing how many ideas or responses a person can generate.",
  },
  {
    term: "Flexibility",
    definition:
      "A creativity dimension describing how many different categories or kinds of ideas a person can generate.",
  },
  {
    term: "Elaboration",
    definition:
      "A creativity dimension describing how much detail or development is added to an idea.",
  },
  {
    term: "Shapley Value",
    definition:
      "A method for distributing credit or value by averaging each person's marginal contribution across all possible joining orders.",
  },
  {
    term: "Marginal Contribution",
    definition:
      "The extra value a person adds when joining a team, coalition, or project.",
  },
  {
    term: "Last On The Bus Value",
    definition:
      "The value of a person if they were added last to the coalition.",
  },
  {
    term: "Coalition",
    definition:
      "A group of individuals or units working together, often used in discussions of credit allocation and game theory.",
  },
  {
    term: "Collective Intelligence",
    definition:
      "The capacity of a group to solve problems effectively by combining contributions from multiple people.",
  },
  {
    term: "Why Feedback Backfires",
    definition:
      "Feedback can backfire when it threatens ego, shifts attention to the self, becomes vague, or is delivered in a way that muddies the main point.",
  },
];
const mcqBank = [
  {
    question: "According to Feedback Intervention Theory, feedback tends to work best when attention is directed toward:",
    options: ["The self", "The task", "Status competition", "Embarrassment"],
    answer: 1,
    explanation:
      "Task-focused feedback tends to help performance more than self-focused feedback.",
  },
  {
    question: "Why can feedback sometimes backfire?",
    options: [
      "Because all feedback is bad",
      "Because it can shift attention from the task to the self or ego",
      "Because people always like criticism",
      "Because performance never changes",
    ],
    answer: 1,
    explanation:
      "Feedback often backfires when it makes people defensive or self-conscious instead of helping them focus on the work.",
  },
  {
    question: "What are the three levels of attention highlighted in the notes?",
    options: [
      "Task learning, task motivation, and self",
      "Task, hierarchy, and market",
      "Skill, talent, and luck",
      "Input, output, and outcome",
    ],
    answer: 0,
    explanation:
      "The module distinguishes among task learning, task motivation, and self-focused attention.",
  },
  {
    question: "Which level of attention is most associated with ego threat and defensiveness?",
    options: ["Task learning", "Task motivation", "Self", "Coalition"],
    answer: 2,
    explanation:
      "Self-focused attention is where feedback becomes about identity or ego instead of the work.",
  },
  {
    question: "What is a common criticism of the feedback sandwich?",
    options: [
      "It is too mathematically complex",
      "It can dilute or blur the real message",
      "It has no praise in it",
      "It only works in engineering",
    ],
    answer: 1,
    explanation:
      "The feedback sandwich is often criticized because the criticism gets softened so much that the point becomes muddy.",
  },
  {
    question: "Which of the following is one of the four responses to feedback mentioned in the notes?",
    options: ["Increase effort", "Redesign the firm", "Use Bayesian updating", "Change the coalition order"],
    answer: 0,
    explanation:
      "The notes list increase effort, lower the goal, reject feedback, and quit as possible responses.",
  },
  {
    question: "What does it mean to lower the goal after feedback?",
    options: [
      "Increase ambition dramatically",
      "Reduce the target or standard being aimed at",
      "Ignore the task completely",
      "Join a different coalition",
    ],
    answer: 1,
    explanation:
      "Lowering the goal means shrinking the standard instead of rising to it.",
  },
  {
    question: "Rejecting feedback means:",
    options: [
      "Using it to improve the task",
      "Dismissing it as invalid or unhelpful",
      "Turning it into a Shapley value",
      "Adding more creativity dimensions",
    ],
    answer: 1,
    explanation:
      "A person may respond by deciding the feedback itself is wrong or not worth accepting.",
  },
  {
    question: "What is the diversity bonus?",
    options: [
      "A cash prize for diverse teams",
      "A gain in problem-solving from combining different perspectives and heuristics",
      "A management title",
      "A hiring quota only",
    ],
    answer: 1,
    explanation:
      "The diversity bonus is the performance gain that can come from diverse ways of seeing and solving problems.",
  },
  {
    question: "Perspective diversity refers to differences in:",
    options: ["Income", "How people represent or frame a problem", "How much people talk", "Job title"],
    answer: 1,
    explanation:
      "Perspective diversity is about different mental representations of the same problem.",
  },
  {
    question: "Heuristic diversity refers to differences in:",
    options: ["Search rules or problem-solving strategies", "Company size", "Emotional intensity only", "Budget category"],
    answer: 0,
    explanation:
      "Heuristic diversity is about different rules or methods for approaching a problem.",
  },
  {
    question: "The Alternative Uses Test (AUT) is mainly used to assess:",
    options: ["Conformity", "Divergent thinking", "Strict logic only", "Memory of facts"],
    answer: 1,
    explanation:
      "AUT is a classic divergent-thinking task used in creativity research.",
  },
  {
    question: "Which of the following is a dimension commonly associated with the AUT?",
    options: ["Originality", "Centrality", "Liquidity", "Calibration"],
    answer: 0,
    explanation:
      "Originality is one of the common AUT scoring dimensions, along with fluency, flexibility, and elaboration.",
  },
  {
    question: "Fluency in creativity scoring means:",
    options: ["How many ideas are generated", "How expensive an idea is", "How much status it brings", "How emotional it is"],
    answer: 0,
    explanation:
      "Fluency is the sheer number of responses or ideas produced.",
  },
  {
    question: "Flexibility in creativity scoring means:",
    options: ["How many categories of ideas are generated", "How quickly one answer is chosen", "How much money is saved", "How agreeable a person is"],
    answer: 0,
    explanation:
      "Flexibility refers to variety across categories or kinds of ideas.",
  },
  {
    question: "Elaboration in creativity scoring means:",
    options: ["How detailed and developed an idea is", "How loud the speaker is", "How many people agree", "How fast feedback is delivered"],
    answer: 0,
    explanation:
      "Elaboration is about the amount of detail or development added to an idea.",
  },
  {
    question: "What problem does Shapley value try to solve?",
    options: ["How to distribute credit or value fairly across contributors", "How to make feedback more vague", "How to eliminate all conflict", "How to score personality"],
    answer: 0,
    explanation:
      "Shapley value is used to allocate credit based on average marginal contribution.",
  },
  {
    question: "Shapley value is based on:",
    options: ["One person's opinion only", "Average marginal contribution across all joining orders", "Seniority", "Equal splits no matter what"],
    answer: 1,
    explanation:
      "The core idea is to average what each person contributes across all possible coalition orders.",
  },
  {
    question: "What is Last On The Bus value?",
    options: [
      "The value of a person if added last to the coalition",
      "The first person's contribution only",
      "The total coalition value",
      "The value of quitting the task",
    ],
    answer: 0,
    explanation:
      "Last On The Bus value specifically asks what value the person contributes if they join last.",
  },
  {
    question: "Marginal contribution means:",
    options: ["The extra value added when someone joins", "The total salary paid", "The first idea in a brainstorm", "The number of meetings attended"],
    answer: 0,
    explanation:
      "Marginal contribution is the added value a person brings when joining the coalition or team.",
  },
  {
    question: "Why might diverse teams outperform more similar teams on difficult problems?",
    options: ["Because they always agree faster", "Because diverse perspectives and heuristics can cover more of the problem space", "Because diversity removes all conflict", "Because only identity matters"],
    answer: 1,
    explanation:
      "The diversity bonus is strongest when different minds cover different parts of a hard search space.",
  },
  {
    question: "Which type of feedback is most likely to be useful?",
    options: ["Vague ego-focused praise", "Task-focused, specific feedback", "Humiliating criticism", "Feedback hidden so well no point is clear"],
    answer: 1,
    explanation:
      "Specific, task-focused feedback tends to improve performance more reliably.",
  },
  {
    question: "A coalition in the Shapley-value context is:",
    options: ["A group of people working together", "A personality type", "A bias toward confidence", "A scoring error"],
    answer: 0,
    explanation:
      "A coalition is simply a group or subset of members whose combined value is being considered.",
  },
  {
    question: "Collective intelligence is best described as:",
    options: ["A group's ability to solve problems effectively together", "A single person's IQ", "A fixed personality dimension", "A form of feedback sandwich"],
    answer: 0,
    explanation:
      "Collective intelligence is the problem-solving capacity of the group as a whole.",
  },
];

const matchingBank = [
  {
    term: "Feedback Intervention Theory",
    options: [
      "Feedback works best when attention stays on the task",
      "Feedback always hurts performance",
      "Only praise should be used",
      "Teams should avoid feedback",
    ],
    answer: "Feedback works best when attention stays on the task",
  },
  {
    term: "Task Learning",
    options: [
      "Attention focused on understanding and improving the task",
      "Attention focused on ego and embarrassment",
      "Attention focused on quitting immediately",
      "Attention focused on coalition size only",
    ],
    answer: "Attention focused on understanding and improving the task",
  },
  {
    term: "Task Motivation",
    options: [
      "Attention focused on effort and persistence toward the task",
      "Attention focused only on identity threat",
      "Attention focused on group titles",
      "Attention focused on market prices",
    ],
    answer: "Attention focused on effort and persistence toward the task",
  },
  {
    term: "Self",
    options: [
      "Attention focused on ego, identity, or self-image",
      "Attention focused on the process only",
      "Attention focused on originality scoring",
      "Attention focused on the coalition's final value",
    ],
    answer: "Attention focused on ego, identity, or self-image",
  },
  {
    term: "Feedback Sandwich",
    options: [
      "Criticism placed between compliments",
      "A creativity test",
      "A coalition rule",
      "A forecasting method",
    ],
    answer: "Criticism placed between compliments",
  },
  {
    term: "Diversity Bonus",
    options: [
      "Performance gain from combining diverse perspectives and heuristics",
      "A salary reward",
      "A hierarchy reform",
      "A base-rate estimate",
    ],
    answer: "Performance gain from combining diverse perspectives and heuristics",
  },
  {
    term: "AUT",
    options: [
      "Alternative Uses Test",
      "Automatic Utility Tracker",
      "Authority Unit Table",
      "Adaptive Uniform Tactic",
    ],
    answer: "Alternative Uses Test",
  },
  {
    term: "Shapley Value",
    options: [
      "Average marginal contribution across all joining orders",
      "Equal split no matter what",
      "A personality trait score",
      "A debate tactic",
    ],
    answer: "Average marginal contribution across all joining orders",
  },
];

const fillBlankBank = [
  { prompt: "Feedback tends to work best when attention stays on the _____.", answer: "task" },
  { prompt: "One level of attention is task _____.", answer: "learning" },
  { prompt: "Another level of attention is task _____.", answer: "motivation" },
  { prompt: "Feedback that redirects attention toward identity or ego is _____-focused.", answer: "self" },
  { prompt: "One response to feedback is increase _____.", answer: "effort" },
  { prompt: "Another response to feedback is lower the _____.", answer: "goal" },
  { prompt: "A third response to feedback is reject _____.", answer: "feedback" },
  { prompt: "A fourth response to feedback is to _____.", answer: "quit" },
  { prompt: "The Alternative Uses Test is abbreviated _____.", answer: "AUT" },
  { prompt: "Generating many possible uses for one object is a test of _____ thinking.", answer: "divergent" },
  { prompt: "How many ideas a person generates is called _____.", answer: "fluency" },
  { prompt: "How many different categories of ideas are generated is called _____.", answer: "flexibility" },
  { prompt: "How detailed an idea is called _____.", answer: "elaboration" },
  { prompt: "How unusual or novel an idea is called _____.", answer: "originality" },
  { prompt: "The performance gain from combining diverse perspectives is the diversity _____.", answer: "bonus" },
  { prompt: "The value-allocation method based on average marginal contribution is the _____ value.", answer: "Shapley" },
  { prompt: "The extra value a person adds when joining a coalition is marginal _____.", answer: "contribution" },
  { prompt: "The value of a person if added last to the coalition is Last On The Bus _____ .", answer: "value" },
];

export default function MO302Module8FeedbackReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 8 — Feedback, Diversity Bonus, and Shapley Value</h1>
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
          <MajorConceptsPanel moduleNumber={8} />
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
