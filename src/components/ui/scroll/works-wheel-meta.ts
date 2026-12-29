import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const worksWheelMeta = {
  name: "Works Wheel",
  description:
    "At rest the work sits in a ring around a title, each card tangent to the circle. The first stretch of scroll blows the ring open into a vertical drum: the card at the front lies flat, and the ones above and below rotate away. Keep scrolling and the drum carries the next piece round to the front. Reduced motion follows the scroll without easing. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Radial Scroll Gallery",
    "Orbit Flip Slider",
    "Helix Scroll Gallery",
    "Scroll Morph Hero",
    "Scrolling Animation",
  ],
  source: ["src/components/ui/scroll/works-wheel.tsx"],
  href: "/docs/scroll/works-wheel",
} as const satisfies ComponentCardMeta
