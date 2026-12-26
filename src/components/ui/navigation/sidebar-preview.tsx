"use client"

import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

export const SidebarPreview = dynamic(
  () => import("./sidebar-preview-demo").then((mod) => mod.SidebarPreview),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)
