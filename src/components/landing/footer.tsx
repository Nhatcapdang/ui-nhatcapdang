import myProfile from "@/my-profile.json"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium">
            <Image
              alt="Logo Nhat Cap Dang"
              className="h-auto max-h-15 w-auto max-w-45"
              height={100}
              loading="eager"
              src="/svgs/nhat-cap-dang-text.svg"
              width={100}
            />
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Nhatcapdang UI is a free, open-source library of copy-paste React
            components built with shadcn/ui and Tailwind CSS. MIT licensed. Made
            by Nhatcapdang.
          </p>
        </div>
        <nav aria-label="Product" className="grid content-start gap-2">
          <p className="text-sm font-medium">Product</p>
          <Link
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href="/docs"
          >
            Docs
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href="#components"
          >
            Components
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href="/docs/texts"
          >
            Texts
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href="/docs/scroll"
          >
            Scroll
          </Link>
        </nav>
        <nav aria-label="Support" className="grid content-start gap-2">
          <p className="text-sm font-medium">Support</p>
          <a
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href={myProfile.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href={myProfile.kofi}
            rel="noopener noreferrer"
            target="_blank"
          >
            Buy me a coffee
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link
            className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            href="#faq"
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
  )
}
