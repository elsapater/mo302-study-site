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
    term: "Leadership",
    definition:
      "The process of influencing people, coordinating action, and moving a group through change rather than merely occupying a formal title.",
  },
  {
    term: "Influence",
    definition:
      "The ability to shape what others think, choose, or do without relying only on formal authority.",
  },
  {
    term: "Cialdini's Principles",
    definition:
      "A set of influence principles commonly summarized as reciprocity, commitment and consistency, social proof, liking, authority, scarcity, and unity.",
  },
  {
    term: "R-CLASS + Unity",
    definition:
      "A shorthand for reciprocity, commitment/consistency, liking, authority, scarcity, social proof, and unity.",
  },
  {
    term: "Reciprocity",
    definition:
      "The tendency for people to feel pressure to give something back after receiving a benefit, favor, or concession.",
  },
  {
    term: "Commitment and Consistency",
    definition:
      "The tendency for people to stick with positions or actions that are consistent with what they have already said or done.",
  },
  {
    term: "Liking",
    definition:
      "The tendency for people to be more easily influenced by those they like, trust, or feel similarity with.",
  },
  {
    term: "Authority",
    definition:
      "The influence that comes from perceived expertise, legitimacy, or recognized status.",
  },
  {
    term: "Scarcity",
    definition:
      "The tendency for people to place more value on opportunities or resources that appear limited or rare.",
  },
  {
    term: "Social Proof",
    definition:
      "The tendency for people to follow what others are doing, especially under uncertainty.",
  },
  {
    term: "Unity",
    definition:
      "Influence that grows when people feel shared identity, common membership, or a sense of 'we.'",
  },
  {
    term: "Tipping Point",
    definition:
      "A threshold after which behavior spreads more rapidly because enough others are already doing it.",
  },
  {
    term: "Lewin's Change Model",
    definition:
      "A three-stage model of change: unfreeze, change, refreeze.",
  },
  {
    term: "Unfreeze",
    definition:
      "Creating readiness for change by disrupting the old equilibrium, challenging routines, or increasing urgency.",
  },
  {
    term: "Change",
    definition:
      "The stage where new behaviors, norms, or processes are introduced and adopted.",
  },
  {
    term: "Refreeze",
    definition:
      "Stabilizing the new behavior so it becomes the new normal rather than a temporary experiment.",
  },
  {
    term: "Kotter's 8 Steps",
    definition:
      "A change framework emphasizing urgency, coalition building, vision, communication, removing obstacles, short-term wins, sustaining momentum, and anchoring change in culture.",
  },
  {
    term: "Guiding Coalition",
    definition:
      "A group with enough credibility, influence, and commitment to push change forward.",
  },
];

const mcqBank = [
  {
    question: "Leadership in this module is best understood as:",
    options: [
      "Only formal authority over subordinates",
      "The process of influencing people and moving groups through change",
      "A personality type only",
      "A reward system only",
    ],
    answer: 1,
    explanation:
      "The module treats leadership as influence and coordinated movement through change, not just title or rank.",
  },
  {
    question: "Reciprocity works because:",
    options: [
      "People ignore favors they receive",
      "People often feel pressure to return benefits or concessions",
      "Only scarcity matters in influence",
      "It eliminates all resistance",
    ],
    answer: 1,
    explanation:
      "Reciprocity is one of the most basic influence principles: people feel a pull to give back.",
  },
  {
    question: "Commitment and consistency matter because people tend to:",
    options: [
      "Act against prior statements whenever possible",
      "Stay aligned with what they have already said or done",
      "Ignore public commitments",
      "Avoid all social pressure",
    ],
    answer: 1,
    explanation:
      "People often want their actions to feel consistent with prior commitments and self-image.",
  },
  {
    question: "Which influence principle is most tied to following what others are already doing?",
    options: ["Authority", "Scarcity", "Social proof", "Unity"],
    answer: 2,
    explanation:
      "Social proof is about using others' behavior as a guide, especially under uncertainty.",
  },
  {
    question: "Why does social proof become especially strong after a tipping point?",
    options: [
      "Because fewer people are involved",
      "Because the behavior now looks normal, safe, and self-reinforcing",
      "Because authority disappears",
      "Because commitment stops mattering",
    ],
    answer: 1,
    explanation:
      "Once enough people adopt a behavior, the social signal becomes much stronger and adoption can accelerate.",
  },
  {
    question: "Scarcity influences people because:",
    options: [
      "People often value what seems limited more highly",
      "Unlimited options always feel more urgent",
      "Liking becomes irrelevant",
      "It only matters in retail shopping",
    ],
    answer: 0,
    explanation:
      "Scarcity increases perceived value and urgency because limited things feel more precious.",
  },
  {
    question: "Unity as an influence principle emphasizes:",
    options: [
      "Shared identity and a sense of 'we'",
      "Only expertise",
      "Only formal coercion",
      "Only market incentives",
    ],
    answer: 0,
    explanation:
      "Unity works through common identity rather than just liking or status.",
  },
  {
    question: "Lewin's classic change sequence is:",
    options: [
      "Unfreeze, change, refreeze",
      "Urgency, coalition, anchor",
      "Analyze, design, verify",
      "Commit, act, reward",
    ],
    answer: 0,
    explanation:
      "Lewin's model is the classic three-step change sequence.",
  },
  {
    question: "What happens in the unfreeze stage?",
    options: [
      "The new system becomes permanent immediately",
      "People are prepared for change by disrupting the old equilibrium",
      "The change is hidden from everyone",
      "No urgency is created",
    ],
    answer: 1,
    explanation:
      "Unfreezing creates readiness and weakens attachment to the old routine.",
  },
  {
    question: "What is the point of the refreeze stage?",
    options: [
      "To make the new behavior stable and durable",
      "To abandon the change effort",
      "To return to the original system",
      "To eliminate communication",
    ],
    answer: 0,
    explanation:
      "Refreezing is about stabilizing the new normal so the change lasts.",
  },
  {
    question: "Kotter's framework emphasizes first creating:",
    options: ["Urgency", "Refreeze", "A final metric", "A compensation plan"],
    answer: 0,
    explanation:
      "Kotter begins with establishing a sense of urgency rather than drifting into change casually.",
  },
  {
    question: "Why is a guiding coalition important in Kotter's model?",
    options: [
      "Because change needs enough credibility and influence behind it",
      "Because one person can always do everything alone",
      "Because coalitions eliminate communication",
      "Because change should avoid leadership entirely",
    ],
    answer: 0,
    explanation:
      "A credible coalition helps push change through resistance and organizational inertia.",
  },
  {
    question: "Short-term wins matter in change efforts because they:",
    options: [
      "Build momentum and credibility",
      "Make communication unnecessary",
      "Prove the change is already complete",
      "Replace the need for a vision",
    ],
    answer: 0,
    explanation:
      "Small wins help keep people committed and show the effort is working.",
  },
  {
    question: "One reason change efforts fail is that leaders:",
    options: [
      "Assume announcing change is the same as securing adoption",
      "Spend too much time stabilizing new behavior",
      "Use too much urgency and too much vision simultaneously",
      "Always create strong coalitions",
    ],
    answer: 0,
    explanation:
      "Change announcements are cheap; adoption requires sequencing, communication, and reinforcement.",
  },
  {
    question: "What is one central lesson of Module 21?",
    options: [
      "Leadership is mostly about position",
      "Influence and change depend on principles, sequencing, and social dynamics—not just commands",
      "Change happens automatically once a memo is sent",
      "Social proof is irrelevant to organizational change",
    ],
    answer: 1,
    explanation:
      "The big idea is that leadership and change work through influence, structure, timing, and social momentum.",
  },
];

