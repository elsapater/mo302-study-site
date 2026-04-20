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
    term: "Network Activation",
    definition:
      "The process of actually reaching out to, using, and re-engaging people in your network rather than just having them exist on paper.",
  },
  {
    term: "Dormant Ties",
    definition:
      "Relationships from the past that are currently inactive but can still become useful and valuable when reactivated.",
  },
  {
    term: "Reactivated Tie",
    definition:
      "A dormant relationship that becomes active again through renewed contact.",
  },
  {
    term: "Social Capital",
    definition:
      "The value embedded in relationships, connections, reputation, and network position.",
  },
  {
    term: "Help-Seeking",
    definition:
      "Reaching out to others in your network for information, support, advice, introductions, or opportunities.",
  },
  {
    term: "Help-Giving",
    definition:
      "Providing support, information, or assistance to others, which can strengthen relationships and build social capital over time.",
  },
  {
    term: "Dormant Ties Advantage",
    definition:
      "The idea that old inactive contacts can be especially useful because they often bring nonredundant information from outside your current circle.",
  },
  {
    term: "Nonredundant Information",
    definition:
      "Useful information that is new to you because it comes from outside your immediate overlapping circle.",
  },
  {
    term: "Active Network",
    definition:
      "The portion of your network you are currently in contact with and actually drawing on.",
  },
  {
    term: "Potential Network",
    definition:
      "The broader set of people you know or could reconnect with, even if you are not in active contact now.",
  },
  {
    term: "Tie Maintenance",
    definition:
      "The ongoing work of keeping relationships alive through periodic contact, reciprocity, and continued relevance.",
  },
  {
    term: "Reciprocity in Networks",
    definition:
      "The norm that relationships strengthen when people both give and receive support rather than treating contacts as one-way vending machines.",
  },
  {
    term: "Networking Misconception",
    definition:
      "The mistaken belief that networking is only self-serving extraction rather than mutual value creation and relationship maintenance.",
  },
  {
    term: "Weak Tie Value",
    definition:
      "The benefit that more distant or less frequently used connections can provide because they often connect you to different information and opportunities.",
  },
  {
    term: "Latent Opportunity",
    definition:
      "An opportunity that exists in your network but only becomes available when a relationship is activated.",
  },
  {
    term: "Relational Investment",
    definition:
      "The time and effort spent building and sustaining relationships before you urgently need them.",
  },
  {
    term: "Asking Well",
    definition:
      "Making a clear, respectful, specific request that makes it easier for the other person to help.",
  },
  {
    term: "Network Utility",
    definition:
      "A network matters not just because it exists, but because it can actually be activated and used productively.",
  },
];

