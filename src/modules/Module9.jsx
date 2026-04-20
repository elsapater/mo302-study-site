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
    term: "Problem Solving",
    definition:
      "Searching through a space of possible solutions to find a strong or optimal answer to a problem.",
  },
  {
    term: "Information System",
    definition:
      "A way of representing and processing information so that a problem becomes understandable and solvable.",
  },
  {
    term: "Hardware",
    definition:
      "The physical technology or machinery that supports an information system.",
  },
  {
    term: "Software",
    definition:
      "The programs, code, or digital instructions that tell the system what to do.",
  },
  {
    term: "People",
    definition:
      "The human users, decision-makers, or operators who interact with and guide the information system.",
  },
  {
    term: "Processes",
    definition:
      "The procedures, workflows, or routines through which information is collected, interpreted, and used.",
  },
  {
    term: "Data",
    definition:
      "The raw facts, inputs, and recorded information that the system stores and uses.",
  },
  {
    term: "Perspective",
    definition:
      "A way of representing, framing, or mapping a problem. In the course language, perspective is the map.",
  },
  {
    term: "Heuristic",
    definition:
      "A search rule or procedure used to move through a problem space. In the course language, heuristic is the search rule.",
  },
  {
    term: "Perspective–Heuristic Pair",
    definition:
      "A combination of a representation of the problem and a rule for searching through it.",
  },
  {
    term: "Rugged Landscape",
    definition:
      "A problem space with many peaks and valleys, making it easy to get stuck on a pretty good but not best solution.",
  },
  {
    term: "Local Optimum",
    definition:
      "A nearby peak that is better than surrounding options but not the best overall solution in the full landscape.",
  },
  {
    term: "Global Optimum",
    definition:
      "The best overall solution available in the full problem landscape.",
  },
  {
    term: "Search Space",
    definition:
      "The range of all possible candidate solutions that might be considered.",
  },
  {
    term: "Diversity Trumps Ability Theorem",
    definition:
      "The claim that under certain conditions, a diverse group of problem-solvers can outperform a more individually able but more similar group.",
  },
  {
    term: "Coverage of the Solution Space",
    definition:
      "The idea that diverse perspectives and heuristics allow a group to explore more of the landscape.",
  },
  {
    term: "Cognitive Diversity",
    definition:
      "Differences in how people see problems and the methods they use to solve them.",
  },
  {
    term: "Homogeneous Group",
    definition:
      "A group whose members think similarly, often causing them to search the same parts of the problem space.",
  },
  {
    term: "Heterogeneous Group",
    definition:
      "A group whose members bring different perspectives and heuristics, often improving search coverage on hard problems.",
  },
  {
    term: "Why High Ability Is Not Always Enough",
    definition:
      "Very smart people who think in similar ways can still get trapped on the same local optimum.",
  },
  {
    term: "Map and Search Rule",
    definition:
      "A simple way to remember the course idea: perspective is the map, heuristic is the search rule.",
  },
  {
    term: "Problem Representation",
    definition:
      "How the problem is structured or described in the mind before any search begins.",
  },
  {
    term: "Trap of Similar Thinking",
    definition:
      "When a group shares the same perspective and heuristics, it often searches redundantly and misses better possibilities elsewhere.",
  },
  {
    term: "No Free Lunch Theorem",
    definition:
      "The idea that no single heuristic is best for all problems.",
  },
  {
    term: "Analogy",
    definition:
      "A heuristic that applies insights or structures from one domain to another.",
  },
  {
    term: "Do the Opposite",
    definition:
      "A heuristic that tests the opposite of conventional wisdom to see whether a better path appears.",
  },
  {
    term: "Changing Dimensions",
    definition:
      "A heuristic that looks at a feature or dimension that everyone else ignored.",
  },
  {
    term: "Big Rocks First",
    definition:
      "A heuristic that tackles the difficult or important parts first instead of leaving them until later.",
  },
];

