"use client"

/**
 * SwingGrid
 *
 * A portrait grid whose columns and rows drift apart as you scroll, while
 * the columns tilt with scroll speed and spring back to upright when the
 * scroll stops. Scrolling up reverses both. Reduced motion holds the grid
 * still.
 *
 * Engine: motion/react useScroll, useVelocity, and useSpring.
 */

import { cn } from "@/lib/utils"
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react"
import { useMemo, useRef, type CSSProperties } from "react"

const PRINTS = [
  "https://cdn2.tuoitre.vn/phunuonline/image/fckeditor/upload/2024/20241207/images/karina-aespa-giu-dang-thon-gon-_751733540819.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1OVXwEb62HfJ_dLoMSGVRS-tRBhHHuRwsaMS-MHYO1C2plO14JmkcHQ30&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJmSaw9mu9FKkWAJwMRva1bv1y9aXwASyu2OXGvhO0Mk6QFZIezCLnbhY&s=10",
  "https://kenh14cdn.com/203336854389633024/2026/11/30/1795974195381384791753877602126538479175387760212652b80cc5862d36458e90c73356428fb39-085950-1796005856372-17960058571601977695198.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo_q3cKhEiVrODfx8cED3BmFJWoDcsiyKYTp1641BmAX2rKYqVtwkCWTHJ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwXS96ZTXmPX2bcv6Vsmg_Ugp_yVitlwooSDPqnFxF41yxkerOojMGxCS5&s=10",
]

export interface SwingGridProps {
  /** Portrait URLs. They repeat to fill the columns. */
  images?: string[]
  /** Column count. Default `3`. */
  columns?: number
  /** Portraits stacked in each column. Default `5`. */
  rows?: number
  /** How many stage-heights one pass takes. Default `3`. */
  length?: number
  /** Peak column tilt, in degrees, while the scroll is moving. Default `12`. */
  tilt?: number
  /** How far a column travels vertically, in pixels. Default `72`. */
  columnSwing?: number
  /** How far a row travels sideways, in pixels. Default `36`. */
  rowSwing?: number
  /** Scroll inside this element. Leave unset to follow the page. */
  contained?: boolean
  /** Accessible name. */
  label?: string
  className?: string
}

interface SwingClock {
  progress: MotionValue<number>
  tilt: MotionValue<number>
  columnSwing: number
  rowSwing: number
  still: boolean
}

function packColumns(images: string[], columns: number, rows: number) {
  const source = images.length > 0 ? images : PRINTS
  const cols: string[][] = Array.from({ length: columns }, () => [])
  const total = columns * rows
  for (let i = 0; i < total; i++) {
    cols[i % columns].push(source[i % source.length])
  }
  return cols
}

function GridColumn({
  images,
  index,
  clock,
}: {
  images: string[]
  index: number
  clock: SwingClock
}) {
  const direction = index % 2 === 0 ? 1 : -1
  const y = useTransform(() => {
    if (clock.still) return 0
    const travel = clock.columnSwing * direction
    return travel - clock.progress.get() * travel * 2
  })
  const rotate = useTransform(() => {
    if (clock.still) return 0
    return clock.tilt.get() * direction
  })

  return (
    <motion.ul
      className="flex flex-col gap-3 will-change-transform"
      style={{ y, rotate, transformOrigin: "center center" }}
    >
      {images.map((src, row) => (
        <GridCell key={`${src}-${row}`} src={src} row={row} clock={clock} />
      ))}
    </motion.ul>
  )
}

function GridCell({
  src,
  row,
  clock,
}: {
  src: string
  row: number
  clock: SwingClock
}) {
  const direction = row % 2 === 0 ? 1 : -1
  const x = useTransform(() => {
    if (clock.still) return 0
    const travel = clock.rowSwing * direction
    return travel - clock.progress.get() * travel * 2
  })

  return (
    <motion.li className="list-none will-change-transform" style={{ x }}>
      <img
        src={src}
        alt=""
        draggable={false}
        className="aspect-[3/4] w-full rounded-xl object-cover"
      />
    </motion.li>
  )
}

export function SwingGrid({
  images = PRINTS,
  columns = 3,
  rows = 5,
  length = 3,
  tilt = 12,
  columnSwing = 72,
  rowSwing = 36,
  contained = false,
  label = "Portrait grid. Scroll to swing the columns and rows.",
  className,
}: SwingGridProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion() === true
  const { scrollYProgress } = useScroll({
    container: contained ? scroller : undefined,
    target: track,
    offset: ["start start", "end end"],
  })
  const progress = useTransform(() => (reduced ? 0.5 : scrollYProgress.get()))
  const velocity = useVelocity(scrollYProgress)
  const smooth = useSpring(velocity, {
    stiffness: 90,
    damping: 16,
    mass: 0.5,
  })
  const tiltMotion = useTransform(smooth, [-2.5, 2.5], [-tilt, tilt])
  const cols = useMemo(
    () => packColumns(images, Math.max(1, columns), Math.max(1, rows)),
    [columns, images, rows]
  )
  const clock: SwingClock = {
    progress,
    tilt: tiltMotion,
    columnSwing,
    rowSwing,
    still: reduced,
  }
  const stage = { "--len": String(length) } as CSSProperties

  const grid = (
    <div
      role="img"
      aria-label={label}
      className="grid h-full content-center gap-3 px-4"
      style={{
        gridTemplateColumns: `repeat(${cols.length}, minmax(0, 1fr))`,
        perspective: 900,
      }}
    >
      {cols.map((column, index) => (
        <GridColumn key={index} images={column} index={index} clock={clock} />
      ))}
    </div>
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
            {grid}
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
      <div className="sticky top-0 h-svh overflow-hidden">{grid}</div>
    </section>
  )
}
