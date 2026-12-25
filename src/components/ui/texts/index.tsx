import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { CircularTextPreview } from "./circular-text-preview"
import { HighlighterPreview } from "./highlighter-preview"
import { InfiniteRibbonPreview } from "./infinite-ribbon-preview"
import { RotatingTextPreview } from "./rotating-text-preview"

export default function Texts() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CustomizeProvider
        name="Circular Text"
        description="Letters sit on a circle and the ring spins at a constant speed. UI Nhatcapdang."
        tags={["Texts", "Motion"]}
        related={["Rotating Text", "Highlighter", "Infinite Ribbon"]}
        source={["src/components/ui/texts/circular-text.tsx"]}
      >
        <CardComponent>
          <CircularTextPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Hight Text"
        description="Draws a rough-notation mark around its children, such as a highlight, underline, or circle. UI Nhatcapdang."
        tags={["Texts", "Motion"]}
        related={["Rotating Text", "Circular Text", "Infinite Ribbon"]}
        source={["src/components/ui/texts/highlighter-preview.tsx"]}
      >
        <CardComponent>
          <HighlighterPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Infinite Ribbon"
        description="A strip of repeated content scrolls sideways in a loop, and can reverse or tilt. UI Nhatcapdang."
        tags={["Texts"]}
        related={["Rotating Text", "Circular Text", "Highlighter"]}
        source={["src/components/ui/texts/infinite-ribbon.tsx"]}
      >
        <CardComponent>
          <InfiniteRibbonPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Rotating Text"
        description="Letters rotate around a center point. UI Nhatcapdang."
        tags={["Texts", "Motion"]}
        related={["Circular Text", "Highlighter", "Infinite Ribbon"]}
        source={["src/components/ui/texts/rotating-text.tsx"]}
      >
        <CardComponent>
          <RotatingTextPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
