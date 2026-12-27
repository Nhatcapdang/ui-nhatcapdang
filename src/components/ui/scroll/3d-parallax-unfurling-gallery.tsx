"use client"

/**
 * 3D Parallax Unfurling Gallery
 *
 * A framed wall of image columns sits inset, then unfurls to the edges as
 * you scroll. After it opens, the wall leans in 3D and the columns drift at
 * different speeds. Reduced motion follows the scroll without the spring.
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
import { useMemo, useRef, type CSSProperties } from "react"

const PRINTS: ParallaxUnfurlingImage[] = [
  { src: "/images/karina-9.jpg", alt: "Portrait in soft light" },
  { src: "/images/karina-1.png", alt: "Close portrait" },
  { src: "/images/karina-2.jpg", alt: "Portrait looking aside" },
  { src: "/images/karina-3.jpg", alt: "Portrait with dark hair" },
  { src: "/images/karina-4.jpg", alt: "Portrait in a pale top" },
  { src: "/images/karina-5.jpg", alt: "Portrait against a wall" },
  { src: "/images/karina-6.jpg", alt: "Portrait in daylight" },
  { src: "/images/karina-7.jpg", alt: "Portrait in profile" },
  { src: "/images/karina-8.jpg", alt: "Portrait with a smile" },
  { src: "/images/karina-10.jpg", alt: "Portrait in a dark frame" },
  { src: "/images/karina-11.png", alt: "Portrait with bangs" },
  { src: "/images/karina-12.webp", alt: "Portrait in a coat" },
]

export interface ParallaxUnfurlingImage {
  src: string
  alt?: string
}

export interface ParallaxUnfurlingGalleryProps {
  /** Pictures for the columns. They repeat to fill the wall. */
  images?: ParallaxUnfurlingImage[]
  /** Scroll inside the component. Leave unset to follow the page. */
  contained?: boolean
  /** How many viewports of scroll the unfurl takes. Default `6`. */
  length?: number
  /** Accessible name of the gallery. */
  label?: string
  className?: string
}

function packColumns(images: ParallaxUnfurlingImage[]) {
  const source = images.length > 0 ? images : PRINTS
  return [0, 1, 2, 3].map((offset) => {
    const base = source.filter((_, index) => index % 4 === offset)
    const column = base.length > 0 ? base : source
    return [...column, ...column]
  })
}

function ImageCard({ src }: { src: string }) {
  return (
    <div className="relative h-40 w-full shrink-0 overflow-hidden bg-muted transition-transform duration-300 will-change-transform hover:scale-[1.02] md:h-56">
      <img
        src={src}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className="size-full object-cover opacity-80 transition-opacity duration-300 hover:opacity-100"
      />
    </div>
  )
}

export function ParallaxUnfurlingGallery({
  images = PRINTS,
  contained = false,
  length = 6,
  label = "Image gallery. Scroll to unfurl the columns.",
  className = "",
}: ParallaxUnfurlingGalleryProps) {
  const scrollWrapperRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion() === true
  const columns = useMemo(() => packColumns(images), [images])
  const { scrollYProgress } = useScroll({
    target: containerRef,
    container: contained ? scrollWrapperRef : undefined,
    offset: ["start start", "end end"],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    mass: 0.5,
  })
  const progress = reduced ? scrollYProgress : smoothProgress

  const bannerWidth = useTransform(progress, [0, 0.15], ["90%", "100%"])
  const bannerHeight = useTransform(progress, [0, 0.15], ["80%", "100%"])
  const bannerRadius = useTransform(progress, [0, 0.15], ["48px", "0px"])
  const bannerBorderWidth = useTransform(progress, [0, 0.15], ["4px", "0px"])
  const rotateY = useTransform(progress, [0.15, 1], [-45, -8])
  const rotateX = useTransform(progress, [0.15, 1], [25, 4])
  const rotateZ = useTransform(progress, [0.15, 1], [15, 2])
  const translateZ = useTransform(progress, [0.15, 1], [-800, 0])
  const yCol1 = useTransform(progress, [0.15, 1], ["0%", "-40%"])
  const yCol2 = useTransform(progress, [0.15, 1], ["-40%", "10%"])
  const yCol3 = useTransform(progress, [0.15, 1], ["0%", "-40%"])
  const yCol4 = useTransform(progress, [0.15, 1], ["-30%", "20%"])
  const columnY = [yCol1, yCol2, yCol3, yCol4]

  const stage = (
    <>
      <div className="flex h-full w-full items-center justify-center overflow-hidden">
        <motion.div
          style={{
            width: bannerWidth,
            height: bannerHeight,
            borderRadius: bannerRadius,
            borderWidth: bannerBorderWidth,
            borderColor: "var(--border)",
          }}
          className="relative flex max-w-[1920px] items-center justify-center overflow-hidden bg-sidebar will-change-transform [backface-visibility:hidden] [transform-style:preserve-3d]"
        >
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            style={{ perspective: "1000px" }}
          >
            <div className="absolute inset-0 z-20 shadow-[inset_0_100px_150px_-50px_rgba(0,0,0,1),inset_0_-100px_150px_-50px_rgba(0,0,0,1)]" />
            <div className="absolute inset-0 z-20 shadow-[inset_150px_0_150px_-50px_rgba(0,0,0,1),inset_-150px_0_150px_-50px_rgba(0,0,0,1)]" />
            <motion.div
              aria-hidden="true"
              style={{
                rotateX,
                rotateY,
                rotateZ,
                z: translateZ,
                transformStyle: "preserve-3d",
              }}
              className="flex h-[150%] w-[120%] origin-center items-center justify-center gap-3 opacity-100 will-change-transform [backface-visibility:hidden] md:gap-4"
            >
              {columns.map((column, columnIndex) => (
                <motion.div
                  key={columnIndex}
                  style={{ y: columnY[columnIndex] }}
                  className="pointer-events-auto flex w-[22%] min-w-0 flex-col gap-3 md:gap-4"
                >
                  {column.map((image, index) => (
                    <ImageCard
                      key={`${columnIndex}-${index}-${image.src}`}
                      src={image.src}
                    />
                  ))}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
      <ul className="sr-only">
        {images.map((image, index) => (
          <li key={`${image.src}-${index}`}>
            <img src={image.src} alt={image.alt || ""} loading="lazy" />
          </li>
        ))}
      </ul>
    </>
  )

  if (contained) {
    return (
      <div
        ref={scrollWrapperRef}
        aria-label={label}
        className={
          "relative h-full min-h-72 w-full overflow-x-hidden overflow-y-auto bg-sidebar text-foreground " +
          className
        }
      >
        <section
          ref={containerRef}
          className="relative"
          style={
            {
              height: `${length * 100}%`,
              "--len": String(length),
            } as CSSProperties
          }
        >
          <div className="sticky top-0 h-[calc(100%/var(--len))] overflow-hidden">
            {stage}
          </div>
        </section>
      </div>
    )
  }

  return (
    <section
      ref={containerRef}
      aria-label={label}
      className={"relative w-full bg-sidebar text-foreground " + className}
      style={{ height: `${length * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">{stage}</div>
    </section>
  )
}

export default ParallaxUnfurlingGallery
