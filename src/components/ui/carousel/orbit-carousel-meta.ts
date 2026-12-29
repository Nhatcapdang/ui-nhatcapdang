import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const orbitCarouselMeta = {
  name: "Orbit Carousel",
  description:
    "A ring of photographs standing in a circle in 3D. Each step turns the ring one card, so the next photograph swings round to the front while the rest keep orbiting behind it. Click a card on the ring to bring it forward. UI Nhatcapdang.",
  tags: ["Images", "Keyboard"],
  related: [],
  source: ["src/components/ui/carousel/orbit-carousel.tsx"],
  href: "/docs/carousel/orbit-carousel",
} as const satisfies ComponentCardMeta
