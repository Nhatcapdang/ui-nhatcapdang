"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"
import type { ImageTrailExit } from "./trailing-image"

const TrailingImage = dynamic(() => import("./trailing-image"), {
  loading: () => (
    <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
  ),
})

const controls = {
  threshold: {
    type: "slider" as const,
    label: "Threshold",
    min: 0,
    max: 100,
    step: 1,
    defaultValue: 56,
  },
  exit: {
    type: "select" as const,
    label: "Exit",
    options: ["scale-fade", "fade", "shrink", "ghost"],
    defaultValue: "scale-fade",
  },
  tilt: {
    type: "slider" as const,
    label: "Tilt",
    min: 0,
    max: 360,
    step: 1,
    defaultValue: 0,
  },
}

export function TrailingImagePreview() {
  const { threshold, exit, tilt } = useControls(controls)

  return (
    <TrailingImage
      className="flex h-full w-full"
      exit={exit as ImageTrailExit}
      tilt={tilt}
      threshold={threshold}
    >
      <p className="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 px-1 text-center text-2xl font-bold text-foreground">
        Move the pointer to leave a trail of images.
      </p>
    </TrailingImage>
  )
}
