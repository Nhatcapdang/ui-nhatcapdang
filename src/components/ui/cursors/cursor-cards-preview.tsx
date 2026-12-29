"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const CursorCard = lazy(() =>
  import("./cursor-cards").then((mod) => ({ default: mod.CursorCard }))
)
const CursorCardsContainer = lazy(() =>
  import("./cursor-cards").then((mod) => ({
    default: mod.CursorCardsContainer,
  }))
)

const cards = [
  { title: "Design", body: "Tokens, type, and layout." },
  { title: "Motion", body: "Springs that follow the pointer." },
  { title: "Ship", body: "A card that lights on approach." },
]

const controls = {
  proximityRange: {
    type: "slider" as const,
    label: "Proximity",
    min: 80,
    max: 600,
    step: 20,
    defaultValue: 400,
    format: (value: number) => `${value}px`,
  },
  illuminationRadius: {
    type: "slider" as const,
    label: "Radius",
    min: 80,
    max: 320,
    step: 10,
    defaultValue: 80,
    format: (value: number) => `${value}px`,
  },
  illuminationOpacity: {
    type: "slider" as const,
    label: "Glow",
    min: 0.2,
    max: 1,
    step: 0.05,
    defaultValue: 0.8,
  },
  primaryHue: {
    type: "color" as const,
    label: "Primary",
    defaultValue: "#d000fa",
  },
  secondaryHue: {
    type: "color" as const,
    label: "Secondary",
    defaultValue: "#2563eb",
  },
  borderColor: {
    type: "color" as const,
    label: "Border",
    defaultValue: "#ff0000",
  },
}

export default function CursorCardsPreview() {
  const {
    proximityRange,
    illuminationRadius,
    illuminationOpacity,
    primaryHue,
    secondaryHue,
    borderColor,
  } = useControls(controls)

  return (
    <motion.div layoutId="cursor-cards">
      <CursorCardsContainer
        className="grid w-full max-w-md grid-cols-1 gap-3 p-4 sm:grid-cols-3"
        proximityRange={proximityRange}
      >
        {cards.map((card) => (
          <CursorCard
            borderColor={borderColor}
            className="rounded-2xl"
            illuminationOpacity={illuminationOpacity}
            illuminationRadius={illuminationRadius}
            key={card.title}
            primaryHue={primaryHue}
            secondaryHue={secondaryHue}
          >
            <div className="flex min-h-28 flex-col justify-center gap-1 p-4">
              <p className="text-sm font-medium">{card.title}</p>
              <p className="text-xs text-muted-foreground">{card.body}</p>
            </div>
          </CursorCard>
        ))}
      </CursorCardsContainer>
    </motion.div>
  )
}
