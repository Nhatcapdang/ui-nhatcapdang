import { i18n, localeFromPathname, localePath } from "@/lib/i18n"
import myProfile from "@/my-profile.json"
import {
  registryItemSchema,
  type RegistryItem,
} from "@/schemas/registry-item"

const homepage = myProfile["ui-domain"]

export function toRegistryName(name: string) {
  return name.trim().toLowerCase().replaceAll(" ", "-")
}

export function docsPathFromIndex(index: string, slug: string, locale: string) {
  const prefix = localePath("/docs", locale)
  const pattern = new RegExp(
    `\\]\\((${prefix}(?:/[^)\\s]+)*/${slug}\\.md|${prefix}/${slug}\\.md)\\)`
  )
  const match = index.match(pattern)
  return match?.[1]?.replace(/\.md$/, "") ?? null
}

export function docsPathFromPathname(pathname: string, slug: string) {
  const path = pathname.replace(/\/$/, "") || "/"
  if (
    i18n.languages.some((locale) => path === localePath(`/docs/${slug}`, locale))
  ) {
    return path
  }
  if (path.endsWith(`/${slug}`) && path.includes("/docs/")) return path
  return null
}

function normalize(markdown: string) {
  return markdown.replaceAll("\r\n", "\n")
}

function section(markdown: string, heading: string) {
  const text = normalize(markdown)
  const start = text.search(new RegExp(`^## ${heading}\\b`, "m"))
  if (start === -1) return ""
  const from = text.indexOf("\n", start)
  if (from === -1) return ""
  const rest = text.slice(from + 1)
  const next = rest.search(/^## /m)
  return (next === -1 ? rest : rest.slice(0, next)).trim()
}

function firstTsx(markdown: string) {
  return (
    normalize(markdown).match(/```tsx\n([\s\S]*?)```/)?.[1]?.trim() ?? ""
  )
}

function installNote(markdown: string) {
  return (
    normalize(markdown)
      .split("\n")
      .map((line) => line.trim())
      .find(
        (line) =>
          line.startsWith("The CLI ") ||
          line.startsWith("This creates ") ||
          line.startsWith("It needs ")
      ) ?? ""
  )
}

function fileTargets(item: RegistryItem) {
  return (item.files ?? []).map((file) => file.target ?? file.path)
}

function list(values: readonly string[]) {
  if (values.length === 0) return ""
  if (values.length === 1) return values[0]
  if (values.length === 2) return `${values[0]} and ${values[1]}`
  return `${values.slice(0, -1).join(", ")}, and ${values.at(-1)}`
}

export function buildInstallPrompt({
  item,
  markdown,
  docsPath,
  fallbackTitle,
  fallbackDescription,
}: {
  item: RegistryItem
  markdown: string
  docsPath: string
  fallbackTitle: string
  fallbackDescription: string
}) {
  const title = item.title ?? fallbackTitle
  const description = item.description ?? fallbackDescription
  const targets = fileTargets(item)
  const dependencies = item.dependencies ?? []
  const registryDependencies = item.registryDependencies ?? []
  const usage = firstTsx(section(markdown, "Usage"))
  const props = section(markdown, "Props").replaceAll(/ \[#[^\]]+\]/g, "")
  const note = installNote(section(markdown, "Installation"))
  const created =
    targets.length > 0
      ? `This creates ${list(targets.map((target) => `\`${target}\``))}`
      : ""
  const installed =
    dependencies.length > 0
      ? `${created ? " and installs " : "This installs "}${list(
          dependencies.map((dep) => `\`${dep}\``)
        )}`
      : ""
  const registryNote =
    registryDependencies.length > 0
      ? `Registry dependencies: ${list(registryDependencies)}.`
      : ""

  const lines = [
    `Add the "${title}" component from UI Nhatcapdang.`,
    "",
    description,
    "",
    "1. Install it with the shadcn CLI (it also installs dependencies and merges any keyframes into the global CSS):",
    "",
    `   npx shadcn@latest add ${homepage}/r/${item.name}.json`,
    "",
  ]

  if (note) {
    lines.push(`   ${note}`, "")
  } else {
    if (created || installed) {
      lines.push(`   ${created}${installed}.`, "")
    }
    lines.push(
      "   It needs Tailwind CSS v4 and the cn() helper from lib/utils (present in every shadcn/ui project).",
      ""
    )
  }
  if (registryNote) lines.push(`   ${registryNote}`, "")

  if (usage) {
    lines.push("2. Use it like this:", "", "```tsx", usage, "```", "")
  }

  if (props) {
    lines.push("Props:", "", props, "")
  }

  lines.push(`Docs: ${homepage}${docsPath}`)

  return lines.join("\n").trim() + "\n"
}

export async function loadInstallPrompt({
  name,
  description,
  pathname,
}: {
  name: string
  description: string
  pathname: string
}) {
  const slug = toRegistryName(name)
  const locale = localeFromPathname(pathname)
  const itemResponse = await fetch(`/r/${slug}.json`)
  if (!itemResponse.ok) {
    throw new Error(`Registry item "${slug}" was not found.`)
  }

  const parsed = registryItemSchema.safeParse(await itemResponse.json())
  if (!parsed.success) {
    throw new Error(`Registry item "${slug}" is invalid.`)
  }

  let docsPath = docsPathFromPathname(pathname, slug)
  if (!docsPath) {
    const indexResponse = await fetch("/llms.txt")
    const index = indexResponse.ok ? await indexResponse.text() : ""
    docsPath = docsPathFromIndex(index, slug, locale)
  }
  if (!docsPath) {
    throw new Error(`Docs page for "${slug}" was not found.`)
  }

  const markdownResponse = await fetch(`${docsPath}.md`)
  const markdown = markdownResponse.ok ? await markdownResponse.text() : ""

  return buildInstallPrompt({
    item: parsed.data,
    markdown,
    docsPath,
    fallbackTitle: name,
    fallbackDescription: description,
  })
}
