"use client"

import { Fade } from "@animate-ui/react/primitives/effects/fade"
import {
  Slide,
  type SlideDirection,
} from "@animate-ui/react/primitives/effects/slide"
import { useMounted } from "@mantine/hooks"
import type { ReactNode } from "react"

function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  offset = 28,
}: {
  children: ReactNode
  className?: string
  delay?: number
  direction?: SlideDirection
  offset?: number
}) {
  const mounted = useMounted()

  if (!mounted) {
    return <div className={className}>{children}</div>
  }

  return (
    <Slide
      className={className}
      delay={delay}
      direction={direction}
      inView
      inViewOnce
      offset={offset}
    >
      {children}
    </Slide>
  )
}

function RevealFade({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const mounted = useMounted()

  if (!mounted) {
    return <div className={className}>{children}</div>
  }

  return (
    <Fade className={className} delay={delay} inView inViewOnce>
      {children}
    </Fade>
  )
}
