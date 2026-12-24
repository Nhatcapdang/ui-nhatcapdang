import { statSync } from "node:fs"
import type { MetadataRoute } from "next"

import { i18n } from "@/lib/i18n"
import { source } from "@/lib/source"
import myProfile from "@/my-profile.json"

const siteUrl = myProfile["ui-domain"]

function absoluteUrl(pathname: string) {
  if (pathname === "/") {
    return siteUrl
  }

  return `${siteUrl}${pathname}`
}

function localePath(pathname: string, locale: string) {
  if (locale === i18n.defaultLanguage) {
    return pathname
  }

  if (pathname === "/") {
    return `/${locale}`
  }

  return `/${locale}${pathname}`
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

function pathWithoutLocale(url: string, locale?: string) {
  if (!locale || locale === i18n.defaultLanguage) {
    return url
  }

  const prefix = `/${locale}`

  if (url === prefix) {
    return "/"
  }

  if (url.startsWith(`${prefix}/`)) {
    return url.slice(prefix.length)
  }

  return url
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
    alternates: languageAlternates(pathWithoutLocale(page.url, page.locale)),
  }))

  return [...homeEntries, ...docsEntries]
}
