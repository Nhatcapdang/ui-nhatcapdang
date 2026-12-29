import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const creditCardMeta = {
  name: "Credit Card",
  description:
    "A payment card that tilts toward the pointer and flips to the back when clicked. UI Nhatcapdang.",
  tags: ["Finance", "Keyboard", "Motion"],
  related: [],
  source: [
    "src/components/ui/finance/credit-card.tsx",
    "src/components/ui/interactive/spotlight.tsx",
    "src/components/ui/interactive/tilt.tsx",
  ],
  href: "/docs/finance/credit-card",
} as const satisfies ComponentCardMeta
