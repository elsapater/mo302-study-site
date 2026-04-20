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
    term: "Motivation",
    definition:
      "Motivation depends on the person, the task, the context, the organization, power structures, identity, culture, and institutions. All of these theories can work, and none of them always works.",
  },
  {
    term: "Content Theories",
    definition:
      "Theories that look at motivation from the perspective of needs and aspirations. They focus on what will motivate us.",
  },
  {
    term: "Process Theories",
    definition:
      "Theories that look at how motivation occurs. They focus on the process by which motivation happens and how processes can be adjusted to alter motivation.",
  },
  {
    term: "Locke’s Goal Setting Theory",
    definition:
      "If you set the right goals, then you can increase both motivation and productivity. Good goals involve clarity, challenge, commitment, feedback, and task complexity.",
  },
  {
    term: "Clarity",
    definition:
      "A goal-setting condition meaning the goal is specific and clearly understood.",
  },
  {
    term: "Challenge",
    definition:
      "A goal-setting condition meaning the goal is difficult enough to motivate effort and engagement.",
  },
  {
    term: "Commitment",
    definition:
      "A goal-setting condition meaning the person accepts the goal and is willing to work toward it.",
  },
  {
    term: "Feedback",
    definition:
      "A goal-setting condition meaning people receive information about progress so they can adjust effort or strategy.",
  },
  {
    term: "Task Complexity",
    definition:
      "A goal-setting condition meaning the nature of the task affects how goals should be set and pursued.",
  },
  {
    term: "Expectancy Theory",
    definition:
      "A theory of motivation holding that effort depends on expectancy, instrumentality, and valence.",
  },
  {
    term: "Expectancy",
    definition:
      "The belief that effort will improve performance.",
  },
  {
    term: "Instrumentality",
    definition:
      "The belief that good performance will lead to desired outcomes or rewards.",
  },
  {
    term: "Valence",
    definition:
      "The value or attractiveness a person places on the outcome or reward.",
  },
  {
    term: "Maslow’s Hierarchy of Needs",
    definition:
      "A content theory arguing that lower-level needs must be sufficiently satisfied before people move upward to pursue higher-level needs.",
  },
  {
    term: "Physiological Needs",
    definition:
      "Maslow’s lowest level: basic survival needs such as food and water.",
  },
  {
    term: "Safety Needs",
    definition:
      "Maslow’s second level: security, protection, and stability such as being safe from war or having a secure job.",
  },
  {
    term: "Social Needs",
    definition:
      "Maslow’s third level: relationships, belonging, and connection to groups.",
  },
  {
    term: "Self-Esteem Needs",
    definition:
      "Maslow’s fourth level: praise, recognition, status, and respect.",
  },
  {
    term: "Self-Actualization",
    definition:
      "Maslow’s highest level: wanting to become the best version of oneself.",
  },
  {
    term: "Equity Theory",
    definition:
      "The idea that high motivation depends on employees perceiving their treatment as fair relative to others.",
  },
  {
    term: "Herzberg’s Hygiene Theory",
    definition:
      "A motivation theory arguing that motivators and hygiene factors play different roles in motivation and dissatisfaction.",
  },
  {
    term: "Motivators",
    definition:
      "Factors that encourage people to work harder if present, such as having an interesting or meaningful job.",
  },
  {
    term: "Hygiene Factors",
    definition:
      "Factors that cause dissatisfaction if absent, such as poor working conditions or poor pay.",
  },
  {
    term: "Three Needs Theory",
    definition:
      "A theory arguing that people vary in their need for achievement, need for affiliation, and need for power.",
  },
  {
    term: "Need for Achievement",
    definition:
      "A desire to accomplish difficult tasks, perform well, and attain success.",
  },
  {
    term: "Need for Affiliation",
    definition:
      "A desire to collaborate with others and be part of a group.",
  },
  {
    term: "Need for Power",
    definition:
      "A desire to influence, direct, or control others or outcomes.",
  },
  {
    term: "Taylor’s Scientific Management",
    definition:
      "The view that workers are mainly motivated by money and therefore should be closely monitored so they do not slack off.",
  },
  {
    term: "Theory X",
    definition:
      "The assumption that people are lazy and mainly interested in money, so they must be controlled closely.",
  },
  {
    term: "Theory Y",
    definition:
      "The assumption that people are ambitious, responsible, and capable of self-motivation.",
  },
  {
    term: "Self-Efficacy Theory of Motivation",
    definition:
      "The higher a person’s self-efficacy, the greater their belief that they can perform a task and the more motivated they are likely to be.",
  },
  {
    term: "Experience",
    definition:
      "A source of self-efficacy based on personal success or failure doing the task.",
  },
  {
    term: "Vicarious Experience",
    definition:
      "A source of self-efficacy based on seeing similar others succeed.",
  },
  {
    term: "Social Persuasion",
    definition:
      "A source of self-efficacy based on encouragement, coaching, or persuasion from others.",
  },
  {
    term: "Physiological Feedback",
    definition:
      "A source of self-efficacy based on bodily and emotional cues such as stress, calm, confidence, or anxiety.",
  },
  {
    term: "ERG Theory of Motivation",
    definition:
      "A theory that compresses needs into existence, relatedness, and growth.",
  },
  {
    term: "Existence Needs",
    definition:
      "ERG category covering physiological and safety needs.",
  },
  {
    term: "Relatedness",
    definition:
      "ERG category covering social and self-esteem needs tied to connection and recognition.",
  },
  {
    term: "Growth",
    definition:
      "ERG category covering self-esteem and self-actualization as development and advancement.",
  },
  {
    term: "Mayo’s Motivation Theory",
    definition:
      "A theory arguing that employee performance depends heavily on group norms and group cohesiveness.",
  },
  {
    term: "Norm",
    definition:
      "In Mayo’s view, whether group members encourage positive or negative behavior.",
  },
  {
    term: "Group Cohesiveness",
    definition:
      "How well a group gets along and holds together socially.",
  },
  {
    term: "Drive Theory (Daniel Pink)",
    definition:
      "Pink argues that people are most motivated when they have autonomy, mastery, and purpose.",
  },
  {
    term: "Autonomy",
    definition:
      "A sense of control over one’s actions, choices, or approach to work.",
  },
  {
    term: "Mastery",
    definition:
      "Improving skill, competence, and growth over time.",
  },
  {
    term: "Purpose",
    definition:
      "The sense that work connects to something meaningful beyond narrow self-interest.",
  },
  {
    term: "Reinforcement Theory",
    definition:
      "Motivation driven by external rewards or punishments such as money, grades, or status.",
  },
  {
    term: "Goodhart’s Law",
    definition:
      "When a measure becomes a target, it stops being a good measure.",
  },
  {
    term: "Campbell’s Law",
    definition:
      "The more a metric is used for decision-making, the more it becomes corrupted and distorts the system it is meant to monitor.",
  },
  {
    term: "Cobra Effect",
    definition:
      "Incentives can create unintended, harmful outcomes because people exploit the system.",
  },
  {
    term: "Output vs Outcome",
    definition:
      "Outputs are what gets produced immediately, while outcomes are the broader results or impact that actually matter.",
  },
  {
    term: "Lucas Critique",
    definition:
      "When policies change, people change their behavior, so past data or past relationships may no longer predict outcomes accurately.",
  },
];

