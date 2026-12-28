import { HomeLayout } from "fumadocs-ui/layouts/home"
import {
  NavbarMenu,
  NavbarMenuContent,
  NavbarMenuLink,
  NavbarMenuTrigger,
} from "fumadocs-ui/layouts/home/navbar"
import { ArrowRightIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { ComponentBento } from "@/components/landing/component-bento"
import { Cta } from "@/components/landing/cta"
import { Footer } from "@/components/landing/footer"
import { HeroLanyard } from "@/components/landing/hero-lanyard"
import { ScrollChrome, ScrollStrip } from "@/components/landing/scroll-chrome"
import { buttonVariants } from "@/components/ui/button"
import { FAQ } from "@/components/ui/faq"
import { Highlighter } from "@/components/ui/texts/highlighter"
import { baseOptions } from "@/lib/layout.shared"
import { getShareMetadata } from "@/lib/og"
import { cn } from "@/lib/utils"
import myProfile from "@/my-profile.json"

const title = "Nhatcapdang UI"
const description =
  "Nhatcapdang UI is a free, open-source library of animated React components for design engineers. Built with Tailwind CSS, Motion, and shadcn/ui. Add Nhatcapdang components with the shadcn CLI."

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  description,
  ...getShareMetadata({
    title,
    description,
    path: "/",
    cta: "Browse components",
  }),
}

export default function Page() {
  return (
    <HomeLayout
      {...baseOptions()}
      links={
        [
          // {
          //   type: "custom",
          //   on: "nav",
          //   children: (
          //     <NavbarMenu>
          //       <NavbarMenuTrigger>Documentation</NavbarMenuTrigger>
          //       <NavbarMenuContent>
          //         <NavbarMenuLink href="/docs">Catalog</NavbarMenuLink>
          //         <NavbarMenuLink href="/docs/texts">Texts</NavbarMenuLink>
          //         <NavbarMenuLink href="/docs/scroll">Scroll</NavbarMenuLink>
          //         <NavbarMenuLink href="/docs/navigation">
          //           Navigation
          //         </NavbarMenuLink>
          //       </NavbarMenuContent>
          //     </NavbarMenu>
          //   ),
          // },
        ]
      }
    >
      <ScrollChrome />
      <div className="min-h-svh bg-background text-foreground">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:ring-3 focus:ring-ring"
          href="#content"
        >
          Skip to content
        </a>
        <main id="content">
          <section className="relative overflow-x-clip">
            <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pt-10 pb-6 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(22rem,1.1fr)] lg:pt-4">
              <div className="pointer-events-none relative py-8 lg:py-16">
                <p className="text-sm text-muted-foreground">
                  MIT licensed · public repository
                </p>
                <h1 className="mt-4 max-w-xl text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-6xl">
                  Animated React components you can copy and{" "}
                  <Highlighter action="underline" color="var(--primary)" isView>
                    own
                  </Highlighter>
                </h1>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Nhatcapdang UI is an open-source library. Drag the badge, then
                  scroll: each section is a real block from the catalog, with
                  the source sitting in the repo.
                </p>
                <div className="pointer-events-auto relative z-30 mt-8 flex w-fit flex-wrap items-center gap-3">
                  <Link
                    className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
                    href="/docs"
                  >
                    Browse components
                    <ArrowRightIcon aria-hidden="true" />
                  </Link>
                  <a
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "h-10 bg-card px-4"
                    )}
                    href={myProfile.github}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    View source
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="hidden lg:block lg:h-[min(92svh,840px)]"
              />
              <div className="relative z-20 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[144%]">
                <HeroLanyard className="lg:h-full" />
              </div>
            </div>
          </section>

          <ScrollStrip />
          <ComponentBento />
          <FAQ />

          <Cta />
        </main>
        <Footer />
      </div>
    </HomeLayout>
  )
}
