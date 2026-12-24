"use client"

import {
  ColorPicker,
  ColorPickerAlphaSlider,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormatSelect,
  ColorPickerHueSlider,
  ColorPickerInput,
  ColorPickerSwatch,
  ColorPickerTrigger,
} from "@/components/ui/color-picker"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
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

export interface InputControl {
  type: "input"
  label: string
  defaultValue: string
  placeholder?: string
}

export interface ColorControl {
  type: "color"
  label: string
  defaultValue: string
  presets?: readonly string[]
}

export type Control =
  SliderControl | SelectControl | SwitchControl | InputControl | ColorControl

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
  source?: readonly string[]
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
  source?: readonly string[]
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
  const { store } = useCustomizeContext()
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
        className="w-full rounded-lg border-0 bg-foreground/15 px-5 capitalize shadow-none"
      >
        <span className="text-sm font-medium">{control.label}</span>
        <SelectValue className="justify-end text-sm font-medium" />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            className="capitalize"
          >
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
    <label className="flex h-10 items-center rounded-lg bg-foreground/15 px-5 text-sm font-medium">
      {control.label}
      <Switch
        className="ms-auto"
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
    </label>
  )
}

function InputRow({
  control,
  value,
  onValueChange,
}: {
  control: InputControl
  value: string
  onValueChange: (value: string) => void
}) {
  return (
    <InputGroup className="h-10 rounded-lg border-0 bg-foreground/15 shadow-none">
      <InputGroupInput
        type="text"
        aria-label={control.label}
        placeholder={control.placeholder}
        value={value}
        onChange={(event) => onValueChange(event.currentTarget.value)}
        className="h-10 pe-5 text-end text-sm font-medium"
      />
      <InputGroupAddon
        align="inline-start"
        className="ps-5 text-sm font-medium text-foreground"
      >
        {control.label}
      </InputGroupAddon>
    </InputGroup>
  )
}

const colorPresets = [
  "#18181b",
  "#71717a",
  "#ffffff",
  "#ef4444",
  "#f97316",
  "#eab308",
  "#269a5a",
  "#2563eb",
  "#7c3aed",
  "#db2777",
] as const

function ColorRow({
  control,
  value,
  onValueChange,
}: {
  control: ColorControl
  value: string
  onValueChange: (value: string) => void
}) {
  const presets = control.presets ?? colorPresets
  const selected = value.trim().toLowerCase()

  return (
    <div className="flex h-10 items-center rounded-lg bg-foreground/15 px-5 text-sm font-medium">
      <span>{control.label}</span>
      <ColorPicker
        modal={false}
        value={value}
        onValueChange={onValueChange}
        className="ms-auto"
      >
        <ColorPickerTrigger
          aria-label={control.label}
          nativeButton
          render={
            <Button variant="outline" size="icon-xs" className="rounded-md" />
          }
        >
          <ColorPickerSwatch className="size-4 rounded-sm" />
        </ColorPickerTrigger>
        <ColorPickerContent align="start" className="w-72" side="right">
          <ColorPickerArea />
          <div className="flex items-center gap-2">
            <ColorPickerEyeDropper />
            <div className="flex flex-1 flex-col gap-2">
              <ColorPickerHueSlider />
              <ColorPickerAlphaSlider />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                Preset colors
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Reset color"
                onClick={() => onValueChange(control.defaultValue)}
              >
                <RotateCcw aria-hidden="true" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((preset) => {
                const isSelected = selected === preset.toLowerCase()
                return (
                  <Button
                    key={preset}
                    type="button"
                    aria-label={preset}
                    aria-pressed={isSelected}
                    className={`size-5 rounded-sm border shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isSelected
                        ? "ring-2 ring-ring ring-offset-1 ring-offset-popover"
                        : ""
                    }`}
                    style={{ backgroundColor: preset }}
                    onClick={() => onValueChange(preset)}
                  />
                )
              })}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ColorPickerFormatSelect />
            <ColorPickerInput />
          </div>
        </ColorPickerContent>
      </ColorPicker>
    </div>
  )
}

export function CustomizeFields() {
  const { store } = useCustomizeContext()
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
          className="text-[13px]"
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
        if (control.type === "input") {
          return (
            <InputRow
              key={key}
              control={control}
              value={typeof stored === "string" ? stored : control.defaultValue}
              onValueChange={(value) => store.set(key, value)}
            />
          )
        }
        if (control.type === "color") {
          return (
            <ColorRow
              key={key}
              control={control}
              value={typeof stored === "string" ? stored : control.defaultValue}
              onValueChange={(value) => store.set(key, value)}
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
