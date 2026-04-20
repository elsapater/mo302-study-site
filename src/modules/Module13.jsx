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
    term: "Real Team",
    definition:
      "A team with clear boundaries, a meaningful shared task, and stable enough membership to actually function as a team rather than just a label.",
  },
  {
    term: "Hackman's Team Conditions",
    definition:
      "The idea that team success depends on enabling conditions such as being a real team, having a compelling direction, an enabling structure, a supportive context, and effective coaching.",
  },
  {
    term: "Compelling Direction",
    definition:
      "A clear, engaging, and challenging goal that gives the team focus and energizes coordinated effort.",
  },
  {
    term: "Enabling Structure",
    definition:
      "A team design with well-matched task structure, norms, and composition that makes good performance more likely.",
  },
  {
    term: "Supportive Context",
    definition:
      "The organizational environment that gives a team the resources, information, rewards, and backing it needs to perform well.",
  },
  {
    term: "Expert Coaching",
    definition:
      "Timely coaching that helps a team improve effort, strategy, and use of knowledge rather than simply commanding from above.",
  },
  {
    term: "Project Aristotle",
    definition:
      "Google's team-effectiveness project, best known for emphasizing psychological safety along with dependability, structure and clarity, meaning, and impact.",
  },
  {
    term: "Psychological Safety",
    definition:
      "A shared belief that people can speak up, admit mistakes, ask questions, and challenge ideas without being punished or humiliated.",
  },
  {
    term: "Dependability",
    definition:
      "The expectation that team members reliably complete high-quality work on time.",
  },
  {
    term: "Structure and Clarity",
    definition:
      "Clear roles, expectations, and goals so people know what they are responsible for and how their work fits together.",
  },
  {
    term: "Meaning",
    definition:
      "The sense that the team's work matters personally to its members and connects to something they care about.",
  },
  {
    term: "Impact",
    definition:
      "The sense that the team's work actually matters and produces meaningful results beyond the team itself.",
  },
  {
    term: "Common Information Effect",
    definition:
      "The tendency for teams to spend too much time discussing information everyone already knows while neglecting unique information held by only some members.",
  },
  {
    term: "Shared Information",
    definition:
      "Information that many or all team members already possess, which tends to dominate discussion because it is easier to confirm socially.",
  },
  {
    term: "Unique Information",
    definition:
      "Information held by only one or a few members, often the most valuable information but also the most likely to be overlooked.",
  },
  {
    term: "Hidden Profile Problem",
    definition:
      "A group decision problem where the best option only becomes visible if members pool their unique information, but teams often fail to do that.",
  },
  {
    term: "Information Pooling",
    definition:
      "The process of bringing together both shared and unique information so the group can reason more accurately.",
  },
  {
    term: "Why Teams Miss Good Answers",
    definition:
      "Teams often fail not because they lack intelligence, but because poor structure, weak safety, bad information sharing, and status dynamics distort discussion.",
  },
];

