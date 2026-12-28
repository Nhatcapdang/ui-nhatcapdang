"use client"

import { Magnetic } from "@animate-ui/react/primitives/effects/magnetic"
import { Tilt, TiltContent } from "@animate-ui/react/primitives/effects/tilt"
import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number"
import { useInterval, useReducedMotion } from "@mantine/hooks"
import {
  BookOpenIcon,
  CircleIcon,
  CopyIcon,
  DownloadIcon,
  GlobeIcon,
  HighlighterIcon,
  LayersIcon,
  MoveHorizontalIcon,
  OrbitIcon,
  Share2Icon,
  TypeIcon,
  WavesIcon,
} from "lucide-react"
import { motion, useScroll, useTransform } from "motion/react"
import Link from "next/link"
import { useMemo, useRef, useState, type ReactNode } from "react"

import { buttonVariants } from "@/components/ui/button"
import {
  CursorCard,
  CursorCardsContainer,
} from "@/components/ui/cursors/cursor-cards"
import { MagneticText } from "@/components/ui/cursors/magnetic-text"
import TrailingImage from "@/components/ui/cursors/trailing-image"
import { Spotlight } from "@/components/ui/interactive/spotlight"
import FlowerMenu from "@/components/ui/navigation/flower-menu"
import FluidTabs from "@/components/ui/navigation/fluid-tabs"
import SmoothTab from "@/components/ui/navigation/smooth-tab"
import SpeedDial from "@/components/ui/navigation/speed-dial"
import { NameReel } from "@/components/ui/scroll/name-reel"
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll/scroll-based-velocity"
import { SwingGrid } from "@/components/ui/scroll/swing-grid"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Highlighter } from "@/components/ui/texts/highlighter"
import { RotatingText } from "@/components/ui/texts/rotating-text"
import { cn } from "@/lib/utils"
import { Slide } from "@animate-ui/react/primitives/effects/slide"

type FamilyId = "texts" | "scroll" | "navigation" | "cursors"

type Family = {
  id: FamilyId
  label: string
  children: ReactNode
  intro: {
    label: string
    description: string
    count: number
    title: string
  }
}

const hopPath = [1, 4, 3, 0, 2, 5]
const entrance = [
  { direction: "left" as const, offset: 48 },
  { direction: "down" as const, offset: 40 },
  { direction: "up" as const, offset: 40 },
  { direction: "right" as const, offset: 36 },
  { direction: "right" as const, offset: 48 },
]
const parallax = [0.12, -0.08, 0.1, -0.06, 0.08]

const textStack = [
  "Circular text",
  "Infinite ribbon",
  "Rotating text",
  "Highlighter",
  "Rotating text",
]

const textIcons = [
  { label: "Rotating text", icon: OrbitIcon },
  { label: "Circular text", icon: CircleIcon },
  { label: "Highlighter", icon: HighlighterIcon },
  { label: "Infinite ribbon", icon: WavesIcon },
  { label: "Slide commit", icon: MoveHorizontalIcon },
  { label: "Magnetic text", icon: TypeIcon },
]

const textFiles = [
  "rotating-text.tsx",
  "circular-text.tsx",
  "highlighter.tsx",
  "infinite-ribbon.tsx",
]

const scrollFiles = [
  "scroll-based-velocity.tsx",
  "name-reel.tsx",
  "helix-scroll-gallery.tsx",
  "3d-parallax-unfurling-gallery.tsx",
]

const navigationFiles = [
  "smooth-tab.tsx",
  "fluid-tabs.tsx",
  "flower-menu.tsx",
  "pill-navbar.tsx",
]

const cursorFiles = [
  "magnetic-text.tsx",
  "trailing-image.tsx",
  "inverted-cursor.tsx",
  "cursor-cards.tsx",
]

