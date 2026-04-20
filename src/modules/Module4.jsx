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
    term: "Emotion as Information",
    definition:
      "The idea that emotions are not just noise; they can provide useful signals about situations, people, and decisions.",
  },
  {
    term: "Paul Ekman",
    definition:
      "Researcher associated with the view that certain basic emotions have universal facial expressions across cultures.",
  },
  {
    term: "Basic Emotions",
    definition:
      "Core emotions often described as universally recognizable, such as anger, fear, sadness, happiness, disgust, and surprise.",
  },
  {
    term: "Lisa Feldman Barrett",
    definition:
      "Researcher associated with the view that emotions are more constructed and variable than a simple universal fixed list suggests.",
  },
  {
    term: "Emotion Construction",
    definition:
      "The idea that emotions are shaped by context, interpretation, and learned categories rather than always appearing as fixed universal packages.",
  },
  {
    term: "Theory of Mind",
    definition:
      "The ability to understand that other people can have beliefs, feelings, intentions, and perspectives different from your own.",
  },
  {
    term: "Reading the Mind in the Eyes Test",
    definition:
      "A task used to measure how well someone can infer emotion or mental state from a person's eyes.",
  },
  {
    term: "Emotional Intelligence",
    definition:
      "The ability to perceive emotions in others and regulate your own emotions effectively.",
  },
  {
    term: "Emotional Contagion",
    definition:
      "The spread of emotion from one person to another through interaction and social cues.",
  },
  {
    term: "OCEAN",
    definition:
      "The Big Five personality model: Openness, Conscientiousness, Extraversion, Agreeableness, and Neuroticism.",
  },
  {
    term: "Openness",
    definition:
      "The Big Five trait associated with curiosity, imagination, and preference for novelty.",
  },
  {
    term: "Conscientiousness",
    definition:
      "The Big Five trait associated with orderliness, discipline, responsibility, and reliability.",
  },
  {
    term: "Extraversion",
    definition:
      "The Big Five trait associated with sociability, energy, and outgoing behavior.",
  },
  {
    term: "Agreeableness",
    definition:
      "The Big Five trait associated with warmth, trust, cooperation, and compassion.",
  },
  {
    term: "Neuroticism",
    definition:
      "The Big Five trait associated with emotional instability, anxiety, and negative emotional reactivity.",
  },
  {
    term: "Big Five vs MBTI",
    definition:
      "The Big Five is more research-backed and dimensional, while Myers-Briggs is more categorical and often criticized as oversimplified.",
  },
  {
    term: "Barnum Effect",
    definition:
      "The tendency for people to accept broad, vague personality descriptions as if they are uniquely accurate for them.",
  },
  {
    term: "Personality Measurement",
    definition:
      "The attempt to capture stable behavioral tendencies with dimensions or categories, while recognizing limits and oversimplification.",
  },
];

