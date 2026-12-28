"use client"

/**
 * Works Wheel
 *
 * At rest the work sits in a ring around a title, each card tangent to the
 * circle. The first stretch of scroll blows the ring open into a vertical
 * drum: the card at the front lies flat, and the ones above and below rotate
 * away. Keep scrolling and the drum carries the next piece round to the
 * front. Reduced motion follows the scroll without easing.
 *
 * Engine: motion/react useScroll, useSpring, and useTransform.
 */

import { cn } from "@/lib/utils"
import { useElementSize } from "@mantine/hooks"
import { ArrowUpRightIcon } from "lucide-react"
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react"

export interface WorksWheelItem {
  /** Project name. Shown beside the front card and in the index. */
  title: string
  /** Cover art. Any src an img takes. */
  image: string
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string
}

export interface WorksWheelProps {
  /** Pieces on the wheel. */
  items?: WorksWheelItem[]
  /** Sits in the middle of the ring. Default `"Works '26"`. */
  label?: string
  /** Label on the card's hover affordance. Omit to drop it. Default `"View"`. */
  action?: string
  /** How many stage-heights one pass takes. Default is one screen plus one per item. */
  length?: number
  /** Scroll inside this element. Leave unset to follow the page. */
  contained?: boolean
  className?: string
}

const CARD_H = 0.38
const CARD_MAX_W = 0.34
const CARD_RATIO = 1.45
const STEP = 40
const DRUM = 2.22
const LENS = 2.7
const RING_R = 1.14
const BOW = 1.82
const TITLE = 0.124
const INDEX = 0.04
const CULL = 1.6

const WORKS: WorksWheelItem[] = [
  { title: "Nebula", image: "/images/karina-1.png" },
  { title: "Decay", image: "/images/karina-2.jpg" },
  { title: "Oceanic", image: "/images/karina-3.jpg" },
  { title: "Neon", image: "/images/karina-4.jpg" },
  { title: "Desert", image: "/images/karina-5.jpg" },
  { title: "Harbor", image: "/images/karina-6.jpg" },
]

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const rad = (deg: number) => (deg * Math.PI) / 180
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)))

function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  )
}

