import type { Lang } from './routes'

type Job = { when: string; until: string; role: string; where: string; items: string[]; tags: string[] }
type Row = { when: string; title: string; sub: string; star?: boolean; link?: [string, string] }

export const career: Record<
  Lang,
  {
    title: string
    description: string
    crumb: string
    eyebrow: string
    h1: string
    lead: string
    cv: string
    pdf: string
    pdfLabel: string
    jobsEyebrow: string
    jobsTitle: string
    jobs: Job[]
    eduEyebrow: string
    eduTitle: string
    eduCol: string
    certCol: string
    edu: Row[]
    certs: Row[]
  }
> = {
  pt: {
    title: 'Carreira e formação | Samuel Molinari',
    description:
      'Experiência de Samuel Molinari como desenvolvedor Full Stack na Tog Lab e trainee na CISS, Engenharia de Software na UTFPR, certificação AWS Cloud Practitioner e marcos.',
    crumb: 'Carreira',
    eyebrow: 'Carreira',
    h1: 'Onde eu <em>trabalhei</em>',
    lead: 'De trainee em software embarcado a desenvolvedor full stack, com API, web, app e AWS no mesmo produto.',
    cv: 'Ver currículo',
    pdf: '/assets/curriculo-samuel-molinari.pdf',
    pdfLabel: 'Baixar PDF',
    jobsEyebrow: '01 · Experiência',
    jobsTitle: 'Jornada <em>profissional</em>',
    jobs: [
      {
        when: 'Jan 2026',
        until: 'Atual',
        role: 'Desenvolvedor Full Stack',
        where: 'Tog Lab · Remoto',
        items: [
          'Promovido de estagiário. Plataforma de gestão de eventos com uma grande cooperativa de crédito como cliente piloto, em squad Scrum, nos três repositórios: API, web e app.',
          'Check-in e check-out por NFC, QR Code, manual e reconhecimento facial, da API até a tela.',
          'Reconhecimento facial migrado para uma AWS Lambda em container, com comparação por similaridade de cosseno.',
          'Check-in por QR Code sem internet, com sincronização idempotente que não duplica registros.',
          'LGPD do dado biométrico: consentimento, revogação com exclusão imediata e retenção controlada.',
          'Deploy na AWS com GitHub Actions, publicando a Lambda e os serviços no cluster ECS.',
          'Design System com 16 componentes padronizados contra o Figma, automatizado por uma skill que entregou uma sprint em 16 horas.',
          'Navegação 57% mais rápida e carregamento de imagens 71% mais rápido em fluxos críticos.',
          'Passes de evento no Google Wallet e no Apple Wallet.',
          'Automações com Claude Code para o time e trabalho com git worktrees, tocando várias frentes em paralelo.',
        ],
        tags: ['Next.js', 'NestJS', 'React Native', 'Prisma', 'AWS Lambda', 'ECS', 'GitHub Actions', 'Chakra UI', 'Claude Code'],
      },
      {
        when: 'Fev 2025',
        until: 'Jan 2026',
        role: 'Estagiário de Desenvolvimento de Software',
        where: 'Tog Lab · Remoto',
        items: [
          'Sistema de gestão para pequenos e médios produtores rurais. Meu primeiro projeto profissional, onde construí as bases de NestJS e Next.js.',
          'SOLID e TDD desde as primeiras entregas, escrevendo código à mão, antes dos fluxos assistidos por IA.',
          'App mobile com React Native e Expo, APIs com NestJS e Prisma ORM, deploy na AWS e publicação nas lojas.',
        ],
        tags: ['React Native', 'Expo', 'NestJS', 'Prisma ORM', 'TDD'],
      },
      {
        when: 'Ago 2024',
        until: 'Dez 2024',
        role: 'Desenvolvedor de Software (Trainee)',
        where: 'CISS S.A. · Presencial',
        items: [
          'Interfaces para software embarcado com C++, Qt Creator e QML, no time do CISSBox, um PDV compacto em Raspberry Pi com mais de 10 mil unidades vendidas.',
          'Detecção automática de impressoras, testes de sistema e emissão de cupons fiscais simulados.',
        ],
        tags: ['C++', 'Qt / QML', 'Embarcados'],
      },
    ],
    eduEyebrow: '02 · Formação e marcos',
    eduTitle: 'O que me <em>trouxe até aqui</em>',
    eduCol: 'Formação',
    certCol: 'Certificados e marcos',
    edu: [
      { when: '2026 – 2029', title: 'Engenharia de Software', sub: 'UTFPR · em andamento' },
      { when: '1.600h', title: 'Análise e Desenvolvimento de Sistemas', sub: 'SENAI · não concluído, troquei pela vaga de emprego' },
      { when: '600h', title: 'Programação Aprender & Crescer', sub: 'Sudotec · Node.js, TypeScript e Tailwind CSS' },
      { when: '2025', title: 'Técnico em Administração', sub: 'Integrado ao Ensino Médio · concluído' },
      { when: 'B1', title: 'Inglês', sub: 'Times Idiomas (atual) · Fisk' },
    ],
    certs: [
      { when: 'Nov 2026', title: 'Primeiro domínio comprado', sub: ' · o site do Pratada no ar', star: true, link: ['https://pratada.app', 'pratada.app'] },
      { when: 'Ago 2026', title: 'AWS Certified Cloud Practitioner', sub: 'Amazon Web Services · CLF-C02', star: true },
      { when: '2025', title: 'Rocketseat', sub: 'React Native, NestJS e Next.js' },
      { when: 'Set 2024', title: 'Startup Weekend Dois Vizinhos', sub: 'Techstars · formei e liderei a equipe até o pitch final' },
      { when: '2024', title: 'C++ avançado', sub: 'Alura · threads e funções lambda' },
      { when: 'Fev 2024', title: 'Ideathon', sub: 'Sudotec · da ideia ao pitch' },
      { when: 'Out 2023', title: 'Hackathon', sub: 'SENAI · 24 horas para validar um MVP' },
    ],
  },
  en: {
    title: 'Career and education | Samuel Molinari',
    description:
      "Samuel Molinari's experience as a Full Stack Developer at Tog Lab and trainee at CISS, Software Engineering at UTFPR, AWS Cloud Practitioner certification and milestones.",
    crumb: 'Career',
    eyebrow: 'Career',
    h1: 'Where I <em>worked</em>',
    lead: 'From embedded software trainee to full stack developer, with API, web, mobile app and AWS on the same product.',
    cv: 'View resume',
    pdf: '/assets/resume-samuel-molinari-en.pdf',
    pdfLabel: 'Download PDF',
    jobsEyebrow: '01 · Experience',
    jobsTitle: 'Professional <em>journey</em>',
    jobs: [
      {
        when: 'Jan 2026',
        until: 'Present',
        role: 'Full Stack Developer',
        where: 'Tog Lab · Remote',
        items: [
          'Promoted from intern. Event management platform piloted by a large Brazilian credit cooperative, in a Scrum squad, across the three repositories: API, web and mobile app.',
          'Check-in and check-out by NFC, QR code, manual entry and facial recognition, from the API to the screen.',
          'Facial recognition moved to a containerized AWS Lambda, with cosine similarity matching.',
          'Offline QR code check-in with idempotent sync that never duplicates records.',
          'LGPD compliance for biometric data: consent, revocation with immediate deletion and controlled retention.',
          'AWS deploys with GitHub Actions, shipping the Lambda and the services on the ECS cluster.',
          'Design System with 16 components standardized against Figma, automated by a skill that delivered a sprint in 16 hours.',
          'Navigation 57% faster and image loading 71% faster in critical flows.',
          'Event passes in Google Wallet and Apple Wallet.',
          'Claude Code automations for the team and git worktrees to run several fronts in parallel.',
        ],
        tags: ['Next.js', 'NestJS', 'React Native', 'Prisma', 'AWS Lambda', 'ECS', 'GitHub Actions', 'Chakra UI', 'Claude Code'],
      },
      {
        when: 'Feb 2025',
        until: 'Jan 2026',
        role: 'Software Development Intern',
        where: 'Tog Lab · Remote',
        items: [
          'Management system for small and mid-sized rural producers. My first professional project, where I built my foundations in NestJS and Next.js.',
          'SOLID and TDD from the first deliveries, writing code by hand, before AI-assisted workflows.',
          'Mobile app with React Native and Expo, APIs with NestJS and Prisma ORM, AWS deploys and store releases.',
        ],
        tags: ['React Native', 'Expo', 'NestJS', 'Prisma ORM', 'TDD'],
      },
      {
        when: 'Aug 2024',
        until: 'Dec 2024',
        role: 'Software Developer (Trainee)',
        where: 'CISS S.A. · On-site',
        items: [
          'Embedded software UI with C++, Qt Creator and QML on the CISSBox team, a compact Raspberry Pi point-of-sale device with over 10,000 units sold.',
          'Automatic printer detection, system tests and simulated fiscal receipts.',
        ],
        tags: ['C++', 'Qt / QML', 'Embedded'],
      },
    ],
    eduEyebrow: '02 · Education and milestones',
    eduTitle: 'What <em>brought me here</em>',
    eduCol: 'Education',
    certCol: 'Certificates and milestones',
    edu: [
      { when: '2026 – 2029', title: 'B.Sc. Software Engineering', sub: 'UTFPR, Federal University of Technology – Paraná · in progress' },
      { when: '1,600h', title: 'Systems Analysis and Development', sub: 'SENAI · not completed, left for a job offer' },
      { when: '600h', title: 'Aprender & Crescer coding program', sub: 'Sudotec · Node.js, TypeScript and Tailwind CSS' },
      { when: '2025', title: 'Business Administration Technician', sub: 'Integrated with high school · completed' },
      { when: 'B1', title: 'English', sub: 'Times Idiomas (current) · Fisk' },
    ],
    certs: [
      { when: 'Nov 2026', title: 'First domain bought', sub: ' · the Pratada website is live', star: true, link: ['https://pratada.app', 'pratada.app'] },
      { when: 'Aug 2026', title: 'AWS Certified Cloud Practitioner', sub: 'Amazon Web Services · CLF-C02', star: true },
      { when: '2025', title: 'Rocketseat', sub: 'React Native, NestJS and Next.js' },
      { when: 'Sep 2024', title: 'Startup Weekend Dois Vizinhos', sub: 'Techstars · formed and led the team to the final pitch' },
      { when: '2024', title: 'Advanced C++', sub: 'Alura · threads and lambda functions' },
      { when: 'Feb 2024', title: 'Ideathon', sub: 'Sudotec · from idea to pitch' },
      { when: 'Oct 2023', title: 'Hackathon', sub: 'SENAI · 24 hours to validate an MVP' },
    ],
  },
  de: {
    title: 'Werdegang und Ausbildung | Samuel Molinari',
    description:
      'Berufserfahrung von Samuel Molinari als Full-Stack-Entwickler bei Tog Lab und Trainee bei CISS, Studium der Softwaretechnik an der UTFPR, AWS-Cloud-Practitioner-Zertifizierung und Meilensteine.',
    crumb: 'Karriere',
    eyebrow: 'Karriere',
    h1: 'Wo ich <em>gearbeitet</em> habe',
    lead: 'Vom Trainee für Embedded-Software zum Full-Stack-Entwickler, mit API, Web, App und AWS im selben Produkt.',
    cv: 'Lebenslauf ansehen',
    pdf: '/assets/lebenslauf-samuel-molinari-de.pdf',
    pdfLabel: 'PDF herunterladen',
    jobsEyebrow: '01 · Erfahrung',
    jobsTitle: 'Beruflicher <em>Werdegang</em>',
    jobs: [
      {
        when: 'Jan. 2026',
        until: 'Heute',
        role: 'Full-Stack-Entwickler',
        where: 'Tog Lab · Remote',
        items: [
          'Vom Praktikanten befördert. Event-Management-Plattform mit einer großen brasilianischen Genossenschaftsbank als Pilotkunden, im Scrum-Team, in allen drei Repositories: API, Web und App.',
          'Check-in und Check-out per NFC, QR-Code, manuell und per Gesichtserkennung, von der API bis zur Oberfläche.',
          'Gesichtserkennung in eine AWS Lambda im Container verlegt, mit Abgleich per Kosinus-Ähnlichkeit.',
          'QR-Code-Check-in ohne Internet, mit idempotenter Synchronisierung ohne doppelte Einträge.',
          'LGPD für biometrische Daten: Einwilligung, Widerruf mit sofortiger Löschung und kontrollierte Aufbewahrung.',
          'Deployment auf AWS mit GitHub Actions für die Lambda und die Services im ECS-Cluster.',
          'Design System mit 16 gegen Figma standardisierten Komponenten, automatisiert durch einen Skill, der einen Sprint in 16 Stunden erledigt hat.',
          'Navigation 57 % schneller und Bilder 71 % schneller geladen in kritischen Abläufen.',
          'Event-Pässe in Google Wallet und Apple Wallet.',
          'Automatisierungen mit Claude Code für das Team und Arbeit mit Git Worktrees an mehreren Themen parallel.',
        ],
        tags: ['Next.js', 'NestJS', 'React Native', 'Prisma', 'AWS Lambda', 'ECS', 'GitHub Actions', 'Chakra UI', 'Claude Code'],
      },
      {
        when: 'Feb. 2025',
        until: 'Jan. 2026',
        role: 'Praktikant Softwareentwicklung',
        where: 'Tog Lab · Remote',
        items: [
          'Verwaltungssystem für kleine und mittlere landwirtschaftliche Betriebe. Mein erstes professionelles Projekt, mit dem ich die Grundlagen in NestJS und Next.js gelegt habe.',
          'SOLID und TDD von den ersten Lieferungen an, Code von Hand geschrieben, vor KI-gestützten Abläufen.',
          'Mobile-App mit React Native und Expo, APIs mit NestJS und Prisma ORM, Deployment auf AWS und Veröffentlichung in den Stores.',
        ],
        tags: ['React Native', 'Expo', 'NestJS', 'Prisma ORM', 'TDD'],
      },
      {
        when: 'Aug. 2024',
        until: 'Dez. 2024',
        role: 'Softwareentwickler (Trainee)',
        where: 'CISS S.A. · Vor Ort',
        items: [
          'Oberflächen für Embedded-Software mit C++, Qt Creator und QML im Team von CISSBox, einem kompakten Kassensystem auf Raspberry Pi mit über 10.000 verkauften Geräten.',
          'Automatische Druckererkennung, Systemtests und simulierte Steuerbelege.',
        ],
        tags: ['C++', 'Qt / QML', 'Embedded'],
      },
    ],
    eduEyebrow: '02 · Ausbildung und Meilensteine',
    eduTitle: 'Was mich <em>hierher gebracht hat</em>',
    eduCol: 'Ausbildung',
    certCol: 'Zertifikate und Meilensteine',
    edu: [
      { when: '2026 – 2029', title: 'Bachelor Softwaretechnik', sub: 'UTFPR, Technische Bundesuniversität Paraná · laufend' },
      { when: '1.600 h', title: 'Systemanalyse und -entwicklung', sub: 'SENAI · nicht abgeschlossen, für eine Stelle aufgegeben' },
      { when: '600 h', title: 'Programmierkurs Aprender & Crescer', sub: 'Sudotec · Node.js, TypeScript und Tailwind CSS' },
      { when: '2025', title: 'Techniker für Betriebswirtschaft', sub: 'Mit dem Abitur kombiniert · abgeschlossen' },
      { when: 'B1', title: 'Englisch', sub: 'Times Idiomas (aktuell) · Fisk' },
    ],
    certs: [
      { when: 'Nov. 2026', title: 'Erste Domain gekauft', sub: ' · die Pratada-Website ist online', star: true, link: ['https://pratada.app', 'pratada.app'] },
      { when: 'Aug. 2026', title: 'AWS Certified Cloud Practitioner', sub: 'Amazon Web Services · CLF-C02', star: true },
      { when: '2025', title: 'Rocketseat', sub: 'React Native, NestJS und Next.js' },
      { when: 'Sep. 2024', title: 'Startup Weekend Dois Vizinhos', sub: 'Techstars · Team gegründet und bis zum finalen Pitch geleitet' },
      { when: '2024', title: 'C++ für Fortgeschrittene', sub: 'Alura · Threads und Lambda-Funktionen' },
      { when: 'Feb. 2024', title: 'Ideathon', sub: 'Sudotec · von der Idee zum Pitch' },
      { when: 'Okt. 2023', title: 'Hackathon', sub: 'SENAI · 24 Stunden, um ein MVP zu validieren' },
    ],
  },
}
