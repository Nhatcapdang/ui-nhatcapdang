import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const quoteOrbitMeta = {
  name: "Quote Orbit",
  description:
    "A testimonial card under a slowly turning wireframe globe: coloured avatar dots orbit, and any one you click melts into the card with its quote. Hover pauses the autoplay, drag spins the globe. UI Nhatcapdang.",
  tags: ["Keyboard"],
  related: [],
  source: ["src/components/ui/quote-orbit.tsx"],
  href: "/docs/quote-orbit",
} as const satisfies ComponentCardMeta