const mcqBank = [
  {
    question: "According to the module, motivation depends on:",
    options: [
      "Only the person",
      "Only money",
      "The person, task, context, organization, power, identity, culture, and institutions",
      "Only the goal itself",
    ],
    answer: 2,
    explanation:
      "The notes stress that motivation is multi-causal and context dependent, not explained by one theory alone.",
  },
  {
    question: "Content theories focus mainly on:",
    options: [
      "How motivation occurs",
      "What motivates people",
      "How networks spread",
      "How institutions vote",
    ],
    answer: 1,
    explanation:
      "Content theories focus on needs, aspirations, and what drives motivation.",
  },
  {
    question: "Process theories focus mainly on:",
    options: [
      "What motivates people",
      "How motivation occurs",
      "Only pay",
      "Only identity",
    ],
    answer: 1,
    explanation:
      "Process theories focus on the mechanisms and processes through which motivation happens.",
  },
  {
    question: "Locke’s Goal Setting Theory argues that the right goals can increase:",
    options: [
      "Only compliance",
      "Motivation and productivity",
      "Only pay",
      "Only surveillance",
    ],
    answer: 1,
    explanation:
      "The notes explicitly tie well-set goals to both higher motivation and higher productivity.",
  },
  {
    question: "Which is NOT one of Locke’s five conditions?",
    options: ["Clarity", "Challenge", "Commitment", "Metric Gaming"],
    answer: 3,
    explanation:
      "Locke’s conditions are clarity, challenge, commitment, feedback, and task complexity.",
  },
  {
    question: "Maslow’s hierarchy begins with:",
    options: [
      "Self-esteem",
      "Self-actualization",
      "Physiological needs",
      "Affiliation",
    ],
    answer: 2,
    explanation:
      "Maslow starts with basic survival needs such as food and water.",
  },
  {
    question: "Which Maslow level includes praise, recognition, and status?",
    options: [
      "Safety needs",
      "Social needs",
      "Self-esteem needs",
      "Physiological needs",
    ],
    answer: 2,
    explanation:
      "Self-esteem needs include recognition, praise, and status.",
  },
  {
    question: "Equity Theory says motivation depends on:",
    options: [
      "Only absolute pay",
      "Fairness relative to others",
      "Only purpose",
      "Only self-efficacy",
    ],
    answer: 1,
    explanation:
      "The theory centers on perceived fairness compared with others.",
  },
  {
    question: "In Herzberg’s theory, poor pay and poor working conditions are examples of:",
    options: [
      "Motivators",
      "Hygiene factors",
      "Growth needs",
      "Self-actualization",
    ],
    answer: 1,
    explanation:
      "Hygiene factors create dissatisfaction when absent.",
  },
  {
    question: "Which is one of the three needs in Three Needs Theory?",
    options: [
      "Need for certainty",
      "Need for achievement",
      "Need for efficiency",
      "Need for hierarchy",
    ],
    answer: 1,
    explanation:
      "The three are achievement, affiliation, and power.",
  },
  {
    question: "Taylor’s Scientific Management assumes workers are mainly motivated by:",
    options: ["Meaning", "Money", "Belonging", "Autonomy"],
    answer: 1,
    explanation:
      "Taylor’s view is blunt: workers are mainly motivated by money and need monitoring.",
  },
  {
    question: "Theory X assumes people are:",
    options: [
      "Ambitious and self-motivated",
      "Lazy and mainly interested in money",
      "Driven by self-actualization only",
      "Naturally collaborative",
    ],
    answer: 1,
    explanation:
      "Theory X is the pessimistic view of human motivation.",
  },
  {
    question: "Theory Y assumes people are:",
    options: [
      "Lazy and resistant to effort",
      "Only motivated by punishment",
      "Ambitious and self-motivated",
      "Unable to take responsibility",
    ],
    answer: 2,
    explanation:
      "Theory Y is the more optimistic view of people as capable of self-direction.",
  },
  {
    question: "Higher self-efficacy tends to produce:",
    options: [
      "Lower motivation",
      "Greater belief in task success and more motivation",
      "Less effort",
      "Less persistence",
    ],
    answer: 1,
    explanation:
      "Self-efficacy strengthens confidence and motivation.",
  },
  {
    question: "Which is NOT one of the four self-efficacy sources listed in the notes?",
    options: [
      "Experience",
      "Vicarious experience",
      "Social persuasion",
      "Market signaling",
    ],
    answer: 3,
    explanation:
      "The four are experience, vicarious experience, social persuasion, and physiological feedback.",
  },
  {
    question: "ERG theory compresses motivation into:",
    options: [
      "Existence, relatedness, growth",
      "Effort, reward, status",
      "Power, culture, identity",
      "Autonomy, mastery, purpose",
    ],
    answer: 0,
    explanation:
      "ERG stands for existence, relatedness, and growth.",
  },
  {
    question: "Mayo’s theory says performance depends heavily on:",
    options: [
      "Only incentives",
      "Norms and group cohesiveness",
      "Only surveillance",
      "Only hierarchy",
    ],
    answer: 1,
    explanation:
      "Mayo emphasizes the social side of work groups.",
  },
  {
    question: "Daniel Pink’s Drive Theory emphasizes:",
    options: [
      "Autonomy, mastery, purpose",
      "Achievement, affiliation, power",
      "Clarity, challenge, feedback",
      "Pay, pressure, control",
    ],
    answer: 0,
    explanation:
      "Pink’s famous trio is autonomy, mastery, and purpose.",
  },
  {
    question: "Reinforcement Theory in this module refers to motivation driven by:",
    options: [
      "External rewards or punishments",
      "Only enjoyment",
      "Only fairness comparisons",
      "Only identity",
    ],
    answer: 0,
    explanation:
      "The user specifically wanted extrinsic motivation reframed as Reinforcement Theory while keeping that definition.",
  },
  {
    question: "Goodhart’s Law warns that:",
    options: [
      "When a measure becomes a target, it gets distorted",
      "Targets always improve metrics",
      "All goals are bad",
      "Past data never matters",
    ],
    answer: 0,
    explanation:
      "Once a metric becomes the target, people start optimizing the metric rather than the reality beneath it.",
  },
  {
    question: "The Cobra Effect shows that:",
    options: [
      "All incentives work perfectly",
      "Incentives can create harmful unintended consequences",
      "People ignore rewards",
      "Only intrinsic motivation matters",
    ],
    answer: 1,
    explanation:
      "The Cobra Effect is the classic case of people gaming an incentive in a harmful way.",
  },
  {
    question: "Lucas Critique says:",
    options: [
      "Past patterns always predict future behavior",
      "When policy changes, behavior changes too",
      "Only metrics matter",
      "People ignore incentives",
    ],
    answer: 1,
    explanation:
      "The whole point is that policy changes can alter the behavior generating the old data.",
  },
  {
    question: "One big lesson of Module 15 is:",
    options: [
      "One theory explains all motivation",
      "Motivation is context-dependent, and bad incentives can distort behavior",
      "Only content theories matter",
      "Metrics are neutral and harmless",
    ],
    answer: 1,
    explanation:
      "That is the honest takeaway: motivation is messy, and measurement systems can backfire.",
  },
];

