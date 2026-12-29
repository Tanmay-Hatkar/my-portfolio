import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import ProjectVisual, { CheckerVisual } from "@/components/ProjectVisual";
import SpotTheError from "@/components/SpotTheError";
import { caseStudies, getCase } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCase((await params).slug);
  return study ? { title: study.name, description: study.summary } : {};
}

export default async function CasePage({ params }: Props) {
  const study = getCase((await params).slug);
  if (!study) notFound();
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];

  return (
    <>
      <article className="mx-auto max-w-6xl px-5 pt-12 pb-20 sm:px-8 sm:pt-20">
        <p className="text-lg text-muted">
          <span className="font-semibold text-ink">{study.name}</span>, {study.kind}
        </p>
        <ViewTransition name={`title-${study.slug}`} share="title" default="none">
          <h1 className="mt-3 max-w-4xl text-4xl leading-[1.05] font-bold sm:text-6xl">{study.headline}</h1>
        </ViewTransition>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{study.summary}</p>
        <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-lg">
          {study.links.map((l) => (
            <a key={l.href} href={l.href} className="link">
              {l.label}
            </a>
          ))}
        </p>

        <div className="mt-12 overflow-hidden rounded-2xl *:min-h-[27rem]">
          <ProjectVisual slug={study.slug} />
        </div>

        <dl className="mt-12 grid gap-8 sm:grid-cols-3">
          {study.facts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 max-w-64 text-muted">{f.label}</dt>
              <dd className="font-display text-5xl font-bold tracking-tight text-accent">{f.value}</dd>
            </div>
          ))}
        </dl>

        {study.slug === "sublayer" && (
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <figure>
              <div className="overflow-hidden rounded-2xl *:min-h-[19rem]">
                <CheckerVisual />
              </div>
              <figcaption className="mt-3 text-muted">Every claim in a draft is checked against its source.</figcaption>
            </figure>
            <figure>
              <Image
                src="/work/sublayer-play.webp"
                alt="Sublayer explainer where sending a word lights up the experts it uses"
                width={2200}
                height={1230}
                sizes="(min-width: 1024px) 530px, 90vw"
                className="w-full rounded-2xl"
              />
              <figcaption className="mt-3 text-muted">
                An explainer you can play with: send a word and see which parts of the model wake up.
              </figcaption>
            </figure>
          </div>
        )}

        <div className="mt-16">
          {study.sections.map((s) => (
            <section
              key={s.title}
              className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-10"
            >
              <h2 className="text-2xl font-bold">{s.title}</h2>
              <div className="max-w-prose space-y-4 text-lg leading-relaxed">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <section className="reveal grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-10">
            <h2 className="text-2xl font-bold text-red">What is still weak</h2>
            <div className="max-w-prose space-y-4 text-lg leading-relaxed">
              {study.weak.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>
          <section className="grid gap-4 border-y border-line py-10 md:grid-cols-[1fr_2fr] md:gap-10">
            <h2 className="text-2xl font-bold">Built with</h2>
            <p className="max-w-prose text-lg leading-relaxed">{study.stack}</p>
          </section>
        </div>
      </article>
      {study.slug === "supernova" && <SpotTheError />}
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
        <p className="pt-12 text-muted">Read next</p>
        <Link href={`/work/${next.slug}`} className="group mt-1 inline-block">
          <span className="font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-accent sm:text-4xl">
            {next.name}
          </span>
        </Link>
      </div>
    </>
  );
}
