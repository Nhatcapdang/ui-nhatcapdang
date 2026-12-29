"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const OrbitCarousel = lazy(() =>
  import("./orbit-carousel").then((mod) => ({ default: mod.OrbitCarousel }))
)

const controls = {
  interval: {
    type: "slider" as const,
    label: "Interval",
    min: 0,
    max: 8000,
    step: 500,
    defaultValue: 4000,
    format: (value: number) => (value === 0 ? "Off" : `${value}ms`),
  },
}

export default function OrbitCarouselPreview() {
  const { interval } = useControls(controls)

  return (
    <motion.div className="w-full max-w-3xl" layoutId="orbit-carousel-preview">
      <OrbitCarousel interval={interval} />
    </motion.div>
  )
}
