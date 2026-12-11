import Container from "@/components/shared/container";
import Navbar from "./navbar";

export default function Header() {
  return (
    <header className="fixed bottom-4 sm:top-4 inset-x-0 z-50 pointer-events-none">
      <Container>
        <div className="flex justify-center pointer-events-none">
          <nav className="pointer-events-auto inline-flex h-12 w-full sm:w-fit items-center justify-center rounded-full border bg-secondary/80 backdrop-blur-sm">
            <Navbar />
          </nav>
        </div>
      </Container>
    </header>
  );
}
