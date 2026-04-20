import React, { useMemo, useState } from "react";
import { moduleConcepts } from "./moduleConcepts";

const conceptModules = Object.entries(moduleConcepts)
  .map(([number, data]) => ({ number: Number(number), ...data }))
  .sort((a, b) => a.number - b.number);

function Section({ title, items }) {
  if (!items?.length) return null;
  return (
    <div className="mt-5">
      <h3 className="text-lg font-bold text-[#00274C]">{title}</h3>
      <div className="mt-3 space-y-3">
        {items.map((item, index) => (
          <div key={`${title}-${index}`} className="rounded-2xl border border-[#E6EEF5] bg-[#FCFEFF] p-4">
            <p className="text-sm leading-relaxed text-slate-700">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MainConcepts() {
  const [search, setSearch] = useState("");

  const filteredModules = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return conceptModules;
    return conceptModules.filter((module) => {
      const haystack = [
        `module ${module.number}`,
        module.title,
        ...(module.takeaways || []),
        ...(module.concepts || []),
        ...(module.inClassExercises || []),
        ...(module.otherNotes || []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [search]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FFF8DB] via-[#F8FBFF] to-[#EEF4FA] p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl bg-[#00274C] p-8 text-white shadow-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#FFCB05]">MO 302 Study Guide</p>
          <h1 className="mt-2 text-4xl font-black">Main Concepts Review</h1>
          <p className="mt-3 max-w-4xl text-sm text-slate-200 md:text-base">
            Use this page for a quick scan across modules, then open any module for flashcards and assessment practice.
          </p>
        </div>

        <div className="mb-8 rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[#00274C]">Search Concepts</h2>
              <p className="mt-1 text-sm text-slate-600">Search by module, concept, model, or keyword.</p>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search concepts..."
              className="w-full max-w-sm rounded-2xl border border-[#D9E2EC] px-4 py-3 outline-none focus:border-[#00274C]"
            />
          </div>
        </div>

        <div className="grid gap-6">
          {filteredModules.map((module) => (
            <div key={module.number} className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
              <div className="rounded-2xl border border-[#FFCB05] bg-[#FFF8DB] p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#8A6A00]">Module {module.number}</p>
                <h2 className="mt-2 text-2xl font-black text-[#00274C]">{module.title}</h2>
              </div>
              <Section title="Main Reading Takeaways" items={module.takeaways} />
              <Section title="Key Concepts & Models" items={module.concepts} />
              <Section title="In-Class Exercises" items={module.inClassExercises} />
              <Section title="Other Notes" items={module.otherNotes} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
