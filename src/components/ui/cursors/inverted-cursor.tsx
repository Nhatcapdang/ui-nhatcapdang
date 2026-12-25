"use client"

import { useMounted, useReducedMotion, useWindowEvent } from "@mantine/hooks"
import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

interface InvertedCursorProps {
  size?: number
}

const FOLLOW = 0.2

export function InvertedCursor({ size = 60 }: InvertedCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef(0)
  const pointerRef = useRef({ x: -size, y: -size })
  const currentRef = useRef({ x: -size, y: -size })
  const [isVisible, setIsVisible] = useState(false)
  const isMounted = useMounted()
  const prefersReducedMotion = useReducedMotion()
  const reducedMotionRef = useRef(prefersReducedMotion)
  reducedMotionRef.current = prefersReducedMotion

  useWindowEvent("mousemove", (event) => {
    pointerRef.current = { x: event.clientX, y: event.clientY }
    setIsVisible(true)
  })

  useEffect(() => {
    if (!isMounted) return

    const previousCursor = document.body.style.cursor
    document.body.style.cursor = "none"

    const handleEnter = () => setIsVisible(true)
    const handleLeave = () => setIsVisible(false)

    document.documentElement.addEventListener("mouseenter", handleEnter)
    document.documentElement.addEventListener("mouseleave", handleLeave)

    const tick = () => {
      const cursor = cursorRef.current
      if (cursor) {
        const targetX = pointerRef.current.x - size / 2
        const targetY = pointerRef.current.y - size / 2
        const ease = reducedMotionRef.current ? 1 : FOLLOW

        currentRef.current.x += (targetX - currentRef.current.x) * ease
        currentRef.current.y += (targetY - currentRef.current.y) * ease

        cursor.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0)`
      }

      frameRef.current = requestAnimationFrame(tick)
    }

    frameRef.current = requestAnimationFrame(tick)

    return () => {
      document.documentElement.removeEventListener("mouseenter", handleEnter)
      document.documentElement.removeEventListener("mouseleave", handleLeave)
      cancelAnimationFrame(frameRef.current)
      document.body.style.cursor = previousCursor
    }
  }, [isMounted, size])

  if (!isMounted) return null

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-white mix-blend-difference transition-opacity duration-300"
      style={{
        width: size,
        height: size,
        opacity: isVisible ? 1 : 0,
      }}
    />,
    document.body
  )
}

export default InvertedCursor
