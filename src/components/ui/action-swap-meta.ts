import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"

export const actionSwapMeta = {
  name: "Action Swap",
  description:
    "A button steps through a list of labels and icons. Each press swaps the current item for the next, with a blur, roll, or letter cascade. The same swap can run on a standalone text or icon. Reduced motion skips the swap and shows the next item at once. UI Nhatcapdang.",
  tags: ["Button", "Motion"],
  related: [],
  source: [
    "src/components/ui/action-swap.tsx",
    "src/lib/ease.ts",
    "src/lib/utils.ts",
  ],
  href: "/docs/action-swap",
} as const satisfies ComponentCardMeta
