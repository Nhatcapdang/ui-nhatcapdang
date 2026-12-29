import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const trailingImageMeta = {
  name: "Trailing Image",
  description:
    "Moving the pointer drops a trail of images that glide toward the cursor and fade out. UI Nhatcapdang.",
  tags: ["Cursors", "Images", "Motion"],
  related: ["Cursor Cards", "Magnetic Text", "Inverted Cursor"],
  source: ["src/components/ui/cursors/trailing-image.tsx"],
  href: "/docs/cursors/trailing-image",
} as const satisfies ComponentCardMeta
