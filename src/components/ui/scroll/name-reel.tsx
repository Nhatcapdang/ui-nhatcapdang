"use client"

/**
 * NameReel from https://ui.nhatcapdang.com/docs/galleries/name-reel
 *
 * Prints travel down a diagonal while a line of names scrolls across the
 * middle. The name whose print crosses the center turns accent color. One
 * clock drives both so they stay locked. Reduced motion holds a still frame.
 *
 * Engine: motion/react. useAnimationFrame advances progress; useTransform
 * maps it to transform and opacity.
 */

import { cn } from "@/lib/utils"
import { useElementSize, useResizeObserver } from "@mantine/hooks"
import {
  motion,
  motionValue,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react"
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
} from "react"

const INK = "#e10600"
const ACCENT = "#2ec4b6"
const FACE = 'Impact, "Arial Narrow", Haettenschweiler, sans-serif'

const PRINTS = [
  "https://cdn2.tuoitre.vn/phunuonline/image/fckeditor/upload/2024/20241207/images/karina-aespa-giu-dang-thon-gon-_751733540819.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1OVXwEb62HfJ_dLoMSGVRS-tRBhHHuRwsaMS-MHYO1C2plO14JmkcHQ30&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJmSaw9mu9FKkWAJwMRva1bv1y9aXwASyu2OXGvhO0Mk6QFZIezCLnbhY&s=10",
  "https://kenh14cdn.com/203336854389633024/2026/11/30/1795974195381384791753877602126538479175387760212652b80cc5862d36458e90c73356428fb39-085950-1796005856372-17960058571601977695198.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo_q3cKhEiVrODfx8cED3BmFJWoDcsiyKYTp1641BmAX2rKYqVtwkCWTHJ&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwXS96ZTXmPX2bcv6Vsmg_Ugp_yVitlwooSDPqnFxF41yxkerOojMGxCS5&s=10",
]

export interface NameReelItem {
  name: string
  src: string
  /** Degrees. Each print keeps its own tilt. */
  tilt?: number
}

const DEFAULT_ITEMS: NameReelItem[] = [
  { name: "Nhat Cap Dang", src: PRINTS[0], tilt: -7 },
  { name: "LEO MARU", src: PRINTS[1], tilt: 6 },
  { name: "SORA QUINN", src: PRINTS[2], tilt: -3 },
  { name: "NICO ATEL", src: PRINTS[3], tilt: 9 },
  { name: "MIRA SOL", src: PRINTS[4], tilt: -8 },
  { name: "JUN PARK", src: PRINTS[1], tilt: 4 },
  { name: "KARINA", src: PRINTS[5], tilt: -5 },
]

export interface NameReelProps {
  /** People on the reel. Each print is paired with one name. */
  items?: NameReelItem[]
  /** Seconds for every name to pass the center once. Default `14`. */
  duration?: number
  /** Print size as a fraction of the shorter side. Default `0.32`. */
  photo?: number
  /** Accessible name. Default a list of the names. */
  label?: string
  /** When set, scroll or another clock drives the reel instead of time. */
  progress?: MotionValue<number>
  /** Resting name color. */
  ink?: string
  /** Color of the name at the center. */
  accent?: string
  /** Draw the prints behind the names. Default `false`. */
  behind?: boolean
  /** Perspective depth in pixels. Default `800`. */
  perspective?: number
  /** Tilt toward or away from the viewer, in degrees. A motion value follows scroll. */
  rotateX?: number | MotionValue<number>
  /** Turn left or right, in degrees. A motion value follows scroll. */
  rotateY?: number | MotionValue<number>
  /** Extra spin added to each print's own tilt, in degrees. */
  rotateZ?: number
  className?: string
}

interface ReelClock {
  progress: MotionValue<number>
  width: MotionValue<number>
  height: MotionValue<number>
  photo: MotionValue<number>
  widths: MotionValue<number>[]
  count: MotionValue<number>
  ink: string
  accent: string
  behind: boolean
  rotateX: number | MotionValue<number>
  rotateY: number | MotionValue<number>
  rotateZ: number
}

