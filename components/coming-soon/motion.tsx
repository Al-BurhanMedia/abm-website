"use client";

/**
 * Small motion building blocks shared by the coming-soon sections.
 * Server components can use these directly; everything respects prefers-reduced-motion.
 */
import { useEffect, useRef, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/*  Heading: each word rises from behind its own mask                  */
/* ------------------------------------------------------------------ */
type Segment = { text: string; className?: string; accent?: { from: string; to: string } };

const wordVariants: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function AnimatedHeading({
  id,
  className,
  segments,
}: {
  id?: string;
  className?: string;
  segments: Segment[];
}) {
  const reduce = useReducedMotion();
  let index = 0;

  return (
    <motion.h2
      id={id}
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ staggerChildren: 0.07 }}
    >
      {segments.map((seg, s) =>
        seg.text
          .split(/(\s+)/)
          .filter(Boolean)
          .map((word, w) => {
            if (/^\s+$/.test(word)) return <span key={`${s}-${w}`}> </span>;
            const i = index++;
            return (
              <span
                key={`${s}-${w}`}
                className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
              >
                <motion.span
                  className={`inline-block ${seg.className ?? ""}`}
                  variants={
                    seg.accent && !reduce
                      ? {
                          hidden: { y: "110%", color: seg.accent.from },
                          show: {
                            y: 0,
                            color: seg.accent.to,
                            transition: {
                              y: { duration: 0.85, ease: EASE },
                              color: { duration: 1, delay: 0.5 + i * 0.07, ease: EASE },
                            },
                          },
                        }
                      : wordVariants
                  }
                >
                  {word}
                </motion.span>
              </span>
            );
          }),
      )}
    </motion.h2>
  );
}

/* ------------------------------------------------------------------ */
/*  Fade + rise on enter                                               */
/* ------------------------------------------------------------------ */
export function FadeIn({
  children,
  delay = 0,
  y = 22,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hairline that draws itself from the left                           */
/* ------------------------------------------------------------------ */
export function DrawLine({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-[#e9dfd3] ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.2, delay, ease: EASE }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  About image: opens from an arch and drifts slightly with scroll.   */
/* ------------------------------------------------------------------ */
export function ArchImage({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-7%", "7%"]);

  // 0 = narrow arch, 1 = full rounded frame. One number drives shape and zoom together.
  const open = useMotionValue(reduce ? 1 : 0);
  useEffect(() => {
    if (inView && !reduce) {
      const controls = animate(open, 1, { duration: 1.6, ease: EASE });
      return () => controls.stop();
    }
  }, [inView, reduce, open]);
  const clipPath = useTransform(open, (v) => {
    const c = 1 - v;
    const top = 30 * c;
    const side = 26 * c;
    const arch = 20 + 260 * c; // px radius of the top corners
    return `inset(${top}% ${side}% 0% ${side}% round ${arch}px ${arch}px 20px 20px)`;
  });
  const scale = useTransform(open, [0, 1], [1.18, 1]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        className="relative aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-[#efe6db]"
        style={{ clipPath }}
      >
        <motion.div className="absolute inset-[-8%]" style={{ y }}>
          <motion.div className="absolute inset-0" style={{ scale }}>
            <div className="absolute inset-0">{children}</div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Static lamp-light glows for dark sections                          */
/* ------------------------------------------------------------------ */
export function AmbientGlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-1/3 left-[-10%] h-[80%] w-[55%] rounded-full bg-[radial-gradient(closest-side,rgba(217,147,77,0.22),transparent)] blur-2xl" />
      <div className="absolute -bottom-1/3 right-[-5%] h-[90%] w-[50%] rounded-full bg-[radial-gradient(closest-side,rgba(99,50,1,0.55),transparent)] blur-2xl" />
    </div>
  );
}
