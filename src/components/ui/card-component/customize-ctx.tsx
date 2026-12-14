"use client"

import { InlineSlider } from "@/components/ui/range-slider-inline"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { RotateCcw } from "lucide-react"
import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { Button } from "../button"

export interface SliderControl {
  type: "slider"
  label: string
  min: number
  max: number
  step?: number
  defaultValue: number
  format?: (value: number) => string
}

export interface SelectControl {
  type: "select"
  label: string
  defaultValue: string
  options: readonly (string | { label: string; value: string })[]
}

export interface SwitchControl {
  type: "switch"
  label: string
  defaultValue: boolean
}

export type Control = SliderControl | SelectControl | SwitchControl

type ControlValue<T extends Control> = T extends SliderControl
  ? number
  : T extends SwitchControl
    ? boolean
    : string

export type ControlValues<T extends Record<string, Control>> = {
  [K in keyof T]: ControlValue<T[K]>
}

interface RegisteredControl {
  key: string
  control: Control
}

type ControlState = string | number | boolean

interface Snapshot {
  values: Record<string, ControlState>
  controls: readonly RegisteredControl[]
}

interface CustomizeStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => Snapshot
  set: (key: string, value: ControlState) => void
  register: (key: string, control: Control) => void
  unregister: (key: string) => void
  reset: () => void
}

const SERVER_SNAPSHOT: Snapshot = { values: {}, controls: [] }

function createCustomizeStore(): CustomizeStore {
  const listeners = new Set<() => void>()
  const entries = new Map<string, { control: Control; count: number }>()
  let values: Snapshot["values"] = {}
  let controls: readonly RegisteredControl[] = []
  let snapshot = SERVER_SNAPSHOT

  function publish() {
    snapshot = { values, controls }
    for (const listener of listeners) listener()
  }

  return {
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    getSnapshot() {
      return snapshot
    },
    set(key, value) {
      if (Object.is(values[key], value)) return
      values = { ...values, [key]: value }
      publish()
    },
    register(key, control) {
      const existing = entries.get(key)
      if (existing) {
        existing.count += 1
        return
      }
      entries.set(key, { control, count: 1 })
      if (values[key] === undefined) {
        values = { ...values, [key]: control.defaultValue }
      }
      controls = [...entries].map(([entryKey, entry]) => ({
        key: entryKey,
        control: entry.control,
      }))
      publish()
    },
    unregister(key) {
      const existing = entries.get(key)
      if (!existing) return
      existing.count -= 1
      if (existing.count > 0) return
      entries.delete(key)
      controls = [...entries].map(([entryKey, entry]) => ({
        key: entryKey,
        control: entry.control,
      }))
      publish()
    },
    reset() {
      values = { ...SERVER_SNAPSHOT.values }
      controls = [...entries].map(([entryKey, entry]) => ({
        key: entryKey,
        control: entry.control,
      }))
      publish()
    },
  }
}

interface CustomizeContextValue {
  store: CustomizeStore
  name: string
  description: string
  tags: readonly string[]
  related: readonly string[]
  source?: string
}

const CustomizeContext = createContext<CustomizeContextValue | null>(null)

function subscribeNothing() {
  return () => {}
}

function getServerSnapshot() {
  return SERVER_SNAPSHOT
}

export function CustomizeProvider({
  children,
  name,
  description,
  tags,
  related,
  source,
}: {
  children: ReactNode
  name: string
  description: string
  tags: readonly string[]
  related: readonly string[]
  source?: string
}) {
  const [store] = useState(() => createCustomizeStore())
  const value = useMemo(
    () => ({ store, name, description, tags, related, source }),
    [store, name, description, tags, related, source]
  )

  return (
    <CustomizeContext.Provider value={value}>
      {children}
    </CustomizeContext.Provider>
  )
}

export function useCustomizeContext() {
  const context = useContext(CustomizeContext)
  if (!context) {
    throw new Error(
      "useCustomizeContext must be used within a CustomizeProvider"
    )
  }
  return context
}

