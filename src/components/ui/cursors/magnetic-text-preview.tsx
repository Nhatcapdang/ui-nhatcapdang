"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const MagneticText = lazy(() =>
  import("./magnetic-text").then((mod) => ({ default: mod.MagneticText }))
)

const controls = {
  text: {
    type: "input" as const,
    label: "Text",
    defaultValue: "CREATIVE",
  },
  hoverText: {
    type: "input" as const,
    label: "Hover Text",
    defaultValue: "EXPLORE",
  },
}

export default function MagneticTextPreview() {
  const { text, hoverText } = useControls(controls)

  return (
    <motion.div
      layoutId="magnetic-text"
      className="flex min-h-48 w-full items-center justify-center px-4"
    >
      <MagneticText hoverText={hoverText} text={text} />
    </motion.div>
  )
}
