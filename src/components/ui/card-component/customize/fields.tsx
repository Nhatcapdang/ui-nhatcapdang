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
import { useSyncExternalStore } from "react"
import { Button } from "../../button"
import { useCustomizeContext } from "./context"
import { resolveControlValue } from "./resolve"
import type {
  ColorControl,
  InputControl,
  SelectControl,
  SwitchControl,
} from "./types"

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
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  )

  if (snapshot.controls.length === 0) return null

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
        const value = resolveControlValue(control, snapshot.values[key])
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
              value={value as number}
              onValueChange={(next) => store.set(key, next)}
              format={control.format ?? String}
            />
          )
        }
        if (control.type === "switch") {
          return (
            <SwitchRow
              key={key}
              control={control}
              checked={value as boolean}
              onCheckedChange={(checked) => store.set(key, checked)}
            />
          )
        }
        if (control.type === "input") {
          return (
            <InputRow
              key={key}
              control={control}
              value={value as string}
              onValueChange={(next) => store.set(key, next)}
            />
          )
        }
        if (control.type === "color") {
          return (
            <ColorRow
              key={key}
              control={control}
              value={value as string}
              onValueChange={(next) => store.set(key, next)}
            />
          )
        }
        return (
          <SelectRow
            key={key}
            control={control}
            value={value as string}
            onValueChange={(next) => store.set(key, next)}
          />
        )
      })}
    </div>
  )
}