const mcqBank = [
  {
    question: "In the course language, a perspective is best understood as:",
    options: ["A search rule", "A map of the problem", "A reward function", "A social identity only"],
    answer: 1,
    explanation:
      "The class phrase is that perspective is the map used to represent the problem.",
  },
  {
    question: "In the course language, a heuristic is best understood as:",
    options: ["A map", "A search rule", "A global optimum", "A personality dimension"],
    answer: 1,
    explanation:
      "The course phrase is that heuristic is the search rule used to move through the problem space.",
  },
  {
    question: "Which of the following is one of the five components of an information system?",
    options: ["Luck", "Hardware", "Charisma", "Hierarchy"],
    answer: 1,
    explanation:
      "The module includes hardware, software, people, processes, and data as information-system components.",
  },
  {
    question: "Which set correctly lists the five components of an information system?",
    options: [
      "Hardware, software, people, processes, data",
      "Goals, rewards, teams, budgets, culture",
      "Markets, hierarchies, democracies, communities, algorithms",
      "Skill, effort, feedback, identity, trust",
    ],
    answer: 0,
    explanation:
      "That is the full five-part list given in the notes.",
  },
  {
    question: "A rugged landscape is a problem space with:",
    options: ["One obvious best answer", "Many peaks and valleys", "No possible solutions", "Only random outcomes"],
    answer: 1,
    explanation:
      "Rugged landscapes have many peaks and valleys, which makes search difficult.",
  },
  {
    question: "A local optimum is:",
    options: ["The best overall solution", "A nearby peak that is not globally best", "A search rule", "A type of team"],
    answer: 1,
    explanation:
      "A local optimum is better than nearby alternatives but not necessarily the best overall solution.",
  },
  {
    question: "A global optimum is:",
    options: ["A mediocre nearby option", "The best overall solution in the full landscape", "A method of delegation", "A personality score"],
    answer: 1,
    explanation:
      "The global optimum is the highest peak in the whole landscape.",
  },
  {
    question: "Why can highly able but similar people still perform poorly on hard problems?",
    options: ["Because ability never matters", "Because they may search the same region and get stuck on the same local optimum", "Because groups should avoid communication", "Because landscapes are always flat"],
    answer: 1,
    explanation:
      "The notes emphasize that similarity can make search redundant even among highly capable people.",
  },
  {
    question: "What is the main argument behind the diversity trumps ability idea?",
    options: ["Similarity is always best", "Different perspectives and heuristics can cover more of the solution space", "Ability never matters", "Only random guessing works"],
    answer: 1,
    explanation:
      "The point is that diverse groups can search more of the landscape and avoid redundancy.",
  },
  {
    question: "Coverage of the solution space matters because:",
    options: ["It helps groups explore more possibilities", "It eliminates all disagreement", "It removes the need for skill", "It guarantees instant success"],
    answer: 0,
    explanation:
      "Broader coverage means the group is less likely to miss a better solution elsewhere in the landscape.",
  },
  {
    question: "A homogeneous group is most likely to have what weakness?",
    options: ["Too much diversity", "Redundant search and shared blind spots", "Too many unrelated heuristics", "No ability at all"],
    answer: 1,
    explanation:
      "If everyone sees and searches in the same way, they may miss better solutions outside that shared path.",
  },
  {
    question: "A heterogeneous group is valuable on hard problems because it often brings:",
    options: ["Only conflict", "Different perspectives and search rules", "No structure", "Only individual genius"],
    answer: 1,
    explanation:
      "Different perspectives and heuristics help the group search more broadly.",
  },
  {
    question: "What is a perspective–heuristic pair?",
    options: ["A map plus a search rule", "A team plus a leader", "A goal plus a budget", "A value plus a norm"],
    answer: 0,
    explanation:
      "The idea is that good problem solving depends on both how the problem is represented and how it is searched.",
  },
  {
    question: "What is the search space?",
    options: ["Only the best answers", "The range of all possible candidate solutions", "A social network", "A formal org chart"],
    answer: 1,
    explanation:
      "The search space is the set of candidate solutions a problem-solver could explore.",
  },
  {
    question: "Why does the way a problem is represented matter?",
    options: ["Because representation shapes what solutions become visible", "Because representation is irrelevant", "Because heuristics always stay the same", "Because only ability matters"],
    answer: 0,
    explanation:
      "A different map can reveal a different set of possible paths and solutions.",
  },
  {
    question: "Which statement best fits the module's core idea?",
    options: ["The smartest identical group always wins", "Different minds can outperform identical minds by exploring different parts of the landscape", "Groups should always avoid diversity", "Only one heuristic is ever needed"],
    answer: 1,
    explanation:
      "The module emphasizes the power of cognitive diversity on difficult problems.",
  },
  {
    question: "Why do local optima matter so much in this module?",
    options: ["They show how groups can get stuck on pretty good but suboptimal answers", "They prove all groups fail", "They make search unnecessary", "They eliminate the need for heuristics"],
    answer: 0,
    explanation:
      "The danger is getting trapped on a decent solution while a better one exists elsewhere.",
  },
  {
    question: "A trap of similar thinking occurs when:",
    options: ["People bring different heuristics", "People use the same map and search rule repeatedly", "People use probabilities", "People consider multiple representations"],
    answer: 1,
    explanation:
      "Shared perspectives and heuristics can create redundant search and missed opportunities.",
  },
  {
    question: "What is one reason cognitive diversity can be difficult but valuable?",
    options: ["It can create friction while also improving exploration of hard problems", "It always slows everything with no benefit", "It removes all ability differences", "It eliminates decision-making"],
    answer: 0,
    explanation:
      "The value of diversity often comes with tension, but that tension can produce better search coverage.",
  },
  {
    question: "What does the No Free Lunch Theorem say?",
    options: [
      "One heuristic is best for every problem",
      "No single heuristic is best for all problems",
      "All heuristics are equally useless",
      "Only experts can solve hard problems",
    ],
    answer: 1,
    explanation:
      "The theorem says no single method dominates across every possible problem.",
  },
  {
    question: "What is Analogy as a heuristic?",
    options: [
      "Applying one domain to another",
      "Avoiding all comparison",
      "Choosing the first answer",
      "Ignoring unfamiliar contexts",
    ],
    answer: 0,
    explanation:
      "Analogy borrows structure or insight from one domain and applies it elsewhere.",
  },
  {
    question: "What does 'Do the Opposite' mean as a heuristic?",
    options: [
      "Test the opposite of conventional wisdom",
      "Always reject all evidence",
      "Reverse the grading scale",
      "Avoid problem solving entirely",
    ],
    answer: 0,
    explanation:
      "This heuristic checks whether a better path appears when the default assumption is flipped.",
  },
  {
    question: "What is meant by changing dimensions?",
    options: [
      "Ignoring every feature",
      "Looking at a feature everyone else ignored",
      "Using only the most common variable",
      "Avoiding reframing the problem",
    ],
    answer: 1,
    explanation:
      "Changing dimensions means seeing the problem along a feature others overlooked.",
  },
  {
    question: "What does Big Rocks First suggest?",
    options: [
      "Do the easy parts first",
      "Get the difficult or important parts done first",
      "Avoid priorities",
      "Use only one heuristic forever",
    ],
    answer: 1,
    explanation:
      "Big Rocks First means handling the major difficult elements before smaller details crowd them out.",
  },
];
const matchingBank = [
  {
    term: "Perspective",
    options: [
      "A map of the problem",
      "A search rule",
      "A coalition structure",
      "A feedback style",
    ],
    answer: "A map of the problem",
  },
  {
    term: "Heuristic",
    options: [
      "A search rule",
      "A global optimum",
      "A personality trait",
      "A cultural value",
    ],
    answer: "A search rule",
  },
  {
    term: "Rugged Landscape",
    options: [
      "A problem space with many peaks and valleys",
      "A flat easy search space",
      "A hierarchy chart",
      "A negotiation framework",
    ],
    answer: "A problem space with many peaks and valleys",
  },
  {
    term: "Local Optimum",
    options: [
      "A nearby peak that is not globally best",
      "The best overall solution",
      "A forecasting mistake",
      "A norm enforcement rule",
    ],
    answer: "A nearby peak that is not globally best",
  },
  {
    term: "Global Optimum",
    options: [
      "The best overall solution",
      "A local trap",
      "A search rule",
      "A group identity",
    ],
    answer: "The best overall solution",
  },
  {
    term: "No Free Lunch Theorem",
    options: [
      "No single heuristic is best for all problems",
      "One heuristic beats all others",
      "All heuristics are identical in every context",
      "Only experts use heuristics",
    ],
    answer: "No single heuristic is best for all problems",
  },
  {
    term: "Analogy",
    options: [
      "Applying one domain to another",
      "Ignoring all comparison",
      "Doing the task randomly",
      "Reducing team diversity",
    ],
    answer: "Applying one domain to another",
  },
  {
    term: "Big Rocks First",
    options: [
      "Getting difficult or important parts done first",
      "Doing only the easiest tasks first",
      "Ignoring priorities",
      "Choosing the most popular answer",
    ],
    answer: "Getting difficult or important parts done first",
  },
];
const fillBlankBank = [
  { prompt: "In the course language, perspective is the _____.", answer: "map" },
  { prompt: "In the course language, heuristic is the search _____.", answer: "rule" },
  { prompt: "A problem space with many peaks and valleys is a _____ landscape.", answer: "rugged" },
  { prompt: "A nearby peak that is not best overall is a local _____.", answer: "optimum" },
  { prompt: "The best overall solution in the whole landscape is the _____ optimum.", answer: "global" },
  { prompt: "The range of possible candidate solutions is the search _____.", answer: "space" },
  { prompt: "Different ways of seeing and solving problems are forms of cognitive _____.", answer: "diversity" },
  { prompt: "Very similar high-ability people can still get trapped on the same local _____.", answer: "optimum" },
  { prompt: "A group with different perspectives and heuristics is more _____.", answer: "heterogeneous" },
  { prompt: "A group that searches redundantly because it thinks alike is more _____.", answer: "homogeneous" },
  { prompt: "The theorem saying diverse problem-solvers can outperform similar high-ability groups is diversity trumps _____.", answer: "ability" },
  { prompt: "The five components of an information system include hardware, software, people, processes, and _____.", answer: "data" },
  { prompt: "The idea that no single heuristic is best for all problems is the No Free Lunch _____.", answer: "Theorem" },
  { prompt: "Applying one domain to another is the heuristic of _____.", answer: "analogy" },
  { prompt: "Testing the opposite of conventional wisdom is called do the _____.", answer: "opposite" },
  { prompt: "Looking at a feature everyone else ignored is changing _____.", answer: "dimensions" },
  { prompt: "Doing the difficult or important parts first is called big rocks _____.", answer: "first" },
];
export default function MO302Module9InformationSystemsReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 9 — Information Systems, Heuristics, and Rugged Landscapes</h1>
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
          <MajorConceptsPanel moduleNumber={9} />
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
