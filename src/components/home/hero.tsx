import Link from "next/link";
import Container from "../shared/container";
import { Button } from "../ui/button";
import { Mail, Workflow } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="py-16">
      <Container>
        <div className="relative isolate overflow-hidden z-10 min-h-[calc(100svh-4rem)] flex flex-col items-start justify-center">
          <StarsBackground />
          <OrbitBackground />
          <span className="text-muted-foreground uppercase font-mono text-xs sm:text-sm tracking-widest block mb-4">
            Full-Stack Developer based in the UK / Open to opportunities
          </span>

          <h1 className="text-5xl lg:text-6xl xl:text-7xl font-semibold mb-8 max-w-3xl leading-tight">
            Engineering ideas into digital experiences.
          </h1>

          <p className="text-muted-foreground max-w-3xl leading-relaxed mb-8">
            Software development student at SAE, building full-stack web
            applications with a focus on clean interfaces, thoughtful user
            experiences, and reliable backend systems. Currently looking for
            graduate and junior developer opportunities starting in 2027.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
            <Button className="px-6 py-5 w-full sm:w-fit" asChild>
              <Link href="#cases">
                <Workflow />
                Explore Work
              </Link>
            </Button>

            <Button
              variant="outline"
              className="px-8 py-5 w-full sm:w-fit"
              asChild
            >
              <Link href="#contact">
                <Mail />
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function StarsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Small distant stars */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 5% 12%, white 99%, transparent),
            radial-gradient(1px 1px at 18% 32%, white 99%, transparent),
            radial-gradient(1px 1px at 32% 8%, white 99%, transparent),
            radial-gradient(1px 1px at 45% 55%, white 99%, transparent),
            radial-gradient(1px 1px at 58% 18%, white 99%, transparent),
            radial-gradient(1px 1px at 72% 42%, white 99%, transparent),
            radial-gradient(1px 1px at 85% 15%, white 99%, transparent),
            radial-gradient(1px 1px at 95% 65%, white 99%, transparent),
            radial-gradient(1px 1px at 12% 82%, white 99%, transparent),
            radial-gradient(1px 1px at 38% 90%, white 99%, transparent),
            radial-gradient(1px 1px at 68% 78%, white 99%, transparent),
            radial-gradient(1px 1px at 90% 92%, white 99%, transparent)
          `,
        }}
      />

      {/* Brighter stars */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(2px 2px at 14% 22%, white 99%, transparent),
            radial-gradient(2px 2px at 42% 28%, white 99%, transparent),
            radial-gradient(2px 2px at 76% 12%, white 99%, transparent),
            radial-gradient(2px 2px at 88% 55%, white 99%, transparent),
            radial-gradient(2px 2px at 25% 72%, white 99%, transparent)
          `,
        }}
      />
    </div>
  );
}

function OrbitBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 -right-44 sm:-right-32 lg:right-0 -translate-y-1/2 w-[clamp(42rem,54vw,48rem)] aspect-square opacity-50 sm:opacity-60"
    >
      <svg viewBox="0 0 640 640" fill="none" className="h-full w-full">
        <defs>
          <radialGradient id="orbit-glow">
            <stop offset="0%" stopColor="white" stopOpacity="0.12" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="orbit-center">
            <stop offset="0%" stopColor="white" stopOpacity="0.4" />
            <stop offset="45%" stopColor="white" stopOpacity="0.08" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Central glow */}
        <circle cx="320" cy="320" r="75" fill="url(#orbit-glow)" />
        <circle cx="320" cy="320" r="30" fill="url(#orbit-center)" />
        <circle cx="320" cy="320" r="2.5" fill="white" fillOpacity="0.4" />

        {/* Orbit paths */}
        <circle cx="320" cy="320" r="110" stroke="white" strokeOpacity="0.07" />
        <circle
          cx="320"
          cy="320"
          r="185"
          stroke="white"
          strokeOpacity="0.06"
          strokeDasharray="3 7"
        />
        <circle cx="320" cy="320" r="235" stroke="white" strokeOpacity="0.08" />
        <circle cx="320" cy="320" r="300" stroke="white" strokeOpacity="0.06" />

        {/* Orbiting points */}
        <circle cx="320" cy="85" r="3.5" fill="white" fillOpacity="0.25" />
        <circle cx="555" cy="320" r="2.5" fill="white" fillOpacity="0.2" />
        <circle cx="320" cy="505" r="2" fill="white" fillOpacity="0.15" />
        <circle cx="85" cy="320" r="2" fill="white" fillOpacity="0.15" />
      </svg>
    </div>
  );
}
