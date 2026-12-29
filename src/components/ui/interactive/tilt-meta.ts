import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const tiltMeta = {
  name: "Tilt",
  description:
    "A surface that tilts in 3D toward the pointer and settles flat when the pointer leaves. UI Nhatcapdang.",
  tags: ["Interactive", "Motion"],
  related: ["Spotlight"],
  source: ["src/components/ui/interactive/tilt.tsx"],
  href: "/docs/interactive/tilt",
} as const satisfies ComponentCardMeta
