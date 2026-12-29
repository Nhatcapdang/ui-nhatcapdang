import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const radialScrollGalleryMeta = {
  name: "Radial Scroll Gallery",
  description:
    "Items sit on a large circle that is partly hidden below the fold. Scrolling pins the gallery and turns the wheel through one full rotation. Hovering or focusing an item lifts it and dims the rest. Reduced motion skips the entrance and holds the wheel still. UI Nhatcapdang.",
  tags: ["Scroll", "Images", "Motion"],
  related: [
    "Orbit Flip Slider",
    "Helix Scroll Gallery",
    "3D Parallax Unfurling Gallery",
    "Scroll Reel",
    "Name Reel",
  ],
  source: ["src/components/ui/scroll/radial-scroll-gallery.tsx"],
  href: "/docs/scroll/radial-scroll-gallery",
} as const satisfies ComponentCardMeta
