import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import InView from "@/components/InView";

const bars = [30, 55, 85, 60, 100, 70, 40, 75, 95, 50, 65, 35];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Tile({ href, title, note, children }: { href: string; title: string; note: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="flex flex-col overflow-hidden rounded-2xl bg-raise transition-colors hover:bg-stage focus-visible:bg-stage"
    >
      <span className="relative block h-28 overflow-hidden sm:h-40" aria-hidden="true">
        {children}
      </span>
      <span className="block p-4 sm:px-5">
        <span className="block font-semibold">{title}</span>
        <span className="mt-0.5 block text-sm leading-snug text-night-muted">{note}</span>
      </span>
    </a>
  );
}

/** Four kinds of work at a glance. Each plays once and links to the details. */
export default function RangeTiles() {
  return (
    <InView className="grid grid-cols-2 gap-3 sm:gap-4">
      <Tile href="#judge" title="Translation" note="English to Mandarin, and testing its quality">
        <span className="flex h-full flex-col justify-center gap-1 px-4 sm:px-5">
          <span className="text-sm text-night-muted sm:text-base">Good morning</span>
          <span className="tile-in text-3xl font-bold sm:text-5xl" style={delay(0.7)} lang="zh">
            早上好
          </span>
        </span>
      </Tile>
      <Tile href="#speed" title="Speech" note="Text read aloud in a cloned voice">
        <span className="flex h-full items-center justify-between px-4 sm:px-6">
          {bars.map((h, i) => (
            <span
              key={i}
              className="tile-bar w-1.5 rounded-full bg-accent sm:w-2"
              style={{ height: `${h * 0.7}%`, ...delay(0.9 + i * 0.06) }}
            />
          ))}
        </span>
      </Tile>
      <Tile href="#street" title="Computer vision" note="Labelling every pixel of a street">
        <Image src="/work/camvid-street.png" alt="" width={880} height={560} className="h-full w-full object-cover" />
        <span className="tile-wipe absolute inset-0" style={delay(1.2)}>
          <Image src="/work/camvid-model.png" alt="" width={880} height={560} className="h-full w-full object-cover" />
        </span>
      </Tile>
      <Tile href="#projects" title="My own products" note="A live AI news site and an Android app">
        <Image
          src="/work/sublayer-home.webp"
          alt=""
          width={2200}
          height={1520}
          sizes="280px"
          className="absolute top-4 left-4 w-[82%] max-w-none rounded-md"
        />
        <Image
          src="/work/hyperfocus-today.png"
          alt=""
          width={780}
          height={1584}
          sizes="90px"
          className="tile-in absolute top-7 right-4 w-[27%] rounded-lg border-2 border-edge"
          style={delay(1.5)}
        />
      </Tile>
    </InView>
  );
}
