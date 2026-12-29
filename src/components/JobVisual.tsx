import type { CSSProperties } from "react";
import InView from "@/components/InView";
import PlantError from "@/components/PlantError";
import StreetCompare from "@/components/StreetCompare";
import VoiceDelay from "@/components/VoiceDelay";
import type { Job } from "@/lib/data";

const vars = (v: Record<string, string>) => v as CSSProperties;

/** Each highlighted word in the request becomes the setting of the same colour. */
const settings = [
  { word: "500", name: "Rows", value: "500", tone: "var(--tone-1)" },
  { word: "English", name: "From", value: "English", tone: "var(--tone-2)" },
  { word: "French", name: "To", value: "French", tone: "var(--tone-3)" },
  { word: "OPUS", name: "Dataset", value: "OPUS", tone: "var(--tone-4)" },
];

function Word({ i }: { i: number }) {
  return (
    <span className="mark" style={vars({ "--tone": settings[i].tone, "--d": `${0.3 + i * 0.55}s` })}>
      {settings[i].word}
    </span>
  );
}

function SpeedVisual() {
  return (
    <InView className="grid h-full content-center gap-4 bg-wash p-5 sm:p-8">
      <div className="rounded-xl bg-card p-5">
        <p className="font-semibold">You type a sentence. It sets up the data job.</p>
        <p className="mt-3 text-lg leading-relaxed">
          “Get <Word i={0} /> <Word i={1} />–<Word i={2} /> pairs from <Word i={3} />”
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {settings.map((s, i) => (
            <div
              key={s.name}
              className="step rounded-lg px-3 py-2"
              style={{ background: s.tone, ...vars({ "--d": `${0.55 + i * 0.55}s` }) }}
            >
              <dt className="text-sm">{s.name}</dt>
              <dd className="font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          About <strong>10 seconds</strong>. By hand, it took <strong>30 minutes</strong>.
        </p>
      </div>
      <VoiceDelay />
    </InView>
  );
}

/** Still on purpose: the two columns explain an index better than movement would. */
function DatabaseVisual() {
  const column = (title: string, read: (i: number) => boolean, caption: string) => (
    <div>
      <p className="font-semibold">{title}</p>
      <div className="mt-3 grid gap-1.5" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className={`h-4 rounded ${i === 6 ? "bg-green" : read(i) ? "bg-accent" : "bg-unread"}`} />
        ))}
      </div>
      <p className="mt-3 text-[0.95rem] leading-snug">{caption}</p>
    </div>
  );
  return (
    <div className="grid h-full content-center gap-6 bg-wash p-6 sm:p-8">
      <div className="grid grid-cols-2 gap-5 sm:gap-8">
        {column("No index", () => true, "Reads row after row to find the one you need")}
        {column("With an index", () => false, "Goes straight to it")}
      </div>
      <p className="text-lg leading-snug">
        Adding missing indexes and rewriting repeated queries cut database resource use by <strong>35%</strong>.
      </p>
    </div>
  );
}

export default function JobVisual({ visual }: { visual: Job["visual"] }) {
  if (visual === "judge") return <PlantError />;
  if (visual === "speed") return <SpeedVisual />;
  if (visual === "street") return <StreetCompare />;
  return <DatabaseVisual />;
}
