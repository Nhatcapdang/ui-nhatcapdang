import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { MinesPreview } from "./mines/mines-preview"

export default function Casino() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="lg:col-span-2">
        <CustomizeProvider
          name="Mines"
          description="Pick tiles to find gems, each one raising the multiplier, and cash out before you hit a mine. UI Nhatcapdang."
          tags={["Casino", "Game", "Keyboard", "Motion"]}
          related={[]}
          source={["src/components/ui/casino/mines/index.tsx"]}
        >
          <CardComponent>
            <MinesPreview />
          </CardComponent>
        </CustomizeProvider>
      </div>
    </div>
  )
}
