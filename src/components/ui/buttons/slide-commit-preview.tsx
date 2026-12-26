"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const SlideCommit = dynamic(
  () =>
    import("@/components/ui/buttons/slide-commit").then(
      (mod) => mod.SlideCommit
    ),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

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
  pending: {
    type: "input" as const,
    label: "Pending",
    placeholder: "Committing",
    defaultValue: "Committing",
  },
  accent: {
    type: "color" as const,
    label: "Accent",
    defaultValue: "#269a5a",
  },
  uppercase: {
    type: "switch" as const,
    label: "Uppercase",
    defaultValue: false,
  },
}

export function SlideCommitPreview() {
  const { threshold, resetAfter, text, pending, accent, uppercase } =
    useControls(controls)
  const label = uppercase ? text.toUpperCase() : text

  return (
    <SlideCommit
      label={label}
      pendingLabel={pending}
      threshold={threshold}
      resetAfter={resetAfter}
      color={accent}
      className="w-full max-w-xs"
    />
  )
}
