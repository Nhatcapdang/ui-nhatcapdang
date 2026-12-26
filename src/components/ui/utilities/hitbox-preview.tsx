"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { ComponentProps } from "react"
import { Checkbox } from "../checkbox"
import { Skeleton } from "../skeleton"

const Hitbox = dynamic(() => import("./hitbox").then((mod) => mod.Hitbox), {
  loading: () => (
    <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
  ),
})

type HitboxType = ComponentProps<typeof Hitbox>

const controls = {
  size: {
    type: "select" as const,
    label: "Size",
    options: ["default", "sm", "lg", "18px"] as const,
    defaultValue: "default",
  },
  position: {
    type: "select" as const,
    label: "Position",
    options: [
      "all",
      "top",
      "bottom",
      "left",
      "right",
      "vertical",
      "horizontal",
    ] as const,
    defaultValue: "all",
  },
  radius: {
    type: "select" as const,
    label: "Radius",
    options: ["none", "sm", "md", "lg", "full"] as const,
    defaultValue: "none",
  },
  debug: {
    type: "switch" as const,
    label: "Debug",
    defaultValue: true,
  },
}

export function HitboxPreview() {
  const { size, position, radius, debug } = useControls(controls)
  return (
    <motion.div layoutId="hitbox">
      <Hitbox
        debug={debug}
        position={position as HitboxType["position"]}
        radius={radius as HitboxType["radius"]}
        size={size as HitboxType["size"]}
      >
        <Checkbox className="size-10 [&_[data-slot=checkbox-indicator]>svg]:size-5" />
      </Hitbox>
    </motion.div>
  )
}
