import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const fluidTabsMeta = {
  name: "Fluid Tabs",
  description:
    "A pill tab list whose selected indicator springs from tab to tab. UI Nhatcapdang.",
  tags: ["Navigation", "Keyboard", "Motion"],
  related: ["Pill Navbar", "Flower Menu", "Smooth Tab", "Speed Dial"],
  source: [
    "src/components/ui/navigation/fluid-tabs.tsx",
    "src/components/ui/navigation/shared.ts",
  ],
  href: "/docs/navigation/fluid-tabs",
} as const satisfies ComponentCardMeta
