"use client"

/**
 * ImageTrailing, from https://ui.nhatcapdang.com/docs/cursors/image-trailing
 *
 * Moving the pointer drops a trail of images that glide toward the cursor and fade out.
 *
 * Engine: motion/react useEventListener. Pointer events trigger a frame.
 */
import { cn } from "@/lib/utils"
import {
  useEventListener,
  useReducedMotion,
  useWindowEvent,
} from "@mantine/hooks"
import {
  animate,
  motion,
  useMotionValue,
  type AnimationPlaybackControls,
} from "motion/react"
import {
  createRef,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  type ReactNode,
} from "react"

const LIFE = 1.2
const POOL = 36
const MAX_SPAWNS_PER_FRAME = 10
const PASSIVE_LISTENER: AddEventListenerOptions = { passive: true }

export type ImageTrailExit = "scale-fade" | "fade" | "shrink" | "ghost"

type ExitKeyframes = [number, number, number, number]

interface ExitMotion {
  scale: ExitKeyframes
  opacity: ExitKeyframes
}

const EXITS: Record<ImageTrailExit, ExitMotion> = {
  "scale-fade": {
    scale: [0.16, 1, 1, 0.14] as ExitKeyframes,
    opacity: [0.9, 1, 1, 0] as ExitKeyframes,
  },
  fade: {
    scale: [0.16, 1, 1, 1] as ExitKeyframes,
    opacity: [0.9, 1, 1, 0] as ExitKeyframes,
  },
  shrink: {
    scale: [0.16, 1, 1, 0] as ExitKeyframes,
    opacity: [1, 1, 1, 1] as ExitKeyframes,
  },
  ghost: {
    scale: [0.86, 1, 1, 1] as ExitKeyframes,
    opacity: [0.4, 0.78, 0.78, 0] as ExitKeyframes,
  },
}

const scaleTransition = {
  duration: LIFE,
  times: [0, 0.34, 0.5, 1],
  ease: ["circOut", "linear", "easeIn"] as ["circOut", "linear", "easeIn"],
}

const opacityTransition = {
  duration: LIFE,
  times: [0, 0.1, 0.62, 1],
  ease: ["easeOut", "linear", "easeIn"] as ["easeOut", "linear", "easeIn"],
}

const DEFAULT_IMAGES = [
  "https://kenh14cdn.com/203336854389633024/2026/12/2/photo2026-12-0210-14-52-17961813745132017917973-1796201129949-17962011306132085855616.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5JeUC1PT9IZrLNDM5HfaCK7jqRNtwoHMwh2oeGs9M_eSCpfgXu0OmyGEM&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9NXc331N1CpFWvTFAyI_G8NrLKmYgOFrMKM8gH8379VbMcpS7nBOS2CU&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0228owSqDK-qlQm0ibjsIcnYqwi_rp5ByiCcYSjzcvjRJWooK5vvTluk&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiHhQLj1ZV991B_o7j9GynCt2dfTvLQF5_ODIwyp6jxaSfFg5PEca0wHZ4&s=10",
]

interface TrailImageHandle {
  show: (x: number, y: number, zIndex: number, angle: number) => void
  hide: () => void
}

interface TrailImageProps {
  src: string
  className?: string
  exit: ImageTrailExit
}

const TrailImage = forwardRef<TrailImageHandle, TrailImageProps>(
  function TrailImage({ src, className, exit }, ref) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const scale = useMotionValue(0)
    const opacity = useMotionValue(0)
    const rotate = useMotionValue(0)
    const zIndex = useMotionValue(0)
    const imageRef = useRef<HTMLImageElement>(null)
    const scaleAnimation = useRef<AnimationPlaybackControls | null>(null)
    const opacityAnimation = useRef<AnimationPlaybackControls | null>(null)
    const runId = useRef(0)
    const exitRef = useRef(exit)

    useEffect(() => {
      exitRef.current = exit
    }, [exit])

    useImperativeHandle(
      ref,
      () => ({
        show: (nextX, nextY, nextZ, angle) => {
          const id = ++runId.current
          const exitMotion = EXITS[exitRef.current] ?? EXITS["scale-fade"]
          scaleAnimation.current?.stop()
          opacityAnimation.current?.stop()
          x.set(nextX)
          y.set(nextY)
          zIndex.set(nextZ)
          rotate.set(angle)
          scale.set(exitMotion.scale[0])
          opacity.set(exitMotion.opacity[0])
          if (imageRef.current) {
            imageRef.current.style.willChange = "transform, opacity"
          }

          scaleAnimation.current = animate(
            scale,
            exitMotion.scale,
            scaleTransition
          )
          opacityAnimation.current = animate(opacity, exitMotion.opacity, {
            ...opacityTransition,
            onComplete: () => {
              if (id !== runId.current) return
              if (imageRef.current) {
                imageRef.current.style.willChange = "auto"
              }
            },
          })
        },
        hide: () => {
          runId.current += 1
          scaleAnimation.current?.stop()
          opacityAnimation.current?.stop()
          scale.set(0)
          opacity.set(0)
          rotate.set(0)
          if (imageRef.current) {
            imageRef.current.style.willChange = "auto"
          }
        },
      }),
      [opacity, rotate, scale, x, y, zIndex]
    )

    useEffect(() => {
      return () => {
        scaleAnimation.current?.stop()
        opacityAnimation.current?.stop()
      }
    }, [])

    return (
      <motion.img
        ref={imageRef}
        src={src}
        alt=""
        aria-hidden
        draggable={false}
        style={{
          x,
          y,
          scale,
          rotate,
          opacity,
          zIndex,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-56 w-44 rounded-xl object-cover select-none",
          className
        )}
      />
    )
  }
)

