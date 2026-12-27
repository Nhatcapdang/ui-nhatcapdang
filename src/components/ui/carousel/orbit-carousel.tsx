"use client"

import { cn } from "@/lib/utils"
import React, {
  createElement,
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
  type SVGProps,
} from "react"

/**
 * A ring of photographs standing in a circle in 3D. Each step turns the ring
 * one card, so the next photograph swings round to the front while the rest
 * keep orbiting behind it. Click a card on the ring to bring it forward.
 */

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)"

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION).matches

const REVEAL_EASE = "cubic-bezier(0.215, 0.61, 0.355, 1)"

function useBlurReveal(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const root = ref.current
    if (
      !root ||
      !enabled ||
      prefersReducedMotion() ||
      typeof root.animate !== "function"
    )
      return

    const parts = [
      root,
      ...Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
        (node) => node.closest("[data-reveal-root]") === root
      ),
    ]
    const lead = root.parentElement
      ? Math.min(
          Array.prototype.indexOf.call(root.parentElement.children, root),
          5
        ) * 60
      : 0

    const animations = parts.map((node, i) => {
      const animation = node.animate(
        [
          { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        {
          duration: 450,
          delay: lead + (i === 0 ? 0 : 120 + Math.min(i, 10) * 55),
          easing: REVEAL_EASE,
          fill: "backwards",
        }
      )
      animation.pause()
      return animation
    })

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        animations.forEach((animation) => animation.play())
        observer.disconnect()
      },
      { threshold: 0.1 }
    )
    observer.observe(root)

    return () => {
      observer.disconnect()
      animations.forEach((animation) => animation.cancel())
    }
  }, [ref, enabled])
}

function blurIn(parts: HTMLElement[], stagger = 55, delay = 0, speed = 1) {
  if (prefersReducedMotion()) return
  parts.forEach((part, i) => {
    if (typeof part.animate !== "function") return
    part.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      {
        duration: 450 / speed,
        delay: (delay + i * stagger) / speed,
        easing: REVEAL_EASE,
        fill: "backwards",
      }
    )
  })
}

function useSwapBlur(
  ref: RefObject<HTMLElement | null>,
  key: unknown,
  delay = 0,
  speed = 1
) {
  const last = useRef(key)
  useEffect(() => {
    if (last.current === key) return
    last.current = key
    const root = ref.current
    if (root)
      blurIn(
        Array.from(root.querySelectorAll<HTMLElement>("[data-swap]")),
        55,
        delay,
        speed
      )
  }, [ref, key, delay, speed])
}

type IconProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
  size?: number | string
  strokeWidth?: number | string
  animated?: boolean
  animateOnMount?: boolean
}

type IconComponent = ComponentType<IconProps>
type IconNode = [tag: string, attrs: Record<string, string>][]

const SOFT_ICON = "cubic-bezier(0.22, 1, 0.36, 1)"
const move = (x: string, y = "0") => `translate(${x}, ${y})`

type Preset = {
  frames: Keyframe[]
  duration: number
}

const PRESETS = {
  nudgeRight: {
    duration: 650,
    frames: [
      { transform: move("0") },
      { transform: move("18%") },
      { transform: move("0") },
    ],
  },
  nudgeLeft: {
    duration: 650,
    frames: [
      { transform: move("0") },
      { transform: move("-18%") },
      { transform: move("0") },
    ],
  },
} satisfies Record<string, Preset>

type IconPreset = keyof typeof PRESETS

const HOST =
  'button, a, label, summary, [role="button"], [role="tab"], [role="menuitem"], [role="option"], [data-icon-host]'

const play = (svg: SVGSVGElement, preset: Preset) => {
  if (
    !preset.frames.length ||
    prefersReducedMotion() ||
    typeof svg.animate !== "function"
  )
    return
  if (
    svg.getAnimations({ subtree: true }).some((a) => a.playState === "running")
  )
    return
  svg.animate(preset.frames, { duration: preset.duration, easing: SOFT_ICON })
}

