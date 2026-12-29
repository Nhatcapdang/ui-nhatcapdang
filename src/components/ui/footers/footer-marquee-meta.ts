import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const footerMarqueeMeta = {
  name: "Footer Marquee",
  description:
    "The wordmark loops, speeds up and leans with scroll, scrubs and throws when dragged, and slows to a crawl on hover. Reduced motion shows the word once, still. UI Nhatcapdang.",
  tags: ["Footers", "Motion", "Scroll"],
  related: [],
  source: [
    "src/components/ui/footers/footer-marquee.tsx",
    "src/components/ui/marquee.tsx",
  ],
  href: "/docs/footers/footer-marquee",
} as const satisfies ComponentCardMeta
