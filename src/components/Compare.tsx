"use client";

import Image from "next/image";
import { useState } from "react";

type Side = { src: string; label: string };

/** Drag to compare two aligned images. A native range input keeps it usable by keyboard and touch. */
export default function Compare({
  left,
  right,
  width,
  height,
  label,
}: {
  left: Side;
  right: Side;
  width: number;
  height: number;
  label: string;
}) {
  const [at, setAt] = useState(50);
  const tag = "absolute top-3 rounded-md bg-night/85 px-2.5 py-1 text-sm text-white";

  return (
    <div className="relative overflow-hidden rounded-2xl has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-accent">
      <Image src={right.src} alt={right.label} width={width} height={height} className="h-auto w-full" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
        <Image src={left.src} alt={left.label} width={width} height={height} className="h-full w-full" />
      </div>
      <span className={`${tag} left-3`}>{left.label}</span>
      <span className={`${tag} right-3`}>{right.label}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${at}%` }}>
        <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-night shadow-lg">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={at}
        onChange={(e) => setAt(Number(e.target.value))}
        aria-label={label}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
