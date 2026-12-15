import { type Lang, type RouteKey, SITE, abs, url, htmlLang } from './routes'
import { WHATSAPP } from './ui'

export const person = {
  '@type': 'Person',
  '@id': `${SITE}/#samuel`,
  name: 'Samuel Molinari',
  jobTitle: 'Software Engineer',
  url: `${SITE}/`,
  image: `${SITE}/assets/og.png`,
  telephone: `+${WHATSAPP}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Dois Vizinhos', addressRegion: 'PR', addressCountry: 'BR' },
  worksFor: { '@type': 'Organization', name: 'Tog Lab' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade Tecnológica Federal do Paraná' },
  knowsLanguage: ['pt-BR', 'en'],
  sameAs: ['https://www.linkedin.com/in/samuel-molinari', 'https://github.com/Alucsky', 'https://www.instagram.com/samuelmolinari.sites'],
}

export function website(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE}/#site`,
    name: 'Samuel Molinari',
    url: abs(url('home', lang)!),
    inLanguage: htmlLang[lang],
    publisher: { '@id': `${SITE}/#samuel` },
  }
}

// Migalhas: Início > página
export function breadcrumbs(lang: Lang, route: RouteKey, name: string, homeName: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: homeName, item: abs(url('home', lang)!) },
      { '@type': 'ListItem', position: 2, name, item: abs(url(route, lang)!) },
    ],
  }
}
