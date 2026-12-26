"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const InvertedCursor = dynamic(
  () => import("./inverted-cursor").then((mod) => mod.InvertedCursor),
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
    min: 24,
    max: 120,
    step: 4,
    defaultValue: 60,
    format: (value: number) => `${value}px`,
  },
}

export function InvertedCursorPreview() {
  const { size } = useControls(controls)

  return (
    <motion.div
      layoutId="inverted-cursor"
      className="relative flex min-h-56 w-full flex-col items-center justify-center gap-4 overflow-hidden px-6 py-10"
    >
      <InvertedCursor size={size} />
      <p className="text-center text-3xl font-semibold tracking-tight text-foreground">
        Move across the type
      </p>
      <p className="max-w-sm text-center text-sm text-muted-foreground">
        The circle follows the pointer and flips the colors underneath it.
      </p>
      <div className="mt-2 grid w-full max-w-md grid-cols-3 gap-2">
        <div className="h-16 rounded-xl bg-foreground" />
        <div className="h-16 rounded-xl bg-muted" />
        <div className="h-16 rounded-xl bg-foreground" />
      </div>
    </motion.div>
  )
}
