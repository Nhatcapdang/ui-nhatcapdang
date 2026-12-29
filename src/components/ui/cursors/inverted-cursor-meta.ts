import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const invertedCursorMeta = {
  name: "Inverted Cursor",
  description:
    "A circle follows the pointer and inverts the colors underneath it, while the native cursor stays hidden. UI Nhatcapdang.",
  tags: ["Cursors", "Motion"],
  related: ["Cursor Cards", "Trailing Image", "Magnetic Text"],
  source: ["src/components/ui/cursors/inverted-cursor.tsx"],
  href: "/docs/cursors/inverted-cursor",
} as const satisfies ComponentCardMeta
