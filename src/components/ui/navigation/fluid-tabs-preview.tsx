"use client"

import dynamic from "next/dynamic"
import { Skeleton } from "../skeleton"

export const FluidTabsPreview = dynamic(
  () =>
    import("./fluid-tabs").then((mod) => {
      const FluidTabs = mod.default
      return function FluidTabsDemo() {
        return (
          <FluidTabs>
            <FluidTabs.List aria-label="Sections">
              <FluidTabs.Tab>
                <FluidTabs.Label>Overview</FluidTabs.Label>
              </FluidTabs.Tab>
              <FluidTabs.Tab>
                <FluidTabs.Label>Activity</FluidTabs.Label>
              </FluidTabs.Tab>
              <FluidTabs.Tab>
                <FluidTabs.Label>Settings</FluidTabs.Label>
              </FluidTabs.Tab>
            </FluidTabs.List>
          </FluidTabs>
        )
      }
    }),
  {
    loading: () => (
      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
    ),
  }
)
