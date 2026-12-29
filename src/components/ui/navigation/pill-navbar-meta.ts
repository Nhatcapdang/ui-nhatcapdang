import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const pillNavbarMeta = {
  name: "Pill Navbar",
  description:
    "A compact top-center capsule with a burger, a theme toggle, and a live clock. Opening the burger widens the pill and slides out Menu, Legal, and Social sections. Click outside or Escape closes it. Theme choice can persist in localStorage. An optional V1 / V2 switch swaps a plain page for a full-bleed image and hides the demo copy. UI Nhatcapdang.",
  tags: ["Navigation", "Keyboard"],
  related: ["Flower Menu", "Fluid Tabs", "Smooth Tab", "Speed Dial"],
  source: [
    "src/components/ui/navigation/pill-navbar.tsx",
    "src/components/ui/navigation/pill-navbar.css",
  ],
  href: "/docs/navigation/pill-navbar",
} as const satisfies ComponentCardMeta
