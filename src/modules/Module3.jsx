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
    term: "Culture",
    definition:
      "A shared system of meanings, knowledge, norms, and practices that distinguishes one group from another.",
  },
  {
    term: "Habitus",
    definition:
      "Dispositions, behaviors, and practices that feel natural to people because they are socially transmitted, even if they are not explicitly taught.",
  },
  {
    term: "Cultural Determinism",
    definition:
      "The idea that the values and ideas people learn from society strongly shape human behavior and outlook.",
  },
  {
    term: "Cultural Relativism",
    definition:
      "The view that different cultures think and behave differently, and no culture is inherently superior or inferior to another.",
  },
  {
    term: "Ethnocentrism",
    definition:
      "The belief that one's own culture is superior to others, often leading people to misjudge or misunderstand different environments.",
  },
  {
    term: "Tight Culture",
    definition:
      "A culture with strong social norms and low tolerance for deviance.",
  },
  {
    term: "Loose Culture",
    definition:
      "A culture with weaker social norms and greater tolerance for deviance.",
  },
  {
    term: "Tight vs Loose Framework",
    definition:
      "A framework for understanding cultures based on the strength of norms and how much deviation is tolerated.",
  },
  {
    term: "Hot vs Cold Cultures",
    definition:
      "Levi-Strauss's contrast between more flexible, improvisational cultures and more formal, structured cultures.",
  },
  {
    term: "Inglehart Dimensions",
    definition:
      "A framework contrasting secular-rational vs traditional values and individualist vs collectivist tendencies using World Values Survey data.",
  },
  {
    term: "Markus-Kitayama Model",
    definition:
      "A framework distinguishing more individualistic cultures from more collectivistic ones.",
  },
  {
    term: "Trust and Economy",
    definition:
      "The idea that economic activity depends heavily on mutual confidence, since many transactions require trust.",
  },
  {
    term: "The Ketchup Question",
    definition:
      "A simple everyday question used to reveal coordination habits, assumptions, and cultural tendencies.",
  },
  {
    term: "There is no Great Blue Heron",
    definition:
      "A reminder that even if cultural patterns exist, no two individuals are exactly the same and categories should not erase individuality.",
  },
];

const mcqBank = [
  {
    question: "What is the broad point of studying culture in this module?",
    options: [
      "Culture does not affect behavior",
      "Culture shapes shared knowledge, coordination, and behavior",
      "Culture only matters in religion",
      "Culture is the same thing as personality",
    ],
    answer: 1,
    explanation:
      "The module treats culture as a shared system that shapes behavior, knowledge, trust, and coordination.",
  },
  {
    question: "Habitus refers to:",
    options: [
      "A fixed biological instinct",
      "Dispositions and practices that feel natural because they are socially transmitted",
      "A formal written law",
      "A random individual preference",
    ],
    answer: 1,
    explanation:
      "Habitus captures socially transmitted behaviors that feel natural even when they are not explicitly taught.",
  },
  {
    question: "Cultural relativism argues that:",
    options: [
      "One culture is naturally superior",
      "Different cultures vary, but no culture is inherently superior or inferior",
      "All cultures are identical",
      "Culture should be ignored in global business",
    ],
    answer: 1,
    explanation:
      "Cultural relativism rejects ranking cultures as inherently better or worse.",
  },
  {
    question: "Ethnocentrism means:",
    options: [
      "Treating all cultures as equal",
      "Believing your own culture is superior",
      "Being open to many customs",
      "Ignoring all norms",
    ],
    answer: 1,
    explanation:
      "Ethnocentrism is the belief that one's own culture is superior to others.",
  },
  {
    question: "A tight culture is best described as one with:",
    options: [
      "Weak norms and high tolerance for deviance",
      "Strong norms and low tolerance for deviance",
      "No social rules",
      "Only formal legal enforcement",
    ],
    answer: 1,
    explanation:
      "Tight cultures enforce norms more strongly and tolerate deviation less.",
  },
  {
    question: "A loose culture is best described as one with:",
    options: [
      "Strong norms and low tolerance for deviance",
      "Weak norms and greater tolerance for deviance",
      "No coordination at all",
      "Only one correct behavior",
    ],
    answer: 1,
    explanation:
      "Loose cultures have weaker norms and tolerate deviation more easily.",
  },
  {
    question: "Why does trust matter economically according to the notes?",
    options: [
      "Because most commercial transactions involve some trust",
      "Because trust eliminates all contracts",
      "Because trust makes culture irrelevant",
      "Because trust replaces government",
    ],
    answer: 0,
    explanation:
      "The module emphasizes that virtually every commercial transaction involves some element of trust.",
  },
  {
    question: "What is the purpose of the 'ketchup question'?",
    options: [
      "To measure IQ",
      "To reveal everyday coordination habits and cultural assumptions",
      "To identify personality types with certainty",
      "To test negotiation ability",
    ],
    answer: 1,
    explanation:
      "A simple question like where you keep ketchup can reveal patterns of coordination and assumptions shaped by culture.",
  },
  {
    question: "The phrase 'There is no Great Blue Heron' mainly reminds students that:",
    options: [
      "Culture does not exist",
      "Even within cultural groups, individuals are not all exactly the same",
      "Birds matter for trust",
      "Only genetics matter",
    ],
    answer: 1,
    explanation:
      "The point is to avoid overgeneralizing and remember that individuals differ even inside the same cultural pattern.",
  },
  {
    question: "What is a likely business risk of ethnocentrism?",
    options: [
      "It helps you understand foreign markets better",
      "It can make you ignore environmental and cultural differences",
      "It eliminates bias",
      "It guarantees negotiation success",
    ],
    answer: 1,
    explanation:
      "Ethnocentrism can make people misread other environments and apply the wrong assumptions in global business.",
  },
  {
    question: "The tight vs loose framework is mainly about:",
    options: [
      "The strength of social norms and tolerance for deviance",
      "A person's physical organization style",
      "IQ versus EQ",
      "Prices and competition",
    ],
    answer: 0,
    explanation:
      "This framework classifies cultures based on norm strength and tolerance for deviation.",
  },
  {
    question: "In the notes, 'hot' cultures are described as more:",
    options: ["Mechanical and rigid", "Flexible and improvisational", "Silent and individualist", "Algorithmic and fixed"],
    answer: 1,
    explanation:
      "Hot cultures were described as more flexible or improvisational.",
  },
  {
    question: "In the notes, 'cold' cultures are described as more:",
    options: ["Improvisational and spontaneous", "Mechanical and structured", "Trust-free", "Emotionally universal"],
    answer: 1,
    explanation:
      "Cold cultures were described as more formal, mechanical, and structured.",
  },
  {
    question: "What do the Inglehart dimensions help compare?",
    options: [
      "Secular-rational vs traditional values and individualist vs collectivist tendencies",
      "Only IQ levels",
      "Only firm size",
      "Only emotional intensity",
    ],
    answer: 0,
    explanation:
      "The Inglehart dimensions compare broader value patterns using large-scale survey data.",
  },
  {
    question: "The Markus-Kitayama model focuses on the contrast between:",
    options: ["Tight and loose cultures", "Individualistic and collectivistic orientations", "Hot and cold cultures", "Markets and hierarchies"],
    answer: 1,
    explanation:
      "The model highlights individualist versus collectivist cultural orientations.",
  },
  {
    question: "Why does this module matter for negotiation?",
    options: [
      "Because understanding cultural differences can improve negotiation success",
      "Because negotiation has nothing to do with culture",
      "Because culture only affects architecture",
      "Because negotiation should ignore viewpoints",
    ],
    answer: 0,
    explanation:
      "The notes say negotiation becomes more successful when people understand why viewpoints differ across cultures.",
  },
];

