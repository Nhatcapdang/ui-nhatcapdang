import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { FooterMarqueePreview } from "./footer-marquee-preview"

export default function Footers() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="col-span-3">
        <CustomizeProvider
          name="Footer Marquee"
          description="The wordmark loops, speeds up and leans with scroll, scrubs and throws when dragged, and slows to a crawl on hover. Reduced motion shows the word once, still. UI Nhatcapdang."
          tags={["Footers", "Motion", "Scroll"]}
          related={[]}
          source={["src/components/ui/footers/footer-marquee.tsx"]}
        >
          <CardComponent>
            <FooterMarqueePreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
    </div>
  )
}
