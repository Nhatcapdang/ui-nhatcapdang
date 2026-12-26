import { ComponentCard } from "../card-component/component-card"
import { circularTextMeta } from "./circular-text-meta"
import { CircularTextPreview } from "./circular-text-preview"
import { highlighterMeta } from "./highlighter-meta"
import { HighlighterPreview } from "./highlighter-preview"
import { infiniteRibbonMeta } from "./infinite-ribbon-meta"
import { InfiniteRibbonPreview } from "./infinite-ribbon-preview"
import { rotatingTextMeta } from "./rotating-text-meta"
import { RotatingTextPreview } from "./rotating-text-preview"

export default function Texts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ComponentCard {...circularTextMeta}>
        <CircularTextPreview />
      </ComponentCard>
      <ComponentCard {...highlighterMeta}>
        <HighlighterPreview />
      </ComponentCard>
      <ComponentCard {...infiniteRibbonMeta}>
        <InfiniteRibbonPreview />
      </ComponentCard>
      <ComponentCard {...rotatingTextMeta}>
        <RotatingTextPreview />
      </ComponentCard>
    </div>
  )
}
