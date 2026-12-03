import { type RouteKey, routes, abs, alternates, hreflang } from '../i18n/routes'

// Sitemap com as versões de cada página em cada idioma (hreflang), para o Google
// entender que /carreira/, /en/career/ e /de/karriere/ são a mesma página.
export function GET() {
  const today = new Date().toISOString().slice(0, 10)
  const urls = (Object.keys(routes) as RouteKey[]).flatMap((key) => {
    const alts = alternates(key)
    return alts.map(({ path }) => {
      const links =
        alts.length > 1
          ? alts
              .map((a) => `    <xhtml:link rel="alternate" hreflang="${hreflang[a.lang]}" href="${abs(a.path)}"/>`)
              .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(alts[0].path)}"/>`)
              .join('\n')
          : ''
      return `  <url>\n    <loc>${abs(path)}</loc>\n    <lastmod>${today}</lastmod>\n${links ? links + '\n' : ''}  </url>`
    })
  })
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
