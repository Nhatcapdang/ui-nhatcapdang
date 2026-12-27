"use client"

/**
 * Radial Scroll Gallery
 *
 * Items sit on a large circle that is partly hidden below the fold. Scrolling
 * pins the gallery and turns the wheel through one full rotation. Hovering or
 * focusing an item lifts it and dims the rest. Reduced motion skips the
 * entrance and holds the wheel still.
 *
 * Engine: motion/react useScroll, useSpring, and useTransform.
 */

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react"
import {
  Children,
  forwardRef,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type Ref,
} from "react"

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>) {
  return (node: T | null) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    }
  }
}

function useResponsiveValue(baseValue: number, mobileValue: number) {
  const [value, setValue] = useState(baseValue)

  useEffect(() => {
    const handleResize = () => {
      setValue(window.innerWidth < 768 ? mobileValue : baseValue)
    }

    handleResize()

    let timeoutId = 0
    const debouncedResize = () => {
      window.clearTimeout(timeoutId)
      timeoutId = window.setTimeout(handleResize, 100)
    }

    window.addEventListener("resize", debouncedResize)
    return () => {
      window.removeEventListener("resize", debouncedResize)
      window.clearTimeout(timeoutId)
    }
  }, [baseValue, mobileValue])

  return value
}

export interface RadialScrollGalleryProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "children"
> {
  /**
   * Render function that returns the items placed on the wheel.
   * Receives the currently hovered index.
   */
  children: (hoveredIndex: number | null) => ReactNode[]
  /**
   * Scroll distance, in pixels, for one full turn. Default `2500`.
   */
  scrollDuration?: number
  /**
   * Percent of the circle visible above the fold, from 10 to 100.
   * Default `45`.
   */
  visiblePercentage?: number
  /** Circle radius on screens 768px and wider. Default `550`. */
  baseRadius?: number
  /** Circle radius on screens narrower than 768px. Default `220`. */
  mobileRadius?: number
  /** Called when an item is clicked or activated with Enter or Space. */
  onItemSelect?: (index: number) => void
  /** Mirrors the wheel. Default `"ltr"`. */
  direction?: "ltr" | "rtl"
  /** Disables interaction and greys the wheel out. */
  disabled?: boolean
  /** Scroll inside the component. Leave unset to follow the page. */
  contained?: boolean
  /** Accessible name of the gallery. */
  label?: string
}

export const RadialScrollGallery = forwardRef<
  HTMLDivElement,
  RadialScrollGalleryProps
