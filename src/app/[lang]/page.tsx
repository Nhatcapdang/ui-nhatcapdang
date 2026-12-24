import { ArrowRightIcon, BlocksIcon, CoffeeIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { FAQ } from "@/components/ui/faq"
import { baseOptions } from "@/lib/layout.shared"
import { getOgImageUrl } from "@/lib/og"
import { cn } from "@/lib/utils"
import { HomeLayout } from "fumadocs-ui/layouts/home"
import {
  NavbarMenu,
  NavbarMenuContent,
  NavbarMenuLink,
  NavbarMenuTrigger,
} from "fumadocs-ui/layouts/home/navbar"
import Image from "next/image"
const { kofi } = await import("@/my-profile.json")

const catalog = [
  { category: "Buttons", count: 14, href: "/docs/buttons" },
  { category: "Texts", count: 12, href: "/docs/texts" },
  { category: "Inputs", count: 14, href: "/docs" },
  { category: "Selection", count: 10, href: "/docs" },
  { category: "Overlays", count: 12, href: "/docs" },
  { category: "Navigation", count: 10, href: "/docs" },
  { category: "Feedback", count: 10, href: "/docs" },
  { category: "Data", count: 14, href: "/docs" },
  { category: "Layout", count: 12, href: "/docs" },
]

const named = [
  {
    title: "Slide commit",
    category: "Buttons",
    href: "/docs/buttons/slide-commit",
  },
  {
    title: "Rotating text",
    category: "Texts",
    href: "/docs/texts/rotating-text",
  },
]

const components = catalog.flatMap((group) =>
  Array.from({ length: group.count }, (_, index) => {
    const namedMatch = named.find(
      (item) => item.category === group.category && index === 0
    )

    if (namedMatch) {
      return {
        id: namedMatch.href,
        title: namedMatch.title,
        category: namedMatch.category,
        href: namedMatch.href,
        placeholder: false,
      }
    }

    return {
      id: `${group.category}-${index + 1}`,
      title: `${group.category} ${String(index + 1).padStart(2, "0")}`,
      category: group.category,
      href: group.href,
      placeholder: true,
    }
  })
)

const questions = [
  {
    value: "what",
    question: "What is this library?",
    answer:
      "An open-source library of UI blocks. Built with React, Tailwind and shadcn/ui. Copy a component and paste it into your project.",
  },
  {
    value: "ready",
    question: "Are the components production-ready?",
    answer:
      "Yes. They are copy-paste React components built with shadcn/ui and Tailwind CSS: open source, accessible, and production-ready.",
  },
  {
    value: "count",
    question: "How many components are there?",
    answer:
      "More than 100. The cards on this page are placeholders until each component is published.",
  },
  {
    value: "start",
    question: "Where do I browse components?",
    answer:
      "Open the docs. Buttons and texts are published now. The rest of the catalog links there until its page is ready.",
  },
  {
    value: "install",
    question: "Do I need to install a package?",
    answer:
      "No runtime package. Copy the component source into a React project that already uses Tailwind CSS and shadcn/ui.",
  },
  {
    value: "support",
    question: "How can I support the project?",
    answer:
      "Buy me a coffee. The link leaves this site and opens Buy Me a Coffee in a new tab.",
  },
]

const presets = [
  { name: "Neutral", swatch: "bg-foreground" },
  { name: "Violet", swatch: "bg-info" },
  { name: "Paper", swatch: "bg-muted-foreground" },
  { name: "Ink", swatch: "bg-primary" },
  { name: "Line", swatch: "bg-border" },
]

const title = "Nhat Cap Dang"
const description =
  "Nhat Cap Dang is a web developer and designer. He is the founder of Nhat Cap Dang."
const ogImage = getOgImageUrl(title, description)

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
}

