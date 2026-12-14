import defaultMdxComponents from "fumadocs-ui/mdx"
import type { MDXComponents } from "mdx/types"
import { SlideCommitDemo } from "../components/ui/card-component/slide-commit-demo"
import { SlideCommit } from "./ui/buttons/slide-commit"
import { RotatingText } from "./ui/texts/rotating-text"
import CardComp from "./ui/card-component/card-comp"
import { CustomizeProvider } from "./ui/card-component/customize-ctx"
import { FileSource } from "./ui/card-component/file-source"
import Test from "./ui/test"

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...components,
    Test,
    CustomizeProvider,
    CardComp,
    SlideCommitDemo,
    SlideCommit,
    RotatingText,
    FileSource,
  } satisfies MDXComponents
}

export const useMDXComponents = getMDXComponents

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>
}
