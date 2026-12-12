"use client"

import {
  ArrowUpRight,
  Bug,
  Copy,
  Download,
  MessageSquare,
  RotateCcw,
  XIcon,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Link from "next/link"
import { useState, useSyncExternalStore } from "react"
import { Button } from "./button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "./dialog"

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

const TAGS = ["Buttons", "Drag", "Motion"]
const RELATED = [
  "Download button",
  "Receipt button",
  "Fuse button",
  "Magnetic button",
]

function PlaceholderSlider({
  label,
  value,
  thumb,
}: {
  label: string
  value: string
  thumb: string
}) {
  return (
    <div className="flex h-9 items-center gap-3 rounded-full bg-[#e6e4df] px-3 text-[13px] text-[#242423]">
      <span className="shrink-0 font-medium">{label}</span>
      <span className="relative h-1 flex-1 rounded-full bg-black/10">
        <span
          className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.18)]"
          style={{ left: thumb }}
        />
      </span>
      <span className="w-8 shrink-0 text-right text-[#8b877d] tabular-nums">
        {value}
      </span>
    </div>
  )
}

function CardPreviewDialog({ children }: { children: React.ReactNode }) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label="Open component"
        className="text-ink grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-sidebar transition-[background-color,color] duration-200 outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowUpRight className="size-4" />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex h-[min(860px,calc(100dvh-2rem))] w-[min(1120px,calc(100%-2rem))] max-w-none flex-col gap-0 overflow-hidden rounded-[28px] bg-[#f4f4f4] p-0 text-base ring-0 sm:max-w-none"
      >
        <div className="relative flex min-h-0 flex-1 flex-col">
          <DialogClose
            render={
              <button
                type="button"
                aria-label="Close"
                className="absolute top-4 right-4 z-10 grid size-9 cursor-pointer place-items-center rounded-full text-[#242423] outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-accent"
              />
            }
          >
            <XIcon className="size-4" />
          </DialogClose>

          <div className="relative min-h-0 flex-1">
            <div className="pointer-events-none absolute inset-0 grid place-items-center px-8">
              <div className="pointer-events-auto max-w-full min-w-0">
                {children}
              </div>
            </div>

            <div className="absolute top-6 left-6 flex w-[240px] flex-col gap-4">
              <div className="flex flex-col gap-2">
                <DialogTitle className="text-[18px] font-semibold tracking-tight text-[#161513]">
                  Slide commit
                </DialogTitle>
                <div className="flex flex-wrap gap-1.5">
                  {TAGS.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-2.5 py-0.5 text-[12px] text-[#57544d]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <DialogDescription className="text-[13px] leading-snug text-[#57544d]">
                  Slide to confirm: drag the handle past the line and it commits
                  with a spinner and a green check; let go early and it springs
                  home.
                </DialogDescription>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-medium text-[#161513]">
                  Customize
                </p>
                <PlaceholderSlider label="Threshold" value="0.82" thumb="78%" />
                <PlaceholderSlider
                  label="Reset after"
                  value="2.4s"
                  thumb="46%"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-6 pt-2 pb-5">
            <div className="w-[250px]">
              <div className="mb-2 flex items-baseline justify-between">
                <p className="text-[13px] font-medium text-[#161513]">
                  More buttons
                </p>
                <button
                  type="button"
                  className="cursor-pointer text-[13px] text-[#8b877d] hover:text-[#161513]"
                >
                  See all
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {RELATED.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[13px] text-[#242423]"
                  >
                    {name}
                    <ArrowUpRight className="size-3 text-[#8b877d]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <button
                type="button"
                aria-pressed="true"
                className="cursor-pointer rounded-full bg-[#f4f4f4] px-3 py-1.5 text-[13px] font-medium text-[#161513]"
              >
                Preview
              </button>
              <button
                type="button"
                className="cursor-pointer rounded-full px-3 py-1.5 text-[13px] text-[#8b877d] hover:text-[#161513]"
              >
                Source
              </button>
              <span className="mx-1 h-4 w-px bg-black/10" />
              {(
                [
                  [MessageSquare, "Feedback"],
                  [Copy, "Copy"],
                  [Download, "Download"],
                  [Bug, "Report a bug"],
                ] as const
              ).map(([Icon, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  className="grid size-8 cursor-pointer place-items-center rounded-full text-[#57544d] hover:bg-[#f4f4f4] hover:text-[#161513]"
                >
                  <Icon className="size-3.5" />
                </button>
              ))}
              <button
                type="button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161513] px-3 py-1.5 text-[13px] font-medium text-white"
              >
                <Copy className="size-3.5" />
                Copy prompt
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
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
          <CardPreviewDialog>{children}</CardPreviewDialog>
        </motion.div>
      </motion.article>
    </div>
  )
}
