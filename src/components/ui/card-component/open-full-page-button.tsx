"use client"

import { getExampleByDocsHref, localePath } from "@/lib/examples"
import { DynamicLink } from "fumadocs-core/dynamic-link"
import { Maximize2 } from "lucide-react"
import { useParams } from "next/navigation"
import { Button } from "../button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip"
import { useCustomizeContext } from "./customize-ctx"

export function OpenFullPageButton({ className }: { className?: string }) {
  const { name, href } = useCustomizeContext()
  const { lang } = useParams<{ lang: string }>()
  const example = href ? getExampleByDocsHref(href) : undefined

  if (!example) return null

  const previewHref = localePath(`/examples/${example.slug}`, lang)

  return (
    <TooltipProvider delay={100}>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Open ${name} full page`}
              className={className}
              nativeButton={false}
              render={<DynamicLink href={previewHref} rel="noreferrer" />}
            >
              <Maximize2 aria-hidden="true" />
            </Button>
          }
        />
        <TooltipContent className="rounded-md bg-foreground px-3 py-1.5 text-xs text-background">
          Open full page
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
