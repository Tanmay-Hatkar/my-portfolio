import type { CSSProperties } from "react";
import InView from "@/components/InView";
import { JudgeVisual } from "@/components/ProjectVisual";
import StreetCompare from "@/components/StreetCompare";
import VoiceDelay from "@/components/VoiceDelay";
import type { Job } from "@/lib/data";

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

function SpeedVisual() {
  return (
    <InView className="grid h-full content-center gap-4 bg-[#fbe9c6] p-5 sm:p-8">
      <div className="rounded-xl bg-card p-5">
        <p className="step ml-auto w-fit rounded-2xl rounded-br-sm bg-ink px-4 py-2.5 text-white">
          Get 500 English–French pairs
        </p>
        <p className="step mt-3 text-green" style={delay(".7s")}>
          Settings written and checked
        </p>
        <p className="step mt-3 flex flex-wrap items-baseline gap-x-3" style={delay("1.3s")}>
          <span className="font-display text-3xl font-bold tracking-tight">10 seconds</span>
          <span className="text-muted">
            was <s>30 minutes</s>
          </span>
        </p>
      </div>
      <VoiceDelay />
    </InView>
  );
}

function DatabaseVisual() {
  return (
    <InView className="grid h-full content-center bg-[#e6def5] p-6 sm:p-10">
      <div className="grid grid-cols-5 gap-2 sm:gap-3" aria-hidden="true">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            className={`h-10 rounded-md sm:h-12 ${i < 13 ? "bg-[#5b3fa0]" : "freed"}`}
            style={delay(`${0.5 + (i - 13) * 0.14}s`)}
          />
        ))}
      </div>
      <p className="mt-6 text-lg">
        <span className="font-display text-4xl font-bold tracking-tight">35%</span> less database resource use
      </p>
    </InView>
  );
}

export default function JobVisual({ visual }: { visual: Job["visual"] }) {
  if (visual === "judge") return <JudgeVisual />;
  if (visual === "speed") return <SpeedVisual />;
  if (visual === "street") return <StreetCompare />;
  return <DatabaseVisual />;
}
