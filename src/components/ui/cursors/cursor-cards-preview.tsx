"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const cards = [
  { title: "Design", body: "Tokens, type, and layout." },
  { title: "Motion", body: "Springs that follow the pointer." },
  { title: "Ship", body: "A card that lights on approach." },
]

const CursorCardsDemo = dynamic(
  () =>
    import("./cursor-cards").then((mod) => {
      const CursorCard = mod.CursorCard
      const CursorCardsContainer = mod.CursorCardsContainer

      function CursorCardsDemo({
        proximityRange,
        illuminationRadius,
        illuminationOpacity,
        primaryHue,
        secondaryHue,
        borderColor,
      }: {
        proximityRange: number
        illuminationRadius: number
        illuminationOpacity: number
        primaryHue: string
        secondaryHue: string
        borderColor: string
      }) {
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

      return CursorCardsDemo
    }),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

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

export function CursorCardsPreview() {
  const {
    proximityRange,
    illuminationRadius,
    illuminationOpacity,
    primaryHue,
    secondaryHue,
    borderColor,
  } = useControls(controls)

  return (
    <CursorCardsDemo
      borderColor={borderColor}
      illuminationOpacity={illuminationOpacity}
      illuminationRadius={illuminationRadius}
      primaryHue={primaryHue}
      proximityRange={proximityRange}
      secondaryHue={secondaryHue}
    />
  )
}
