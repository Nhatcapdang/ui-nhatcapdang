import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const scrollingAnimationMeta = {
  name: "Scrolling Animation",
  description:
    "Portraits start stacked in the center of a ring. Scrolling pins the stage and sends each portrait out along its spoke. Two outer rings draw in, then the heading fades up in the middle. Scrolling up gathers the portraits back. Reduced motion holds the finished layout. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Radial Scroll Gallery",
    "Orbit Flip Slider",
    "Helix Scroll Gallery",
    "Swing Grid",
    "3D Parallax Unfurling Gallery",
  ],
  source: ["src/components/ui/scroll/scrolling-animation.tsx"],
  href: "/docs/scroll/scrolling-animation",
} as const satisfies ComponentCardMeta