function defineIcon(
  name: string,
  presetName: IconPreset,
  nodes: IconNode
): IconComponent {
  const preset: Preset = PRESETS[presetName]

  const Icon = forwardRef<SVGSVGElement, IconProps>(function AnimatedIcon(
    {
      size = 24,
      strokeWidth = 2,
      color = "currentColor",
      className,
      animated = true,
      animateOnMount = false,
      style,
      children,
      ...rest
    },
    forwardedRef
  ) {
    const svgRef = useRef<SVGSVGElement | null>(null)
    const setRef = useCallback(
      (node: SVGSVGElement | null) => {
        svgRef.current = node
        if (typeof forwardedRef === "function") forwardedRef(node)
        else if (forwardedRef) forwardedRef.current = node
      },
      [forwardedRef]
    )

    useEffect(() => {
      const svg = svgRef.current
      if (!svg || !animated || !preset.frames.length) return
      const host = svg.closest<HTMLElement>(HOST) ?? svg
      const run = () => play(svg, preset)
      const onFocus = () => {
        if (host.matches(":focus-visible")) run()
      }
      host.addEventListener("pointerenter", run)
      host.addEventListener("focusin", onFocus)
      const frame = animateOnMount ? requestAnimationFrame(run) : 0
      return () => {
        host.removeEventListener("pointerenter", run)
        host.removeEventListener("focusin", onFocus)
        if (frame) cancelAnimationFrame(frame)
      }
    }, [animated, animateOnMount])

    const labelled =
      rest["aria-label"] !== undefined || rest["aria-labelledby"] !== undefined

    return (
      <svg
        ref={setRef}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden={labelled ? undefined : true}
        data-icon={name}
        className={cn("lucide", className)}
        style={{ transformOrigin: "50% 50%", ...style }}
        {...rest}
      >
        {nodes.map(([tag, attrs], i) =>
          createElement(tag, { key: i, ...attrs })
        )}
        {children}
      </svg>
    )
  })
  Icon.displayName = `${name}Icon`
  return Icon
}

const ArrowLeftIcon = defineIcon("ArrowLeft", "nudgeLeft", [
  ["path", { d: "m12 19-7-7 7-7" }],
  ["path", { d: "M19 12H5" }],
])

const ArrowRightIcon = defineIcon("ArrowRight", "nudgeRight", [
  ["path", { d: "M5 12h14" }],
  ["path", { d: "m12 5 7 7-7 7" }],
])

export interface OrbitCarouselItem {
  image: string
  /** Names the photograph for screen readers. Falls back to `title`. */
  alt?: string
  title: string
  subtitle?: string
}

export interface OrbitCarouselProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "onChange"
> {
  /** Fewer than eight are repeated around the ring so it always closes. */
  items?: OrbitCarouselItem[]
  /** Milliseconds between steps. `0` turns autoplay off. */
  interval?: number
  onChange?: (index: number) => void
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]"
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]"
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
const ROUND_BUTTON = `grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-card text-foreground ${SURFACE_SHADOW} transition-[background-color,scale] duration-500 ${SOFT} hover:bg-[#F7F7F6] dark:hover:bg-background/70 active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`

const DEFAULT_ITEMS: OrbitCarouselItem[] = [
  {
    image:
      "https://cdn.21st.dev/assets/mirror/41/41c48524e70e344c0949394738737cf249cdb8c586d6f79423a045264644b32a.webp",
    title: "Misty pine forest",
    subtitle: "Fog through the evergreens",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/67/6772db742fe282572f694baf04dad31d3eddbd563d28c569b10d91d7502325b3.webp",
    title: "Lush river valley",
    subtitle: "Sunbeams over still water",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/23/23dcfcc7ea93b28b30b12ee9093a2a7490ad6e4bc18855cb956982f4517477c8.webp",
    title: "Autumn woodland path",
    subtitle: "Golden trails in October",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/be/beb839296011d3edce1d587146d244f944c6a7905a7caae3ba79ecc1a79344a9.webp",
    title: "Mountain falls",
    subtitle: "Spring water, no crowds",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/c4/c40202f86cb88fffbda0abf81ea70d3e5a20d9d9d52b5cea6eb06175161dfbe6.webp",
    title: "Emerald peak",
    subtitle: "Ridges into the morning sky",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/eb/eb5e0eada669a6339660ffdecd9ad905e4890d0d9dea9772f1c146c68ad54cc6.jpg",
    title: "Alpine lake",
    subtitle: "Glass-calm at dawn",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/dc/dc6674934e478683cbc81240ba0cb46802228013a29d0b1a00717c21e2b093cc.webp",
    title: "Coastal shore",
    subtitle: "Sunset on warm sand",
  },
  {
    image:
      "https://cdn.21st.dev/assets/mirror/cc/cca596bafc2571c20e06d4c7fdee4b48683fb388c661e8813f2f8fad7aebf84f.webp",
    title: "Desert dunes",
    subtitle: "Quiet, gold and wide",
  },
]