/** Read live control values. Outside a card, returns each control's default. */
export function useControls<const T extends Record<string, Control>>(
  config: T
): ControlValues<T> {
  const store = useCustomizeContext().store
  const snapshot = useSyncExternalStore(
    store ? store.subscribe : subscribeNothing,
    store ? store.getSnapshot : getServerSnapshot,
    getServerSnapshot
  )

  useLayoutEffect(() => {
    if (!store) return
    for (const [key, control] of Object.entries(config)) {
      store.register(key, control)
    }
    return () => {
      for (const key of Object.keys(config)) store.unregister(key)
    }
  }, [store, config])

  const resolved = {} as ControlValues<T>
  for (const key of Object.keys(config) as Array<keyof T & string>) {
    const control = config[key]
    const stored = snapshot.values[key]
    if (control.type === "slider") {
      resolved[key] = (
        typeof stored === "number" ? stored : control.defaultValue
      ) as ControlValues<T>[typeof key]
    } else if (control.type === "switch") {
      resolved[key] = (
        typeof stored === "boolean" ? stored : control.defaultValue
      ) as ControlValues<T>[typeof key]
    } else {
      resolved[key] = (
        typeof stored === "string" ? stored : control.defaultValue
      ) as ControlValues<T>[typeof key]
    }
  }
  return resolved
}

function selectOptions(options: SelectControl["options"]) {
  return options.map((option) =>
    typeof option === "string" ? { label: option, value: option } : option
  )
}

function SelectRow({
  control,
  value,
  onValueChange,
}: {
  control: SelectControl
  value: string
  onValueChange: (value: string) => void
}) {
  const options = selectOptions(control.options)

  return (
    <Select
      modal={false}
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next != null) onValueChange(next)
      }}
    >
      <SelectTrigger
        aria-label={control.label}
        className="w-full rounded-lg border-0 bg-foreground/15 px-5 shadow-none"
      >
        <span className="text-sm font-medium">{control.label}</span>
        <SelectValue className="justify-end text-sm font-medium" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function SwitchRow({
  control,
  checked,
  onCheckedChange,
}: {
  control: SwitchControl
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <label className="flex h-10 items-center rounded-lg bg-muted px-5 text-sm font-medium">
      {control.label}
      <Switch
        className="ms-auto"
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
    </label>
  )
}

export function CustomizeFields() {
  const store = useContext(CustomizeContext)?.store
  const snapshot = useSyncExternalStore(
    store ? store.subscribe : subscribeNothing,
    store ? store.getSnapshot : getServerSnapshot,
    getServerSnapshot
  )

  if (!store || snapshot.controls.length === 0) return null

  return (
    <div className="relative flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-medium text-foreground">Customize</p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-[13px] text-foreground hover:bg-accent hover:text-accent-foreground"
          onClick={() => {
            store.reset()
          }}
        >
          Reset <RotateCcw className="size-3 text-foreground" />
        </Button>
      </div>
      {snapshot.controls.map(({ key, control }) => {
        const stored = snapshot.values[key]
        if (control.type === "slider") {
          return (
            <InlineSlider
              key={key}
              sound
              label={control.label}
              aria-label={control.label}
              min={control.min}
              max={control.max}
              step={control.step}
              value={typeof stored === "number" ? stored : control.defaultValue}
              onValueChange={(value) => store.set(key, value)}
              format={control.format ?? String}
            />
          )
        }
        if (control.type === "switch") {
          return (
            <SwitchRow
              key={key}
              control={control}
              checked={
                typeof stored === "boolean" ? stored : control.defaultValue
              }
              onCheckedChange={(checked) => store.set(key, checked)}
            />
          )
        }
        return (
          <SelectRow
            key={key}
            control={control}
            value={typeof stored === "string" ? stored : control.defaultValue}
            onValueChange={(value) => store.set(key, value)}
          />
        )
      })}
    </div>
  )
}
