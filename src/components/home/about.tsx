import Image from "next/image";
import Container from "../shared/container";
import Heading from "../shared/heading";

const details = [
  { label: "Location", value: "London, United Kingdom" },
  { label: "Graduating", value: "August 2027" },
  { label: "Focus", value: "Full-Stack Development" },
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <Container>
        <Heading title="Developer by craft." subtitle="01 / About" />

        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <div className="w-full">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border">
              <Image
                src="/author.jpg"
                alt="Portrait of Serjay"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Introduction */}
          <div className="flex flex-col justify-start gap-8">
            <div className="space-y-4 text-base leading-8 text-muted-foreground lg:text-lg">
              <p>
                I&apos;m a software development student at SAE, graduating in
                August 2027. I&apos;ve been using Next.js, Elysia.js, Prisma,
                TanStack Query, and PostgreSQL with Neon, alongside MongoDB for
                most of my work.
              </p>

              <p>
                Alongside web development, I&apos;ve had some experience with
                Python and Java through my university studies, which has helped
                me explore different ways of approaching problems.
              </p>

              <p>
                I&apos;m still at the beginning of my career, and I know
                there&apos;s plenty more to learn. I&apos;m looking forward to
                working with people who have more experience, taking on real
                challenges, and becoming a better developer through the work I
                do.
              </p>

              <p>
                I&apos;m currently looking for graduate or junior opportunities
                in frontend or backend development, with the flexibility to work
                across the stack.
              </p>

              <p className="text-foreground">
                If you&apos;re building something interesting or looking for a
                graduate developer joining in 2027, I&apos;d love to connect.
              </p>
            </div>
            <dl className="grid lg:grid-cols-3 gap-4">
              {details.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col items-start justify-between gap-2 border-t py-4"
                >
                  <dt className="font-mono text-sm uppercase tracking-wider text-muted-foreground">
                    {label}
                  </dt>

                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