const matchingBank = [
  {
    term: "Habitus",
    options: [
      "Socially transmitted dispositions that feel natural",
      "A graph for factor retention",
      "A fixed rule system",
      "A negotiation fallback",
    ],
    answer: "Socially transmitted dispositions that feel natural",
  },
  {
    term: "Ethnocentrism",
    options: [
      "Believing your own culture is superior",
      "No culture is superior",
      "A loose culture",
      "A hot culture",
    ],
    answer: "Believing your own culture is superior",
  },
  {
    term: "Cultural Relativism",
    options: [
      "No culture is inherently superior or inferior",
      "Your own culture is the standard",
      "All people are identical",
      "A strong legal rule",
    ],
    answer: "No culture is inherently superior or inferior",
  },
  {
    term: "Tight vs Loose",
    options: [
      "Norm strength and tolerance for deviance",
      "Market structure and pricing",
      "IQ versus EQ",
      "A leadership theory",
    ],
    answer: "Norm strength and tolerance for deviance",
  },
  {
    term: "Hot vs Cold Cultures",
    options: [
      "Flexible versus structured cultural styles",
      "Happy versus sad emotional states",
      "Strong versus weak ties",
      "Fast versus slow forecasts",
    ],
    answer: "Flexible versus structured cultural styles",
  },
  {
    term: "Inglehart Dimensions",
    options: [
      "A values framework using survey data",
      "A project method",
      "A personality test only",
      "A feedback method",
    ],
    answer: "A values framework using survey data",
  },
  {
    term: "Markus-Kitayama Model",
    options: [
      "Individualistic versus collectivistic orientations",
      "Hot versus cold cultures",
      "Strong versus weak norms",
      "PCA versus regression",
    ],
    answer: "Individualistic versus collectivistic orientations",
  },
  {
    term: "Trust and Economy",
    options: [
      "Economic life depends heavily on mutual confidence",
      "Trust is irrelevant to transactions",
      "Culture replaces markets entirely",
      "Trust only matters in families",
    ],
    answer: "Economic life depends heavily on mutual confidence",
  },
];

const fillBlankBank = [
  { prompt: "Believing your own culture is superior is _____.", answer: "ethnocentrism" },
  { prompt: "The idea that no culture is inherently superior is cultural _____.", answer: "relativism" },
  { prompt: "A culture with strong norms and little tolerance for deviance is a _____ culture.", answer: "tight" },
  { prompt: "A culture with weaker norms and more tolerance for deviance is a _____ culture.", answer: "loose" },
  { prompt: "Bourdieu's term for socially transmitted dispositions that feel natural is _____.", answer: "habitus" },
  { prompt: "The contrast between individualistic and collectivistic orientations is captured by the _____-Kitayama model.", answer: "Markus" },
  { prompt: "A simple everyday question used to reveal cultural assumptions in class was the _____ question.", answer: "ketchup" },
  { prompt: "The phrase 'There is no Great Blue _____' reminds us not to overgeneralize individuals within a culture.", answer: "Heron" },
  { prompt: "The framework comparing secular-rational and traditional values is the _____ dimensions.", answer: "Inglehart" },
  { prompt: "Many transactions rely on mutual confidence, showing the importance of _____.", answer: "trust" },
];

export default function MO302Module3CultureReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 3 — Culture, Trust, and Tight vs Loose</h1>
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
          <MajorConceptsPanel moduleNumber={3} />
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
