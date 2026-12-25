"use client"

import { useReducedMotion } from "@mantine/hooks"
import { cva, type VariantProps } from "class-variance-authority"
import { CreditCardIcon, NfcIcon } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react"
import {
  useState,
  type ComponentProps,
  type PointerEvent,
  type ReactNode,
} from "react"

import { cn } from "cn"
import { useSound } from "@/lib/sound"
import { pressSound } from "@/lib/sounds/press"

const creditCardVariants = cva(
  [
    "absolute top-0 left-0 flex origin-top-left flex-col justify-between overflow-hidden rounded-2xl p-4",
    "before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:mask-linear-135 before:mask-linear-to-white/20 before:ring-1 before:ring-inset",
    "[&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0",
  ],
  {
    variants: {
      type: {
        transparent:
          "bg-foreground/5 bg-linear-to-br from-foreground/10 to-transparent backdrop-blur-[6px] before:ring-foreground/15 dark:bg-black/10 dark:from-white/30 dark:before:ring-white/30 [&_[data-slot=credit-card-company]]:text-foreground dark:[&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-foreground dark:[&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-foreground dark:[&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-foreground dark:[&_[data-slot=credit-card-paypass]]:text-white",
        "transparent-gradient":
          "bg-foreground/5 bg-linear-to-br from-foreground/10 to-transparent backdrop-blur-[6px] before:ring-foreground/15 dark:bg-black/10 dark:from-white/30 dark:before:ring-white/30 [&_[data-slot=credit-card-company]]:text-foreground dark:[&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-foreground dark:[&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-foreground dark:[&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-foreground dark:[&_[data-slot=credit-card-paypass]]:text-white",
        "brand-dark":
          "bg-linear-to-tr from-primary to-chart-4 before:ring-primary-foreground/30 [&_[data-slot=credit-card-company]]:text-primary-foreground [&_[data-slot=credit-card-footer]]:text-primary-foreground [&_[data-slot=credit-card-network]]:text-primary-foreground [&_[data-slot=credit-card-paypass]]:text-primary-foreground",
        "brand-light":
          "bg-primary/15 before:ring-foreground/10 dark:bg-primary/25 dark:before:ring-white/15 [&_[data-slot=credit-card-company]]:text-foreground [&_[data-slot=credit-card-footer]]:text-foreground [&_[data-slot=credit-card-network]]:text-primary [&_[data-slot=credit-card-paypass]]:text-muted-foreground",
        "gray-dark":
          "bg-linear-to-tr from-neutral-900 to-neutral-700 before:ring-white/30 dark:from-neutral-800 dark:to-neutral-600 [&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-white",
        "gray-light":
          "bg-muted before:ring-foreground/10 dark:bg-muted dark:before:ring-white/15 [&_[data-slot=credit-card-company]]:text-foreground [&_[data-slot=credit-card-footer]]:text-foreground [&_[data-slot=credit-card-network]]:text-foreground [&_[data-slot=credit-card-paypass]]:text-muted-foreground",
        "transparent-strip":
          "bg-linear-to-br from-foreground/10 to-transparent backdrop-blur-[6px] before:ring-foreground/15 dark:from-white/30 dark:before:ring-white/30 [&_[data-slot=credit-card-company]]:text-foreground dark:[&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-foreground dark:[&_[data-slot=credit-card-paypass]]:text-white",
        "gray-strip":
          "bg-muted before:ring-foreground/10 dark:before:ring-white/15 [&_[data-slot=credit-card-company]]:text-foreground [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-muted-foreground",
        "gradient-strip":
          "bg-linear-to-b from-chart-3 to-chart-5 before:ring-white/30 dark:from-chart-2 dark:to-chart-4 [&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-white",
        "salmon-strip":
          "bg-primary/20 before:ring-foreground/10 dark:bg-primary/30 dark:before:ring-white/15 [&_[data-slot=credit-card-company]]:text-foreground [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-muted-foreground",
        "gray-strip-vertical":
          "bg-linear-to-br from-foreground/10 to-transparent before:ring-foreground/15 dark:from-white/30 dark:before:ring-white/30 [&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-muted-foreground dark:[&_[data-slot=credit-card-paypass]]:text-neutral-400",
        "gradient-strip-vertical":
          "bg-linear-to-b from-chart-2 to-chart-4 before:ring-white/30 dark:from-chart-1 dark:to-primary [&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-white",
        "salmon-strip-vertical":
          "bg-primary/20 before:ring-foreground/10 dark:bg-primary/35 dark:before:ring-white/15 [&_[data-slot=credit-card-company]]:text-white [&_[data-slot=credit-card-footer]]:text-white [&_[data-slot=credit-card-network]]:text-foreground dark:[&_[data-slot=credit-card-network]]:text-white [&_[data-slot=credit-card-paypass]]:text-muted-foreground dark:[&_[data-slot=credit-card-paypass]]:text-white",
      },
    },
    defaultVariants: {
      type: "brand-dark",
    },
  }
)

