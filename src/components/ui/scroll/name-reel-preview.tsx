"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const NameReel = lazy(() =>
  import("./name-reel").then((mod) => ({ default: mod.NameReel }))
)

const controls = {
  duration: {
    type: "slider" as const,
    label: "Duration",
    min: 6,
    max: 28,
    step: 1,
    defaultValue: 14,
    format: (value: number) => `${value}s`,
  },
  photo: {
    type: "slider" as const,
    label: "Print",
    min: 22,
    max: 48,
    step: 1,
    defaultValue: 32,
    format: (value: number) => `${value}%`,
  },
}

export default function NameReelPreview() {
  const { duration, photo } = useControls(controls)

  return (
    <NameReel duration={duration} photo={photo / 100} className="min-h-full" />
  )
}