>(
  (
    {
      children,
      scrollDuration = 2500,
      visiblePercentage = 45,
      baseRadius = 550,
      mobileRadius = 220,
      className = "",
      onItemSelect,
      direction = "ltr",
      disabled = false,
      contained = false,
      label = "Radial gallery. Scroll to turn the wheel.",
      ...rest
    },
    ref
  ) => {
    const pinRef = useRef<HTMLDivElement>(null)
    const scrollerRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const childRef = useRef<HTMLLIElement>(null)
    const mergedRef = useMemo(() => mergeRefs(ref, pinRef), [ref])

    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
    const [childSize, setChildSize] = useState<{ w: number; h: number } | null>(
      null
    )

    const reduced = useReducedMotion() === true
    const currentRadius = useResponsiveValue(baseRadius, mobileRadius)
    const circleDiameter = currentRadius * 2

    const { visibleDecimal, hiddenDecimal } = useMemo(() => {
      const clamped = Math.max(10, Math.min(100, visiblePercentage))
      const visible = clamped / 100
      return { visibleDecimal: visible, hiddenDecimal: 1 - visible }
    }, [visiblePercentage])

    const childrenNodes = useMemo(
      () => Children.toArray(children(hoveredIndex)),
      [children, hoveredIndex]
    )
    const childrenCount = childrenNodes.length

    useEffect(() => {
      if (!childRef.current) return

      const observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          setChildSize({
            w: entry.contentRect.width,
            h: entry.contentRect.height,
          })
        }
      })

      observer.observe(childRef.current)
      return () => observer.disconnect()
    }, [childrenCount])

    const { scrollYProgress } = useScroll({
      target: trackRef,
      container: contained ? scrollerRef : undefined,
      offset: ["start start", "end end"],
    })
    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 80,
      damping: 22,
      mass: 0.4,
    })
    const rotation = useTransform(() =>
      reduced ? 0 : smoothProgress.get() * 360
    )

    if (childrenCount === 0) return null

    const scaleFactor = 1.25
    const calculatedBuffer = childSize
      ? childSize.h * scaleFactor - childSize.h + 60
      : 150
    const visibleAreaHeight = childSize
      ? circleDiameter * visibleDecimal + childSize.h / 2 + calculatedBuffer
      : circleDiameter * visibleDecimal + 200

    const stage = (
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: `${visibleAreaHeight}px`,
          maskImage:
            "linear-gradient(to top, transparent 0%, black 40%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, black 40%, black 100%)",
        }}
      >
        <motion.ul
          className={
            "absolute left-1/2 m-0 list-none p-0 will-change-transform " +
            (disabled ? "pointer-events-none opacity-50 grayscale" : "")
          }
          dir={direction}
          style={{
            width: circleDiameter,
            height: circleDiameter,
            bottom: -(circleDiameter * hiddenDecimal),
            x: "-50%",
            rotate: rotation,
          }}
        >
          {childrenNodes.map((child, index) => {
            const angle = (index / childrenCount) * 2 * Math.PI
            let x = currentRadius * Math.cos(angle)
            const y = currentRadius * Math.sin(angle)
            if (direction === "rtl") x = -x

            const rotationAngle = (angle * 180) / Math.PI
            const isHovered = hoveredIndex === index
            const isAnyHovered = hoveredIndex !== null

            return (
              <li
                key={index}
                ref={index === 0 ? childRef : null}
                className="absolute top-1/2 left-1/2"
                style={{
                  zIndex: isHovered ? 100 : 10,
                  transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${
                    rotationAngle + 90
                  }deg)`,
                }}
              >
                <motion.div
                  initial={reduced ? false : { scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    type: "spring",
                    bounce: 0.28,
                    duration: 1.2,
                    delay: reduced ? 0 : index * 0.05,
                  }}
                >
                  <div
                    role="button"
                    tabIndex={disabled ? -1 : 0}
                    aria-label={`Item ${index + 1}`}
                    onClick={() => !disabled && onItemSelect?.(index)}
                    onKeyDown={(event) => {
                      if (disabled) return
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault()
                        onItemSelect?.(index)
                      }
                    }}
                    onMouseEnter={() => !disabled && setHoveredIndex(index)}
                    onMouseLeave={() => !disabled && setHoveredIndex(null)}
                    onFocus={() => !disabled && setHoveredIndex(index)}
                    onBlur={() => !disabled && setHoveredIndex(null)}
                    className={
                      "block cursor-pointer rounded-xl text-left transition-all duration-500 ease-out will-change-transform outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
                      (isHovered ? "-translate-y-8 scale-125" : "scale-100") +
                      " " +
                      (isAnyHovered && !isHovered
                        ? "opacity-40 blur-[2px] grayscale"
                        : "blur-0 opacity-100")
                    }
                  >
                    {child}
                  </div>
                </motion.div>
              </li>
            )
          })}
        </motion.ul>
      </div>
    )

    if (contained) {
      return (
        <div
          ref={mergedRef}
          aria-label={label}
          className={
            "relative h-full min-h-72 w-full overflow-hidden " + className
          }
          {...rest}
        >
          <div
            ref={scrollerRef}
            className="h-full overflow-x-hidden overflow-y-auto"
          >
            <div
              ref={trackRef}
              className="relative"
              style={{ height: `calc(100% + ${scrollDuration}px)` }}
            >
              <div
                className="sticky top-0 flex items-center justify-center overflow-hidden"
                style={{ height: `calc(100% - ${scrollDuration}px)` }}
              >
                {stage}
              </div>
            </div>
          </div>
        </div>
      )
    }

    return (
      <div
        ref={mergedRef}
        aria-label={label}
        className={"relative w-full " + className}
        {...rest}
      >
        <div
          ref={trackRef}
          className="relative"
          style={{ height: `calc(100svh + ${scrollDuration}px)` }}
        >
          <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
            {stage}
          </div>
        </div>
      </div>
    )
  }
)

export default RadialScrollGallery
