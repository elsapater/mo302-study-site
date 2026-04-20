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
    term: "Social Network",
    definition:
      "A pattern of relationships and ties that emerges as individuals make connections to one another.",
  },
  {
    term: "Random Networks",
    definition:
      "A baseline network form in which edges are formed randomly; the clustering coefficient equals the probability of a random edge, and Monte Carlo methods can be used to test its behavior.",
  },
  {
    term: "Geographic Networks",
    definition:
      "Networks in which nodes mostly connect to nearby neighbors, often producing low degree, high average path length, and circular or checkerboard structure.",
  },
  {
    term: "Power-Law Networks",
    definition:
      "Long-tail networks in which a few nodes have many connections and many nodes have few; robust to random failures but vulnerable when highly connected hubs are removed.",
  },
  {
    term: "Small-World Networks",
    definition:
      "Networks with dense local clusters connected by occasional long-distance ties, producing strong clustering with short paths.",
  },
  {
    term: "Planned Networks",
    definition:
      "Networks deliberately designed or optimized for a purpose, such as supply chains.",
  },
  {
    term: "Emergent Networks",
    definition:
      "Networks that grow from many local choices rather than central design, such as friendships or the World Wide Web.",
  },
  {
    term: "Preferential Attachment",
    definition:
      "The tendency of new nodes to connect to already well-connected nodes, helping create power-law networks.",
  },
  {
    term: "Friendship Paradox",
    definition:
      "The idea that, on average, your friends have more friends than you do because highly connected people appear in more friendship lists.",
  },
  {
    term: "Quantitative Nuance",
    definition:
      "A reminder that averages can behave strangely in networks; for example, Facebook average friends may be around 200 while your friends' average can be much higher, such as 600.",
  },
  {
    term: "6 Degrees of Separation",
    definition:
      "The idea that most people can be connected through short chains of social ties, often associated with Milgram-style findings.",
  },
  {
    term: "Strength of Weak Ties",
    definition:
      "Weak ties are especially useful for spreading information and opportunities because they connect people to less redundant circles.",
  },
  {
    term: "Structural Hole",
    definition:
      "A gap between otherwise disconnected people or groups that can be bridged by one actor.",
  },
  {
    term: "Clustering Coefficient",
    definition:
      "A measure of how interconnected a node's neighbors are with one another.",
  },
  {
    term: "Average Path Length",
    definition:
      "The average number of steps needed to connect one node to another across a network.",
  },
  {
    term: "Power Grid Example",
    definition:
      "The power grid illustrates an optimization failure: maximizing efficiency by avoiding 'redundant' ties can reduce robustness because there are too few alternative paths when a node fails.",
  },
  {
    term: "High-Quality Connections",
    definition:
      "Relationships built across space, boundaries, industries, and identity groups instead of only with familiar or nearby people.",
  },
  {
    term: "Rainmaker Network",
    definition:
      "A network that combines trust and support with nonredundant information, innovation, influence, and informal power by filling structural holes.",
  },
  {
    term: "Self-Similarity Principle",
    definition:
      "The tendency to form ties with people who have similar backgrounds, training, or experience.",
  },
  {
    term: "Proximity Principle",
    definition:
      "The tendency to form ties with people who are in the same departments, units, teams, or physical spaces.",
  },
];