const ORIGINAL_WIDTH = 316
const ORIGINAL_HEIGHT = 190

function calculateScale(
  desiredWidth: number,
  originalWidth: number,
  originalHeight: number
) {
  const scale = desiredWidth / originalWidth

  return {
    scale: scale.toFixed(4),
    scaledWidth: (originalWidth * scale).toFixed(2),
    scaledHeight: (originalHeight * scale).toFixed(2),
  }
}

function CreditCardDecorations({
  type,
}: {
  type: VariantProps<typeof creditCardVariants>["type"]
}) {
  return (
    <>
      {type?.endsWith("-strip") && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-1/2 bg-neutral-800 dark:bg-neutral-950" />
      )}
      {type?.endsWith("-strip-vertical") && (
        <div className="pointer-events-none absolute inset-y-0 right-22 left-0 z-0 bg-neutral-800 dark:bg-neutral-950" />
      )}
      {type === "transparent-gradient" && (
        <div className="absolute -top-4 -left-4 grid grid-cols-2 blur-3xl">
          <div className="size-20 rounded-tl-full bg-primary opacity-30 mix-blend-normal" />
          <div className="size-20 rounded-tr-full bg-chart-2 opacity-50 mix-blend-normal" />
          <div className="size-20 rounded-bl-full bg-chart-4 opacity-30 mix-blend-normal" />
          <div className="size-20 rounded-br-full bg-chart-1 opacity-30 mix-blend-normal" />
        </div>
      )}
    </>
  )
}

function CreditCardFront({
  type,
  company,
  cardNumber,
  cardHolder,
  cardExpiration,
  scale,
}: {
  type: VariantProps<typeof creditCardVariants>["type"]
  company: string
  cardNumber: string
  cardHolder: string
  cardExpiration: string
  scale: string | number
}) {
  return (
    <div
      style={{
        transform: `scale(${scale})`,
        width: `${ORIGINAL_WIDTH}px`,
        height: `${ORIGINAL_HEIGHT}px`,
      }}
      className={creditCardVariants({ type })}
    >
      <CreditCardDecorations type={type} />

      <div className="relative flex items-start justify-between px-1 pt-1">
        <div
          data-slot="credit-card-company"
          className="text-md leading-[normal] font-semibold"
        >
          {company}
        </div>
        <NfcIcon aria-hidden="true" data-slot="credit-card-paypass" />
      </div>

      <div className="relative flex items-end justify-between gap-3">
        <div
          data-slot="credit-card-footer"
          className="flex min-w-0 flex-col gap-2"
        >
          <div className="flex items-end gap-1">
            <p
              style={{
                wordBreak: "break-word",
              }}
              className="text-xs leading-snug font-semibold tracking-[0.6px] uppercase"
            >
              {cardHolder}
            </p>
            <p className="ml-auto text-right text-xs leading-[normal] font-semibold tracking-[0.6px] tabular-nums">
              {cardExpiration}
            </p>
          </div>
          <div className="text-md leading-[normal] font-semibold tracking-[1px] tabular-nums">
            {cardNumber}
            <span className="pointer-events-none invisible inline-block w-0 max-w-0 opacity-0">
              1
            </span>
          </div>
        </div>

        <CreditCardIcon aria-hidden="true" data-slot="credit-card-network" />
      </div>
    </div>
  )
}

function CreditCardBack({
  type,
  company,
  cvv,
  scale,
}: {
  type: VariantProps<typeof creditCardVariants>["type"]
  company: string
  cvv: string
  scale: string | number
}) {
  return (
    <div
      style={{
        transform: `scale(${scale})`,
        width: `${ORIGINAL_WIDTH}px`,
        height: `${ORIGINAL_HEIGHT}px`,
      }}
      className={cn(creditCardVariants({ type }), "justify-start gap-4 p-0")}
    >
      <CreditCardDecorations type={type} />
      <div className="relative mt-5 h-10 w-full bg-neutral-950" />
      <div className="relative mx-4 flex items-center gap-3">
        <div className="h-9 flex-1 rounded-sm bg-white/90" />
        <div className="rounded-sm bg-white px-2 py-1 text-xs font-semibold tracking-[1px] text-neutral-900 tabular-nums">
          {cvv}
        </div>
      </div>
      <div
        data-slot="credit-card-company"
        className="relative mt-auto px-5 pb-4 text-xs font-semibold"
      >
        {company}
      </div>
    </div>
  )
}

