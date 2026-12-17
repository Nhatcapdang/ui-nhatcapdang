"use client"

import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { useMergedRefs } from "@base-ui/utils/useMergedRefs"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import * as React from "react"

import { useDirection } from "@/components/ui/direction"
import {
  motion,
  useAnimationFrame,
  useInView,
  type MotionValue,
} from "motion/react"
const ROOT_NAME = "Marquee"
const CONTENT_NAME = "MarqueeContent"

type Side = "top" | "right" | "bottom" | "left"
type Orientation = "horizontal" | "vertical"
type Direction = "ltr" | "rtl"

type RootElement = HTMLDivElement
type ContentElement = HTMLDivElement

interface Dimensions {
  width: number
  height: number
}

interface ElementDimensions {
  rootSize: number
  contentSize: number
}

interface MarqueeSizes {
  root: Dimensions
  content: Dimensions
}

function getIsSameDimensions(a: Dimensions, b: Dimensions) {
  return a.width === b.width && a.height === b.height
}

function getRectDimensions(element: Element): Dimensions {
  const rect = element.getBoundingClientRect()
  return { width: rect.width, height: rect.height }
}

function getElementDimensions(
  sizes: MarqueeSizes | null,
  orientation: Orientation
): ElementDimensions | null {
  if (!sizes) return null
  const key = orientation === "vertical" ? "height" : "width"
  return { rootSize: sizes.root[key], contentSize: sizes.content[key] }
}

interface MarqueeContextValue {
  side: Side
  orientation: Orientation
  dir: Direction
  speed: number
  loopCount: number
  contentRef: React.RefObject<ContentElement | null>
  rootRef: React.RefObject<RootElement | null>
  dimensions: ElementDimensions | null
  onSizesChange: (sizes: MarqueeSizes) => void
  autoFill: boolean
  pauseOnHover: boolean
  pauseOnKeyboard: boolean
  reverse: boolean
  paused: boolean
}

const MarqueeContext = React.createContext<MarqueeContextValue | null>(null)

function useMarqueeContext(consumerName: string) {
  const context = React.useContext(MarqueeContext)
  if (!context) {
    throw new Error(`\`${consumerName}\` must be used within \`${ROOT_NAME}\``)
  }
  return context
}

interface MarqueeProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {
  side?: Side
  dir?: Direction
  speed?: number
  delay?: number
  loopCount?: number
  gap?: string | number
  autoFill?: boolean
  pauseOnHover?: boolean
  pauseOnKeyboard?: boolean
  reverse?: boolean
}

function Marquee({
  side = "left",
  dir: dirProp,
  speed = 50,
  delay = 0,
  loopCount = 0,
  gap = "1rem",
  render,
  autoFill = false,
  pauseOnHover = false,
  pauseOnKeyboard = false,
  reverse = false,
  className,
  style: styleProp,
  ref,
  ...props
}: MarqueeProps) {
  const orientation: Orientation =
    side === "top" || side === "bottom" ? "vertical" : "horizontal"

  const contextDir = useDirection()
  const dir = dirProp ?? contextDir

  const rootRef = React.useRef<RootElement>(null)
  const contentRef = React.useRef<ContentElement>(null)
  const composedRef = useMergedRefs(ref, rootRef)

  const [paused, setPaused] = React.useState(false)

  const onKeyDown = React.useCallback(
    (event: React.KeyboardEvent) => {
      if (pauseOnKeyboard && event.key === " ") {
        event.preventDefault()
        setPaused((prev) => !prev)
      }
    },
    [pauseOnKeyboard]
  )

  const [sizes, setSizes] = React.useState<MarqueeSizes | null>(null)
  const dimensions = getElementDimensions(sizes, orientation)
  const rootSize = dimensions?.rootSize
  const contentSize = dimensions?.contentSize

  const duration = React.useMemo(() => {
    const safeSpeed = Math.max(0.001, speed)

    if (rootSize === undefined || contentSize === undefined) {
      const defaultDistance = autoFill ? 1000 : 2000
      return defaultDistance / safeSpeed
    }

    if (autoFill) {
      const multiplier =
        contentSize < rootSize ? Math.ceil(rootSize / contentSize) : 1
      return (contentSize * multiplier) / safeSpeed
    } else {
      return contentSize < rootSize
        ? rootSize / safeSpeed
        : contentSize / safeSpeed
    }
  }, [rootSize, contentSize, speed, autoFill])

  const style = React.useMemo<React.CSSProperties>(
    () => ({
      "--marquee-duration": `${duration}s`,
      "--marquee-gap": gap,
      "--marquee-delay": `${delay}s`,
      "--marquee-loop-count":
        loopCount === 0 || loopCount === Infinity
          ? "infinite"
          : loopCount.toString(),
      ...styleProp,
    }),
    [duration, gap, delay, loopCount, styleProp]
  )

  const contextValue = React.useMemo<MarqueeContextValue>(
    () => ({
      side,
      orientation,
      dir,
      speed,
      loopCount,
      contentRef,
      rootRef,
      dimensions:
        rootSize === undefined || contentSize === undefined
          ? null
          : { rootSize, contentSize },
      onSizesChange: setSizes,
      autoFill,
      paused,
      pauseOnHover,
      pauseOnKeyboard,
      reverse,
    }),
    [
      side,
      orientation,
      dir,
      speed,
      loopCount,
      rootSize,
      contentSize,
      autoFill,
      paused,
      pauseOnHover,
      pauseOnKeyboard,
      reverse,
    ]
  )

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        role: "marquee" as React.AriaRole,
        "aria-live": "off",
        dir,
        tabIndex: pauseOnKeyboard ? 0 : undefined,
        ref: composedRef,
        className: cn(
          "relative flex overflow-hidden motion-reduce:animate-none",
          orientation === "vertical" && "h-full flex-col",
          orientation === "horizontal" && "w-full",
          paused && "**:paused",
          pauseOnHover && "group",
          pauseOnKeyboard &&
            "rounded-md focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
          className
        ),
        style,
        onKeyDown: pauseOnKeyboard ? onKeyDown : undefined,
      },
      props
    ),
    render,
    state: {
      slot: "marquee",
      orientation,
    },
  })

  return (
    <MarqueeContext.Provider value={contextValue}>
      <div data-slot="marquee-wrapper" className="grid">
        {element}
      </div>
    </MarqueeContext.Provider>
  )
}

