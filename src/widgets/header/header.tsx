import Container from "@/components/shared/container";
import Navbar from "./navbar";

export default function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-4">
      <Container>
        <div className="mx-auto w-fit max-w-full">
          <div className="flex h-12 items-center justify-center rounded-full border bg-secondary px-8 backdrop-blur-xl">
            <Navbar />
          </div>
        </div>
      </Container>
    </header>
  );
}
