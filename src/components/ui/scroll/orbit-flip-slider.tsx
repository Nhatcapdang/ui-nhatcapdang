// Built using Hyperiux Vault: https://vault.hyperiux.com
"use client"

/**
 * Orbit Flip Slider
 *
 * Photographs sit on a ring that slowly turns. Flat, Tilt, Ring, and Gallery
 * reframe the same ring, and the cards flip from one layout to the next.
 * Hovering a card lifts it and tilts it toward the viewer. Reduced motion
 * holds the ring still and skips the flip.
 *
 * Engine: motion/react animate.
 */

import { animate, useReducedMotion } from "motion/react"
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react"

export type OrbitFlipSliderMode = "flat" | "tilt" | "ring" | "gallery"

export interface OrbitFlipSliderItem {
  id?: string | number
  image: string
  alt?: string
}

export interface OrbitFlipSliderProps {
  /** Photographs on the ring. They repeat when fewer than 16 are given. */
  items?: OrbitFlipSliderItem[]
  /** Fill behind the ring. Default `"#e9e9ea"`. */
  backgroundColor?: string
  /** Card width in pixels. Default `140`. */
  imageWidth?: number
  /** Card height in pixels. Default `200`. */
  imageHeight?: number
  /** Extra space added to the orbit span. Default `0`. */
  imageGap?: number
  /** Tailwind radius class on each card. Default `"rounded-none"`. */
  rounded?: string
  /** Lift and tilt a card on hover. Default `true`. */
  enableHoverMovement?: boolean
  /** Hover lift in pixels. Default `-8`. */
  hoverMoveY?: number
  /** Hover tilt in degrees. Default `180`. */
  perspectiveRotateValue?: number
  /** Side the hover tilt turns toward. Default `"right"`. */
  perspectiveRotateDirection?: "left" | "right"
  /** Turn the ring over time. Default `true`. */
  rotate?: boolean
  /** Turn speed in degrees per second. Default `4`. */
  rotateSpeed?: number
  /** Pause the turn while a card is hovered. Default `true`. */
  stopRotationOnHover?: boolean
  flatRadiusX?: number
  flatRadiusY?: number
  flatScale?: number
  ringRotateX?: number
  ringRotateY?: number
  ringRotateZ?: number
  ringRadiusX?: number
  ringRadiusY?: number
  ringScale?: number
  tiltRotateX?: number
  tiltRotateY?: number
  tiltRotateZ?: number
  tiltRadiusX?: number
  tiltRadiusY?: number
  tiltScale?: number
  tiltMoveY?: number
  galleryRotateX?: number
  galleryRotateY?: number
  galleryRotateZ?: number
  galleryRadiusX?: number
  galleryRadiusY?: number
  galleryScale?: number
  /** Classes merged onto the root. */
  className?: string
}

interface CardBox {
  x: number
  y: number
  width: number
  height: number
  zIndex: number
}

// x/y tilt the underlying 3D ring, z spins the whole projected composition
// in place, radiusX/radiusY stretch it independent of the depth math, scale
// zooms everything (position and card size) uniformly, and moveY pans the
// whole composition up/down on screen without affecting any of the above.
interface AxisTransform {
  x: number
  y: number
  z: number
  radiusX: number
  radiusY: number
  scale: number
  moveY: number
}

const MODES: { key: OrbitFlipSliderMode; label: string }[] = [
  { key: "flat", label: "Flat" },
  { key: "tilt", label: "Tilt" },
  { key: "ring", label: "Ring" },
  { key: "gallery", label: "Gallery" },
]

const PRINTS: OrbitFlipSliderItem[] = [
  { image: "/images/karina-1.png", alt: "Close portrait" },
  { image: "/images/karina-2.jpg", alt: "Portrait looking aside" },
  { image: "/images/karina-3.jpg", alt: "Portrait with dark hair" },
  { image: "/images/karina-4.jpg", alt: "Portrait in a pale top" },
  { image: "/images/karina-5.jpg", alt: "Portrait in warm light" },
  { image: "/images/karina-6.jpg", alt: "Portrait by the water" },
  { image: "/images/karina-7.jpg", alt: "Portrait in daylight" },
  { image: "/images/karina-8.jpg", alt: "Portrait with a soft smile" },
]