const mcqBank = [
  {
    question: "What does the phrase 'emotion is information' mean in this module?",
    options: [
      "Emotion should be ignored in decision-making",
      "Emotion can provide useful signals about people and situations",
      "Emotion only matters in private life",
      "Emotion is always irrational noise",
    ],
    answer: 1,
    explanation:
      "The module's main point is that emotion is not just interference; it can contain useful information.",
  },
  {
    question: "Paul Ekman is most associated with the idea that:",
    options: [
      "All emotions are completely socially invented",
      "Certain basic emotions have universal expressions",
      "Personality tests are always invalid",
      "Theory of Mind is unrelated to emotion",
    ],
    answer: 1,
    explanation:
      "Ekman is associated with the universal-basic-emotions view.",
  },
  {
    question: "Lisa Feldman Barrett is most associated with which view?",
    options: [
      "Emotions are fixed packages with identical expressions everywhere",
      "Emotions are more constructed and context-dependent",
      "Only six emotions exist",
      "Emotion is biologically meaningless",
    ],
    answer: 1,
    explanation:
      "Barrett's work emphasizes emotional construction and context.",
  },
  {
    question: "Theory of Mind is the ability to:",
    options: [
      "Predict stock prices",
      "Understand that others have different mental states",
      "Remove all bias from decisions",
      "Ignore emotions in social situations",
    ],
    answer: 1,
    explanation:
      "Theory of Mind is about understanding that other people think and feel differently from you.",
  },
  {
    question: "The Reading the Mind in the Eyes Test is designed to measure:",
    options: [
      "Math ability",
      "How well someone infers emotion or mental state from the eyes",
      "General IQ only",
      "Whether a person is extroverted",
    ],
    answer: 1,
    explanation:
      "That test is used as a measure of social-emotional inference.",
  },
  {
    question: "Emotional intelligence is best described as:",
    options: [
      "Having stronger emotions than other people",
      "Reading others and regulating yourself well",
      "Never showing emotion",
      "Being high in neuroticism",
    ],
    answer: 1,
    explanation:
      "Emotional intelligence combines social perception and self-regulation.",
  },
  {
    question: "Emotional contagion means:",
    options: [
      "Emotions spread socially between people",
      "Emotions are contagious illnesses",
      "Emotion should be hidden from teams",
      "Only fear spreads",
    ],
    answer: 0,
    explanation:
      "Emotional contagion refers to emotions spreading through social interaction.",
  },
  {
    question: "OCEAN refers to:",
    options: [
      "A network model",
      "The Big Five personality framework",
      "A negotiation tactic",
      "A cultural tightness scale",
    ],
    answer: 1,
    explanation:
      "OCEAN is the common acronym for the Big Five personality traits.",
  },
  {
    question: "Which Big Five trait is most associated with reliability and self-discipline?",
    options: ["Openness", "Conscientiousness", "Extraversion", "Neuroticism"],
    answer: 1,
    explanation:
      "Conscientiousness is the trait tied to order, discipline, and responsibility.",
  },
  {
    question: "Which Big Five trait is most associated with curiosity and imagination?",
    options: ["Agreeableness", "Extraversion", "Openness", "Neuroticism"],
    answer: 2,
    explanation:
      "Openness captures curiosity, novelty-seeking, and imagination.",
  },
  {
    question: "Which Big Five trait is most associated with social energy and outgoing behavior?",
    options: ["Extraversion", "Agreeableness", "Conscientiousness", "Openness"],
    answer: 0,
    explanation:
      "Extraversion is tied to sociability and outward energy.",
  },
  {
    question: "Which Big Five trait is most associated with warmth and cooperation?",
    options: ["Agreeableness", "Neuroticism", "Openness", "Conscientiousness"],
    answer: 0,
    explanation:
      "Agreeableness reflects warmth, trust, and cooperation.",
  },
  {
    question: "Which Big Five trait is most associated with emotional instability or anxiety?",
    options: ["Conscientiousness", "Neuroticism", "Extraversion", "Agreeableness"],
    answer: 1,
    explanation:
      "Neuroticism is linked to negative emotional reactivity and instability.",
  },
  {
    question: "Why is the Big Five generally seen as stronger than Myers-Briggs in this kind of class discussion?",
    options: [
      "Because it is more research-backed and dimensional",
      "Because it gives more flattering descriptions",
      "Because it has fewer traits",
      "Because it predicts everything perfectly",
    ],
    answer: 0,
    explanation:
      "The Big Five is more empirically grounded and less rigidly categorical than MBTI.",
  },
  {
    question: "The Barnum effect helps explain why personality tests can feel persuasive because:",
    options: [
      "People reject vague descriptions",
      "People accept broad, general descriptions as highly personal",
      "People never trust personality tests",
      "Only experts experience it",
    ],
    answer: 1,
    explanation:
      "The Barnum effect is the tendency to see vague flattering descriptions as personally accurate.",
  },
  {
    question: "What is one major caution about personality measurement from this module?",
    options: [
      "It always captures a person's full identity perfectly",
      "It can oversimplify people",
      "It is useless in all contexts",
      "It only applies to extroverts",
    ],
    answer: 1,
    explanation:
      "The module treats personality measurement as useful but also simplifiying and limited.",
  },
  {
    question: "Why does this module matter for teams and organizations?",
    options: [
      "Because emotions and personality affect perception, conflict, and collaboration",
      "Because only technical skill matters in teams",
      "Because teams should ignore emotion completely",
      "Because personality never affects work",
    ],
    answer: 0,
    explanation:
      "The larger takeaway is that social perception, emotion, and personality all shape team life.",
  },
];

