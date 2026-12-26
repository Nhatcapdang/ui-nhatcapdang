import type { Control, ControlState } from "./types"

export function resolveControlValue(
  control: Control,
  stored: ControlState | undefined
): ControlState {
  if (control.type === "slider") {
    return typeof stored === "number" ? stored : control.defaultValue
  }
  if (control.type === "switch") {
    return typeof stored === "boolean" ? stored : control.defaultValue
  }
  return typeof stored === "string" ? stored : control.defaultValue
}
