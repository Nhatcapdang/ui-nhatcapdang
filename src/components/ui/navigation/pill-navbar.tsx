"use client"

/**
 * Pill Navbar
 *
 * A compact top-center capsule with a burger, a theme toggle, and a live
 * clock. Opening the burger widens the pill and slides out Menu, Legal, and
 * Social sections. Click outside or Escape closes it. Theme choice can persist
 * in localStorage. An optional V1 / V2 switch swaps a plain page for a
 * full-bleed image and hides the demo copy.
 */

import {
  useClickOutside,
  useInterval,
  useLocalStorage,
  useMounted,
} from "@mantine/hooks"
import { useHotkey } from "@tanstack/react-hotkeys"
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react"
import * as z from "zod"

import { cn } from "@/lib/utils"

import "./pill-navbar.css"

export const pillNavbarThemeSchema = z.enum(["light", "dark"])
export const pillNavbarModeSchema = z.enum(["v1", "v2"])
export const pillNavbarSocialNameSchema = z.enum([
  "instagram",
  "x",
  "tiktok",
  "youtube",
])

export type PillNavbarTheme = z.infer<typeof pillNavbarThemeSchema>
export type PillNavbarMode = z.infer<typeof pillNavbarModeSchema>
export type PillNavbarSocialName = z.infer<typeof pillNavbarSocialNameSchema>

export interface PillNavbarLink {
  label: string
  href?: string
}

export interface PillNavbarSocial {
  name: PillNavbarSocialName
  href?: string
  label?: string
}

export interface PillNavbarProps {
  links?: PillNavbarLink[]
  legal?: PillNavbarLink[]
  socials?: PillNavbarSocial[]
  menuLabel?: string
  closeLabel?: string
  menuTag?: string
  legalTag?: string
  socialTag?: string
  heading?: string
  text?: string
  image?: string
  defaultTheme?: PillNavbarTheme
  persistTheme?: boolean
  defaultMode?: PillNavbarMode
  showModeSwitch?: boolean
  showClock?: boolean
  /** Draw the demo page behind the navbar. */
  backdrop?: boolean
  /** Pin the navbar inside the parent instead of the window. */
  contained?: boolean
  className?: string
  onToggle?: (open: boolean) => void
  onThemeChange?: (theme: PillNavbarTheme) => void
  onModeChange?: (mode: PillNavbarMode) => void
  onNavigate?: (
    link: PillNavbarLink,
    section: "menu" | "legal" | "social"
  ) => void
}

const DEFAULT_LINKS: PillNavbarLink[] = [
  { label: "About" },
  { label: "Pricing" },
  { label: "Resources" },
  { label: "Our features" },
]

const DEFAULT_LEGAL: PillNavbarLink[] = [
  { label: "Privacy Policy" },
  { label: "Terms & Conditions" },
]

const DEFAULT_SOCIALS: PillNavbarSocial[] = [
  { name: "instagram" },
  { name: "x" },
  { name: "tiktok" },
  { name: "youtube" },
]

const SOCIAL_LABEL: Record<PillNavbarSocialName, string> = {
  instagram: "Instagram",
  x: "X",
  tiktok: "TikTok",
  youtube: "YouTube",
}

const THEME_KEY = "pill-nav-theme"
const DEFAULT_IMAGE = "/images/karina-8.jpg"

function formatTime(date = new Date()) {
  const hours = String(date.getHours()).padStart(2, "0")
  const minutes = String(date.getMinutes()).padStart(2, "0")
  return `${hours}:${minutes}`
}

function parseTheme(
  value: string | undefined,
  fallback: PillNavbarTheme
): PillNavbarTheme {
  const parsed = pillNavbarThemeSchema.safeParse(value)
  return parsed.success ? parsed.data : fallback
}

function SunIcon() {
  return (
    <svg
      className="pill-navbar-sun"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v1.6M12 19.4V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.6M19.4 12H21M4.9 19.1 6 18M18 6l1.1-1.1" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      className="pill-navbar-moon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16.5 13.2A6.4 6.4 0 0 1 10.8 7a6.5 6.5 0 1 0 5.7 6.2Z" />
    </svg>
  )
}

