"use client"

import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"
import { useEffect, useState } from "react"
import { Spinner } from "../spinner"
import { readSourceFile } from "./read-source"

const LANG_BY_EXT: Record<string, string> = {
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "jsx",
  css: "css",
  mdx: "mdx",
  json: "json",
}

interface FileSourceProps {
  path: string
}

function langFromPath(filePath: string) {
  const ext = filePath.split(".").pop()?.toLowerCase() ?? ""
  return LANG_BY_EXT[ext] ?? "text"
}

interface SourceResult {
  path: string
  code?: string
  error?: string
}

export function FileSource({ path }: FileSourceProps) {
  const [result, setResult] = useState<SourceResult | null>(null)

  useEffect(() => {
    let active = true

    readSourceFile(path)
      .then((text) => {
        if (active) setResult({ path, code: text })
      })
      .catch((err: unknown) => {
        if (!active) return
        setResult({
          path,
          error: err instanceof Error ? err.message : "Could not read file",
        })
      })

    return () => {
      active = false
    }
  }, [path])

  const current = result?.path === path ? result : null

  if (current?.error) {
    return <p className="px-2 text-sm text-destructive">{current.error}</p>
  }

  if (!current?.code) {
    return <Spinner className="mx-auto h-full" />
  }

  const code = current.code

  const title = path.split("/").pop() ?? path

  return (
    <div className="flex h-full min-h-0 flex-col">
      <DynamicCodeBlock
        lang={langFromPath(path)}
        code={code}
        codeblock={{
          title,
          "data-line-numbers": true,
          className: "my-0 flex h-full min-h-0 flex-col rounded-2xl",
          viewportProps: {
            className: "max-h-none min-h-0 flex-1",
          },
        }}
      />
    </div>
  )
}
