import Container from "@/components/shared/container";
import { ArrowUp, ArrowUpRight, Send } from "lucide-react";
import Link from "next/link";
import { FOOTER_CTA } from "./footer.data";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer id="contact" className="pb-20 md:pb-4">
      <Container>
        <div className="bg-secondary border p-8 lg:p-12 xl:p-16 rounded-2xl">
          <div className="relative">
            <div className="mb-8">
              <h2 className="text-4xl lg:text-5xl font-bold tracking-wide mb-4">
                Let&apos;s build something meaningful.
              </h2>

              <p className="text-muted-foreground max-w-xl leading-normal mb-8">
                Have a project in mind, an interesting opportunity or simply
                want to connect? I&apos;d love to hear from you.
              </p>
              <Button className="px-6 py-5 w-full lg:w-fit" asChild>
                <Link href="mailto:serhiinote@gmail.com">
                  <Send />
                  Start a conversation
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 lg:grid-cols-2 mb-8">
              {FOOTER_CTA.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border bg-card p-4 text-card-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/20"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {link.title}
                    </h3>
                    <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>

            <div className="border-t pt-8 flex flex-col sm:flex-row items-center gap-2 text-center md:text-start justify-between">
              <p className="text-muted-foreground text-sm font-medium font-mono tracking-wide">
                Designed and developed by Serjay Antsibor.
              </p>
              <Button
                variant="link"
                className="text-muted-foreground hover:text-foreground transition-colors"
                asChild
              >
                <Link href="#top">
                  Back to Top <ArrowUp />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
