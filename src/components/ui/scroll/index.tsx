import { ComponentCard } from "../card-component/component-card"
import { parallaxUnfurlingGalleryMeta } from "./3d-parallax-unfurling-gallery-meta"
import { ParallaxUnfurlingGalleryPreview } from "./3d-parallax-unfurling-gallery-preview"
import { radialScrollGalleryMeta } from "./radial-scroll-gallery-meta"
import { RadialScrollGalleryPreview } from "./radial-scroll-gallery-preview"
import { helixScrollGalleryMeta } from "./helix-scroll-gallery-meta"
import { HelixScrollGalleryPreview } from "./helix-scroll-gallery-preview"
import { nameReelMeta } from "./name-reel-meta"
import { NameReelPreview } from "./name-reel-preview"
import { scrollBasedVelocityMeta } from "./scroll-based-velocity-meta"
import { ScrollBasedVelocityPreview } from "./scroll-based-velocity-preview"
import { scrollReelMeta } from "./scroll-reel-meta"
import { ScrollReelPreview } from "./scroll-reel-preview"
import { orbitFlipSliderMeta } from "./orbit-flip-slider-meta"
import { OrbitFlipSliderPreview } from "./orbit-flip-slider-preview"
import { swingGridMeta } from "./swing-grid-meta"
import { SwingGridPreview } from "./swing-grid-preview"
import { scrollingAnimationMeta } from "./scrolling-animation-meta"
import { ScrollingAnimationPreview } from "./scrolling-animation-preview"
import { scrollMorphHeroMeta } from "./scroll-morph-hero-meta"
import { ScrollMorphHeroPreview } from "./scroll-morph-hero-preview"
import { worksWheelMeta } from "./works-wheel-meta"
import { WorksWheelPreview } from "./works-wheel-preview"

export default function Scroll() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <ComponentCard {...parallaxUnfurlingGalleryMeta}>
        <ParallaxUnfurlingGalleryPreview />
      </ComponentCard>
      <ComponentCard {...radialScrollGalleryMeta}>
        <RadialScrollGalleryPreview />
      </ComponentCard>
      <ComponentCard {...orbitFlipSliderMeta}>
        <OrbitFlipSliderPreview />
      </ComponentCard>
      <ComponentCard {...helixScrollGalleryMeta}>
        <HelixScrollGalleryPreview />
      </ComponentCard>
      <ComponentCard {...scrollReelMeta}>
        <ScrollReelPreview />
      </ComponentCard>
      <ComponentCard {...nameReelMeta}>
        <NameReelPreview />
      </ComponentCard>
      <ComponentCard {...swingGridMeta}>
        <SwingGridPreview />
      </ComponentCard>
      <ComponentCard {...scrollingAnimationMeta}>
        <ScrollingAnimationPreview />
      </ComponentCard>
      <ComponentCard {...scrollMorphHeroMeta}>
        <ScrollMorphHeroPreview />
      </ComponentCard>
      <ComponentCard {...worksWheelMeta}>
        <WorksWheelPreview />
      </ComponentCard>
      <ComponentCard {...scrollBasedVelocityMeta}>
        <ScrollBasedVelocityPreview />
      </ComponentCard>
    </div>
  )
}
