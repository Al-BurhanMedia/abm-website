import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { sectionContainer, sectionHeading } from "./shared";
import { AnimatedHeading, ArchImage, FadeIn } from "./motion";

export default function About() {
  return (
    <section aria-labelledby="about-heading" className="w-full overflow-x-clip">
      <div
        className={`${sectionContainer} grid grid-cols-1 items-center gap-12 pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(4rem,7vw,7rem)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-20`}
      >
        <div>
          <AnimatedHeading
            id="about-heading"
            className={`${sectionHeading} text-ink`}
            segments={[
              {
                text: "Rooted",
                className: "text-accent",
                accent: { from: "#230700", to: "#633201" },
              },
              { text: " In Knowledge And Purpose" },
            ]}
          />
          <FadeIn delay={0.25}>
            <p className="mt-6 max-w-[560px] font-gothic text-[clamp(1.0625rem,0.95rem+0.5vw,1.3125rem)] leading-[1.35] [word-spacing:-0.04em] text-ink">
              Al-Burhan Media Brings Together Initiatives And Experiences Designed To Inform,
              Inspire And Create Meaningful Connections. Through Our Various Projects, We Aim To
              Build Spaces For Learning, Reflection And Community Engagement.
            </p>
          </FadeIn>
          <FadeIn delay={0.4} className="mt-9">
            <a
              href={siteConfig.links.community}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[50px] items-center justify-center rounded-[14px] bg-accent px-8 text-sm font-semibold uppercase tracking-[0.03em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#4d2701] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:text-[15px]"
            >
              Join Community
            </a>
          </FadeIn>
        </div>

        <ArchImage className="w-full lg:max-w-[560px] lg:justify-self-end">
          <Image
            src="/images/about/quran-page.jpg"
            alt="An open Qur'an resting on a wooden stand beside a bright window"
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </ArchImage>
      </div>
    </section>
  );
}
