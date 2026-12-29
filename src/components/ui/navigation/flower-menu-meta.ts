import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const flowerMenuMeta = {
  name: "Flower Menu",
  description:
    "A round toggle blooms a ring of icon links, then folds them back when the menu closes. UI Nhatcapdang.",
  tags: ["Navigation", "Keyboard"],
  related: ["Pill Navbar", "Fluid Tabs", "Smooth Tab", "Speed Dial"],
  source: [
    "src/components/ui/navigation/flower-menu.tsx",
    "src/components/ui/navigation/flower-menu.css",
  ],
  href: "/docs/navigation/flower-menu",
} as const satisfies ComponentCardMeta
