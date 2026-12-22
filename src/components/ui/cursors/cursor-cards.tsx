"use client"

import { motion, useMotionTemplate, useMotionValue } from "motion/react"
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react"

import { cn } from "@/lib/utils"

interface CursorCardsContainerProps {
  children: ReactNode
  className?: string
  proximityRange?: number
}

interface CursorCardProps {
  children?: ReactNode
  className?: string
  illuminationRadius?: number
  illuminationColor?: string
  illuminationOpacity?: number
  primaryHue?: string
  secondaryHue?: string
  borderColor?: string
}

interface CursorPointerState {
  mousePositionX: number
  mousePositionY: number
  isWithinRange: boolean
}

const CursorCardsContext = createContext<CursorPointerState>({
  mousePositionX: 0,
  mousePositionY: 0,
  isWithinRange: false,
})

function useMousePosition(proximityRange: number) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [mouseState, setMouseState] = useState<CursorPointerState>({
    mousePositionX: 0,
    mousePositionY: 0,
    isWithinRange: false,
  })

  useEffect(() => {
    let frame = 0
    let latestEvent: PointerEvent | null = null

    const flushPointerMovement = () => {
      frame = 0
      const event = latestEvent
      const wrapper = wrapperRef.current
      if (!event || !wrapper) return

      const bounds = wrapper.getBoundingClientRect()
      const { clientX, clientY } = event
      const isInProximity =
        clientX >= bounds.left - proximityRange &&
        clientX <= bounds.right + proximityRange &&
        clientY >= bounds.top - proximityRange &&
        clientY <= bounds.bottom + proximityRange

      setMouseState((prev) => {
        if (
          prev.mousePositionX === clientX &&
          prev.mousePositionY === clientY &&
          prev.isWithinRange === isInProximity
        ) {
          return prev
        }
        return {
          mousePositionX: clientX,
          mousePositionY: clientY,
          isWithinRange: isInProximity,
        }
      })
    }

    const handlePointerMovement = (event: PointerEvent) => {
      latestEvent = event
      if (frame === 0) frame = requestAnimationFrame(flushPointerMovement)
    }

    document.addEventListener("pointermove", handlePointerMovement)
    return () => {
      document.removeEventListener("pointermove", handlePointerMovement)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [proximityRange])

  return { wrapperRef, mouseState }
}

function useCardActivation(
  elementRef: RefObject<HTMLDivElement | null>,
  globalMouseX: number,
  globalMouseY: number,
  isWithinRange: boolean,
  illuminationRadius: number
) {
  const localMouseX = useMotionValue(-illuminationRadius)
  const localMouseY = useMotionValue(-illuminationRadius)
  const [isCardActive, setIsCardActive] = useState(false)

  useEffect(() => {
    if (!elementRef.current || !isWithinRange) {
      setIsCardActive((prev) => (prev ? false : prev))
      localMouseX.set(-illuminationRadius)
      localMouseY.set(-illuminationRadius)
      return
    }

    const rect = elementRef.current.getBoundingClientRect()
    const extendedProximity = 100

    const isNearCard =
      globalMouseX >= rect.left - extendedProximity &&
      globalMouseX <= rect.right + extendedProximity &&
      globalMouseY >= rect.top - extendedProximity &&
      globalMouseY <= rect.bottom + extendedProximity

    setIsCardActive((prev) => (prev === isNearCard ? prev : isNearCard))

    if (isNearCard) {
      localMouseX.set(globalMouseX - rect.left)
      localMouseY.set(globalMouseY - rect.top)
    } else {
      localMouseX.set(-illuminationRadius)
      localMouseY.set(-illuminationRadius)
    }
  }, [
    globalMouseX,
    globalMouseY,
    isWithinRange,
    illuminationRadius,
    localMouseX,
    localMouseY,
    elementRef,
  ])

  return { localMouseX, localMouseY, isCardActive }
}

export function CursorCardsContainer({
  children,
  className,
  proximityRange = 400,
}: CursorCardsContainerProps) {
  const { wrapperRef, mouseState } = useMousePosition(proximityRange)

  return (
    <CursorCardsContext.Provider value={mouseState}>
      <div ref={wrapperRef} className={cn("relative", className)}>
        {children}
      </div>
    </CursorCardsContext.Provider>
  )
}

export function CursorCard({
  children,
  className,
  illuminationRadius = 200,
  illuminationColor = "#FFFFFF10",
  illuminationOpacity = 0.8,
  primaryHue = "#93C5FD",
  secondaryHue = "#2563EB",
  borderColor = "#E5E5E5",
}: CursorCardProps) {
  const elementRef = useRef<HTMLDivElement>(null)
  const {
    mousePositionX: globalMouseX,
    mousePositionY: globalMouseY,
    isWithinRange,
  } = useContext(CursorCardsContext)
  const { localMouseX, localMouseY, isCardActive } = useCardActivation(
    elementRef,
    globalMouseX,
    globalMouseY,
    isWithinRange,
    illuminationRadius
  )

  const gradientBackground = useMotionTemplate`
    radial-gradient(${illuminationRadius}px circle at ${localMouseX}px ${localMouseY}px,
    ${primaryHue}, 
    ${secondaryHue},
    ${borderColor} 100%
    )
  `

  const illuminationBackground = useMotionTemplate`
    radial-gradient(${illuminationRadius}px circle at ${localMouseX}px ${localMouseY}px, 
    ${illuminationColor}, transparent 100%)
  `

  return (
    <div
      ref={elementRef}
      className={cn("group relative rounded-[inherit]", className)}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: gradientBackground }}
      />
      <div className="absolute inset-px rounded-[inherit] bg-white dark:bg-black" />
      <motion.div
        className={cn(
          "pointer-events-none absolute inset-px rounded-[inherit] opacity-0 transition-opacity duration-300",
          isCardActive && "opacity-100"
        )}
        style={{
          background: illuminationBackground,
          opacity: isCardActive ? illuminationOpacity : 0,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
