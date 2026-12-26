import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const minesMeta = {
  name: "Mines",
  description:
    "A mines board: pick tiles to find gems, each one raising the multiplier, and cash out before you hit a mine. Each gem is numbered in pick order, an odds ring shows the chance the next pick is safe, and the round ends with a ripple reveal and a result ticket. UI Nhatcapdang.",
  tags: ["Casino", "Game", "Keyboard", "Motion"],
  related: [],
  source: [
    "src/components/ui/casino/mines/index.tsx",
    "src/components/ui/casino/mines/game-parts.tsx",
    "src/components/ui/casino/mines/action-swap.tsx",
    "src/components/ui/casino/mines/action-swap-cascade.tsx",
    "src/components/ui/casino/mines/adaptive-stepper.tsx",
    "src/components/ui/casino/mines/number-ticker.tsx",
    "src/components/ui/button.tsx",
    "src/components/ui/tooltip.tsx",
    "src/lib/dev-warn.ts",
    "src/lib/ease.ts",
    "src/lib/game-sounds.ts",
    "src/lib/locale.tsx",
    "src/lib/presence-gate.tsx",
    "src/lib/merge-refs.ts",
    "src/lib/audio-context.ts",
    "src/lib/utils.ts",
  ],
} as const satisfies ComponentCardMeta
