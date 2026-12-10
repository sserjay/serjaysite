import Footer from "@/widgets/footer/footer";
import Header from "@/widgets/header/header";

interface Props {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: Props) {
  return (
    <>
      <Header />
      <main className="min-h-[calc(100svh-4rem)]">{children}</main>
      <Footer />
    </>
  );
}