function CreditCard({
  className,
  type = "brand-dark",
  company = "Untitled.",
  cardNumber = "1234 1234 1234 1234",
  cardHolder = "OLIVIA RHYE",
  cardExpiration = "06/28",
  cvv = "123",
  width,
  flipped,
  defaultFlipped = false,
  onFlippedChange,
  tilt = 10,
  sound = true,
  ...props
}: ComponentProps<"div"> &
  VariantProps<typeof creditCardVariants> & {
    company?: string
    cardNumber?: string
    cardHolder?: string
    cardExpiration?: string
    cvv?: string
    width?: number
    flipped?: boolean
    defaultFlipped?: boolean
    onFlippedChange?: (flipped: boolean) => void
    tilt?: number
    sound?: boolean
  }) {
  const reduced = useReducedMotion()
  const playFlip = useSound(pressSound, { enabled: sound })
  const [localFlipped, setLocalFlipped] = useState(defaultFlipped)
  const isFlipped = flipped ?? localFlipped
  const rotateX = useSpring(0, { stiffness: 260, damping: 24 })
  const rotateY = useSpring(0, { stiffness: 260, damping: 24 })
  const sheenX = useMotionValue(50)
  const sheenY = useMotionValue(30)
  const sheen = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.62), rgba(255,255,255,0.16) 28%, transparent 64%)`

  const { scale, scaledWidth, scaledHeight } = width
    ? calculateScale(width, ORIGINAL_WIDTH, ORIGINAL_HEIGHT)
    : {
        scale: 1,
        scaledWidth: ORIGINAL_WIDTH,
        scaledHeight: ORIGINAL_HEIGHT,
      }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    props.onPointerMove?.(event)
    if (reduced || event.defaultPrevented || event.pointerType === "touch")
      return

    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    rotateX.set((0.5 - py) * 1.8 * tilt)
    rotateY.set((px - 0.5) * 2 * tilt)
    sheenX.set(px * 100)
    sheenY.set(py * 100)
  }

  function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
    props.onPointerLeave?.(event)
    rotateX.set(0)
    rotateY.set(0)
    sheenX.set(50)
    sheenY.set(30)
  }

  function handleFlip() {
    const nextFlipped = !isFlipped
    playFlip({ volume: 0.65 })
    if (flipped === undefined) setLocalFlipped(nextFlipped)
    onFlippedChange?.(nextFlipped)
  }

  const faces: ReactNode[] = [
    <CreditCardFront
      key="front"
      type={type}
      company={company}
      cardNumber={cardNumber}
      cardHolder={cardHolder}
      cardExpiration={cardExpiration}
      scale={scale}
    />,
    <CreditCardBack
      key="back"
      type={type}
      company={company}
      cvv={cvv}
      scale={scale}
    />,
  ]

  return (
    <div
      style={{
        width: `${scaledWidth}px`,
        height: `${scaledHeight}px`,
      }}
      className="relative flex"
    >
      <div
        data-slot="credit-card"
        className={cn(
          "relative size-full rounded-2xl [perspective:1000px]",
          className
        )}
        {...props}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          className="size-full rounded-[inherit] [transform-style:preserve-3d]"
          style={reduced ? undefined : { rotateX, rotateY }}
        >
          <motion.div
            initial={false}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={
              reduced
                ? { duration: 0 }
                : { type: "spring", stiffness: 220, damping: 24 }
            }
            className="relative size-full rounded-[inherit] [transform-style:preserve-3d]"
          >
            {faces.map((face, index) => (
              <div
                key={index}
                aria-hidden={isFlipped !== !!index}
                inert={isFlipped !== !!index}
                className="absolute inset-0 overflow-hidden rounded-[inherit] [backface-visibility:hidden]"
                style={{
                  transform: index
                    ? "rotateY(180deg) translateZ(1px)"
                    : "translateZ(1px)",
                }}
              >
                {face}
                {!reduced && (
                  <motion.div
                    aria-hidden
                    style={{ background: sheen }}
                    className="pointer-events-none absolute inset-0 mix-blend-overlay"
                  />
                )}
              </div>
            ))}
          </motion.div>
        </motion.div>
        <button
          type="button"
          aria-label={isFlipped ? "Show card front" : "Show card back"}
          aria-pressed={isFlipped}
          className="absolute inset-0 size-full cursor-pointer rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring"
          onClick={handleFlip}
        />
      </div>
    </div>
  )
}

export { CreditCard, creditCardVariants }
