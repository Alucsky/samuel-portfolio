// Uma tabela só para links, hreflang e sitemap.
export type Lang = 'pt' | 'en' | 'de'
export const langs: Lang[] = ['pt', 'en', 'de']

export const hreflang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', de: 'de' }
export const htmlLang: Record<Lang, string> = { pt: 'pt-BR', en: 'en', de: 'de' }
export const ogLocale: Record<Lang, string> = { pt: 'pt_BR', en: 'en_US', de: 'de_DE' }

export const routes = {
  home: { pt: '/', en: '/en/', de: '/de/' },
  career: { pt: '/carreira/', en: '/en/career/', de: '/de/karriere/' },
  products: { pt: '/produtos/', en: '/en/products/', de: '/de/produkte/' },
  memory: { pt: '/produtos/jogo-da-memoria/', en: '/en/products/memory-game/', de: '/de/produkte/memory-spiel/' },
  // Quem contrata site é negócio daqui: essa página fica só em português.
  sites: { pt: '/sites/' },
  resume: { pt: '/curriculo.html', en: '/en/resume.html', de: '/de/lebenslauf.html' },
} satisfies Record<string, Partial<Record<Lang, string>>>

export type RouteKey = keyof typeof routes

export const SITE = 'https://samuelmolinari.dev'

export function url(route: RouteKey, lang: Lang): string | undefined {
  return (routes[route] as Partial<Record<Lang, string>>)[lang]
}

export function abs(path: string) {
  return SITE + path
}

// Versões da página em cada idioma (só as que existem)
export function alternates(route: RouteKey) {
  return langs
    .map((l) => ({ lang: l, path: url(route, l) }))
    .filter((a): a is { lang: Lang; path: string } => Boolean(a.path))
}