const mcqBank = [
  {
    question: "What is the main idea of network activation?",
    options: [
      "Having a long contact list is enough",
      "A network creates value when people are actually contacted and engaged",
      "Dormant ties are useless",
      "Only close friends matter",
    ],
    answer: 1,
    explanation:
      "The module's main point is that a network only helps when it is activated rather than left sitting there like decorative wallpaper.",
  },
  {
    question: "Dormant ties are best described as:",
    options: [
      "Broken relationships that can never help again",
      "Older inactive relationships that can still become useful when reactivated",
      "Only family members",
      "The same thing as strong ties",
    ],
    answer: 1,
    explanation:
      "Dormant ties are inactive relationships from the past that can still provide value when reactivated.",
  },
  {
    question: "Why can dormant ties be surprisingly valuable?",
    options: [
      "They always trust you more than current contacts",
      "They often provide nonredundant information from outside your current circle",
      "They remove all social risk",
      "They guarantee jobs automatically",
    ],
    answer: 1,
    explanation:
      "Because dormant ties often sit outside your current day-to-day circle, they can bring newer and less redundant information.",
  },
  {
    question: "Social capital refers to:",
    options: [
      "The value embedded in relationships and network position",
      "Cash stored in a social fund",
      "Only popularity",
      "A fixed salary bonus",
    ],
    answer: 0,
    explanation:
      "Social capital is the value contained in your relationships, reputation, and position in a network.",
  },
  {
    question: "A key lesson of the module is that a network is only useful when it is:",
    options: ["Large", "Activated", "Dense", "Hidden"],
    answer: 1,
    explanation:
      "Potential contacts do less for you unless they are actually activated.",
  },
  {
    question: "What is help-seeking in this module?",
    options: [
      "A sign of weakness that should be avoided",
      "Reaching out for information, support, advice, or introductions",
      "Only asking for money",
      "A form of hierarchy",
    ],
    answer: 1,
    explanation:
      "Help-seeking means making use of your network for support, information, and opportunity.",
  },
  {
    question: "What is help-giving important for?",
    options: [
      "It builds reciprocity and strengthens relationships over time",
      "It makes your network smaller",
      "It removes all future obligations",
      "It only matters in families",
    ],
    answer: 0,
    explanation:
      "Giving help creates goodwill and builds social capital rather than treating networking as pure extraction.",
  },
  {
    question: "What is one major networking misconception discussed here?",
    options: [
      "Networking is only self-serving extraction",
      "Networking depends on relationships",
      "Dormant ties exist",
      "Help can be mutual",
    ],
    answer: 0,
    explanation:
      "The module pushes back on the cynical idea that networking is just using people rather than building mutual value.",
  },
  {
    question: "What does nonredundant information mean?",
    options: [
      "Information everyone in your circle already knows",
      "New information coming from outside your immediate overlapping circle",
      "Only emotional information",
      "A formal job title",
    ],
    answer: 1,
    explanation:
      "Nonredundant information matters because it expands what you know instead of repeating the same local gossip loop.",
  },
  {
    question: "Why can weak or distant ties matter a lot?",
    options: [
      "They often connect you to different circles and opportunities",
      "They are always more loyal than close ties",
      "They eliminate the need for effort",
      "They make social capital irrelevant",
    ],
    answer: 0,
    explanation:
      "Weak or distant ties are often valuable because they connect you to other parts of the network.",
  },
  {
    question: "What is tie maintenance?",
    options: [
      "The work of keeping relationships alive over time",
      "Deleting old contacts",
      "Only following up after asking for a job",
      "A form of cluster analysis",
    ],
    answer: 0,
    explanation:
      "Tie maintenance means periodic contact and relational investment so the connection stays real.",
  },
  {
    question: "What is the difference between an active network and a potential network?",
    options: [
      "There is no difference",
      "The active network is who you currently engage; the potential network includes people you could reconnect with",
      "The active network is only family",
      "The potential network is only strangers",
    ],
    answer: 1,
    explanation:
      "The active network is current and live, while the potential network includes inactive but reconnectable ties.",
  },
  {
    question: "Why is asking well important?",
    options: [
      "Because clear, respectful, specific requests make help easier",
      "Because vague requests create less work",
      "Because people prefer confusion",
      "Because all requests should be broad and undefined",
    ],
    answer: 0,
    explanation:
      "Good asks lower friction and make it easier for other people to respond helpfully.",
  },
  {
    question: "Latent opportunities in a network become visible when:",
    options: [
      "You ignore the network",
      "Relationships are activated or reactivated",
      "You stop maintaining ties",
      "You remove all weak ties",
    ],
    answer: 1,
    explanation:
      "Many opportunities sit quietly in a network until someone actually reaches out.",
  },
  {
    question: "What does reciprocity mean in networking?",
    options: [
      "Relationships work better when support flows both ways",
      "You should only ask and never give",
      "Only high-status people deserve help",
      "Every tie should be equal in strength",
    ],
    answer: 0,
    explanation:
      "Reciprocity strengthens relationships because people are more likely to help when the relationship is mutual rather than extractive.",
  },
  {
    question: "What is relational investment?",
    options: [
      "Spending time and effort building relationships before you urgently need them",
      "Buying expensive gifts for every contact",
      "Only talking to useful people",
      "A type of job market bid",
    ],
    answer: 0,
    explanation:
      "Relational investment is the patient work that makes future activation much easier and more natural.",
  },
  {
    question: "One central lesson of Module 19 is:",
    options: [
      "A network matters because of how many names you collect",
      "Networks create value when relationships are activated, maintained, and used well",
      "Only current close ties matter",
      "Dormant ties are mostly wasted space",
    ],
    answer: 1,
    explanation:
      "The big idea is not just having a network, but actually activating and sustaining it intelligently.",
  },
];

