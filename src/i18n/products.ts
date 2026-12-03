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
    inside: {
      kind: 'Por dentro do projeto',
      title: 'Calculadora RPN: da dor à solução',
      text: 'O site que eu usava nas aulas era antigo, cortava as teclas no celular e era difícil de aprender. Então fiz o meu.',
      open: 'Abrir a calculadora ↗',
      lessons: 'Ver as aulas ↗',
      lessonsHref: 'https://calculadora-rpn.pages.dev/aulas/',
      shotAlt: 'Calculadora RPN: de graça, sem internet, no navegador ou baixada',
      openLabel: 'Abrir a Calculadora RPN',
      cols: [
        {
          h: 'O que tem de diferente',
          todo: false,
          items: [
            'É um produto meu, aberto a qualquer pessoa, e não um site para um cliente.',
            'Sem framework e sem dependências: 99 de desempenho no Lighthouse em celular.',
            'As contas rodam no aparelho, e as 14 aulas são conferidas no motor a cada publicação: se uma não bate, o site não sai.',
            'Instala direto do navegador e funciona sem internet.',
          ],
        },
        {
          h: 'O que aprendi',
          todo: false,
          items: [
            'Como o Google descobre, rastreia e indexa um site, com Search Console, sitemap e dados estruturados.',
            'Como anúncio funciona por dentro: regras do AdSense, LGPD e pedir consentimento sem travar o uso.',
            'Que recorte de câmera, barra de gestos e tela pequena são requisito, não detalhe.',
            'Que cor e layout saem de quem usa: escuro para estudar, claro para o projetor da sala.',
          ],
        },
        {
          h: 'O que falta',
          todo: true,
          items: [
            'Aparecer na busca do Google, liberada há pouco.',
            'Aprovação do AdSense, em análise. Os anúncios ainda estão desligados.',
            'Programação e títulos, as teclas PRICE e YTM.',
            'Testar com uma turma de verdade.',
          ],
        },
      ],
    },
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
    inside: {
      kind: 'Inside the project',
      title: 'RPN Calculator: from pain point to product',
      text: 'The website I used in class was old, cut off the keys on mobile and was hard to learn. So I built my own.',
      open: 'Open the calculator ↗',
      lessons: 'See the lessons ↗',
      lessonsHref: 'https://calculadora-rpn.pages.dev/aulas/',
      shotAlt: 'RPN Calculator: free, offline, in the browser or installed',
      openLabel: 'Open the RPN Calculator',
      cols: [
        {
          h: 'What makes it different',
          todo: false,
          items: [
            "It's my own product, open to anyone, not a website for a client.",
            'No framework and no dependencies: 99 performance on mobile Lighthouse.',
            'All math runs on the device, and the 14 lessons are checked against the engine on every release: if one fails, the site does not ship.',
            'Installs straight from the browser and works offline.',
          ],
        },
        {
          h: 'What I learned',
          todo: false,
          items: [
            'How Google discovers, crawls and indexes a site, with Search Console, sitemaps and structured data.',
            'How ads work from the inside: AdSense rules, LGPD and asking for consent without blocking use.',
            'That camera notches, gesture bars and small screens are requirements, not details.',
            'That colors and layout come from the users: dark for studying, light for the classroom projector.',
          ],
        },
        {
          h: "What's next",
          todo: true,
          items: [
            'Showing up in Google Search, enabled recently.',
            'AdSense approval, under review. Ads are still off.',
            'Programming and bonds: the PRICE and YTM keys.',
            'Testing with a real class.',
          ],
        },
      ],
    },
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
    inside: {
      kind: 'Hinter dem Projekt',
      title: 'RPN-Rechner: vom Problem zum Produkt',
      text: 'Die Website, die ich im Unterricht benutzt habe, war alt, schnitt auf dem Handy die Tasten ab und war schwer zu lernen. Also habe ich meine eigene gebaut.',
      open: 'Rechner öffnen ↗',
      lessons: 'Lektionen ansehen ↗',
      lessonsHref: 'https://calculadora-rpn.pages.dev/aulas/',
      shotAlt: 'RPN-Rechner: kostenlos, offline, im Browser oder installiert',
      openLabel: 'RPN-Rechner öffnen',
      cols: [
        {
          h: 'Was ihn besonders macht',
          todo: false,
          items: [
            'Ein eigenes Produkt, offen für alle, keine Website für einen Kunden.',
            'Kein Framework, keine Abhängigkeiten: 99 Punkte Performance in Lighthouse auf dem Handy.',
            'Die Rechnungen laufen auf dem Gerät, und die 14 Lektionen werden bei jeder Veröffentlichung gegen die Engine geprüft: Stimmt eine nicht, geht die Seite nicht online.',
            'Lässt sich direkt aus dem Browser installieren und funktioniert offline.',
          ],
        },
        {
          h: 'Was ich gelernt habe',
          todo: false,
          items: [
            'Wie Google eine Website findet, crawlt und indexiert, mit Search Console, Sitemap und strukturierten Daten.',
            'Wie Werbung von innen funktioniert: AdSense-Regeln, LGPD und Einwilligung einholen, ohne die Nutzung zu blockieren.',
            'Dass Kamera-Aussparung, Gestenleiste und kleine Bildschirme Anforderungen sind, keine Details.',
            'Dass Farben und Layout von den Nutzern kommen: dunkel zum Lernen, hell für den Beamer im Kursraum.',
          ],
        },
        {
          h: 'Was noch fehlt',
          todo: true,
          items: [
            'In der Google-Suche erscheinen, vor Kurzem freigegeben.',
            'AdSense-Freigabe, in Prüfung. Die Werbung ist noch aus.',
            'Programmierung und Anleihen: die Tasten PRICE und YTM.',
            'Mit einem echten Kurs testen.',
          ],
        },
      ],
    },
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
