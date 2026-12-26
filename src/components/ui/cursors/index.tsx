import { ComponentCard } from "../card-component/component-card"
import { cursorCardsMeta } from "./cursor-cards-meta"
import { CursorCardsPreview } from "./cursor-cards-preview"
import { invertedCursorMeta } from "./inverted-cursor-meta"
import { InvertedCursorPreview } from "./inverted-cursor-preview"
import { magneticTextMeta } from "./magnetic-text-meta"
import { MagneticTextPreview } from "./magnetic-text-preview"
import { trailingImageMeta } from "./trailing-image-meta"
import { TrailingImagePreview } from "./trailing-image-preview"

export default function Cursors() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12">
        <ComponentCard {...cursorCardsMeta}>
          <CursorCardsPreview />
        </ComponentCard>
      </div>
      <div className="col-span-12">
        <ComponentCard {...trailingImageMeta}>
          <TrailingImagePreview />
        </ComponentCard>
      </div>
      <div className="col-span-12 lg:col-span-5">
        <ComponentCard {...magneticTextMeta}>
          <MagneticTextPreview />
        </ComponentCard>
      </div>
      <div className="col-span-12 lg:col-span-7">
        <ComponentCard {...invertedCursorMeta}>
          <InvertedCursorPreview />
        </ComponentCard>
      </div>
    </div>
  )
}