const mcqBank = [
  {
    question: "What makes a group a real team rather than just a collection of people?",
    options: [
      "A fun group name",
      "Clear boundaries, a shared task, and stable enough membership",
      "A leader with strong authority only",
      "Constantly changing roles",
    ],
    answer: 1,
    explanation:
      "A real team needs actual structure and stability, not just a label slapped on the door.",
  },
  {
    question: "Hackman's view of team effectiveness emphasizes:",
    options: [
      "Luck over design",
      "Enabling conditions that make good teamwork more likely",
      "Only individual talent",
      "Removing all structure",
    ],
    answer: 1,
    explanation:
      "Hackman focuses on conditions like real team status, direction, structure, context, and coaching.",
  },
  {
    question: "What is a compelling direction?",
    options: [
      "A vague mission statement",
      "A clear and energizing goal that focuses the team",
      "A list of punishments",
      "A random brainstorm topic",
    ],
    answer: 1,
    explanation:
      "Compelling direction gives the team a meaningful target instead of letting everyone row in different directions.",
  },
  {
    question: "Which of the following is one of Project Aristotle's key findings?",
    options: [
      "Psychological safety matters a lot",
      "Teams work best when everyone stays silent",
      "Meaning is irrelevant",
      "Only IQ predicts performance",
    ],
    answer: 0,
    explanation:
      "Project Aristotle is especially famous for highlighting psychological safety as a major driver of team effectiveness.",
  },
  {
    question: "Dependability in a team means:",
    options: [
      "Members reliably do quality work on time",
      "Everyone agrees with the leader",
      "The team never changes plans",
      "The team avoids feedback",
    ],
    answer: 0,
    explanation:
      "Dependability is about reliable execution, not fake harmony.",
  },
  {
    question: "Why do structure and clarity matter?",
    options: [
      "They help people know roles, expectations, and goals",
      "They eliminate all conflict automatically",
      "They make coaching unnecessary",
      "They reduce meaning",
    ],
    answer: 0,
    explanation:
      "Without clarity, teams drift, duplicate work, and blame each other like it's a hobby.",
  },
  {
    question: "In Project Aristotle, meaning refers to:",
    options: [
      "The team having a slogan",
      "Members finding the work personally significant",
      "Perfectly equal rewards",
      "Avoiding hard tasks",
    ],
    answer: 1,
    explanation:
      "Meaning is the sense that the work connects to something the person actually cares about.",
  },
  {
    question: "Impact refers to:",
    options: [
      "How loud the team is",
      "The belief that the work matters and makes a difference",
      "How much conflict the team has",
      "How much time meetings take",
    ],
    answer: 1,
    explanation:
      "Impact is about whether the work feels consequential beyond checking boxes.",
  },
  {
    question: "What is the common information effect?",
    options: [
      "Teams ignore shared information completely",
      "Teams over-discuss shared information and under-discuss unique information",
      "Teams only use unique information",
      "Teams always make optimal decisions",
    ],
    answer: 1,
    explanation:
      "Teams often keep circling what everyone already knows because it is socially easier to confirm.",
  },
  {
    question: "Why is unique information so important?",
    options: [
      "It is often the information most needed for a better decision",
      "It is always incorrect",
      "It should be hidden to avoid conflict",
      "It only matters in sports",
    ],
    answer: 0,
    explanation:
      "Unique information is often where the real value lives, which is exactly why teams are bad at surfacing it. Tragic, really.",
  },
  {
    question: "A hidden profile problem occurs when:",
    options: [
      "The best answer depends on pooling distributed information, but the group fails to do that",
      "Everyone already knows the best answer",
      "The team has too much clarity",
      "There is only one member",
    ],
    answer: 0,
    explanation:
      "Groups often miss the best option because the evidence for it is distributed across members and never fully pooled.",
  },
  {
    question: "What helps teams avoid the hidden profile problem?",
    options: [
      "Better information pooling and discussion of unique information",
      "More conformity",
      "More hierarchy without voice",
      "Ignoring dissent",
    ],
    answer: 0,
    explanation:
      "The cure is not magic. It is better structure for surfacing information people are otherwise inclined to sit on.",
  },
  {
    question: "Supportive context means:",
    options: [
      "The organization gives teams resources and backing they need",
      "The team has no accountability",
      "The leader avoids all coaching",
      "Meetings are optional forever",
    ],
    answer: 0,
    explanation:
      "Teams perform better when the broader system actually supports them instead of leaving them stranded.",
  },
  {
    question: "Expert coaching is most valuable when it:",
    options: [
      "Improves how the team works rather than merely commanding",
      "Replaces team thinking",
      "Makes members dependent forever",
      "Suppresses discussion",
    ],
    answer: 0,
    explanation:
      "Good coaching improves effort, strategy, and use of talent instead of just barking orders.",
  },
  {
    question: "Why do teams often miss good answers even when members are smart?",
    options: [
      "Because smart people never share information",
      "Because design flaws, safety problems, and poor information sharing distort decisions",
      "Because intelligence is irrelevant",
      "Because only leaders matter",
    ],
    answer: 1,
    explanation:
      "The module's point is that team failure is often structural and social, not just about raw ability.",
  },
  {
    question: "Which discussion pattern is most likely to hurt group decision quality?",
    options: [
      "Actively surfacing unique information",
      "Repeating shared information because it feels safer and easier",
      "Clarifying who knows what",
      "Structured debate",
    ],
    answer: 1,
    explanation:
      "Teams often slide into repeating what everyone already knows because it creates easy agreement.",
  },
  {
    question: "What is one central lesson of Module 13?",
    options: [
      "Teams mainly fail because individual members are lazy",
      "Strong teams need both enabling conditions and better handling of unique information",
      "Shared information is always enough",
      "Labels matter more than structure",
    ],
    answer: 1,
    explanation:
      "Good teams need design, safety, clarity, and disciplined information pooling—not just hope and group chats.",
  },
];

