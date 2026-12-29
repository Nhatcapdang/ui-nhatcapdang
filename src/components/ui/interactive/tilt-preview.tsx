"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const Tilt = lazy(() => import("./tilt").then((mod) => ({ default: mod.Tilt })))

const controls = {
  rotationFactor: {
    type: "slider" as const,
    label: "Rotation",
    min: 0,
    max: 30,
    step: 1,
    defaultValue: 15,
    format: (value: number) => `${value}°`,
  },
  isRevese: {
    type: "switch" as const,
    label: "Reverse",
    defaultValue: false,
  },
}

export default function TiltPreview() {
  const { rotationFactor, isRevese } = useControls(controls)

  return (
    <div className="flex min-h-56 w-full items-center justify-center px-4 py-8">
      <Tilt
        className="w-full max-w-xs rounded-2xl bg-muted p-6"
        isRevese={isRevese}
        rotationFactor={rotationFactor}
      >
        <p className="text-sm font-medium">Move the pointer across the card.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          The surface tilts toward the pointer and settles when it leaves.
        </p>
      </Tilt>
    </div>
  )
}
