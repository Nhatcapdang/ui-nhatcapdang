"use client"

/**
 * Scrolling Animation
 *
 * Portraits start stacked in the center of a ring. Scrolling pins the
 * stage and sends each portrait out along its spoke. Two outer rings
 * draw in, then the heading fades up in the middle. Scrolling up
 * gathers the portraits back. Reduced motion holds the finished layout.
 *
 * Engine: motion/react useScroll, useSpring, and useTransform.
 */

import { cn } from "@/lib/utils"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { useRef, type CSSProperties } from "react"

export interface ScrollingAnimationImage {
  src: string
  alt?: string
}

export interface ScrollingAnimationProps {
  /** Portraits that travel out from the center. */
  images?: ScrollingAnimationImage[]
  /** First heading line. Default `"Empowering"`. */
  title?: string
  /** Second heading line. Default `"Every User"`. */
  subtitle?: string
  /** Supporting sentence under the heading. */
  description?: string
  /** How far each portrait travels from the center, in pixels. Default `300`. */
  expandRadius?: number
  /** How many stage-heights one pass takes. Default `2`. */
  length?: number
  /** Scroll inside this element. Leave unset to follow the page. */
  contained?: boolean
  /** Accessible name. */
  label?: string
  className?: string
}

const PRINTS: ScrollingAnimationImage[] = [
  { src: "/images/karina-1.png", alt: "Portrait 1" },
  { src: "/images/karina-2.jpg", alt: "Portrait 2" },
  { src: "/images/karina-3.jpg", alt: "Portrait 3" },
  { src: "/images/karina-4.jpg", alt: "Portrait 4" },
  { src: "/images/karina-5.jpg", alt: "Portrait 5" },
  { src: "/images/karina-6.jpg", alt: "Portrait 6" },
  { src: "/images/karina-7.jpg", alt: "Portrait 7" },
  { src: "/images/karina-8.jpg", alt: "Portrait 8" },
]

function OrbitPrint({
  image,
  index,
  count,
  radius,
}: {
  image: ScrollingAnimationImage
  index: number
  count: number
  radius: MotionValue<number>
}) {
  const angle = (index / count) * Math.PI * 2
  const x = useTransform(() => radius.get() * Math.cos(angle))
  const y = useTransform(() => radius.get() * Math.sin(angle))

  return (
    <motion.div
      className="absolute size-24 overflow-hidden rounded-2xl border-4 border-background shadow-lg will-change-transform"
      style={{ x, y }}
    >
      <img
        src={image.src}
        alt={image.alt ?? ""}
        draggable={false}
        className="size-full object-cover"
      />
    </motion.div>
  )
}

export function ScrollingAnimation({
  images = PRINTS,
  title = "Empowering",
  subtitle = "Every User",
  description = "From entrepreneurs to educators, Gen AI provides tools to simplify work.",
  expandRadius = 300,
  length = 2,
  contained = false,
  label = "Portrait ring. Scroll to send the portraits outward.",
  className,
}: ScrollingAnimationProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() === true
  const prints = images.length > 0 ? images : PRINTS
  const { scrollYProgress } = useScroll({
    container: contained ? scroller : undefined,
    target: track,
    offset: ["start start", "end end"],
  })
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  })
  const progress = useTransform(() => (reduced ? 1 : smooth.get()))
  const radius = useTransform(progress, [0, 1], [0, expandRadius])
  const innerRing = useTransform(progress, [0.12, 0.28], [0, 1])
  const outerRing = useTransform(progress, [0.5, 0.68], [0, 1])
  const copy = useTransform(progress, [0.42, 0.58], [0, 1])
  const stage = { "--len": String(length) } as CSSProperties

  const ring = (
    <div className="flex h-full w-full items-center justify-center overflow-visible p-4">
      <div
        className={cn(
          "relative origin-center",
          contained ? "scale-[0.46]" : "scale-100"
        )}
      >
        <div className="relative size-[600px]">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2"
            style={{ opacity: outerRing }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute inset-[50px] rounded-full border-2 border-primary/30"
            style={{ opacity: innerRing }}
          />
          <div className="absolute inset-[100px] flex items-center justify-center rounded-full bg-linear-to-r from-primary via-chart-2 to-chart-4 p-0.5">
            <div className="relative flex size-full items-center justify-center rounded-full bg-sidebar">
              {prints.map((image, index) => (
                <OrbitPrint
                  key={`${image.src}-${index}`}
                  image={image}
                  index={index}
                  count={prints.length}
                  radius={radius}
                />
              ))}
              <motion.div
                className="relative z-20 flex max-w-xs flex-col items-center justify-center px-4 text-center"
                style={{ opacity: copy }}
              >
                <h2 className="mb-2 text-4xl font-bold text-foreground">
                  {title}
                </h2>
                <h2 className="mb-4 text-4xl font-bold text-foreground">
                  {subtitle}
                </h2>
                <p className="text-muted-foreground">{description}</p>
              </motion.div>
            </div>
          </div>
        </div>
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
            {ring}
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
      <div className="sticky top-0 h-svh overflow-hidden">{ring}</div>
    </section>
  )
}

export default ScrollingAnimation