const smoothItems = [
  {
    id: "docs",
    title: "Docs",
    content: (
      <p className="p-3 text-sm text-muted-foreground">
        Open the catalog and pick a block.
      </p>
    ),
  },
  {
    id: "copy",
    title: "Copy",
    content: (
      <p className="p-3 text-sm text-muted-foreground">
        The CLI writes the file into your repo.
      </p>
    ),
  },
  {
    id: "ship",
    title: "Ship",
    content: (
      <p className="p-3 text-sm text-muted-foreground">
        You own the source. Change it in place.
      </p>
    ),
  },
]

const flowerItems = [
  {
    icon: BookOpenIcon,
    href: "/docs",
    label: "Catalog",
    key: "catalog",
  },
  {
    icon: LayersIcon,
    href: "/docs/navigation",
    label: "Navigation",
    key: "navigation",
  },
  {
    icon: CopyIcon,
    href: "/docs/texts",
    label: "Texts",
    key: "texts",
  },
  {
    icon: GlobeIcon,
    href: "https://github.com/nhatcapdang/ui-nhatcapdang",
    label: "GitHub",
    key: "github",
  },
]

const speedDialActions = [
  {
    icon: <CopyIcon aria-hidden="true" />,
    label: "Copy",
    key: "copy",
    action: () => {},
  },
  {
    icon: <Share2Icon aria-hidden="true" />,
    label: "Share",
    key: "share",
    action: () => {},
  },
  {
    icon: <DownloadIcon aria-hidden="true" />,
    label: "Download",
    key: "download",
    action: () => {},
  },
]

const cursorCards = [
  { title: "Trail", body: "Images follow the pointer." },
  { title: "Magnet", body: "Type swaps on hover." },
  { title: "Glow", body: "Cards light as you approach." },
]

