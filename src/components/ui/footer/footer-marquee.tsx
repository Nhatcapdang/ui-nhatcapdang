"use client"

/**
 * FooterMarquee
 *
 * A marketing footer. The looping wordmark is the Marquee primitive.
 * Scroll velocity runs through a spring, then speeds the loop and leans
 * it. A horizontal drag scrubs the loop and throws it on release.
 * Hovering slows it to a crawl. Reduced motion shows the word once.
 *
 * Engine: motion/react useScroll, useVelocity, useSpring, useTransform.
 */

import { Button } from "@/components/ui/button"
import {
  Marquee,
  MarqueeContent,
  MarqueeDrag,
  MarqueeItem,
} from "@/components/ui/marquee"
import { cn } from "@/lib/utils"
import { ArrowUpIcon, ArrowUpRightIcon, StarIcon } from "lucide-react"
import {
  motion,
  useAnimationFrame,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react"

export interface FooterMarqueeLink {
  label: string
  href?: string
  external?: boolean
}

export interface FooterMarqueeColumn {
  title: string
  links: FooterMarqueeLink[]
}

export interface FooterMarqueeProps {
  /** Word in the marquee and beside the brand mark. */
  wordmark?: string
  /** One short line under the brand. */
  tagline?: string
  /** Link columns. */
  columns?: FooterMarqueeColumn[]
  /** Small links beside the copyright. */
  legal?: FooterMarqueeLink[]
  /** Company name in the copyright line. */
  company?: string
  /** Headquarters and a live local time. `null` hides it. */
  location?: { city: string; timeZone: string } | null
  /** Resting speed in pixels per second. Scroll and drag add to it. */
  speed?: number
  /** Element whose scroll drives the marquee. Defaults to the window. */
  scrollContainer?: RefObject<HTMLElement | null>
  /** Called for every link. Links without `href` render as buttons. */
  onNavigate?: (link: FooterMarqueeLink) => void
  /** Replaces the default smooth scroll to the top. */
  onBackToTop?: () => void
  /** Year in the copyright line. */
  year?: number
  className?: string
}

const DEFAULT_COLUMNS: FooterMarqueeColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "Buttons", href: "/docs/buttons" },
      { label: "Texts", href: "/docs/texts" },
      { label: "Scroll", href: "/docs/scroll" },
    ],
  },
  {
    title: "Support",
    links: [
      {
        label: "Ko-fi",
        href: "https://ko-fi.com/nhatcapdang",
        external: true,
      },
      {
        label: "GitHub",
        href: "https://github.com/nhatcapdang",
        external: true,
      },
    ],
  },
]

const DEFAULT_LEGAL: FooterMarqueeLink[] = [
  { label: "Privacy", href: "/docs" },
  { label: "Terms", href: "/docs" },
]

function formatTime(timeZone: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: "numeric",
      minute: "2-digit",
      timeZone,
    }).format(new Date())
  } catch {
    return null
  }
}

function readTime(value: CSSNumberish | null) {
  if (typeof value === "number") return value
  return null
}

function subscribeToClock(onStoreChange: () => void) {
  const id = window.setInterval(onStoreChange, 30_000)
  return () => window.clearInterval(id)
}

function LocalTime({ city, timeZone }: { city: string; timeZone: string }) {
  const time = useSyncExternalStore(
    subscribeToClock,
    () => formatTime(timeZone),
    () => null
  )

  return (
    <p className="text-sm text-muted-foreground">
      {city}
      {time ? <span className="tabular-nums"> · {time}</span> : null}
    </p>
  )
}

