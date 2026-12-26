import { ComponentCard } from "../card-component/component-card"
import { slideCommitMeta } from "./slide-commit-meta"
import { SlideCommitPreview } from "./slide-commit-preview"

export default function Buttons() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ComponentCard {...slideCommitMeta}>
        <SlideCommitPreview />
      </ComponentCard>
    </div>
  )
}
