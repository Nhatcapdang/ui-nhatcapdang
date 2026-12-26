"use client"

import { lazy } from "react"

const SidebarPreviewDemo = lazy(() =>
  import("./sidebar-preview-demo").then((mod) => ({
    default: mod.SidebarPreview,
  }))
)

export function SidebarPreview() {
  return <SidebarPreviewDemo />
}
