"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy, useLayoutEffect, useRef, useState } from "react"

const HelixScrollGallery = lazy(() =>
  import("./helix-scroll-gallery").then((mod) => ({
    default: mod.HelixScrollGallery,
  }))
)

const images = [
  {
    src: "/images/karina-9.jpg",
    alt: "Misty pine forest",
  },
  {
    src: "/images/karina-1.png",
    alt: "Lush river valley",
  },
  {
    src: "/images/karina-2.jpg",
    alt: "Autumn woodland path",
  },
  {
    src: "/images/karina-3.jpg",
    alt: "Mountain falls",
  },
  {
    src: "/images/karina-4.jpg",
    alt: "Emerald peak",
  },
  {
    src: "/images/karina-5.jpg",
    alt: "Alpine lake",
  },
  {
    src: "/images/karina-6.jpg",
    alt: "Coastal shore",
  },
  {
    src: "/images/karina-7.jpg",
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

export default function HelixScrollGalleryPreview() {
  const { spins, direction, travel, curved } = useControls(controls)
  const ref = useRef<HTMLDivElement>(null)
  const [isFullPage, setIsFullPage] = useState(false)

  useLayoutEffect(() => {
    setIsFullPage(Boolean(ref.current?.closest("[data-slot=example-preview]")))
  }, [])

  return (
    <motion.div
      ref={ref}
      className={isFullPage ? "w-full" : "h-[420px] w-full"}
      layoutId="helix-scroll-gallery-preview"
    >
      <HelixScrollGallery
        images={images}
        pin={isFullPage}
        height="100%"
        spins={spins}
        direction={direction as "left" | "right"}
        travel={travel as "spiral" | "spin"}
        curved={curved}
        background="var(--sidebar)"
      />
    </motion.div>
  )
}
