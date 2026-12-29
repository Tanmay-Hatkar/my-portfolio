import Link from "next/link";
import { ViewTransition } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import { caseStudies } from "@/lib/data";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
      <h2 className="text-3xl font-bold sm:text-4xl">Three things I built, and how they failed first</h2>
      <div className="mt-12 grid gap-20 sm:gap-28">
        {caseStudies.map((c, i) => (
          <article key={c.slug} className="reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className={`overflow-hidden rounded-2xl lg:min-h-[27rem] lg:*:min-h-[27rem] ${i % 2 ? "lg:order-2" : ""}`}>
              <ProjectVisual slug={c.slug} />
            </div>
            <div>
              <p className="text-muted">
                <span className="font-semibold text-ink">{c.name}</span>, {c.kind}
              </p>
              <ViewTransition name={`title-${c.slug}`} share="title" default="none">
                <h3 className="mt-2 text-3xl leading-tight font-bold sm:text-4xl">{c.headline}</h3>
              </ViewTransition>
              <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">{c.summary}</p>
              <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                <Link href={`/work/${c.slug}`} className="link">
                  Read the {c.name} story
                </Link>
                <a href={c.links[0].href} className="link">
                  {c.links[0].label}
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