const matchingBank = [
  {
    term: "Content Theories",
    options: [
      "Focus on what motivates people",
      "Focus on how motivation occurs",
      "Focus only on data",
      "Focus on negotiation",
    ],
    answer: "Focus on what motivates people",
  },
  {
    term: "Process Theories",
    options: [
      "Focus on how motivation occurs",
      "Focus only on needs",
      "Focus on network ties",
      "Focus on culture only",
    ],
    answer: "Focus on how motivation occurs",
  },
  {
    term: "Locke’s Goal Setting Theory",
    options: [
      "Right goals can increase motivation and productivity",
      "Only money motivates effort",
      "Metrics never distort behavior",
      "Fairness does not matter",
    ],
    answer: "Right goals can increase motivation and productivity",
  },
  {
    term: "Equity Theory",
    options: [
      "Motivation depends on perceived fairness relative to others",
      "Motivation depends only on growth",
      "Motivation depends only on authority",
      "Motivation depends only on purpose",
    ],
    answer: "Motivation depends on perceived fairness relative to others",
  },
  {
    term: "Herzberg’s Hygiene Theory",
    options: [
      "Motivators and hygiene factors play different roles",
      "People are only motivated by money",
      "Goals should stay vague",
      "Policy never changes behavior",
    ],
    answer: "Motivators and hygiene factors play different roles",
  },
  {
    term: "Three Needs Theory",
    options: [
      "Achievement, affiliation, and power",
      "Food, water, and money",
      "Autonomy, mastery, purpose",
      "Clarity, challenge, feedback",
    ],
    answer: "Achievement, affiliation, and power",
  },
  {
    term: "Drive Theory (Daniel Pink)",
    options: [
      "Autonomy, mastery, and purpose",
      "Achievement, esteem, safety",
      "Metrics, rewards, pressure",
      "Hierarchy, market, algorithm",
    ],
    answer: "Autonomy, mastery, and purpose",
  },
  {
    term: "Lucas Critique",
    options: [
      "Policy changes can change behavior, weakening old predictions",
      "Past data always predicts future outcomes",
      "Rewards never matter",
      "Fairness is irrelevant",
    ],
    answer: "Policy changes can change behavior, weakening old predictions",
  },
];

