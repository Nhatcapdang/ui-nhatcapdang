"use client"

import {
  Apple,
  Globe,
  Layers,
  Link,
  Mail,
  Rabbit,
  Trash,
  User,
} from "lucide-react"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { useControls } from "@/components/ui/card-component/customize-ctx"
import { Skeleton } from "../skeleton"

const FlowerMenu = dynamic(() => import("./flower-menu"), {
  loading: () => (
    <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
  ),
})

const menuItems = [
  {
    icon: Link,
    href: "https://github.com/nhatcapdang",
    label: "GitHub",
    key: "github",
  },
  {
    icon: Globe,
    href: "https://github.com/nhatcapdang",
    label: "Website",
    key: "website",
  },
  {
    icon: Mail,
    href: "https://github.com/nhatcapdang",
    label: "Email",
    key: "email",
  },
  {
    icon: Rabbit,
    href: "https://github.com/nhatcapdang",
    label: "Rabbit",
    key: "rabbit",
  },
  {
    icon: User,
    href: "https://github.com/nhatcapdang",
    label: "User",
    key: "user",
  },
  {
    icon: Layers,
    href: "https://github.com/nhatcapdang",
    label: "Layers",
    key: "layers",
  },
  {
    icon: Trash,
    href: "https://github.com/nhatcapdang",
    label: "Trash",
    key: "trash",
  },
  {
    icon: Apple,
    href: "https://github.com/nhatcapdang",
    label: "Apple",
    key: "apple",
  },
]

const controls = {
  numberOfItems: {
    type: "slider" as const,
    min: 1,
    max: 8,
    step: 1,
    defaultValue: 4,
    format: (value: number) => `${value}`,
    label: "Items",
  },
  backgroundColor: {
    type: "color" as const,
    defaultValue: "var(--foreground)",
    label: "Background Color",
  },
  iconColor: {
    type: "color" as const,
    defaultValue: "var(--background)",
    label: "Icon Color",
  },
  animationDuration: {
    type: "slider" as const,
    min: 100,
    max: 1000,
    step: 100,
    defaultValue: 220,
    format: (value: number) => `${value}ms`,
    label: "Animation Duration",
  },
  togglerSize: {
    type: "slider" as const,
    min: 48,
    max: 100,
    step: 4,
    defaultValue: 48,
    format: (value: number) => `${value}px`,
    label: "Toggler Size",
  },
  petalGap: {
    type: "slider" as const,
    min: 28,
    max: 100,
    step: 4,
    defaultValue: 28,
    format: (value: number) => `${value}px`,
    label: "Petal Gap",
  },
  triggerLabel: {
    type: "input" as const,
    defaultValue: "Open links menu",
    label: "Trigger Label",
  },
  menuLabel: {
    type: "input" as const,
    defaultValue: "Menu",
    label: "Menu Label",
  },
}
export function FlowerMenuPreview() {
  const {
    backgroundColor,
    iconColor,
    animationDuration,
    togglerSize,
    petalGap,
    triggerLabel,
    menuLabel,
    numberOfItems,
  } = useControls(controls)
  return (
    <motion.div layoutId="flower-menu">
      <FlowerMenu
        iconColor={iconColor}
        menuItems={menuItems.slice(0, numberOfItems)}
        backgroundColor={backgroundColor}
        animationDuration={animationDuration}
        togglerSize={togglerSize}
        petalGap={petalGap}
        triggerLabel={triggerLabel}
        menuLabel={menuLabel}
      />
    </motion.div>
  )
}
