import { cn } from "@/lib/utils"
import myProfile from "@/my-profile.json"
import { ArrowRightIcon, CoffeeIcon } from "lucide-react"
import Link from "next/link"
import { buttonVariants } from "../ui/button"

export function Cta() {
  return (
    <section aria-labelledby="close-heading" className="px-4 pb-16 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border bg-card px-6 py-16 text-center sm:px-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_at_bottom,var(--primary),transparent_70%)] opacity-40"
        />
        <div className="relative">
          <h2
            className="text-3xl font-medium tracking-tight text-balance sm:text-4xl"
            id="close-heading"
          >
            Fork it, copy it, ship it.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Nhatcapdang UI stays open source. If a block helps you, star the
            repository or buy a coffee.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              className={cn(buttonVariants({ size: "lg" }), "h-10 px-4")}
              href="/docs"
            >
              Browse components
              <ArrowRightIcon aria-hidden="true" />
            </Link>
            <a
              className="inline-flex h-10 items-center gap-2 px-4 text-sm font-medium text-foreground"
              href={myProfile.kofi}
              rel="noopener noreferrer"
              target="_blank"
            >
              <CoffeeIcon aria-hidden="true" className="size-4" />
              Buy me a coffee
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