export function ComponentBento() {
  const [familyId, setFamilyId] = useState<FamilyId>("texts")

  function handleFamilyChange(value: string | number | null) {
    if (typeof value !== "string") return
    const next = families.find((item) => item.id === value)
    if (!next || next.id === familyId) return
    setFamilyId(next.id)
  }

  return (
    <section
      aria-labelledby="components-heading"
      className="scroll-mt-20"
      id="components"
    >
      <div className="mx-auto max-w-350 px-4 py-20 md:px-8">
        <Tabs onValueChange={handleFamilyChange} value={familyId}>
          {families
            .filter((item) => item.id === familyId)
            .map(({ intro, id }) => (
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{intro.label}</p>
                  <h2
                    className="mt-3 max-w-xl text-3xl font-medium tracking-tight text-balance sm:text-4xl"
                    id="components-heading"
                  >
                    {intro.title}
                  </h2>
                  <p className="mt-3 line-clamp-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    {intro.description}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  Live ·{" "}
                  <CountingNumber
                    className="font-medium text-foreground tabular-nums"
                    inView
                    inViewOnce
                    number={intro.count}
                  />{" "}
                  in this family
                </p>
              </div>
            ))}

          <TabsList
            aria-label="Component families"
            className="mt-8 h-auto w-full flex-wrap justify-start gap-1 bg-muted p-1 sm:w-fit"
          >
            {families.map((item) => (
              <TabsTrigger
                className="px-3 py-1.5"
                key={item.id}
                value={item.id}
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {families.map((item) => (
            <TabsContent
              className="mt-6 text-base"
              key={item.id}
              value={item.id}
            >
              {item.children}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}

function FamilyIntro({
  body,
  count,
  kicker,
  title,
}: {
  body: string
  count: number
  kicker: string
  title: string
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-sm text-muted-foreground">{kicker}</p>
        <h2
          className="mt-3 max-w-xl text-3xl font-medium tracking-tight text-balance sm:text-4xl"
          id="components-heading"
        >
          {title}
        </h2>
        <p className="mt-3 line-clamp-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
          {body}
        </p>
      </div>
      <p className="text-sm text-muted-foreground">
        Live ·{" "}
        <CountingNumber
          className="font-medium text-foreground tabular-nums"
          inView
          inViewOnce
          number={count}
        />{" "}
        in this family
      </p>
    </div>
  )
}

function TextsPanel() {
  const reduced = useReducedMotion()
  const [stackIndex, setStackIndex] = useState(2)
  const [iconIndex, setIconIndex] = useState(0)

  useInterval(
    () => {
      if (reduced) return
      setStackIndex((current) => (current + 1) % textStack.length)
    },
    1800,
    { autoInvoke: true }
  )

  useInterval(
    () => {
      if (reduced) return
      setIconIndex((current) => (current + 1) % hopPath.length)
    },
    1600,
    { autoInvoke: true }
  )

  return (
    <div className="grid grid-cols-1 gap-5 md:auto-rows-70 md:grid-cols-7">
      <BentoCard className="md:col-span-2 md:row-span-2" index={0}>
        <div className="flex h-full flex-col p-2">
          <div className="relative flex flex-1 flex-col justify-center gap-2 overflow-hidden rounded-[20px] bg-muted/70 p-4">
            <span
              aria-hidden="true"
              className="[background-image:url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')] pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
            />
            {textStack.map((label, index) => {
              const distance = Math.abs(index - stackIndex)
              const highlighted = index === stackIndex
              return (
                <div
                  className={cn(
                    "rounded-full px-3 py-2 text-center text-sm transition-all duration-300",
                    highlighted
                      ? "bg-foreground text-background shadow-lg"
                      : distance === 1
                        ? "scale-95 bg-background text-foreground"
                        : "scale-90 bg-background/50 text-muted-foreground opacity-70"
                  )}
                  key={`${label}-${index}`}
                >
                  {highlighted ? "Rotating text" : label}
                </div>
              )
            })}
          </div>
          <div className="px-3 pt-4 pb-3">
            <h3 className="text-2xl font-medium tracking-tight">
              Texts in the catalog
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Each pill is a published block. The highlight walks the stack so
              you can see the family at a glance.
            </p>
            <Magnetic className="mt-4 inline-flex" strength={0.35}>
              <Link
                className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
                href="/docs/texts"
              >
                Browse texts
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={1}>
        <div className="relative grid h-full grid-cols-3 grid-rows-2 gap-2 p-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r from-card to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l from-card to-transparent"
          />
          {textIcons.map((item, index) => {
            const active = hopPath[iconIndex] === index
            const Icon = item.icon
            return (
              <div
                className={cn(
                  "relative flex flex-col justify-between rounded-2xl p-3 transition-colors",
                  active
                    ? "bg-foreground text-background"
                    : "bg-muted text-foreground"
                )}
                key={item.label}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-2xl border-2 border-foreground/30"
                  />
                ) : null}
                <Icon aria-hidden="true" className="size-4" />
                <span className="text-[11px] leading-4">{item.label}</span>
              </div>
            )
          })}
        </div>
      </BentoCard>

      <BentoCard className="text-background md:col-span-3" index={3} invert>
        <div className="flex h-full min-w-0 flex-col gap-3 p-3 md:flex-row">
          <div className="flex min-w-0 flex-[0.45] flex-col justify-center px-3">
            <h3 className="text-xl font-medium tracking-tight text-balance">
              Source you can read
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-background/70">
              MIT licensed React files. No wrapper package sits between your app
              and the component.
            </p>
          </div>
          <div className="flex min-w-0 flex-[0.55] flex-col justify-between rounded-[20px] bg-background p-4 text-foreground">
            <p className="text-sm leading-relaxed">
              Add a block with the shadcn CLI. The registry writes the file into
              your project.
            </p>
            <p className="mt-2 font-mono text-[11px] leading-5 text-muted-foreground">
              <span className="block">npx shadcn@latest add</span>
              <span className="block">@nhatcapdang/rotating-text</span>
            </p>
            <Magnetic className="mt-3" strength={0.35}>
              <Link
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 w-full px-4"
                )}
                href="/docs/texts"
              >
                Open texts docs
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={2}>
        <div className="relative flex h-full flex-col justify-between overflow-hidden p-6">
          <div>
            <h3 className="text-xl font-medium tracking-tight">
              A ring that speeds up on hover
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Rotating text repeats a phrase around a circle. Hover to push the
              spin.
            </p>
          </div>
          <div className="relative mt-4 flex min-h-28 items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <RotatingText size={112} text="Open source • " />
              <p className="text-sm">
                Mark the{" "}
                <Highlighter action="underline" color="var(--primary)" isView>
                  source
                </Highlighter>
              </p>
            </div>
            <span className="absolute top-0 right-2 rounded-full bg-foreground px-2.5 py-1 text-[11px] text-background motion-safe:animate-bounce">
              Open rotating text
            </span>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-3" index={4}>
        <div className="flex h-full flex-col p-6">
          <p className="text-base font-medium">
            Copy a file from this family and keep the source next to your app.
          </p>
          <Magnetic className="mt-4" strength={0.35}>
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-10 w-full px-4")}
              href="/docs/texts"
            >
              Browse texts
            </Link>
          </Magnetic>
          <p className="mt-4 text-xs text-muted-foreground">
            <CountingNumber
              className="font-medium text-foreground tabular-nums"
              inView
              inViewOnce
              number={textFiles.length}
            />{" "}
            Text sources
          </p>
          <FileTrack files={textFiles} paused={reduced} />
        </div>
      </BentoCard>
    </div>
  )
}

function ScrollPanel() {
  const reduced = useReducedMotion()

  return (
    <div className="grid grid-cols-1 gap-5 md:auto-rows-70 md:grid-cols-7">
      <BentoCard className="md:col-span-2 md:row-span-2" index={0}>
        <div className="flex h-full flex-col p-2">
          <div className="relative min-h-56 flex-1 overflow-hidden rounded-[20px] bg-muted/70">
            <NameReel
              className="min-h-0"
              duration={12}
              label="Name reel of catalog authors"
              photo={0.28}
            />
          </div>
          <div className="px-3 pt-4 pb-3">
            <h3 className="text-2xl font-medium tracking-tight">
              Scroll in the catalog
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Each card is a live block from this family. Open the docs to copy
              the file.
            </p>
            <Magnetic className="mt-4 inline-flex" strength={0.35}>
              <Link
                className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
                href="/docs/scroll"
              >
                Browse scroll
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={1}>
        <div className="h-full overflow-hidden p-2">
          <SwingGrid
            className="min-h-0 scrollbar-none rounded-[20px] [&::-webkit-scrollbar]:hidden"
            columns={3}
            contained
            label="Swing grid. Scroll inside the card to tilt the columns."
            length={2}
            rows={3}
          />
        </div>
      </BentoCard>

      <BentoCard className="text-background md:col-span-3" index={3} invert>
        <div className="flex h-full min-w-0 flex-col gap-3 p-3 md:flex-row">
          <div className="flex min-w-0 flex-[0.45] flex-col justify-center px-3">
            <h3 className="text-xl font-medium tracking-tight text-balance">
              Source you can read
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-background/70">
              MIT licensed React files. No wrapper package sits between your app
              and the component.
            </p>
          </div>
          <div className="flex min-w-0 flex-[0.55] flex-col justify-between rounded-[20px] bg-background p-4 text-foreground">
            <p className="text-sm leading-relaxed">
              Add a block with the shadcn CLI. The registry writes the file into
              your project.
            </p>
            <p className="mt-2 font-mono text-[11px] leading-5 text-muted-foreground">
              <span className="block">npx shadcn@latest add</span>
              <span className="block">@nhatcapdang/scroll-based-velocity</span>
            </p>
            <Magnetic className="mt-3" strength={0.35}>
              <Link
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 w-full px-4"
                )}
                href="/docs/scroll"
              >
                Open scroll docs
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={2}>
        <div className="relative flex h-full flex-col justify-between overflow-hidden p-6">
          <div>
            <h3 className="text-xl font-medium tracking-tight">
              Rows that speed up as you scroll
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Scroll based velocity reads wheel speed and pushes the marquee
              with it.
            </p>
          </div>
          <div className="mt-4 flex min-h-28 flex-col justify-center gap-2">
            <ScrollVelocityContainer className="w-full">
              <ScrollVelocityRow baseVelocity={10}>
                <span className="px-3 text-lg font-medium">
                  Scroll to drive
                </span>
              </ScrollVelocityRow>
              <ScrollVelocityRow baseVelocity={10} direction={-1}>
                <span className="px-3 text-lg font-medium text-muted-foreground">
                  Wheel speed
                </span>
              </ScrollVelocityRow>
            </ScrollVelocityContainer>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-3" index={4}>
        <div className="flex h-full flex-col p-6">
          <p className="text-base font-medium">
            Copy a file from this family and keep the source next to your app.
          </p>
          <Magnetic className="mt-4" strength={0.35}>
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-10 w-full px-4")}
              href="/docs/scroll"
            >
              Browse scroll
            </Link>
          </Magnetic>
          <p className="mt-4 text-xs text-muted-foreground">
            <CountingNumber
              className="font-medium text-foreground tabular-nums"
              inView
              inViewOnce
              number={scrollFiles.length}
            />{" "}
            Scroll sources
          </p>
          <FileTrack files={scrollFiles} paused={reduced} />
        </div>
      </BentoCard>
    </div>
  )
}

function NavigationPanel() {
  const reduced = useReducedMotion()

  return (
    <div className="grid grid-cols-1 gap-5 md:auto-rows-70 md:grid-cols-7">
      <BentoCard className="md:col-span-2 md:row-span-2" index={0}>
        <div className="flex h-full flex-col p-2">
          <div className="flex min-h-56 flex-1 items-center overflow-hidden rounded-[20px] bg-muted/70 p-3">
            <SmoothTab
              className="w-full"
              items={smoothItems}
              label="Demo sections"
            />
          </div>
          <div className="px-3 pt-4 pb-3">
            <h3 className="text-2xl font-medium tracking-tight">
              Navigation in the catalog
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Each card is a live block from this family. Open the docs to copy
              the file.
            </p>
            <Magnetic className="mt-4 inline-flex" strength={0.35}>
              <Link
                className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
                href="/docs/navigation"
              >
                Browse navigation
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={1}>
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            <h3 className="text-xl font-medium tracking-tight">
              Fluid tabs keep the pill
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              The indicator springs to the next label. Arrow keys move the
              selection.
            </p>
          </div>
          <FluidTabs className="max-w-none">
            <FluidTabs.List aria-label="Fluid tab demo">
              <FluidTabs.Tab>
                <FluidTabs.Label>Overview</FluidTabs.Label>
              </FluidTabs.Tab>
              <FluidTabs.Tab>
                <FluidTabs.Label>Activity</FluidTabs.Label>
              </FluidTabs.Tab>
              <FluidTabs.Tab>
                <FluidTabs.Label>Settings</FluidTabs.Label>
              </FluidTabs.Tab>
            </FluidTabs.List>
          </FluidTabs>
        </div>
      </BentoCard>

      <BentoCard className="text-background md:col-span-3" index={3} invert>
        <div className="flex h-full min-w-0 flex-col gap-3 p-3 md:flex-row">
          <div className="flex min-w-0 flex-[0.45] flex-col justify-center px-3">
            <h3 className="text-xl font-medium tracking-tight text-balance">
              Source you can read
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-background/70">
              MIT licensed React files. No wrapper package sits between your app
              and the component.
            </p>
          </div>
          <div className="flex min-w-0 flex-[0.55] flex-col justify-between rounded-[20px] bg-background p-4 text-foreground">
            <p className="text-sm leading-relaxed">
              Add a block with the shadcn CLI. The registry writes the file into
              your project.
            </p>
            <p className="mt-2 font-mono text-[11px] leading-5 text-muted-foreground">
              <span className="block">npx shadcn@latest add</span>
              <span className="block">@nhatcapdang/smooth-tab</span>
            </p>
            <Magnetic className="mt-3" strength={0.35}>
              <Link
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 w-full px-4"
                )}
                href="/docs/navigation"
              >
                Open navigation docs
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={2}>
        <div className="relative flex h-full flex-col justify-between overflow-visible p-6">
          <div>
            <h3 className="text-xl font-medium tracking-tight">
              Bloom a menu, or fan the actions
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Flower menu opens in a ring. Speed dial stacks the next actions
              above the plus.
            </p>
          </div>
          <div className="mt-4 flex items-center justify-center gap-8">
            <FlowerMenu
              menuItems={flowerItems}
              menuLabel="Catalog links"
              petalGap={22}
              triggerLabel="Open catalog menu"
            />
            <SpeedDial
              actionButtons={speedDialActions}
              direction="up"
              triggerLabel="Open actions menu"
            />
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-3" index={4}>
        <div className="flex h-full flex-col p-6">
          <p className="text-base font-medium">
            Copy a file from this family and keep the source next to your app.
          </p>
          <Magnetic className="mt-4" strength={0.35}>
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-10 w-full px-4")}
              href="/docs/navigation"
            >
              Browse navigation
            </Link>
          </Magnetic>
          <p className="mt-4 text-xs text-muted-foreground">
            <CountingNumber
              className="font-medium text-foreground tabular-nums"
              inView
              inViewOnce
              number={navigationFiles.length}
            />{" "}
            Navigation sources
          </p>
          <FileTrack files={navigationFiles} paused={reduced} />
        </div>
      </BentoCard>
    </div>
  )
}

