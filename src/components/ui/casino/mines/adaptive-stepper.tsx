"use client"

import { EASE_OUT, SPRING_PRESS } from "@/lib/ease"
import { mergeRefs } from "@/lib/merge-refs"
import { cn } from "@/lib/utils"
import { Minus, Plus } from "lucide-react"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react"
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react"

/** English defaults. Override per instance with `labels`. */
export const adaptiveStepperMessages = {
  label: "Quantity",
  summary: "{label}. Current value: {value}",
  decrease: "Decrease value",
  increase: "Increase value",
}

export type AdaptiveStepperMessages = typeof adaptiveStepperMessages

type StepDirection = -1 | 0 | 1

type AdaptiveStepperContextValue = {
  value: number
  valueText: string
  direction: StepDirection
  atMin: boolean
  atMax: boolean
  disabled: boolean
  reduce: boolean
  t: (
    key: keyof AdaptiveStepperMessages & string,
    values?: Record<string, string | number>
  ) => string
  decrement: (restoreFocus: boolean) => void
  increment: (restoreFocus: boolean) => void
  decrementRef: React.MutableRefObject<HTMLButtonElement | null>
  incrementRef: React.MutableRefObject<HTMLButtonElement | null>
}

const AdaptiveStepperContext =
  createContext<AdaptiveStepperContextValue | null>(null)