const mcqBank = [

  {

    question: "What happens as individuals make ties to one another?",

    options: [

      "Nothing broader changes",

      "A social network emerges",

      "Hierarchy disappears",

      "Only culture changes",

    ],

    answer: 1,

    explanation:

      "The module begins from the idea that individual connections accumulate into a broader network structure.",

  },

  {

    question: "Random networks are best understood as:",

    options: [

      "A baseline network where ties form randomly",

      "A network optimized by managers",

      "A network with only geographic ties",

      "A network with no clustering by definition",

    ],

    answer: 0,

    explanation:

      "Random networks are the baseline case for comparison in network analysis.",

  },

  {

    question: "What does the clustering coefficient measure?",

    options: [

      "How rich a node is",

      "How interconnected a node's neighbors are",

      "How many weak ties exist globally",

      "How far a node sits from headquarters",

    ],

    answer: 1,

    explanation:

      "Clustering coefficient measures local density among a node's neighbors.",

  },

  {

    question: "Geographic networks usually have which pattern?",

    options: [

      "Low degree and high average path length",

      "Very high degree and zero clustering",

      "No local structure at all",

      "Only hub-to-hub links",

    ],

    answer: 0,

    explanation:

      "Because nodes connect mainly to nearby neighbors, geographic networks tend to have lower degree and longer paths.",

  },

  {

    question: "A power-law network is characterized by:",

    options: [

      "Perfect equality in number of ties",

      "A few highly connected hubs and many low-degree nodes",

      "Only local neighbor ties",

      "No vulnerability to hub removal",

    ],

    answer: 1,

    explanation:

      "Power-law networks have a long-tail degree distribution.",

  },

  {

    question: "Why are power-law networks robust to random failure?",

    options: [

      "Because all nodes are equally important",

      "Because random failures are unlikely to hit the few major hubs",

      "Because they have no hubs",

      "Because clustering is always maximal",

    ],

    answer: 1,

    explanation:

      "Most random failures strike low-degree nodes rather than the critical hubs.",

  },

  {

    question: "Why are power-law networks vulnerable to targeted attack?",

    options: [

      "Because removing highly connected hubs can fragment the network",

      "Because weak ties are too strong",

      "Because all nodes are redundant",

      "Because only random networks can fail",

    ],

    answer: 0,

    explanation:

      "Removing the hubs can break apart the overall system.",

  },

  {

    question: "A small-world network combines:",

    options: [

      "Only dense local ties and no distant links",

      "Local clusters plus a few long-distance ties",

      "Pure hierarchy and no clusters",

      "Only market-like exchange",

    ],

    answer: 1,

    explanation:

      "Small-world networks combine clustering with shortcuts.",

  },

  {

    question: "What is the difference between planned and emergent networks?",

    options: [

      "Planned networks are designed; emergent networks arise from many local choices",

      "Planned networks are always worse",

      "Emergent networks have no ties",

      "They are the same thing",

    ],

    answer: 0,

    explanation:

      "Planned networks are intentionally designed, while emergent networks arise from decentralized decisions.",

  },

  {

    question: "Preferential attachment means:",

    options: [

      "New nodes prefer weak ties only",

      "New nodes are more likely to connect to already well-connected nodes",

      "All nodes connect randomly",

      "Nodes connect only by geography",

    ],

    answer: 1,

    explanation:

      "This process helps create hub-heavy power-law networks.",

  },

  {

    question: "What is the friendship paradox?",

    options: [

      "Your friends dislike you on average",

      "Your friends have more friends than you do on average",

      "Only weak ties matter",

      "No one can estimate degree",

    ],

    answer: 1,

    explanation:

      "Highly connected people appear in more friendship lists, which skews the average upward.",

  },

  {

    question: "The strength of weak ties idea says weak ties are valuable because they:",

    options: [

      "Create only emotional support",

      "Spread nonredundant information and opportunities",

      "Always have more trust than close ties",

      "Remove all structural holes",

    ],

    answer: 1,

    explanation:

      "Weak ties often connect you to circles that your close ties do not already cover.",

  },

  {

    question: "A structural hole gives advantage to someone who:",

    options: [

      "Sits in the densest clique only",

      "Bridges disconnected groups",

      "Has no ties",

      "Avoids weak ties",

    ],

    answer: 1,

    explanation:

      "Bridging structural holes creates information and influence advantages.",

  },

  {

    question: "What does the power grid example illustrate?",

    options: [

      "That efficiency and robustness are always the same",

      "That optimizing for efficiency can reduce robustness",

      "That redundancy is always wasteful",

      "That networks should never be planned",

    ],

    answer: 1,

    explanation:

      "Avoiding 'redundant' ties can increase efficiency while making a system brittle.",

  },

  {

    question: "What is a good networking lesson from the module?",

    options: [

      "Build only ties to people like you nearby",

      "Build high-quality connections across boundaries and identity groups",

      "Avoid weak ties",

      "Prefer only your own department",

    ],

    answer: 1,

    explanation:

      "The notes explicitly warn against self-similarity and proximity traps.",

  },

  {

    question: "The self-similarity principle is the tendency to:",

    options: [

      "Prefer ties to similar people",

      "Prefer ties to strangers only",

      "Prefer only high-status hubs",

      "Avoid all strong ties",

    ],

    answer: 0,

    explanation:

      "People often choose ties with similar backgrounds and experiences.",

  },

  {

    question: "The proximity principle is the tendency to:",

    options: [

      "Prefer ties that are physically or organizationally nearby",

      "Seek only long-distance ties",

      "Bridge every structural hole automatically",

      "Ignore existing teams",

    ],

    answer: 0,

    explanation:

      "People often form ties with those in the same departments, units, or spaces.",

  },

  {

    question: "A rainmaker network is valuable because it combines:",

    options: [

      "Only trust and no outside information",

      "Trust/support with nonredundant information and influence",

      "Only centralization",

      "Only geographically local ties",

    ],

    answer: 1,

    explanation:

      "The rainmaker idea combines cohesion with brokerage.",

  },

];

