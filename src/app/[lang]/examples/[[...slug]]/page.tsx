import { ExamplePreviewLayout } from "@/components/layouts/example-preview-layouts"
import { CustomizeProvider } from "@/components/ui/card-component/customize-ctx"
import { examples, getExample, localePath } from "@/lib/examples"
import { i18n } from "@/lib/i18n"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

function slugFromParams(slug?: string[]) {
  return slug?.join("/") ?? ""
}

export default async function ExamplePreviewPage(
  props: PageProps<"/[lang]/examples/[[...slug]]">
) {
  const params = await props.params
  const slug = slugFromParams(params.slug)
  const example = getExample(slug)
  if (!example) notFound()

  const { default: Preview } = await example.load()
  const locale = params.lang

  return (
    <ExamplePreviewLayout
      name={example.meta.name}
      slug={example.slug}
      docsHref={localePath(example.docsHref, locale)}
      source={example.meta.source}
    >
      <CustomizeProvider {...example.meta}>
        <Preview />
      </CustomizeProvider>
    </ExamplePreviewLayout>
  )
}

export function generateStaticParams() {
  return i18n.languages.flatMap((lang) =>
    examples.map((entry) => ({
      lang,
      slug: entry.slug.split("/"),
    }))
  )
}

export async function generateMetadata(
  props: PageProps<"/[lang]/examples/[[...slug]]">
): Promise<Metadata> {
  const params = await props.params
  const example = getExample(slugFromParams(params.slug))
  if (!example) notFound()

  return {
    title: `${example.meta.name} preview`,
    description: example.meta.description,
    robots: {
      index: false,
      follow: false,
    },
  }
}
