import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const orbitFlipSliderMeta = {
  name: "Orbit Flip Slider",
  description:
    "Photographs sit on a ring that slowly turns. Flat, Tilt, Ring, and Gallery reframe the same ring, and the cards flip from one layout to the next. Hovering a card lifts it and tilts it toward the viewer. Reduced motion holds the ring still and skips the flip. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Radial Scroll Gallery",
    "Helix Scroll Gallery",
    "3D Parallax Unfurling Gallery",
    "Scroll Reel",
    "Swing Grid",
  ],
  source: ["src/components/ui/scroll/orbit-flip-slider.tsx"],
  href: "/docs/scroll/orbit-flip-slider",
} as const satisfies ComponentCardMeta
