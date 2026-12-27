import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const scrollBasedVelocityMeta = {
  name: "Scroll Based Velocity",
  description:
    "Rows of repeated text scroll sideways, then speed up and can reverse with the page scroll velocity. UI Nhatcapdang.",
  tags: ["Scroll", "Motion"],
  related: [
    "3D Parallax Unfurling Gallery",
    "Helix Scroll Gallery",
    "Radial Scroll Gallery",
    "Name Reel",
    "Scroll Reel",
    "Swing Grid",
  ],
  source: ["src/components/ui/scroll/scroll-based-velocity.tsx"],
} as const satisfies ComponentCardMeta
