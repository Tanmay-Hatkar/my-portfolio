import Link from "next/link";
import { ViewTransition } from "react";
import ProjectVisual from "@/components/ProjectVisual";
import { education, experience, getCase } from "@/lib/data";

const row = "grid gap-5 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-12 sm:py-12";
const list = "max-w-prose list-disc space-y-3 pl-5 text-lg leading-relaxed marker:text-blue";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
      <h2 className="text-3xl font-bold sm:text-4xl">Experience</h2>
      <div className="mt-10">
        {experience.map((job) => {
          const study = job.feature && getCase(job.feature);
          return (
            <article key={job.role + job.dates} className={row}>
              <div className="self-start md:sticky md:top-24">
                <h3 className="text-xl leading-snug font-bold sm:text-2xl">{job.role}</h3>
                <p className="mt-2 text-muted">{job.company}</p>
                <p className="text-muted">{job.dates}</p>
              </div>
              <div className="reveal">
                <ul className={list}>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-5 max-w-prose text-muted">
                  <span className="font-semibold text-ink">Tools:</span> {job.tools}
                </p>
                {job.link && (
                  <p className="mt-5">
                    <Link href={job.link.href} className="link">
                      {job.link.label}
                    </Link>
                  </p>
                )}
                {study && (
                  <div className="mt-8 grid overflow-hidden rounded-2xl bg-card lg:grid-cols-[1.15fr_1fr]">
                    <ProjectVisual slug={study.slug} />
                    <div className="self-center p-6 sm:p-8">
                      <ViewTransition name={`title-${study.slug}`} share="title" default="none">
                        <h4 className="font-display text-2xl leading-tight font-bold tracking-tight">{study.headline}</h4>
                      </ViewTransition>
                      <p className="mt-3 leading-relaxed text-muted">
                        How I tested the judge before trusting its scores, and what it still misses.
                      </p>
                      <p className="mt-5">
                        <Link href={`/work/${study.slug}`} className="link">
                          Read the {study.name} story
                        </Link>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <h2 className="mt-14 text-3xl font-bold sm:mt-20 sm:text-4xl">Education</h2>
      <div className={`mt-10 border-b ${row}`}>
        <div>
          <h3 className="text-xl font-bold sm:text-2xl">{education.degree}</h3>
          <p className="mt-2 text-muted">{education.school}</p>
          <p className="text-muted">{education.dates}</p>
        </div>
        <div className="max-w-prose space-y-3 text-lg leading-relaxed">
          <p>{education.grade}</p>
          <p>{education.topics}</p>
        </div>
      </div>
    </section>
  );
}
