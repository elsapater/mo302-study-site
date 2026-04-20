import React, { useMemo, useState } from "react";

const questions = [
  {
    id: 51,
    scenario: "A startup consistently misses deadlines despite detailed planning.",
    concepts: ["outside view", "planning fallacy", "trip wires", "Agile"],
    approaches: [
      { title: "Use the outside view", body: "Compare the current project to similar past launches and reset timelines using base rates instead of narrative optimism." },
      { title: "Add trip wires", body: "Set pre-committed triggers like reducing scope or reassessing milestones when slippage crosses a threshold." },
      { title: "Shift to shorter cycles", body: "Break execution into small Agile iterations so problems surface earlier and adaptation becomes cheaper." }
    ]
  },
  {
    id: 52,
    scenario: "A manager gives feedback using the sandwich method, but performance declines.",
    concepts: ["feedback intervention theory", "task-focused feedback", "specificity"],
    approaches: [
      { title: "Be direct and task-focused", body: "State clearly what behavior must change and what strong performance looks like instead of diluting the message with filler praise." },
      { title: "Make feedback actionable", body: "Tie the guidance to observable behaviors the employee can practice and improve." },
      { title: "Reduce ego threat", body: "Support improvement with coaching so attention stays on the task rather than self-protection." }
    ]
  },
  {
    id: 53,
    scenario: "A team of high-performing individuals fails to innovate.",
    concepts: ["cognitive diversity", "structured dissent", "recombination"],
    approaches: [
      { title: "Increase cognitive diversity", body: "Bring in people who frame problems differently so the team searches a broader solution space." },
      { title: "Structure disagreement", body: "Use independent estimates, brainwriting, or dissent rules so status does not suppress new ideas." },
      { title: "Force recombination", body: "Mix needs, technologies, products, or user groups to create adjacent possible solutions." }
    ]
  },
  {
    id: 54,
    scenario: "A company relies heavily on gut instinct for decisions.",
    concepts: ["System 2", "Fermi decomposition", "decision journal"],
    approaches: [
      { title: "Slow decisions down", body: "Require written assumptions, evidence, and alternatives before major choices." },
      { title: "Use Fermi breakdowns", body: "Convert vague intuition into smaller transparent estimates." },
      { title: "Track decision quality", body: "Use a decision journal to compare predictions, confidence, and outcomes over time." }
    ]
  },
  {
    id: 55,
    scenario: "A negotiation consistently results in one-sided outcomes.",
    concepts: ["integrative negotiation", "BATNA", "reservation price", "bundling"],
    approaches: [
      { title: "Look for interests, not just positions", body: "Expand the deal beyond a single issue so value can be created through tradeoffs." },
      { title: "Clarify BATNA and walk-away points", body: "Enter negotiation with a strong fallback and a clear minimum acceptable outcome." },
      { title: "Bundle issues", body: "Package scope, timing, price, flexibility, or risk into broader proposals rather than bargaining item by item." }
    ]
  },
  {
    id: 56,
    scenario: "A company uses the same problem-solving method for every challenge.",
    concepts: ["no free lunch", "problem framing", "inversion"],
    approaches: [
      { title: "Use multiple heuristics", body: "Different problems need different search methods, so avoid defaulting to one familiar tool." },
      { title: "Reframe the problem", body: "Ask whether the issue is really about incentives, data, coordination, or representation." },
      { title: "Try overlooked-dimension thinking", body: "Use inversion, analogy, or 'do the opposite' searches to expand the space of possibilities." }
    ]
  },
  {
    id: 57,
    scenario: "A product team avoids risky ideas and produces average results.",
    concepts: ["risk culture", "adjacent possible", "timing of evaluation"],
    approaches: [
      { title: "Normalize intelligent risk-taking", body: "Reward thoughtful experiments and learning instead of punishing every failure." },
      { title: "Use structured creativity tools", body: "Recombine customer needs, technologies, and existing products to generate novel options." },
      { title: "Delay evaluation", body: "Separate idea generation from critique so promising ideas are not killed too early." }
    ]
  },
  {
    id: 58,
    scenario: "A team becomes overconfident after early success.",
    concepts: ["premortem", "outside view", "red team"],
    approaches: [
      { title: "Run a premortem", body: "Imagine failure six months from now and ask what caused it." },
      { title: "Use base rates", body: "Compare the team to similar efforts instead of assuming current momentum guarantees future success." },
      { title: "Invite dissent", body: "Use independent challenge or red-team review to restore friction and realism." }
    ]
  },
  {
    id: 59,
    scenario: "A company wants to improve forecasting accuracy.",
    concepts: ["calibration", "Bayesian updating", "wisdom of crowds"],
    approaches: [
      { title: "Measure calibration", body: "Track whether confidence levels actually line up with reality." },
      { title: "Update beliefs incrementally", body: "Revise forecasts as evidence changes instead of clinging to the original story." },
      { title: "Aggregate independent predictions", body: "Collect estimates separately before discussion so diversity is preserved." }
    ]
  },
  {
    id: 60,
    scenario: "A team struggles to coordinate despite having talented members.",
    concepts: ["shared mental models", "RACI", "psychological safety"],
    approaches: [
      { title: "Build shared mental models", body: "Align on goals, sequence, workflow, and assumptions instead of relying only on individual talent." },
      { title: "Clarify roles", body: "Use a RACI or equivalent decision-rights system to define responsibility and accountability." },
      { title: "Encourage early issue surfacing", body: "Create enough safety for people to flag confusion and coordination risk early." }
    ]
  },
  {
    id: 61,
    scenario: "A firm has strong internal teams but weak external connections.",
    concepts: ["weak ties", "bridging", "dormant ties", "reciprocity"],
    approaches: [
      { title: "Invest in weak ties", body: "Build bridges to new information sources, partners, and opportunities outside the firm." },
      { title: "Reactivate dormant ties", body: "Reconnect with people who already know the firm but now sit in different networks." },
      { title: "Give help, not just ask for it", body: "Strengthen the network by creating value for others and building reciprocal social capital." }
    ]
  },
  {
    id: 62,
    scenario: "A company adopts Agile but still experiences slow iteration.",
    concepts: ["Agile", "batch size", "feedback loop", "role clarity"],
    approaches: [
      { title: "Use Agile as an operating model", body: "Short cycles, reprioritization, and real stakeholder feedback must actually drive the work." },
      { title: "Tighten reviews and feedback loops", body: "Use smaller batches and faster demos so the team learns sooner." },
      { title: "Check role ambiguity", body: "Process ceremonies alone do not help when no one can prioritize, unblock, or approve." }
    ]
  },
  {
    id: 63,
    scenario: "A leader struggles to influence without formal authority.",
    concepts: ["influence principles", "high-quality connections", "context shaping"],
    approaches: [
      { title: "Use influence strategically", body: "Draw on reciprocity, social proof, commitment, and shared identity instead of relying only on logic." },
      { title: "Build relational capital", body: "Trust and respect make people much more willing to back an idea." },
      { title: "Shape the context", body: "Sequence the ask, reduce threat, and build momentum with early wins." }
    ]
  },
  {
    id: 64,
    scenario: "A company introduces incentives, but employees game the system.",
    concepts: ["Goodhart's Law", "intrinsic motivation", "metric design"],
    approaches: [
      { title: "Redesign the metric", body: "Use multiple indicators or quality checks so the target is harder to game." },
      { title: "Match incentives to the true objective", body: "Reward the underlying behavior, not a crude proxy that invites distortion." },
      { title: "Use intrinsic motivators when appropriate", body: "Complex work often improves when autonomy, mastery, and purpose are preserved." }
    ]
  },
  {
    id: 65,
    scenario: "A network becomes vulnerable when a key employee leaves.",
    concepts: ["redundancy", "boundary spanners", "knowledge concentration"],
    approaches: [
      { title: "Add redundancy", body: "Create overlapping ties and backup pathways so one departure does not isolate the network." },
      { title: "Codify knowledge", body: "Document systems and cross-train so expertise does not live only inside one person." },
      { title: "Develop more connectors", body: "Spread bridging and information flow across multiple people instead of a single hub." }
    ]
  },
  {
    id: 66,
    scenario: "A team avoids conflict to maintain harmony.",
    concepts: ["task conflict", "common information effect", "psychological safety"],
    approaches: [
      { title: "Encourage task conflict", body: "Challenge ideas and evidence without letting the disagreement become personal." },
      { title: "Surface unique information", body: "Use structured discussion so the team examines insights that only a few members hold." },
      { title: "Pair trust with debate", body: "People need enough safety to disagree without fearing punishment or exclusion." }
    ]
  },
  {
    id: 67,
    scenario: "A company wants to increase creativity.",
    concepts: ["recombination", "diverse inputs", "divergent then convergent thinking"],
    approaches: [
      { title: "Use creativity tools", body: "Semantic grids, adjacent possible exercises, and need-tech matrices create ideas systematically." },
      { title: "Expand inputs", body: "Different experiences and mental models make different conceptual jumps possible." },
      { title: "Separate generation from evaluation", body: "Protect originality early, then switch to disciplined selection later." }
    ]
  },
  {
    id: 68,
    scenario: "A manager micromanages all decisions.",
    concepts: ["delegation", "decision rights", "coaching"],
    approaches: [
      { title: "Push decisions downward", body: "People closest to the work often hold the best local information." },
      { title: "Clarify accountability", body: "Empowerment works best when expected outcomes and check-in points are defined." },
      { title: "Coach instead of intervening", body: "Capability grows when people think for themselves and recover from manageable mistakes." }
    ]
  },
  {
    id: 69,
    scenario: "A firm wants to reduce errors in a critical process.",
    concepts: ["DMAIC", "process mapping", "variation reduction"],
    approaches: [
      { title: "Apply DMAIC", body: "Define, measure, analyze, improve, and control the process as a quality problem rather than blaming luck." },
      { title: "Base changes on data", body: "Map defects and variation instead of relying on anecdotes about who is at fault." },
      { title: "Do not confuse speed with quality", body: "Pushes for pace alone can make defects worse if root causes remain in the system." }
    ]
  },
  {
    id: 70,
    scenario: "A company struggles to adapt to rapid market changes.",
    concepts: ["adaptive structure", "nested institutions", "culture-structure fit"],
    approaches: [
      { title: "Move toward a more adaptive structure", body: "Use a design that supports faster local response while preserving coordination." },
      { title: "Use different coordination logics for different domains", body: "Combine hierarchy, market-like mechanisms, community norms, and algorithmic support where each fits best." },
      { title: "Align culture with responsiveness", body: "Create incentives and norms that reward experimentation, sharing, and adaptation." }
    ]
  }
];