const degToRad = (deg: number) => (deg * Math.PI) / 180

const lerp = (from: number, to: number, t: number) => from + (to - from) * t

// Mirrors Tailwind's `max-md:` breakpoint (max-width: 767px) — below this,
// the ring is pulled in so it doesn't overflow narrow viewports.
const MOBILE_BREAKPOINT = 768
const MOBILE_FLAT_RADIUS_X_SCALE = 0.55
const MOBILE_TILT_RADIUS_X_SCALE = 0.6
const MOBILE_TILT_RADIUS_Y_SCALE = 0.8
const MOBILE_RING_SCALE = 0.6
const MOBILE_GALLERY_SCALE = 0.6

const FLIP_DURATION_SECONDS = 0.9
const FLIP_STAGGER_SECONDS = 0.015
const FLIP_EASE = [0.65, 0, 0.35, 1] as const
const HOVER_EASE = [0.34, 1.56, 0.64, 1] as const

interface CoverflowParams {
  radius: number
  tiltDeg: number
  camDistFactor: number
  offsetDeg: number
  anchorY: number
  positionScaleStrength?: number
  sizeScaleStrength?: number
}

const getBaseOrbitRadius = (
  count: number,
  cardWidth: number,
  cardHeight: number,
  imageGap: number
) => {
  const baseSpan = Math.max(cardWidth, cardHeight) + imageGap
  return Math.max(((count * baseSpan) / (2 * Math.PI)) * 0.62, baseSpan * 0.9)
}

// Distributes every card fully around a ring lying almost flat. Every card
// stays flat and forward-facing (billboarded) no matter where it sits on the
// ring — only its position and depth-driven scale/z-index change. Zoomed in
// close, only the near slice reads as full-size cards; the rest recede
// smaller into the depth, with the frontmost cards naturally stacking above
// the ones behind them.
const buildCoverflowLayout = (
  count: number,
  containerW: number,
  containerH: number,
  sizes: { w: number; h: number }[],
  params: CoverflowParams
): CardBox[] => {
  const cx = containerW / 2
  const camDist = params.radius * params.camDistFactor
  const tilt = degToRad(params.tiltDeg)
  const positionScaleStrength = params.positionScaleStrength ?? 1
  const sizeScaleStrength = params.sizeScaleStrength ?? 0.42

  return sizes.map((size, i) => {
    const thetaDeg = params.offsetDeg + (i / count) * 360
    const theta = degToRad(thetaDeg)
    const px = params.radius * Math.sin(theta)
    const pz0 = -params.radius * Math.cos(theta)
    const py = -pz0 * Math.sin(tilt)
    const pz = pz0 * Math.cos(tilt)
    const scale = Math.max(camDist / (camDist + pz), 0.05)
    const positionScale = 1 + (scale - 1) * positionScaleStrength
    const sizeScale = 1 + (scale - 1) * sizeScaleStrength

    return {
      x: cx + px * positionScale,
      y: containerH * params.anchorY + py * positionScale,
      width: size.w * sizeScale,
      height: size.h * sizeScale,
      zIndex: Math.round(scale * 1000) + 1,
    }
  })
}

// Spins the whole projected composition around its own screen anchor — the
// z axis of the screen itself, on top of the 3D x/y tilt baked into the
// projection.
const applyZRotation = (
  boxes: CardBox[],
  cx: number,
  cy: number,
  zDeg: number
): CardBox[] => {
  if (!zDeg) return boxes
  const rad = degToRad(zDeg)
  const cos = Math.cos(rad)
  const sin = Math.sin(rad)
  return boxes.map((box) => {
    const dx = box.x - cx
    const dy = box.y - cy
    return {
      ...box,
      x: cx + dx * cos - dy * sin,
      y: cy + dx * sin + dy * cos,
    }
  })
}

// Stretches the composition horizontally/vertically around its anchor,
// independent of the 3D depth math (scale/z-index stay driven by the true
// circular radius) — lets it read wider or taller without changing how
// near/far cards foreshorten.
const applyRadiusScale = (
  boxes: CardBox[],
  cx: number,
  cy: number,
  baseRadius: number,
  radiusX: number,
  radiusY: number
): CardBox[] => {
  const sx = radiusX / baseRadius
  const sy = radiusY / baseRadius
  if (sx === 1 && sy === 1) return boxes
  return boxes.map((box) => ({
    ...box,
    x: cx + (box.x - cx) * sx,
    y: cy + (box.y - cy) * sy,
  }))
}