const matchingBank = [
  {
    term: "Real Team",
    options: [
      "A group with boundaries, shared task, and enough stability",
      "Any collection of people with a title",
      "A personality profile",
      "A pricing method",
    ],
    answer: "A group with boundaries, shared task, and enough stability",
  },
  {
    term: "Project Aristotle",
    options: [
      "Google's team-effectiveness project",
      "A negotiation framework",
      "A social network law",
      "A forecasting method",
    ],
    answer: "Google's team-effectiveness project",
  },
  {
    term: "Common Information Effect",
    options: [
      "Over-discussing shared information while missing unique information",
      "Everyone always sharing perfectly",
      "A reward-allocation formula",
      "A creativity test",
    ],
    answer: "Over-discussing shared information while missing unique information",
  },
  {
    term: "Compelling Direction",
    options: [
      "A clear and energizing team goal",
      "A random status update",
      "A weak tie in a network",
      "A hierarchy without clarity",
    ],
    answer: "A clear and energizing team goal",
  },
  {
    term: "Supportive Context",
    options: [
      "Resources and organizational backing that help the team succeed",
      "Only emotional agreement",
      "A rigid personality type",
      "A pure market mechanism",
    ],
    answer: "Resources and organizational backing that help the team succeed",
  },
  {
    term: "Dependability",
    options: [
      "Reliably completing quality work on time",
      "Avoiding all hard tasks",
      "Repeating shared information",
      "Never asking questions",
    ],
    answer: "Reliably completing quality work on time",
  },
  {
    term: "Hidden Profile Problem",
    options: [
      "The best option is missed because unique information is not pooled",
      "The team has too much data",
      "Everyone agrees too quickly on the right answer",
      "A kind of BATNA issue",
    ],
    answer: "The best option is missed because unique information is not pooled",
  },
  {
    term: "Psychological Safety",
    options: [
      "Feeling able to speak up without punishment",
      "Never disagreeing with teammates",
      "A budgeting rule",
      "A formal chain of command",
    ],
    answer: "Feeling able to speak up without punishment",
  },
];

const fillBlankBank = [
  { prompt: "A team with clear boundaries and stable enough membership is a real _____.", answer: "team" },
  { prompt: "Google's famous team-effectiveness study is Project _____.", answer: "Aristotle" },
  { prompt: "The tendency to over-discuss shared information is the common information _____.", answer: "effect" },
  { prompt: "Information held by only one or a few members is _____ information.", answer: "unique" },
  { prompt: "A clear and energizing goal is a compelling _____.", answer: "direction" },
  { prompt: "Resources and organizational backing create a supportive _____.", answer: "context" },
  { prompt: "Reliably getting good work done on time is called _____.", answer: "dependability" },
  { prompt: "Roles and expectations being clear is structure and _____.", answer: "clarity" },
  { prompt: "When work matters personally to members, it has _____.", answer: "meaning" },
  { prompt: "When members believe the work matters beyond the team, it has _____.", answer: "impact" },
  { prompt: "Failing to combine distributed evidence can create a hidden _____.", answer: "profile" },
  { prompt: "Speaking up without fear of punishment requires psychological _____.", answer: "safety" },
];

export default function MO302Module13TeamEffectivenessReviewSite() {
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
              <h1 className="mt-2 text-4xl font-black">Module 13 — Team Effectiveness and Common Information</h1>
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
          <MajorConceptsPanel moduleNumber={13} />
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
