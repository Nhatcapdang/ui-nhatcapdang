import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { FlowerMenuPreview } from "./flower-menu-preview"
import { FluidTabsPreview } from "./fluid-tabs-preview"
import { SmoothTabPreview } from "./smooth-tab-preview"
import { SpeedDialPreview } from "./speed-dial-preview"

export default function Navigation() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CustomizeProvider
        name="Flower Menu"
        description="A flower menu is a navigation menu that uses a flower-shaped design to display links. UI Nhatcapdang."
        tags={["Navigation", "Keyboard"]}
        related={["Fluid Tabs", "Smooth Tab", "Speed Dial"]}
        source={["src/components/ui/navigation/flower-menu.tsx"]}
      >
        <CardComponent>
          <FlowerMenuPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Fluid Tabs"
        description="A fluid tabs is a navigation menu that uses a fluid design to display links. UI Nhatcapdang."
        tags={["Navigation", "Keyboard", "Motion"]}
        related={["Flower Menu", "Smooth Tab", "Speed Dial"]}
        source={["src/components/ui/navigation/fluid-tabs.tsx"]}
      >
        <CardComponent>
          <FluidTabsPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Smooth Tab"
        description="A smooth tab is a navigation menu that uses a smooth design to display links. UI Nhatcapdang."
        tags={["Navigation", "Keyboard", "Motion"]}
        related={["Flower Menu", "Fluid Tabs", "Speed Dial"]}
        source={["src/components/ui/navigation/smooth-tab.tsx"]}
      >
        <CardComponent>
          <SmoothTabPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Speed Dial"
        description="A speed dial is a navigation menu that uses a speed dial design to display links. UI Nhatcapdang."
        tags={["Navigation", "Keyboard"]}
        related={["Flower Menu", "Fluid Tabs", "Smooth Tab"]}
        source={["src/components/ui/navigation/speed-dial.tsx"]}
      >
        <CardComponent>
          <SpeedDialPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
