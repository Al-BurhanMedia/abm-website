import {
  Header,
  Hero,
  Gallery,
  About,
  Preparing,
  Notify,
  Footer,
} from "@/components/coming-soon";

export default function ComingSoonPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Gallery />
        <About />
        <Preparing />
        <Notify />
      </main>
      <Footer />
    </>
  );
}
