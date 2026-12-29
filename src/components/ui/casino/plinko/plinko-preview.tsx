"use client"

import {
  useControls,
  useCustomizeContext,
} from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy, useState } from "react"

const Plinko = lazy(() =>
  import("@/components/ui/casino/plinko").then((mod) => ({
    default: mod.Plinko,
  }))
)

const controls = {
  rows: {
    type: "slider" as const,
    label: "Rows",
    min: 6,
    max: 12,
    step: 1,
    defaultValue: 8,
  },
  pegFlash: {
    type: "switch" as const,
    label: "Peg flash",
    defaultValue: true,
  },
  sound: {
    type: "switch" as const,
    label: "Sound",
    defaultValue: false,
  },
}

export default function PlinkoPreview() {
  const { rows, pegFlash, sound } = useControls(controls)
  const { store } = useCustomizeContext()
  const [score, setScore] = useState(0)
  const [drops, setDrops] = useState(0)

  return (
    <motion.div layoutId="plinko-preview">
      <p className="my-6 text-center text-sm text-muted-foreground tabular-nums">
        Score <span className="font-medium text-foreground">{score}</span> ·{" "}
        {drops} {drops === 1 ? "ball" : "balls"}
      </p>
      <Plinko
        key={rows}
        rows={rows}
        pegFlash={pegFlash}
        onPegFlashChange={(next) => store.set("pegFlash", next)}
        sound={sound}
        onLand={(_, value) => {
          setScore((total) => total + Number(value))
          setDrops((count) => count + 1)
        }}
        onSoundChange={(next) => store.set("sound", next)}
        className="mb-6 max-w-sm"
      />
    </motion.div>
  )
}