function printSize(w: number, h: number, photo: number) {
  return Math.min(w, h) * photo
}

const place = {
  x: 0,
  y: 0,
  photo: 0,
  opacity: 1,
  closeness: 0,
}

function phase(progress: number, index: number, count: number) {
  const t = progress + index / count
  return t - Math.floor(t)
}

function wrap(offset: number, loop: number) {
  const half = loop / 2
  return ((((offset + half) % loop) + loop) % loop) - half
}

function readPlace(reel: ReelClock, index: number) {
  const w = reel.width.get()
  const h = reel.height.get()
  const count = reel.count.get()
  const photo = printSize(w, h, reel.photo.get())
  const t = phase(reel.progress.get(), index, count)
  const step = Math.max(photo * 1.22, h / 3.2, 1)
  const y = (t - 0.5) * count * step
  const dist = Math.abs(y)
  const limit = h / 2 + photo * 0.2
  const edge = Math.max(photo * 0.45, 1)
  let opacity = 1
  if (dist >= limit) opacity = 0
  else if (dist > limit - edge) opacity = (limit - dist) / edge
  place.x = y * 0.62
  place.y = y
  place.photo = photo
  place.opacity = opacity
  place.closeness = Math.max(0, 1 - dist / Math.max(h * 0.62, 1))
}

function CastPrint({
  item,
  index,
  reel,
}: {
  item: NameReelItem
  index: number
  reel: ReelClock
}) {
  const x = useTransform(() => {
    readPlace(reel, index)
    return place.x - place.photo / 2
  })
  const y = useTransform(() => {
    readPlace(reel, index)
    return place.y - place.photo / 2
  })
  const scale = useTransform(() => {
    readPlace(reel, index)
    return 0.88 + place.closeness * 0.16
  })
  const opacity = useTransform(() => {
    readPlace(reel, index)
    return place.opacity
  })
  const zIndex = useTransform(() => {
    readPlace(reel, index)
    const rank = Math.round(place.closeness * 20)
    return reel.behind ? rank : 20 + rank
  })

  return (
    <motion.figure
      className="absolute top-1/2 left-1/2 m-0 will-change-transform"
      style={{
        x,
        y,
        scale,
        opacity,
        zIndex,
        rotateX: reel.rotateX,
        rotateY: reel.rotateY,
        rotate: (item.tilt ?? 0) + reel.rotateZ,
        width: "var(--print)",
        transformStyle: "preserve-3d",
      }}
    >
      <div className="bg-white p-[5%] shadow-[0_16px_36px_rgba(0,0,0,0.5)]">
        <img
          src={item.src}
          alt=""
          draggable={false}
          className="aspect-square w-full bg-neutral-200 object-cover"
        />
      </div>
    </motion.figure>
  )
}

function CastName({
  item,
  index,
  reel,
}: {
  item: NameReelItem
  index: number
  reel: ReelClock
}) {
  const [setName, rect] = useResizeObserver<HTMLSpanElement>()
  const half = useMotionValue(0)

  useLayoutEffect(() => {
    half.set(rect.width / 2)
    reel.widths[index]?.set(rect.width)
  }, [half, index, rect.width, reel.widths])

  const x = useTransform(() => {
    const widths = reel.widths
    const count = reel.count.get()
    let slot = 1
    for (let i = 0; i < count; i++) {
      const next = widths[i]?.get() ?? 0
      if (next > slot) slot = next
    }
    const loop = count * slot
    const t = phase(reel.progress.get(), index, count)
    return -wrap((t - 0.5) * loop, loop) - half.get()
  })
  const color = useTransform(() => {
    const count = reel.count.get()
    const t = phase(reel.progress.get(), index, count)
    const dist = Math.abs(t - 0.5)
    return dist < 0.5 / count ? reel.accent : reel.ink
  })

  return (
    <motion.span
      ref={setName}
      className="absolute top-1/2 left-1/2 px-[0.4em] leading-none font-black tracking-[-0.04em] whitespace-nowrap uppercase will-change-transform"
      style={{
        x,
        y: "-50%",
        zIndex: 30,
        fontFamily: FACE,
        fontSize: "clamp(1.35rem, 7.2cqi, 4.25rem)",
      }}
    >
      <motion.span style={{ color }}>{item.name}</motion.span>
      <span style={{ color: reel.ink }}> / </span>
    </motion.span>
  )
}

