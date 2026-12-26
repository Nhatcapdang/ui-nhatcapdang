import { Feedback } from "@/components/feedback/client"
import { getMDXComponents } from "@/components/mdx"
import { onPageFeedbackAction, owner, repo } from "@/lib/github"
import { getShareMetadata } from "@/lib/og"
import { source } from "@/lib/source"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/spacious/page"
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
  const markdownUrl = `${page.url}.md`

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      tableOfContent={{
        style: "clerk",
      }}
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
        <DocsTitle className="min-w-0">{page.data.title}</DocsTitle>
        <div className="flex shrink-0 flex-row items-center gap-2">
          <MarkdownCopyButton
            markdownUrl={markdownUrl}
            className="whitespace-nowrap"
          />
          <ViewOptionsPopover
            markdownUrl={markdownUrl}
            githubUrl={`https://github.com/${owner}/${repo}/blob/master/content/docs/${encodeURI(page.path)}`}
          />
        </div>
      </div>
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
        Some Nhatcapdang components are inspired by or recreated from existing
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

  const rawDescription =
    page.data.description ?? "Nhatcapdang UI documentation."
  const description = /nhatcapdang/i.test(rawDescription)
    ? rawDescription
    : `${rawDescription} UI Nhatcapdang.`

  return {
    title: page.data.title,
    description,
    ...getShareMetadata({
      title: `${page.data.title} | Nhatcapdang`,
      description,
      path: page.url,
      type: "article",
      cta: "Read the docs",
    }),
  }
}
