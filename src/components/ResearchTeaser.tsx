import Link from "next/link";
import Compare from "@/components/Compare";

export const streetCompare = (
  <Compare
    left={{ src: "/work/camvid-street.png", label: "The street" }}
    right={{ src: "/work/camvid-model.png", label: "What the model sees" }}
    width={880}
    height={656}
    label="Compare the street photo with the model's labels"
  />
);

export default function ResearchTeaser() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
      <div className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="text-3xl leading-tight font-bold sm:text-4xl">Teaching a model to read a new city&apos;s streets</h2>
          <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
            For my master&apos;s research, I trained a model to label every pixel of a street in the UK, then reused what it
            learned in Germany. It needed 7 rounds of training instead of 18.
          </p>
          <p className="mt-6">
            <Link href="/research" className="link">
              See the research
            </Link>
          </p>
        </div>
        {streetCompare}
      </div>
    </section>
  );
}
