import { ComponentCard } from "../card-component/component-card"
import { nameReelMeta } from "./name-reel-meta"
import { NameReelPreview } from "./name-reel-preview"
import { scrollBasedVelocityMeta } from "./scroll-based-velocity-meta"
import { ScrollBasedVelocityPreview } from "./scroll-based-velocity-preview"
import { scrollReelMeta } from "./scroll-reel-meta"
import { ScrollReelPreview } from "./scroll-reel-preview"
import { swingGridMeta } from "./swing-grid-meta"
import { SwingGridPreview } from "./swing-grid-preview"

export default function Scroll() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ComponentCard {...scrollReelMeta}>
        <ScrollReelPreview />
      </ComponentCard>
      <ComponentCard {...nameReelMeta}>
        <NameReelPreview />
      </ComponentCard>
      <ComponentCard {...swingGridMeta}>
        <SwingGridPreview />
      </ComponentCard>
      <ComponentCard {...scrollBasedVelocityMeta}>
        <ScrollBasedVelocityPreview />
      </ComponentCard>
    </div>
  )
}
