import React from "react";
import { moduleConcepts } from "../moduleConcepts";

function Section({ title, items }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="mt-6 rounded-3xl border border-[#DCE7F2] bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-[#00274C]">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((item, index) => (
          <div key={`${title}-${index}`} className="rounded-2xl border border-[#E6EEF5] bg-[#FCFEFF] p-4">
            <p className="text-sm leading-relaxed text-slate-700">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MajorConceptsPanel({ moduleNumber }) {
  const data = moduleConcepts[moduleNumber];

  if (!data) {
    return (
      <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-[#00274C]">Major Concepts</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Start here for a quick overview of the most important ideas from this module. If you prefer, jump right in using one of the assessment sections above.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-[#E6EEF5] bg-white p-6 shadow-lg">
      <div className="rounded-3xl border border-[#FFCB05] bg-[#FFF8DB] p-5">
        <h2 className="text-2xl font-bold text-[#00274C]">Major Concepts</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Start here for a quick overview of the most important ideas from this module. If you prefer, jump right in using one of the assessment sections above.
        </p>
        <p className="mt-3 text-sm font-semibold text-[#8A6A00]">
          Quick study tip: review the Key Concepts & Models section first, then try the Multiple Choice quiz.
        </p>
      </div>

      <Section title="Main Reading Takeaways" items={data.takeaways} />
      <Section title="Key Concepts & Models" items={data.concepts} />
      <Section title="In-Class Exercises" items={data.inClassExercises} />
      <Section title="Other Notes" items={data.otherNotes} />
    </div>
  );
}
