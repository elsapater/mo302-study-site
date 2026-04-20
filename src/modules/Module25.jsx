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
    term: "Single-Agent AI",
    definition:
      "An AI system that operates autonomously by planning its own workflow and using tools on its own rather than coordinating with multiple specialized agents.",
  },
  {
    term: "Multi-Agent AI",
    definition:
      "An AI system in which multiple agents model one another's goals and memory, then cooperate, negotiate, and share learned experience to solve complex problems.",
  },
  {
    term: "Agentic AI",
    definition:
      "An institutional structure made of algorithms that succeeds because the underlying rules let agents coordinate across linked resources to find a global optimum.",
  },
  {
    term: "Centralized Network",
    definition:
      "A hierarchical AI architecture in which a central unit oversees information flow; efficient for control, but vulnerable because it creates a single point of failure.",
  },
  {
    term: "Decentralized Network",
    definition:
      "A market-like or self-organizing AI architecture in which agents share information more locally, increasing robustness because the whole system does not collapse if one agent fails.",
  },
  {
    term: "Holonic Structure",
    definition:
      "A specialized multi-agent structure in which a leader agent manages sub-agents but appears as a single entity to the outside world.",
  },
  {
    term: "Multi-Agent AI Advantages",
    definition:
      "Scalability, domain specialization, and efficiency.",
  },
  {
    term: "Flocking and Swarming",
    definition:
      "Collective motion or coordination that emerges when agents follow simple local rules rather than waiting for top-down instructions.",
  },
  {
    term: "Separation",
    definition:
      "A swarming rule in which agents avoid crowding or colliding with nearby agents.",
  },
  {
    term: "Alignment",
    definition:
      "A swarming rule in which agents steer in the general direction of nearby agents.",
  },
  {
    term: "Cohesion",
    definition:
      "A swarming rule in which agents move toward one another enough to remain a coordinated group.",
  },
  {
    term: "Global Optimum",
    definition:
      "The best overall solution for the whole firm or system, not just the best local answer for one part of it.",
  },
  {
    term: "Complexity Requires Specialization",
    definition:
      "The idea that hard problems are best handled by dividing labor across different specialized agents, tools, or roles.",
  },
  {
    term: "Hierarchical MAS",
    definition:
      "A hierarchical multi-agent system in which lower-level agents solve operational problems, middle layers coordinate across units, and top layers allocate major resources and strategy.",
  },
];
const mcqBank = [
  {
    question: "What is the difference between single-agent AI and multi-agent AI?",
    options: [
      "Single-agent AI uses no tools, while multi-agent AI uses tools",
      "Single-agent AI works alone, while multi-agent AI involves agents coordinating, negotiating, and sharing learning",
      "Single-agent AI is always stronger",
      "There is no meaningful difference",
    ],
    answer: 1,
    explanation:
      "The notes frame multi-agent AI as multiple agents coordinating with one another rather than one agent handling everything alone.",
  },
  {
    question: "Why can multi-agent AI outperform a single agent on complex tasks?",
    options: [
      "Because complexity requires specialization and coordinated division of labor",
      "Because more agents always means less communication",
      "Because hierarchy disappears completely",
      "Because no agent needs memory",
    ],
    answer: 0,
    explanation:
      "The module emphasizes that hard problems benefit from specialized agents and coordinated roles.",
  },
  {
    question: "A centralized multi-agent network is strongest when you want:",
    options: [
      "Tight oversight and efficient coordination through a center",
      "Maximum robustness against central failure",
      "No information bottlenecks",
      "No hierarchy at all",
    ],
    answer: 0,
    explanation:
      "Centralized structures are efficient and controllable, but they create a single point of failure.",
  },
  {
    question: "What is the major weakness of a centralized network?",
    options: [
      "It has no coordination at all",
      "It creates a single point of failure",
      "It cannot specialize",
      "It cannot share information",
    ],
    answer: 1,
    explanation:
      "That central unit helps coordination, but if it fails, the whole system becomes vulnerable.",
  },
  {
    question: "A decentralized network is most associated with:",
    options: [
      "A central boss controlling every information flow",
      "More local sharing and greater robustness if one node fails",
      "Guaranteed efficiency in every situation",
      "No need for coordination rules",
    ],
    answer: 1,
    explanation:
      "Decentralized systems distribute coordination more broadly, which can improve resilience.",
  },
  {
    question: "What is a holonic structure?",
    options: [
      "A pure democracy among all agents",
      "A leader agent managing sub-agents while appearing externally as one entity",
      "A random swarm with no structure",
      "A market with no supervision",
    ],
    answer: 1,
    explanation:
      "Holonic structures combine internal specialization with an externally unified appearance.",
  },
  {
    question: "What is one advantage of multi-agent systems mentioned in the notes?",
    options: [
      "They eliminate the need for learning",
      "They can share learned policies so others avoid repeating trial and error",
      "They always avoid hierarchy",
      "They never require communication",
    ],
    answer: 1,
    explanation:
      "Shared learning makes the overall system more efficient because agents do not keep reinventing the wheel badly.",
  },
  {
    question: "Flocking and swarming emerge when agents follow:",
    options: [
      "One giant centralized speech",
      "Simple local rules like separation, alignment, and cohesion",
      "Only market prices",
      "Only majority voting",
    ],
    answer: 1,
    explanation:
      "The module uses flocking/swarming to show how simple rules can generate coordinated group behavior.",
  },
  {
    question: "Which of the following is NOT one of the flocking rules listed in the notes?",
    options: ["Separation", "Alignment", "Cohesion", "Centralization"],
    answer: 3,
    explanation:
      "The swarm rules listed are separation, alignment, and cohesion — not centralization.",
  },
  {
    question: "What does global optimum mean in this module?",
    options: [
      "The best outcome for one local division only",
      "The best overall solution for the whole company or system",
      "The fastest answer regardless of quality",
      "The same thing as a local optimum",
    ],
    answer: 1,
    explanation:
      "Global optimum means the system is optimizing for the whole rather than one local pocket.",
  },
  {
    question: "According to Pfeffer, power is:",
    options: [
      "A bad thing that good people should avoid",
      "The capacity to overcome resistance and get things done",
      "Only formal job title",
      "The same as popularity",
    ],
    answer: 1,
    explanation:
      "Pfeffer defines power very bluntly: the ability to overcome resistance and win.",
  },
  {
    question: "What is the Just World fallacy?",
    options: [
      "The idea that systems are always biased",
      "The belief that hard work and goodness naturally receive fair reward",
      "The claim that authenticity always wins",
      "The belief that algorithms are moral",
    ],
    answer: 1,
    explanation:
      "The notes treat this as a dangerous belief because it encourages passivity about power and recognition.",
  },
  {
    question: 'What does "performance is not enough" mean in this module?',
    options: [
      "Performance never matters",
      "Political skill and visibility often matter a lot for advancement",
      "Only networking matters and work quality does not",
      "Leaders should avoid doing good work",
    ],
    answer: 1,
    explanation:
      "The point is not that performance is irrelevant — it is that performance alone often fails to explain who rises.",
  },
  {
    question: "Why do LeBlanc and Pfeffer say good people need to understand power?",
    options: [
      "Because power is morally neutral and always harmless",
      "Because if decent people avoid power, worse people may dominate institutions",
      "Because authenticity is enough to protect them",
      "Because fairness automatically rewards virtue",
    ],
    answer: 1,
    explanation:
      "Their argument is moral as much as strategic: avoiding power can leave the field to people who should not run it.",
  },
  {
    question: "What is the authenticity trap?",
    options: [
      "The belief that leaders should never improvise or play a role strategically",
      "The belief that acting strategically is always immoral",
      "The idea that visibility never matters",
      "The belief that only centralized networks work",
    ],
    answer: 0,
    explanation:
      "The notes warn that leaders often need to act deliberately and strategically, not just rely on raw authenticity.",
  },
  {
    question: "Which of these is one of Pfeffer's power rules?",
    options: [
      "Wait patiently for recognition",
      "Network relentlessly",
      "Hide your brand",
      "Avoid using power once you have it",
    ],
    answer: 1,
    explanation:
      "Pfeffer is not subtle here: networking relentlessly is one of his explicit rules.",
  },
  {
    question: "One central lesson of Module 25 is:",
    options: [
      "Complex coordination problems often require both smart institutional design and strategic power awareness",
      "Single-agent systems always dominate multi-agent ones",
      "Power is mostly irrelevant if you perform well",
      "Swarms work only in biology and not in organizations or AI",
    ],
    answer: 0,
    explanation:
      "The module ties together two big ideas: how to structure multi-agent systems and how power actually works in organizational life.",
  },
];

