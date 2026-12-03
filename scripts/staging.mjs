// Depois do build: no staging (STAGING=true), o site não pode ser indexado.
// Em produção (GitHub Pages) não faz nada.
import { writeFileSync } from 'node:fs'

if (process.env.STAGING === 'true') {
  writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n')
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n')
  console.log('staging: noindex + robots bloqueando')
}
