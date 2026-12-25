import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { CreditCardPreview } from "./credit-card-preview"

export default function Finance() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <CustomizeProvider
        name="Credit Card"
        description="A payment card that tilts toward the pointer and flips to the back when clicked. UI Nhatcapdang."
        tags={["Finance", "Keyboard", "Motion"]}
        related={[]}
        source={[
          "src/components/ui/finance/credit-card.tsx",
          "src/components/ui/interactive/spotlight.tsx",
          "src/components/ui/interactive/tilt.tsx",
        ]}
      >
        <CardComponent>
          <CreditCardPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
