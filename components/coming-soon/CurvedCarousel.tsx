"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { cubicBezier, motion, useReducedMotion } from "motion/react";

export type CarouselItem = {
  label: string;
  href: string;
  width: number;
  image?: string;
};

export const CAROUSEL = {
  speed: 100,
  gap: 10,
  height: {
    desktop: 338,
    mobile: 190, 
  },
  curve: {
    desktop: { top: 0.31, bottom: 0.23 },
    mobile: { top: 0.24, bottom: 0.18 },
    power: 2.4,
  },
  easeSeconds: 0.45,
  entrance: { delay: 0.75, duration: 1.2 },
};

const UNIT = "clamp(0.52px, 0.069444vw, 1.2px)";
const HEIGHT_UNIT = "clamp(0.75px, 0.069444vw, 1.2px)";

const easeOut = cubicBezier(0.22, 1, 0.36, 1);
type Curve = { top: number; bottom: number };

function lens({ top, bottom }: Curve, open = 1, steps = 36) {
  const topPts: string[] = [];
  const bottomPts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    const edge = Math.pow(Math.abs(2 * x - 1), CAROUSEL.curve.power) * open;
    const px = (x * 100).toFixed(2);
    topPts.push(`${px}% ${(top * (1 - edge) * 100).toFixed(2)}%`);
    bottomPts.unshift(`${px}% ${(100 - bottom * (1 - edge) * 100).toFixed(2)}%`);
  }
  return `polygon(${[...topPts, ...bottomPts].join(",")})`;
}

const LENS_DESKTOP = lens(CAROUSEL.curve.desktop);
const LENS_MOBILE = lens(CAROUSEL.curve.mobile);

