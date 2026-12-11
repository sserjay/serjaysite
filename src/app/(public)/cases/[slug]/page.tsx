export const instant = false;

import Container from "@/components/shared/container";
import { CASES_DATA } from "@/config/cases.data";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Target } from "lucide-react";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;

  const project = CASES_DATA.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const technologies = [...new Set(Object.values(project.stack).flat())];

  return (
    <main>
      {/* Navigation */}
      <Container>
        <div className="pt-8">
          <Link
            href="/#cases"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to selected work
          </Link>
        </div>

        {/* Hero */}
        <section className="pt-12 pb-12 md:pt-20 md:pb-16">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <span>{project.category}</span>
            <span className="size-1 rounded-full bg-muted-foreground" />
            <span>{project.type}</span>
            <span className="size-1 rounded-full bg-muted-foreground" />
            <span>{project.year}</span>
          </div>

          <div className="max-w-4xl">
            <h1 className="text-5xl font-semibold tracking-tight md:text-7xl">
              {project.name}
              <span className="text-muted-foreground">.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted-foreground md:text-2xl">
              {project.tagline}
            </p>

            <p className="mt-6 max-w-2xl leading-7 text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Visit live website
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* Cover image */}
        <section className="relative aspect-video overflow-hidden rounded-2xl border bg-muted">
          <Image
            src={project.image}
            alt={`${project.name} preview`}
            fill
            sizes="(max-width: 768px) 100vw, 1200px"
            className="object-cover object-top"
          />
        </section>

        {/* Project overview */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              01 / Overview
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              About the project
            </h2>
          </div>

          <div className="space-y-8">
            <p className="text-lg leading-8 text-muted-foreground">
              {project.overview}
            </p>

            <div>
              <h3 className="mb-3 flex items-center gap-2 font-semibold">
                <Target size={18} />
                The problem
              </h3>
              <p className="leading-7 text-muted-foreground">
                {project.problem}
              </p>
            </div>
          </div>
        </section>

        {/* Goals */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              02 / Objectives
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Project goals
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.goals.map((goal, index) => (
              <div
                key={goal}
                className="flex gap-3 rounded-xl border bg-card p-5"
              >
                <span className="text-sm font-medium text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-6">{goal}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              03 / Functionality
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Key features
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              The core functionality and experiences that make up the product.
            </p>
          </div>

          <div className="divide-y">
            {project.features.map((feature, index) => (
              <div
                key={feature.name}
                className="grid gap-3 py-6 sm:grid-cols-[40px_1fr]"
              >
                <span className="text-sm text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-semibold">{feature.name}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              04 / Approach
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Development process
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              From the initial concept to the final product experience.
            </p>
          </div>

          <div className="space-y-8">
            {project.process.map((step) => (
              <div key={step.step} className="flex gap-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border text-xs font-medium text-muted-foreground">
                  {step.step}
                </div>

                <div className="flex-1 border-b pb-8">
                  <h3 className="font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              05 / Problem solving
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Challenges & solutions
            </h2>
          </div>

          <div className="space-y-6">
            {project.challenges.map((challenge) => (
              <article
                key={challenge.title}
                className="rounded-xl border bg-card p-6"
              >
                <h3 className="text-lg font-semibold">{challenge.title}</h3>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Challenge
                    </span>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {challenge.problem}
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Solution
                    </span>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">
                      {challenge.solution}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              06 / Outcome
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Project results
            </h2>
          </div>

          <div className="space-y-4">
            {project.results.map((result) => (
              <div key={result} className="flex items-start gap-3">
                <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check size={14} />
                </div>
                <p className="leading-7 text-muted-foreground">{result}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        {technologies.length > 0 && (
          <section className="grid gap-10 border-b py-20 md:grid-cols-[1fr_2fr] md:gap-20">
            <div>
              <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                07 / Technologies
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Tech stack
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Tools and technologies used to build the project.
              </p>
            </div>

            <div className="flex flex-wrap content-start gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border bg-card px-4 py-2.5 text-sm font-medium"
                >
                  {technology}
                </span>
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}
