import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const infiniteRibbonMeta = {
  name: "Infinite Ribbon",
  description:
    "A strip of repeated content scrolls sideways in a loop, and can reverse or tilt. UI Nhatcapdang.",
  tags: ["Texts"],
  related: ["Rotating Text", "Circular Text", "Highlighter"],
  source: ["src/components/ui/texts/infinite-ribbon.tsx"],
  href: "/docs/texts/infinite-ribbon",
} as const satisfies ComponentCardMeta
