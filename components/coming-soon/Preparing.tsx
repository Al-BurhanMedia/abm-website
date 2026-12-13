import { sectionContainer, sectionHeading } from "./shared";
import { AnimatedHeading, DrawLine, FadeIn } from "./motion";

const ROWS = [
  {
    title: "Reflections",
    description:
      "Short, considered pieces on the meaning behind what we believe and practise, written to be read slowly.",
  },
  {
    title: "Conversations",
    description:
      "Unhurried conversations with scholars, students and everyday believers. The questions people actually ask, answered properly.",
  },
  {
    title: "Experiences",
    description:
      "Courses, gatherings and shared moments that turn learning into lived, everyday community.",
  },
] as const;

export default function Preparing() {
  return (
    <section id="preparing" aria-labelledby="preparing-heading" className="w-full">
      <div className={`${sectionContainer} pb-[clamp(4.5rem,8vw,8rem)]`}>
        <AnimatedHeading
          id="preparing-heading"
          className={`${sectionHeading} text-ink`}
          segments={[
            { text: "What we are " },
            {
              text: "preparing",
              className: "text-accent",
              accent: { from: "#230700", to: "#633201" },
            },
          ]}
        />

        <DrawLine className="mt-12" />
        <ul>
          {ROWS.map((row, i) => (
            <li key={row.title} className="group relative">
              {/* warm wash that sweeps in on hover */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-[linear-gradient(90deg,#f7efe5,rgba(247,239,229,0))] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <FadeIn
                delay={0.15 + i * 0.12}
                className="relative grid gap-3 py-8 sm:gap-6 md:grid-cols-[1fr_1.5fr_auto] md:items-center md:py-9"
              >
                <h3 className="text-[20px] font-medium tracking-[-0.01em] text-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 motion-reduce:transition-none">
                  {row.title}
                </h3>
                <p className="max-w-[520px] font-gothic text-[17px] leading-[1.45] text-muted transition-colors duration-500 group-hover:text-ink">
                  {row.description}
                </p>
                <span className="inline-flex w-fit items-center justify-center gap-2.5 justify-self-start rounded-full border border-[#d9c8b8] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors duration-500 group-hover:border-accent/50 group-hover:text-accent md:justify-self-end">
                  <span aria-hidden className="relative flex size-1.5">
                    <span
                      className="absolute inset-0 rounded-full bg-accent animate-breathe motion-reduce:animate-none"
                      style={{ animationDelay: `${i * 0.6}s` }}
                    />
                    <span className="relative size-1.5 rounded-full bg-accent" />
                  </span>
                  At Launch
                </span>
              </FadeIn>
              <DrawLine delay={0.25 + i * 0.12} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
