"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";

export default function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_1px_0_rgba(40,10,0,0.08)]" : ""
      }`}
    >
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-5 transition-[height] duration-300 sm:px-10 lg:pl-25 lg:pr-25 ${
          scrolled ? "h-16 lg:h-22" : "h-20 lg:h-31"
        }`}
      >
        <Link
          href="/"
          onClick={scrollToTop}
          aria-label="Al-Burhan Media, back to top"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
        >
          <Image
            src="/images/logo-mark.png"
            alt="Al-Burhan Media"
            width={781}
            height={688}
            preload
            className={`w-auto transition-[height] duration-300 ${
              scrolled ? "h-11 lg:h-16" : "h-14 lg:h-21"
            }`}
          />
        </Link>

        <motion.a
          href="#notify"
          whileHover="hover"
          whileTap={{ scale: 0.96 }}
          className="group inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-[#3d1200] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:h-[50px] sm:rounded-[14px] sm:px-8 sm:py-0 sm:text-sm sm:tracking-[0.03em]"
        >
          Stay Informed
          <motion.span
            aria-hidden
            variants={{ hover: { x: 4 } }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            →
          </motion.span>
        </motion.a>
      </nav>
    </motion.header>
  );
}
