import Link from "next/link";
import JobVisual from "@/components/JobVisual";
import { education, experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-28">
      <h2 className="text-3xl font-bold sm:text-4xl">Experience</h2>
      <div className="mt-12 grid gap-20 sm:gap-24">
        {experience.map((job, i) => (
          <article key={job.role + job.dates} className="reveal grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
            <div
              className={`overflow-hidden rounded-2xl ${job.visual === "street" ? "" : "lg:*:min-h-[24rem]"} ${i % 2 ? "" : "lg:order-2"}`}
            >
              <JobVisual visual={job.visual} />
            </div>
            <div className="lg:pt-8">
              <h3 className="text-2xl leading-tight font-bold sm:text-3xl">{job.role}</h3>
              <p className="mt-2 text-muted">
                <span className="font-semibold text-ink">{job.company}</span>
                <br />
                {job.dates}
              </p>
              <p className="mt-5 max-w-prose text-lg leading-relaxed">{job.summary}</p>
              {job.link && (
                <p className="mt-5">
                  <Link href={job.link.href} className="link">
                    {job.link.label}
                  </Link>
                </p>
              )}
              <details className="more mt-4">
                <summary className="inline-flex min-h-11 items-center gap-2.5 font-semibold transition-colors hover:text-blue">
                  <svg viewBox="0 0 24 24" className="h-7 w-7 rounded-full bg-ink p-1.5 text-white" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  <span className="when-closed">More details</span>
                  <span className="when-open">Fewer details</span>
                </summary>
                <ul className="max-w-prose list-disc space-y-3 pt-4 pl-5 leading-relaxed marker:text-blue">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <p className="mt-4 max-w-prose pb-1 text-muted">
                  <span className="font-semibold text-ink">Tools:</span> {job.tools}
                </p>
              </details>
            </div>
          </article>
        ))}
      </div>

      <h2 className="mt-24 text-3xl font-bold sm:mt-32 sm:text-4xl">Education</h2>
      <div className="reveal mt-8 grid gap-5 border-y border-line py-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <h3 className="text-2xl font-bold">{education.degree}</h3>
          <p className="mt-2 text-muted">
            <span className="font-semibold text-ink">{education.school}</span>
            <br />
            {education.dates}
          </p>
        </div>
        <div className="max-w-prose space-y-3 text-lg leading-relaxed">
          <p>{education.grade}</p>
          <p>{education.topics}</p>
        </div>
      </div>
    </section>
  );
}
