"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { sectionContainer, sectionHeading } from "./shared";
import { AmbientGlow, AnimatedHeading, EASE, FadeIn } from "./motion";
import { supabaseBrowser } from "@/lib/supabase-browser";

const swap = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: EASE },
};

type Status = "idle" | "submitting" | "success" | "error";

export default function Notify() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const reduce = useReducedMotion();
  const [fieldRef, animateField] = useAnimate<HTMLDivElement>();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      if (!reduce && fieldRef.current) {
        animateField(
          fieldRef.current,
          { x: [0, -9, 8, -5, 3, 0] },
          { duration: 0.45, ease: "easeOut" },
        );
      }
      return;
    }

    if (!supabaseBrowser) {
      setStatus("error");
      setFeedback("Signup is temporarily unavailable. Please try again later.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const { error } = await supabaseBrowser
        .from("waitlist_signups")
        .insert({ email: value });

      if (error) {
        setStatus("error");
        setFeedback(
          "We couldn't add your email right now. If you've already joined, thank you.",
        );
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("We couldn't add your email right now. Please try again later.");
    }
  }

  return (
    <section
      id="notify"
      aria-labelledby="notify-heading"
      className="relative isolate w-full overflow-hidden bg-brand text-white"
    >
      <AmbientGlow />
      <div
        className={`${sectionContainer} relative grid grid-cols-1 items-center gap-12 py-[clamp(4.5rem,8vw,7.5rem)] lg:grid-cols-2 lg:gap-20`}
      >
        <div className="min-w-0">
          <AnimatedHeading
            id="notify-heading"
            className={`${sectionHeading} text-white`}
            segments={[
              { text: "Be the first to " },
              {
                text: "know",
                className: "text-[#d9934d]",
                accent: { from: "#ffffff", to: "#d9934d" },
              },
            ]}
          />
          <FadeIn delay={0.25}>
            <p className="mt-6 max-w-[460px] font-gothic text-[17px] leading-[1.5] text-white/75">
              Leave your email and we will write to you.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.35} className="min-w-0">
          <form onSubmit={handleSubmit} noValidate className="min-w-0">
            <label
              htmlFor="notify-email"
              className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70"
            >
              Email Address
            </label>
            <div
              ref={fieldRef}
              className={`mt-4 flex h-[58px] overflow-hidden rounded-[16px] border bg-white/[0.04] transition-[border-color,box-shadow] duration-300 focus-within:border-white/70 focus-within:shadow-[0_0_0_4px_rgba(217,147,77,0.18)] ${
                status === "error" ? "border-[#ffb59d]/70" : "border-white/35"
              }`}
            >
              <input
                id="notify-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                disabled={status === "submitting" || status === "success"}
                aria-invalid={status === "error"}
                aria-describedby="notify-message"
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") {
                    setStatus("idle");
                    setFeedback("");
                  }
                }}
                className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white outline-none placeholder:text-white/35 disabled:opacity-60 sm:px-5"
              />
              <button
                type="submit"
                disabled={status === "submitting" || status === "success"}
                className="relative flex-none overflow-hidden bg-white px-4 text-sm font-semibold uppercase tracking-[0.03em] text-ink transition-colors duration-200 hover:bg-[#f3e7d7] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white disabled:opacity-80 min-[400px]:px-6 sm:px-8"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={status === "error" ? "idle" : status}
                    {...swap}
                    className="flex items-center gap-2"
                  >
                    {status === "success" && (
                      <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="none">
                        <motion.path
                          d="M3 8.5 6.5 12 13 4.5"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
                        />
                      </svg>
                    )}
                    {status === "submitting"
                      ? "Joining…"
                      : status === "success"
                        ? "Joined"
                        : "Join Community"}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
            <p
              id="notify-message"
              role="status"
              aria-live="polite"
              className={`mt-4 min-h-[24px] text-sm ${
                status === "error"
                  ? "text-[#ffb59d]"
                  : status === "success"
                    ? "text-[#e8c88a]"
                    : "text-white/50"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={status === "submitting" ? "idle" : status}
                  {...swap}
                  className="block"
                >
                  {status === "error" && feedback}
                  {status === "success" &&
                    "Thank you. You're on the list. We'll write to you once, on the day we open."}
                  {(status === "idle" || status === "submitting") &&
                    "Expect an email when we open."}
                </motion.span>
              </AnimatePresence>
            </p>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