// Zooms the whole composition uniformly — position spread and card size
// together — around its anchor, like moving the camera closer or further.
const applyUniformScale = (
  boxes: CardBox[],
  cx: number,
  cy: number,
  scale: number
): CardBox[] => {
  if (scale === 1) return boxes
  return boxes.map((box) => ({
    ...box,
    x: cx + (box.x - cx) * scale,
    y: cy + (box.y - cy) * scale,
    width: box.width * scale,
    height: box.height * scale,
  }))
}

const applyTransform = (
  boxes: CardBox[],
  cx: number,
  cy: number,
  baseRadius: number,
  t: AxisTransform
): CardBox[] => {
  const radiusScaled = applyRadiusScale(
    boxes,
    cx,
    cy,
    baseRadius,
    baseRadius * t.radiusX,
    baseRadius * t.radiusY
  )
  const scaled = applyUniformScale(radiusScaled, cx, cy, t.scale)
  return applyZRotation(scaled, cx, cy, t.z)
}

interface FlatTransform {
  radiusX: number
  radiusY: number
  scale: number
}

interface ModeTransforms {
  flat: FlatTransform
  tilt: AxisTransform
  ring: AxisTransform
  gallery: AxisTransform
}

const buildLayout = (
  mode: OrbitFlipSliderMode,
  count: number,
  containerW: number,
  containerH: number,
  sizes: { w: number; h: number }[],
  transforms: ModeTransforms,
  imageGap: number,
  rotationOffsetDeg: number = 0
): CardBox[] => {
  const cx = containerW / 2
  const cy = containerH / 2
  const cardWidth = sizes[0]?.w ?? 140
  const cardHeight = sizes[0]?.h ?? 200
  const baseRadius = getBaseOrbitRadius(count, cardWidth, cardHeight, imageGap)

  // Every mode is the same ring of cards, always flat and forward-facing —
  // only the camera's zoom, tilt and framing differ. Flat is the ring seen
  // straight-on, evenly spaced, from far enough back that it reads as a
  // plain circle.
  if (mode === "flat") {
    const f = transforms.flat
    const rx = baseRadius * f.radiusX
    const ry = baseRadius * f.radiusY
    const boxes = sizes.map((size, i) => {
      const angle =
        (i / count) * Math.PI * 2 - Math.PI / 2 + degToRad(rotationOffsetDeg)
      return {
        x: cx + rx * Math.cos(angle),
        y: cy + ry * Math.sin(angle),
        width: size.w,
        height: size.h,
        zIndex: i + 1,
      }
    })
    return applyUniformScale(boxes, cx, cy, f.scale)
  }

  // Tilt, ring and gallery are the same coverflow ring — only how it's
  // rotated, stretched and zoomed differs between them.
  const t = transforms[mode]
  const radius = mode === "gallery" ? baseRadius * 1.55 : baseRadius * 1.12
  const anchorY = 0.5
  const camDistFactor = mode === "gallery" ? 1.55 : 1.75
  const positionScaleStrength = mode === "gallery" ? 0.28 : 0.45
  const sizeScaleStrength = mode === "gallery" ? 0.16 : 0.42
  const boxes = buildCoverflowLayout(count, containerW, containerH, sizes, {
    radius,
    tiltDeg: t.x,
    camDistFactor,
    offsetDeg: -90 + t.y + rotationOffsetDeg,
    anchorY,
    positionScaleStrength,
    sizeScaleStrength,
  })
  const transformed = applyTransform(boxes, cx, containerH * anchorY, radius, t)
  if (!t.moveY) return transformed
  return transformed.map((box) => ({ ...box, y: box.y + t.moveY }))
}

const defaultItems: OrbitFlipSliderItem[] = Array.from(
  { length: 16 },
  (_, i) => {
    const print = PRINTS[i % PRINTS.length]
    return {
      id: i,
      image: print.image,
      alt: print.alt ?? `Selected work ${i + 1}`,
    }
  }
)

