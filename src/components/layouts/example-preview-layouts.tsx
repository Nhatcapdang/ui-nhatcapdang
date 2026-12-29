"use client"

import { Button } from "@/components/ui/button"
import { FileSource } from "@/components/ui/card-component/file-source"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useDisclosure } from "@mantine/hooks"
import { ArrowLeftIcon, CodeIcon, RotateCcwIcon } from "lucide-react"
import Link from "next/link"
import { useState, type ReactNode } from "react"

interface ExamplePreviewLayoutProps {
  name: string
  slug: string
  docsHref?: string
  source?: readonly string[]
  children: ReactNode
}

export function ExamplePreviewLayout({
  name,
  slug,
  docsHref,
  source,
  children,
}: ExamplePreviewLayoutProps) {
  const [replayKey, setReplayKey] = useState(0)
  const [sourceOpen, sourceHandlers] = useDisclosure(false)

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
      <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur-sm">
        <TooltipProvider delay={100}>
          {docsHref ? (
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Back to docs"
                    nativeButton={false}
                    render={<Link href={docsHref} />}
                  >
                    <ArrowLeftIcon aria-hidden="true" />
                  </Button>
                }
              />
              <TooltipContent>Back to docs</TooltipContent>
            </Tooltip>
          ) : null}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{name}</p>
            <p className="truncate font-mono text-xs text-muted-foreground">
              {slug}
            </p>
          </div>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Refresh preview"
                  onClick={() => setReplayKey((key) => key + 1)}
                >
                  <RotateCcwIcon aria-hidden="true" />
                </Button>
              }
            />
            <TooltipContent>Refresh</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={sourceOpen ? "Hide source" : "View source"}
                  aria-pressed={sourceOpen}
                  onClick={sourceHandlers.toggle}
                >
                  <CodeIcon aria-hidden="true" />
                </Button>
              }
            />
            <TooltipContent>
              {sourceOpen ? "Hide source" : "View source"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </header>
      <div
        key={replayKey}
        className="relative flex min-h-0 flex-1 flex-col overflow-auto"
      >
        <div
          data-slot="example-preview"
          className="grid min-h-full w-full flex-1 place-items-center p-4 *:min-w-0"
        >
          {children}
        </div>
      </div>
      <Sheet open={sourceOpen} onOpenChange={sourceHandlers.set}>
        <SheetContent
          side="right"
          className="w-full gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-2xl"
        >
          <SheetHeader className="border-b">
            <SheetTitle>Source</SheetTitle>
            <SheetDescription>Component source for {name}.</SheetDescription>
          </SheetHeader>
          <div className="min-h-0 flex-1 overflow-hidden p-3">
            {source?.length ? (
              <FileSource path={source} />
            ) : (
              <p className="grid h-full place-items-center text-sm text-muted-foreground">
                Source is unavailable.
              </p>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
