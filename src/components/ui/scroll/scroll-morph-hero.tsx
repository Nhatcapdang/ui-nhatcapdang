"use client"

/**
 * Scroll Morph Hero
 *
 * Prints scatter in, gather into a line, then open into a circle. Scrolling
 * pins the stage, morphs the circle into a bottom arc, and shuffles the
 * prints along that arc. Hovering or focusing a print flips it. Reduced
 * motion skips the intro and holds the circle until you scroll.
 *
 * Engine: motion/react useScroll, useSpring, and useTransform.
 */

import { cn } from "@/lib/utils"
import { useElementSize, useTimeout } from "@mantine/hooks"
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import {
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react"

export type ScrollMorphHeroPhase = "scatter" | "line" | "circle"

export interface ScrollMorphHeroImage {
  src: string
  alt?: string
}

export interface ScrollMorphHeroProps {
  /** Prints that scatter, line up, then ride the circle and arc. */
  images?: ScrollMorphHeroImage[]
  /** How many prints to place. They repeat when the list is shorter. Default `20`. */
  count?: number
  /** Intro heading. Default `"The future is built on AI."`. */
  title?: string
  /** Hint under the intro heading. Default `"Scroll to explore"`. */
  hint?: string
  /** Heading that fades in after the arc forms. Default `"Explore Our Vision"`. */
  heading?: string
  /** Sentence under the arc heading. */
  description?: string
  /** How many stage-heights one pass takes. Default `4`. */
  length?: number
  /** Scroll inside this element. Leave unset to follow the page. */
  contained?: boolean
  /** Accessible name. */
  label?: string
  className?: string
}

interface CardTarget {
  x: number
  y: number
  rotation: number
  scale: number
  opacity: number
}

const PRINTS: ScrollMorphHeroImage[] = [
  { src: "/images/karina-1.png", alt: "Portrait 1" },
  { src: "/images/karina-2.jpg", alt: "Portrait 2" },
  { src: "/images/karina-3.jpg", alt: "Portrait 3" },
  { src: "/images/karina-4.jpg", alt: "Portrait 4" },
  { src: "/images/karina-5.jpg", alt: "Portrait 5" },
  { src: "/images/karina-6.jpg", alt: "Portrait 6" },
  { src: "/images/karina-7.jpg", alt: "Portrait 7" },
  { src: "/images/karina-8.jpg", alt: "Portrait 8" },
  { src: "/images/karina-9.jpg", alt: "Portrait 9" },
  { src: "/images/karina-10.jpg", alt: "Portrait 10" },
  { src: "/images/karina-11.png", alt: "Portrait 11" },
  { src: "/images/karina-12.webp", alt: "Portrait 12" },
  { src: "/images/nhatcapdang.JPEG", alt: "Portrait 13" },
  { src: "/images/nhatcapdang-2.JPEG", alt: "Portrait 14" },
  { src: "/images/nhatcapdang-3.JPEG", alt: "Portrait 15" },
  { src: "/images/nhatcapdang-4.JPEG", alt: "Portrait 16" },
]

function lerp(start: number, end: number, t: number) {
  return start * (1 - t) + end * t
}

function packImages(images: ScrollMorphHeroImage[], count: number) {
  const source = images.length > 0 ? images : PRINTS
  return Array.from({ length: count }, (_, index) => source[index % source.length])
}

function scatterFor(index: number): CardTarget {
  const x = (((index * 47) % 100) / 100 - 0.5) * 1500
  const y = (((index * 91) % 100) / 100 - 0.5) * 1000
  const rotation = (((index * 29) % 100) / 100 - 0.5) * 180
  return { x, y, rotation, scale: 0.6, opacity: 0 }
}

function cardTarget({
  index,
  total,
  phase,
  morph,
  rotate,
  parallax,
  width,
  height,
  cardWidth,
}: {
  index: number
  total: number
  phase: ScrollMorphHeroPhase
  morph: number
  rotate: number
  parallax: number
  width: number
  height: number
  cardWidth: number
}): CardTarget {
  if (phase === "scatter") return scatterFor(index)

  if (phase === "line") {
    const lineSpacing = Math.min(cardWidth + 10, Math.max(28, (width - 24) / total))
    const lineX = index * lineSpacing - (total * lineSpacing) / 2
    return { x: lineX, y: 0, rotation: 0, scale: 1, opacity: 1 }
  }

  const isMobile = width < 768
  const minDimension = Math.min(width, height) || 1
  const circleRadius = Math.min(minDimension * 0.35, 350)
  const circleAngle = (index / total) * 360
  const circleRad = (circleAngle * Math.PI) / 180
  const circlePos = {
    x: Math.cos(circleRad) * circleRadius,
    y: Math.sin(circleRad) * circleRadius,
    rotation: circleAngle + 90,
  }

  const baseRadius = Math.min(width, height * 1.5) || 1
  const arcRadius = baseRadius * (isMobile ? 1.4 : 1.1)
  const arcApexY = height * (isMobile ? 0.35 : 0.25)
  const arcCenterY = arcApexY + arcRadius
  const spreadAngle = isMobile ? 100 : 130
  const startAngle = -90 - spreadAngle / 2
  const step = total > 1 ? spreadAngle / (total - 1) : 0
  const scrollProgress = Math.min(Math.max(rotate / 360, 0), 1)
  const boundedRotation = -scrollProgress * spreadAngle * 0.8
  const currentArcAngle = startAngle + index * step + boundedRotation
  const arcRad = (currentArcAngle * Math.PI) / 180
  const arcScale = height < 480 ? 1.15 : isMobile ? 1.4 : 1.8
  const arcPos = {
    x: Math.cos(arcRad) * arcRadius + parallax,
    y: Math.sin(arcRad) * arcRadius + arcCenterY,
    rotation: currentArcAngle + 90,
    scale: arcScale,
  }

  return {
    x: lerp(circlePos.x, arcPos.x, morph),
    y: lerp(circlePos.y, arcPos.y, morph),
    rotation: lerp(circlePos.rotation, arcPos.rotation, morph),
    scale: lerp(1, arcPos.scale, morph),
    opacity: 1,
  }
}

function FlipCard({
  image,
  index,
  target,
  width,
  height,
  reduced,
}: {
  image: ScrollMorphHeroImage
  index: number
  target: CardTarget
  width: number
  height: number
  reduced: boolean
}) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.button
      type="button"
      aria-label={image.alt ?? `Portrait ${index + 1}`}
      aria-pressed={flipped}
      animate={{
        x: target.x,
        y: target.y,
        rotate: target.rotation,
        scale: target.scale,
        opacity: target.opacity,
      }}
      transition={
        reduced
          ? { duration: 0 }
          : { type: "spring", stiffness: 40, damping: 15 }
      }
      onHoverStart={() => {
        if (!reduced) setFlipped(true)
      }}
      onHoverEnd={() => setFlipped(false)}
      onFocus={() => {
        if (!reduced) setFlipped(true)
      }}
      onBlur={() => setFlipped(false)}
      className="absolute cursor-pointer border-0 bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-ring"
      style={{
        width,
        height,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 0.6, type: "spring", stiffness: 260, damping: 20 }
        }
      >
        <div
          className="absolute inset-0 overflow-hidden rounded-xl bg-muted shadow-lg"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img
            src={image.src}
            alt=""
            draggable={false}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/10" />
        </div>
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border bg-card p-2 shadow-lg"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <p className="mb-1 text-[8px] font-bold tracking-widest text-primary uppercase">
            View
          </p>
          <p className="text-xs font-medium text-card-foreground">Details</p>
        </div>
      </motion.div>
    </motion.button>
  )
}

