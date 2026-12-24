"use client"

import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock"
import { File, Files, Folder } from "fumadocs-ui/components/files"
import { useEffect, useMemo, useState } from "react"
import { Spinner } from "../spinner"
import { readSourceFile, readSourceFiles } from "./read-source"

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
  path: string | readonly string[]
}

interface SourceFile {
  path: string
  content: string
}

interface TreeNode {
  name: string
  path?: string
  children: TreeNode[]
}

interface SourceResult {
  key: string
  files?: SourceFile[]
  error?: string
}

function langFromPath(filePath: string) {
  const ext = filePath.split(".").pop()?.toLowerCase() ?? ""
  return LANG_BY_EXT[ext] ?? "text"
}

function toPaths(path: string | readonly string[]) {
  return typeof path === "string" ? [path] : [...path]
}

function commonDirPrefix(paths: string[]) {
  if (paths.length === 0) return ""

  const split = paths.map((filePath) => filePath.split("/").filter(Boolean))
  const first = split[0] ?? []
  let index = 0

  while (index < first.length - 1) {
    const part = first[index]
    const shared = split.every(
      (parts) => parts[index] === part && parts.length > index + 1
    )
    if (!shared) break
    index += 1
  }

  return first.slice(0, index).join("/")
}

function insertPath(nodes: TreeNode[], parts: string[], fullPath: string) {
  const [head, ...rest] = parts
  if (!head) return

  let node = nodes.find((entry) => entry.name === head)
  if (!node) {
    node = { name: head, children: [] }
    nodes.push(node)
  }

  if (rest.length === 0) {
    node.path = fullPath
    return
  }

  insertPath(node.children, rest, fullPath)
}

function sortTree(nodes: TreeNode[]) {
  nodes.sort((a, b) => {
    const aFolder = a.children.length > 0
    const bFolder = b.children.length > 0
    if (aFolder !== bFolder) return aFolder ? -1 : 1
    return a.name.localeCompare(b.name)
  })

  for (const node of nodes) sortTree(node.children)
}

function buildTree(files: SourceFile[]) {
  const prefix = commonDirPrefix(files.map((file) => file.path))
  const roots: TreeNode[] = []

  for (const file of files) {
    const relative = prefix
      ? file.path.slice(prefix.length).replace(/^\//, "")
      : file.path
    insertPath(roots, relative.split("/").filter(Boolean), file.path)
  }

  sortTree(roots)
  return roots
}

function FileTree({
  nodes,
  selected,
  onSelect,
}: {
  nodes: TreeNode[]
  selected: string
  onSelect: (path: string) => void
}) {
  return nodes.map((node) => {
    if (node.children.length > 0) {
      return (
        <Folder key={node.name} name={node.name} defaultOpen>
          <FileTree
            nodes={node.children}
            selected={selected}
            onSelect={onSelect}
          />
        </Folder>
      )
    }

    const path = node.path ?? node.name
    const isSelected = path === selected

    return (
      <button
        key={path}
        type="button"
        aria-current={isSelected ? "true" : undefined}
        className="w-full text-start"
        onClick={() => onSelect(path)}
      >
        <File
          name={node.name}
          className={
            isSelected ? "bg-fd-accent text-fd-accent-foreground" : undefined
          }
        />
      </button>
    )
  })
}

function SourceCode({ path, code }: { path: string; code: string }) {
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

export function FileSource({ path }: FileSourceProps) {
  const paths = useMemo(() => toPaths(path), [path])
  const key = paths.join("\0")
  const [result, setResult] = useState<SourceResult | null>(null)
  const [selected, setSelected] = useState(paths[0] ?? "")

  useEffect(() => {
    let active = true
    const nextPaths = key.length > 0 ? key.split("\0") : []
    setSelected(nextPaths[0] ?? "")

    const firstPath = nextPaths[0]
    const load =
      nextPaths.length === 1 && firstPath
        ? readSourceFile(firstPath).then((content) => [
            { path: firstPath, content },
          ])
        : readSourceFiles(nextPaths)

    load
      .then((files) => {
        if (active) setResult({ key, files })
      })
      .catch((err: unknown) => {
        if (!active) return
        setResult({
          key,
          error: err instanceof Error ? err.message : "Could not read file",
        })
      })

    return () => {
      active = false
    }
  }, [key])

  const current = result?.key === key ? result : null

  if (current?.error) {
    return <p className="px-2 text-sm text-destructive">{current.error}</p>
  }

  if (!current?.files?.length) {
    return <Spinner className="mx-auto h-full" />
  }

  const files = current.files
  const activePath =
    files.find((file) => file.path === selected)?.path ?? files[0]?.path ?? ""
  const activeFile = files.find((file) => file.path === activePath) ?? files[0]

  if (!activeFile) {
    return <p className="text-sm text-muted-foreground">No files to show.</p>
  }

  if (files.length === 1) {
    return <SourceCode path={activeFile.path} code={activeFile.content} />
  }

  return (
    <div className="grid h-full min-h-0 gap-3 lg:grid-cols-[minmax(15rem,15rem)_minmax(0,1fr)]">
      <Files className="overflow-auto">
        <FileTree
          nodes={buildTree(files)}
          selected={activeFile.path}
          onSelect={setSelected}
        />
      </Files>
      <SourceCode path={activeFile.path} code={activeFile.content} />
    </div>
  )
}
