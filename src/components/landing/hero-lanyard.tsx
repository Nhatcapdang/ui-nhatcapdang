"use client"

import dynamic from "next/dynamic"

import { cn } from "@/lib/utils"

const Lanyard = dynamic(() => import("@/components/lanyard"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-full w-full bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--primary),transparent_82%),transparent_68%)]"
    />
  ),
})

export function HeroLanyard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative h-[min(72svh,640px)] w-full overflow-visible lg:h-[min(92svh,840px)]",
        className
      )}
    >
      <Lanyard
        frontImage={"/images/nhatcapdang-4.JPEG"}
        backImage={"/images/nhatcapdang.JPEG"}
        strapImage={"/images/nhatcapdang-3.JPEG"}
        imageFit="cover"
        cardColor="#ce0df4"
        orientation="portrait"
        finish="glossy"
        cornerRadius={0.3}
        size={0.4}
        anchor="center"
        strapLength={0.45}
        strapColor="#061c3f"
        strapWidth={0.65}
        metal="graphite"
        gravity={1}
        damping={0.5}
        elasticity={0.5}
        breeze={0.45}
        interactive
        intro
        className="overflow-visible"
        style={{ width: "100%", height: "100%", overflow: "visible" }}
      />
    </div>
  )
}