export default function ImplementationQuestions() {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState({});
  const [notes, setNotes] = useState({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter((item) =>
      `${item.id} ${item.scenario} ${item.concepts.join(" ")}`.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8DB] via-[#F8FBFF] to-[#EEF4FA] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl bg-[#00274C] p-8 text-white shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFCB05]">Capstone Practice</p>
          <h1 className="mt-2 text-4xl font-black">Implementation Questions</h1>
          <p className="mt-3 max-w-4xl text-sm text-slate-200 md:text-base">
            These scenarios are intentionally vague. There is no single right answer. The goal is to choose a framework, justify why it fits, and propose strong next steps.
          </p>
        </div>

        <div className="mb-6 rounded-3xl border border-[#E6EEF5] bg-white p-5 shadow-lg">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by concept, module idea, or scenario..."
            className="w-full rounded-2xl border border-[#D9E2EC] px-4 py-3 outline-none focus:border-[#00274C]"
          />
        </div>

        <div className="space-y-5">
          {filtered.map((item) => {
            const isOpen = !!expanded[item.id];
            return (
              <div key={item.id} className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8A6A00]">Question {item.id}</p>
                    <h2 className="mt-2 text-2xl font-bold text-[#00274C]">{item.scenario}</h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.concepts.map((concept) => (
                        <span key={concept} className="rounded-full bg-[#EEF4FA] px-3 py-1 text-sm font-semibold text-[#00274C]">{concept}</span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setExpanded((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                    className="rounded-2xl bg-[#00274C] px-4 py-3 font-bold text-white"
                  >
                    {isOpen ? "Hide Sample Approaches" : "Show Sample Approaches"}
                  </button>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-[#00274C]">Your next-step response</label>
                  <textarea
                    value={notes[item.id] || ""}
                    onChange={(e) => setNotes((prev) => ({ ...prev, [item.id]: e.target.value }))}
                    placeholder="Write how you would diagnose the problem, what framework you would use, and what you would do next."
                    className="min-h-[140px] w-full rounded-2xl border border-[#D9E2EC] px-4 py-3 outline-none focus:border-[#00274C]"
                  />
                </div>

                {isOpen && (
                  <div className="mt-6 grid gap-4 md:grid-cols-3">
                    {item.approaches.map((approach) => (
                      <div key={approach.title} className="rounded-2xl border border-[#DCE7F2] bg-[#FCFEFF] p-5">
                        <h3 className="text-lg font-bold text-[#00274C]">{approach.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-slate-700">{approach.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
