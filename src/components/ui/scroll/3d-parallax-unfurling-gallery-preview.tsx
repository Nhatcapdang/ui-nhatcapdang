"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const ParallaxUnfurlingGallery = lazy(() =>
  import("./3d-parallax-unfurling-gallery").then((mod) => ({
    default: mod.ParallaxUnfurlingGallery,
  }))
)

const controls = {
  length: {
    type: "slider" as const,
    label: "Length",
    min: 3,
    max: 8,
    step: 1,
    defaultValue: 6,
  },
}

export default function ParallaxUnfurlingGalleryPreview() {
  const { length } = useControls(controls)

  return (
    <motion.div
      className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full"
      layoutId="3d-parallax-unfurling-gallery-preview"
    >
      <ParallaxUnfurlingGallery contained length={length} />
    </motion.div>
  )
}
