"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const QuoteOrbit = lazy(() =>
  import("./quote-orbit").then((mod) => ({ default: mod.QuoteOrbit }))
)

const controls = {
  autoPlay: {
    type: "switch" as const,
    label: "Autoplay",
    defaultValue: true,
  },
  draggable: {
    type: "switch" as const,
    label: "Drag",
    defaultValue: true,
  },
  frame: {
    type: "switch" as const,
    label: "Frame",
    defaultValue: true,
  },
  interval: {
    type: "slider" as const,
    label: "Interval",
    min: 2000,
    max: 8000,
    step: 200,
    defaultValue: 5200,
    format: (value: number) => `${value}ms`,
  },
}

export default function QuoteOrbitPreview() {
  const { autoPlay, draggable, frame, interval } = useControls(controls)

  return (
    <div className="h-[28rem] w-full">
      <QuoteOrbit
        autoPlay={autoPlay}
        draggable={draggable}
        frame={frame}
        interval={interval}
        style={{ width: "100%", height: "100%", minHeight: 0 }}
      />
    </div>
  )
}
