import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { translations } from "@/lib/layout.shared"
import { getOgImageUrl } from "@/lib/og"
import { cn } from "@/lib/utils"
import myProfile from "@/my-profile.json"
import { i18nProvider } from "fumadocs-ui/i18n"
import { RootProvider } from "fumadocs-ui/provider/next"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

const ogImage = getOgImageUrl(myProfile.name, myProfile.description)

export const metadata: Metadata = {
  metadataBase: new URL(myProfile["ui-domain"]),
  openGraph: {
    siteName: myProfile.name,
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
}

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default async function Layout({
  params,
  children,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        geist.variable
      )}
    >
      <body>
        <ThemeProvider>
          <RootProvider
            i18n={i18nProvider(translations, lang)}
            theme={{ enabled: true, defaultTheme: "dark" }}
          >
            <div className="flex min-h-screen flex-col">{children}</div>
            <Toaster />
          </RootProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
