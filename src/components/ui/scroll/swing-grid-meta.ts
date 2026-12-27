import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const swingGridMeta = {
  name: "Swing Grid",
  description:
    "Columns travel vertically and rows travel sideways as you scroll. The columns tilt with scroll speed and spring back upright when the scroll stops. Scrolling up reverses the swing. Reduced motion holds the grid still. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "3D Parallax Unfurling Gallery",
    "Helix Scroll Gallery",
    "Radial Scroll Gallery",
    "Scroll Reel",
    "Name Reel",
    "Scroll Based Velocity",
  ],
  source: ["src/components/ui/scroll/swing-grid.tsx"],
} as const satisfies ComponentCardMeta