const matchingBank = [
  {
    term: "Multi-Agent AI",
    options: [
      "Multiple agents coordinate, negotiate, and share learning",
      "One agent acts fully alone forever",
      "A voting-only system",
      "A personality inventory",
    ],
    answer: "Multiple agents coordinate, negotiate, and share learning",
  },
  {
    term: "Centralized Network",
    options: [
      "A center oversees information flow but creates a single point of failure",
      "No hierarchy and no center at all",
      "A swarm with no structure",
      "A trust-based community only",
    ],
    answer: "A center oversees information flow but creates a single point of failure",
  },
  {
    term: "Decentralized Network",
    options: [
      "Agents share information more locally and the system is more robust to one failure",
      "One unit controls everything",
      "Only leaders communicate",
      "No coordination is possible",
    ],
    answer: "Agents share information more locally and the system is more robust to one failure",
  },
  {
    term: "Holonic Structure",
    options: [
      "Leader agent manages sub-agents but appears as one unit externally",
      "No internal specialization at all",
      "A fully random swarm",
      "A market with pure price signals",
    ],
    answer: "Leader agent manages sub-agents but appears as one unit externally",
  },
  {
    term: "Flocking and Swarming",
    options: [
      "Coordination emerging from simple local rules",
      "A central command speech",
      "A legal doctrine",
      "A reward hierarchy",
    ],
    answer: "Coordination emerging from simple local rules",
  },
  {
    term: "Power",
    options: [
      "Capacity to overcome resistance and get things done",
      "Only formal title",
      "A sign of selfishness only",
      "Pure popularity without outcomes",
    ],
    answer: "Capacity to overcome resistance and get things done",
  },
  {
    term: "Just World Fallacy",
    options: [
      "Belief that fair outcomes automatically go to good people",
      "Belief that power is always evil",
      "Belief that AI is unbiased",
      "Belief that systems should be centralized",
    ],
    answer: "Belief that fair outcomes automatically go to good people",
  },
  {
    term: "Authenticity Trap",
    options: [
      "Belief that leaders should rely only on unfiltered self-expression rather than strategic role behavior",
      "Belief that networking is useful",
      "Belief that visibility matters",
      "Belief that swarms use simple rules",
    ],
    answer: "Belief that leaders should rely only on unfiltered self-expression rather than strategic role behavior",
  },
];