function CursorsPanel() {
  const reduced = useReducedMotion()

  return (
    <div className="grid grid-cols-1 gap-5 md:auto-rows-[280px] md:grid-cols-7">
      <BentoCard className="md:col-span-2 md:row-span-2" index={0}>
        <div className="flex h-full flex-col p-2">
          <div className="flex min-h-56 flex-1 items-center justify-center overflow-hidden rounded-[20px] bg-muted/70 p-4">
            <MagneticText hoverText="SOURCE" text="OPEN" />
          </div>
          <div className="px-3 pt-4 pb-3">
            <h3 className="text-2xl font-medium tracking-tight">
              Cursors in the catalog
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Each card is a live block from this family. Open the docs to copy
              the file.
            </p>
            <Magnetic className="mt-4 inline-flex" strength={0.35}>
              <Link
                className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
                href="/docs/cursors"
              >
                Browse cursors
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={1}>
        <div className="flex h-full flex-col p-3">
          <CursorCardsContainer className="grid h-full grid-cols-3 gap-2">
            {cursorCards.map((card) => (
              <CursorCard className="rounded-2xl" key={card.title}>
                <div className="flex h-full min-h-28 flex-col justify-end p-3">
                  <p className="text-sm font-medium">{card.title}</p>
                  <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
                    {card.body}
                  </p>
                </div>
              </CursorCard>
            ))}
          </CursorCardsContainer>
        </div>
      </BentoCard>

      <BentoCard className="text-background md:col-span-3" index={3} invert>
        <div className="flex h-full min-w-0 flex-col gap-3 p-3 md:flex-row">
          <div className="flex min-w-0 flex-[0.45] flex-col justify-center px-3">
            <h3 className="text-xl font-medium tracking-tight text-balance">
              Source you can read
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-background/70">
              MIT licensed React files. No wrapper package sits between your app
              and the component.
            </p>
          </div>
          <div className="flex min-w-0 flex-[0.55] flex-col justify-between rounded-[20px] bg-background p-4 text-foreground">
            <p className="text-sm leading-relaxed">
              Add a block with the shadcn CLI. The registry writes the file into
              your project.
            </p>
            <p className="mt-2 font-mono text-[11px] leading-5 text-muted-foreground">
              <span className="block">npx shadcn@latest add</span>
              <span className="block">@nhatcapdang/magnetic-text</span>
            </p>
            <Magnetic className="mt-3" strength={0.35}>
              <Link
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-10 w-full px-4"
                )}
                href="/docs/cursors"
              >
                Open cursors docs
              </Link>
            </Magnetic>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-2" index={2}>
        <div className="relative h-full overflow-hidden">
          <TrailingImage className="flex h-full min-h-0 w-full" tilt={12}>
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <h3 className="text-xl font-medium tracking-tight">
                  Leave a trail of prints
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Move the pointer across this card. Images drop along the
                  trail, then fade.
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Trailing image stays inside the card.
              </p>
            </div>
          </TrailingImage>
        </div>
      </BentoCard>

      <BentoCard className="md:col-span-3" index={4}>
        <div className="flex h-full flex-col p-6">
          <p className="text-base font-medium">
            Copy a file from this family and keep the source next to your app.
          </p>
          <Magnetic className="mt-4" strength={0.35}>
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-10 w-full px-4")}
              href="/docs/cursors"
            >
              Browse cursors
            </Link>
          </Magnetic>
          <p className="mt-4 text-xs text-muted-foreground">
            <CountingNumber
              className="font-medium text-foreground tabular-nums"
              inView
              inViewOnce
              number={cursorFiles.length}
            />{" "}
            Cursor sources
          </p>
          <FileTrack files={cursorFiles} paused={reduced} />
        </div>
      </BentoCard>
    </div>
  )
}