export function NameReel({
  items = DEFAULT_ITEMS,
  duration = 14,
  photo = 0.32,
  label,
  progress: progressProp,
  ink = INK,
  accent = ACCENT,
  behind = false,
  perspective = 800,
  rotateX = 0,
  rotateY = 0,
  rotateZ = 0,
  className,
}: NameReelProps) {
  const cast = items.length > 0 ? items : DEFAULT_ITEMS
  const root = useRef<HTMLDivElement>(null)
  const {
    ref: sizeRef,
    width: boxW,
    height: boxH,
  } = useElementSize<HTMLDivElement>()
  const setRoot = useCallback(
    (node: HTMLDivElement | null) => {
      root.current = node
      sizeRef(node)
    },
    [sizeRef]
  )
  const inView = useInView(root, { amount: 0.15 })
  const reduced = useReducedMotion()
  const still = reduced === true
  const clock = useMotionValue(0)
  const width = useMotionValue(0)
  const height = useMotionValue(0)
  const photoMv = useMotionValue(photo)
  const count = useMotionValue(cast.length)
  const widths = useMemo(
    () => Array.from({ length: cast.length }, () => motionValue(0)),
    [cast.length]
  )
  const durationRef = useRef(duration)
  const playing = useRef(true)
  const driven = useRef(false)
  const elapsed = useRef(0)
  const last = useRef<number | null>(null)
  const reel: ReelClock = {
    progress: progressProp ?? clock,
    width,
    height,
    photo: photoMv,
    widths,
    count,
    ink,
    accent,
    behind,
    rotateX,
    rotateY,
    rotateZ,
  }

  if (width.get() !== boxW || height.get() !== boxH) {
    width.set(boxW)
    height.set(boxH)
  }
  if (photoMv.get() !== photo) photoMv.set(photo)
  if (count.get() !== cast.length) count.set(cast.length)

  useLayoutEffect(() => {
    durationRef.current = duration
    driven.current = progressProp != null
    playing.current = inView && !still && progressProp == null
    if (progressProp == null && still) clock.set(0.42)
  }, [clock, duration, inView, progressProp, still])

  useAnimationFrame((t) => {
    if (last.current === null) {
      last.current = t
      return
    }
    const delta = t - last.current
    last.current = t
    if (driven.current || !playing.current) return
    elapsed.current += Math.min(delta, 64)
    const cycle = Math.max(durationRef.current, 0.2) * 1000
    clock.set((elapsed.current % cycle) / cycle)
  })

  const names = cast.map((item) => item.name).join(", ")

  return (
    <div
      ref={setRoot}
      role="img"
      aria-label={label ?? names}
      className={cn(
        "@container relative h-full min-h-72 w-full overflow-hidden",
        className
      )}
      style={
        {
          "--print": `${printSize(boxW, boxH, photo)}px`,
        } as CSSProperties
      }
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: behind ? 0 : 2, isolation: "isolate" }}
      >
        <div
          className="absolute inset-0"
          style={{ perspective, transformStyle: "preserve-3d" }}
        >
          {cast.map((item, index) => (
            <CastPrint
              key={`${item.name}-${index}`}
              item={item}
              index={index}
              reel={reel}
            />
          ))}
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ zIndex: 1, isolation: "isolate" }}
      >
        {cast.map((item, index) => (
          <CastName
            key={`${item.name}-${index}`}
            item={item}
            index={index}
            reel={reel}
          />
        ))}
      </div>
    </div>
  )
}
