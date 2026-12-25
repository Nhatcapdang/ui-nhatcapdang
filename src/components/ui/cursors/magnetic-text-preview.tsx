"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { MagneticText } from "./magnetic-text"

const controls = {
  text: {
    type: "input" as const,
    label: "Text",
    defaultValue: "CREATIVE",
  },
  hoverText: {
    type: "input" as const,
    label: "Hover Text",
    defaultValue: "EXPLORE",
  },
}

export function MagneticTextPreview() {
  const { text, hoverText } = useControls(controls)

  return (
    <div className="flex min-h-48 w-full items-center justify-center px-4">
      <MagneticText hoverText={hoverText} text={text} />
    </div>
  )
}