const matchingBank = [
  {
    term: "Theory of Mind",
    options: [
      "Understanding others' mental states",
      "Maximizing variance",
      "A fixed personality type",
      "A pricing strategy",
    ],
    answer: "Understanding others' mental states",
  },
  {
    term: "Emotional Contagion",
    options: [
      "Emotion spreading across people",
      "A measure of IQ",
      "A type of norm enforcement",
      "A project management tool",
    ],
    answer: "Emotion spreading across people",
  },
  {
    term: "OCEAN",
    options: [
      "Big Five personality framework",
      "A network measure",
      "A negotiation rule",
      "A scree plot alternative",
    ],
    answer: "Big Five personality framework",
  },
  {
    term: "Conscientiousness",
    options: [
      "Order, discipline, responsibility",
      "Curiosity and imagination",
      "Warmth and cooperation",
      "Emotional instability",
    ],
    answer: "Order, discipline, responsibility",
  },
  {
    term: "Agreeableness",
    options: [
      "Warmth and cooperation",
      "Social energy and outgoing behavior",
      "Fear and instability only",
      "A culture framework",
    ],
    answer: "Warmth and cooperation",
  },
  {
    term: "Neuroticism",
    options: [
      "Emotional instability and anxiety",
      "Strong task focus",
      "Creativity through recombination",
      "Norm strength and deviance tolerance",
    ],
    answer: "Emotional instability and anxiety",
  },
  {
    term: "Barnum Effect",
    options: [
      "Accepting vague descriptions as personally accurate",
      "Reading emotions from eyes",
      "Projecting data into low dimensions",
      "A strategy for giving feedback",
    ],
    answer: "Accepting vague descriptions as personally accurate",
  },
  {
    term: "Emotion as Information",
    options: [
      "Emotion can provide useful signals",
      "Emotion should always be ignored",
      "Emotion replaces personality",
      "Emotion is only biological noise",
    ],
    answer: "Emotion can provide useful signals",
  },
];

const fillBlankBank = [
  { prompt: "The Big Five model is often called _____.", answer: "OCEAN" },
  { prompt: "Understanding others' beliefs and feelings is theory of _____.", answer: "mind" },
  { prompt: "Reading others and regulating yourself is emotional _____.", answer: "intelligence" },
  { prompt: "When emotions spread between people, that is emotional _____.", answer: "contagion" },
  { prompt: "The Big Five trait tied to discipline and reliability is _____.", answer: "conscientiousness" },
  { prompt: "The Big Five trait tied to curiosity and imagination is _____.", answer: "openness" },
  { prompt: "The Big Five trait tied to cooperation and warmth is _____.", answer: "agreeableness" },
  { prompt: "The Big Five trait tied to anxiety and instability is _____.", answer: "neuroticism" },
  { prompt: "The tendency to accept vague personality descriptions as highly accurate is the _____ effect.", answer: "Barnum" },
  { prompt: "A researcher strongly associated with universal facial expressions is Paul _____.", answer: "Ekman" },
  { prompt: "A researcher associated with emotion construction is Lisa Feldman _____.", answer: "Barrett" },
  { prompt: "This module argues that emotion is not just noise but also _____.", answer: "information" },
];

export default function MO302Module4EmotionReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 4 — Emotion, OCEAN, and Theory of Mind</h1>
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
          <MajorConceptsPanel moduleNumber={4} />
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
