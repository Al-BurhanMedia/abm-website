"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-background">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        transition={{ staggerChildren: 0.12 }}
        className="mx-auto flex max-w-[1440px] flex-col items-center gap-5 px-5 py-10 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left lg:pl-28 lg:pr-22 lg:py-14"
      >
        <motion.div
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.03 }}
        >
          <Link
            href="/"
            onClick={scrollToTop}
            aria-label="Al-Burhan Media — back to top"
            className="block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            <Image
              src="/images/logo2.svg"
              alt="Al-Burhan Media — قناة البرهان"
              width={184}
              height={75}
              className="h-14 w-auto lg:h-[75px]"
            />
          </Link>
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-sm font-light text-[#65483D] lg:text-base"
        >
          © 2026 Al-Burhan Media. Coming soon.
        </motion.p>
      </motion.div>
    </footer>
  );
}
