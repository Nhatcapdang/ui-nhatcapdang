"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const ScrollMorphHero = lazy(() =>
  import("./scroll-morph-hero").then((mod) => ({
    default: mod.ScrollMorphHero,
  }))
)

const prints = [
  { src: "/images/karina-1.png", alt: "Portrait 1" },
  { src: "/images/karina-2.jpg", alt: "Portrait 2" },
  { src: "/images/karina-3.jpg", alt: "Portrait 3" },
  { src: "/images/karina-4.jpg", alt: "Portrait 4" },
  { src: "/images/karina-5.jpg", alt: "Portrait 5" },
  { src: "/images/karina-6.jpg", alt: "Portrait 6" },
  { src: "/images/karina-7.jpg", alt: "Portrait 7" },
  { src: "/images/karina-8.jpg", alt: "Portrait 8" },
  { src: "/images/karina-9.jpg", alt: "Portrait 9" },
  { src: "/images/karina-10.jpg", alt: "Portrait 10" },
  { src: "/images/karina-11.png", alt: "Portrait 11" },
  { src: "/images/karina-12.webp", alt: "Portrait 12" },
]

const controls = {
  count: {
    type: "slider" as const,
    label: "Prints",
    min: 8,
    max: 20,
    step: 1,
    defaultValue: 16,
  },
  length: {
    type: "slider" as const,
    label: "Length",
    min: 3,
    max: 6,
    step: 1,
    defaultValue: 4,
    format: (value: number) => `${value} screens`,
  },
}

export default function ScrollMorphHeroPreview() {
  const { count, length } = useControls(controls)

  return (
    <div className="h-[min(125cqw,20rem)] w-full in-data-[slot=example-preview]:h-full">
      <ScrollMorphHero
        contained
        images={prints}
        count={count}
        length={length}
      />
    </div>
  )
}
