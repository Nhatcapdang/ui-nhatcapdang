"use client"

import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import myProfile from "@/my-profile.json"
import { useInterval, useTimeout } from "@mantine/hooks"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"

const WELCOME_TOAST_ID = "welcome-visit"
const WELCOME_TOAST_DELAY_MS = 10_000 // 10 seconds
const WELCOME_TOAST_INTERVAL_MS = 10 * 60 * 1000 // 10 minutes
const WELCOME_IMAGE_SRC = "/videos/kiss-cat.gif"

const socialLinks = [
  {
    href: myProfile.x,
    label: "X",
    variant: "outline",
    logo: "/svgs/x-logo.svg",
  },
  {
    href: myProfile.linkedin,
    label: "LinkedIn",
    variant: "outline",
    logo: "/svgs/linkedin.svg",
  },
  {
    href: myProfile.github,
    label: "GitHub",
    variant: "outline",
    logo: "/svgs/github.svg",
  },
] as const

function WelcomeToastContent() {
  return (
    <div className="flex flex-col gap-3">
      <p>
        More components are on the way as I push toward 1,000 GitHub stars. If
        you're enjoying it, a star means the world—and I'd love to see what you
        build.
      </p>
      <div className="flex flex-wrap gap-2">
        {socialLinks.map((link) => (
          <Button key={link.label} variant={link.variant}>
            <Link
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Image
                src={link.logo}
                alt={link.label}
                width={24}
                height={24}
                className="size-4 dark:invert-100"
                unoptimized
              />
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
          </Button>
        ))}
      </div>
    </div>
  )
}

function showWelcomeToast() {
  toast(
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold">You just made my day!</h2>
      <Image
        alt=""
        className="rounded-md"
        height={56}
        src={WELCOME_IMAGE_SRC}
        unoptimized
        width={100}
      />
    </div>,
    {
      id: WELCOME_TOAST_ID,
      closeButton: true,
      duration: Number.POSITIVE_INFINITY,
      description: <WelcomeToastContent />,
    }
  )
}

export function WelcomeToast() {
  useTimeout(showWelcomeToast, WELCOME_TOAST_DELAY_MS, {
    autoInvoke: true,
  })

  useInterval(showWelcomeToast, WELCOME_TOAST_INTERVAL_MS, {
    autoInvoke: true,
  })

  return null
}
