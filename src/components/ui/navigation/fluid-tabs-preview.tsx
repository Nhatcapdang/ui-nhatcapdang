"use client"

import { lazy } from "react"

const FluidTabsDemo = lazy(() =>
  import("./fluid-tabs").then((mod) => {
    const FluidTabs = mod.default
    return {
      default: function FluidTabsDemo() {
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
      },
    }
  })
)

export default function FluidTabsPreview() {
  return <FluidTabsDemo />
}