function BentoCard({
  children,
  className,
  index,
  invert = false,
}: {
  children: ReactNode
  className?: string
  index: number
  invert?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduced ? [0, 0] : [parallax[index] * 40, parallax[index] * -40]
  )
  const enter = entrance[index] ?? entrance[0]

  return (
    <Slide
      className={cn("min-h-70", className)}
      direction={enter.direction}
      offset={enter.offset}
      inView
      inViewOnce
    >
      <motion.div className="h-full" ref={ref} style={{ y }}>
        <Tilt className="h-full" maxTilt={8} perspective={1200}>
          <TiltContent
            className={cn(
              "relative h-full overflow-hidden rounded-[24px] border bg-card shadow-sm",
              invert && "border-transparent bg-foreground text-background",
              className
            )}
          >
            <Spotlight
              className={
                invert ? "from-white/20 via-white/10 to-transparent" : undefined
              }
              size={420}
            />
            {children}
          </TiltContent>
        </Tilt>
      </motion.div>
    </Slide>
  )
}

const families: Family[] = [
  {
    id: "texts",
    label: "Texts",
    children: <TextsPanel />,
    intro: {
      label: "Texts",
      description:
        "Rotating rings, circular labels, highlighters, and ribbons. Copy one file and drop it into a heading.",
      count: 4,
      title: "Type that moves with the page",
    },
  },
  {
    id: "scroll",
    label: "Scroll",
    children: <ScrollPanel />,
    intro: {
      label: "Scroll",
      description:
        "Velocity rows, name reels, helix spirals, and unfurling walls. Scroll is the input.",
      count: 7,
      title: "Galleries that answer the wheel",
    },
  },
  {
    id: "navigation",
    label: "Navigation",
    children: <NavigationPanel />,
    intro: {
      label: "Navigation",
      description:
        "Smooth tabs, fluid tabs, flower menus, speed dials, and a pill navbar.",
      count: 5,
      title: "Tabs and menus you can swipe",
    },
  },
  {
    id: "cursors",
    label: "Cursors",
    children: <CursorsPanel />,
    intro: {
      label: "Cursors",
      description:
        "Magnetic type, image trails, inverted cursors, and cursor cards.",
      count: 7,
      title: "Pointers that leave a trail",
    },
  },
]

function FileTrack({ files, paused }: { files: string[]; paused: boolean }) {
  const rows = useMemo(() => [...files, ...files], [files])

  return (
    <div className="relative mt-3 min-h-0 flex-1 overflow-hidden mask-[linear-gradient(to_bottom,black,transparent)]">
      <motion.ul
        animate={paused ? undefined : { y: ["0%", "-50%"] }}
        className="grid gap-2"
        transition={
          paused
            ? undefined
            : { duration: 18, ease: "linear", repeat: Infinity }
        }
      >
        {rows.map((file, index) => (
          <li
            className="rounded-xl border bg-muted/50 px-3 py-2 font-mono text-xs"
            key={`${file}-${index}`}
          >
            {file}
          </li>
        ))}
      </motion.ul>
    </div>
  )
}
