import { ComponentCard } from "../card-component/component-card"
import { creditCardMeta } from "./credit-card-meta"
import { CreditCardPreview } from "./credit-card-preview"

export default function Finance() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ComponentCard {...creditCardMeta}>
        <CreditCardPreview />
      </ComponentCard>
    </div>
  )
}
