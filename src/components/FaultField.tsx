"use client";

import { useEffect, useRef, useState } from "react";

const FAULTS = 9;
const GAP = 30;
const REACH = 46;

type Mark = { x: number; y: number; bad: boolean; found: number };

/** A grid of check marks with a few planted mirror-image ones. The lens finds them. */
export default function FaultField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [found, setFound] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const look = getComputedStyle(canvas);
    const coral = look.getPropertyValue("--coral");
    const marksRgb = look.getPropertyValue("--mark-rgb");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let marks: Mark[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;
    const lens = { x: 0, y: 0 };

    const plant = () => {
      const cols = Math.floor(w / GAP);
      const rows = Math.floor(h / GAP);
      const ox = (w - (cols - 1) * GAP) / 2;
      const oy = (h - (rows - 1) * GAP) / 2;
      marks = Array.from({ length: cols * rows }, (_, i) => ({
        x: ox + (i % cols) * GAP,
        y: oy + Math.floor(i / cols) * GAP,
        bad: false,
        found: 0,
      }));
      let left = Math.min(FAULTS, marks.length);
      while (left > 0) {
        const m = marks[Math.floor(Math.random() * marks.length)];
        if (!m.bad) {
          m.bad = true;
          left--;
        }
      }
      setFound(0);
    };

    const draw = (now: number) => {
      // One catch as a demonstration, then the lens waits for the visitor.
      const shownOne = marks.some((m) => m.found);
      const target =
        pointer ??
        (shownOne
          ? lens
          : {
              x: w / 2 + Math.sin(now / 2600) * w * 0.4,
              y: h / 2 + Math.sin(now / 1700 + 1) * h * 0.38,
            });
      lens.x += (target.x - lens.x) * 0.12;
      lens.y += (target.y - lens.y) * 0.12;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      let total = 0;
      let fresh = false;

      for (const m of marks) {
        const d = still ? Infinity : Math.hypot(m.x - lens.x, m.y - lens.y);
        const near = Math.max(0, 1 - d / 110);
        if (m.bad && !m.found && d < REACH * 0.7) {
          m.found = now;
          fresh = true;
        }
        if (m.found) total++;
        const shown = m.found > 0 || (still && m.bad);
        const s = 4.5 * (1 + near * 0.75);
        const dir = m.bad ? -1 : 1;
        ctx.strokeStyle = shown ? coral : `rgba(${marksRgb},${0.3 + near * 0.7})`;
        ctx.lineWidth = shown ? 2.4 : 1.6 + near * 0.6;
        ctx.beginPath();
        ctx.moveTo(m.x - s * dir, m.y);
        ctx.lineTo(m.x - s * 0.25 * dir, m.y + s * 0.75);
        ctx.lineTo(m.x + s * 1.1 * dir, m.y - s * 0.85);
        ctx.stroke();
        if (shown) {
          const p = still ? 1 : Math.min(1, (now - m.found) / 380);
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 13, -1, -1 + Math.PI * 2 * p);
          ctx.stroke();
        }
      }

      if (!still) {
        ctx.strokeStyle = "rgba(233,237,248,0.55)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, REACH, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (fresh) setFound(total);
      if (visible && !still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (box.width === w && box.height === h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lens.x = w / 2;
      lens.y = h / 2;
      plant();
      if (still) draw(performance.now());
    };

    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
    };
    const leave = () => {
      pointer = null;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible && !still) frame = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <figure>
      <canvas ref={canvasRef} aria-hidden="true" className="h-60 w-full touch-pan-y sm:h-80 lg:h-[26rem]" />
      <figcaption className="mt-3 flex justify-between gap-4 text-sm text-night-muted">
        <span aria-live="polite">
          {found === 0 && `I planted ${FAULTS} backwards checks in here.`}
          {found > 0 && found < FAULTS && "Your turn: move the lens to catch the rest."}
          {found === FAULTS && "You caught every one. This is what I do with AI."}
        </span>
        <span className="shrink-0 font-semibold text-night-text tabular-nums">
          {found} of {FAULTS}
        </span>
      </figcaption>
    </figure>
  );
}
