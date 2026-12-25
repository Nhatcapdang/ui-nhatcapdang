import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { SlideCommitPreview } from "./slide-commit-preview"

export default function Buttons() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CustomizeProvider
        name="Slide Commit"
        description="A button that slides to commit. UI Nhatcapdang."
        tags={["Buttons", "Drag", "Keyboard", "Motion"]}
        related={[]}
        source={["src/components/ui/buttons/slide-commit.tsx"]}
      >
        <CardComponent>
          <SlideCommitPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
