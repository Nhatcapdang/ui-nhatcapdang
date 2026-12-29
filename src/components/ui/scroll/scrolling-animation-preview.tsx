"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const ScrollingAnimation = lazy(() =>
  import("./scrolling-animation").then((mod) => ({
    default: mod.ScrollingAnimation,
  }))
)

const prints = [
  { src: "/images/karina-1.png", alt: "Portrait 1" },
  { src: "/images/karina-2.jpg", alt: "Portrait 2" },
  { src: "/images/karina-3.jpg", alt: "Portrait 3" },
  { src: "/images/karina-4.jpg", alt: "Portrait 4" },
  { src: "/images/karina-5.jpg", alt: "Portrait 5" },
  { src: "/images/karina-6.jpg", alt: "Portrait 6" },
  { src: "/images/karina-7.jpg", alt: "Portrait 7" },
  { src: "/images/karina-8.jpg", alt: "Portrait 8" },
]

const controls = {
  expandRadius: {
    type: "slider" as const,
    label: "Expand",
    min: 120,
    max: 320,
    step: 10,
    defaultValue: 300,
    format: (value: number) => `${value}px`,
  },
  length: {
    type: "slider" as const,
    label: "Length",
    min: 2,
    max: 4,
    step: 1,
    defaultValue: 2,
    format: (value: number) => `${value} screens`,
  },
}

export default function ScrollingAnimationPreview() {
  const { expandRadius, length } = useControls(controls)

  return (
    <div className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full">
      <ScrollingAnimation
        contained
        images={prints}
        expandRadius={expandRadius}
        length={length}
      />
    </div>
  )
}
