"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const ScrollReel = dynamic(
  () => import("./scroll-reel").then((mod) => mod.ScrollReel),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  length: {
    type: "slider" as const,
    label: "Length",
    min: 2,
    max: 5,
    step: 1,
    defaultValue: 3,
    format: (value: number) => `${value} screens`,
  },
  photo: {
    type: "slider" as const,
    label: "Print",
    min: 22,
    max: 48,
    step: 1,
    defaultValue: 34,
    format: (value: number) => `${value}%`,
  },
  rotateX: {
    type: "slider" as const,
    label: "Rotate X",
    min: -40,
    max: 40,
    step: 1,
    defaultValue: 18,
    format: (value: number) => `${value}°`,
  },
  rotateY: {
    type: "slider" as const,
    label: "Rotate Y",
    min: -40,
    max: 40,
    step: 1,
    defaultValue: -22,
    format: (value: number) => `${value}°`,
  },
  perspective: {
    type: "slider" as const,
    label: "Perspective",
    min: 400,
    max: 1600,
    step: 20,
    defaultValue: 800,
    format: (value: number) => `${value}px`,
  },
  behind: {
    type: "switch" as const,
    label: "Behind text",
    defaultValue: true,
  },
}

export function ScrollReelPreview() {
  const { length, photo, rotateX, rotateY, perspective, behind } =
    useControls(controls)

  return (
    <ScrollReel
      contained
      length={length}
      photo={photo / 100}
      rotateX={rotateX}
      rotateY={rotateY}
      perspective={perspective}
      behind={behind}
      className="min-h-full"
    />
  )
}
