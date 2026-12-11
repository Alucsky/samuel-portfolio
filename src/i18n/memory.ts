import type { Lang } from './routes'

// Jogo da Memória: projeto da faculdade (UTFPR). O código fica num repositório privado, por isso não há link para ele.
const shots = '/assets/projects/jogo-da-memoria'
const img = {
  cover: '/assets/projects/jogo-da-memoria.webp',
  settings: `${shots}/ajustes.webp`,
  match: `${shots}/partida.webp`,
  duo: `${shots}/dois-jogadores.webp`,
  end: `${shots}/fim-de-jogo.webp`,
  deck: `${shots}/montar-baralho.webp`,
  editor: `${shots}/editor.webp`,
  home: `${shots}/tela-inicial.webp`,
}

export const memory = {
  pt: {
    title: 'Jogo da Memória para jogar sem ver a tela | Samuel Molinari',
    description:
      'Jogo da memória em C com Allegro 5, feito em Algoritmos 2 na UTFPR com pessoas cegas em mente: um narrador fala cada botão e cada carta, e dá para jogar só pelo teclado.',
    crumb: 'Jogo da Memória',
    back: 'Voltar aos produtos',
    eyebrow: 'Projeto da faculdade · Algoritmos 2 · UTFPR',
    h1: 'Jogo da Memória para <em>jogar sem ver</em> a tela',
    lead: 'Fiz este jogo com pessoas cegas em mente. Um narrador fala o botão e a carta em que você está, e o jogo inteiro se joga só pelo teclado. O mouse funciona junto, no mesmo foco. Dá para jogar sozinho, e há um modo extra para dois jogadores.',
    facts: [
      ['Nota 10', 'em Algoritmos 2'],
      ['C + Allegro 5', 'Windows, Mac e Linux'],
    ],
    // Card na página de produtos
    cardEyebrow: 'Faculdade',
    cardTitle: 'Projeto da <em>UTFPR</em>',
    cardKind: 'Projeto da faculdade',
    cardBadge: 'Acessível',
    cardName: 'Jogo da Memória para jogar sem ver a tela',
    cardText:
      'Jogo da memória em C com Allegro 5, feito em Algoritmos 2 com pessoas cegas em mente. Um narrador fala cada botão e cada carta, e dá para jogar só pelo teclado. Joga-se sozinho, com um modo extra para dois. Nota 10.',
    cardImg: img.cover,
    cardAlt: 'Tela inicial do Jogo da Memória, com o título em pixel art e três cartas viradas',
    cardGo: 'Ver o projeto',
    tags: ['C', 'Allegro 5', 'Acessibilidade'],

    top: [
      { src: img.home, alt: 'Menu com novo jogo, montar baralho, placar, ajustes e sair', cap: 'Menu. Setas andam, Enter escolhe.' },
      { src: img.match, alt: 'Mesa de 22 cartas com um par achado e o cursor numa carta virada', cap: 'Mesa de 22 cartas, com o cursor numa carta virada.' },
    ],
    a11yEyebrow: '01 · Acessibilidade',
    a11yTitle: 'Feito para <em>jogar sem ver</em>',
    a11yNote: 'O narrador liga em Ajustes ou na tecla N.',
    a11y: [
      [
        'Um narrador que fala tudo',
        'Quando uma tela abre, ele diz o nome dela e o botão selecionado, com o atalho. Numa carta, diz a figura (se estiver aberta) e a linha e a coluna. Ao achar um par, diz a figura, os pontos ganhos e quantos pares faltam. Se as cartas não combinam, ele avisa.',
      ],
      [
        'Só pelo teclado',
        'Setas andam, Enter vira a carta e Tab passa para o próximo botão. P diz os pontos, R repete a última fala e F1 explica as teclas da tela em que você está. No modo de dois jogadores, o segundo usa W, A, S, D e espaço. Menus, partida, placar, jogos salvos, baralhos e o editor de figuras têm fala.',
      ],
      [
        'Teclado e mouse juntos',
        'Os dois mexem no mesmo foco. Passar o mouse sobre um botão ou uma carta move a seleção e o narrador fala, igual a quando você usa a seta. Dá para trocar de um para o outro quando quiser.',
      ],
    ],
    voiceNote:
      'A voz é gravada, uma frase por arquivo, com a voz Maria do Windows. Se o narrador estiver desligado, o jogo abre dizendo "Aperte N para ligar o narrador".',

    gameEyebrow: '02 · O jogo',
    gameTitle: 'Do menu ao <em>placar</em>',
    gameLead:
      'Jogo da memória em C com Allegro 5, trabalho final de Algoritmos 2 na UTFPR de Dois Vizinhos (2026.2). As figuras são pixel art 16×16 desenhadas dentro do próprio código.',
    gameFacts: [
      ['Um jogador', 'O jogo normal: você escolhe 18, 20 ou 22 cartas e tenta fazer mais pontos.'],
      ['18, 20 ou 22 cartas', 'numa matriz alocada com malloc, com as figuras sorteadas a cada jogo.'],
      ['Pontos', 'Cada par vale 10 pontos ou mais, se vier em sequência. Cada erro tira 2, e a pontuação pode ficar negativa.'],
      ['Jogo salvo', 'A partida vai para um arquivo binário e volta do ponto exato. Arquivo estragado é recusado.'],
      ['Placar', 'Um por baralho e por tamanho de mesa.'],
      ['Dois jogadores', 'Modo extra, com um cursor para cada um na mesma mesa.'],
      ['Montar baralho', 'Editor de figuras 16×16 para criar as cartas e baralhos próprios.'],
    ],
    gallery: [
      { src: img.duo, alt: 'Partida com dois cursores, um por jogador', cap: 'Dois jogadores, um cursor para cada.' },
      { src: img.end, alt: 'Tela final com a pontuação, as estrelas e o campo de nome', cap: 'Tela final, com pontos, estrelas e o nome para o placar.' },
      { src: img.deck, alt: 'Biblioteca de figuras para montar um baralho de 11 figuras', cap: 'Montar baralho, com a biblioteca de figuras.' },
      { src: img.editor, alt: 'Editor de figuras 16 por 16 com lápis, balde, espelho e paleta', cap: 'Editor de figuras 16×16.' },
      { src: img.settings, alt: 'Tela de ajustes com os botões EFEITOS ON, MÚSICA OFF e NARRADOR OFF, e o atalho N ao lado do narrador', cap: 'Em Ajustes, o botão NARRADOR (tecla N) liga e desliga a voz.' },
    ],
    stackEyebrow: '03 · Por dentro',
    stackTitle: 'Como é <em>feito</em>',
    stack: [
      'Escrito em C, com Allegro 5 para janela, imagem, som e teclado.',
      'Roda no Windows, no Mac e no Linux. A janela abre grande, pode ser redimensionada e vai para tela cheia com F11.',
      'As cartas ficam numa matriz dinâmica, e o jogo salvo é um arquivo binário conferido ao abrir.',
      'O narrador toca frases gravadas e monta cada fala com pedaços, como os números e os nomes das figuras.',
    ],
  },
  en: {
    title: 'Memory Game you can play without seeing the screen | Samuel Molinari',
    description:
      'A memory game in C with Allegro 5, built for Algorithms 2 at UTFPR with blind players in mind: a narrator speaks every button and every card, and it plays with the keyboard alone.',
    crumb: 'Memory Game',
    back: 'Back to products',
    eyebrow: 'University project · Algorithms 2 · UTFPR',
    h1: 'A Memory Game you can <em>play without seeing</em> the screen',
    lead: 'I made this game with blind players in mind. A narrator speaks the button and the card you are on, and the whole game plays with the keyboard alone. The mouse works too, on the same focus. You play alone, and there is an extra mode for two players.',
    facts: [
      ['Grade 10', 'in Algorithms 2'],
      ['C + Allegro 5', 'Windows, Mac and Linux'],
    ],
    cardEyebrow: 'University',
    cardTitle: 'A <em>UTFPR</em> project',
    cardKind: 'University project',
    cardBadge: 'Accessible',
    cardName: 'A Memory Game you can play without seeing the screen',
    cardText:
      'A memory game in C with Allegro 5, built for Algorithms 2 with blind players in mind. A narrator speaks every button and every card, and it plays with the keyboard alone. You play solo, with an extra two-player mode. Grade 10.',
    cardImg: img.cover,
    cardAlt: 'Memory Game start screen, with the pixel art title and three flipped cards',
    cardGo: 'See the project',
    tags: ['C', 'Allegro 5', 'Accessibility'],

    top: [
      { src: img.home, alt: 'Menu with new game, build deck, scoreboard, settings and quit', cap: 'Menu. Arrows move, Enter picks.' },
      { src: img.match, alt: 'A 22-card table with one pair found and the cursor on a flipped card', cap: 'A 22-card table, with the cursor on a flipped card.' },
    ],
    a11yEyebrow: '01 · Accessibility',
    a11yTitle: 'Made to <em>play without seeing</em>',
    a11yNote: 'The narrator turns on in Settings or with the N key.',
    a11y: [
      [
        'A narrator that speaks everything',
        'When a screen opens, it says the screen name and the selected button, with its shortcut. On a card, it says the picture (if the card is open) and the row and column. When you find a pair, it says the picture, the points earned and how many pairs are left. If the cards do not match, it tells you.',
      ],
      [
        'Keyboard only',
        'Arrows move, Enter flips the card and Tab goes to the next button. P says the score, R repeats the last phrase and F1 explains the keys of the current screen. In two-player mode, the second player uses W, A, S, D and space. Menus, the match, the scoreboard, saved games, decks and the picture editor are all narrated.',
      ],
      [
        'Keyboard and mouse together',
        'Both move the same focus. Hovering a button or a card moves the selection and the narrator speaks, just like an arrow key does. You can switch between them whenever you like.',
      ],
    ],
    voiceNote:
      'The voice is recorded, one phrase per file, with the Windows voice Maria. If the narrator is off, the game opens saying "Press N to turn the narrator on" (in Portuguese).',

    gameEyebrow: '02 · The game',
    gameTitle: 'From the menu to the <em>scoreboard</em>',
    gameLead:
      'A memory game in C with Allegro 5, the final project of Algorithms 2 at UTFPR in Dois Vizinhos (2026.2). The pictures are 16×16 pixel art drawn inside the code itself. The game is in Portuguese.',
    gameFacts: [
      ['One player', 'The normal game: you pick 18, 20 or 22 cards and try to score higher.'],
      ['18, 20 or 22 cards', 'in a matrix allocated with malloc, with the pictures shuffled every game.'],
      ['Points', 'Each pair is worth 10 points or more when found in a row. Each miss takes 2 away, and the score can go negative.'],
      ['Saved game', 'The match goes to a binary file and resumes from the exact point. A corrupted file is refused.'],
      ['Scoreboard', 'One per deck and per table size.'],
      ['Two players', 'An extra mode, with one cursor each on the same table.'],
      ['Deck builder', 'A 16×16 picture editor to create cards and your own decks.'],
    ],
    gallery: [
      { src: img.duo, alt: 'A match with two cursors, one per player', cap: 'Two players, one cursor each.' },
      { src: img.end, alt: 'End screen with the score, the stars and the name field', cap: 'End screen, with points, stars and the name for the scoreboard.' },
      { src: img.deck, alt: 'Picture library to build a deck of 11 pictures', cap: 'Deck builder, with the picture library.' },
      { src: img.editor, alt: '16 by 16 picture editor with pencil, bucket, mirror and palette', cap: '16×16 picture editor.' },
      { src: img.settings, alt: 'Settings screen with the buttons EFEITOS ON, MÚSICA OFF and NARRADOR OFF, and the N shortcut next to the narrator', cap: 'In Settings, the NARRATOR button (N key) turns the voice on and off.' },
    ],
    stackEyebrow: '03 · Under the hood',
    stackTitle: 'How it is <em>built</em>',
    stack: [
      'Written in C, with Allegro 5 for the window, images, sound and keyboard.',
      'Runs on Windows, Mac and Linux. The window opens large, can be resized and goes full screen with F11.',
      'The cards live in a dynamic matrix, and the saved game is a binary file checked when it opens.',
      'The narrator plays recorded phrases and builds each speech from pieces, like numbers and picture names.',
    ],
  },
  de: {
    title: 'Memory-Spiel, das man ohne Blick auf den Bildschirm spielt | Samuel Molinari',
    description:
      'Ein Memory-Spiel in C mit Allegro 5, entstanden in Algorithmen 2 an der UTFPR mit Blick auf blinde Spieler: Ein Sprecher nennt jeden Button und jede Karte, und es lässt sich nur mit der Tastatur spielen.',
    crumb: 'Memory-Spiel',
    back: 'Zurück zu den Produkten',
    eyebrow: 'Hochschulprojekt · Algorithmen 2 · UTFPR',
    h1: 'Ein Memory-Spiel, das man <em>ohne Blick</em> auf den Bildschirm spielt',
    lead: 'Ich habe dieses Spiel mit Blick auf blinde Spieler gebaut. Ein Sprecher nennt den Button und die Karte, auf denen du bist, und das ganze Spiel lässt sich nur mit der Tastatur spielen. Die Maus funktioniert auch, mit demselben Fokus. Man spielt allein, dazu gibt es einen zusätzlichen Modus für zwei Spieler.',
    facts: [
      ['Note 10', 'in Algorithmen 2'],
      ['C + Allegro 5', 'Windows, Mac und Linux'],
    ],
    cardEyebrow: 'Hochschule',
    cardTitle: 'Ein <em>UTFPR</em>-Projekt',
    cardKind: 'Hochschulprojekt',
    cardBadge: 'Barrierefrei',
    cardName: 'Ein Memory-Spiel, das man ohne Blick auf den Bildschirm spielt',
    cardText:
      'Ein Memory-Spiel in C mit Allegro 5, entstanden in Algorithmen 2 mit Blick auf blinde Spieler. Ein Sprecher nennt jeden Button und jede Karte, und es lässt sich nur mit der Tastatur spielen. Man spielt allein, dazu gibt es einen Zwei-Spieler-Modus. Note 10.',
    cardImg: img.cover,
    cardAlt: 'Startbildschirm des Memory-Spiels mit dem Pixel-Art-Titel und drei aufgedeckten Karten',
    cardGo: 'Projekt ansehen',
    tags: ['C', 'Allegro 5', 'Barrierefreiheit'],

    top: [
      { src: img.home, alt: 'Menü mit neuem Spiel, Deck bauen, Rangliste, Einstellungen und Beenden', cap: 'Menü. Pfeile bewegen, Enter wählt.' },
      { src: img.match, alt: 'Ein Tisch mit 22 Karten, ein gefundenes Paar und der Cursor auf einer aufgedeckten Karte', cap: 'Tisch mit 22 Karten, der Cursor auf einer aufgedeckten Karte.' },
    ],
    a11yEyebrow: '01 · Barrierefreiheit',
    a11yTitle: 'Gebaut, um <em>ohne Blick</em> zu spielen',
    a11yNote: 'Den Sprecher schaltest du in den Einstellungen oder mit der Taste N ein.',
    a11y: [
      [
        'Ein Sprecher, der alles ansagt',
        'Beim Öffnen eines Bildschirms nennt er dessen Namen und den gewählten Button samt Tastenkürzel. Bei einer Karte nennt er das Bild (wenn sie aufgedeckt ist) sowie Zeile und Spalte. Bei einem Paar nennt er das Bild, die erhaltenen Punkte und wie viele Paare noch fehlen. Passen die Karten nicht zusammen, sagt er es.',
      ],
      [
        'Nur mit der Tastatur',
        'Pfeile bewegen, Enter deckt die Karte auf und Tab springt zum nächsten Button. P nennt die Punkte, R wiederholt die letzte Ansage und F1 erklärt die Tasten des aktuellen Bildschirms. Im Zwei-Spieler-Modus nutzt der zweite Spieler W, A, S, D und die Leertaste. Menüs, Partie, Rangliste, gespeicherte Spiele, Decks und der Bildeditor werden angesagt.',
      ],
      [
        'Tastatur und Maus zusammen',
        'Beide bewegen denselben Fokus. Fährt die Maus über einen Button oder eine Karte, springt die Auswahl dorthin und der Sprecher sagt es an, genau wie bei einer Pfeiltaste. Du kannst jederzeit wechseln.',
      ],
    ],
    voiceNote:
      'Die Stimme ist aufgenommen, eine Ansage pro Datei, mit der Windows-Stimme Maria. Ist der Sprecher aus, startet das Spiel mit der Ansage „Aperte N para ligar o narrador“ (auf Portugiesisch).',

    gameEyebrow: '02 · Das Spiel',
    gameTitle: 'Vom Menü zur <em>Rangliste</em>',
    gameLead:
      'Ein Memory-Spiel in C mit Allegro 5, Abschlussarbeit in Algorithmen 2 an der UTFPR in Dois Vizinhos (2026.2). Die Bilder sind 16×16-Pixel-Art, direkt im Code gezeichnet. Das Spiel selbst ist auf Portugiesisch.',
    gameFacts: [
      ['Ein Spieler', 'Das normale Spiel: Du wählst 18, 20 oder 22 Karten und versuchst, mehr Punkte zu holen.'],
      ['18, 20 oder 22 Karten', 'in einer mit malloc angelegten Matrix, die Bilder werden jedes Spiel neu gemischt.'],
      ['Punkte', 'Jedes Paar bringt 10 Punkte oder mehr, wenn es in Folge kommt. Jeder Fehler zieht 2 ab, und der Stand kann negativ werden.'],
      ['Gespeichertes Spiel', 'Die Partie landet in einer Binärdatei und geht genau dort weiter. Eine beschädigte Datei wird abgelehnt.'],
      ['Rangliste', 'Eine pro Deck und pro Tischgröße.'],
      ['Zwei Spieler', 'Ein zusätzlicher Modus, mit je einem Cursor am selben Tisch.'],
      ['Deck bauen', 'Ein 16×16-Bildeditor für eigene Karten und Decks.'],
    ],
    gallery: [
      { src: img.duo, alt: 'Eine Partie mit zwei Cursorn, einer pro Spieler', cap: 'Zwei Spieler, je ein Cursor.' },
      { src: img.end, alt: 'Endbildschirm mit Punkten, Sternen und Namensfeld', cap: 'Endbildschirm mit Punkten, Sternen und dem Namen für die Rangliste.' },
      { src: img.deck, alt: 'Bildbibliothek zum Bauen eines Decks mit 11 Bildern', cap: 'Deck bauen, mit der Bildbibliothek.' },
      { src: img.editor, alt: '16-mal-16-Bildeditor mit Stift, Eimer, Spiegel und Palette', cap: '16×16-Bildeditor.' },
      { src: img.settings, alt: 'Einstellungen mit den Buttons EFEITOS ON, MÚSICA OFF und NARRADOR OFF sowie dem Kürzel N neben dem Sprecher', cap: 'In den Einstellungen schaltet der Button NARRADOR (Taste N) die Stimme ein und aus.' },
    ],
    stackEyebrow: '03 · Unter der Haube',
    stackTitle: 'Wie es <em>gebaut</em> ist',
    stack: [
      'In C geschrieben, mit Allegro 5 für Fenster, Bilder, Ton und Tastatur.',
      'Läuft unter Windows, Mac und Linux. Das Fenster öffnet groß, lässt sich skalieren und geht mit F11 in den Vollbild.',
      'Die Karten liegen in einer dynamischen Matrix, und das gespeicherte Spiel ist eine Binärdatei, die beim Öffnen geprüft wird.',
      'Der Sprecher spielt aufgenommene Ansagen und baut jede aus Teilen zusammen, etwa Zahlen und Bildnamen.',
    ],
  },
} satisfies Record<Lang, unknown>
