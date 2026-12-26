import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock"
import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import { ComponentProps } from "react"
import CardComponent from "./ui/card-component"
import { ComponentCard } from "./ui/card-component/component-card"
import { CustomizeProvider } from "./ui/card-component/customize-ctx"
import { FileSource } from "./ui/card-component/file-source"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    pre: ({ ref: _ref, ...props }: ComponentProps<"pre">) => (
      <CodeBlock {...props}>
        <Pre>{props.children}</Pre>
      </CodeBlock>
    ),
    ...components,
    CustomizeProvider,
    CardComponent,
    ComponentCard,
    FileSource,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
