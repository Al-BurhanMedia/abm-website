"use client";

import { useState, type FormEvent } from "react";
import { sectionContainer, sectionHeading } from "./shared";

type Status = "idle" | "submitting" | "success" | "error";

// TODO: wire to the waitlist provider when the backend is ready.
export default function Notify() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 700);
  }

  return (
    <section id="notify" aria-labelledby="notify-heading" className="w-full bg-brand text-white">
      <div className={`${sectionContainer} grid grid-cols-1 items-center gap-12 py-[clamp(4.5rem,8vw,7.5rem)] lg:grid-cols-2 lg:gap-20`}>
        <div className="min-w-0">
          <h2
            id="notify-heading"
            className={`${sectionHeading} text-white`}
          >
            Be the first to <span className="text-[#d9934d]">know</span>
          </h2>
          <p className="mt-6 max-w-[460px] font-gothic text-[17px] leading-[1.5] text-white/75">
            Leave your email and we will write to you once, on the day Al-Burhan Media opens.
            No other messages.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="min-w-0">
          <label
            htmlFor="notify-email"
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70"
          >
            Email Address
          </label>
          <div className="mt-4 flex h-[58px] overflow-hidden rounded-[16px] border border-white/35 bg-white/[0.04] transition-colors focus-within:border-white/70">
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
                if (status === "error") setStatus("idle");
              }}
              className="min-w-0 flex-1 bg-transparent px-4 text-[15px] text-white outline-none placeholder:text-white/35 disabled:opacity-60 sm:px-5"
            />
            <button
              type="submit"
              disabled={status === "submitting" || status === "success"}
              className="flex-none bg-white px-4 text-sm font-semibold uppercase tracking-[0.03em] text-ink transition-colors duration-200 hover:bg-[#f3e7d7] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white disabled:opacity-80 min-[400px]:px-6 sm:px-8"
            >
              {status === "submitting" ? "Joining…" : status === "success" ? "Joined" : "Join Community"}
            </button>
          </div>
          <p
            id="notify-message"
            role="status"
            aria-live="polite"
            className={`mt-4 min-h-[24px] text-sm ${
              status === "error" ? "text-[#ffb59d]" : status === "success" ? "text-[#e8c88a]" : "text-white/50"
            }`}
          >
            {status === "error" && "Please enter a valid email address."}
            {status === "success" && "Thank you. You're on the list. We'll write to you once, on the day we open."}
            {status === "idle" && "One email when we open. Nothing before, nothing after."}
          </p>
        </form>
      </div>
    </section>
  );
}