export function ScrollMorphHero({
  images = PRINTS,
  count = 20,
  title = "The future is built on AI.",
  hint = "Scroll to explore",
  heading = "Explore Our Vision",
  description = "Discover a world where technology meets creativity. Scroll through our curated collection of innovations designed to shape the future.",
  length = 4,
  contained = false,
  label = "Print gallery. Scroll to morph the circle into an arc.",
  className,
}: ScrollMorphHeroProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const { ref: sizeRef, width, height } = useElementSize<HTMLDivElement>()
  const reduced = useReducedMotion() === true
  const [phase, setPhase] = useState<ScrollMorphHeroPhase>(
    reduced ? "circle" : "scatter"
  )
  const [morphValue, setMorphValue] = useState(0)
  const [rotateValue, setRotateValue] = useState(0)
  const [parallaxValue, setParallaxValue] = useState(0)
  const prints = useMemo(
    () => packImages(images, Math.max(1, count)),
    [count, images]
  )
  const cardWidth = height > 0 && height < 480 ? 36 : 60
  const cardHeight = height > 0 && height < 480 ? 50 : 85

  useTimeout(() => setPhase("line"), 500, { autoInvoke: !reduced })
  useTimeout(() => setPhase("circle"), 2500, { autoInvoke: !reduced })

  const { scrollYProgress } = useScroll({
    container: contained ? scroller : undefined,
    target: track,
    offset: ["start start", "end end"],
  })
  const morphProgress = useTransform(scrollYProgress, [0, 0.2], [0, 1])
  const smoothMorph = useSpring(morphProgress, { stiffness: 40, damping: 20 })
  const scrollRotate = useTransform(scrollYProgress, [0.2, 1], [0, 360])
  const smoothRotate = useSpring(scrollRotate, { stiffness: 40, damping: 20 })
  const mouseX = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { stiffness: 30, damping: 20 })
  const morph = reduced ? morphProgress : smoothMorph
  const rotate = reduced ? scrollRotate : smoothRotate
  const contentOpacity = useTransform(morph, [0.8, 1], [0, 1])
  const contentY = useTransform(morph, [0.8, 1], [20, 0])
  const introOpacity = useTransform(morph, [0, 0.5], [1, 0])
  const stage = { "--len": String(length) } as CSSProperties

  useMotionValueEvent(morph, "change", setMorphValue)
  useMotionValueEvent(rotate, "change", setRotateValue)
  useMotionValueEvent(smoothMouseX, "change", setParallaxValue)

  function setStage(node: HTMLDivElement | null) {
    stageRef.current = node
    sizeRef(node)
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    const normalizedX = (event.clientX - rect.left) / rect.width * 2 - 1
    mouseX.set(normalizedX * 100)
  }

  const gallery = (
    <div
      ref={setStage}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => mouseX.set(0)}
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-sidebar"
    >
      <motion.div
        className="pointer-events-none absolute top-1/2 z-0 flex -translate-y-1/2 flex-col items-center justify-center text-center"
        style={{ opacity: phase === "circle" ? introOpacity : 0 }}
      >
        <h2 className="text-2xl font-medium tracking-tight text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-muted-foreground uppercase">
          {hint}
        </p>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute top-[10%] z-10 flex flex-col items-center justify-center px-4 text-center"
        style={{ opacity: contentOpacity, y: contentY }}
      >
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          {heading}
        </h2>
        <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      </motion.div>

      <div className="relative flex h-full w-full items-center justify-center">
        {prints.map((image, index) => (
          <FlipCard
            key={`${image.src}-${index}`}
            image={image}
            index={index}
            target={cardTarget({
              index,
              total: prints.length,
              phase,
              morph: morphValue,
              rotate: rotateValue,
              parallax: reduced ? 0 : parallaxValue,
              width,
              height,
              cardWidth,
            })}
            width={cardWidth}
            height={cardHeight}
            reduced={reduced}
          />
        ))}
      </div>
    </div>
  )

  if (contained) {
    return (
      <div
        ref={scroller}
        aria-label={label}
        className={cn(
          "relative h-full min-h-72 w-full overflow-x-hidden overflow-y-auto bg-sidebar text-foreground",
          className
        )}
      >
        <div
          ref={track}
          className="relative"
          style={{ ...stage, height: `${length * 100}%` }}
        >
          <div className="sticky top-0 h-[calc(100%/var(--len))] overflow-hidden">
            {gallery}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section
      ref={track}
      aria-label={label}
      className={cn("relative w-full bg-sidebar text-foreground", className)}
      style={{ height: `${length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">{gallery}</div>
    </section>
  )
}

export default ScrollMorphHero
