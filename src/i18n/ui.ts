import type { Lang } from './routes'

export const WHATSAPP = '5546999257166'

export function wa(text?: string) {
  return `https://wa.me/${WHATSAPP}` + (text ? `?text=${encodeURIComponent(text)}` : '')
}

export const ui = {
  pt: {
    skip: 'Pular para o conteúdo',
    home: 'Início',
    sites: 'Sites',
    products: 'Produtos',
    career: 'Carreira',
    resume: 'Currículo',
    navLabel: 'Páginas',
    langLabel: 'Idioma',
    theme: 'Alternar tema claro e escuro',
    footerEyebrow: 'Contato',
    footerTitle: 'Vamos <em>conversar?</em>',
    footerNote: '© 2026 Samuel Molinari · Feito à mão com Astro, CSS e JavaScript.',
    role: 'Software Engineer · Full Stack',
    caseGo: 'Ir para o caso',
  },
  en: {
    skip: 'Skip to content',
    home: 'Home',
    sites: 'Websites',
    products: 'Products',
    career: 'Career',
    resume: 'Resume',
    navLabel: 'Pages',
    langLabel: 'Language',
    theme: 'Toggle light and dark theme',
    footerEyebrow: 'Contact',
    footerTitle: "Let's <em>talk</em>",
    footerNote: '© 2026 Samuel Molinari · Handmade with Astro, CSS and JavaScript.',
    role: 'Software Engineer · Full Stack',
    caseGo: 'Go to case',
  },
  de: {
    skip: 'Zum Inhalt springen',
    home: 'Start',
    sites: 'Websites',
    products: 'Produkte',
    career: 'Karriere',
    resume: 'Lebenslauf',
    navLabel: 'Seiten',
    langLabel: 'Sprache',
    theme: 'Zwischen hellem und dunklem Design wechseln',
    footerEyebrow: 'Kontakt',
    footerTitle: 'Lass uns <em>reden</em>',
    footerNote: '© 2026 Samuel Molinari · Handgemacht mit Astro, CSS und JavaScript.',
    role: 'Software Engineer · Full Stack',
    caseGo: 'Zum Fall',
  },
} satisfies Record<Lang, Record<string, string>>
