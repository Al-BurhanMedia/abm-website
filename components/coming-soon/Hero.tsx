"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Transition,
} from "motion/react";
import { siteConfig } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number, duration = 0.8): Transition => ({
  delay,
  duration,
  ease: EASE,
});

const buttonBase =
  "inline-flex h-[50px] w-full max-w-[320px] items-center justify-center rounded-[14px] px-8 text-sm font-semibold uppercase tracking-[0.03em] sm:text-[15px] transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:w-auto";

export default function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();

  // Subtle parallax: the text drifts up a little faster than the page and fades slightly.
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -90]);
  const opacity = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.55]);

  const enter = !reduce;

  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full px-5 pt-20 text-center"
    >
      <motion.div style={{ y, opacity }} className="mx-auto flex max-w-5xl flex-col items-center">
        <h1
          id="hero-heading"
          className="text-[clamp(1.625rem,0.85rem+4vw,3.8125rem)] font-medium leading-[0.9] tracking-[-0.03em] text-ink"
        >
          <span className="mb-[-0.14em] block overflow-hidden pb-[0.14em] text-balance">
            <motion.span
              className="block"
              initial={enter ? { y: "110%" } : false}
              animate={{ y: 0 }}
              transition={fadeUp(0.15, 0.9)}
            >
              {"There is More to "}
              <span className="hidden sm:inline">
                <motion.span
                  className="text-accent"
                  initial={enter ? { color: "#230700" } : false}
                  animate={{ color: "#633201" }}
                  transition={fadeUp(0.9, 0.8)}
                >
                  Islam
                </motion.span>
              </span>
            </motion.span>
          </span>
          <span className="mb-[-0.14em] block overflow-hidden pb-[0.14em] text-balance">
            <motion.span
              className="block"
              initial={enter ? { y: "110%" } : false}
              animate={{ y: 0 }}
              transition={fadeUp(0.28, 0.9)}
            >
              <span className="text-accent sm:hidden">Islam </span>
              than you Think
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={enter ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={fadeUp(0.45)}
          className="mt-[clamp(1.25rem,0.9rem+1.2vw,2.25rem)] max-w-[722px] font-gothic text-[clamp(0.9375rem,0.69rem+0.94vw,1.5625rem)] leading-[1.2] [word-spacing:-0.04em] text-ink"
        >
          The Depth Of Islam Through Reflections, Conversations And Meaningful
          Experiences That Inspire You To Live With Purpose.
        </motion.p>

        <div className="mt-[clamp(2rem,1.5rem+1.6vw,3.125rem)] flex w-full flex-col items-center justify-center gap-5 sm:flex-row sm:gap-5">
          <motion.a
            href={siteConfig.links.community}
            target="_blank"
            rel="noopener noreferrer"
            initial={enter ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={fadeUp(0.6)}
            className={`${buttonBase} bg-accent text-white hover:bg-[#4d2701]`}
          >
            Join Community
          </motion.a>
          <motion.a
            href={siteConfig.links.donate}
            target="_blank"
            rel="noopener noreferrer"
            initial={enter ? { opacity: 0, y: 20 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={fadeUp(0.7)}
            className={`${buttonBase} border border-[#d6ccc7] text-muted hover:border-[#b9aaa3] hover:bg-ink/4 hover:text-ink`}
          >
            Support Our Work
          </motion.a> 

          
        </div>
      </motion.div>
    </section>
  );
}
