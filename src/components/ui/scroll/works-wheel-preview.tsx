"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const WorksWheel = lazy(() =>
  import("./works-wheel").then((mod) => ({ default: mod.WorksWheel }))
)

const works = [
  { title: "Nebula", image: "/images/karina-1.png" },
  { title: "Decay", image: "/images/karina-2.jpg" },
  { title: "Oceanic", image: "/images/karina-3.jpg" },
  { title: "Neon", image: "/images/karina-4.jpg" },
  { title: "Desert", image: "/images/karina-5.jpg" },
  { title: "Harbor", image: "/images/karina-6.jpg" },
]

const controls = {
  length: {
    type: "slider" as const,
    label: "Length",
    min: 4,
    max: 10,
    step: 1,
    defaultValue: 7,
    format: (value: number) => `${value} screens`,
  },
}

export default function WorksWheelPreview() {
  const { length } = useControls(controls)

  return (
    <div className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full">
      <WorksWheel contained items={works} length={length} />
    </div>
  )
}
