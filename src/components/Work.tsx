import Link from "next/link";
import { ViewTransition } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import { caseStudies, experience } from "@/lib/data";

const projects = caseStudies.filter((c) => !experience.some((job) => job.feature === c.slug));

export default function Work() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
      <h2 className="border-t-2 border-ink pt-8 sm:pt-10 text-4xl font-bold sm:text-6xl">Personal projects</h2>
      <div className="mt-12 grid gap-20 sm:gap-28">
        {projects.map((c, i) => (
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
