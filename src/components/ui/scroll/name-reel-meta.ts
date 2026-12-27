import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const nameReelMeta = {
  name: "Name Reel",
  description:
    "Prints travel down a diagonal while a line of names scrolls across the middle. The name whose print crosses the center turns teal. Reduced motion holds a still frame. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "3D Parallax Unfurling Gallery",
    "Helix Scroll Gallery",
    "Radial Scroll Gallery",
    "Scroll Reel",
    "Swing Grid",
    "Scroll Based Velocity",
  ],
  source: ["src/components/ui/scroll/name-reel.tsx"],
} as const satisfies ComponentCardMeta