function SocialIcon({ name }: { name: PillNavbarSocialName }) {
  if (name === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="5" />
        <circle cx="12" cy="12" r="3.4" />
        <circle cx="16.6" cy="7.4" r="0.8" fill="currentColor" />
      </svg>
    )
  }

  if (name === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14.7 10.4 21.2 3h-1.6l-5.6 6.4L9.5 3H4.2l6.8 9.8L4.2 21h1.6l6-6.8 4.7 6.8h5.3l-7.1-10.6Zm-2.1 2.4-.7-1-5.5-7.8h2.3l4.4 6.3.7 1 5.8 8.2h-2.3l-4.7-6.7Z" />
      </svg>
    )
  }

  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14.2 3h2.3c.2 1.7 1.2 3.2 2.7 4.1 1 .6 2.1.9 3.3.9v2.4c-1.6 0-3.1-.4-4.4-1.3v6.6c0 3.4-2.8 6.2-6.2 6.2S5.7 19.1 5.7 15.7s2.8-6.2 6.2-6.2c.3 0 .7 0 1 .1v2.5a3.8 3.8 0 0 0-1-.1 3.7 3.7 0 1 0 3.7 3.7V3Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18.1 5 12 5 12 5s-6.1 0-7.7.3A2.7 2.7 0 0 0 2.4 7.2 28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9C5.9 19 12 19 12 19s6.1 0 7.7-.3a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10.2 15.1V8.9L15.5 12l-5.3 3.1Z" />
    </svg>
  )
}

