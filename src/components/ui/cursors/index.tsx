import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { CursorCardsPreview } from "./cursor-cards-preview"
import TrailingImagePreview from "./trailing-image-preview"

export default function Cursors() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="col-span-3">
        <CustomizeProvider
          name="Cursor Cards"
          description="A set of cards with a cursor effect."
          tags={["Cursors", "Motion"]}
          related={[]}
          source={["src/components/ui/cursors/cursor-cards.tsx"]}
        >
          <CardComponent>
            <CursorCardsPreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
      <div className="col-span-3">
        <CustomizeProvider
          name="Trailing Image"
          description="A trail of images follows the pointer, fading and scaling as it moves."
          tags={["Cursors", "Motion"]}
          related={[]}
          source={["src/components/ui/cursors/trailing-image.tsx"]}
        >
          <CardComponent>
            <TrailingImagePreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
    </div>
  )
}
