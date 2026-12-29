import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const smoothTabMeta = {
  name: "Smooth Tab",
  description:
    "A pill tab list whose indicator and panels follow a click, an arrow key, or a horizontal swipe. UI Nhatcapdang.",
  tags: ["Navigation", "Keyboard", "Motion"],
  related: ["Pill Navbar", "Flower Menu", "Fluid Tabs", "Speed Dial"],
  source: ["src/components/ui/navigation/smooth-tab.tsx"],
  href: "/docs/navigation/smooth-tab",
} as const satisfies ComponentCardMeta