function NavItem({
  href,
  className,
  onClick,
  children,
  label,
}: {
  href?: string
  className: string
  onClick: () => void
  children: ReactNode
  label?: string
}) {
  if (href) {
    return (
      <a href={href} className={className} aria-label={label} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default function PillNavbar({
  links = DEFAULT_LINKS,
  legal = DEFAULT_LEGAL,
  socials = DEFAULT_SOCIALS,
  menuLabel = "Menu",
  closeLabel = "Close",
  menuTag = "Menu",
  legalTag = "Legal",
  socialTag = "Social media",
  heading = "Minimal Pill Navbar",
  text = "A compact capsule that opens into a menu, with a theme switch and a live clock.",
  image = DEFAULT_IMAGE,
  defaultTheme = "light",
  persistTheme = true,
  defaultMode = "v1",
  showModeSwitch = false,
  showClock = true,
  backdrop = false,
  contained = false,
  className,
  onToggle,
  onThemeChange,
  onModeChange,
  onNavigate,
}: PillNavbarProps) {
  const panelId = useId()
  const burgerRef = useRef<HTMLButtonElement>(null)
  const isMounted = useMounted()
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<PillNavbarMode>(defaultMode)
  const [localTheme, setLocalTheme] = useState<PillNavbarTheme>(defaultTheme)
  const [time, setTime] = useState("")
  const [storedTheme, setStoredTheme] = useLocalStorage<PillNavbarTheme>({
    key: THEME_KEY,
    defaultValue: defaultTheme,
    deserialize: (value) => parseTheme(value, defaultTheme),
  })

  const theme = persistTheme ? storedTheme : localTheme

  const closeMenu = useCallback(() => {
    setOpen(false)
    onToggle?.(false)
    burgerRef.current?.focus()
  }, [onToggle])

  const toggleMenu = useCallback(() => {
    setOpen((current) => {
      const next = !current
      onToggle?.(next)
      return next
    })
  }, [onToggle])

  const shellRef = useClickOutside<HTMLElement>(
    () => {
      if (!open) return
      setOpen(false)
      onToggle?.(false)
    },
    ["pointerdown"],
    undefined,
    open
  )

  useHotkey(
    "Escape",
    () => {
      closeMenu()
    },
    { enabled: open }
  )

  const tickClock = useCallback(() => {
    setTime(formatTime())
  }, [])

  const clock = useInterval(tickClock, 30_000)

  useEffect(() => {
    if (!isMounted || !showClock) {
      clock.stop()
      return
    }

    tickClock()
    clock.start()
    return clock.stop
  }, [clock.start, clock.stop, isMounted, showClock, tickClock])

  const applyTheme = (next: PillNavbarTheme) => {
    if (persistTheme) setStoredTheme(next)
    else setLocalTheme(next)
    onThemeChange?.(next)
  }

  const applyMode = (next: PillNavbarMode) => {
    setMode(next)
    onModeChange?.(next)
  }

  const handleNavigate = (
    link: PillNavbarLink,
    section: "menu" | "legal" | "social"
  ) => {
    onNavigate?.(link, section)
  }

  const showPage = backdrop || contained
  const clockLabel = isMounted && time ? time : "\u00a0"

  return (
    <div
      className={cn(
        "pill-navbar",
        showPage && "pill-navbar-backdrop",
        contained && "pill-navbar-contained",
        className
      )}
      data-theme={theme}
      data-mode={mode}
    >
      {showPage ? (
        <div className="pill-navbar-page">
          <div
            className="pill-navbar-bg"
            style={{ backgroundImage: `url("${image}")` }}
          />
          <div className="pill-navbar-demo">
            <h1>{heading}</h1>
            {text ? <p>{text}</p> : null}
          </div>
        </div>
      ) : null}

      <nav
        ref={shellRef}
        className={cn("pill-navbar-shell", open && "is-open")}
        aria-label={menuLabel}
      >
        <div className="pill-navbar-bar">
          <button
            ref={burgerRef}
            type="button"
            className="pill-navbar-burger"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? closeLabel : menuLabel}
            onClick={toggleMenu}
          >
            <span className="pill-navbar-lines" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="pill-navbar-label" aria-hidden="true">
              <span>{menuLabel}</span>
              <span>{closeLabel}</span>
            </span>
          </button>

          <div className="pill-navbar-right">
            <button
              type="button"
              className="pill-navbar-theme"
              aria-label={
                theme === "light"
                  ? "Switch to dark theme"
                  : "Switch to light theme"
              }
              onClick={() => applyTheme(theme === "light" ? "dark" : "light")}
            >
              <SunIcon />
              <MoonIcon />
            </button>
            {showClock ? (
              <time
                className="pill-navbar-time"
                dateTime={isMounted && time ? time : undefined}
              >
                {clockLabel}
              </time>
            ) : null}
          </div>
        </div>

        <div
          id={panelId}
          className="pill-navbar-panel"
          inert={!open ? true : undefined}
        >
          <div className="pill-navbar-inner">
            <section>
              <p className="pill-navbar-tag">{menuTag}</p>
              <div className="pill-navbar-list">
                {links.map((link) => (
                  <NavItem
                    key={link.label}
                    href={link.href}
                    className="pill-navbar-link"
                    onClick={() => handleNavigate(link, "menu")}
                  >
                    {link.label}
                  </NavItem>
                ))}
              </div>
            </section>

            <div className="pill-navbar-divider" />

            <section className="pill-navbar-legal">
              <p className="pill-navbar-tag">{legalTag}</p>
              <div className="pill-navbar-list">
                {legal.map((link) => (
                  <NavItem
                    key={link.label}
                    href={link.href}
                    className="pill-navbar-link"
                    onClick={() => handleNavigate(link, "legal")}
                  >
                    {link.label}
                  </NavItem>
                ))}
              </div>
            </section>

            <section>
              <p className="pill-navbar-tag">{socialTag}</p>
              <div className="pill-navbar-socials">
                {socials.map((social) => {
                  const label = social.label ?? SOCIAL_LABEL[social.name]
                  return (
                    <NavItem
                      key={social.name}
                      href={social.href}
                      className="pill-navbar-social"
                      label={label}
                      onClick={() =>
                        handleNavigate({ label, href: social.href }, "social")
                      }
                    >
                      <SocialIcon name={social.name} />
                    </NavItem>
                  )
                })}
              </div>
            </section>
          </div>
        </div>
      </nav>

      {showModeSwitch ? (
        <div className="pill-navbar-mode" role="group" aria-label="Background">
          <button
            type="button"
            className={mode === "v1" ? "is-active" : undefined}
            aria-pressed={mode === "v1"}
            onClick={() => applyMode("v1")}
          >
            V1
          </button>
          <button
            type="button"
            className={mode === "v2" ? "is-active" : undefined}
            aria-pressed={mode === "v2"}
            onClick={() => applyMode("v2")}
          >
            V2
          </button>
        </div>
      ) : null}
    </div>
  )
}