function setCardBox(card: HTMLElement, box: CardBox) {
  card.style.width = `${box.width}px`
  card.style.height = `${box.height}px`
  card.style.zIndex = String(box.zIndex)
  card.style.transform = `translate(-50%, -50%) translate(${box.x}px, ${box.y}px)`
}

function OrbitFlipSlider({
  items = defaultItems,
  backgroundColor = "var(--bg-sidebar)",
  imageWidth = 140,
  imageHeight = 200,
  imageGap = 0,
  rounded = "rounded-none",
  enableHoverMovement = true,
  hoverMoveY = -8,
  perspectiveRotateValue = 180,
  perspectiveRotateDirection = "right",
  rotate = true,
  rotateSpeed = 4,
  stopRotationOnHover = true,
  flatRadiusX = 1,
  flatRadiusY = 1,
  flatScale = 1,
  ringRotateX = 31,
  ringRotateY = 56,
  ringRotateZ = -25,
  ringRadiusX = 1.5,
  ringRadiusY = 0.65,
  ringScale = 0.6,
  tiltRotateX = 70,
  tiltRotateY = 0,
  tiltRotateZ = 0,
  tiltRadiusX = 1.2,
  tiltRadiusY = 1,
  tiltScale = 1,
  tiltMoveY = 325,
  galleryRotateX = 10,
  galleryRotateY = 0,
  galleryRotateZ = 0,
  galleryRadiusX = 1,
  galleryRadiusY = 1,
  galleryScale = 1,
  className = "",
}: OrbitFlipSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const modeRef = useRef<OrbitFlipSliderMode>("flat")
  const isFlipAnimatingRef = useRef(false)
  const flipResumeTimeoutRef = useRef<number | null>(null)
  const rotationOffsetRef = useRef(0)
  const hoveredCardCountRef = useRef(0)
  const boxesRef = useRef<CardBox[]>([])
  const flipControlsRef = useRef<Array<ReturnType<typeof animate>>>([])
  const hoverControlsRef = useRef(
    new WeakMap<HTMLElement, ReturnType<typeof animate>>()
  )
  const [activeMode, setActiveMode] = useState<OrbitFlipSliderMode>("flat")
  const reducedMotion = useReducedMotion() === true

  const sizes = useMemo(
    () => items.map(() => ({ w: imageWidth, h: imageHeight })),
    [items, imageWidth, imageHeight]
  )
  const transforms: ModeTransforms = useMemo(
    () => ({
      flat: {
        radiusX: flatRadiusX,
        radiusY: flatRadiusY,
        scale: flatScale,
      },
      tilt: {
        x: tiltRotateX,
        y: tiltRotateY,
        z: tiltRotateZ,
        radiusX: tiltRadiusX,
        radiusY: tiltRadiusY,
        scale: tiltScale,
        moveY: tiltMoveY,
      },
      ring: {
        x: ringRotateX,
        y: ringRotateY,
        z: ringRotateZ,
        radiusX: ringRadiusX,
        radiusY: ringRadiusY,
        scale: ringScale,
        moveY: 0,
      },
      gallery: {
        x: galleryRotateX,
        y: galleryRotateY,
        z: galleryRotateZ,
        radiusX: galleryRadiusX,
        radiusY: galleryRadiusY,
        scale: galleryScale,
        moveY: 0,
      },
    }),
    [
      flatRadiusX,
      flatRadiusY,
      flatScale,
      ringRotateX,
      ringRotateY,
      ringRotateZ,
      ringRadiusX,
      ringRadiusY,
      ringScale,
      tiltRotateX,
      tiltRotateY,
      tiltRotateZ,
      tiltRadiusX,
      tiltRadiusY,
      tiltScale,
      tiltMoveY,
      galleryRotateX,
      galleryRotateY,
      galleryRotateZ,
      galleryRadiusX,
      galleryRadiusY,
      galleryScale,
    ]
  )

  const stopFlip = useCallback(() => {
    flipControlsRef.current.forEach((controls) => controls.stop())
    flipControlsRef.current = []
  }, [])

  const applyLayout = useCallback(
    (mode: OrbitFlipSliderMode, shouldAnimate: boolean) => {
      const track = trackRef.current
      if (!track) return

      const cards = Array.from(
        track.querySelectorAll<HTMLElement>(".orbit-flip-slider-card")
      )
      if (!cards.length) return

      const { width, height } = track.getBoundingClientRect()
      const isMobile = window.innerWidth < MOBILE_BREAKPOINT
      const responsiveTransforms: ModeTransforms = isMobile
        ? {
            ...transforms,
            flat: {
              ...transforms.flat,
              radiusX: transforms.flat.radiusX * MOBILE_FLAT_RADIUS_X_SCALE,
            },
            tilt: {
              ...transforms.tilt,
              radiusX: transforms.tilt.radiusX * MOBILE_TILT_RADIUS_X_SCALE,
              radiusY: transforms.tilt.radiusY * MOBILE_TILT_RADIUS_Y_SCALE,
            },
            ring: {
              ...transforms.ring,
              scale: transforms.ring.scale * MOBILE_RING_SCALE,
            },
            gallery: {
              ...transforms.gallery,
              scale: transforms.gallery.scale * MOBILE_GALLERY_SCALE,
            },
          }
        : transforms
      const layout = buildLayout(
        mode,
        cards.length,
        width,
        height,
        sizes,
        responsiveTransforms,
        imageGap,
        rotationOffsetRef.current
      )

      const commit = () => {
        cards.forEach((card, i) => {
          const box = layout[i]
          if (box) setCardBox(card, box)
        })
        boxesRef.current = layout
      }

      if (!shouldAnimate || reducedMotion) {
        stopFlip()
        isFlipAnimatingRef.current = false
        commit()
        return
      }

      const from = boxesRef.current
      stopFlip()
      isFlipAnimatingRef.current = true
      if (flipResumeTimeoutRef.current !== null)
        window.clearTimeout(flipResumeTimeoutRef.current)
      const totalMs =
        (FLIP_DURATION_SECONDS +
          Math.max(cards.length - 1, 0) * FLIP_STAGGER_SECONDS) *
        1000
      flipResumeTimeoutRef.current = window.setTimeout(() => {
        isFlipAnimatingRef.current = false
        flipResumeTimeoutRef.current = null
      }, totalMs)

      cards.forEach((card, i) => {
        const start = from[i] ?? layout[i]
        const end = layout[i]
        if (!start || !end) return
        const controls = animate(0, 1, {
          duration: FLIP_DURATION_SECONDS,
          delay: i * FLIP_STAGGER_SECONDS,
          ease: FLIP_EASE,
          onUpdate: (progress) => {
            setCardBox(card, {
              x: lerp(start.x, end.x, progress),
              y: lerp(start.y, end.y, progress),
              width: lerp(start.width, end.width, progress),
              height: lerp(start.height, end.height, progress),
              zIndex: progress < 1 ? start.zIndex : end.zIndex,
            })
          },
        })
        flipControlsRef.current.push(controls)
      })
      boxesRef.current = layout
    },
    [sizes, reducedMotion, imageGap, transforms, stopFlip]
  )

  useEffect(() => {
    applyLayout(modeRef.current, false)

    const handleResize = () => applyLayout(modeRef.current, false)
    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      stopFlip()
      if (flipResumeTimeoutRef.current !== null)
        window.clearTimeout(flipResumeTimeoutRef.current)
    }
  }, [items.length, applyLayout, stopFlip])

  const didMountTransforms = useRef(false)
  useEffect(() => {
    if (!didMountTransforms.current) {
      didMountTransforms.current = true
      return
    }
    applyLayout(modeRef.current, true)
  }, [
    applyLayout,
    imageWidth,
    imageHeight,
    imageGap,
    flatRadiusX,
    flatRadiusY,
    flatScale,
    ringRotateX,
    ringRotateY,
    ringRotateZ,
    ringRadiusX,
    ringRadiusY,
    ringScale,
    tiltRotateX,
    tiltRotateY,
    tiltRotateZ,
    tiltRadiusX,
    tiltRadiusY,
    tiltScale,
    tiltMoveY,
    galleryRotateX,
    galleryRotateY,
    galleryRotateZ,
    galleryRadiusX,
    galleryRadiusY,
    galleryScale,
  ])

  const handleModeChange = (mode: OrbitFlipSliderMode) => {
    if (mode === modeRef.current) return
    modeRef.current = mode
    setActiveMode(mode)
    applyLayout(mode, true)
  }

  // Continuously nudges the ring's rotation offset and re-commits positions
  // directly (no flip) each frame — paused while a mode-transition is
  // in flight, or while hovered when stopRotationOnHover is on.
  useEffect(() => {
    if (!rotate || reducedMotion) return
    let rafId: number
    let lastTime = performance.now()

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000
      lastTime = now
      const paused =
        isFlipAnimatingRef.current ||
        (stopRotationOnHover && hoveredCardCountRef.current > 0)
      if (!paused) {
        rotationOffsetRef.current += rotateSpeed * dt
        applyLayout(modeRef.current, false)
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [rotate, rotateSpeed, stopRotationOnHover, reducedMotion, applyLayout])

  // Every card stays flat and forward-facing at rest — hover just pops it
  // toward the viewer with a bouncy tilt, without touching z-index.
  const handleCardEnter = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      hoveredCardCountRef.current += 1
      if (
        reducedMotion ||
        !enableHoverMovement ||
        window.innerWidth < MOBILE_BREAKPOINT
      )
        return
      const card = e.currentTarget
      const inner = card.querySelector<HTMLElement>(
        ".orbit-flip-slider-card-inner"
      )
      if (!inner) return
      const rotateY =
        perspectiveRotateDirection === "left"
          ? -Math.abs(perspectiveRotateValue)
          : Math.abs(perspectiveRotateValue)

      hoverControlsRef.current.get(inner)?.stop()
      const controls = animate(
        inner,
        {
          y: hoverMoveY,
          rotateY,
          boxShadow: "0 14px 26px rgba(0,0,0,0.2)",
        },
        { duration: 0.8, ease: HOVER_EASE }
      )
      hoverControlsRef.current.set(inner, controls)
    },
    [
      enableHoverMovement,
      hoverMoveY,
      perspectiveRotateDirection,
      perspectiveRotateValue,
      reducedMotion,
    ]
  )

  const handleCardLeave = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      hoveredCardCountRef.current = Math.max(0, hoveredCardCountRef.current - 1)
      if (
        reducedMotion ||
        !enableHoverMovement ||
        window.innerWidth < MOBILE_BREAKPOINT
      )
        return
      const card = e.currentTarget
      const inner = card.querySelector<HTMLElement>(
        ".orbit-flip-slider-card-inner"
      )
      if (!inner) return

      hoverControlsRef.current.get(inner)?.stop()
      const controls = animate(
        inner,
        {
          y: 0,
          rotateY: 0,
          boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
        },
        { duration: 0.7, ease: HOVER_EASE }
      )
      hoverControlsRef.current.set(inner, controls)
    },
    [enableHoverMovement, reducedMotion]
  )

  return (
    <div
      className={`relative flex w-full flex-col overflow-hidden ${className || "h-screen"}`}
      style={{ backgroundColor }}
    >
      <div ref={trackRef} className="relative w-full flex-1 overflow-hidden">
        {items.map((item, i) => (
          <div
            key={item.id ?? i}
            className="orbit-flip-slider-card absolute top-0 left-0"
            onMouseEnter={handleCardEnter}
            onMouseLeave={handleCardLeave}
            style={{ perspective: "500px" }}
          >
            <div
              className={`orbit-flip-slider-card-inner relative h-full w-full overflow-hidden bg-white ${rounded}`}
              style={{
                boxShadow: "0 1px 2px rgba(0,0,0,0.08)",
                transformStyle: "preserve-3d",
              }}
            >
              <img
                src={item.image}
                alt={item.alt ?? `Selected work ${i + 1}`}
                className="absolute inset-0 h-full w-full object-cover"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-3 left-3 z-20">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Orbit layout"
        >
          {MODES.map((m) => (
            <button
              key={m.key}
              type="button"
              aria-pressed={activeMode === m.key}
              onClick={() => handleModeChange(m.key)}
              className={`rounded-full border px-5 py-2 text-sm transition-colors duration-300 ${
                activeMode === m.key
                  ? "border-black bg-black text-white"
                  : "border-black/15 bg-white/70 text-black/70 hover:bg-black/10"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export { OrbitFlipSlider }
export default OrbitFlipSlider