function useAdaptiveStepperContext(component: string) {
  const context = useContext(AdaptiveStepperContext)
  if (!context) {
    throw new Error(`${component} must be used within <AdaptiveStepper>`)
  }
  return context
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function cleanNumber(value: number) {
  return Number(value.toFixed(10))
}

function nextStep(
  value: number,
  direction: -1 | 1,
  min: number,
  max: number,
  step: number
) {
  if (direction === 1) {
    const nextIndex = Math.floor((value - min) / step + 1e-10) + 1
    return cleanNumber(Math.min(max, min + nextIndex * step))
  }

  const previousIndex = Math.ceil((value - min) / step - 1e-10) - 1
  return cleanNumber(Math.max(min, min + previousIndex * step))
}

export interface AdaptiveStepperProps {
  children: ReactNode
  /** The current value, for controlled use. */
  value?: number
  /** The initial value when uncontrolled. Default: 0 */
  defaultValue?: number
  /** Called with the new value when a button steps it. */
  onValueChange?: (value: number) => void
  /** Lowest allowed value. Default: 0 */
  min?: number
  /** Highest allowed value. Default: 10 */
  max?: number
  /** Amount each press adds or removes. Default: 1 */
  step?: number
  /** Disables both buttons. Default: false */
  disabled?: boolean
  /** Form field name. Renders a hidden input carrying the value. */
  name?: string
  /** Formats the value read to screen readers. Defaults to the number as text. */
  formatValueText?: (value: number) => string
  /** Classes merged onto the root fieldset. */
  className?: string
  /** Accessible name for the stepper. Default: "Quantity" */
  "aria-label"?: string
  /** Override any built-in string. `{label}` and `{value}` fill `summary`. */
  labels?: Partial<AdaptiveStepperMessages>
}

export function AdaptiveStepper({
  children,
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 10,
  step = 1,
  disabled = false,
  name,
  formatValueText,
  className,
  "aria-label": ariaLabelProp,
  labels,
}: AdaptiveStepperProps) {
  const t = (
    key: keyof AdaptiveStepperMessages,
    values?: Record<string, string | number>
  ) =>
    formatStepperMessage(
      labels?.[key] ?? adaptiveStepperMessages[key],
      values
    )
  const ariaLabel = ariaLabelProp ?? t("label")
  const reduce = useReducedMotion() ?? false
  const decrementRef = useRef<HTMLButtonElement>(null)
  const incrementRef = useRef<HTMLButtonElement>(null)
  const lower = Number.isFinite(min) ? min : 0
  const suppliedMax = Number.isFinite(max) ? max : lower
  const upper = suppliedMax > lower ? suppliedMax : lower
  const stride = Number.isFinite(step) && step > 0 ? step : 1
  const [internalValue, setInternalValue] = useState(() =>
    clamp(Number.isFinite(defaultValue) ? defaultValue : lower, lower, upper)
  )
  const controlled = controlledValue !== undefined
  const suppliedValue = controlled ? controlledValue : internalValue
  const currentValue = clamp(
    Number.isFinite(suppliedValue) ? suppliedValue : lower,
    lower,
    upper
  )
  const [snapshot, setSnapshot] = useState({
    value: currentValue,
    direction: 0 as StepDirection,
  })
  if (currentValue !== snapshot.value) {
    setSnapshot({
      value: currentValue,
      direction: currentValue > snapshot.value ? 1 : -1,
    })
  }
  const direction = snapshot.direction

  const commit = useCallback(
    (nextValue: number, restoreFocus: boolean) => {
      const next = clamp(cleanNumber(nextValue), lower, upper)
      if (next === currentValue) return
      if (!controlled) setInternalValue(next)
      onValueChange?.(next)

      if (!restoreFocus) return
      requestAnimationFrame(() => {
        if (next === upper && currentValue === upper) {
          decrementRef.current?.focus()
        } else if (next === lower && currentValue === lower) {
          incrementRef.current?.focus()
        }
      })
    },
    [controlled, currentValue, lower, onValueChange, upper]
  )

  const decrement = useCallback(
    (restoreFocus: boolean) => {
      if (disabled || currentValue <= lower) return
      commit(nextStep(currentValue, -1, lower, upper, stride), restoreFocus)
    },
    [commit, currentValue, disabled, lower, stride, upper]
  )

  const increment = useCallback(
    (restoreFocus: boolean) => {
      if (disabled || currentValue >= upper) return
      commit(nextStep(currentValue, 1, lower, upper, stride), restoreFocus)
    },
    [commit, currentValue, disabled, lower, stride, upper]
  )

  const valueText =
    formatValueText?.(currentValue) ?? String(currentValue)
  const context = useMemo<AdaptiveStepperContextValue>(
    () => ({
      value: currentValue,
      valueText,
      direction,
      atMin: currentValue <= lower,
      atMax: currentValue >= upper,
      disabled,
      reduce,
      t,
      decrement,
      increment,
      decrementRef,
      incrementRef,
    }),
    [
      currentValue,
      decrement,
      direction,
      disabled,
      increment,
      lower,
      reduce,
      t,
      upper,
      valueText,
    ]
  )

  return (
    <AdaptiveStepperContext.Provider value={context}>
      <fieldset
        disabled={disabled}
        className={cn(
          "relative isolate m-0 flex h-12 w-54 items-center justify-center border-0 p-0",
          className
        )}
      >
        <legend className="sr-only">
          {t("summary", { label: ariaLabel, value: valueText })}
        </legend>

        {children}
        {name ? <input type="hidden" name={name} value={currentValue} /> : null}
      </fieldset>
    </AdaptiveStepperContext.Provider>
  )
}

export interface AdaptiveStepperActionProps extends Omit<
  HTMLMotionProps<"button">,
  "children" | "onClick"
> {
  children?: ReactNode
  /** Called on click before the step. Call `preventDefault()` to skip the step. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Ref to the underlying button element. */
  ref?: Ref<HTMLButtonElement>
}

function StepperAction({
  direction,
  children,
  className,
  onClick,
  ref,
  style,
  tabIndex,
  "aria-label": ariaLabel,
  ...props
}: AdaptiveStepperActionProps & { direction: -1 | 1 }) {
  const context = useAdaptiveStepperContext("AdaptiveStepper action")
  const hidden = direction === -1 ? context.atMin : context.atMax
  const actionRef =
    direction === -1 ? context.decrementRef : context.incrementRef
  const label =
    ariaLabel ?? context.t(direction === -1 ? "decrease" : "increase")
  const action = direction === -1 ? context.decrement : context.increment

  return (
    <motion.button
      {...props}
      ref={mergeRefs(ref, actionRef)}
      type="button"
      aria-label={label}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : tabIndex}
      disabled={context.disabled || hidden}
      whileTap={
        context.reduce || context.disabled || hidden
          ? undefined
          : { scale: 0.94 }
      }
      transition={context.reduce ? { duration: 0 } : SPRING_PRESS}
      style={style}
      className={cn(
        "grid size-full place-items-center rounded-full border border-transparent bg-transparent bg-clip-padding text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none",
        hidden && "hover:bg-transparent",
        context.disabled && "opacity-50",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) action(event.detail === 0)
      }}
    >
      <motion.span
        aria-hidden="true"
        initial={{
          filter: hidden ? "blur(2px)" : "blur(0px)",
        }}
        animate={{
          filter: hidden ? "blur(2px)" : "blur(0px)",
        }}
        transition={{ duration: context.reduce ? 0 : 0.15, ease: EASE_OUT }}
      >
        {children ??
          (direction === -1 ? (
            <Minus className="size-5" strokeWidth={2.5} />
          ) : (
            <Plus className="size-5" strokeWidth={2.5} />
          ))}
      </motion.span>
    </motion.button>
  )
}

