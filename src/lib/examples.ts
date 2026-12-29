import { actionSwapMeta } from "@/components/ui/action-swap-meta"
import { slideCommitMeta } from "@/components/ui/buttons/slide-commit-meta"
import type { ComponentCardMeta } from "@/components/ui/card-component/customize/types"
import { orbitCarouselMeta } from "@/components/ui/carousel/orbit-carousel-meta"
import { minesMeta } from "@/components/ui/casino/mines/mines-meta"
import { plinkoMeta } from "@/components/ui/casino/plinko/plinko-meta"
import { cloudOrbitMeta } from "@/components/ui/cloud-orbit-meta"
import { cursorCardsMeta } from "@/components/ui/cursors/cursor-cards-meta"
import { invertedCursorMeta } from "@/components/ui/cursors/inverted-cursor-meta"
import { magneticTextMeta } from "@/components/ui/cursors/magnetic-text-meta"
import { trailingImageMeta } from "@/components/ui/cursors/trailing-image-meta"
import { creditCardMeta } from "@/components/ui/finance/credit-card-meta"
import { footerMarqueeMeta } from "@/components/ui/footers/footer-marquee-meta"
import { spotlightMeta } from "@/components/ui/interactive/spotlight-meta"
import { tiltMeta } from "@/components/ui/interactive/tilt-meta"
import { flowerMenuMeta } from "@/components/ui/navigation/flower-menu-meta"
import { fluidTabsMeta } from "@/components/ui/navigation/fluid-tabs-meta"
import { pillNavbarMeta } from "@/components/ui/navigation/pill-navbar-meta"
import { smoothTabMeta } from "@/components/ui/navigation/smooth-tab-meta"
import { speedDialMeta } from "@/components/ui/navigation/speed-dial-meta"
import { popoverFormMeta } from "@/components/ui/popover-form-meta"
import { quoteOrbitMeta } from "@/components/ui/quote-orbit-meta"
import { parallaxUnfurlingGalleryMeta } from "@/components/ui/scroll/3d-parallax-unfurling-gallery-meta"
import { helixScrollGalleryMeta } from "@/components/ui/scroll/helix-scroll-gallery-meta"
import { nameReelMeta } from "@/components/ui/scroll/name-reel-meta"
import { orbitFlipSliderMeta } from "@/components/ui/scroll/orbit-flip-slider-meta"
import { radialScrollGalleryMeta } from "@/components/ui/scroll/radial-scroll-gallery-meta"
import { scrollBasedVelocityMeta } from "@/components/ui/scroll/scroll-based-velocity-meta"
import { scrollMorphHeroMeta } from "@/components/ui/scroll/scroll-morph-hero-meta"
import { scrollReelMeta } from "@/components/ui/scroll/scroll-reel-meta"
import { scrollingAnimationMeta } from "@/components/ui/scroll/scrolling-animation-meta"
import { swingGridMeta } from "@/components/ui/scroll/swing-grid-meta"
import { worksWheelMeta } from "@/components/ui/scroll/works-wheel-meta"
import { stepperMeta } from "@/components/ui/stepper-meta"
import { circularTextMeta } from "@/components/ui/texts/circular-text-meta"
import { highlighterMeta } from "@/components/ui/texts/highlighter-meta"
import { infiniteRibbonMeta } from "@/components/ui/texts/infinite-ribbon-meta"
import { rotatingTextMeta } from "@/components/ui/texts/rotating-text-meta"
import { hitboxMeta } from "@/components/ui/utilities/hitbox-meta"
import { i18n } from "@/lib/i18n"
import type { ComponentType } from "react"

export interface ExamplePreviewModule {
  default: ComponentType
}

export interface ExampleEntry {
  slug: string
  docsHref: string
  meta: ComponentCardMeta
  load: () => Promise<ExamplePreviewModule>
}

