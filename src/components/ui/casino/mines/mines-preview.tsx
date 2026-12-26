"use client"

import {
  useControls,
  useCustomizeContext,
} from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../../skeleton"

const Mines = dynamic(
  () => import("@/components/ui/casino/mines").then((mod) => mod.Mines),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  size: {
    type: "slider" as const,
    label: "Size",
    min: 3,
    max: 7,
    step: 1,
    defaultValue: 5,
  },
  mines: {
    type: "slider" as const,
    label: "Mines",
    min: 1,
    max: 10,
    step: 1,
    defaultValue: 3,
  },
  sound: {
    type: "switch" as const,
    label: "Sound",
    defaultValue: false,
  },
  showResult: {
    type: "switch" as const,
    label: "Result",
    defaultValue: true,
  },
}

export function MinesPreview() {
  const { size, mines, sound, showResult } = useControls(controls)
  const mineCount = Math.min(mines, size * size - 1)
  const { store } = useCustomizeContext()
  return (
    <Mines
      key={`${size}-${mineCount}`}
      size={size}
      defaultMines={mineCount}
      sound={sound}
      onSoundChange={(next) => store.set("sound", next)}
      showResult={showResult}
      className="my-10 max-w-sm"
    />
  )
}
