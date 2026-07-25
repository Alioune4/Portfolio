import { fr } from '~/content/fr'
import { en } from '~/content/en'
import type { SiteContent } from '~/content/types'

const locales: Record<string, SiteContent> = { fr, en }

/**
 * Page content for the active locale. @nuxtjs/i18n handles routing, hreflang
 * and the language switch; the copy itself lives in typed objects so the
 * highlighted runs inside sentences survive without v-html.
 */
export function useContent() {
  const { locale } = useI18n()
  return computed<SiteContent>(() => locales[locale.value] ?? fr)
}
