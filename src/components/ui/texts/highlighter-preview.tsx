"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const Highlighter = dynamic(
  () => import("./highlighter").then((mod) => mod.Highlighter),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  action: {
    type: "select" as const,
    label: "Action",
    options: [
      "highlight",
      "underline",
      "box",
      "circle",
      "strike-through",
      "crossed-off",
      "bracket",
    ] as const,
    defaultValue: "highlight",
  },
  color: {
    type: "color" as const,
    label: "Color",
    defaultValue: "#ffd1dc",
  },
  strokeWidth: {
    type: "slider" as const,
    label: "Stroke Width",
    min: 1,
    max: 6,
    step: 0.5,
    defaultValue: 1.5,
    format: (value: number) => `${value}px`,
  },
  animationDuration: {
    type: "slider" as const,
    label: "Duration",
    min: 200,
    max: 1600,
    step: 100,
    defaultValue: 600,
    format: (value: number) => `${value}ms`,
  },
  iterations: {
    type: "slider" as const,
    label: "Iterations",
    min: 1,
    max: 4,
    step: 1,
    defaultValue: 2,
  },
  padding: {
    type: "slider" as const,
    label: "Padding",
    min: 0,
    max: 12,
    step: 1,
    defaultValue: 2,
    format: (value: number) => `${value}px`,
  },
  multiline: {
    type: "switch" as const,
    label: "Multiline",
    defaultValue: true,
  },
  isView: {
    type: "switch" as const,
    label: "On View",
    defaultValue: false,
  },
}

export function HighlighterPreview() {
  const {
    action,
    color,
    strokeWidth,
    animationDuration,
    iterations,
    padding,
    multiline,
    isView,
  } = useControls(controls)

  return (
    <div className="max-w-sm px-6 text-center text-lg leading-8">
      Mark the{" "}
      <Highlighter
        action={
          action as
            | "highlight"
            | "underline"
            | "box"
            | "circle"
            | "strike-through"
            | "crossed-off"
            | "bracket"
        }
        animationDuration={animationDuration}
        color={color}
        isView={isView}
        iterations={iterations}
        multiline={multiline}
        padding={padding}
        strokeWidth={strokeWidth}
      >
        important phrase
      </Highlighter>{" "}
      in a sentence.
    </div>
  )
}
