"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const RotatingText = dynamic(
  () =>
    import("./rotating-text").then((module) => ({
      default: module.RotatingText,
    })),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  text: {
    type: "input" as const,
    label: "Text",
    placeholder: "Nhat Cap Dang • ",
    defaultValue: "Nhat Cap Dang • ",
  },
  boost: {
    type: "slider" as const,
    label: "Hover",
    min: 1,
    max: 10,
    step: 0.1,
    defaultValue: 4,
  },
  duration: {
    type: "slider" as const,
    label: "Duration",
    min: 1,
    max: 10,
    step: 0.1,
    defaultValue: 14,
  },
  size: {
    type: "slider" as const,
    label: "Size",
    min: 100,
    max: 200,
    step: 1,
    defaultValue: 160,
  },
}

export function RotatingTextPreview() {
  const { size, duration, boost, text } = useControls(controls)

  return (
    <RotatingText
      text={text}
      size={size}
      duration={duration}
      boost={boost}
      label={text}
    />
  )
}
