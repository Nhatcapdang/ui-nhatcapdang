"use client"

import { SwipeTabItem } from "@/components/ui/navigation/smooth-tab"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"
const SmoothTab = dynamic(() => import("./smooth-tab"), {
  loading: () => (
    <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
  ),
})
/**
 * A Notionists face by Zoish (CC0), drawn by DiceBear from the name. It sits
 * over the initials, so they still show if the image can't load.
 */
const face = (name: string) =>
  `url(https://api.dicebear.com/9.x/notionists/png?seed=${encodeURIComponent(name)}&size=96&backgroundColor=e5e5e5)`

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-lg bg-zinc-100 px-1.5 py-2 @min-[22rem]:px-3 @min-[22rem]:py-2.5 dark:bg-zinc-900">
      <p className="truncate text-[10px] text-zinc-500 @min-[22rem]:text-[11px] dark:text-zinc-400">
        {label}
      </p>
      <p className="mt-0.5 truncate text-xs font-medium text-zinc-900 tabular-nums @min-[22rem]:text-sm dark:text-zinc-100">
        {value}
      </p>
    </div>
  )
}

const BARS = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 69, 92]

const ACTIVITY = [
  ["Deploy #418 promoted to production", "2m"],
  ["Preview built for fix/auth-redirect", "14m"],
  ["Environment variable rotated", "1h"],
  ["Domain app.example.com verified", "3h"],
]

const MEMBERS = [
  ["AL", "Avery Lane", "Owner"],
  ["JR", "Jordan Reyes", "Admin"],
  ["SK", "Sam Kato", "Developer"],
  ["RM", "Riley Moss", "Viewer"],
]

const DEFAULT_TABS: SwipeTabItem[] = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <div className="@container flex h-full min-w-0 flex-col gap-3 @min-[22rem]:gap-4">
        <div className="grid min-w-0 grid-cols-3 gap-1 @min-[22rem]:gap-2">
          <Stat label="Requests" value="24.1k" />
          <Stat label="Errors" value="0.12%" />
          <Stat label="p95" value="182 ms" />
        </div>
        <div aria-hidden="true" className="flex h-24 items-end gap-1.5">
          {BARS.map((h, i) => (
            <span
              className={cn(
                "flex-1 rounded-sm",
                i === BARS.length - 1
                  ? "bg-zinc-900 dark:bg-zinc-100"
                  : "bg-zinc-200 dark:bg-zinc-800"
              )}
              key={`bar-${i.toString()}`}
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "activity",
    title: "Activity",
    content: (
      <ol className="flex flex-col divide-y divide-zinc-200 dark:divide-zinc-800">
        {ACTIVITY.map(([text, time]) => (
          <li
            className="flex items-center justify-between gap-3 py-2.5 first:pt-0"
            key={text}
          >
            <span className="truncate text-sm text-zinc-700 dark:text-zinc-300">
              {text}
            </span>
            <span className="shrink-0 text-xs text-zinc-400 tabular-nums">
              {time}
            </span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: "members",
    title: "Members",
    content: (
      <ul className="flex flex-col gap-3">
        {MEMBERS.map(([initials, name, role]) => (
          <li className="flex items-center gap-3" key={name}>
            <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-300">
              {initials}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-cover bg-center"
                style={{ backgroundImage: face(name) }}
              />
            </span>
            <span className="flex-1 truncate text-sm text-zinc-800 dark:text-zinc-200">
              {name}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {role}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "billing",
    title: "Billing",
    content: (
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Pro plan
          </p>
          <p className="text-sm text-zinc-500 tabular-nums dark:text-zinc-400">
            $20 / month
          </p>
        </div>
        <div>
          <div className="mb-1.5 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Bandwidth</span>
            <span className="tabular-nums">64 / 100 GB</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900">
            <div className="h-full w-[64%] rounded-full bg-zinc-900 dark:bg-zinc-100" />
          </div>
        </div>
        <p className="mt-auto text-xs text-zinc-500 dark:text-zinc-400">
          Next invoice on Nov 1 · Card ending 4242
        </p>
      </div>
    ),
  },
]
export function SmoothTabPreview() {
  return (
    <motion.div
      className="@container w-full min-w-0 max-w-md"
      layoutId="smooth-tab"
    >
      <SmoothTab items={DEFAULT_TABS} />
    </motion.div>
  )
}
