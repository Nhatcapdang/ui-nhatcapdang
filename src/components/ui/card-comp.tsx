"use client"

import { ArrowUpRight, RotateCcw } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Link from "next/link"
import { useState, useSyncExternalStore } from "react"
import { Button } from "./button"

const EASE = [0.22, 1, 0.36, 1] as const
const REVEAL = 52

const smooth =
  "[--r:32px] rounded-[var(--r)] supports-[corner-shape:squircle]:[corner-shape:squircle] supports-[corner-shape:squircle]:rounded-[calc(var(--r)*2)]"

function subscribeHoverNone(onStoreChange: () => void) {
  const query = window.matchMedia("(hover: none)")
  query.addEventListener("change", onStoreChange)
  return () => query.removeEventListener("change", onStoreChange)
}

function hoverNone() {
  return window.matchMedia("(hover: none)").matches
}

export default function CardComp({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()
  const alwaysRevealed = useSyncExternalStore(
    subscribeHoverNone,
    hoverNone,
    () => false
  )
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const revealed = alwaysRevealed || hovered || focused
  const transition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.3, ease: EASE }

  return (
    <div>
      <motion.article
        className="relative grid h-full [grid-template-areas:'tile']"
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          const next = event.relatedTarget
          if (next instanceof Node && event.currentTarget.contains(next)) return
          setFocused(false)
        }}
      >
        <motion.span
          aria-hidden
          className={`${smooth} bg-sidebar [grid-area:tile]`}
          initial={false}
          animate={{ marginBottom: revealed ? REVEAL : 0 }}
          transition={transition}
        />
        <div
          className={`${smooth} @container relative z-1 flex flex-col overflow-hidden pb-13 [grid-area:tile]`}
        >
          <div className="grid min-h-[min(125cqw,20rem)] w-full flex-1 place-items-center px-10 py-16 max-sm:place-items-center-safe max-sm:px-5">
            <div key={replayKey} className="max-w-full min-w-0">
              {children}
            </div>
          </div>
        </div>
        <motion.div
          className="relative z-2 flex h-13 items-center gap-2 self-end pl-2 [grid-area:tile]"
          initial={false}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={transition}
        >
          <Link
            href="/components/otp-code"
            className="flex min-w-0 flex-1 items-baseline gap-2 rounded-md text-[16px] outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="text-ink truncate font-medium">OTP code</span>
            <span className="text-ink-3 shrink-0">Type</span>
          </Link>
          <Button
            type="button"
            aria-label="Replay OTP code"
            onClick={() => setReplayKey((key) => key + 1)}
          >
            Replay
            <RotateCcw className="lucide lucide-rotate-ccw size-3.5" />
          </Button>
          <Link
            href="/components/otp-code"
            tabIndex={-1}
            aria-hidden="true"
            className="text-ink grid size-8 shrink-0 place-items-center rounded-full bg-sidebar transition-[background-color,color] duration-200 hover:bg-accent hover:text-accent-foreground"
          >
            <ArrowUpRight className="lucide lucide-arrow-up-right size-4" />
          </Link>
        </motion.div>
      </motion.article>
    </div>
  )
}
