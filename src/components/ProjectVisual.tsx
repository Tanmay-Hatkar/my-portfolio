import Image from "next/image";
import type { CSSProperties } from "react";
import InView from "@/components/InView";
import type { Slug } from "@/lib/data";

const css = (vars: Record<string, string>) => vars as CSSProperties;

function JudgeVisual() {
  return (
    <InView className="@container grid h-full content-center gap-4 bg-[#dfe5fb] p-6 sm:p-8">
      <div className="step rounded-xl bg-card p-5">
        <p className="text-sm text-muted">Asked for Spanish. Got back:</p>
        <p className="mt-1 text-lg font-medium">“The ferry leaves at noon.”</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="step rounded-xl bg-card p-4 @sm:p-5" style={css({ "--d": ".5s" })}>
          <p className="text-sm text-muted">Judge, before</p>
          <p className="font-display relative mt-1 inline-block text-3xl font-bold @sm:text-5xl @lg:text-6xl">
            10/10
            <span className="strike absolute top-1/2 -left-1 h-1.5 w-[108%] rounded-full bg-red" />
          </p>
        </div>
        <div className="step rounded-xl bg-ink p-4 @sm:p-5 text-white" style={css({ "--d": "1.9s" })}>
          <p className="text-sm text-night-muted">After the fix</p>
          <p className="font-display mt-1 text-xl leading-tight font-bold @sm:text-3xl @lg:text-4xl">Caught</p>
        </div>
      </div>
    </InView>
  );
}

function PhonesVisual() {
  const shot = "absolute w-[46%] max-w-48 overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-ink";
  return (
    <div className="phones relative flex h-full min-h-[25rem] items-center justify-center overflow-hidden bg-[#fbe3d0]">
      {[
        ["chat", "Hyperfocus chat, turning a sentence into a planned task"],
        ["goals", "Hyperfocus weekly goals"],
        ["today", "Hyperfocus Today screen with a guarded focus block"],
      ].map(([name, alt]) => (
        <div key={name} className={shot}>
          <Image src={`/work/hyperfocus-${name}.png`} alt={alt} width={780} height={1584} sizes="224px" />
        </div>
      ))}
    </div>
  );
}

function SublayerVisual() {
  return (
    <div className="grid h-full items-center bg-[#cfe3df] p-5 sm:p-8">
      <div className="relative pb-[8%]">
        <Image
          src="/work/sublayer-home.webp"
          alt="Sublayer home page, with one column per story showing how deep it goes"
          width={2200}
          height={1520}
          sizes="(min-width: 1024px) 900px, 90vw"
          className="w-[88%] rounded-lg shadow-[0_12px_32px_#0d2b2f33] sm:rounded-xl"
        />
        <Image
          src="/work/sublayer-story.webp"
          alt="A Sublayer story on a phone"
          width={780}
          height={1584}
          sizes="(min-width: 1024px) 300px, 30vw"
          className="absolute right-0 bottom-0 w-[27%] rounded-xl border-[3px] border-ink sm:rounded-2xl sm:border-4"
        />
      </div>
    </div>
  );
}

export function CheckerVisual() {
  const good = "#cfeadd";
  return (
    <InView className="grid h-full content-center bg-[#d8ebe4] p-6 sm:p-10">
      <div className="rounded-xl bg-card p-6 sm:p-7">
        <p className="text-sm text-muted">A draft being checked (example)</p>
        <p className="mt-3 text-lg leading-loose font-medium sm:text-xl sm:leading-loose">
          <span className="mark" style={css({ "--tone": good, "--d": ".4s" })}>
            The model has 7 billion parameters
          </span>{" "}
          and{" "}
          <span className="mark" style={css({ "--tone": good, "--d": "1s" })}>
            its weights are open
          </span>
          .{" "}
          <span className="mark" style={css({ "--tone": "#fbd3ce", "--d": "1.6s" })}>
            It is the fastest in its class
          </span>
          .
        </p>
        <p className="step mt-5 border-t border-line pt-4 text-red" style={css({ "--d": "2.2s" })}>
          Only the company says this. Rewrite it as their claim.
        </p>
      </div>
    </InView>
  );
}

export default function ProjectVisual({ slug }: { slug: Slug }) {
  if (slug === "supernova") return <JudgeVisual />;
  if (slug === "hyperfocus") return <PhonesVisual />;
  return <SublayerVisual />;
}
