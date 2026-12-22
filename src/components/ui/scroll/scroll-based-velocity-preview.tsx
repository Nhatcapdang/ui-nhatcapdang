"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const ScrollVelocityContainer = dynamic(
  () =>
    import("./scroll-based-velocity").then(
      (mod) => mod.ScrollVelocityContainer
    ),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const ScrollVelocityRow = dynamic(() =>
  import("./scroll-based-velocity").then((mod) => mod.ScrollVelocityRow)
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

export function ScrollBasedVelocityPreview() {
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
