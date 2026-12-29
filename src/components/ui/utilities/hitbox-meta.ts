import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const hitboxMeta = {
  name: "Hitbox",
  description:
    "Extends the clickable area of its child so a small control is easier to hit. The extra area belongs to that element, so the click still lands on the control. UI Nhatcapdang.",
  tags: ["Utilities", "Accessibility"],
  related: [],
  source: ["src/components/ui/utilities/hitbox.tsx"],
  href: "/docs/utilities/hitbox",
} as const satisfies ComponentCardMeta
