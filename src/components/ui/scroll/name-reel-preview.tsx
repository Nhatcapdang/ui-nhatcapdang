"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const NameReel = dynamic(
  () => import("./name-reel").then((mod) => mod.NameReel),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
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

export function NameReelPreview() {
  const { duration, photo } = useControls(controls)

  return (
    <NameReel duration={duration} photo={photo / 100} className="min-h-full" />
  )
}