function FooterLink({
  link,
  onNavigate,
}: {
  link: FooterMarqueeLink
  onNavigate?: (link: FooterMarqueeLink) => void
}) {
  const handleClick = useCallback(() => {
    onNavigate?.(link)
  }, [link, onNavigate])

  if (!link.href) {
    return (
      <button
        type="button"
        className="text-start text-sm text-muted-foreground transition-colors hover:text-foreground"
        onClick={handleClick}
      >
        {link.label}
      </button>
    )
  }

  return (
    <a
      href={link.href}
      className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      onClick={handleClick}
      {...(link.external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
    >
      {link.label}
      {link.external ? (
        <>
          <ArrowUpRightIcon aria-hidden="true" className="size-3" />
          <span className="sr-only"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  )
}

interface PointerSample {
  x: number
  y: number
  t: number
  active: boolean
  locked: boolean
}

function WordmarkBand2({
  wordmark,
  speed,
  reduced,
  velocity,
  skew,
}: {
  wordmark: string
  speed: number
  reduced: boolean
  velocity: MotionValue<number>
  skew: MotionValue<number>
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const animationsRef = useRef<Animation[]>([])
  const durationRef = useRef(0)
  const widthRef = useRef(1)
  const flingRef = useRef(0)
  const draggingRef = useRef(false)
  const hoveringRef = useRef(false)
  const pointerRef = useRef<PointerSample>({
    x: 0,
    y: 0,
    t: 0,
    active: false,
    locked: false,
  })
  const inView = useInView(trackRef, { margin: "200px" })
  const [isDragging, setIsDragging] = useState(false)

  const collect = useCallback(() => {
    const root = trackRef.current
    if (!root) return
    const animations = root.getAnimations({ subtree: true })
    animationsRef.current = animations
    const first = animations[0]
    const effect = first?.effect
    if (!effect || !("target" in effect)) return
    const target = effect.target
    if (target instanceof HTMLElement && target.offsetWidth > 0) {
      widthRef.current = target.offsetWidth
    }
    const duration = effect.getComputedTiming().duration
    if (typeof duration === "number" && duration > 0) {
      durationRef.current = duration
    }
  }, [])

  useEffect(() => {
    collect()
    const frame = requestAnimationFrame(collect)
    const root = trackRef.current
    if (!root || typeof ResizeObserver === "undefined") {
      return () => cancelAnimationFrame(frame)
    }
    const observer = new ResizeObserver(collect)
    observer.observe(root)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [collect, reduced, speed, wordmark])

  useAnimationFrame((_, delta) => {
    if (reduced || !inView) return
    const list = animationsRef.current
    const count = list.length
    if (count === 0) return

    let rate = 0
    if (!draggingRef.current) {
      const boost = velocity.get() / 700
      rate = 1 + boost
      if (rate > 3.5) rate = 3.5
      if (rate < -3.5) rate = -3.5
      if (hoveringRef.current) {
        rate = (rate < 0 ? -1 : 1) * 0.18
      }
      let fling = flingRef.current * Math.exp(-delta / 280)
      if (fling < 0.02 && fling > -0.02) fling = 0
      flingRef.current = fling
      rate += fling
    }

    for (let i = 0; i < count; i++) {
      const animation = list[i]
      if (animation.playbackRate !== rate) animation.playbackRate = rate
    }

    const current = readTime(list[0].currentTime)
    const duration = durationRef.current
    if (current === null || duration <= 0) return
  })

  const scrub = useCallback((dx: number) => {
    const duration = durationRef.current
    const width = widthRef.current
    if (duration <= 0 || width <= 0) return
    const shift = (-dx * duration) / width
    const list = animationsRef.current
    for (let i = 0; i < list.length; i++) {
      const current = readTime(list[i].currentTime)
      if (current === null) continue
      list[i].currentTime = current + shift
    }
  }, [])

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (reduced || event.button !== 0) return
      const sample = pointerRef.current
      sample.x = event.clientX
      sample.y = event.clientY
      sample.t = event.timeStamp
      sample.active = true
      sample.locked = false
    },
    [reduced]
  )

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const sample = pointerRef.current
      if (!sample.active) return
      const dx = event.clientX - sample.x
      const dy = event.clientY - sample.y
      if (!sample.locked) {
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return
        if (Math.abs(dy) > Math.abs(dx)) {
          sample.active = false
          return
        }
        sample.locked = true
        draggingRef.current = true
        setIsDragging(true)
        const list = animationsRef.current
        for (let i = 0; i < list.length; i++) list[i].playbackRate = 0
        event.currentTarget.setPointerCapture(event.pointerId)
      }
      scrub(dx)
      const dt = event.timeStamp - sample.t
      const duration = durationRef.current
      const width = widthRef.current
      if (dt > 0 && duration > 0 && width > 0) {
        let fling = (-dx / dt) * (duration / width)
        if (fling > 6) fling = 6
        if (fling < -6) fling = -6
        flingRef.current = fling
      }
      sample.x = event.clientX
      sample.y = event.clientY
      sample.t = event.timeStamp
    },
    [scrub]
  )

  const endDrag = useCallback(() => {
    const sample = pointerRef.current
    sample.active = false
    sample.locked = false
    draggingRef.current = false
    setIsDragging(false)
  }, [])

  const handleHoverStart = useCallback(() => {
    hoveringRef.current = true
  }, [])

  const handleHoverEnd = useCallback(() => {
    hoveringRef.current = false
  }, [])

  if (reduced) {
    return (
      <p className="truncate text-center text-[clamp(3rem,16cqw,8rem)] leading-none font-medium tracking-tight">
        {wordmark}
      </p>
    )
  }

  return (
    <motion.div
      ref={trackRef}
      aria-hidden="true"
      className={cn(
        "cursor-grab touch-pan-y will-change-transform select-none",
        isDragging && "cursor-grabbing"
      )}
      style={{ skewX: skew }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
    >
      <Marquee speed={speed} autoFill gap="0.35em" tabIndex={-1} reverse>
        <MarqueeContent>
          <MarqueeItem className="flex items-center gap-[0.22em] text-[clamp(3rem,16cqw,8rem)] leading-none font-medium tracking-tight text-[color-mix(in_oklab,var(--foreground)_60%,var(--primary))]">
            <span>{wordmark}</span>
          </MarqueeItem>
          <MarqueeItem className="flex items-center gap-[0.22em] text-[clamp(3rem,16cqw,8rem)] leading-none font-medium tracking-tight">
            <span className="inline-flex animate-[spin_5s_linear_infinite]">
              <StarIcon className="size-[0.28em]" />
            </span>
          </MarqueeItem>
        </MarqueeContent>
      </Marquee>
    </motion.div>
  )
}

export function FooterMarquee({
  wordmark = "Nhat Cap Dang",
  tagline = "Scroll the page, drag the word, or hover to slow it.",
  columns = DEFAULT_COLUMNS,
  legal = DEFAULT_LEGAL,
  company = "Nhat Cap Dang",
  location = null,
  speed = 56,
  scrollContainer,
  onNavigate,
  onBackToTop,
  year = new Date().getFullYear(),
  className,
}: FooterMarqueeProps) {
  const reduced = useReducedMotion() === true
  const reducedRef = useRef(reduced)
  const { scrollY } = useScroll({ container: scrollContainer })
  const velocity = useVelocity(scrollY)
  const smooth = useSpring(velocity, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  })
  const skew = useTransform(() => {
    if (reducedRef.current) return 0
    const value = smooth.get() / (1000 / 7)
    if (value > 7) return 7
    if (value < -7) return -7
    return value
  })

  function handleBackToTop() {
    if (onBackToTop) {
      onBackToTop()
      return
    }
    const behavior = reduced ? "auto" : "smooth"
    const node = scrollContainer?.current
    if (node) {
      node.scrollTo({ top: 0, behavior })
      return
    }
    window.scrollTo({ top: 0, behavior })
  }

  return (
    <footer
      className={cn(
        "@container flex flex-col gap-6 border-t px-4 py-6 text-foreground sm:px-6",
        className
      )}
    >
      <div className="grid gap-8 @xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1.6fr)] @xl:items-start">
        <div className="flex max-w-sm flex-col gap-3">
          <h2 className="inline-flex items-center gap-2 text-sm font-medium">
            <StarIcon aria-hidden="true" className="size-4" />
            {wordmark}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {tagline}
          </p>
          {location ? (
            <LocalTime city={location.city} timeZone={location.timeZone} />
          ) : null}
        </div>
        {columns.length > 0 ? (
          <div
            className="grid grid-cols-2 gap-x-6 gap-y-8 @xl:grid-cols-[repeat(var(--footer-cols),minmax(0,1fr))]"
            style={
              {
                "--footer-cols": Math.min(Math.max(columns.length, 1), 4),
              } as CSSProperties
            }
          >
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="text-sm font-medium">{column.title}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <FooterLink link={link} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        ) : null}
      </div>
      <MarqueeDrag
        wordmark={wordmark}
        speed={speed}
        reduced={reduced}
        velocity={smooth}
        skew={skew}
      >
        <Marquee speed={speed} autoFill gap="0.35em" tabIndex={-1} reverse>
          <MarqueeContent>
            <MarqueeItem className="flex items-center gap-[0.22em] text-[clamp(3rem,16cqw,8rem)] leading-none font-medium tracking-tight text-[color-mix(in_oklab,var(--foreground)_60%,var(--primary))]">
              <span>{wordmark}</span>
            </MarqueeItem>
            <MarqueeItem className="flex items-center gap-[0.22em] text-[clamp(3rem,16cqw,8rem)] leading-none font-medium tracking-tight">
              <span className="inline-flex animate-[spin_5s_linear_infinite]">
                <StarIcon className="size-[0.28em]" />
              </span>
            </MarqueeItem>
          </MarqueeContent>
        </Marquee>
      </MarqueeDrag>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted-foreground">
        <p>
          © {year} {company}
        </p>
        {legal.map((link) => (
          <FooterLink key={link.label} link={link} onNavigate={onNavigate} />
        ))}
        <div className="flex basis-full gap-2 @min-[35rem]:ms-auto @min-[35rem]:basis-auto">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleBackToTop}
          >
            Back to top
            <ArrowUpIcon aria-hidden="true" data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </footer>
  )
}
