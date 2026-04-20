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
    term: "Pfeffer",
    definition:
      "The thinker in this module who argues that people are often made vulnerable by naïve beliefs about fairness and that power must be understood strategically.",
  },
  {
    term: "Just World Bias",
    definition:
      "The belief that good things naturally happen to good people and hard work is automatically rewarded, which Pfeffer argues can leave people passive and politically weak.",
  },
  {
    term: "Networking as Structural Advantage",
    definition:
      "Pfeffer's idea that networking is not superficial; it creates durable advantages in access, influence, visibility, and opportunity.",
  },
  {
    term: "Joshua Ramd",
    definition:
      "The source in the notes who argues that people gain power most effectively through authentic self-interest and emotional investment in what they pursue.",
  },
  {
    term: "Authentic Self-Interest",
    definition:
      "The idea that people are strongest politically when they can genuinely connect their own advancement to something they also see as meaningful and important.",
  },
  {
    term: "Emotional Investment",
    definition:
      "A deep personal stake in a goal or ambition that increases persistence, conviction, and persuasive force.",
  },
  {
    term: "Pfeffer’s 7 Rules to Acquire Power",
    definition:
      "Get out of your own way, break the rules, show up in a powerful fashion, create a powerful brand, network relentlessly, use your power, and success excuses the means.",
  },
  {
    term: "Power (according to Pfeffer)",
    definition:
      "The capacity to overcome resistance and get things done; the ability to win.",
  },
];

const mcqBank = [
  {
    question: "What is the central idea behind 'complexity requires specialization'?",
    options: [
      "One generalist should handle everything alone",
      "Complex systems work better when different agents handle different functions",
      "Hierarchy should replace all specialization",
      "Markets make specialization unnecessary",
    ],
    answer: 1,
    explanation:
      "The module argues that difficult firm-level problems are better handled through divided, specialized roles.",
  },
  {
    question: "In the in-class multi-agent firm exercise, the backpack fillers were part of the:",
    options: ["Strategic layer", "Operational layer", "Board layer", "Network layer"],
    answer: 1,
    explanation:
      "The backpack fillers were the operational agents solving local optimization tasks.",
  },
  {
    question: "What did the backpack fillers mainly do?",
    options: [
      "Allocate firmwide capital",
      "Solve local optimization problems using algorithms",
      "Create social proof",
      "Negotiate with outside firms",
    ],
    answer: 1,
    explanation:
      "Their job was local algorithmic optimization across project choices, not overall strategic control.",
  },
  {
    question: "What was the main role of the middle managers in the exercise?",
    options: [
      "Act as a market hub to trade or reallocate resources across divisions",
      "Only solve math problems locally",
      "Only create hierarchy symbols",
      "Replace the CEO entirely",
    ],
    answer: 0,
    explanation:
      "The middle managers coordinated across units so the firm could maximize total value rather than siloed value.",
  },
  {
    question: "Why are middle managers described as a market hub in this module?",
    options: [
      "Because they run stock exchanges",
      "Because they coordinate trading and reallocation among units",
      "Because they eliminate all hierarchy",
      "Because they only optimize one division",
    ],
    answer: 1,
    explanation:
      "The market-hub idea means they facilitate resource exchange across units to improve systemwide outcomes.",
  },
  {
    question: "What was the CEO agent responsible for?",
    options: [
      "Only local project selection",
      "Strategic resource allocation and investment at the top layer",
      "Only emotional support",
      "Randomizing agent choices",
    ],
    answer: 1,
    explanation:
      "The CEO handled top-level strategic decisions like investing capital to buy more data or energy.",
  },
  {
    question: "Which combination best matches the module's institutional logic?",
    options: [
      "Algorithms for math, markets for resource trading, hierarchy for big-picture strategy",
      "Community for math, democracy for all logistics, no hierarchy anywhere",
      "Markets for everything with no specialization",
      "Hierarchy for every single microtask only",
    ],
    answer: 0,
    explanation:
      "This is the module's direct example of combining institutional forms inside the multi-agent firm.",
  },
  {
    question: "What is the difference between local optimization and global value maximization?",
    options: [
      "There is no difference",
      "Local optimization improves one part; global maximization improves the whole firm",
      "Global maximization only helps one team",
      "Local optimization is always better",
    ],
    answer: 1,
    explanation:
      "The exercise is built around this tension: divisions can improve locally while the overall firm still underperforms.",
  },
  {
    question: "Why use a hierarchical multi-agent system?",
    options: [
      "Because every problem should be solved at one layer only",
      "Because different layers can handle operational, tactical, and strategic decisions separately",
      "Because it removes all communication needs",
      "Because it eliminates coordination problems automatically",
    ],
    answer: 1,
    explanation:
      "The hierarchy helps divide labor across levels of decision-making.",
  },
  {
    question: "According to Pfeffer in this module, one major vulnerability is believing that:",
    options: [
      "Power matters",
      "Good outcomes automatically go to good people and hard workers",
      "Networking matters",
      "Institutions shape behavior",
    ],
    answer: 1,
    explanation:
      "Pfeffer attacks the just-world style belief that merit naturally gets rewarded without politics or power.",
  },
  {
    question: "What is the practical danger of the just world bias?",
    options: [
      "It makes people too strategic",
      "It makes people passive and waiting for recognition that may never come",
      "It guarantees fairness",
      "It strengthens bargaining power",
    ],
    answer: 1,
    explanation:
      "The notes present this as a vulnerability because it discourages active power-building.",
  },
  {
    question: "How does Pfeffer view networking?",
    options: [
      "As shallow social fluff",
      "As building structural advantage",
      "As a waste of time if you perform well",
      "As a sign of weak merit",
    ],
    answer: 1,
    explanation:
      "Pfeffer treats networking as a real structural edge in influence and opportunity.",
  },
  {
    question: "According to Joshua Ramd in the notes, people gain power most effectively through:",
    options: [
      "Detached neutrality",
      "Authentic self-interest and emotional investment",
      "Ignoring their own goals",
      "Avoiding conviction",
    ],
    answer: 1,
    explanation:
      "Ramd argues that power is often strongest when personal interest and meaningful commitment reinforce one another.",
  },
  {
    question: "What does authentic self-interest mean in this module?",
    options: [
      "Pretending to care about things you do not value",
      "Connecting your own advancement to something you genuinely see as important",
      "Avoiding ambition entirely",
      "Rejecting all emotional investment",
    ],
    answer: 1,
    explanation:
      "The key idea is that effective ambition is often powered by sincere belief, not just cynical calculation.",
  },
  {
    question: "One core lesson of Module 26 is:",
    options: [
      "Complex organizational problems often require mixing algorithms, market coordination, and hierarchy across layers",
      "One institution should run every layer of a firm",
      "Power is irrelevant if your work is strong",
      "Specialization weakens firms by default",
    ],
    answer: 0,
    explanation:
      "The module ties together institutional design inside firms with realistic power strategy outside the tidy merit story.",
  },
  {
    question: "Why is emotional investment included in the power section of the module?",
    options: [
      "Because politics is purely irrational",
      "Because conviction and personal stake can strengthen persistence and influence",
      "Because emotions replace strategy",
      "Because only anger creates power",
    ],
    answer: 1,
    explanation:
      "The notes suggest that sincere investment in a goal helps make a person more effective in the pursuit of power.",
  },
  {
    question: "The multi-agent firm exercise mainly teaches students to think about:",
    options: [
      "How local and global incentives interact across different layers of an organization",
      "Why one agent should make every decision",
      "Why math has no organizational value",
      "Why markets and hierarchy cannot coexist",
    ],
    answer: 0,
    explanation:
      "The point is to see how operational, tactical, and strategic layers can complement or undermine one another.",
  },
];

