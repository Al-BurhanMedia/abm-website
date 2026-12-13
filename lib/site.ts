/**
 * Single source of truth for site-wide SEO details.
 * When the custom domain is live, set NEXT_PUBLIC_SITE_URL=https://alburhanmedia.org
 * in Vercel (Project → Settings → Environment Variables) and redeploy.
 */
export const siteConfig = {
  name: "Al-Burhan Media",
  shortName: "ABM",
  arabicName: "قناة البرهان",
  tagline: "There's more to Islam than you think.",
  title: "Al-Burhan Media: There's More to Islam Than You Think",
  description:
    "Al-Burhan Media is an Islamic media organisation sharing authentic Islamic knowledge through reflections, lectures, publications and community experiences.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://abm-website-sigma.vercel.app"
  ).replace(/\/$/, ""),
  keywords: [
    "Al-Burhan Media",
    "Al Burhan Media",
    "ABM",
    "Islamic media",
    "authentic Islamic knowledge",
    "Islamic resources",
    "Islamic lectures",
    "Islamic publications",
    "The Reflection Room",
    "The Himmah House",
    "Halal Eid Fest",
    "The Virtuous Firdawsi Community",
  ],
  locale: "en_GB",
  brandColor: "#280A00",
  email: "contact@alburhanmedia.com",
  twitterHandle: "@alburhan_media",
  linktree: "https://linktr.ee/alburhan.media",
  links: {
    community: "https://whatsapp.com/channel/0029Va5KV1OI7BeEfENtyL0z",
    donate: "https://paystack.com/pay/alburhanmedia",
  },
  //reusable for the footer and the "Our Socials" section.
  socials: [
    { platform: "Instagram", handle: "@alburhan.media", url: "https://www.instagram.com/alburhan.media" },
    { platform: "X", handle: "@alburhan_media", url: "https://x.com/alburhan_media" },
    { platform: "TikTok", handle: "@alburhan.media", url: "https://www.tiktok.com/@alburhan.media" },
    { platform: "YouTube", handle: "Al-Burhan Media", url: "https://www.youtube.com/channel/UCVUzAVK4nTILYbvgJs8XzGQ" },
    { platform: "Facebook", handle: "alburhan.media", url: "https://www.facebook.com/alburhan.media" },
    { platform: "LinkedIn", handle: "Al-Burhān Media", url: "https://www.linkedin.com/company/alburh%C4%81nmedia/" },
    { platform: "Substack", handle: "alburhanmedia", url: "https://alburhanmedia.substack.com" },
    { platform: "Threads", handle: "@alburhan.media", url: "https://www.threads.com/@alburhan.media" },
    { platform: "Telegram", handle: "@alburhan_media", url: "https://t.me/alburhan_media" },
    { platform: "Pinterest", handle: "alburhan_media", url: "https://www.pinterest.com/alburhan_media" },
    { platform: "WhatsApp Channel", handle: "Al-Burhan Media", url: "https://www.whatsapp.com/channel/0029Va5KV1OI7BeEfENtyL0z" },
  ],
} as const;
