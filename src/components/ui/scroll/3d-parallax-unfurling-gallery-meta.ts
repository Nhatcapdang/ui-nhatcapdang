import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const parallaxUnfurlingGalleryMeta = {
  name: "3D Parallax Unfurling Gallery",
  description:
    "A framed wall of image columns sits inset, then unfurls to the edges as you scroll. After it opens, the wall leans in 3D and the columns drift at different speeds. Reduced motion follows the scroll without the spring. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Radial Scroll Gallery",
    "Helix Scroll Gallery",
    "Orbit Flip Slider",
    "Scroll Reel",
    "Swing Grid",
  ],
  source: ["src/components/ui/scroll/3d-parallax-unfurling-gallery.tsx"],
  href: "/docs/scroll/3d-parallax-unfurling-gallery",
} as const satisfies ComponentCardMeta
