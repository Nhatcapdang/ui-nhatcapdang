import CardComp from "./card-component/card-comp"
import { CustomizeProvider } from "./card-component/customize-ctx"
import { SlideCommitDemo } from "./card-component/slide-commit-demo"
import { Iphone } from "./iphone"
import { RotatingText } from "./texts/rotating-text"

export default function Test() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      <CustomizeProvider
        name="Slide commit"
        description="Slide to confirm: drag the handle past the line and it commits with a spinner and a green check; let go early and it springs home."
        tags={["Buttons", "Drag", "Motion"]}
        related={["Download", "Receipt", "Fuse", "Magnetic"]}
        source="src/components/ui/buttons/slide-commit.tsx"
      >
        <CardComp>
          <SlideCommitDemo />
        </CardComp>
      </CustomizeProvider>
      <CustomizeProvider
        name="Rotating text"
        description="A text that rotates around a circle."
        tags={["Text", "Motion"]}
        related={["Download", "Receipt", "Fuse", "Magnetic"]}
        source="src/components/ui/texts/rotating-text.tsx"
      >
        <CardComp>
          <RotatingText text="Nhat Cap Dang • " />
        </CardComp>
      </CustomizeProvider>
      <Iphone />
    </div>
  )
}
