import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Compare from "@/components/Compare";
import InView from "@/components/InView";
import StreetCompare from "@/components/StreetCompare";
import { papers, researchCode } from "@/lib/data";

export const metadata: Metadata = {
  title: "Research",
  description: "Street-scene segmentation, and reusing what a model learned in one country to train faster in another.",
};

const runs = [
  { label: "Starting from scratch", epochs: 18, tone: "bg-[#9aa6c8]" },
  { label: "Reusing the UK model", epochs: 7, tone: "bg-blue" },
];

export default function Research() {
  return (
    <article className="mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8 sm:pt-20">
      <h1 className="max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl">
        Teaching a model to read a new city&apos;s streets
      </h1>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
        A self-driving car needs to know what every pixel is: road, wall, person, sky. Labelling those pixels by hand is
        slow, so I studied how much a model can carry over from one country to another.
      </p>

      <section className="mt-14 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <StreetCompare />
        <div>
          <h2 className="text-3xl font-bold">First, learn one place well</h2>
          <p className="mt-4 text-lg leading-relaxed">
            I trained three sizes of a model called SegFormer on CamVid, a set of 701 images of British streets. The largest reached 82.4%
            mIoU, which measures how closely the predicted shapes overlap the real ones.
          </p>
        </div>
      </section>

      <section className="reveal mt-24">
        <h2 className="text-3xl font-bold">Then move to Germany</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">
          The German set has only about 200 images. Starting from the British model, training settled in 7 rounds instead of
          18.
        </p>
        <InView className="mt-8 grid gap-6">
          {runs.map((r) => (
            <div key={r.label}>
              <p className="flex justify-between text-lg">
                <span>{r.label}</span>
                <span className="font-semibold tabular-nums">{r.epochs} rounds</span>
              </p>
              <div className="mt-2 h-5 overflow-hidden rounded-md bg-[#e1e6f1]">
                <div
                  className={`bar h-full rounded-md ${r.tone}`}
                  style={{ width: `${(r.epochs / 18) * 100}%`, "--t": `${r.epochs / 7}s` } as CSSProperties}
                />
              </div>
            </div>
          ))}
        </InView>
      </section>

      <section className="reveal mt-24">
        <h2 className="text-3xl font-bold">A small gain overall, a large one for walls</h2>
        <p className="mt-4 max-w-prose text-lg leading-relaxed">
          Overall mIoU rose only from 52.08% to 53.42%. Walls improved far more, from 49.5% to 64.8%. The time saved
          matters more than the headline score. Drag to compare the two models on the same German road.
        </p>
        <div className="mt-8">
          <Compare
            left={{ src: "/work/kitti-baseline.png", label: "From scratch" }}
            right={{ src: "/work/kitti-transfer.png", label: "With UK model" }}
            width={1152}
            height={345}
            label="Compare the model trained from scratch with the one that reused the UK model"
          />
        </div>
      </section>

      <section className="reveal mt-24">
        <h2 className="text-3xl font-bold">Papers and code</h2>
        <ul className="mt-6 border-t border-line">
          {papers.map((p) => (
            <li key={p.href} className="border-b border-line py-6">
              <a href={p.href} className="link text-lg">
                {p.title}
              </a>
              <p className="mt-2 text-muted">{p.venue}</p>
            </li>
          ))}
          <li className="border-b border-line py-6">
            <a href={researchCode} className="link text-lg">
              Training code
            </a>
          </li>
        </ul>
        <p className="mt-6 max-w-prose text-muted">
          The second paper adds Indian streets and heatmaps that show where the model is unsure. Written with Saad B. Ahmed and,
          on the second paper, Abhinav Pandey. Images are from the ICMVA paper, using the CamVid and KITTI datasets.
        </p>
      </section>
    </article>
  );
}
