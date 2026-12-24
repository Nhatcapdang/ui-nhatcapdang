import { Feedback } from "@/components/feedback/client"
import { getMDXComponents } from "@/components/mdx"
import { onPageFeedbackAction } from "@/lib/github"
import { getOgImageUrl } from "@/lib/og"
import { source } from "@/lib/source"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from "fumadocs-ui/layouts/docs/page"
import { createRelativeLink } from "fumadocs-ui/mdx"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

export default async function Page(
  props: PageProps<"/[lang]/docs/[[...slug]]">
) {
  const params = await props.params
  const page = source.getPage(params.slug, params.lang)
  if (!page) notFound()

  const { body: MDX, toc } = await page.data.load()

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      <span className="text-sm text-foreground/40">
        <b>💡Keep in mind: </b>
        Some components on this site are inspired by or recreated from existing
        work across the web. I&apos;m not here to take credit; just to learn,
        experiment, and sometimes push things a bit further. If something looks
        familiar and I forgot to mention you, reach out and I&apos;ll fix that
        right away.
      </span>
      <Feedback onSendAction={onPageFeedbackAction} />
    </DocsPage>
  )
}

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(
  props: PageProps<"/[lang]/docs/[[...slug]]">
): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug, params.lang)
  if (!page) notFound()

  const ogImage = getOgImageUrl(
    page.data.title,
    page.data.description ?? undefined
  )

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      title: page.data.title,
      description: page.data.description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.data.title,
      description: page.data.description,
      images: [ogImage],
    },
  }
}