const matchingBank = [
  {
    term: "Reciprocity",
    options: [
      "Pressure to return benefits or concessions",
      "Following the crowd",
      "Shared identity influence",
      "A linear project method",
    ],
    answer: "Pressure to return benefits or concessions",
  },
  {
    term: "Social Proof",
    options: [
      "Following what others are doing",
      "Listening only to experts",
      "Valuing scarcity only",
      "A reward chart",
    ],
    answer: "Following what others are doing",
  },
  {
    term: "Scarcity",
    options: [
      "Valuing what seems limited",
      "Sticking to prior statements",
      "A shared identity effect",
      "A feedback failure",
    ],
    answer: "Valuing what seems limited",
  },
  {
    term: "Unity",
    options: [
      "Influence through shared identity",
      "Influence through rarity only",
      "A coalition payoff rule",
      "A measure of variance",
    ],
    answer: "Influence through shared identity",
  },
  {
    term: "Lewin's Change Model",
    options: [
      "Unfreeze, change, refreeze",
      "Urgency, coalition, anchor",
      "Define, measure, improve",
      "Think, pair, share",
    ],
    answer: "Unfreeze, change, refreeze",
  },
  {
    term: "Guiding Coalition",
    options: [
      "Credible group that helps push change forward",
      "Random employees with no role",
      "A set of isolated forecasts",
      "Only the CEO alone",
    ],
    answer: "Credible group that helps push change forward",
  },
  {
    term: "Tipping Point",
    options: [
      "Threshold after which behavior spreads faster",
      "The first formal title in a hierarchy",
      "A minimum salary threshold",
      "A mistake in calibration",
    ],
    answer: "Threshold after which behavior spreads faster",
  },
  {
    term: "Kotter's 8 Steps",
    options: [
      "Change framework emphasizing urgency, coalition, vision, wins, and anchoring",
      "A negotiation scoring system",
      "A personality inventory",
      "A quality defect measure",
    ],
    answer: "Change framework emphasizing urgency, coalition, vision, wins, and anchoring",
  },
];

const fillBlankBank = [
  { prompt: "The influence principle based on returning favors is _____.", answer: "reciprocity" },
  { prompt: "Following what others are doing is social _____.", answer: "proof" },
  { prompt: "Valuing something more because it is limited is _____.", answer: "scarcity" },
  { prompt: "Shared identity influence is _____.", answer: "unity" },
  { prompt: "Lewin's first stage of change is _____.", answer: "unfreeze" },
  { prompt: "Lewin's final stage of change is _____.", answer: "refreeze" },
  { prompt: "Kotter begins by creating a sense of _____.", answer: "urgency" },
  { prompt: "A credible group that helps push change forward is a guiding _____.", answer: "coalition" },
  { prompt: "Once enough people adopt a behavior, a _____ point may be reached.", answer: "tipping" },
  { prompt: "People often stick with what they previously said because of commitment and _____.", answer: "consistency" },
  { prompt: "Influence from expertise or legitimacy is _____.", answer: "authority" },
  { prompt: "Small visible early successes in change are short-term _____.", answer: "wins" },
];

export default function MO302Module21LeadershipChangeReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 21 — Leadership, Influence, and Change</h1>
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
          <MajorConceptsPanel moduleNumber={21} />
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