export default function CurvedCarousel({ items }: { items: CarouselItem[] }) {
  const reduce = useReducedMotion() ?? false;
  const stripRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(3);

  const baseSetWidth = items.reduce((sum, i) => sum + i.width + CAROUSEL.gap, 0);

  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track) return;

    const mobileMq = window.matchMedia("(max-width: 767px)");
    const curve = () => (mobileMq.matches ? CAROUSEL.curve.mobile : CAROUSEL.curve.desktop);

    let setWidth = 1;
    let offset = 0;
    let velocity = 0;
    let pendingShift = 0;
    let raf = 0;
    let last = 0;
    let initialised = false;

    let hovering = false;
    let focused = false;
    let dragging = false;
    let pointerDown = false;
    let dragMoved = false;
    let startX = 0;
    let lastX = 0;

    const start = performance.now();
    let open = reduce ? 1 : 0;
    if (!reduce) strip.style.clipPath = lens(curve(), 0);

    const measure = () => {
      const firstSet = track.firstElementChild as HTMLElement | null;
      if (!firstSet) return;
      setWidth = Math.max(1, firstSet.offsetWidth);
      const needed = Math.ceil(strip.clientWidth / setWidth) + 1;
      setCopies((c) => (c === needed ? c : needed));
      if (!initialised) {
        // Start with the first card centred on screen.
        const first = firstSet.firstElementChild as HTMLElement | null;
        offset = (first?.offsetWidth ?? 0) / 2 - strip.clientWidth / 2;
        initialised = true;
      }
    };

    const render = () => {
      offset = ((offset % setWidth) + setWidth) % setWidth;
      track.style.transform = `translate3d(${-offset}px,0,0)`;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Entrance: the strip "opens" from a flat band into the full curve.
      if (open < 1) {
        const { delay, duration } = CAROUSEL.entrance;
        const p = Math.min(Math.max((now - start) / 1000 - delay, 0) / duration, 1);
        open = easeOut(p);
        if (p >= 1) {
          open = 1;
          strip.style.clipPath = ""; // hand back to the responsive CSS lens
        } else {
          strip.style.clipPath = lens(curve(), open);
        }
      }

      const playing = !reduce && open >= 1 && !hovering && !focused && !dragging;
      const target = playing ? CAROUSEL.speed * (setWidth / baseSetWidth) : 0;
      velocity += (target - velocity) * (1 - Math.exp(-dt / CAROUSEL.easeSeconds));
      if (!dragging) offset += velocity * dt;

      // Bring a keyboard-focused card to the centre.
      if (pendingShift !== 0) {
        const step = pendingShift * (1 - Math.exp(-dt / 0.15));
        offset += step;
        pendingShift = Math.abs(pendingShift - step) < 0.5 ? 0 : pendingShift - step;
      }

      render();
      raf = requestAnimationFrame(tick);
    };

    const play = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    // Only animate while on screen.
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()));
    io.observe(strip);

    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    ro.observe(strip);
    measure();
    render();

    // Hover (mouse only) and keyboard focus pause the loop.
    const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && (hovering = true);
    const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && (hovering = false);
    const onFocusIn = (e: FocusEvent) => {
      focused = true;
      const card = (e.target as HTMLElement).getBoundingClientRect();
      const box = strip.getBoundingClientRect();
      pendingShift = card.left + card.width / 2 - (box.left + box.width / 2);
    };
    const onFocusOut = (e: FocusEvent) => {
      focused = strip.contains(e.relatedTarget as Node | null);
    };

    // Drag / swipe to scrub, then auto-play resumes.
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pointerDown = true;
      dragMoved = false;
      startX = lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!pointerDown) return;
      if (!dragMoved && Math.abs(e.clientX - startX) > 6) {
        dragMoved = true;
        dragging = true;
        velocity = 0;
        strip.setPointerCapture(e.pointerId);
      }
      if (dragging) {
        offset -= e.clientX - lastX;
        render();
      }
      lastX = e.clientX;
    };
    const onUp = () => {
      pointerDown = false;
      dragging = false;
    };
    // A drag must not also count as a click on the card underneath.
    const onClickCapture = (e: MouseEvent) => {
      if (dragMoved) {
        e.preventDefault();
        e.stopPropagation();
        dragMoved = false;
      }
    };
    const onDragStart = (e: DragEvent) => e.preventDefault();

    strip.addEventListener("pointerenter", onEnter);
    strip.addEventListener("pointerleave", onLeave);
    strip.addEventListener("focusin", onFocusIn);
    strip.addEventListener("focusout", onFocusOut);
    strip.addEventListener("pointerdown", onDown);
    strip.addEventListener("pointermove", onMove);
    strip.addEventListener("pointerup", onUp);
    strip.addEventListener("pointercancel", onUp);
    strip.addEventListener("click", onClickCapture, true);
    strip.addEventListener("dragstart", onDragStart);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      strip.style.clipPath = "";
      strip.removeEventListener("pointerenter", onEnter);
      strip.removeEventListener("pointerleave", onLeave);
      strip.removeEventListener("focusin", onFocusIn);
      strip.removeEventListener("focusout", onFocusOut);
      strip.removeEventListener("pointerdown", onDown);
      strip.removeEventListener("pointermove", onMove);
      strip.removeEventListener("pointerup", onUp);
      strip.removeEventListener("pointercancel", onUp);
      strip.removeEventListener("click", onClickCapture, true);
      strip.removeEventListener("dragstart", onDragStart);
    };
  }, [reduce, baseSetWidth]);

  const vars = {
    "--u": UNIT,
    "--hu": HEIGHT_UNIT,
    "--strip-h-m": `${CAROUSEL.height.mobile}px`,
    "--strip-h-d": `calc(${CAROUSEL.height.desktop} * var(--hu))`,
    "--gap": `max(12px, calc(${CAROUSEL.gap} * var(--u)))`,
    "--lens-m": LENS_MOBILE,
    "--lens-d": LENS_DESKTOP,
  } as CSSProperties;

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: CAROUSEL.entrance.delay,
        duration: CAROUSEL.entrance.duration,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full overflow-x-clip"
    >
      <div
        ref={stripRef}
        role="region"
        aria-label="Explore our themes"
        style={vars}
        className="relative h-(--strip-h-m) w-full cursor-grab touch-pan-y overflow-clip select-none [clip-path:var(--lens-m)] active:cursor-grabbing md:h-(--strip-h-d) md:[clip-path:var(--lens-d)]"
      >
        <div ref={trackRef} className="flex h-full w-max will-change-transform">
          {Array.from({ length: copies }, (_, copy) => (
            <ul
              key={copy}
              className="flex h-full gap-(--gap) pr-(--gap)"
              aria-hidden={copy > 0 || undefined}
              inert={copy > 0}
            >
              {items.map((item) => (
                <li
                  key={item.label}
                  className="relative h-full shrink-0"
                  style={{ width: `calc(${item.width} * var(--u))` }}
                >
                  <a
                    href={item.href}
                    draggable={false}
                    className="group absolute inset-0 block overflow-hidden bg-[linear-gradient(160deg,#5a3320,#1f0a02)] outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white/80"
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        draggable={false}
                        loading={copy === 0 ? "eager" : "lazy"}
                        sizes="(min-width: 768px) 720px, 380px"
                        className="object-cover"
                      />
                    )}
                    
                  </a>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
