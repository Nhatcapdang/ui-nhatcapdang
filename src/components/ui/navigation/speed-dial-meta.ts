import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const speedDialMeta = {
  name: "Speed Dial",
  description:
    "A round plus button opens a line of icon actions, then closes after a choice, an outside click, or Escape. UI Nhatcapdang.",
  tags: ["Navigation", "Keyboard"],
  related: ["Pill Navbar", "Flower Menu", "Fluid Tabs", "Smooth Tab"],
  source: [
    "src/components/ui/navigation/speed-dial.tsx",
    "src/components/ui/navigation/speed-dial.css",
  ],
  href: "/docs/navigation/speed-dial",
} as const satisfies ComponentCardMeta
