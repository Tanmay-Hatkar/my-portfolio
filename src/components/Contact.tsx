import Image from "next/image";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { personal } from "@/lib/data";

const outline = "btn gap-2 border border-line bg-card hover:border-muted";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="border-t-2 border-ink pt-12 sm:pt-16">
        <div className="reveal flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
          <Image
            src="/headshot.jpg"
            alt="Tanmay Hatkar"
            width={400}
            height={400}
            className="h-36 w-36 shrink-0 rounded-2xl object-cover sm:h-52 sm:w-52"
          />
          <div>
            <h2 className="text-3xl leading-tight font-bold sm:text-5xl">Hiring for ML or LLM work? Let&apos;s talk.</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
              I&apos;m happy to talk about ML, LLM and AI evaluation roles, or a problem you&apos;re stuck on.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`mailto:${personal.email}`} className="btn gap-2 bg-accent text-on-accent">
                <MailIcon className="h-5 w-5" /> Email me
              </a>
              <a href={personal.linkedin} className={outline}>
                <LinkedInIcon className="h-5 w-5" /> LinkedIn
              </a>
              <a href={personal.github} className={outline}>
                <GitHubIcon className="h-5 w-5" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
