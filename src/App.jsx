import React, { useMemo, useState } from "react";
import Module2Site from "./modules/Module2.jsx";
import Module3Site from "./modules/Module3.jsx";
import Module4Site from "./modules/Module4.jsx";
import Module5Site from "./modules/Module5.jsx";
import Module6Site from "./modules/Module6.jsx";
import Module7Site from "./modules/Module7.jsx";
import Module8Site from "./modules/Module8.jsx";
import Module9Site from "./modules/Module9.jsx";
import Module11Site from "./modules/Module11.jsx";
import Module13Site from "./modules/Module13.jsx";
import Module14Site from "./modules/Module14.jsx";
import Module15Site from "./modules/Module15.jsx";
import Module16Site from "./modules/Module16.jsx";
import Module17Site from "./modules/Module17.jsx";
import Module18Site from "./modules/Module18.jsx";
import Module19Site from "./modules/Module19.jsx";
import Module20Site from "./modules/Module20.jsx";
import Module21Site from "./modules/Module21.jsx";
import Module22Site from "./modules/Module22.jsx";
import Module23Site from "./modules/Module23.jsx";
import Module24Site from "./modules/Module24.jsx";
import Module25Site from "./modules/Module25.jsx";
import Module26Site from "./modules/Module26.jsx";
import ImplementationQuestions from "./ImplementationQuestions";
import MainConcepts from "./MainConcepts";

const modules = [
  { number: 2, label: "Module 2 — Dimensional Reduction & PCA", component: Module2Site },
  { number: 3, label: "Module 3 — Organizational Culture", component: Module3Site },
  { number: 4, label: "Module 4 — Emotional Intelligence", component: Module4Site },
  { number: 5, label: "Module 5 — Cognitive Bias & Decision Making", component: Module5Site },
  { number: 6, label: "Module 6 — Superforecasting & Forecasting", component: Module6Site },
  { number: 7, label: "Module 7 — Creativity I", component: Module7Site },
  { number: 8, label: "Module 8 — Creativity II", component: Module8Site },
  { number: 9, label: "Module 9 — Problem Solving & Heuristics", component: Module9Site },
  { number: 11, label: "Module 11 — Incentives & Measurement", component: Module11Site },
  { number: 13, label: "Module 13 — Team Coordination", component: Module13Site },
  { number: 14, label: "Module 14 — Organizational Structure", component: Module14Site },
  { number: 15, label: "Module 15 — Goodhart’s Law & Metrics", component: Module15Site },
  { number: 16, label: "Module 16 — Negotiation & BATNA", component: Module16Site },
  { number: 17, label: "Module 17 — Networks", component: Module17Site },
  { number: 18, label: "Module 18 — Social Capital & Weak Ties", component: Module18Site },
  { number: 19, label: "Module 19 — Network Vulnerability", component: Module19Site },
  { number: 20, label: "Module 20 — Agile & Project Management", component: Module20Site },
  { number: 21, label: "Module 21 — Persuasion & Influence", component: Module21Site },
  { number: 22, label: "Module 22 — Culture & Innovation", component: Module22Site },
  { number: 23, label: "Module 23 — Institutions & Governance", component: Module23Site },
  { number: 24, label: "Module 24 — Agentic AI", component: Module24Site },
  { number: 25, label: "Module 25 — Adjacent Possible", component: Module25Site },
  { number: 26, label: "Module 26 — Power", component: Module26Site }
];

export default function App() {
  const [view, setView] = useState("home");
  const [search, setSearch] = useState("");

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return modules;
    return modules.filter((m) => (`module ${m.number}`).includes(q) || m.label.toLowerCase().includes(q));
  }, [search]);

  const activeModule = modules.find((m) => view === `module-${m.number}`);
  if (activeModule) {
    const Active = activeModule.component;
    return (
      <div>
        <div className="sticky top-0 z-50 border-b border-[#D9E2EC] bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
            <button onClick={() => setView("home")} className="rounded-2xl bg-[#00274C] px-4 py-2 font-bold text-white">← Back to Home</button>
            <div className="text-sm font-semibold text-[#00274C]">MO 302 Study Guide</div>
          </div>
        </div>
        <Active />
      </div>
    );
  }

  if (view === "concepts") {
    return (
      <div>
        <div className="sticky top-0 z-50 border-b border-[#D9E2EC] bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
            <button onClick={() => setView("home")} className="rounded-2xl bg-[#00274C] px-4 py-2 font-bold text-white">← Back to Home</button>
            <div className="text-sm font-semibold text-[#00274C]">MO 302 Study Guide</div>
          </div>
        </div>
        <MainConcepts />
      </div>
    );
  }

  if (view === "implementation") {
    return (
      <div>
        <div className="sticky top-0 z-50 border-b border-[#D9E2EC] bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
            <button onClick={() => setView("home")} className="rounded-2xl bg-[#00274C] px-4 py-2 font-bold text-white">← Back to Home</button>
            <div className="text-sm font-semibold text-[#00274C]">MO 302 Study Guide</div>
          </div>
        </div>
        <ImplementationQuestions />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8DB] via-[#F8FBFF] to-[#EEF4FA] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl bg-[#00274C] p-8 text-white shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFCB05]">MO 302 Study Guide</p>
          <h1 className="mt-2 text-4xl font-black">Interactive Exam Review</h1>
        </div>

        <div className="mb-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow">
            <p className="text-sm text-slate-500">Modules included</p>
            <p className="mt-1 text-3xl font-black text-[#00274C]">{modules.length}</p>
          </div>
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow">
            <p className="text-sm text-slate-500">Assessment styles</p>
            <p className="mt-1 text-3xl font-black text-[#00274C]">4+</p>
          </div>
          <div className="rounded-2xl border border-[#D9E2EC] bg-white p-5 shadow">
            <p className="text-sm text-slate-500">Capstone practice</p>
            <p className="mt-1 text-3xl font-black text-[#00274C]">Q51–70</p>
          </div>
        </div>

        <div className="mb-8 rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#00274C]">Module Library</h2>
              <p className="mt-1 text-sm text-slate-600">Open any module for a structured overview, flashcards, and practice.</p>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search module number..."
              className="w-full max-w-xs rounded-2xl border border-[#D9E2EC] px-4 py-3 outline-none focus:border-[#00274C]"
            />
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredModules.map((module) => (
              <button
                key={module.number}
                onClick={() => setView(`module-${module.number}`)}
                className="rounded-2xl border border-[#DCE7F2] bg-[#FCFEFF] p-5 text-left shadow-sm transition hover:scale-[1.01] hover:border-[#FFCB05]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8A6A00]">Study Module</p>
                <h3 className="mt-2 text-2xl font-black text-[#00274C]">{module.label}</h3>
                <p className="mt-3 text-sm text-slate-600">Flashcards, multiple choice, matching, and fill-in-the-blank.</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#00274C]">Main Concepts Review</h2>
              <p className="mt-1 text-sm text-slate-600">A standardized module-by-module summary built from the spreadsheet notes.</p>
            </div>
            <button onClick={() => setView("concepts")} className="rounded-2xl bg-[#00274C] px-5 py-3 font-bold text-white">
              Open Main Concepts
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#00274C]">Implementation Questions</h2>
              <p className="mt-1 text-sm text-slate-600">Open-ended capstone scenarios for applying frameworks across modules.</p>
            </div>
            <button onClick={() => setView("implementation")} className="rounded-2xl bg-[#FFCB05] px-5 py-3 font-bold text-[#00274C]">
              Open Questions Q51–70
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
