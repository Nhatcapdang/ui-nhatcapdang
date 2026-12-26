"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const MagneticText = dynamic(
  () => import("./magnetic-text").then((mod) => mod.MagneticText),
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
    defaultValue: "CREATIVE",
  },
  hoverText: {
    type: "input" as const,
    label: "Hover Text",
    defaultValue: "EXPLORE",
  },
}

export function MagneticTextPreview() {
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