const matchingBank = [
  {
    term: "Dormant Ties",
    options: [
      "Old inactive relationships that can still be useful",
      "Only strong daily ties",
      "Contacts that should be deleted",
      "A formal reporting structure",
    ],
    answer: "Old inactive relationships that can still be useful",
  },
  {
    term: "Social Capital",
    options: [
      "Value embedded in relationships and network position",
      "Only money earned from friends",
      "A score on a scree plot",
      "A feedback method",
    ],
    answer: "Value embedded in relationships and network position",
  },
  {
    term: "Help-Giving",
    options: [
      "Providing support that builds relationships over time",
      "Only asking others for things",
      "Avoiding reciprocity",
      "A weak tie problem",
    ],
    answer: "Providing support that builds relationships over time",
  },
  {
    term: "Help-Seeking",
    options: [
      "Reaching out for advice, support, information, or introductions",
      "Refusing all assistance",
      "Deleting inactive contacts",
      "Only sending resumes blindly",
    ],
    answer: "Reaching out for advice, support, information, or introductions",
  },
  {
    term: "Tie Maintenance",
    options: [
      "Keeping relationships alive over time",
      "Turning every tie into a strong tie instantly",
      "Ending unhelpful conversations only",
      "Measuring clustering coefficient",
    ],
    answer: "Keeping relationships alive over time",
  },
  {
    term: "Nonredundant Information",
    options: [
      "New information from outside your immediate overlapping circle",
      "Information everyone already has",
      "Only emotional reactions",
      "A form of hierarchy",
    ],
    answer: "New information from outside your immediate overlapping circle",
  },
  {
    term: "Reciprocity in Networks",
    options: [
      "Relationships strengthen when support goes both ways",
      "Only one side should benefit",
      "The same as formal authority",
      "A project management cycle",
    ],
    answer: "Relationships strengthen when support goes both ways",
  },
  {
    term: "Relational Investment",
    options: [
      "Building relationships before you urgently need them",
      "Only asking for favors during emergencies",
      "Replacing all strong ties with weak ties",
      "A budgeting system",
    ],
    answer: "Building relationships before you urgently need them",
  },
];

const fillBlankBank = [
  { prompt: "Old inactive relationships that may still be valuable are _____ ties.", answer: "dormant" },
  { prompt: "The value embedded in relationships is social _____.", answer: "capital" },
  { prompt: "Actually reaching out to your network is network _____.", answer: "activation" },
  { prompt: "Providing support to others is help-_____.", answer: "giving" },
  { prompt: "Reaching out for support or advice is help-_____.", answer: "seeking" },
  { prompt: "New information from outside your usual overlapping circle is _____ information.", answer: "nonredundant" },
  { prompt: "The currently used part of your network is your _____ network.", answer: "active" },
  { prompt: "The broader set of people you could reconnect with is your _____ network.", answer: "potential" },
  { prompt: "Keeping relationships alive over time is tie _____.", answer: "maintenance" },
  { prompt: "Support flowing both ways in relationships reflects _____.", answer: "reciprocity" },
  { prompt: "A good request should be clear, respectful, and _____.", answer: "specific" },
  { prompt: "Time and effort spent building relationships before you need them is relational _____.", answer: "investment" },
];

export default function MO302Module19ActivatingNetworksReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 19 — Activating and Reactivating Networks</h1>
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
          <MajorConceptsPanel moduleNumber={19} />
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
