import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const scrollReelMeta = {
  name: "Scroll Reel",
  description:
    "Scrolling down walks a diagonal of prints and a line of names forward. Scrolling up runs them back. The name at the center turns gold. Reduced motion holds a still frame. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Name Reel",
    "Orbit Flip Slider",
    "Radial Scroll Gallery",
    "Helix Scroll Gallery",
    "Swing Grid",
  ],
  source: [
    "src/components/ui/scroll/scroll-reel.tsx",
    "src/components/ui/scroll/name-reel.tsx",
  ],
  href: "/docs/scroll/scroll-reel",
} as const satisfies ComponentCardMeta
