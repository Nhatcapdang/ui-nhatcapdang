import { ComponentCard } from "../card-component/component-card"
import { spotlightMeta } from "./spotlight-meta"
import { SpotlightPreview } from "./spotlight-preview"
import { tiltMeta } from "./tilt-meta"
import { TiltPreview } from "./tilt-preview"

export default function Interactive() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <ComponentCard {...tiltMeta}>
        <TiltPreview />
      </ComponentCard>
      <ComponentCard {...spotlightMeta}>
        <SpotlightPreview />
      </ComponentCard>
    </div>
  )
}
