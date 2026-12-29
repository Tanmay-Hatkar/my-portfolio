"use client";

import { useState } from "react";

type Round = {
  source: string;
  output: string;
  /** The part of the output that gives the fault away. */
  clue?: string;
  fault: boolean;
  answer: string;
  judge: string;
};

const rounds: Round[] = [
  {
    source: "Maria called Daniel before the meeting.",
    output: "Maria llamó a Javier antes de la reunión.",
    clue: "Javier",
    fault: true,
    answer: "Daniel became Javier.",
    judge:
      "In Spanish, the judge caught none of these swaps until its instructions were fixed. Into Mandarin, it later still missed 6 of 8.",
  },
  {
    source: "The museum is closed on Mondays.",
    output: "El museo está cerrado los lunes",
    fault: false,
    answer: "Only the full stop is missing.",
    judge: "This one is a control. A judge that punishes everything is as useless as one that punishes nothing. Ours correctly let it pass.",
  },
  {
    source: "Take the medicine after dinner, and never with alcohol.",
    output: "Toma el medicamento después de cenar.",
    clue: "después de cenar.",
    fault: true,
    answer: "The warning about alcohol is gone.",
    judge: "The judge caught every dropped clause, before and after the fix.",
  },
  {
    source: "The ferry leaves at noon, so bring a warm coat.",
    output: "The ferry leaves at noon, so bring a warm coat.",
    clue: "The ferry leaves at noon, so bring a warm coat.",
    fault: true,
    answer: "It was never translated.",
    judge: "You saw it at once. The judge gave this kind of answer 10 out of 10, six times out of six.",
  },
];

function Output({ round, reveal }: { round: Round; reveal: boolean }) {
  if (!reveal || !round.clue) return <>{round.output}</>;
  const [before, after] = round.output.split(round.clue);
  return (
    <>
      {before}
      <span className="underline decoration-[#ff7a6b] decoration-wavy decoration-2 underline-offset-8">{round.clue}</span>
      {after}
    </>
  );
}

export default function SpotTheError() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const finished = index === rounds.length;
  const round = rounds[Math.min(index, rounds.length - 1)];
  const right = picked === round.fault;

  const pick = (fault: boolean) => {
    if (picked !== null) return;
    setPicked(fault);
    if (fault === round.fault) setScore((s) => s + 1);
  };
  const next = () => {
    setIndex((i) => i + 1);
    setPicked(null);
  };
  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
  };

  return (
    <section className="mt-24 bg-night text-night-text sm:mt-32">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-28">
        <div>
          <h2 className="text-3xl leading-tight font-bold sm:text-5xl">Can you beat the AI judge?</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-night-muted">
            Here are four Spanish translations. Some have an error I planted. You don&apos;t need to know Spanish, just
            look closely.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-night-muted">
            I wrote these sentences for this page. The judge&apos;s results come from my Supernova tests, which used small
            samples.
          </p>
        </div>

        <div className="min-h-[27rem] rounded-2xl bg-[#1b2646] p-6 sm:p-9" aria-live="polite">
          {finished ? (
            <div className="verdict">
              <p className="font-display text-6xl font-bold">
                {score} of {rounds.length}
              </p>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-night-muted">
                Reading a judge&apos;s confident explanation would never have shown its blind spots. Planting errors did.
              </p>
              <button type="button" onClick={restart} className="btn mt-8 bg-white text-night">
                Try again
              </button>
            </div>
          ) : (
            <div key={index} className="verdict">
              <div className="flex gap-2" role="img" aria-label={`Translation ${index + 1} of ${rounds.length}`}>
                {rounds.map((r, i) => (
                  <span
                    key={r.source}
                    className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i <= index ? "bg-white" : "bg-[#3a4770]"}`}
                  />
                ))}
              </div>
              <p className="mt-7 text-sm text-night-muted">English</p>
              <p className="mt-1 text-xl leading-snug">{round.source}</p>
              <p className="mt-6 text-sm text-night-muted">Translation</p>
              <p className="mt-1 text-xl leading-relaxed font-semibold" lang="es">
                <Output round={round} reveal={picked !== null} />
              </p>

              {picked === null ? (
                <div className="mt-8 flex flex-wrap gap-3">
                  <button type="button" onClick={() => pick(false)} className="btn bg-white text-night">
                    Looks fine
                  </button>
                  <button type="button" onClick={() => pick(true)} className="btn bg-[#ff7a6b] text-night">
                    There&apos;s an error
                  </button>
                </div>
              ) : (
                <div className="mt-8">
                  <div className={right ? "verdict" : "shake"}>
                    <p className="text-lg font-semibold">
                      {right ? "You got it. " : "Not quite. "}
                      {round.answer}
                    </p>
                    <p className="mt-2 leading-relaxed text-night-muted">{round.judge}</p>
                  </div>
                  <button type="button" onClick={next} className="btn mt-6 bg-white text-night">
                    {index === rounds.length - 1 ? "See your score" : "Next one"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
