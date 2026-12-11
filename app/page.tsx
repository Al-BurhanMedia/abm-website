import {
  Header,
  Hero,
  Gallery,
  About,
  Preparing,
  Notify,
  Footer,
  Reveal,
} from "@/components/coming-soon";

export default function ComingSoonPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Gallery />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Preparing />
        </Reveal>
        <Reveal>
          <Notify />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
