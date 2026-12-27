"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const HelixScrollGallery = lazy(() =>
  import("./helix-scroll-gallery").then((mod) => ({
    default: mod.HelixScrollGallery,
  }))
)

const images = [
  {
    src: "https://cdn.21st.dev/assets/mirror/41/41c48524e70e344c0949394738737cf249cdb8c586d6f79423a045264644b32a.webp",
    alt: "Misty pine forest",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/67/6772db742fe282572f694baf04dad31d3eddbd563d28c569b10d91d7502325b3.webp",
    alt: "Lush river valley",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/23/23dcfcc7ea93b28b30b12ee9093a2a7490ad6e4bc18855cb956982f4517477c8.webp",
    alt: "Autumn woodland path",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/be/beb839296011d3edce1d587146d244f944c6a7905a7caae3ba79ecc1a79344a9.webp",
    alt: "Mountain falls",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/c4/c40202f86cb88fffbda0abf81ea70d3e5a20d9d9d52b5cea6eb06175161dfbe6.webp",
    alt: "Emerald peak",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/eb/eb5e0eada669a6339660ffdecd9ad905e4890d0d9dea9772f1c146c68ad54cc6.jpg",
    alt: "Alpine lake",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/dc/dc6674934e478683cbc81240ba0cb46802228013a29d0b1a00717c21e2b093cc.webp",
    alt: "Coastal shore",
  },
  {
    src: "https://cdn.21st.dev/assets/mirror/cc/cca596bafc2571c20e06d4c7fdee4b48683fb388c661e8813f2f8fad7aebf84f.webp",
    alt: "Desert dunes",
  },
]

const controls = {
  spins: {
    type: "slider" as const,
    label: "Spins",
    min: 0.5,
    max: 3,
    step: 0.5,
    defaultValue: 1.5,
    format: (value: number) => `${value}`,
  },
  direction: {
    type: "select" as const,
    label: "Direction",
    defaultValue: "left",
    options: ["left", "right"],
  },
  travel: {
    type: "select" as const,
    label: "Travel",
    defaultValue: "spiral",
    options: ["spiral", "spin"],
  },
  curved: {
    type: "switch" as const,
    label: "Curved",
    defaultValue: true,
  },
}

export function HelixScrollGalleryPreview() {
  const { spins, direction, travel, curved } = useControls(controls)

  return (
    <motion.div className="w-full" layoutId="helix-scroll-gallery-preview">
      <HelixScrollGallery
        images={images}
        pin={false}
        height={420}
        spins={spins}
        direction={direction as "left" | "right"}
        travel={travel as "spiral" | "spin"}
        curved={curved}
        background="var(--sidebar)"
      />
    </motion.div>
  )
}
