import { EXPERIENCE_DATA } from "@/config/experience.data";
import Container from "../shared/container";
import Heading from "../shared/heading";

export default function Experience() {
  return (
    <section id="experience" className="py-16">
      <Container>
        <Heading title="Where I've been." subtitle="04 / Experience" />

        <div>
          {EXPERIENCE_DATA.map((exp) => (
            <article
              key={exp.period}
              className="grid gap-6 border-t py-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16"
            >
              {/* Experience details */}
              <div>
                <p className="mb-2 font-mono text-sm uppercase tracking-wider text-muted-foreground">
                  {exp.period}
                </p>

                <p className="font-medium mb-1">{exp.company}</p>

                <p className="text-muted-foreground">
                  {exp.employmentType} · {exp.location}
                </p>
              </div>

              {/* Experience description */}
              <div>
                <h3 className="mb-4 text-xl font-medium">{exp.role}</h3>

                <p className="mb-6 text-muted-foreground">{exp.description}</p>

                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex gap-3 leading-6 text-muted-foreground"
                    >
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground" />
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
