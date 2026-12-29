"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const OrbitFlipSlider = lazy(() =>
  import("./orbit-flip-slider").then((mod) => ({
    default: mod.OrbitFlipSlider,
  }))
)

const controls = {
  rotateSpeed: {
    type: "slider" as const,
    label: "Turn speed",
    min: 0,
    max: 16,
    step: 1,
    defaultValue: 4,
    format: (value: number) => `${value}°/s`,
  },
  rotate: {
    type: "switch" as const,
    label: "Turn",
    defaultValue: true,
  },
  stopRotationOnHover: {
    type: "switch" as const,
    label: "Pause on hover",
    defaultValue: true,
  },
}

export default function OrbitFlipSliderPreview() {
  const { rotateSpeed, rotate, stopRotationOnHover } = useControls(controls)

  return (
    <div className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full">
      <OrbitFlipSlider
        className="h-full"
        imageWidth={72}
        imageHeight={104}
        tiltMoveY={96}
        rotate={rotate}
        rotateSpeed={rotateSpeed}
        stopRotationOnHover={stopRotationOnHover}
      />
    </div>
  )
}