const CARD_W = 150
const CARD_H = 210
const MIN_CARDS = 8

export const OrbitCarousel = React.forwardRef<HTMLElement, OrbitCarouselProps>(
  function OrbitCarousel(
    { items = DEFAULT_ITEMS, interval = 4000, onChange, className, ...props },
    forwardedRef
  ) {
    const base = items.length
    const cards = useMemo(
      () =>
        base === 0
          ? []
          : Array.from(
              { length: Math.max(1, Math.ceil(MIN_CARDS / base)) },
              () => items
            ).flat(),
      [items, base]
    )
    const n = cards.length
    const step = n > 0 ? 360 / n : 0
    const radius =
      n > 2 ? Math.round((CARD_W + 28) / 2 / Math.tan(Math.PI / n)) : 0

    const rootRef = useRef<HTMLElement | null>(null)
    const captionRef = useRef<HTMLDivElement>(null)
    const [turn, setTurn] = useState(0)
    const [paused, setPaused] = useState(false)
    useBlurReveal(rootRef)

    const active = n > 0 ? ((turn % n) + n) % n : 0
    useSwapBlur(captionRef, active)

    useEffect(() => {
      if (n > 0) onChange?.(active % base)
    }, [active, base, n, onChange])

    const go = useCallback((delta: number) => setTurn((t) => t + delta), [])

    const bring = (index: number) => {
      let diff = index - active
      if (diff > n / 2) diff -= n
      if (diff < -n / 2) diff += n
      go(diff)
    }

    useEffect(() => {
      if (interval <= 0 || n < 2 || paused || prefersReducedMotion()) return
      const id = setInterval(() => go(1), interval)
      return () => clearInterval(id)
    }, [interval, n, paused, go, turn])

    if (n === 0) return null
    const current = cards[active]

    return (
      <section
        ref={(node) => {
          rootRef.current = node
          if (typeof forwardedRef === "function") forwardedRef(node)
          else if (forwardedRef) forwardedRef.current = node
        }}
        data-reveal-root=""
        aria-roledescription="carousel"
        aria-label="Photograph ring"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className={cn(
          "relative flex flex-col items-center overflow-hidden rounded-[1.75rem] px-4 pt-4 pb-6",
          className
        )}
        {...props}
      >
        <div
          className="relative h-[19rem] w-full sm:h-[23rem]"
          style={{ perspective: "1500px" }}
        >
          <div
            className={`absolute top-1/2 left-1/2 transition-transform duration-[900ms] motion-reduce:transition-none ${SOFT}`}
            style={{
              width: CARD_W,
              height: CARD_H,
              marginLeft: -CARD_W / 2,
              marginTop: -CARD_H / 2,
              transformStyle: "preserve-3d",
              transform: `translateZ(${-radius}px) rotateX(-7deg) rotateY(${-turn * step}deg)`,
            }}
          >
            {cards.map((card, i) => {
              const rel = (i - active + n) % n
              const d = Math.min(rel, n - rel)
              const front = d === 0
              return (
                <button
                  type="button"
                  key={`${card.image}_${i}`}
                  onClick={() => bring(i)}
                  aria-label={card.alt ?? card.title}
                  aria-current={front}
                  tabIndex={d <= 1 ? 0 : -1}
                  className={cn(
                    `absolute inset-0 cursor-pointer overflow-hidden rounded-[1.25rem] transition-[opacity,box-shadow] duration-700 motion-reduce:transition-none ${SOFT} ${FOCUS}`,
                    front ? RAISED_SHADOW : SURFACE_SHADOW
                  )}
                  style={{
                    transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
                    opacity: front ? 1 : d === 1 ? 0.85 : d === 2 ? 0.6 : 0.35,
                  }}
                >
                  <img
                    src={card.image}
                    alt=""
                    draggable={false}
                    className="size-full object-cover"
                  />
                </button>
              )
            })}
          </div>
        </div>

        <div ref={captionRef} aria-live="polite" className="mt-2 text-center">
          <h3
            data-swap=""
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {current.title}
          </h3>
          {current.subtitle && (
            <p data-swap="" className="mt-0.5 text-sm text-muted-foreground">
              {current.subtitle}
            </p>
          )}
        </div>

        <div data-reveal="" className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous photograph"
            className={ROUND_BUTTON}
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next photograph"
            className={ROUND_BUTTON}
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </section>
    )
  }
)

export default OrbitCarousel
