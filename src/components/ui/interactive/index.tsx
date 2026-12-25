import CardComponent from "../card-component"
import { CustomizeProvider } from "../card-component/customize-ctx"
import { SpotlightPreview } from "./spotlight-preview"
import { TiltPreview } from "./tilt-preview"

export default function Interactive() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <CustomizeProvider
        name="Tilt"
        description="A surface that tilts in 3D toward the pointer and settles flat when the pointer leaves. UI Nhatcapdang."
        tags={["Interactive", "Motion"]}
        related={["Spotlight"]}
        source={["src/components/ui/interactive/tilt.tsx"]}
      >
        <CardComponent>
          <TiltPreview />
        </CardComponent>
      </CustomizeProvider>
      <CustomizeProvider
        name="Spotlight"
        description="A blurred glow follows the pointer inside the parent and fades out when the pointer leaves. UI Nhatcapdang."
        tags={["Interactive", "Motion"]}
        related={["Tilt"]}
        source={["src/components/ui/interactive/spotlight.tsx"]}
      >
        <CardComponent>
          <SpotlightPreview />
        </CardComponent>
      </CustomizeProvider>
    </div>
  )
}
