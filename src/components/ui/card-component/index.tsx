"use client"

import { localePath } from "@/lib/examples"
import { cn } from "@/lib/utils"
import DynamicLink from "fumadocs-core/dynamic-link"
import { RotateCcw } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import dynamic from "next/dynamic"
import Link from "next/link"
import { useParams, usePathname } from "next/navigation"
import { Suspense, useState, useSyncExternalStore } from "react"
import { Button } from "../button"
import { Skeleton } from "../skeleton"
import { useCustomizeContext } from "./customize-ctx"
import { OpenFullPageButton } from "./open-full-page-button"
const CardPreviewDialog = dynamic(() => import("./card-preview-dialog"))

const EASE = [0.22, 1, 0.36, 1] as const
const REVEAL = 52

const smooth =
  "[--r:16px] rounded-[var(--r)] supports-[corner-shape:squircle]:[corner-shape:squircle] supports-[corner-shape:squircle]:rounded-[calc(var(--r)*2)]"

function subscribeHoverNone(onStoreChange: () => void) {
  const query = window.matchMedia("(hover: none)")
  query.addEventListener("change", onStoreChange)
  return () => query.removeEventListener("change", onStoreChange)
}

function hoverNone() {
  return window.matchMedia("(hover: none)").matches
}

export default function CardComponent({
  children,
  hiddenLink = false,
  className,
}: {
  children: React.ReactNode
  hiddenLink?: boolean
  className?: string
}) {
  const { name, store, href } = useCustomizeContext()
  const { lang } = useParams<{ lang: string }>()
  const pathname = usePathname()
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
    <div className={cn("h-full", className)}>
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
          className={`${smooth} @container z-1 flex flex-col overflow-hidden [grid-area:tile]`}
        >
          {/* max-h-[min(125cqw,20rem)] */}
          <div className="grid w-full flex-1 place-items-center max-sm:place-items-center-safe max-sm:px-5">
            <div
              key={replayKey}
              className="not-prose relative flex h-full min-h-(--preview-min-height) w-full max-w-full min-w-0 items-center justify-center overflow-hidden pb-13 [--preview-min-height:calc(min(125cqw,20rem)+3.25rem)] has-data-[slot=popover-form]:[--preview-min-height:calc(28.5rem+3.25rem)]"
              data-slot="preview"
            >
              <Suspense
                fallback={
                  <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
                }
              >
                {children}
              </Suspense>
            </div>
          </div>
        </div>
        <motion.div
          className="relative z-2 flex h-13 items-center justify-between gap-2 self-end pl-2 [grid-area:tile]"
          initial={false}
          animate={{ opacity: revealed ? 1 : 0 }}
          transition={transition}
        >
          <DynamicLink
            href={href}
            className={cn(
              "flex min-w-0 flex-1 items-baseline gap-2 text-[16px] outline-none focus-visible:ring-2 focus-visible:ring-accent",
              { invisible: hiddenLink }
            )}
          >
            <span className="text-ink truncate font-medium">{name}</span>
          </DynamicLink>
          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              aria-label={`Replay ${name}`}
              onClick={() => {
                setReplayKey((key) => key + 1)
                store.reset()
              }}
            >
              Replay
              <RotateCcw className="lucide lucide-rotate-ccw size-3.5" />
            </Button>
            <OpenFullPageButton className="rounded-full" />
            <CardPreviewDialog>{children}</CardPreviewDialog>
          </div>
        </motion.div>
      </motion.article>
    </div>
  )
}
