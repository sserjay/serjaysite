import About from "@/components/home/about";
import Cases from "@/components/home/cases";
import Education from "@/components/home/education";
import Experience from "@/components/home/experience";
import Hero from "@/components/home/hero";
import Technologies from "@/components/home/technologies";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Cases />
      <Technologies />
      <Experience />
      <Education />
    </>
  );
}