export function AdaptiveStepperDecrement(props: AdaptiveStepperActionProps) {
  return <StepperAction {...props} direction={-1} />
}

export interface AdaptiveStepperValueProps extends Omit<
  HTMLMotionProps<"output">,
  "children"
> {
  children?: ReactNode | ((value: number) => ReactNode)
}

export function AdaptiveStepperValue({
  children,
  className,
  style,
  ...props
}: AdaptiveStepperValueProps) {
  const context = useAdaptiveStepperContext("AdaptiveStepperValue")
  const displayValue =
    typeof children === "function" ? children(context.value) : children
  const renderedValue = displayValue ?? context.value
  const canRoll =
    typeof renderedValue === "number" || typeof renderedValue === "string"
  const distance = context.reduce || !canRoll ? 0 : context.direction * 32
  const enterFrom = `translateY(${distance}%)`
  const exitTo = `translateY(${-distance}%)`

  return (
    <motion.output
      {...props}
      aria-live="polite"
      aria-atomic="true"
      style={style}
      className={cn(
        "flex size-full min-w-0 items-center justify-center overflow-hidden border border-transparent bg-transparent bg-clip-padding px-4 text-lg font-medium text-foreground tabular-nums",
        className
      )}
    >
      <span className="sr-only">{context.valueText}</span>
      <span
        aria-hidden="true"
        className="relative grid min-h-[1.1em] min-w-[1ch] place-items-center overflow-hidden leading-none"
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={context.value}
            initial={{
              opacity: context.reduce ? 1 : 0.35,
              filter: context.reduce ? "blur(0px)" : "blur(2px)",
              transform: enterFrom,
            }}
            animate={{
              opacity: 1,
              filter: "blur(0px)",
              transform: "translateY(0%)",
            }}
            exit={{
              opacity: context.reduce ? 1 : 0,
              filter: context.reduce ? "blur(0px)" : "blur(2px)",
              transform: exitTo,
              transition: {
                duration: context.reduce ? 0 : 0.12,
                ease: EASE_OUT,
              },
            }}
            transition={{
              duration: context.reduce ? 0 : 0.18,
              ease: EASE_OUT,
            }}
            className="col-start-1 row-start-1 will-change-[transform,filter,opacity]"
          >
            {renderedValue}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.output>
  )
}

export function AdaptiveStepperIncrement(props: AdaptiveStepperActionProps) {
  return <StepperAction {...props} direction={1} />
}

function formatStepperMessage(
  template: string,
  values?: Record<string, string | number>
) {
  if (!values) return template
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = values[name]
    return value === undefined ? match : String(value)
  })
}
