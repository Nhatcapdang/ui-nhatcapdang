import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const cursorCardsMeta = {
  name: "Cursor Cards",
  description:
    "Cards light a radial glow and a colored border that follow the pointer when it comes near. UI Nhatcapdang.",
  tags: ["Cursors", "Motion"],
  related: ["Trailing Image", "Magnetic Text", "Inverted Cursor"],
  source: ["src/components/ui/cursors/cursor-cards.tsx"],
  href: "/docs/cursors/cursor-cards",
} as const satisfies ComponentCardMeta
