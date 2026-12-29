import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
      <h2 className="text-3xl font-bold sm:text-4xl">Experience</h2>
      <div className="mt-8">
        {experience.map((job) => (
          <div key={job.role + job.dates} className="reveal grid gap-3 border-t border-line py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
            <div>
              <h3 className="text-xl font-bold">{job.role}</h3>
              <p className="mt-1 text-muted">{job.company}</p>
              <p className="text-muted">{job.dates}</p>
            </div>
            <div className="max-w-prose space-y-3 text-lg leading-relaxed">
              {job.points.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        ))}
        <div className="reveal grid gap-3 border-y border-line py-8 md:grid-cols-[1fr_1.6fr] md:gap-10">
          <div>
            <h3 className="text-xl font-bold">MSc, Computer Science</h3>
            <p className="mt-1 text-muted">Lakehead University</p>
            <p className="text-muted">Sep 2023 to May 2025</p>
          </div>
          <p className="max-w-prose text-lg leading-relaxed">Computer vision and transfer learning. Graduated with 90.33%.</p>
        </div>
      </div>
    </section>
  );
}
