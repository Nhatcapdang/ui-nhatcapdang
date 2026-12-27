"use client"

import type { ReactNode } from "react"
import { CustomizeProvider } from "./customize-ctx"
import type { ComponentCardMeta } from "./customize/types"
import CardComponent from "./index"

export function ComponentCard({
  children,
  hiddenLink = false,
  className,
  name,
  description,
  tags,
  related,
  source,
  href,
}: ComponentCardMeta & {
  children: ReactNode
  hiddenLink?: boolean
  className?: string
}) {
  return (
    <CustomizeProvider
      name={name}
      description={description}
      tags={tags}
      related={related}
      source={source}
      href={href}
    >
      <CardComponent hiddenLink={hiddenLink} className={className}>
        {children}
      </CardComponent>
    </CustomizeProvider>
  )
}
