import { CASES_DATA } from "@/config/cases.data";
import Container from "../shared/container";
import Heading from "../shared/heading";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function Cases() {
  return (
    <section id="cases" className="bg-secondary py-20 md:py-28">
      <Container>
        <Heading title="Selected work." subtitle="02 / Case Studies" />

        <div className="space-y-4">
          {CASES_DATA.map((project, index) => (
            <article
              key={project.slug}
              className="group grid overflow-hidden rounded-2xl border bg-card md:grid-cols-2 shadow"
            >
              {/* Image */}
              <Link
                href={`/cases/${project.slug}`}
                className="relative min-h-70 overflow-hidden bg-muted md:min-h-105"
              >
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </Link>

              <div className="flex flex-col justify-center p-6 md:p-10 lg:p-12">
                <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-wider text-muted-foreground">
                  <span>
                    {project.category} / {project.type}
                  </span>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="mt-8">
                  <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Tech stack
                  </span>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.values(project.stack)
                      .flat()
                      .map((technology, index) => (
                        <span
                          key={`${technology}-${index}`}
                          className="rounded-md border bg-secondary px-2.5 py-1.5 text-xs font-medium text-muted-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Button className="px-6 py-5 w-full lg:w-fit" asChild>
                    <Link href={`/cases/${project.slug}`}>
                      Explore case study
                      <ArrowRight />
                    </Link>
                  </Button>

                  {project.url && (
                    <Button
                      className="px-6 py-5 w-full lg:w-fit"
                      variant="outline"
                      asChild
                    >
                      <Link
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View live
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
