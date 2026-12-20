"use client"

import FluidTabs from "@/components/ui/navigation/fluid-tabs"

export function FluidTabsPreview() {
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
