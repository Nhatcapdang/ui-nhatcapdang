"use client"

import type { ReactNode } from "react"
import CardComponent from "./index"
import { CustomizeProvider } from "./customize-ctx"
import type { ComponentCardMeta } from "./customize/types"

export function ComponentCard({
  children,
  hiddenLink = false,
  className,
  name,
  description,
  tags,
  related,
  source,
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
    >
      <CardComponent hiddenLink={hiddenLink} className={className}>
        {children}
      </CardComponent>
    </CustomizeProvider>
  )
}
