"use client"

import {
  useControls,
  useCustomizeContext,
} from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const Mines = lazy(() =>
  import("@/components/ui/casino/mines").then((mod) => ({ default: mod.Mines }))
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

export default function MinesPreview() {
  const { size, mines, sound, showResult } = useControls(controls)
  const mineCount = Math.min(mines, size * size - 1)
  const { store } = useCustomizeContext()
  return (
    <motion.div layoutId="mines-preview">
      <Mines
        key={`${size}-${mineCount}`}
        size={size}
        defaultMines={mineCount}
        sound={sound}
        onSoundChange={(next) => store.set("sound", next)}
        showResult={showResult}
        className="my-10 max-w-sm"
      />
    </motion.div>
  )
}
