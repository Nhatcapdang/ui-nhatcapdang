"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import {
  CheckIcon,
  CopyIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react"
import { lazy } from "react"

const ActionSwapButton = lazy(() =>
  import("./action-swap").then((mod) => ({ default: mod.ActionSwapButton }))
)

const items = [
  {
    id: "copy",
    label: "Copy",
    icon: <CopyIcon aria-hidden="true" />,
  },
  {
    id: "copied",
    label: "Copied",
    icon: <CheckIcon aria-hidden="true" />,
  },
  {
    id: "reset",
    label: "Reset",
    icon: <RotateCcwIcon aria-hidden="true" />,
  },
]

const playback = [
  {
    id: "play",
    label: "Play",
    icon: <PlayIcon aria-hidden="true" />,
  },
  {
    id: "pause",
    label: "Pause",
    icon: <PauseIcon aria-hidden="true" />,
  },
]

const controls = {
  animation: {
    type: "select" as const,
    label: "Animation",
    defaultValue: "blur",
    options: ["blur", "roll", "cascade"],
  },
  variant: {
    type: "select" as const,
    label: "Variant",
    defaultValue: "secondary",
    options: ["primary", "secondary", "outline", "ghost"],
  },
  size: {
    type: "select" as const,
    label: "Size",
    defaultValue: "md",
    options: ["sm", "md", "lg"],
  },
}

export default function ActionSwapPreview() {
  const { animation, variant, size } = useControls(controls)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ActionSwapButton
        items={items}
        animation={animation as "blur" | "roll" | "cascade"}
        variant={variant as "primary" | "secondary" | "outline" | "ghost"}
        size={size as "sm" | "md" | "lg"}
      />
      <ActionSwapButton
        items={playback}
        animation={animation as "blur" | "roll" | "cascade"}
        variant="outline"
        size="icon"
      />
    </div>
  )
}
