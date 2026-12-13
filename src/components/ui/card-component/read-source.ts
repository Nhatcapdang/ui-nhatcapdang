"use server"

import { readFile } from "node:fs/promises"
import path from "node:path"

const SOURCE_ROOT = path.resolve(process.cwd(), "src")

const ALLOWED_EXT = new Set([
  "ts",
  "tsx",
  "js",
  "jsx",
  "css",
  "mdx",
  "json",
])

export async function readSourceFile(filePath: string) {
  const relative = filePath.replaceAll("\\", "/")
  const ext = path.extname(relative).slice(1).toLowerCase()
  const outside =
    path.isAbsolute(filePath) ||
    relative.split("/").includes("..") ||
    !relative.startsWith("src/") ||
    !ALLOWED_EXT.has(ext)

  if (outside) {
    throw new Error("Source path must stay inside src")
  }

  const absolute = path.resolve(process.cwd(), relative)
  const rootPrefix = `${SOURCE_ROOT}${path.sep}`
  if (!absolute.startsWith(rootPrefix)) {
    throw new Error("Source path must stay inside src")
  }

  return readFile(absolute, "utf8")
}
