import { createI18nMiddleware } from "fumadocs-core/i18n/middleware"
import { i18n } from "./lib/i18n"

export default createI18nMiddleware(i18n)

export const config = {
  matcher: [
    // Skip API, Next internals, root handlers, and any path with a file extension
    // so new folders in /public do not need to be added here.
    "/((?!api|og|r/|_next/static|_next/image|.*\\..*).*)",
    "/docs.md",
  ],
}
