"use client";

import { useState, type CSSProperties } from "react";

const heights = [40, 75, 100, 60, 85, 45, 95, 70, 50, 80, 35, 65];
const rows = [
  { label: "Before", ms: 870, tone: "bg-[#8b95b5]" },
  { label: "After", ms: 140, tone: "bg-blue" },
];

/** Lets visitors feel the drop in time to first audio. Both rows start together, at real speed. */
export default function VoiceDelay() {
  const [run, setRun] = useState(0);

  return (
    <div className="rounded-xl bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">Wait before the voice starts</p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="min-h-11 shrink-0 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-transform active:scale-95"
        >
          Play both
        </button>
      </div>
      <div key={run} className="mt-3 grid gap-3">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[3.4rem_1fr_4.2rem] items-center gap-3">
            <span>{r.label}</span>
            <span className="wave flex h-9 items-center gap-1 sm:gap-2" aria-hidden="true" style={{ "--wait": `${r.ms}ms` } as CSSProperties}>
              {heights.map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 rounded-full ${r.tone}`}
                  style={{ height: `${h}%`, "--i": i } as CSSProperties}
                />
              ))}
            </span>
            <span className="text-right font-semibold tabular-nums">{r.ms} ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}
