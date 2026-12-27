import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const helixScrollGalleryMeta = {
  name: "Helix Scroll Gallery",
  description:
    "A 3D spiral of curved image cards that turns as you scroll. Each card leans with the spiral like a strip wrapped round a cylinder, and cards that face away show the back of the image: a mirrored, slightly darker version. UI Nhatcapdang.",
  tags: ["Images", "Scroll"],
  related: [
    "3D Parallax Unfurling Gallery",
    "Radial Scroll Gallery",
    "Scroll Reel",
    "Name Reel",
    "Swing Grid",
    "Scroll Based Velocity",
  ],
  source: ["src/components/ui/scroll/helix-scroll-gallery.tsx"],
} as const satisfies ComponentCardMeta