const fillBlankBank = [
  { prompt: "A system with many coordinating agents is _____-agent AI.", answer: "multi" },
  { prompt: "A system with one central overseer has a _____ network structure.", answer: "centralized" },
  { prompt: "A system that shares information more locally has a _____ network structure.", answer: "decentralized" },
  { prompt: "A leader agent managing sub-agents in one outward-facing unit is a _____ structure.", answer: "holonic" },
  { prompt: "The three swarming rules listed are separation, alignment, and _____.", answer: "cohesion" },
  { prompt: "The best overall solution for the whole firm is the global _____.", answer: "optimum" },
  { prompt: "Pfeffer defines power as the capacity to overcome _____ and get things done.", answer: "resistance" },
  { prompt: "The mistaken belief that the world naturally rewards good people is the Just World _____.", answer: "fallacy" },
  { prompt: "Pfeffer argues that performance is not _____ for success.", answer: "enough" },
  { prompt: "One of Pfeffer's rules is to network _____.", answer: "relentlessly" },
  { prompt: "Leaders may need to play a role because pure authenticity can become a _____ for effectiveness.", answer: "trap" },
  { prompt: "If good people avoid power, institutions may be left to people with worse _____.", answer: "intentions" },
];

export default function MO302Module25MultiAgentAIPowerReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 25 — Multi-Agent AI and Power</h1>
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
          <MajorConceptsPanel moduleNumber={25} />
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