const marqueeContentVariants = cva(
  "flex min-w-full shrink-0 gap-(--marquee-gap)",
  {
    variants: {
      side: {
        left: "animate-marquee-left",
        right: "animate-marquee-right",
        top: "min-h-full min-w-auto animate-marquee-up flex-col",
        bottom: "min-h-full min-w-auto animate-marquee-down flex-col",
      },
      dir: {
        ltr: "",
        rtl: "",
      },
      pauseOnHover: {
        true: "group-hover:[animation-play-state:paused]",
        false: "",
      },
      reverse: {
        true: "[animation-direction:reverse]",
        false: "",
      },
    },
    compoundVariants: [
      {
        side: "left",
        dir: "rtl",
        className: "animate-marquee-left-rtl",
      },
      {
        side: "right",
        dir: "rtl",
        className: "animate-marquee-right-rtl",
      },
    ],
    defaultVariants: {
      side: "left",
      dir: "ltr",
      pauseOnHover: false,
      reverse: false,
    },
  }
)

interface MarqueeContentProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {}

function MarqueeContent({
  className,
  render,
  ref,
  children,
  style: styleProp,
  ...props
}: MarqueeContentProps) {
  const context = useMarqueeContext(CONTENT_NAME)
  const composedRef = useMergedRefs(ref, context.contentRef)

  const isVertical = context.orientation === "vertical"
  const isRtl = context.dir === "rtl"

  const { rootRef, contentRef, dimensions, onSizesChange } = context

  React.useEffect(() => {
    const rootElement = rootRef.current
    const contentElement = contentRef.current
    if (
      typeof ResizeObserver === "undefined" ||
      !rootElement ||
      !contentElement
    ) {
      return
    }

    let sizes: MarqueeSizes = {
      root: getRectDimensions(rootElement),
      content: getRectDimensions(contentElement),
    }
    if (
      sizes.root.width > 0 &&
      sizes.root.height > 0 &&
      sizes.content.width > 0 &&
      sizes.content.height > 0
    ) {
      onSizesChange(sizes)
    }

    const observer = new ResizeObserver((entries) => {
      let nextSizes = sizes
      for (const entry of entries) {
        const { width, height } = entry.contentRect
        const key = entry.target === rootElement ? "root" : "content"
        if (!getIsSameDimensions(nextSizes[key], { width, height })) {
          nextSizes = { ...nextSizes, [key]: { width, height } }
        }
      }
      if (nextSizes === sizes) return
      sizes = nextSizes
      onSizesChange(sizes)
    })

    observer.observe(rootElement)
    observer.observe(contentElement)
    return () => observer.disconnect()
  }, [rootRef, contentRef, onSizesChange])

  const multiplier = React.useMemo(() => {
    if (!context.autoFill || !dimensions) return 1

    const { rootSize, contentSize } = dimensions
    if (contentSize === 0) return 1

    return contentSize < rootSize ? Math.ceil(rootSize / contentSize) : 1
  }, [context.autoFill, dimensions])

  const onMultipliedChildrenRender = React.useCallback(
    (count: number) => {
      return Array.from({ length: Math.max(0, count) }).map((_, i) => (
        <React.Fragment key={i}>{children}</React.Fragment>
      ))
    },
    [children]
  )

  const style = React.useMemo(
    () => ({
      ...styleProp,
      animationDuration: "var(--marquee-duration)",
      animationDelay: "var(--marquee-delay)",
      animationIterationCount: "var(--marquee-loop-count)",
      animationDirection: context.reverse ? "reverse" : "normal",
    }),
    [styleProp, context.reverse]
  )

  const contentClassName = cn(
    marqueeContentVariants({
      side: context.side,
      dir: context.dir,
      pauseOnHover: context.pauseOnHover,
      reverse: context.reverse,
      className,
    }),
    isVertical && "flex-col",
    isVertical
      ? "mb-(--marquee-gap)"
      : isRtl
        ? "ml-(--marquee-gap)"
        : "mr-(--marquee-gap)"
  )

  const innerContent = (
    <>
      <div
        ref={composedRef}
        className={cn(
          "flex shrink-0 gap-(--marquee-gap)",
          isVertical && "flex-col"
        )}
      >
        {children}
      </div>
      {onMultipliedChildrenRender(multiplier - 1)}
    </>
  )

  const visibleElement = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: contentClassName,
        style,
        children: innerContent,
      },
      props
    ),
    render,
    state: {
      slot: "marquee-content",
      orientation: context.orientation,
    },
  })

  return (
    <>
      {visibleElement}
      <div
        role="presentation"
        aria-hidden="true"
        {...props}
        style={style}
        className={cn(
          marqueeContentVariants({
            side: context.side,
            dir: context.dir,
            pauseOnHover: context.pauseOnHover,
            reverse: context.reverse,
          }),
          isVertical && "flex-col"
        )}
      >
        {onMultipliedChildrenRender(multiplier)}
      </div>
    </>
  )
}

