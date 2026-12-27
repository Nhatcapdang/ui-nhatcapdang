import { ComponentCard } from "../card-component/component-card"
import { flowerMenuMeta } from "./flower-menu-meta"
import { FlowerMenuPreview } from "./flower-menu-preview"
import { fluidTabsMeta } from "./fluid-tabs-meta"
import { FluidTabsPreview } from "./fluid-tabs-preview"
import { pillNavbarMeta } from "./pill-navbar-meta"
import { PillNavbarPreview } from "./pill-navbar-preview"
import { smoothTabMeta } from "./smooth-tab-meta"
import { SmoothTabPreview } from "./smooth-tab-preview"
import { speedDialMeta } from "./speed-dial-meta"
import { SpeedDialPreview } from "./speed-dial-preview"

export default function Navigation() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ComponentCard {...flowerMenuMeta}>
        <FlowerMenuPreview />
      </ComponentCard>
      <ComponentCard {...fluidTabsMeta}>
        <FluidTabsPreview />
      </ComponentCard>
      <ComponentCard {...smoothTabMeta}>
        <SmoothTabPreview />
      </ComponentCard>
      <ComponentCard {...speedDialMeta}>
        <SpeedDialPreview />
      </ComponentCard>
      <ComponentCard {...pillNavbarMeta}>
        <PillNavbarPreview />
      </ComponentCard>
    </div>
  )
}
