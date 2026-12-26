"use client"

import {
  Copy,
  Download,
  Link,
  Mail,
  Pencil,
  Share2,
  Star,
  Trash,
} from "lucide-react"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const SpeedDial = dynamic(() => import("./speed-dial"), {
  loading: () => (
    <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
  ),
})
const actionButtons = [
  {
    icon: <Pencil />,
    label: "Edit",
    key: "edit",
    action: () => {},
  },
  {
    icon: <Copy />,
    label: "Copy",
    key: "copy",
    action: () => {},
  },
  {
    icon: <Share2 />,
    label: "Share",
    key: "share",
    action: () => {},
  },
  {
    icon: <Trash />,
    label: "Delete",
    key: "delete",
    action: () => {},
  },
  {
    icon: <Mail />,
    label: "Email",
    key: "email",
    action: () => {},
  },
  {
    icon: <Link />,
    label: "Copy link",
    key: "link",
    action: () => {},
  },
  {
    icon: <Download />,
    label: "Download",
    key: "download",
    action: () => {},
  },
  {
    icon: <Star />,
    label: "Favorite",
    key: "favorite",
    action: () => {},
  },
]

const controls = {
  numberOfItems: {
    type: "slider" as const,
    min: 1,
    max: 8,
    step: 1,
    defaultValue: 3,
    format: (value: number) => `${value}`,
    label: "Items",
  },
  direction: {
    type: "select" as const,
    label: "Direction",
    options: ["up", "down", "left", "right"] as const,
    defaultValue: "right",
  },
  triggerLabel: {
    type: "input" as const,
    defaultValue: "Open actions menu",
    label: "Trigger Label",
  },
}

export function SpeedDialPreview() {
  const { numberOfItems, direction, triggerLabel } = useControls(controls)

  return (
    <motion.div layoutId="speed-dial">
      <SpeedDial
        actionButtons={actionButtons.slice(0, numberOfItems)}
        direction={direction as "up" | "down" | "left" | "right"}
        triggerLabel={triggerLabel}
      />
    </motion.div>
  )
}
