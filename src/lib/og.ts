import type { Metadata } from "next"

export const ogSiteName = "Nhat Cap Dang"

export function getOgImageUrl(
  title: string,
  description?: string,
  cta?: string
) {
  const params = new URLSearchParams({ title })

  if (description) {
    params.set("description", description)
  }

  if (cta) {
    params.set("cta", cta)
  }

  return `/og?${params.toString()}`
}

export function getShareMetadata({
  title,
  description,
  path,
  type = "website",
  cta = "Browse components",
}: {
  title: string
  description?: string
  path?: string
  type?: "website" | "article"
  cta?: string
}): Pick<Metadata, "openGraph" | "twitter"> {
  const ogImage = getOgImageUrl(title, description, cta)
  const imageAlt = description ? `${title}. ${description}` : title

  return {
    openGraph: {
      title,
      description,
      siteName: ogSiteName,
      type,
      ...(path ? { url: path } : {}),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: imageAlt }],
    },
  }
}
