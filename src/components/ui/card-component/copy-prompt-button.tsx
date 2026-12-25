"use client"

import { loadInstallPrompt } from "@/lib/install-prompt"
import { useClipboard } from "@mantine/hooks"
import { Check, Copy } from "lucide-react"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "../button"
import { useCustomizeContext } from "./customize-ctx"

export function CopyPromptButton() {
  const { name, description } = useCustomizeContext()
  const pathname = usePathname()
  const { copied, copy } = useClipboard({ timeout: 2000 })
  const [pending, setPending] = useState(false)

  const handleClick = async () => {
    if (pending) return
    setPending(true)
    try {
      const prompt = await loadInstallPrompt({
        name,
        description,
        pathname,
      })
      copy(prompt)
    } catch (error) {
      console.error(error)
    } finally {
      setPending(false)
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      aria-label={copied ? "Copied prompt" : "Copy prompt"}
      className="shrink-0 rounded-full"
      disabled={pending}
      onClick={handleClick}
    >
      {copied ? (
        <Check data-icon="inline-start" />
      ) : (
        <Copy data-icon="inline-start" />
      )}
      <span className="hidden sm:inline">
        {copied ? "Copied prompt" : "Copy prompt"}
      </span>
    </Button>
  )
}
