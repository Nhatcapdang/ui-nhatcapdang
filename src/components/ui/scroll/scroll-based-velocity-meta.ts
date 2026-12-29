import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const scrollBasedVelocityMeta = {
  name: "Scroll Based Velocity",
  description:
    "Rows of repeated text scroll sideways, then speed up and can reverse with the page scroll velocity. UI Nhatcapdang.",
  tags: ["Scroll", "Motion"],
  related: [
    "Scroll Reel",
    "Name Reel",
    "Swing Grid",
    "Radial Scroll Gallery",
    "Helix Scroll Gallery",
  ],
  source: ["src/components/ui/scroll/scroll-based-velocity.tsx"],
  href: "/docs/scroll/scroll-based-velocity",
} as const satisfies ComponentCardMeta
