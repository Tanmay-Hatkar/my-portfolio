import FaultField from "@/components/FaultField";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { personal } from "@/lib/data";
import { hasResume } from "@/lib/resume";

const ghost = "btn border border-[#3a4770] text-night-text hover:border-night-muted";

export default function Hero() {
  return (
    <section className="bg-night text-night-text">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pt-16 lg:pb-24">
        <div>
          <h1 className="rise text-5xl leading-[1.02] font-bold sm:text-6xl xl:text-7xl">
            I test whether AI{" "}
            <span className="relative inline-block">
              really
              <svg
                viewBox="0 0 200 16"
                preserveAspectRatio="none"
                className="pencil absolute -bottom-1.5 left-0 h-3 w-full"
                aria-hidden="true"
              >
                <path
                  d="M3 10C45 4 88 3 128 6c26 2 48 3 69 0-38 1-82 3-118 8"
                  pathLength={1}
                  fill="none"
                  stroke="#ff7a6b"
                  strokeWidth={4}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>{" "}
            works.
          </h1>
          <p className="rise mt-7 max-w-lg text-lg leading-relaxed text-night-muted" style={{ animationDelay: ".12s" }}>
            I&apos;m Tanmay, an ML engineer and team lead at VoSyn in {personal.location}. I build LLM systems, then plant
            errors in them to find out what they miss.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".22s" }}>
            <a href="#experience" className="btn bg-white text-night">
              See my experience
            </a>
            {hasResume && (
              <a href="/resume.pdf" className={ghost}>
                Resume
              </a>
            )}
            <a href={personal.github} className={`${ghost} gap-2`}>
              <GitHubIcon className="h-5 w-5" /> GitHub
            </a>
            <a href={personal.linkedin} className={`${ghost} gap-2`}>
              <LinkedInIcon className="h-5 w-5" /> LinkedIn
            </a>
          </div>
        </div>
        <FaultField />
      </div>
    </section>
  );
}
