import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { NameReelPreview } from "./name-reel-preview"
import { ScrollBasedVelocityPreview } from "./scroll-based-velocity-preview"
import { ScrollReelPreview } from "./scroll-reel-preview"
import { SwingGridPreview } from "./swing-grid-preview"

export default function Scroll() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <CustomizeProvider
        name="Scroll Reel"
        description="Scrolling down walks a diagonal of prints and a line of names forward. Scrolling up runs them back. UI Nhatcapdang."
        tags={["Scroll", "Images", "Motion"]}
        related={["Name Reel", "Swing Grid", "Scroll Based Velocity"]}
        source={[
          "src/components/ui/scroll/scroll-reel.tsx",
          "src/components/ui/scroll/name-reel.tsx",
        ]}
      >
        <CardComponent>
          <ScrollReelPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Name Reel"
        description="Prints travel down a diagonal while names scroll across the middle, and the name at the center turns teal. UI Nhatcapdang."
        tags={["Scroll", "Images", "Motion"]}
        related={["Scroll Reel", "Swing Grid", "Scroll Based Velocity"]}
        source={["src/components/ui/scroll/name-reel.tsx"]}
      >
        <CardComponent>
          <NameReelPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Swing Grid"
        description="Columns and rows drift apart as you scroll, and the columns tilt with the scroll, then spring upright. UI Nhatcapdang."
        tags={["Scroll", "Images", "Motion"]}
        related={["Scroll Reel", "Name Reel", "Scroll Based Velocity"]}
        source={["src/components/ui/scroll/swing-grid.tsx"]}
      >
        <CardComponent>
          <SwingGridPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Scroll Based Velocity"
        description="Rows of repeated text scroll sideways, then speed up and can reverse with the page scroll velocity. UI Nhatcapdang."
        tags={["Scroll", "Motion"]}
        related={["Name Reel", "Scroll Reel", "Swing Grid"]}
        source={["src/components/ui/scroll/scroll-based-velocity.tsx"]}
      >
        <CardComponent>
          <ScrollBasedVelocityPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
