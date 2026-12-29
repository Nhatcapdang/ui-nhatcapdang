import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const plinkoMeta = {
  name: "Plinko",
  description:
    "A Plinko board: balls drop through rows of pegs, bounce left or right off each one and land in a slot. Pegs flash when hit and the slot pulses on landing. Optional sound clicks on every peg and lands with a thunk that brightens toward the rarer edge slots. With reduced motion a ball lands at once. UI Nhatcapdang.",
  tags: ["Casino", "Game", "Motion"],
  related: ["Mines"],
  source: [
    "src/components/ui/casino/plinko/index.tsx",
    "src/components/ui/action-swap.tsx",
    "src/components/ui/button.tsx",
    "src/components/ui/tooltip.tsx",
    "src/lib/dev-warn.ts",
    "src/lib/ease.ts",
    "src/lib/hooks/use-hydrated.ts",
    "src/lib/tick-sound.ts",
    "src/lib/audio-context.ts",
    "src/lib/utils.ts",
  ],
  href: "/docs/casino/plinko",
} as const satisfies ComponentCardMeta
