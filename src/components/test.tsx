"use client"

import { StepperFormDemo } from "@/blocks/auth/multi-step-form"
import { NhatcapdangShader } from "@/nhatcapdang"
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt"
import { slideCommitMeta } from "./ui/buttons/slide-commit-meta"
import SlideCommitPreview from "./ui/buttons/slide-commit-preview"
import { Card, CardContent } from "./ui/card"
import CardComponent from "./ui/card-component"
import { ComponentCard } from "./ui/card-component/component-card"
import { CustomizeProvider } from "./ui/card-component/customize-ctx"

import { Suspense, useState } from "react"
import Lanyard from "./lanyard"
import {
  Carousel,
  CarouselContent,
  CarouselCounter,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel"
import { Plinko } from "./ui/casino/plinko"
import ImageTrail from "./ui/cursors/trailing-image"
import { trailingImageMeta } from "./ui/cursors/trailing-image-meta"
import TrailingImagePreview from "./ui/cursors/trailing-image-preview"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card"
import LinkPreview from "./ui/link-preview"
import OrbitFlipSlider from "./ui/scroll/orbit-flip-slider"
import { SwingGrid } from "./ui/scroll/swing-grid"
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs"
import { RotatingText } from "./ui/texts/rotating-text"
import { rotatingTextMeta } from "./ui/texts/rotating-text-meta"

export default function Test() {
  const ROW_COUNTS = ["8", "12", "16"]

  const [rows, setRows] = useState("12")
  const [score, setScore] = useState(0)
  const [drops, setDrops] = useState(0)

  return (
    <div>
      <div className="flex w-full max-w-xl flex-col items-center gap-3">
        <Tabs value={rows} onValueChange={setRows}>
          <TabsList>
            {ROW_COUNTS.map((count) => (
              <TabsTrigger key={count} value={count}>
                {count} rows
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <p className="text-sm text-muted-foreground tabular-nums">
          Score <span className="font-medium text-foreground">{score}</span> ·{" "}
          {drops} {drops === 1 ? "ball" : "balls"}
        </p>
        <Plinko
          rows={Number(rows)}
          onLand={(_, value) => {
            setScore((total) => total + Number(value))
            setDrops((count) => count + 1)
          }}
        />
      </div>
      <OrbitFlipSlider />
      <Carousel opts={{ loop: true, align: "center", scale: 0.8, visible: 3 }}>
        <CarouselContent className="-ml-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="pl-1">
              {index}
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
        <CarouselCounter />
      </Carousel>
      {/* <InvertedCursor /> */}
      <Tilt maxTilt={10}>
        <TiltContent>
          <NhatcapdangShader />
        </TiltContent>
      </Tilt>
      <StepperFormDemo />
      <LinkPreview url="https://motion-brew.com/">Slide commit</LinkPreview>
      <HoverCard>
        <HoverCardTrigger>Slide commit</HoverCardTrigger>
        <HoverCardContent className="w-80 overflow-hidden p-0">
          <div className="relative flex min-h-36 items-center justify-center bg-background px-4 py-8">
            <CustomizeProvider
              name="Slide commit"
              description="A slide commit button."
              tags={["Buttons", "Drag", "Motion"]}
              related={["Download", "Receipt", "Fuse", "Magnetic"]}
              source={["src/components/ui/buttons/slide-commit.tsx"]}
              href="/examples/buttons/slide-commit"
            >
              <SlideCommitPreview />
            </CustomizeProvider>
          </div>
          <div className="border-t px-3 py-2.5">
            <p className="font-medium">Slide commit</p>
            <p className="mt-1 text-muted-foreground">A slide commit button.</p>
          </div>
        </HoverCardContent>
      </HoverCard>
      <div className="verflow-auto">
        <SwingGrid
          columns={4}
          tilt={0}
          columnSwing={36}
          rowSwing={36}
          className="h-screen"
        />
        <div className="h-screen">das</div>
        <div className="h-screen"></div>
        <div className="h-screen"></div>
        <div className="h-screen"></div>
      </div>
      <CustomizeProvider
        name="Image trail"
        description="Moving the pointer drops see-through images along the path. They stay put, then fade out."
        tags={["Cursors", "Images", "Motion"]}
        related={["Trailing image"]}
        source={["src/components/ui/image-trail.tsx"]}
        href="/examples/cursors/trailing-image"
      >
        <CardComponent>
          <ImageTrail className="flex h-full w-full" exit="ghost" tilt={20}>
            <p className="flex items-center justify-center text-2xl font-bold text-foreground">
              Move the pointer to leave a trail of images.
            </p>
          </ImageTrail>
        </CardComponent>
      </CustomizeProvider>
      <div className="grid w-full grid-cols-1 gap-4 [contain-intrinsic-size:auto_320px] [content-visibility:auto] lg:grid-cols-2">
        <ComponentCard {...trailingImageMeta}>
          <TrailingImagePreview />
        </ComponentCard>
        {Array.from({ length: 10 }).map((_, index) => (
          <ComponentCard key={index} {...slideCommitMeta}>
            <SlideCommitPreview />
          </ComponentCard>
        ))}
        {Array.from({ length: 10 }).map((_, index) => (
          <ComponentCard key={index} {...rotatingTextMeta}>
            <RotatingText text="Nhat Cap Dang • " />
          </ComponentCard>
        ))}
      </div>
    </div>
  )
}
