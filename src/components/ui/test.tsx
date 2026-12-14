import CardComp from "./card-component/card-comp"
import { CustomizeProvider } from "./card-component/customize-ctx"
import { SlideCommitDemo } from "./card-component/slide-commit-demo"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card"
import LinkPreview from "./link-preview"
import { RotatingText } from "./texts/rotating-text"

const slideCommit = {
  name: "Slide commit",
  description:
    "Slide to confirm: drag the handle past the line and it commits with a spinner and a green check; let go early and it springs home.",
  href: "/docs/buttons/slide-commit",
  tags: ["Buttons", "Drag", "Motion"],
  related: ["Download", "Receipt", "Fuse", "Magnetic"],
  source: "src/components/ui/buttons/slide-commit.tsx",
} as const

export default function Test() {
  return (
    <div>
      <LinkPreview url="https://motion-brew.com/">Slide commit</LinkPreview>
      <HoverCard>
        <HoverCardTrigger href={slideCommit.href}>
          {slideCommit.name}
        </HoverCardTrigger>
        <HoverCardContent className="w-80 overflow-hidden p-0">
          <div className="flex min-h-36 items-center justify-center bg-background px-4 py-8">
            <CustomizeProvider
              name={slideCommit.name}
              description={slideCommit.description}
              tags={slideCommit.tags}
              related={slideCommit.related}
              source={slideCommit.source}
            >
              <SlideCommitDemo />
            </CustomizeProvider>
          </div>
          <div className="border-t px-3 py-2.5">
            <p className="font-medium">{slideCommit.name}</p>
            <p className="mt-1 text-muted-foreground">
              {slideCommit.description}
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
        <CustomizeProvider
          name={slideCommit.name}
          description={slideCommit.description}
          tags={slideCommit.tags}
          related={slideCommit.related}
          source={slideCommit.source}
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
      </div>
    </div>
  )
}