interface MarqueeItemProps
  extends React.ComponentProps<"div">, useRender.ComponentProps<"div"> {}

function MarqueeItem({ className, render, ...props }: MarqueeItemProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn("shrink-0", className) }, props),
    render,
    state: { slot: "marquee-item" },
  })
}

interface MarqueeEdgeProps
  extends
    VariantProps<typeof marqueeEdgeVariants>,
    React.ComponentProps<"div">,
    useRender.ComponentProps<"div"> {}

const marqueeEdgeVariants = cva("pointer-events-none absolute z-10", {
  variants: {
    side: {
      left: "top-0 [left:0] h-full bg-linear-to-r from-background to-transparent",
      right:
        "top-0 [right:0] h-full bg-linear-to-l from-background to-transparent",
      top: "start-0 top-0 w-full bg-linear-to-b from-background to-transparent",
      bottom:
        "start-0 bottom-0 w-full bg-linear-to-t from-background to-transparent",
    },
    size: {
      default: "",
      sm: "",
      lg: "",
    },
  },
  compoundVariants: [
    {
      side: ["left", "right"],
      size: "default",
      className: "w-1/4",
    },
    {
      side: ["left", "right"],
      size: "sm",
      className: "w-1/6",
    },
    {
      side: ["left", "right"],
      size: "lg",
      className: "w-1/3",
    },
    {
      side: ["top", "bottom"],
      size: "default",
      className: "h-1/4",
    },
    {
      side: ["top", "bottom"],
      size: "sm",
      className: "h-1/6",
    },
    {
      side: ["top", "bottom"],
      size: "lg",
      className: "h-1/3",
    },
  ],
  defaultVariants: {
    size: "default",
  },
})

function MarqueeEdge({
  side,
  size,
  className,
  render,
  ...props
}: MarqueeEdgeProps) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn(marqueeEdgeVariants({ side, size, className })) },
      props
    ),
    render,
    state: {
      slot: "marquee-edge",
      size: size ?? "default",
    },
  })
}
function readTime(value: CSSNumberish | null) {
  if (typeof value === "number") return value
  return null
}
function MarqueeDrag({
  wordmark,
  speed,
  reduced,
  velocity,
  skew,
  children,
}: {
  wordmark: string
  speed: number
  reduced: boolean
  velocity: MotionValue<number>
  skew: MotionValue<number>
  children: React.ReactNode
}) {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const animationsRef = React.useRef<Animation[]>([])
  const durationRef = React.useRef(0)
  const widthRef = React.useRef(1)
  const flingRef = React.useRef(0)
  const draggingRef = React.useRef(false)
  const hoveringRef = React.useRef(false)
  const pointerRef = React.useRef<{
    x: number
    y: number
    t: number
    active: boolean
    locked: boolean
  }>({
    x: 0,
    y: 0,
    t: 0,
    active: false,
    locked: false,
  })
  const inView = useInView(trackRef, { margin: "200px" })
  const [isDragging, setIsDragging] = React.useState(false)

  const collect = React.useCallback(() => {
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

  React.useEffect(() => {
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

  const scrub = React.useCallback((dx: number) => {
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

  const handlePointerDown = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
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

  const handlePointerMove = React.useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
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

  const endDrag = React.useCallback(() => {
    const sample = pointerRef.current
    sample.active = false
    sample.locked = false
    draggingRef.current = false
    setIsDragging(false)
  }, [])

  const handleHoverStart = React.useCallback(() => {
    hoveringRef.current = true
  }, [])

  const handleHoverEnd = React.useCallback(() => {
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
      {children}
    </motion.div>
  )
}

export {
  Marquee,
  MarqueeContent,
  MarqueeDrag,
  MarqueeEdge,
  MarqueeItem,
  type MarqueeProps,
}
