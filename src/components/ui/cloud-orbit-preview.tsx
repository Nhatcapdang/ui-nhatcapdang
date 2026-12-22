"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "./skeleton"

const CloudOrbit = dynamic(
  () => import("./cloud-orbit").then((mod) => mod.CloudOrbit),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const OrbitingImage = dynamic(() =>
  import("./cloud-orbit").then((mod) => mod.OrbitingImage)
)

const icon = (id: string) =>
  `https://assets.coincap.io/assets/icons/${id}@2x.png`

const centerImages = [
  { name: "Bitcoin", url: icon("btc") },
  { name: "Ethereum", url: icon("eth") },
]

const orbits = [
  {
    speed: 20,
    radius: 119,
    size: 100,
    startAt: 0.15625,
    images: [
      {
        name: "BTC",
        url: icon("btc"),
      },
      {
        name: "SOLANA",
        url: icon("sol"),
      },
    ],
  },
  {
    speed: 20,
    radius: 118,
    size: 85,
    startAt: 0.25,
    images: [
      {
        name: "ETH",
        url: icon("eth"),
      },
      {
        name: "PENGU",
        url: icon("pengu"),
      },
    ],
  },
  {
    speed: 20,
    radius: 130,
    size: 100,
    startAt: 0.4375,
    images: [
      {
        name: "USDT",
        url: icon("usdt"),
      },
      {
        name: "ETH",
        url: icon("eth"),
      },
    ],
  },
  {
    speed: 20,
    radius: 120,
    size: 49,
    startAt: 0.61,
    images: [
      {
        name: "DOGE",
        url: icon("doge"),
      },
      {
        name: "ENA",
        url: icon("ena"),
      },
    ],
  },
  {
    speed: 20,
    radius: 136,
    size: 40,
    startAt: 0.85625,
    images: [
      {
        name: "XRP",
        url: icon("xrp"),
      },
      {
        name: "ADA",
        url: icon("ada"),
      },
    ],
  },
  {
    speed: 20,
    radius: 111,
    size: 87,
    startAt: 0.75,
    images: [
      {
        name: "BNB",
        url: icon("bnb"),
      },
      {
        name: "DOT",
        url: icon("dot"),
      },
    ],
  },
  {
    speed: 20,
    radius: 124,
    size: 73,
    startAt: 0.9375,
    images: [
      {
        name: "LINK",
        url: icon("link"),
      },
      {
        name: "XLM",
        url: icon("xlm"),
      },
    ],
  },
]

const controls = {
  duration: {
    type: "slider" as const,
    label: "Duration",
    min: 1,
    max: 6,
    step: 0.5,
    defaultValue: 2,
    format: (value: number) => `${value}s`,
  },
  size: {
    type: "slider" as const,
    label: "Size",
    min: 72,
    max: 140,
    step: 4,
    defaultValue: 96,
    format: (value: number) => `${value}px`,
  },
}

export function CloudOrbitPreview() {
  const { duration, size } = useControls(controls)

  return (
    <div className="relative size-70">
      <CloudOrbit duration={duration} images={centerImages} size={size}>
        {orbits.map((orbit) => (
          <OrbitingImage
            duration={duration}
            images={orbit.images}
            key={orbit.startAt}
            radius={orbit.radius}
            size={orbit.size}
            speed={orbit.speed}
            startAt={orbit.startAt}
          />
        ))}
      </CloudOrbit>
    </div>
  )
}