function createTrailRefs(count: number) {
  return Array.from({ length: count }, () => createRef<TrailImageHandle>())
}

export interface ImageTrailProps {
  images?: string[]
  className?: string
  imageClassName?: string
  children?: ReactNode
  /** Pixels of pointer travel between spawns. Default 56. */
  threshold?: number
  /**
   * How a placed image disappears. It stays where it spawned.
   *
   * - `"scale-fade"` (default): scales up, holds, then shrinks and
   *   fades. The trail is gone about a second after the pointer stops.
   * - `"fade"`: scales up, then fades out at full size.
   * - `"shrink"`: scales up, then shrinks away without fading.
   * - `"ghost"`: stays large and see-through, then fades out. No shrink.
   */
  exit?: ImageTrailExit
  /**
   * Maximum random rotation in degrees. Each image picks an angle
   * between `-tilt` and `tilt` and keeps it. Default 0 (upright).
   * Reduced motion does not tilt.
   */
  tilt?: number
}

export default function TrailingImage({
  images = DEFAULT_IMAGES,
  className,
  imageClassName,
  children,
  threshold = 56,
  exit = "scale-fade",
  tilt = 0,
}: ImageTrailProps) {
  const sources = images.length > 0 ? images : DEFAULT_IMAGES
  const pool = Math.max(POOL, sources.length)
  const trails = useMemo(() => createTrailRefs(pool), [pool])
  const trailsRef = useRef(trails)
  const nodeRef = useRef<HTMLDivElement | null>(null)
  const pendingRef = useRef({ x: 0, y: 0 })
  const lastRef = useRef({ x: 0, y: 0 })
  const hasPointerRef = useRef(false)
  const imageIndexRef = useRef(0)
  const zIndexRef = useRef(1)
  const frameRef = useRef<number | null>(null)
  const thresholdRef = useRef(Math.max(threshold, 1))
  const tiltRef = useRef(Math.max(tilt, 0))
  const reduceMotion = useReducedMotion()
  const reduceMotionRef = useRef(reduceMotion)

  useEffect(() => {
    trailsRef.current = trails
    thresholdRef.current = Math.max(threshold, 1)
    tiltRef.current = Math.max(tilt, 0)
    reduceMotionRef.current = reduceMotion
    if (!reduceMotion) return
    for (const trail of trails) {
      trail.current?.hide()
    }
  }, [trails, threshold, tilt, reduceMotion])

  const releasePointer = useCallback(() => {
    hasPointerRef.current = false
  }, [])

  const flushPointer = useCallback(() => {
    frameRef.current = null
    if (reduceMotionRef.current) return

    const node = nodeRef.current
    if (!node) return

    const rect = node.getBoundingClientRect()
    const scale = node.offsetWidth > 0 ? rect.width / node.offsetWidth : 1
    const localScale = scale || 1
    const x = (pendingRef.current.x - rect.left) / localScale
    const y = (pendingRef.current.y - rect.top) / localScale

    if (!hasPointerRef.current) {
      hasPointerRef.current = true
      lastRef.current.x = x
      lastRef.current.y = y
      return
    }

    const step = thresholdRef.current
    const stepSq = step * step
    let dx = x - lastRef.current.x
    let dy = y - lastRef.current.y
    let distSq = dx * dx + dy * dy
    let spawned = 0
    const slots = trailsRef.current

    while (distSq > stepSq && spawned < MAX_SPAWNS_PER_FRAME) {
      const dist = Math.sqrt(distSq)
      const t = step / dist
      lastRef.current.x += dx * t
      lastRef.current.y += dy * t
      const index = imageIndexRef.current
      imageIndexRef.current = (index + 1) % slots.length
      zIndexRef.current += 1
      const spread = reduceMotionRef.current ? 0 : tiltRef.current
      const angle = spread > 0 ? (Math.random() * 2 - 1) * spread : 0
      slots[index]?.current?.show(
        lastRef.current.x,
        lastRef.current.y,
        zIndexRef.current,
        angle
      )
      spawned += 1
      dx = x - lastRef.current.x
      dy = y - lastRef.current.y
      distSq = dx * dx + dy * dy
    }
  }, [])

  const handlePointerMove = useCallback(
    (event: PointerEvent) => {
      if (reduceMotionRef.current) return
      pendingRef.current.x = event.clientX
      pendingRef.current.y = event.clientY
      if (frameRef.current !== null) return
      frameRef.current = requestAnimationFrame(flushPointer)
    },
    [flushPointer]
  )

  const moveRef = useEventListener(
    "pointermove",
    handlePointerMove,
    PASSIVE_LISTENER
  )

  const setNode = useCallback(
    (node: HTMLDivElement | null) => {
      nodeRef.current = node
      return moveRef(node)
    },
    [moveRef]
  )

  useWindowEvent("blur", releasePointer)

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [])

  return (
    <motion.div
      layoutId="image-trailing"
      ref={setNode}
      onPointerEnter={releasePointer}
      onPointerLeave={releasePointer}
      onPointerCancel={releasePointer}
      className={cn(
        "relative isolate min-h-80 w-full overflow-hidden select-none",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {trails.map((trailRef, index) => (
          <TrailImage
            key={index}
            ref={trailRef}
            src={sources[index % sources.length] ?? sources[0]!}
            className={imageClassName}
            exit={exit}
          />
        ))}
      </div>
      {children ? (
        <div className="pointer-events-none relative z-10 h-full w-full">
          {children}
        </div>
      ) : null}
    </motion.div>
  )
}
