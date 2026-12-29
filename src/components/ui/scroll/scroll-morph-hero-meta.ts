import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const scrollMorphHeroMeta = {
  name: "Scroll Morph Hero",
  description:
    "Prints scatter in, gather into a line, then open into a circle. Scrolling pins the stage, morphs the circle into a bottom arc, and shuffles the prints along that arc. Hovering or focusing a print flips it. Reduced motion skips the intro and holds the circle until you scroll. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Radial Scroll Gallery",
    "Orbit Flip Slider",
    "Helix Scroll Gallery",
    "Scrolling Animation",
    "3D Parallax Unfurling Gallery",
  ],
  source: ["src/components/ui/scroll/scroll-morph-hero.tsx"],
  href: "/docs/scroll/scroll-morph-hero",
} as const satisfies ComponentCardMeta
