"use client"

import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react"
import { resolveControlValue } from "./resolve"
import { createCustomizeStore } from "./store"
import type {
  ComponentCardMeta,
  Control,
  ControlValues,
  CustomizeStore,
} from "./types"

interface CustomizeContextValue extends ComponentCardMeta {
  store: CustomizeStore
}

const CustomizeContext = createContext<CustomizeContextValue | null>(null)

export function CustomizeProvider({
  children,
  name,
  description,
  tags,
  related,
  source,
  href,
}: ComponentCardMeta & {
  children: ReactNode
}) {
  const [store] = useState(() => createCustomizeStore())
  const value = useMemo(
    () => ({ store, name, description, tags, related, source, href }),
    [store, name, description, tags, related, source, href]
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
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot
  )

  useLayoutEffect(() => {
    for (const [key, control] of Object.entries(config)) {
      store.register(key, control)
    }
    return () => {
      for (const key of Object.keys(config)) store.unregister(key)
    }
  }, [store, config])

  const resolved = {} as ControlValues<T>
  for (const key of Object.keys(config) as Array<keyof T & string>) {
    resolved[key] = resolveControlValue(
      config[key],
      snapshot.values[key]
    ) as ControlValues<T>[typeof key]
  }
  return resolved
}