export function WorksWheel({
  items = WORKS,
  label = "Works '26",
  action = "View",
  length,
  contained = false,
  className,
}: WorksWheelProps) {
  const scroller = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const labelRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const { ref: sizeRef, width, height } = useElementSize<HTMLDivElement>()
  const reduced = useReducedMotion() === true
  const [active, setActive] = useState(0)
  const works = items.length > 0 ? items : WORKS
  const count = works.length
  const last = Math.max(count - 1, 0)
  const maxTurn = last + 1
  const screens = length ?? Math.max(3, count + 1)

  const setStage = useCallback(
    (node: HTMLDivElement | null) => {
      stageRef.current = node
      sizeRef(node)
    },
    [sizeRef]
  )

  const metrics = useMemo(() => {
    const cardW = Math.min(height * CARD_H * CARD_RATIO, width * CARD_MAX_W)
    const cardH = cardW / CARD_RATIO
    const drumR = cardH * DRUM
    const ringR = cardH * RING_R
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: cardH * TITLE,
      index: cardH * INDEX,
    }
  }, [count, height, width])

  const { scrollYProgress } = useScroll({
    container: contained ? scroller : undefined,
    target: track,
    offset: ["start start", "end end"],
  })
  const turnTarget = useTransform(scrollYProgress, [0, 1], [0, maxTurn])
  const smoothTurn = useSpring(turnTarget, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  })
  const turn = reduced ? turnTarget : smoothTurn
  const stage = { "--len": String(screens) } as CSSProperties

  const draw = useCallback(
    (value: number) => {
      if (!height) return
      const { ringR, ringScale, drumR, bow } = metrics
      const m = clamp(value, 0, 1)
      const pos = Math.max(0, value - 1)

      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos
        const drumDeg = d * STEP
        const card = cardRefs.current[i]
        if (card) {
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m
          )
          card.style.opacity = m > 0.5 && Math.abs(d) > CULL ? "0" : "1"
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2))
        }
        const face = card?.firstElementChild as HTMLElement | null
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m)
      if (titleRef.current) titleRef.current.style.opacity = String(m)
      const near = clamp(Math.round(pos), 0, last)
      setActive((prev) => (prev === near ? prev : near))
    },
    [count, height, last, metrics]
  )

  useMotionValueEvent(turn, "change", draw)
  useLayoutEffect(() => {
    draw(turn.get())
  }, [draw, turn])

  const scrollToTurn = useCallback(
    (next: number) => {
      const progress = maxTurn === 0 ? 0 : clamp(next, 0, maxTurn) / maxTurn
      if (contained && scroller.current) {
        const el = scroller.current
        el.scrollTo({
          top: progress * (el.scrollHeight - el.clientHeight),
        })
        return
      }
      const node = track.current
      if (!node) return
      const start = window.scrollY + node.getBoundingClientRect().top
      const distance = node.offsetHeight - window.innerHeight
      window.scrollTo({ top: start + progress * distance })
    },
    [contained, maxTurn]
  )

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowDown") scrollToTurn(Math.round(turn.get()) + 1)
    else if (event.key === "ArrowUp") scrollToTurn(Math.round(turn.get()) - 1)
    else if (event.key === "Home") scrollToTurn(0)
    else if (event.key === "End") scrollToTurn(maxTurn)
    else return
    event.preventDefault()
  }

  const wheel = (
    <div className="relative h-full w-full overflow-hidden select-none">
      <div
        ref={setStage}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={`works-wheel-${active}`}
        className="absolute inset-0 overflow-hidden outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground"
        style={{ perspective: `${metrics.depth}px` }}
        onKeyDown={handleKeyDown}
      >
        <div
          ref={wheelRef}
          className="absolute top-1/2 left-1/2 [transform-style:preserve-3d]"
        >
          {works.map((item, i) => {
            const shared = {
              id: `works-wheel-${i}`,
              role: "option" as const,
              "aria-selected": i === active,
              "data-slot": "works-card",
              ref: (node: HTMLElement | null) => {
                cardRefs.current[i] = node
              },
              className: "absolute [backface-visibility:hidden]",
              style: {
                width: metrics.cardW,
                height: metrics.cardH,
                marginLeft: -metrics.cardW / 2,
                marginTop: -metrics.cardH / 2,
              },
            }
            const face = (
              <span className="relative block size-full overflow-hidden rounded-lg bg-muted shadow-[0_18px_40px_-18px_var(--tw-shadow-color)] shadow-foreground/12">
                <img
                  src={item.image}
                  alt={item.title}
                  draggable={false}
                  className="size-full object-cover"
                />
                {action && item.href ? (
                  <span className="pointer-events-none absolute right-3 bottom-3 flex translate-y-1 items-center gap-1 rounded-full bg-sidebar/80 px-2.5 py-1 text-[0.7rem] text-foreground opacity-0 backdrop-blur-sm transition in-[[data-slot=works-card]:hover]:translate-y-0 in-[[data-slot=works-card]:hover]:opacity-100">
                    <ArrowUpRightIcon aria-hidden="true" className="size-2.5" />
                    {action}
                  </span>
                ) : null}
              </span>
            )

            if (item.href) {
              return (
                <a key={item.title} href={item.href} {...shared}>
                  {face}
                </a>
              )
            }

            return (
              <div key={item.title} {...shared}>
                {face}
              </div>
            )
          })}
        </div>
      </div>

      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-0 grid place-items-center tracking-tight"
        style={{ fontSize: metrics.title }}
      >
        {label}
      </div>
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[8%] -translate-y-1/2 tracking-tight opacity-0"
        style={{ fontSize: metrics.title }}
      >
        {works[active]?.title}
      </div>

      <ol
        className="absolute top-[7.5%] right-[2.5%] text-right leading-[1.75] text-muted-foreground"
        style={{ fontSize: metrics.index }}
      >
        {works.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              onClick={() => scrollToTurn(i + 1)}
              className={cn(
                "cursor-pointer transition-colors outline-none focus-visible:outline-1 focus-visible:outline-foreground",
                i === active && "font-medium text-foreground"
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )

  if (contained) {
    return (
      <div
        ref={scroller}
        className={cn(
          "relative h-full min-h-72 w-full overflow-x-hidden overflow-y-auto bg-sidebar text-foreground",
          className
        )}
      >
        <section
          ref={track}
          aria-label={label}
          className="relative"
          style={{ ...stage, height: `${screens * 100}%` }}
        >
          <div className="sticky top-0 h-[calc(100%/var(--len))] overflow-hidden">
            {wheel}
          </div>
        </section>
      </div>
    )
  }

  return (
    <section
      ref={track}
      aria-label={label}
      className={cn("relative w-full bg-sidebar text-foreground", className)}
      style={{ height: `${screens * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">{wheel}</div>
    </section>
  )
}

export default WorksWheel
