"use client"

/**
 * ScrollReel from https://ui.nhatcapdang.com/docs/galleries/scroll-reel
 *
 * The same diagonal cast as NameReel, tied to scroll. Moving down advances
 * the prints and the names; moving up runs them back. Reduced motion holds
 * a still frame.
 *
 * Engine: motion/react useScroll. Progress is linked to the track, not time.
 */

import { cn } from "@/lib/utils"
import { useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef, type CSSProperties } from "react"
import { NameReel, type NameReelItem } from "./name-reel"

const INK = "#a89860"
const ACCENT = "#e6d48a"

export interface ScrollReelProps {
  /** People on the reel. Each print is paired with one name. */
  items?: NameReelItem[]
  /** How many stage-heights of scroll one full pass takes. Default `3`. */
  length?: number
  /** Print size as a fraction of the shorter side. Default `0.34`. */
  photo?: number
  /** Scroll inside this element. Leave unset to follow the page. */
  contained?: boolean
  /** Draw the prints behind the names. Default `true`. */
  behind?: boolean
  /** Perspective depth in pixels. Default `800`. */
  perspective?: number
  /** Tilt of each print toward or away from the viewer, in degrees. */
  rotateX?: number
  /** Turn of each print left or right, in degrees. */
  rotateY?: number
  /** Extra spin added to each print's own tilt, in degrees. */
  rotateZ?: number
  /** Accessible name. */
  label?: string
  className?: string
}

export function ScrollReel({
  items,
  length = 3,
  photo = 0.34,
  contained = false,
  behind = true,
  perspective = 800,
  rotateX = 18,
  rotateY = -22,
  rotateZ = 0,
  label = "Cast reel. Scroll to move through the names.",
  className,
}: ScrollReelProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() === true
  const { scrollYProgress } = useScroll({
    container: contained ? scroller : undefined,
    target: track,
    offset: ["start start", "end end"],
  })
  const progress = useTransform(() => {
    const value = scrollYProgress.get()
    return reduced ? 0.4 : value
  })
  const rotateXMotion = useTransform(progress, [0, 1], [rotateX, -rotateX])
  const rotateYMotion = useTransform(progress, [0, 1], [rotateY, -rotateY])
  const stage = {
    "--len": String(length),
  } as CSSProperties

  const reel = (
    <NameReel
      items={items}
      photo={photo}
      progress={progress}
      ink={INK}
      accent={ACCENT}
      behind={behind}
      perspective={perspective}
      rotateX={rotateXMotion}
      rotateY={rotateYMotion}
      rotateZ={rotateZ}
      label={label}
      className="h-full min-h-0"
    />
  )

  if (contained) {
    return (
      <div
        ref={scroller}
        className={cn(
          "relative h-full min-h-72 w-full overflow-y-auto",
          className
        )}
      >
        <div
          ref={track}
          className="relative"
          style={{ ...stage, height: `${length * 100}%` }}
        >
          <div className="sticky top-0 h-[calc(100%/var(--len))] overflow-hidden">
            {reel}
          </div>
        </div>
      </div>
    )
  }

  return (
    <section
      ref={track}
      className={cn("relative w-full bg-[#050505]", className)}
      style={{ height: `${length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-[radial-gradient(ellipse_at_center,#1c1c1c_0%,#050505_72%)]">
        {reel}
      </div>
    </section>
  )
}
