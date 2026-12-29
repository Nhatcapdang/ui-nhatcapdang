import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const circularTextMeta = {
  name: "Circular Text",
  description:
    "Letters sit on a circle and the ring spins at a constant speed. UI Nhatcapdang.",
  tags: ["Texts", "Motion"],
  related: ["Rotating Text", "Highlighter", "Infinite Ribbon"],
  source: ["src/components/ui/texts/circular-text.tsx"],
  href: "/docs/texts/circular-text",
} as const satisfies ComponentCardMeta
