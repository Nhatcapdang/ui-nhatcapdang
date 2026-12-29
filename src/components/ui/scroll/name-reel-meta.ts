import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const nameReelMeta = {
  name: "Name Reel",
  description:
    "Prints travel down a diagonal while a line of names scrolls across the middle. The name whose print crosses the center turns teal. Reduced motion holds a still frame. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Scroll Reel",
    "Radial Scroll Gallery",
    "Helix Scroll Gallery",
    "Orbit Flip Slider",
    "Swing Grid",
  ],
  source: ["src/components/ui/scroll/name-reel.tsx"],
  href: "/docs/scroll/name-reel",
} as const satisfies ComponentCardMeta
