import type { MetadataRoute } from "next"
import { statSync } from "node:fs"

import { i18n, localePath } from "@/lib/i18n"
import { source } from "@/lib/source"
import myProfile from "@/my-profile.json"

const siteUrl = myProfile["ui-domain"]

function absoluteUrl(pathname: string) {
  if (pathname === "/") {
    return siteUrl
  }

  return `${siteUrl}${pathname}`
}

function languageAlternates(pathname: string) {
  return {
    languages: Object.fromEntries(
      i18n.languages.map((locale) => [
        locale,
        absoluteUrl(localePath(pathname, locale)),
      ])
    ),
  }
}

function docsLanguageAlternates(slugs: string[]) {
  return {
    languages: Object.fromEntries(
      i18n.languages.flatMap((locale) => {
        const page = source.getPage(slugs, locale)
        return page ? [[locale, absoluteUrl(page.url)]] : []
      })
    ),
  }
}

function fileModified(absolutePath?: string) {
  if (!absolutePath) {
    return undefined
  }

  try {
    return statSync(absolutePath).mtime
  } catch {
    return undefined
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntries = i18n.languages.map((locale) => ({
    url: absoluteUrl(localePath("/", locale)),
    changeFrequency: "weekly" as const,
    priority: locale === i18n.defaultLanguage ? 1 : 0.8,
    alternates: languageAlternates("/"),
  }))

  const docsEntries = source.getPages().map((page) => ({
    url: absoluteUrl(page.url),
    lastModified: fileModified(page.absolutePath),
    changeFrequency: "weekly" as const,
    priority: page.slugs.length === 0 ? 0.8 : 0.6,
    alternates: docsLanguageAlternates(page.slugs),
  }))

  return [...homeEntries, ...docsEntries]
}
