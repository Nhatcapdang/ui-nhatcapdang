"use client"

import { lazy } from "react"

const SidebarPreviewDemo = lazy(() =>
  import("./sidebar-preview-demo").then((mod) => ({
    default: mod.default,
  }))
)

export default function SidebarPreview() {
  return <SidebarPreviewDemo />
}
