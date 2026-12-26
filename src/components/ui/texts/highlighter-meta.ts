import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const highlighterMeta = {
  name: "Highlighter",
  description:
    "Draws a rough-notation mark around its children, such as a highlight, underline, or circle. UI Nhatcapdang.",
  tags: ["Texts", "Motion"],
  related: ["Rotating Text", "Circular Text", "Infinite Ribbon"],
  source: ["src/components/ui/texts/highlighter.tsx"],
} as const satisfies ComponentCardMeta
