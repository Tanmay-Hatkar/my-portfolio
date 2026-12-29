"use client";

import { useState, type CSSProperties } from "react";

const SPAN = 1500;
const heights = [40, 75, 100, 60, 85, 45, 95, 70, 50, 80, 35, 65, 90, 55, 75, 40, 85, 60, 45, 70];
const rows = [
  { label: "Before", ms: 870 },
  { label: "After", ms: 140 },
];

/**
 * Two replies on one shared clock, at real speed. The silence grows until the voice starts,
 * and stays on screen to scale, so the comparison is still readable once the motion ends.
 */
export default function VoiceDelay() {
  const [run, setRun] = useState(0);

  return (
    <div className="rounded-xl bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Text-to-speech in a cloned voice</p>
        <button
          type="button"
          onClick={() => setRun((r) => r + 1)}
          className="min-h-11 shrink-0 rounded-lg bg-ink px-4 text-sm font-semibold text-white transition-transform active:scale-95"
        >
          Replay
        </button>
      </div>
      <p className="mt-2 text-[0.95rem] text-muted">
        You give it text, and it reads it aloud. This is the delay before you hear the first word.
      </p>
      <div key={run} className="mt-3 grid gap-3">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="flex justify-between text-sm">
              <span>{r.label}</span>
              <span className="tabular-nums">{r.ms} ms delay</span>
            </p>
            <div
              className="mt-1 flex h-8 items-center"
              aria-hidden="true"
              style={{ "--wait": `${r.ms}ms`, "--rest": `${SPAN - r.ms}ms` } as CSSProperties}
            >
              <span className="silence h-full shrink-0 rounded-l bg-[#f3b3aa]" style={{ width: `${(r.ms / SPAN) * 100}%` }} />
              <span className="voice flex h-full min-w-0 flex-1 items-center justify-between overflow-hidden rounded-r bg-[#e5eafd] px-1.5">
                {heights.slice(0, Math.round((1 - r.ms / SPAN) * heights.length)).map((h, i) => (
                  <span key={i} className="w-1 rounded-full bg-blue" style={{ height: `${h}%` }} />
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 flex gap-5 text-sm">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#f3b3aa]" /> Delay
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-blue" /> Speech
        </span>
      </p>
    </div>
  );
}
