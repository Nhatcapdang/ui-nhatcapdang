import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const stepperMeta = {
  name: "Stepper",
  description:
    "Import the parts and compose them: a list of steps, a panel for the active step, and previous and next controls. UI Nhatcapdang.",
  tags: ["Steps", "Keyboard"],
  related: [],
  source: ["src/components/ui/stepper.tsx", "src/components/ui/direction.tsx"],
  href: "/docs/stepper",
} as const satisfies ComponentCardMeta
