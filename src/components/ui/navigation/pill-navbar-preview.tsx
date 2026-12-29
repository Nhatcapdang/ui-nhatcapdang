"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import { motion } from "motion/react"
import { lazy } from "react"

const PillNavbar = lazy(() => import("./pill-navbar"))

const controls = {
  showClock: {
    type: "switch" as const,
    defaultValue: true,
    label: "Clock",
  },
  showModeSwitch: {
    type: "switch" as const,
    defaultValue: true,
    label: "V1 / V2",
  },
  persistTheme: {
    type: "switch" as const,
    defaultValue: false,
    label: "Persist theme",
  },
}

export default function PillNavbarPreview() {
  const { showClock, showModeSwitch, persistTheme } = useControls(controls)

  return (
    <motion.div className="h-[min(160cqw,40rem)] w-full" layoutId="pill-navbar">
      <PillNavbar
        contained
        backdrop
        persistTheme={persistTheme}
        showClock={showClock}
        showModeSwitch={showModeSwitch}
      />
    </motion.div>
  )
}
