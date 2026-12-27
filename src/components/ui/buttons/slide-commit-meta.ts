import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const slideCommitMeta = {
  name: "Slide Commit",
  description:
    "Slide to confirm: drag the handle past the line and it commits with a spinner and a green check; let go early and it springs home. UI Nhatcapdang.",
  tags: ["Buttons", "Drag", "Keyboard", "Motion"],
  related: [],
  source: ["src/components/ui/buttons/slide-commit.tsx"],
  href: "/docs/buttons/slide-commit",
} as const satisfies ComponentCardMeta