const matchingBank = [
  {
    term: "Backpack Fillers",
    options: [
      "Operational-layer agents solving local optimization problems",
      "Top-level capital allocators",
      "Purely symbolic managers",
      "Outside consultants only",
    ],
    answer: "Operational-layer agents solving local optimization problems",
  },
  {
    term: "Middle Managers",
    options: [
      "Tactical-layer market hub coordinating resource trading",
      "The final global optimizer alone",
      "The lowest task layer",
      "A forecasting error source",
    ],
    answer: "Tactical-layer market hub coordinating resource trading",
  },
  {
    term: "CEO Agent",
    options: [
      "Strategic-layer allocator of capital and major resources",
      "A local project-level optimizer",
      "A weak tie bridge only",
      "A pure democracy mechanism",
    ],
    answer: "Strategic-layer allocator of capital and major resources",
  },
  {
    term: "Global Value Maximization",
    options: [
      "Maximizing total firm value rather than one division's outcome",
      "Optimizing one subunit only",
      "Avoiding specialization",
      "Using no hierarchy",
    ],
    answer: "Maximizing total firm value rather than one division's outcome",
  },
  {
    term: "Just World Bias",
    options: [
      "Belief that merit and goodness are automatically rewarded",
      "Belief that politics always wins over work",
      "Belief that networks do not matter",
      "Belief that specialization is unfair",
    ],
    answer: "Belief that merit and goodness are automatically rewarded",
  },
  {
    term: "Networking as Structural Advantage",
    options: [
      "Building influence and opportunity through relationships",
      "Avoiding all political skill",
      "Only making friends for fun",
      "Replacing firm structure entirely",
    ],
    answer: "Building influence and opportunity through relationships",
  },
  {
    term: "Authentic Self-Interest",
    options: [
      "Connecting personal advancement to something genuinely meaningful",
      "Pretending to care for image only",
      "Rejecting ambition",
      "Detaching emotion from goals entirely",
    ],
    answer: "Connecting personal advancement to something genuinely meaningful",
  },
  {
    term: "Complexity Requires Specialization",
    options: [
      "Hard problems are better solved through divided specialized roles",
      "Every problem should be solved by one actor",
      "Specialization reduces all firm performance",
      "Local optimization is always enough",
    ],
    answer: "Hard problems are better solved through divided specialized roles",
  },
];

const fillBlankBank = [
  { prompt: "The backpack fillers were the _____ layer in the exercise.", answer: "operational" },
  { prompt: "Middle managers acted as a market _____ for resource trading.", answer: "hub" },
  { prompt: "The CEO was the _____ layer agent.", answer: "strategic" },
  { prompt: "Improving one division but not the whole firm is local _____.", answer: "optimization" },
  { prompt: "Maximizing the whole firm's value is global value _____.", answer: "maximization" },
  { prompt: "The module combines algorithms for math, markets for resource trading, and _____ for big-picture strategy.", answer: "hierarchy" },
  { prompt: "Pfeffer warns against the Just World _____ that merit is automatically rewarded.", answer: "bias" },
  { prompt: "Pfeffer sees networking as building structural _____.", answer: "advantage" },
  { prompt: "Joshua Ramd emphasizes authentic self-interest and emotional _____.", answer: "investment" },
  { prompt: "Complex problems often require _____.", answer: "specialization" },
  { prompt: "The middle layer is called the _____ layer.", answer: "tactical" },
  { prompt: "The top layer of the firm handles capital allocation and _____.", answer: "strategy" },
];

export default function MO302Module26MultiAgentFirmPowerModelsReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 26 — Multi-Agent Firm Design and Power Models</h1>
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
          <MajorConceptsPanel moduleNumber={26} />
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
