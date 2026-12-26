import { ComponentCard } from "../card-component/component-card"
import { footerMarqueeMeta } from "./footer-marquee-meta"
import { FooterMarqueePreview } from "./footer-marquee-preview"

export default function Footers() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="col-span-3">
        <ComponentCard {...footerMarqueeMeta}>
          <FooterMarqueePreview />
        </ComponentCard>
      </div>
    </div>
  )
}
