import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { CursorCardsPreview } from "./cursor-cards-preview"
import { InvertedCursorPreview } from "./inverted-cursor-preview"
import { MagneticTextPreview } from "./magnetic-text-preview"
import TrailingImagePreview from "./trailing-image-preview"

export default function Cursors() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-12">
        <CustomizeProvider
          name="Cursor Cards"
          description="A set of cards with a cursor effect. UI Nhatcapdang."
          tags={["Cursors", "Motion"]}
          related={["Trailing Image", "Magnetic Text", "Inverted Cursor"]}
          source={["src/components/ui/cursors/cursor-cards.tsx"]}
        >
          <CardComponent>
            <CursorCardsPreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
      <div className="col-span-12">
        <CustomizeProvider
          name="Trailing Image"
          description="A trail of images follows the pointer, fading and scaling as it moves. UI Nhatcapdang."
          tags={["Cursors", "Images", "Motion"]}
          related={["Cursor Cards", "Magnetic Text", "Inverted Cursor"]}
          source={["src/components/ui/cursors/trailing-image.tsx"]}
        >
          <CardComponent>
            <TrailingImagePreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
      <div className="col-span-12 lg:col-span-5">
        <CustomizeProvider
          name="Magnetic Text"
          description="Hovering the word grows a circle that follows the pointer and reveals a second word inside it. UI Nhatcapdang."
          tags={["Cursors"]}
          related={["Cursor Cards", "Trailing Image", "Inverted Cursor"]}
          source={["src/components/ui/cursors/magnetic-text.tsx"]}
        >
          <CardComponent>
            <MagneticTextPreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
      <div className="col-span-12 lg:col-span-7">
        <CustomizeProvider
          name="Inverted Cursor"
          description="A circle follows the pointer and inverts the colors underneath it, while the native cursor stays hidden. UI Nhatcapdang."
          tags={["Cursors", "Motion"]}
          related={["Cursor Cards", "Trailing Image", "Magnetic Text"]}
          source={["src/components/ui/cursors/inverted-cursor.tsx"]}
        >
          <CardComponent>
            <InvertedCursorPreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
    </div>
  )
}
