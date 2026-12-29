import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const magneticTextMeta = {
  name: "Magnetic Text",
  description:
    "Hovering the word grows a circle that follows the pointer and reveals a second word inside it. UI Nhatcapdang.",
  tags: ["Cursors"],
  related: ["Cursor Cards", "Trailing Image", "Inverted Cursor"],
  source: ["src/components/ui/cursors/magnetic-text.tsx"],
  href: "/docs/cursors/magnetic-text",
} as const satisfies ComponentCardMeta
