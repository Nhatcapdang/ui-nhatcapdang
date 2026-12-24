"use server"

import { readFile } from "node:fs/promises"
import path from "node:path"

const SOURCE_ROOT = path.join(process.cwd(), "src")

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
  const insideSrc = relative.startsWith("src/")
    ? relative.slice("src/".length)
    : ""
  const outside =
    path.isAbsolute(filePath) ||
    relative.split("/").includes("..") ||
    insideSrc.length === 0 ||
    insideSrc.startsWith("/") ||
    !ALLOWED_EXT.has(ext)

  if (outside) {
    throw new Error("Source path must stay inside src")
  }

  const absolute = path.join(process.cwd(), "src", insideSrc)
  const rootPrefix = `${SOURCE_ROOT}${path.sep}`
  if (!absolute.startsWith(rootPrefix)) {
    throw new Error("Source path must stay inside src")
  }

  return readFile(absolute, "utf8")
}

export async function readSourceFiles(filePaths: string[]) {
  return Promise.all(
    filePaths.map(async (filePath) => ({
      path: filePath,
      content: await readSourceFile(filePath),
    }))
  )
}
