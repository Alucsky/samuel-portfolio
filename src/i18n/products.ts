import type { Lang } from './routes'

const pratada = { href: 'https://pratada.app', img: '/assets/projects/pratada.webp' }
const calc = { href: 'https://calculadora-rpn.pages.dev', img: '/assets/projects/calculadora.webp' }

export const products = {
  pt: {
    title: 'Produtos | Samuel Molinari',
    description:
      'Produtos próprios de Samuel Molinari: o Pratada, app social de calorias com React Native e NestJS, e a Calculadora RPN, calculadora financeira grátis que funciona sem internet.',
    crumb: 'Produtos',
    eyebrow: 'Produtos',
    h1: 'Produtos <em>meus</em>',
    lead: 'Coisas que eu idealizei, desenhei e programei, do protótipo ao ar. Não são sites para cliente: o produto é meu.',
    wip: 'Em desenvolvimento',
    firstDomain: 'Primeiro domínio',
    own: 'Produto próprio',
    items: [
      {
        ...pratada,
        alt: 'Página inicial do site do Pratada',
        name: 'Pratada',
        mark: true,
        text: 'App social em que amigos postam o prato e os outros chutam as calorias, com ranking, torneio diário e sequência. Cuido do protótipo, do app, da API e do site.',
        tags: ['React Native', 'NestJS', 'Next.js'],
      },
      {
        ...calc,
        alt: 'Calculadora RPN, com todas as teclas e o visor em 1.126,83',
        name: 'Calculadora RPN',
        mark: false,
        text: 'Calculadora financeira que cabe inteira na tela do celular, com aulas passo a passo. Nasceu de uma dor minha nas aulas. Grátis, no navegador ou instalada, e funciona sem internet.',
        tags: ['JavaScript', 'PWA', 'SEO'],
      },
    ],
    ossEyebrow: 'Código aberto',
    ossTitle: 'Repositórios <em>abertos</em>',
    repos: [
      {
        name: 'mcp-demo-server',
        href: 'https://github.com/Alucsky/mcp-demo-server',
        text: 'Servidor MCP (Model Context Protocol) em TypeScript, com testes automatizados e validação de schema com Zod, para agentes de IA chamarem funções.',
      },
      {
        name: 'android-hce-nfc-tester',
        href: 'https://github.com/Alucsky/android-hce-nfc-tester',
        text: 'App React Native (Expo) que emula tags NFC por Host Card Emulation, para testar leitura NFC sem depender de tags físicas.',
      },
    ],
  },
  en: {
    title: 'Products | Samuel Molinari',
    description:
      "Samuel Molinari's own products: Pratada, a social calorie-guessing app built with React Native and NestJS, and RPN Calculator, a free financial calculator that works offline.",
    crumb: 'Products',
    eyebrow: 'Products',
    h1: 'My own <em>products</em>',
    lead: "Things I came up with, designed and coded, from prototype to launch. These aren't client websites: the product is mine.",
    wip: 'In progress',
    firstDomain: 'First domain',
    own: 'Own product',
    items: [
      {
        ...pratada,
        alt: 'Pratada website home page',
        name: 'Pratada',
        mark: true,
        text: 'A social app where friends post their plate and the others guess the calories, with rankings, a daily tournament and streaks. I handle the prototype, the app, the API and the website.',
        tags: ['React Native', 'NestJS', 'Next.js'],
      },
      {
        ...calc,
        alt: 'RPN Calculator with all keys and the display showing 1,126.83',
        name: 'RPN Calculator',
        mark: false,
        text: 'A financial calculator that fits entirely on a phone screen, with step-by-step lessons, in Portuguese. Born from a problem I had in class. Free, in the browser or installed, and it works offline.',
        tags: ['JavaScript', 'PWA', 'SEO'],
      },
    ],
    ossEyebrow: 'Open source',
    ossTitle: 'Public <em>repositories</em>',
    repos: [
      {
        name: 'mcp-demo-server',
        href: 'https://github.com/Alucsky/mcp-demo-server',
        text: 'MCP (Model Context Protocol) server in TypeScript, with automated tests and Zod schema validation, for AI agents to call functions.',
      },
      {
        name: 'android-hce-nfc-tester',
        href: 'https://github.com/Alucsky/android-hce-nfc-tester',
        text: 'React Native (Expo) app that emulates NFC tags via Host Card Emulation, to test NFC reading without physical tags.',
      },
    ],
  },
  de: {
    title: 'Produkte | Samuel Molinari',
    description:
      'Eigene Produkte von Samuel Molinari: Pratada, eine soziale Kalorien-App mit React Native und NestJS, und der RPN-Rechner, ein kostenloser Finanzrechner, der offline funktioniert.',
    crumb: 'Produkte',
    eyebrow: 'Produkte',
    h1: 'Eigene <em>Produkte</em>',
    lead: 'Dinge, die ich mir ausgedacht, gestaltet und programmiert habe, vom Prototyp bis zum Launch. Keine Kundenwebsites: Das Produkt gehört mir.',
    wip: 'In Entwicklung',
    firstDomain: 'Erste Domain',
    own: 'Eigenes Produkt',
    items: [
      {
        ...pratada,
        alt: 'Startseite der Pratada-Website',
        name: 'Pratada',
        mark: true,
        text: 'Eine soziale App, in der Freunde ihr Essen posten und die anderen die Kalorien schätzen, mit Rangliste, täglichem Turnier und Serien. Ich kümmere mich um Prototyp, App, API und Website.',
        tags: ['React Native', 'NestJS', 'Next.js'],
      },
      {
        ...calc,
        alt: 'RPN-Rechner mit allen Tasten und der Anzeige 1.126,83',
        name: 'RPN-Rechner',
        mark: false,
        text: 'Ein Finanzrechner, der komplett auf einen Handybildschirm passt, mit Schritt-für-Schritt-Lektionen auf Portugiesisch. Entstanden aus einem Problem im Unterricht. Kostenlos, im Browser oder installiert, und er funktioniert offline.',
        tags: ['JavaScript', 'PWA', 'SEO'],
      },
    ],
    ossEyebrow: 'Open Source',
    ossTitle: 'Offene <em>Repositories</em>',
    repos: [
      {
        name: 'mcp-demo-server',
        href: 'https://github.com/Alucsky/mcp-demo-server',
        text: 'MCP-Server (Model Context Protocol) in TypeScript mit automatisierten Tests und Schema-Validierung per Zod, damit KI-Agenten Funktionen aufrufen können.',
      },
      {
        name: 'android-hce-nfc-tester',
        href: 'https://github.com/Alucsky/android-hce-nfc-tester',
        text: 'React-Native-App (Expo), die NFC-Tags per Host Card Emulation emuliert, um NFC-Lesen ohne physische Tags zu testen.',
      },
    ],
  },
} satisfies Record<Lang, unknown>