export default function Page() {
  const featured = components.slice(0, 5)
  const marquee = components.slice(0, 18)

  return (
    <HomeLayout
      {...baseOptions()}
      links={[
        {
          type: "custom",
          // only displayed on navbar, not mobile menu
          on: "nav",
          children: (
            <NavbarMenu>
              <NavbarMenuTrigger>Documentation</NavbarMenuTrigger>
              <NavbarMenuContent>
                <NavbarMenuLink href="/docs">Hello World</NavbarMenuLink>
              </NavbarMenuContent>
            </NavbarMenu>
          ),
        },
        // other items
      ]}
    >
      <div className="dark">
        <div className="min-h-svh bg-background text-foreground">
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:ring-3 focus:ring-ring"
          >
            Skip to content
          </a>
          <main id="content">
            <section className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24">
              <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.7fr)]">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border bg-card px-2 py-1 text-xs">
                    <span className="rounded-full bg-foreground px-1.5 py-0.5 text-[10px] font-medium text-background">
                      New
                    </span>
                    Open source
                  </p>
                  <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
                    Building blocks for the web
                  </h1>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/docs"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-10 px-4"
                      )}
                    >
                      Browse components
                      <ArrowRightIcon aria-hidden="true" />
                    </Link>
                    <a
                      href={kofi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "h-10 bg-card px-4"
                      )}
                    >
                      <CoffeeIcon aria-hidden="true" />
                      Buy me a coffee
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:justify-self-end lg:pb-1">
                  An open-source library of UI blocks. Built with React,
                  Tailwind and shadcn/ui. Copy-paste React components. Open
                  source, accessible, production-ready.
                </p>
              </div>
              <HeroStage />
            </section>
            <section
              aria-labelledby="inside-heading"
              className="scroll-mt-20 border-t"
            >
              <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <h2
                  id="inside-heading"
                  className="text-3xl font-medium tracking-tight"
                >
                  What&apos;s inside
                </h2>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  <article className="rounded-2xl border bg-card/60 p-4 md:col-span-1">
                    <div className="flex min-h-36 flex-wrap content-center gap-2">
                      {components.slice(0, 10).map((item) => (
                        <span
                          key={item.id}
                          className="rounded-full border bg-background px-2.5 py-1 text-xs text-muted-foreground"
                        >
                          {item.title}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-4 text-base font-medium">
                      100+ components
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Buttons, text, inputs, overlays, and layout. The names
                      below are placeholders until each block is added.
                    </p>
                  </article>
                  <article className="rounded-2xl border bg-card/60 p-4">
                    <div className="flex min-h-36 items-center justify-center gap-2">
                      {["Copy", "Paste", "Ship"].map((label) => (
                        <span
                          key={label}
                          className="grid size-12 place-items-center rounded-xl border bg-background text-[10px] text-muted-foreground"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                    <h3 className="mt-4 text-base font-medium">
                      Copy and paste
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Source you own. No wrapper library and no runtime
                      dependency.
                    </p>
                  </article>
                  <article className="rounded-2xl border bg-card/60 p-4">
                    <div className="flex min-h-36 items-center justify-center">
                      <div className="grid size-28 place-items-center rounded-full border border-dashed">
                        <div className="grid size-16 place-items-center rounded-full border bg-background">
                          <BlocksIcon
                            aria-hidden="true"
                            className="size-5 text-muted-foreground"
                          />
                        </div>
                      </div>
                    </div>
                    <h3 className="mt-4 text-base font-medium">
                      Ready for production
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      Built with React, Tailwind and shadcn/ui. Accessible and
                      open source.
                    </p>
                  </article>
                </div>
              </div>
            </section>
            <div aria-hidden="true" className="overflow-hidden border-y py-3">
              <div className="flex w-max">
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    className="flex shrink-0 animate-marquee gap-3 pr-3 motion-reduce:animate-none"
                  >
                    {marquee.map((item) => (
                      <li
                        key={`${copy}-${item.id}`}
                        className="rounded-full border bg-card px-3 py-1 text-xs whitespace-nowrap text-muted-foreground"
                      >
                        {item.title}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
            <section
              id="components"
              aria-labelledby="components-heading"
              className="scroll-mt-20"
            >
              <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                <h2
                  id="components-heading"
                  className="text-3xl font-medium tracking-tight"
                >
                  See them in action
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {components.length} placeholder cards stand in for the
                  library. Slide commit and rotating text already link to the
                  docs.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-6">
                  {featured.map((item, index) => (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={cn(
                        "group flex flex-col overflow-hidden rounded-2xl border bg-card/70 transition-colors duration-200 hover:bg-card",
                        index < 2 ? "md:col-span-3" : "md:col-span-2"
                      )}
                    >
                      <PlaceholderPreview index={index} tall={index < 2} />
                      <span className="flex items-center justify-between gap-3 border-t px-4 py-3">
                        <span className="text-sm font-medium">
                          {item.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          {item.placeholder ? "Placeholder" : item.category}
                          <ArrowRightIcon
                            aria-hidden="true"
                            className="size-3"
                          />
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {components.map((item, index) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="flex flex-col overflow-hidden rounded-xl border bg-card/50 transition-colors duration-200 hover:bg-card"
                      >
                        <PlaceholderPreview index={index + 3} />
                        <span className="flex items-baseline justify-between gap-2 px-3 py-2.5">
                          <span className="truncate text-sm">{item.title}</span>
                          <span className="shrink-0 text-[11px] text-muted-foreground">
                            {item.placeholder ? "Placeholder" : "Docs"}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <section aria-labelledby="install-heading" className="border-t">
              <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
                <div>
                  <h2
                    id="install-heading"
                    className="max-w-md text-3xl font-medium tracking-tight text-balance"
                  >
                    One command, and the code is yours.
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Copy-paste React components built with shadcn/ui and
                    Tailwind CSS. Open source, accessible, production-ready.
                  </p>
                  <Link
                    href="/docs"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "mt-6 h-10 bg-card px-4"
                    )}
                  >
                    Browse components
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-2xl border bg-card/80 p-4 font-mono text-xs leading-6">
                    <p className="mb-2 text-center text-[11px] text-muted-foreground">
                      Terminal
                    </p>
                    <p>
                      <span className="text-muted-foreground">$ </span>
                      npx shadcn@latest add &lt;component&gt;
                    </p>
                    <p className="text-muted-foreground">
                      ✓ Checking registry.
                    </p>
                    <p className="text-muted-foreground">✓ Created 1 file.</p>
                  </div>
                  <pre className="overflow-x-auto rounded-2xl border bg-card/80 p-4 font-mono text-xs leading-6">
                    <span className="mb-2 block text-center font-sans text-[11px] text-muted-foreground">
                      block.tsx
                    </span>
                    {`import { Block } from "./block"

export function Example() {
  return <Block tone="violet" />
}`}
                  </pre>
                </div>
              </div>
            </section>
            <FAQ />
            <section
              aria-labelledby="close-heading"
              className="px-4 pb-16 sm:px-6"
            >
              <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border bg-card px-6 py-16 text-center sm:px-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_bottom,var(--info),transparent_70%)] opacity-80"
                />
                <div className="relative">
                  <h2
                    id="close-heading"
                    className="text-3xl font-medium tracking-tight text-balance sm:text-4xl"
                  >
                    Building blocks for the web
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    An open-source library of UI blocks. Built with React,
                    Tailwind and shadcn/ui.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/docs"
                      className={cn(
                        buttonVariants({ size: "lg" }),
                        "h-10 px-4"
                      )}
                    >
                      Browse components
                      <ArrowRightIcon aria-hidden="true" />
                    </Link>
                    <a
                      href={kofi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center px-4 text-sm font-medium text-foreground"
                    >
                      Buy me a coffee
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="border-t">
            <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-medium">
                  <Image
                    src="/svgs/nhat-cap-dang-text.svg"
                    alt="Logo Nhat Cap Dang"
                    width={100}
                    height={100}
                    className="h-auto max-h-15 w-auto max-w-45"
                    loading="eager"
                  />
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  Copy-paste React components built with shadcn/ui and Tailwind
                  CSS. Open source, accessible, production-ready. Nhat Cap Dang
                  is a web developer and designer. He is the founder of Nhat Cap
                  Dang.
                </p>
              </div>
              <nav aria-label="Product" className="grid content-start gap-2">
                <p className="text-sm font-medium">Product</p>
                <Link
                  href="/docs"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Docs
                </Link>
                <Link
                  href="#components"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Components
                </Link>
                <Link
                  href="/docs/buttons"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Buttons
                </Link>
                <Link
                  href="/docs/texts"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Texts
                </Link>
              </nav>
              <nav aria-label="Support" className="grid content-start gap-2">
                <p className="text-sm font-medium">Support</p>
                <a
                  href={kofi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Buy me a coffee
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Link
                  href="#faq"
                  className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  FAQ
                </Link>
              </nav>
            </div>
            <p
              aria-hidden="true"
              className="overflow-hidden bg-[radial-gradient(circle,var(--foreground)_1.1px,transparent_1.3px)] bg-size-[8px_8px] bg-clip-text text-center text-[clamp(4.5rem,18vw,11rem)] leading-none font-medium tracking-tight text-transparent"
            >
              nhatcapdang
            </p>
          </footer>
        </div>
      </div>
    </HomeLayout>
  )
}

function HeroStage() {
  return (
    <div className="relative mt-12 overflow-hidden rounded-3xl border bg-[radial-gradient(ellipse_at_center,color-mix(in_oklch,var(--info),transparent_55%),transparent_62%),linear-gradient(180deg,var(--card),var(--background))]">
      <div className="grid gap-4 p-4 sm:p-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.8fr)]">
        <div className="rounded-2xl border bg-background/80 p-4 shadow-2xl backdrop-blur-sm">
          <p className="mb-3 text-center font-mono text-[11px] text-muted-foreground">
            hero.tsx
          </p>
          <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-muted-foreground sm:text-xs">
            {`import { Block } from "./block"

export function Hero() {
  return (
    <Block
      tone="violet"
      radius={16}
      speed={0.5}
    />
  )
}`}
          </pre>
        </div>
        <div className="grid content-center gap-4">
          <div className="rounded-2xl border bg-background/85 p-4 shadow-2xl backdrop-blur-sm">
            <p className="mb-3 text-center font-mono text-[11px] text-muted-foreground">
              Terminal
            </p>
            <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-muted-foreground">
              {`$ npx shadcn@latest add <component>
✓ Checking registry.
✓ Created 1 file.`}
            </pre>
          </div>
          <div className="rounded-2xl border bg-background/90 p-4 shadow-2xl backdrop-blur-sm">
            <p className="mb-3 text-center text-[11px] text-muted-foreground">
              Presets
            </p>
            <ul className="grid gap-2">
              {presets.map((preset) => (
                <li
                  key={preset.name}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="inline-flex items-center gap-2">
                    <span
                      className={cn("size-2.5 rounded-full", preset.swatch)}
                    />
                    {preset.name}
                  </span>
                  <span className="text-muted-foreground">placeholder</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function PlaceholderPreview({
  index,
  tall = false,
}: {
  index: number
  tall?: boolean
}) {
  const pattern = index % 4
  const height = tall ? "h-56" : "h-24"

  if (pattern === 1) {
    return (
      <div className={cn("flex items-center justify-center gap-2", height)}>
        {[0, 1, 2].map((item) => (
          <span
            key={item}
            className="h-10 w-8 rounded-md border bg-foreground/10"
            style={{ transform: `rotate(${(item - 1) * 8}deg)` }}
          />
        ))}
      </div>
    )
  }

  if (pattern === 2) {
    return (
      <div className={cn("grid place-items-center", height)}>
        <span className="rounded-full border bg-background px-3 py-1.5 text-xs text-muted-foreground">
          Placeholder
        </span>
      </div>
    )
  }

  if (pattern === 3) {
    return (
      <div className={cn("flex items-end gap-1 px-4 pb-4", height)}>
        {Array.from({ length: 10 }, (_, bar) => (
          <span
            key={bar}
            className="flex-1 rounded-sm bg-foreground/30"
            style={{ height: `${24 + ((bar * 13 + index) % 60)}%` }}
          />
        ))}
      </div>
    )
  }

  return (
    <div className={cn("grid content-center gap-2 px-4", height)}>
      <span className="h-2 w-2/3 rounded-full bg-foreground/35" />
      <span className="h-2 w-1/2 rounded-full bg-foreground/20" />
      <span className="h-2 w-5/6 rounded-full bg-foreground/20" />
    </div>
  )
}
