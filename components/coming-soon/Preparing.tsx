import { sectionContainer, sectionHeading } from "./shared";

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
        <h2
          id="preparing-heading"
          className={`${sectionHeading} text-ink`}
        >
          What we are <span className="text-accent">preparing</span>
        </h2>

        <ul className="mt-12 border-t border-[#e9dfd3]">
          {ROWS.map((row) => (
            <li
              key={row.title}
              className="grid gap-3 border-b border-[#e9dfd3] py-8 sm:gap-6 md:grid-cols-[1fr_1.5fr_auto] md:items-center md:py-9"
            >
              <h3 className="text-[20px] font-medium tracking-[-0.01em] text-ink">{row.title}</h3>
              <p className="max-w-[520px] font-gothic text-[17px] leading-[1.45] text-muted">
                {row.description}
              </p>
              <span className="inline-flex w-fit items-center justify-center justify-self-start rounded-full border border-[#d9c8b8] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted md:justify-self-end">
                At Launch
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
