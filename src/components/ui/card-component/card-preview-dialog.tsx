"use client"

import { Badge } from "@/components/ui/badge"
import { useClipboard } from "@mantine/hooks"
import { ArrowUpRight, Check, Share, Smartphone, XIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { Suspense } from "react"
import { Button } from "../button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "../dialog"
import { Iphone } from "../iphone"
import { Skeleton } from "../skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip"
import { CopyPromptButton } from "./copy-prompt-button"
import { CustomizeFields, useCustomizeContext } from "./customize-ctx"
import { FileSource } from "./file-source"
import { OpenFullPageButton } from "./open-full-page-button"

// const TOOLS = [
//   [MessageSquare, "Feedback"],
//   [Bug, "Report a bug"],
// ] as const

const Tools = () => {
  const { copied, copy } = useClipboard({ timeout: 2000 })
  return (
    <TooltipProvider delay={100}>
      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Share"
                className="shrink-0 rounded-full"
                onClick={() => {
                  copy(window.location.href)
                }}
              >
                {copied ? (
                  <Check data-icon="inline-start" />
                ) : (
                  <Share data-icon="inline-start" />
                )}
              </Button>
            }
          />
          <TooltipContent className="rounded-md bg-foreground px-3 py-1.5 text-xs text-background">
            Share
          </TooltipContent>
        </Tooltip>
        {/* {TOOLS.map(([Icon, label]) => (
          <Tooltip key={label}>
            <TooltipTrigger
              render={
                <Button
                  key={label}
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={label}
                  className="shrink-0 rounded-full"
                >
                  <Icon />
                </Button>
              }
            />
            <TooltipContent className="rounded-md bg-foreground px-3 py-1.5 text-xs text-background">
              {label}
            </TooltipContent>
          </Tooltip>
        ))} */}
      </div>
    </TooltipProvider>
  )
}
export default function CardPreviewDialog({
  children,
}: {
  children: React.ReactNode
}) {
  const { name, description, tags, related, source } = useCustomizeContext()
  const router = useRouter()

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Open component"
            className="rounded-full"
          >
            <ArrowUpRight />
          </Button>
        }
      />
      {
        <DialogContent
          showCloseButton={false}
          className="flex h-dvh w-full max-w-none flex-col gap-0 overflow-hidden rounded-none bg-background p-0 text-base text-foreground ring-0 sm:h-[min(860px,calc(100dvh-2rem))] sm:w-[min(1120px,calc(100%-2rem))] sm:max-w-none sm:rounded-[28px] sm:ring-1 sm:ring-border"
        >
          <div className="relative grid min-h-0 flex-1 grid-cols-1 grid-rows-[minmax(0,1fr)_minmax(0,min(42dvh,22rem))] lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)] lg:grid-rows-1">
            <aside className="order-2 flex min-h-0 flex-col justify-between gap-4 overflow-y-auto border-t bg-card p-4 text-card-foreground md:p-5 lg:order-1 lg:gap-6 lg:border-e lg:border-t-0 lg:p-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <DialogTitle className="text-base font-semibold tracking-tight sm:text-[18px]">
                    {name}
                  </DialogTitle>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        size="lg"
                        radius="full"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <DialogDescription className="text-[13px] leading-snug text-muted-foreground">
                    {description}
                  </DialogDescription>
                </div>
                <CustomizeFields />
              </div>
              {related.length > 0 && (
                <div>
                  <div className="mb-2 flex items-baseline justify-between">
                    <p className="text-[13px] font-medium text-foreground">
                      Related components
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-[13px]"
                      aria-label="See all"
                      onClick={() => {
                        router.push(".")
                      }}
                    >
                      See all
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {related.map((item) => (
                      <Button
                        key={item}
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          router.push(
                            `${item.toLowerCase().replaceAll(" ", "-")}`
                          )
                        }}
                      >
                        {item}
                        <ArrowUpRight data-icon="inline-end" />
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            <Tabs
              defaultValue="preview"
              className="order-1 h-full min-h-0 gap-0 lg:order-2"
            >
              <DialogClose
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-3 right-3 z-10 rounded-full sm:top-4 sm:right-4"
                    aria-label="Close"
                  >
                    <XIcon />
                  </Button>
                }
              />
              <div className="flex min-h-0 flex-1 flex-col">
                <TabsContent
                  value="preview"
                  className="relative grid min-h-0 place-items-center px-4 sm:px-6 lg:px-8"
                >
                  <Suspense
                    fallback={
                      <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
                    }
                  >
                    {children}
                  </Suspense>
                </TabsContent>
                <TabsContent
                  value="phone"
                  className="relative grid min-h-0 place-items-center overflow-hidden px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
                >
                  <Iphone className="h-full max-h-full w-auto max-w-full">
                    <Suspense
                      fallback={
                        <Skeleton className="absolute top-0 left-0 h-full w-full rounded-(--r)" />
                      }
                    >
                      {children}
                    </Suspense>
                  </Iphone>
                </TabsContent>
                <TabsContent
                  value="source"
                  className="min-h-0 overflow-hidden p-3 sm:px-4 sm:pt-14"
                >
                  {source ? (
                    <FileSource path={source} />
                  ) : (
                    <p className="grid h-full place-items-center text-sm text-muted-foreground">
                      Source
                    </p>
                  )}
                </TabsContent>
              </div>
              <div className="flex min-w-0 px-3 sm:px-4 sm:pb-4 lg:justify-end lg:px-6 lg:pb-5">
                <div className="m-auto flex w-max min-w-0 items-center gap-1 overflow-x-auto rounded-full bg-card p-1 text-card-foreground shadow-sm lg:w-auto">
                  <TabsList className="h-auto shrink-0 rounded-full bg-transparent p-0">
                    <TabsTrigger
                      value="preview"
                      className="h-8 flex-none rounded-full px-2.5 text-[13px] sm:px-3"
                    >
                      Preview
                    </TabsTrigger>
                    <TabsTrigger
                      value="phone"
                      aria-label="Phone preview"
                      className="h-8 flex-none rounded-full px-2.5 text-[13px] sm:px-3"
                    >
                      <Smartphone aria-hidden="true" className="size-4" />
                    </TabsTrigger>
                    <TabsTrigger
                      value="source"
                      className="h-8 flex-none rounded-full px-2.5 text-[13px] sm:px-3"
                    >
                      Source
                    </TabsTrigger>
                  </TabsList>
                  <span className="mx-1 h-4 w-px shrink-0 bg-border" />
                  <Tools />
                  <OpenFullPageButton className="shrink-0 rounded-full" />
                  <CopyPromptButton />
                </div>
              </div>
            </Tabs>
          </div>
        </DialogContent>
      }
    </Dialog>
  )
}