const matchingBank = [
  {
    term: "Random Networks",
    options: [
      "Baseline network with randomly formed ties",
      "A network optimized by managers",
      "Only local ties",
      "A supply chain design",
    ],
    answer: "Baseline network with randomly formed ties",
  },
  {
    term: "Power-Law Networks",
    options: [
      "Few hubs, many low-degree nodes",
      "Equal number of ties for everyone",
      "Only local clustering",
      "No vulnerability to hub removal",
    ],
    answer: "Few hubs, many low-degree nodes",
  },
  {
    term: "Small-World Networks",
    options: [
      "Clusters plus occasional long-distance ties",
      "Only geographic neighbors",
      "Only formal hierarchy",
      "No short paths",
    ],
    answer: "Clusters plus occasional long-distance ties",
  },
  {
    term: "Preferential Attachment",
    options: [
      "New nodes connect to already well-connected nodes",
      "Nodes prefer isolation",
      "Nodes connect only by proximity",
      "All ties are random forever",
    ],
    answer: "New nodes connect to already well-connected nodes",
  },
  {
    term: "Friendship Paradox",
    options: [
      "Your friends have more friends than you do on average",
      "Friends always think alike",
      "Weak ties are stronger than strong ties",
      "All networks are unfair",
    ],
    answer: "Your friends have more friends than you do on average",
  },
  {
    term: "Structural Hole",
    options: [
      "Gap between groups that a bridge can exploit",
      "Dense clique with no outside ties",
      "A project delay",
      "A team conflict norm",
    ],
    answer: "Gap between groups that a bridge can exploit",
  },
  {
    term: "Strength of Weak Ties",
    options: [
      "Weak ties spread information and opportunity",
      "Weak ties have the most trust",
      "Weak ties reduce all uncertainty",
      "Weak ties are always unimportant",
    ],
    answer: "Weak ties spread information and opportunity",
  },
  {
    term: "Self-Similarity Principle",
    options: [
      "Choosing ties with similar backgrounds",
      "Choosing ties with strangers only",
      "Choosing only high-status hubs",
      "Choosing only remote ties",
    ],
    answer: "Choosing ties with similar backgrounds",
  },
];
const fillBlankBank = [
  { prompt: "A few hubs and many low-degree nodes describe a _____-law network.", answer: "power" },
  { prompt: "The idea that your friends have more friends than you do on average is the friendship _____.", answer: "paradox" },
  { prompt: "A gap between groups that a bridge can exploit is a structural _____.", answer: "hole" },
  { prompt: "Weak ties are strong partly because they spread nonredundant _____.", answer: "information" },
  { prompt: "New nodes attaching to already popular nodes is preferential _____.", answer: "attachment" },
  { prompt: "The tendency to choose ties with similar people is the self-_____ principle.", answer: "similarity" },
  { prompt: "The tendency to choose nearby ties is the _____ principle.", answer: "proximity" },
  { prompt: "The power grid example shows that optimizing for efficiency can reduce _____.", answer: "robustness" },
  { prompt: "Networks with local clusters and a few long-distance ties are _____-world networks.", answer: "small" },
  { prompt: "Networks designed intentionally for a purpose, like supply chains, are _____ networks.", answer: "planned" },
  { prompt: "Networks that grow from many local choices are _____ networks.", answer: "emergent" },
  { prompt: "The average number of steps between nodes is average path _____.", answer: "length" },
];

export default function MO302Module18NetworksReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 18 — Networks, Structural Holes, and the Friendship Paradox</h1>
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
          <MajorConceptsPanel moduleNumber={18} />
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
