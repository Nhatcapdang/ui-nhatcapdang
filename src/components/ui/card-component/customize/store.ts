import type {
  Control,
  ControlState,
  CustomizeStore,
  RegisteredControl,
  Snapshot,
} from "./types"
import { SERVER_SNAPSHOT } from "./types"

function listControls(
  entries: Map<string, { control: Control; count: number }>
): readonly RegisteredControl[] {
  return [...entries].map(([key, entry]) => ({
    key,
    control: entry.control,
  }))
}

function defaultValues(
  entries: Map<string, { control: Control; count: number }>
): Snapshot["values"] {
  const values: Snapshot["values"] = {}
  for (const [key, entry] of entries) {
    values[key] = entry.control.defaultValue
  }
  return values
}

export function createCustomizeStore(): CustomizeStore {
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
    getServerSnapshot() {
      return SERVER_SNAPSHOT
    },
    set(key, value: ControlState) {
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
      controls = listControls(entries)
      publish()
    },
    unregister(key) {
      const existing = entries.get(key)
      if (!existing) return
      existing.count -= 1
      if (existing.count > 0) return
      entries.delete(key)
      controls = listControls(entries)
      publish()
    },
    reset() {
      values = defaultValues(entries)
      controls = listControls(entries)
      publish()
    },
  }
}
