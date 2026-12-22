import { translations } from "@/lib/layout.shared"
import { i18nProvider } from "fumadocs-ui/i18n"
import { RootProvider } from "fumadocs-ui/provider/next"

export default async function Layout({
  params,
  children,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params

  return (
    <RootProvider
      i18n={i18nProvider(translations, lang)}
      theme={{ enabled: true, defaultTheme: "dark" }}
    >
      <div className="flex min-h-screen flex-col">{children}</div>
    </RootProvider>
  )
}
