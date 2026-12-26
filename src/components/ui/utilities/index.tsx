import { ComponentCard } from "../card-component/component-card"
import { hitboxMeta } from "./hitbox-meta"
import { HitboxPreview } from "./hitbox-preview"

export default function Utilities() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <ComponentCard {...hitboxMeta}>
        <HitboxPreview />
      </ComponentCard>
    </div>
  )
}
