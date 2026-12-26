"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const FooterMarquee = dynamic(
  () => import("./footer-marquee").then((mod) => mod.FooterMarquee),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  wordmark: {
    type: "input" as const,
    label: "Wordmark",
    placeholder: "Nhat Cap Dang",
    defaultValue: "Nhat Cap Dang",
  },
  speed: {
    type: "slider" as const,
    label: "Speed",
    min: 20,
    max: 140,
    step: 2,
    defaultValue: 56,
    format: (value: number) => `${value} px/s`,
  },
}

export function FooterMarqueePreview() {
  const { wordmark, speed } = useControls(controls)

  return (
    <FooterMarquee
      wordmark={wordmark || "Nhat Cap Dang"}
      speed={speed}
      tagline="Scroll the page, drag the word, or hover to slow it."
      className="h-full w-full justify-center gap-4 border-0 py-4"
    />
  )
}
