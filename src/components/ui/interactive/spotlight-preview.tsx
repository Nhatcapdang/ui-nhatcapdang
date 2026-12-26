"use client"

import { useControls } from "@/components/ui/card-component/customize-ctx"
import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

const SpotlightDemo = dynamic(
  () =>
    import("./spotlight").then((mod) => {
      const Spotlight = mod.Spotlight

      function SpotlightDemo({ size }: { size: number }) {
        return (
          <div className="flex max-h-full w-full flex-col items-center gap-5 overflow-y-auto px-4 py-6">
            <div className="flex h-44 w-full max-w-sm items-center justify-center rounded-2xl bg-muted">
              <Spotlight className="blur-2xl" size={size} />
              <p className="relative z-10 px-6 text-center text-sm text-muted-foreground">
                Move the pointer across the panel.
              </p>
            </div>

            <div className="flex w-full max-w-sm flex-col gap-2">
              <p className="text-xs text-muted-foreground">
                Spotlight Custom Color
              </p>
              <div className="relative h-40 w-full overflow-hidden rounded-sm border bg-background">
                <Spotlight
                  className="from-blue-800 via-blue-600 to-blue-400 blur-xl dark:from-blue-900 dark:via-blue-500 dark:to-blue-900"
                  size={64}
                />
                <div className="pointer-events-none absolute inset-0 text-foreground">
                  <svg className="h-full w-full">
                    <defs>
                      <pattern
                        id="spotlight-grid"
                        width="8"
                        height="8"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M0 4H4M4 4V0M4 4H8M4 4V8"
                          stroke="currentColor"
                          strokeOpacity="0.3"
                        />
                        <rect
                          x="3"
                          y="3"
                          width="2"
                          height="2"
                          fill="currentColor"
                          fillOpacity="0.25"
                        />
                      </pattern>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={`url(#spotlight-grid)`}
                    />
                  </svg>
                </div>
              </div>
            </div>

            <div className="flex w-full max-w-sm flex-col gap-2">
              <p className="text-xs text-muted-foreground">Spotlight Border</p>
              <div className="relative h-40 w-full overflow-hidden rounded-xl bg-muted p-px">
                <Spotlight
                  className="from-blue-600 via-blue-500 to-blue-400 blur-xl dark:from-blue-200 dark:via-blue-300 dark:to-blue-400"
                  size={180}
                />
                <div className="relative h-full w-full rounded-[11px] bg-background" />
              </div>
            </div>
          </div>
        )
      }

      return SpotlightDemo
    }),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)

const controls = {
  size: {
    type: "slider" as const,
    label: "Size",
    min: 80,
    max: 320,
    step: 8,
    defaultValue: 200,
    format: (value: number) => `${value}px`,
  },
}

export function SpotlightPreview() {
  const { size } = useControls(controls)

  return <SpotlightDemo size={size} />
}
