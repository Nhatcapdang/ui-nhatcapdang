import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const rotatingTextMeta = {
  name: "Rotating Text",
  description:
    "Text set on a circle spins slowly around a center badge. Hovering speeds the spin up and the arrow in the middle turns to point the way; leaving eases the spin back down. Reduced motion keeps the ring still. UI Nhatcapdang.",
  tags: ["Texts", "Hover", "Motion"],
  related: ["Circular Text", "Highlighter", "Infinite Ribbon"],
  source: ["src/components/ui/texts/rotating-text.tsx"],
  href: "/docs/texts/rotating-text",
} as const satisfies ComponentCardMeta
