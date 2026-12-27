import { ComponentCard } from "../card-component/component-card"
import { orbitCarouselMeta } from "./orbit-carousel-meta"
import { OrbitCarouselPreview } from "./orbit-carousel-preview"

export default function Carousel() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ComponentCard {...orbitCarouselMeta}>
        <OrbitCarouselPreview />
      </ComponentCard>
    </div>
  )
}
