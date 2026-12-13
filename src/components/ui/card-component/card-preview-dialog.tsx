"use client"

import { Badge } from "@/components/ui/badge"
import { InlineSlider } from "@/components/ui/range-slider-inline"
import {
  ArrowUpRight,
  Bug,
  Copy,
  Download,
  MessageSquare,
  XIcon,
} from "lucide-react"
import { Button } from "../button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs"

const TAGS = ["Buttons", "Drag", "Motion"]
const RELATED = [
  "Download button",
  "Receipt button",
  "Fuse button",
  "Magnetic button",
]

export default function CardPreviewDialog({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label="Open component"
        className="text-ink grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-sidebar transition-[background-color,color] duration-200 outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-accent"
      >
        <ArrowUpRight className="size-4" />
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="flex h-[min(860px,calc(100dvh-2rem))] w-[min(1120px,calc(100%-2rem))] max-w-none flex-col gap-0 overflow-hidden rounded-[28px] bg-[#f4f4f4] p-0 text-base ring-0 sm:max-w-none"
      >
        <div className="relative grid min-h-0 flex-1 grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
          <aside className="flex min-h-0 flex-col justify-between gap-6 overflow-y-auto p-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <DialogTitle className="text-[18px] font-semibold tracking-tight text-[#161513]">
                  Slide commit
                </DialogTitle>
                <div className="flex flex-wrap gap-1.5">
                  {TAGS.map((tag) => (
                    <Badge key={tag} variant="outline" size="lg" radius="full">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <DialogDescription className="text-[13px] leading-snug text-[#57544d]">
                  Slide to confirm: drag the handle past the line and it commits
                  with a spinner and a green check; let go early and it springs
                  home.
                </DialogDescription>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-medium text-[#161513]">
                  Customize
                </p>
                <InlineSlider
                  sound
                  defaultValue={48}
                  min={8}
                  max={128}
                  label="Threshold"
                  aria-label="Threshold"
                  formatValueText={(value) => `${value} pixels`}
                />
                <InlineSlider
                  sound
                  defaultValue={48}
                  min={8}
                  max={128}
                  step={8}
                  label="Reset after"
                  aria-label="Reset after"
                  formatValueText={(value) => `${value} pixels`}
                />
              </div>
            </div>
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <p className="text-[13px] font-medium text-[#161513]">
                  More buttons
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-[13px] text-foreground hover:bg-black/5 hover:text-foreground"
                  aria-label="See all"
                >
                  See all
                </Button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {RELATED.map((name) => (
                  <Button
                    key={name}
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[13px] text-foreground hover:bg-black/5"
                  >
                    {name}
                    <ArrowUpRight className="size-3 text-foreground" />
                  </Button>
                ))}
              </div>
            </div>
          </aside>

          <Tabs defaultValue="preview" className="h-full min-h-0 gap-0">
            <DialogClose
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 z-10 rounded-full hover:bg-black/5"
                  aria-label="Close"
                >
                  <XIcon />
                </Button>
              }
            />
            <div className="grid min-h-0 flex-1 place-items-center px-8">
              <TabsContent value="preview">{children}</TabsContent>
              <TabsContent value="source" className="text-sm text-[#8b877d]">
                Source
              </TabsContent>
            </div>
            <div className="flex justify-end px-6 pb-5">
              <div className="flex items-center gap-1 rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                <TabsList className="h-auto rounded-full bg-transparent p-0">
                  <TabsTrigger
                    value="preview"
                    className="h-8 flex-none rounded-full px-3 text-[13px] shadow-none data-active:bg-[#f4f4f4]"
                  >
                    Preview
                  </TabsTrigger>
                  <TabsTrigger
                    value="source"
                    className="h-8 flex-none rounded-full px-3 text-[13px] shadow-none data-active:bg-[#f4f4f4]"
                  >
                    Source
                  </TabsTrigger>
                </TabsList>
                <span className="mx-1 h-4 w-px bg-black/10" />
                {(
                  [
                    [MessageSquare, "Feedback"],
                    [Copy, "Copy"],
                    [Download, "Download"],
                    [Bug, "Report a bug"],
                  ] as const
                ).map(([Icon, label]) => (
                  <Button
                    key={label}
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={label}
                    className="rounded-full"
                  >
                    <Icon />
                  </Button>
                ))}
                <Button type="button" size="sm" className="rounded-full">
                  <Copy data-icon="inline-start" />
                  Copy prompt
                </Button>
              </div>
            </div>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  )
}
