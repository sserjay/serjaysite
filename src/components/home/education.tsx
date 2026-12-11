import { EDUCATION_DATA } from "@/config/education.data";
import Container from "../shared/container";
import Heading from "../shared/heading";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "../ui/button";

export default function Education() {
  return (
    <section id="education" className="py-16">
      <Container>
        <Heading title="Always learning." subtitle="05 / Education" />

        <div>
          {EDUCATION_DATA.map((education) => (
            <article
              key={education.institution}
              className="grid gap-6 border-t py-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16"
            >
              {/* Left column */}
              <div>
                <p className="mb-1 font-mono tracking-wider">
                  {education.period}
                </p>

                <p className="font-mono text-muted-foreground">
                  {education.institution}
                </p>
              </div>

              {/* Right column */}
              <div>
                <h3 className="mb-2 text-xl font-medium">{education.degree}</h3>

                {education.grade && (
                  <p className="mb-3 text-muted-foreground">
                    Grade: {education.grade}
                  </p>
                )}

                {education.courses && (
                  <p className="leading-7 text-muted-foreground">
                    Relevant modules:{" "}
                    {education.courses
                      .map((course) => `${course.title} (${course.grade})`)
                      .join(", ")}
                    .
                  </p>
                )}

                {education.credentialUrl && (
                  <Button
                    variant="link"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    asChild
                  >
                    <Link
                      href={education.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View credential <ArrowUpRight />
                    </Link>
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
