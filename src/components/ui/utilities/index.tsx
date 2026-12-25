import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { HitboxPreview } from "./hitbox-preview"

export default function Utilities() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      <CustomizeProvider
        name="Hitbox"
        description="Extends the clickable area of its child so a small control is easier to hit. The extra area belongs to that element, so the click still lands on the control. UI Nhatcapdang."
        tags={["Utilities", "Accessibility"]}
        related={[]}
        source={["src/components/ui/utilities/hitbox.tsx"]}
      >
        <CardComponent>
          <HitboxPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
