"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const InfiniteRibbon = lazy(() =>
  import("./infinite-ribbon").then((mod) => ({ default: mod.InfiniteRibbon }))
)

const controls = {
  repeat: {
    type: "slider" as const,
    label: "Repeat",
    min: 10,
    max: 20,
    step: 1,
    defaultValue: 10,
  },
  duration: {
    type: "slider" as const,
    label: "Duration",
    min: 4,
    max: 24,
    step: 1,
    defaultValue: 10,
    format: (value: number) => `${value}s`,
  },
  rotation: {
    type: "slider" as const,
    label: "Rotation",
    min: -20,
    max: 20,
    step: 1,
    defaultValue: -8,
    format: (value: number) => `${value}°`,
  },
  reverse: {
    type: "switch" as const,
    label: "Reverse",
    defaultValue: false,
  },
}

export default function InfiniteRibbonPreview() {
  const { repeat, duration, rotation, reverse } = useControls(controls)

  return (
    <div className="relative grid min-h-56 w-full place-items-center overflow-hidden">
      <InfiniteRibbon
        className="col-start-1 row-start-1 w-[140%] max-w-none"
        duration={duration}
        repeat={repeat}
        reverse={reverse}
        rotation={rotation}
      >
        Design tokens · Motion · Layout · Type ·
      </InfiniteRibbon>
      <InfiniteRibbon
        className="col-start-1 row-start-1 w-[140%] max-w-none"
        duration={duration}
        repeat={repeat}
        reverse={!reverse}
        rotation={-rotation}
      >
        Ship the ribbon · Keep it looping ·
      </InfiniteRibbon>
    </div>
  )
}
