import fs from "node:fs";
import path from "node:path";
import CurvedCarousel, { type CarouselItem } from "./CurvedCarousel";

/**
 * Themes shown in the curved hero carousel.
 * Drop flat photos into /public/images/hero/ named after `file`
 * (any of .webp, .jpg, .jpeg, .png, .avif) — they are picked up on the next build.
 * `width` is the card width in px at a 1440px viewport.
 */
const THEMES = [
  { label: "Reflections", file: "reflections", width: 354 },
  { label: "Conversations", file: "conversations", width: 230 },
  { label: "Learning", file: "learning", width: 210 },
  { label: "Experiences", file: "experiences", width: 205 },
  { label: "Community", file: "community", width: 353 },
];

const EXTENSIONS = ["webp", "jpg", "jpeg", "png", "avif"];
const HERO_DIR = path.join(process.cwd(), "public", "images", "hero");

function findImage(file: string) {
  const ext = EXTENSIONS.find((e) => fs.existsSync(path.join(HERO_DIR, `${file}.${e}`)));
  return ext ? `/images/hero/${file}.${ext}` : undefined;
}

export default function Gallery() {
  const items: CarouselItem[] = THEMES.map((t) => ({
    label: t.label,
    href: "#preparing",
    width: t.width,
    image: findImage(t.file),
  }));

  return (
    <section className="w-full pt-[clamp(1.25rem,0.8rem+1.2vw,1.875rem)] pb-[clamp(3rem,2rem+3vw,5rem)]">
      <CurvedCarousel items={items} />
    </section>
  );
}
