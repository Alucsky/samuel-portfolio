import { defineConfig } from 'astro/config'

// Site estático no GitHub Pages (samuelmolinari.dev).
// format 'preserve': src/pages/curriculo.astro vira /curriculo.html (mantém o link antigo)
// e src/pages/sites/index.astro vira /sites/.
export default defineConfig({
  site: 'https://samuelmolinari.dev',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  devToolbar: { enabled: false },
})
