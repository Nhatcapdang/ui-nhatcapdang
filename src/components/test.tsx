"use client"

import { StepperFormDemo } from "@/blocks/auth/multi-step-form"
import { NhatcapdangShader } from "@/nhatcapdang"
import { SlideCommitPreview } from "./ui/buttons/slide-commit-preview"
import CardComponent from "./ui/card-component"
import { CustomizeProvider } from "./ui/card-component/customize-ctx"
import InvertedCursor from "./ui/cursors/inverted-cursor"
import { MagneticText } from "./ui/cursors/magnetic-text"
import ImageTrail from "./ui/cursors/trailing-image"
import ImageTrailingPreview from "./ui/cursors/trailing-image-preview"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card"
import LinkPreview from "./ui/link-preview"
import { SidebarPreview } from "./ui/navigation/sidebar-preview"
import { SwingGrid } from "./ui/scroll/swing-grid"
import { RotatingText } from "./ui/texts/rotating-text"

export default function Test() {
  return (
    <div>
      {/* <InvertedCursor /> */}
      <div className="flex flex-col items-center gap-8">
        <MagneticText text="CREATE" hoverText="ELEVATE" />
        <MagneticText text="VISION" hoverText="DESIGN" />
      </div>
      <SidebarPreview />
      <NhatcapdangShader />
      <StepperFormDemo />
      <LinkPreview url="https://motion-brew.com/">Slide commit</LinkPreview>
      <HoverCard>
        <HoverCardTrigger>Slide commit</HoverCardTrigger>
        <HoverCardContent className="w-80 overflow-hidden p-0">
          <div className="flex min-h-36 items-center justify-center bg-background px-4 py-8">
            <CustomizeProvider
              name="Slide commit"
              description="A slide commit button."
              tags={["Buttons", "Drag", "Motion"]}
              related={["Download", "Receipt", "Fuse", "Magnetic"]}
              source={["src/components/ui/buttons/slide-commit.tsx"]}
            >
              <SlideCommitPreview />
            </CustomizeProvider>
          </div>
          <div className="border-t px-3 py-2.5">
            <p className="font-medium">Slide commit</p>
            <p className="mt-1 text-muted-foreground">A slide commit button.</p>
          </div>
        </HoverCardContent>
      </HoverCard>
      <div className="verflow-auto">
        <SwingGrid
          columns={4}
          tilt={0}
          columnSwing={36}
          rowSwing={36}
          className="h-screen"
        />
        <div className="h-screen">das</div>
        <div className="h-screen"></div>
        <div className="h-screen"></div>
        <div className="h-screen"></div>
      </div>
      <CustomizeProvider
        name="Image trail"
        description="Moving the pointer drops see-through images along the path. They stay put, then fade out."
        tags={["Cursors", "Images", "Motion"]}
        related={["Trailing image"]}
        source={["src/components/ui/image-trail.tsx"]}
      >
        <CardComponent>
          <ImageTrail className="flex h-full w-full" exit="ghost" tilt={20}>
            <p className="flex items-center justify-center text-2xl font-bold text-foreground">
              Move the pointer to leave a trail of images.
            </p>
          </ImageTrail>
        </CardComponent>
      </CustomizeProvider>
      <div className="grid w-full grid-cols-1 gap-4 [contain-intrinsic-size:auto_320px] [content-visibility:auto] lg:grid-cols-2">
        <CustomizeProvider
          name="Trailing image"
          description="A trailing effect where the images move with the mouse."
          tags={["Cursors", "Images", "Motion"]}
          related={["Download", "Receipt", "Fuse", "Magnetic"]}
          source={["src/components/ui/cursors/trailing-image.tsx"]}
        >
          <CardComponent>
            <ImageTrailingPreview />
          </CardComponent>
        </CustomizeProvider>
        {Array.from({ length: 10 }).map((_, index) => (
          <CustomizeProvider
            key={index}
            name="Slide commit"
            description="A slide commit button."
            tags={["Buttons", "Drag", "Motion"]}
            related={["Download", "Receipt", "Fuse", "Magnetic"]}
            source={["src/components/ui/buttons/slide-commit.tsx"]}
          >
            <CardComponent key={index}>
              <SlideCommitPreview />
            </CardComponent>
          </CustomizeProvider>
        ))}
        {Array.from({ length: 10 }).map((_, index) => (
          <CustomizeProvider
            key={index}
            name="Rotating text"
            description="A text that rotates around a circle."
            tags={["Text", "Motion"]}
            related={["Download", "Receipt", "Fuse", "Magnetic"]}
            source={["src/components/ui/texts/rotating-text.tsx"]}
          >
            <CardComponent>
              <RotatingText text="Nhat Cap Dang • " />
            </CardComponent>
          </CustomizeProvider>
        ))}
      </div>
    </div>
  )
}
