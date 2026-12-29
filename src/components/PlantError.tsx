"use client";

import { useState } from "react";

const source = "Maria called Daniel after lunch.";

const faults = [
  {
    button: "Swap a name",
    before: "Maria llamó a ",
    changed: "Javier",
    after: " después de comer.",
    first: false,
    note: "names",
  },
  {
    button: "Skip the translation",
    before: "",
    changed: source,
    after: "",
    first: false,
    note: "It scored text like this 10 out of 10, because nobody had told it which language to expect.",
  },
  {
    button: "Cut the ending",
    before: "Maria llamó a Daniel",
    changed: " …",
    after: "",
    first: true,
    note: "Big, obvious damage was never the problem. The quiet errors were.",
  },
];

function Verdict({ label, caught }: { label: string; caught: boolean }) {
  return (
    <div className={`rounded-xl p-4 ${caught ? "bg-[#d3ecdf]" : "bg-[#fbd6d1]"}`}>
      <p className="text-sm">{label}</p>
      <p className={`mt-0.5 text-xl font-bold ${caught ? "text-[#12573b]" : "text-[#a3241a]"}`}>
        {caught ? "Caught it" : "Missed it"}
      </p>
    </div>
  );
}

/** Visitors damage a good translation and see how the judge did on that kind of error. */
export default function PlantError() {
  const [picked, setPicked] = useState<number | null>(null);
  const fault = picked === null ? null : faults[picked];

  return (
    <div className="flex h-full flex-col bg-[#dfe5fb] p-5 sm:p-8">
      <p className="text-xl leading-snug font-bold">Break this translation. Will the AI judge notice?</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {faults.map((f, i) => (
          <button
            key={f.button}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={`min-h-11 rounded-lg px-3.5 text-[0.95rem] font-semibold transition-colors ${
              picked === i ? "bg-blue text-white" : "bg-card hover:bg-[#f3f5ff]"
            }`}
          >
            {f.button}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-card p-5">
        <p className="text-muted">{source}</p>
        <p key={picked} className="mt-2 text-lg font-semibold">
          {fault ? (
            <>
              {fault.before}
              <span className="mark-in rounded bg-[#fbd6d1] px-1">{fault.changed}</span>
              {fault.after}
            </>
          ) : (
            "Maria llamó a Daniel después de comer."
          )}
        </p>
      </div>

      <div className="mt-4 min-h-[11.5rem]" aria-live="polite">
        {fault ? (
          <div key={picked} className="verdict">
            <div className="grid grid-cols-2 gap-3">
              <Verdict label={fault.note === "names" ? "Spanish, at first" : "At first"} caught={fault.first} />
              <Verdict label={fault.note === "names" ? "Spanish, after my fixes" : "After my fixes"} caught />
            </div>
            {fault.note === "names" ? (
              <div className="mt-4">
                <p>In Mandarin, it still misses 6 of 8:</p>
                <p className="mt-2 flex gap-1.5" role="img" aria-label="6 missed, 2 caught">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i} className={`h-4 flex-1 rounded ${i < 6 ? "bg-red" : "bg-green"}`} />
                  ))}
                </p>
              </div>
            ) : (
              <p className="mt-4">{fault.note}</p>
            )}
          </div>
        ) : (
          <p className="text-muted">
            We were about to rely on this judge&apos;s scores, so I damaged good translations on purpose to see what it would let
            through. Pick an error to try it.
          </p>
        )}
      </div>
      <p className="mt-auto pt-3 text-sm text-muted">Example sentence. Results are from my small Spanish and Mandarin tests.</p>
    </div>
  );
}
