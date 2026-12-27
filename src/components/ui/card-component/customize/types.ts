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

export interface RegisteredControl {
  key: string
  control: Control
}

export type ControlState = string | number | boolean

export interface Snapshot {
  values: Record<string, ControlState>
  controls: readonly RegisteredControl[]
}

export interface CustomizeStore {
  subscribe: (listener: () => void) => () => void
  getSnapshot: () => Snapshot
  getServerSnapshot: () => Snapshot
  set: (key: string, value: ControlState) => void
  register: (key: string, control: Control) => void
  unregister: (key: string) => void
  reset: () => void
}

export interface ComponentCardMeta {
  name: string
  description: string
  tags: readonly string[]
  related: readonly string[]
  source?: readonly string[]
  href?: string
}

export const SERVER_SNAPSHOT: Snapshot = { values: {}, controls: [] }