const fillBlankBank = [
  { prompt: "Theories focused on what motivates people are _____ theories.", answer: "content" },
  { prompt: "Theories focused on how motivation occurs are _____ theories.", answer: "process" },
  { prompt: "Locke’s theory says the right _____ can increase motivation and productivity.", answer: "goals" },
  { prompt: "One of Locke’s five conditions is task _____.", answer: "complexity" },
  { prompt: "Maslow’s bottom level is _____ needs.", answer: "physiological" },
  { prompt: "The need for belonging and relationships is _____ needs in Maslow.", answer: "social" },
  { prompt: "The theory centered on fairness relative to others is _____ Theory.", answer: "Equity" },
  { prompt: "Herzberg distinguishes motivators from _____ factors.", answer: "hygiene" },
  { prompt: "Three Needs Theory includes achievement, affiliation, and _____.", answer: "power" },
  { prompt: "Theory X assumes people are lazy; Theory _____ assumes people are ambitious and self-motivated.", answer: "Y" },
  { prompt: "Belief that you can perform a task is self-_____.", answer: "efficacy" },
  { prompt: "ERG stands for existence, relatedness, and _____.", answer: "growth" },
  { prompt: "Mayo emphasized group norms and group _____.", answer: "cohesiveness" },
  { prompt: "Pink’s three drivers are autonomy, mastery, and _____.", answer: "purpose" },
  { prompt: "Motivation driven by rewards or punishments is _____ Theory.", answer: "Reinforcement" },
  { prompt: "When a measure becomes a target, it stops being a good measure. This is _____’s Law.", answer: "Goodhart" },
  { prompt: "The harmful unintended incentive outcome example is the _____ Effect.", answer: "Cobra" },
  { prompt: "When policy changes alter behavior, this is the Lucas _____.", answer: "Critique" },
];

export default function MO302Module15MotivationReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 15 — Motivation</h1>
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
          <MajorConceptsPanel moduleNumber={15} />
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