export const examples: readonly ExampleEntry[] = [
  {
    slug: "action-swap",
    docsHref: actionSwapMeta.href,
    meta: actionSwapMeta,
    load: () => import("@/components/ui/action-swap-preview"),
  },
  {
    slug: "buttons/slide-commit",
    docsHref: slideCommitMeta.href,
    meta: slideCommitMeta,
    load: () => import("@/components/ui/buttons/slide-commit-preview"),
  },
  {
    slug: "carousel/orbit-carousel",
    docsHref: orbitCarouselMeta.href,
    meta: orbitCarouselMeta,
    load: () => import("@/components/ui/carousel/orbit-carousel-preview"),
  },
  {
    slug: "casino/mines",
    docsHref: minesMeta.href,
    meta: minesMeta,
    load: () => import("@/components/ui/casino/mines/mines-preview"),
  },
  {
    slug: "casino/plinko",
    docsHref: plinkoMeta.href,
    meta: plinkoMeta,
    load: () => import("@/components/ui/casino/plinko/plinko-preview"),
  },
  {
    slug: "cloud-orbit",
    docsHref: cloudOrbitMeta.href,
    meta: cloudOrbitMeta,
    load: () => import("@/components/ui/cloud-orbit-preview"),
  },
  {
    slug: "cursors/cursor-cards",
    docsHref: cursorCardsMeta.href,
    meta: cursorCardsMeta,
    load: () => import("@/components/ui/cursors/cursor-cards-preview"),
  },
  {
    slug: "cursors/inverted-cursor",
    docsHref: invertedCursorMeta.href,
    meta: invertedCursorMeta,
    load: () => import("@/components/ui/cursors/inverted-cursor-preview"),
  },
  {
    slug: "cursors/magnetic-text",
    docsHref: magneticTextMeta.href,
    meta: magneticTextMeta,
    load: () => import("@/components/ui/cursors/magnetic-text-preview"),
  },
  {
    slug: "cursors/trailing-image",
    docsHref: trailingImageMeta.href,
    meta: trailingImageMeta,
    load: () => import("@/components/ui/cursors/trailing-image-preview"),
  },
  {
    slug: "finance/credit-card",
    docsHref: creditCardMeta.href,
    meta: creditCardMeta,
    load: () => import("@/components/ui/finance/credit-card-preview"),
  },
  {
    slug: "footers/footer-marquee",
    docsHref: footerMarqueeMeta.href,
    meta: footerMarqueeMeta,
    load: () => import("@/components/ui/footers/footer-marquee-preview"),
  },
  {
    slug: "interactive/spotlight",
    docsHref: spotlightMeta.href,
    meta: spotlightMeta,
    load: () => import("@/components/ui/interactive/spotlight-preview"),
  },
  {
    slug: "interactive/tilt",
    docsHref: tiltMeta.href,
    meta: tiltMeta,
    load: () => import("@/components/ui/interactive/tilt-preview"),
  },
  {
    slug: "navigation/flower-menu",
    docsHref: flowerMenuMeta.href,
    meta: flowerMenuMeta,
    load: () => import("@/components/ui/navigation/flower-menu-preview"),
  },
  {
    slug: "navigation/fluid-tabs",
    docsHref: fluidTabsMeta.href,
    meta: fluidTabsMeta,
    load: () => import("@/components/ui/navigation/fluid-tabs-preview"),
  },
  {
    slug: "navigation/pill-navbar",
    docsHref: pillNavbarMeta.href,
    meta: pillNavbarMeta,
    load: () => import("@/components/ui/navigation/pill-navbar-preview"),
  },
  {
    slug: "navigation/smooth-tab",
    docsHref: smoothTabMeta.href,
    meta: smoothTabMeta,
    load: () => import("@/components/ui/navigation/smooth-tab-preview"),
  },
  {
    slug: "navigation/speed-dial",
    docsHref: speedDialMeta.href,
    meta: speedDialMeta,
    load: () => import("@/components/ui/navigation/speed-dial-preview"),
  },
  {
    slug: "popover-form",
    docsHref: popoverFormMeta.href,
    meta: popoverFormMeta,
    load: () => import("@/components/ui/popover-form-preview"),
  },
  {
    slug: "quote-orbit",
    docsHref: quoteOrbitMeta.href,
    meta: quoteOrbitMeta,
    load: () => import("@/components/ui/quote-orbit-preview"),
  },
  {
    slug: "scroll/3d-parallax-unfurling-gallery",
    docsHref: parallaxUnfurlingGalleryMeta.href,
    meta: parallaxUnfurlingGalleryMeta,
    load: () =>
      import("@/components/ui/scroll/3d-parallax-unfurling-gallery-preview"),
  },
  {
    slug: "scroll/helix-scroll-gallery",
    docsHref: helixScrollGalleryMeta.href,
    meta: helixScrollGalleryMeta,
    load: () => import("@/components/ui/scroll/helix-scroll-gallery-preview"),
  },
  {
    slug: "scroll/name-reel",
    docsHref: nameReelMeta.href,
    meta: nameReelMeta,
    load: () => import("@/components/ui/scroll/name-reel-preview"),
  },
  {
    slug: "scroll/orbit-flip-slider",
    docsHref: orbitFlipSliderMeta.href,
    meta: orbitFlipSliderMeta,
    load: () => import("@/components/ui/scroll/orbit-flip-slider-preview"),
  },
  {
    slug: "scroll/radial-scroll-gallery",
    docsHref: radialScrollGalleryMeta.href,
    meta: radialScrollGalleryMeta,
    load: () => import("@/components/ui/scroll/radial-scroll-gallery-preview"),
  },
  {
    slug: "scroll/scroll-based-velocity",
    docsHref: scrollBasedVelocityMeta.href,
    meta: scrollBasedVelocityMeta,
    load: () => import("@/components/ui/scroll/scroll-based-velocity-preview"),
  },
  {
    slug: "scroll/scroll-morph-hero",
    docsHref: scrollMorphHeroMeta.href,
    meta: scrollMorphHeroMeta,
    load: () => import("@/components/ui/scroll/scroll-morph-hero-preview"),
  },
  {
    slug: "scroll/scroll-reel",
    docsHref: scrollReelMeta.href,
    meta: scrollReelMeta,
    load: () => import("@/components/ui/scroll/scroll-reel-preview"),
  },
  {
    slug: "scroll/scrolling-animation",
    docsHref: scrollingAnimationMeta.href,
    meta: scrollingAnimationMeta,
    load: () => import("@/components/ui/scroll/scrolling-animation-preview"),
  },
  {
    slug: "scroll/swing-grid",
    docsHref: swingGridMeta.href,
    meta: swingGridMeta,
    load: () => import("@/components/ui/scroll/swing-grid-preview"),
  },
  {
    slug: "scroll/works-wheel",
    docsHref: worksWheelMeta.href,
    meta: worksWheelMeta,
    load: () => import("@/components/ui/scroll/works-wheel-preview"),
  },
  {
    slug: "stepper",
    docsHref: stepperMeta.href,
    meta: stepperMeta,
    load: () => import("@/components/ui/stepper-preview"),
  },
  {
    slug: "texts/circular-text",
    docsHref: circularTextMeta.href,
    meta: circularTextMeta,
    load: () => import("@/components/ui/texts/circular-text-preview"),
  },
  {
    slug: "texts/highlighter",
    docsHref: highlighterMeta.href,
    meta: highlighterMeta,
    load: () => import("@/components/ui/texts/highlighter-preview"),
  },
  {
    slug: "texts/infinite-ribbon",
    docsHref: infiniteRibbonMeta.href,
    meta: infiniteRibbonMeta,
    load: () => import("@/components/ui/texts/infinite-ribbon-preview"),
  },
  {
    slug: "texts/rotating-text",
    docsHref: rotatingTextMeta.href,
    meta: rotatingTextMeta,
    load: () => import("@/components/ui/texts/rotating-text-preview"),
  },
  {
    slug: "utilities/hitbox",
    docsHref: hitboxMeta.href,
    meta: hitboxMeta,
    load: () => import("@/components/ui/utilities/hitbox-preview"),
  },
  {
    slug: "utilities/hitbox",
    docsHref: hitboxMeta.href,
    meta: hitboxMeta,
    load: () => import("@/components/ui/utilities/hitbox-preview"),
  },
]

const examplesBySlug = new Map(examples.map((entry) => [entry.slug, entry]))
const examplesByDocsHref = new Map(
  examples.map((entry) => [entry.docsHref, entry])
)

export function getExample(slug: string) {
  return examplesBySlug.get(slug)
}

export function getExampleByDocsHref(href: string) {
  return examplesByDocsHref.get(href)
}

export function localePath(pathname: string, locale: string) {
  if (locale === i18n.defaultLanguage) return pathname
  if (pathname === "/") return `/${locale}`
  return `/${locale}${pathname}`
}
