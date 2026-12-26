"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const cardTypes = [
  "transparent",
  "transparent-gradient",
  "brand-dark",
  "brand-light",
  "gray-dark",
  "gray-light",
  "transparent-strip",
  "gray-strip",
  "gradient-strip",
  "salmon-strip",
  "gray-strip-vertical",
  "gradient-strip-vertical",
  "salmon-strip-vertical",
] as const

const CreditCardDemo = dynamic(
  () =>
    Promise.all([
      import("./credit-card"),
      import("../interactive/tilt"),
      import("../interactive/spotlight"),
    ]).then(([creditMod, tiltMod, spotlightMod]) => {
      const CreditCard = creditMod.CreditCard
      const Tilt = tiltMod.Tilt
      const Spotlight = spotlightMod.Spotlight

      function CreditCardDemo({
        type,
        company,
        cardHolder,
        width,
        tilt,
      }: {
        type: (typeof cardTypes)[number]
        company: string
        cardHolder: string
        width: number
        tilt: number
      }) {
        return (
          <Tilt
            rotationFactor={tilt}
            isRevese
            className="w-full rounded-2xl"
            style={{ maxWidth: width }}
          >
            <Spotlight
              className="bg-foreground/50 blur-2xl"
              size={128}
              springOptions={{
                bounce: 0.3,
                duration: 0.1,
              }}
            />
            <CreditCard
              cardHolder={cardHolder}
              company={company}
              type={type}
              width={width}
            />
          </Tilt>
        )
      }

      return CreditCardDemo
    }),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  type: {
    type: "select" as const,
    label: "Type",
    options: cardTypes,
    defaultValue: "transparent-strip",
  },
  company: {
    type: "input" as const,
    label: "Company",
    defaultValue: "NCD.",
  },
  cardHolder: {
    type: "input" as const,
    label: "Holder",
    defaultValue: "Nhatcapdang",
  },
  width: {
    type: "slider" as const,
    label: "Width",
    min: 220,
    max: 360,
    step: 4,
    defaultValue: 280,
    format: (value: number) => `${value}px`,
  },
  tilt: {
    type: "slider" as const,
    label: "Tilt",
    min: 0,
    max: 20,
    step: 1,
    defaultValue: 10,
  },
}

export function CreditCardPreview() {
  const { type, company, cardHolder, width, tilt } = useControls(controls)

  return (
    <CreditCardDemo
      cardHolder={cardHolder}
      company={company}
      tilt={tilt}
      type={type as (typeof cardTypes)[number]}
      width={width}
    />
  )
}
