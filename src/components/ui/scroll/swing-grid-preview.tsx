"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { lazy } from "react"

const SwingGrid = lazy(() =>
  import("./swing-grid").then((mod) => ({ default: mod.SwingGrid }))
)

const controls = {
  columns: {
    type: "slider" as const,
    label: "Columns",
    min: 2,
    max: 4,
    step: 1,
    defaultValue: 4,
  },
  tilt: {
    type: "slider" as const,
    label: "Tilt",
    min: 0,
    max: 24,
    step: 1,
    defaultValue: 0,
    format: (value: number) => `${value}°`,
  },
  columnSwing: {
    type: "slider" as const,
    label: "Column swing",
    min: 0,
    max: 140,
    step: 2,
    defaultValue: 36,
    format: (value: number) => `${value}px`,
  },
  rowSwing: {
    type: "slider" as const,
    label: "Row swing",
    min: 0,
    max: 80,
    step: 2,
    defaultValue: 36,
    format: (value: number) => `${value}px`,
  },
}

export default function SwingGridPreview() {
  const { columns, tilt, columnSwing, rowSwing } = useControls(controls)

  return (
    <SwingGrid
      contained
      columns={columns}
      tilt={tilt}
      columnSwing={columnSwing}
      rowSwing={rowSwing}
    />
  )
}
