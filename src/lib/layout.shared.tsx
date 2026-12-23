import { i18n } from "@/lib/i18n"
import { zhTW } from "@fumadocs/language/zh-tw"
import { uiTranslations } from "fumadocs-ui/i18n"
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import Image from "next/image"
import myProfile from "../my-profile.json"

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset("cn", zhTW())

export function baseOptions(
  locale: string = i18n.defaultLanguage
): BaseLayoutProps {
  return {
    nav: {
      title: (
        <Image
          src="/svgs/nhat-cap-dang-text.svg"
          alt="Logo Nhat Cap Dang"
          width={100}
          height={100}
          className="h-auto max-h-15 w-auto max-w-45"
          loading="eager"
        />
      ),
      url: locale === i18n.defaultLanguage ? "/" : `/${locale}`,
      transparentMode: "always",
    },
    slots: {
      // languageSelect: false,
    },
    githubUrl: myProfile.github,
  }
}
