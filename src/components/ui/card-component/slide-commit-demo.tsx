"use client"

import { SlideCommit } from "@/components/ui/buttons/slide-commit"
import { useControls } from "@/components/ui/card-component/customize-ctx"

const controls = {
  threshold: {
    type: "slider" as const,
    label: "Threshold",
    min: 0.5,
    max: 0.95,
    step: 0.01,
    defaultValue: 0.82,
    format: (value: number) => value.toFixed(2),
  },
  resetAfter: {
    type: "slider" as const,
    label: "Reset after",
    min: 0,
    max: 6,
    step: 0.1,
    defaultValue: 2.4,
    format: (value: number) => `${value.toFixed(1)}s`,
  },
  text: {
    type: "select" as const,
    label: "Text",
    options: ["Slide to commit", "Slide to confirm", "Slide to complete"],
    defaultValue: "Slide to commit",
  },
}

export function SlideCommitDemo() {
  const { threshold, resetAfter, text } = useControls(controls)

  return (
    <SlideCommit
      label={text}
      threshold={threshold}
      resetAfter={resetAfter}
      className="max-w-xs"
    />
  )
}
