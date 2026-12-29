"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const ScrollVelocityContainer = lazy(() =>
  import("./scroll-based-velocity").then((mod) => ({
    default: mod.ScrollVelocityContainer,
  }))
)

const ScrollVelocityRow = lazy(() =>
  import("./scroll-based-velocity").then((mod) => ({
    default: mod.ScrollVelocityRow,
  }))
)

const controls = {
  baseVelocity: {
    type: "slider" as const,
    label: "Base Velocity",
    min: 20,
    max: 50,
    step: 1,
    defaultValue: 20,
  },
}

export default function ScrollBasedVelocityPreview() {
  const { baseVelocity } = useControls(controls)

  return (
    <ScrollVelocityContainer className="flex w-full flex-col gap-3 py-6">
      <ScrollVelocityRow baseVelocity={baseVelocity}>
        <span className="px-4 text-3xl font-semibold tracking-tight">
          Scroll velocity
        </span>
      </ScrollVelocityRow>
      <ScrollVelocityRow baseVelocity={baseVelocity} direction={-1}>
        <span className="px-4 text-3xl font-semibold tracking-tight text-muted-foreground">
          Scroll velocity
        </span>
      </ScrollVelocityRow>
    </ScrollVelocityContainer>
  )
}
