import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const helixScrollGalleryMeta = {
  name: "Helix Scroll Gallery",
  description:
    "A 3D spiral of curved image cards that turns as you scroll. Each card leans with the spiral like a strip wrapped round a cylinder, and cards that face away show the back of the image: a mirrored, slightly darker version. UI Nhatcapdang.",
  tags: ["Images", "Scroll"],
  related: [
    "Orbit Flip Slider",
    "Radial Scroll Gallery",
    "3D Parallax Unfurling Gallery",
    "Scroll Reel",
    "Swing Grid",
  ],
  source: ["src/components/ui/scroll/helix-scroll-gallery.tsx"],
  href: "/docs/scroll/helix-scroll-gallery",
} as const satisfies ComponentCardMeta
