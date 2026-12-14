"use client"

import { cn } from "@/lib/utils"
import { BaseUIEvent } from "@base-ui/react"
import { motion, useMotionValue, useSpring } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import { encode } from "qss"
import React from "react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card"

type LinkPreviewProps = {
  children: React.ReactNode
  url: string
  className?: string
  width?: number
  height?: number
  quality?: number
  layout?: string
  isStatic?: boolean
  imageSrc?: string | never
}

const LinkPreview = ({
  children,
  url,
  className,
  width = 200,
  height = 125,
  // quality = 50,
  // layout = 'fixed',
  isStatic = false,
  imageSrc = "",
}: LinkPreviewProps) => {
  let src
  if (!isStatic) {
    const params = encode({
      url,
      screenshot: true,
      meta: false,
      embed: "screenshot.url",
      colorScheme: "dark",
      "viewport.isMobile": true,
      "viewport.deviceScaleFactor": 1,
      "viewport.width": width * 3,
      "viewport.height": height * 3,
    })
    src = `https://api.microlink.io/?${params}`
  } else {
    src = imageSrc
  }
  const x = useMotionValue(0)
  const translateX = useSpring(x, { stiffness: 100, damping: 15 })
  const handleMouseMove = (
    event: BaseUIEvent<React.MouseEvent<HTMLAnchorElement, MouseEvent>>
  ) => {
    const targetRect = (event.target as HTMLElement).getBoundingClientRect()
    const eventOffsetX = event.clientX - targetRect.left
    const offsetFromCenter = (eventOffsetX - targetRect.width / 2) / 2 // Reduce the effect to make it subtle
    x.set(offsetFromCenter)
  }
  return (
    <HoverCard>
      <HoverCardTrigger
        className={cn(className)}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onMouseMove={handleMouseMove}
      >
        {children}
      </HoverCardTrigger>

      <HoverCardContent
        side="top"
        align="center"
        sideOffset={10}
        style={{
          background: "unset",
          boxShadow: "unset",
        }}
      >
        <motion.div
          style={{ x: translateX }}
          className="rounded-lg bg-accent-foreground p-1"
        >
          <Link href={url} target="_blank" rel="noopener noreferrer">
            <Image
              src={isStatic ? imageSrc : src}
              width={width}
              height={height}
              className="rounded-lgdd w-full"
              loading="lazy"
              alt="Link preview"
            />
          </Link>
        </motion.div>
      </HoverCardContent>
    </HoverCard>
  )
}
export default LinkPreview
