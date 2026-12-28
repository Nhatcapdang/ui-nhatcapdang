import { ComponentCard } from "../card-component/component-card"
import { minesMeta } from "./mines/mines-meta"
import { MinesPreview } from "./mines/mines-preview"
import { plinkoMeta } from "./plinko/plinko-meta"
import { PlinkoPreview } from "./plinko/plinko-preview"

export default function Casino() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <ComponentCard {...minesMeta}>
          <MinesPreview />
        </ComponentCard>
      </div>
      <div className="lg:col-span-2">
        <ComponentCard {...plinkoMeta}>
          <PlinkoPreview />
        </ComponentCard>
      </div>
    </div>
  )
}
