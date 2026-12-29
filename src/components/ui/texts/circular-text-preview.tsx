"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const CircularText = lazy(() => import("./circular-text"))

const controls = {
  text: {
    type: "input" as const,
    label: "Text",
    placeholder: " • Nhat Cap Dang • Developer",
    defaultValue: " • Nhat Cap Dang • Developer",
  },
  spinDuration: {
    type: "slider" as const,
    label: "Spin Duration",
    min: 4,
    max: 40,
    step: 1,
    defaultValue: 30,
    format: (value: number) => `${value}s`,
  },
  radius: {
    type: "slider" as const,
    label: "Radius",
    min: 5,
    max: 50,
    step: 1,
    defaultValue: 5,
    format: (value: number) => `${value}px`,
  },
}

export default function CircularTextPreview() {
  const { text, spinDuration, radius } = useControls(controls)

  return (
    <CircularText text={text} spinDuration={spinDuration} radius={radius} />
  )
}
