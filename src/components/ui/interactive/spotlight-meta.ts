import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const spotlightMeta = {
  name: "Spotlight",
  description:
    "A blurred glow follows the pointer inside the parent and fades out when the pointer leaves. UI Nhatcapdang.",
  tags: ["Interactive", "Motion"],
  related: ["Tilt"],
  source: ["src/components/ui/interactive/spotlight.tsx"],
  href: "/docs/interactive/spotlight",
} as const satisfies ComponentCardMeta
