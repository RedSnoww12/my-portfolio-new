const fr = {
  pageTitle: "Sacha Amara, développeur full-stack Java/React et DevOps à Paris",
  pageDescription:
    "Six ans d’expérience. Java, Spring Boot et React, du code à la production\u00a0: CI/CD, Kubernetes, observabilité. Aujourd’hui au ministère de l’Intérieur.",
  skipToContent: "Aller au contenu",
  nav: {
    label: "Sections",
    experience: "Expérience",
    projects: "Projets",
    skills: "Compétences",
    education: "Formation",
    contact: "Contact",
    game: "Jeu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  switchLocale: "Switch to English",
  theme: {
    light: "Passer au thème clair",
    dark: "Passer au thème sombre",
  },
  period: {
    now: "Aujourd’hui",
    since: (start: string) => `depuis ${start}`,
    range: (start: string, end: string) => `de ${start} à ${end}`,
    years: (count: number) =>
      count < 1 ? "<\u00a01\u00a0an" : `${count}\u00a0${count > 1 ? "ans" : "an"}`,
  },
  downloadCv: "Télécharger le CV",
  contactMe: "Me contacter",
  before: "Avant",
  after: "Après",
  traffic: {
    subject: "Ce que j’ai changé sur RdvPermis, montré sur le périphérique parisien.",
    change:
      "Avant, les logiciels partenaires interrogeaient le serveur en boucle. Après, c’est lui qui les prévient.",
    legend: "Trafic avant ou après le changement",
    pause: "Mettre le trafic en pause",
    play: "Lancer le trafic",
    drive: "Jouer\u00a0: 90\u00a0secondes au volant",
  },
  comparison: {
    title: "Une minute, vue du serveur",
    example: "Chiffres d’exemple, pas ceux de RdvPermis.",
    questions: (count: number) => `${count} questions`,
    polling: (partners: number) =>
      `Toutes les 15\u00a0secondes, les ${partners}\u00a0logiciels demandent\u00a0: «\u00a0Du\u00a0nouveau\u00a0?\u00a0»`,
    message: "1\u00a0message",
    event: (partners: number) =>
      `Quand quelque chose change, le serveur envoie un message\u00a0: «\u00a0Du\u00a0nouveau\u00a0!\u00a0» RabbitMQ prévient les ${partners}\u00a0logiciels.`,
    partners: "Nombre de logiciels partenaires",
  },
  experience: { title: "Expérience" },
  projects: { title: "Projets" },
  diagrams: {
    booking: "Réservation",
    emails: "E-mails",
    blue: "Bleu\u00a0: ancienne version",
    green: "Vert\u00a0: nouvelle version",
  },
  skills: {
    title: "Compétences",
    lead: "Mes années de pratique, en poste ou en projet.",
    others: "J’ai aussi travaillé avec",
  },
  education: { title: "Formation et langues" },
  stack: "Stack",
  contact: {
    title: "Contact",
    text: "Une question sur mon travail ou sur ce site\u00a0? Écrivez-moi.",
    copy: "Copier l’adresse",
    copied: "Adresse copiée",
    copyFailed: "Copie impossible",
  },
  opensInNewTab: "(nouvel onglet)",
  backToTop: "Retour en haut",
  cv: {
    pageTitle: "CV de Sacha Amara",
    back: "Retour au site",
  },
  notFound: {
    title: "Cette page n’existe pas",
    back: "Retour à l’accueil",
  },
  game: {
    pageTitle: "Faites le tour de mon CV, un jeu de Sacha Amara",
    pageDescription:
      "Un jeu de 90\u00a0secondes\u00a0: passez le permis sur le périphérique parisien, à travers mes postes et mes projets.",
    title: "Faites le tour de mon CV",
    lead: "Un jeu de 90\u00a0secondes\u00a0: vous passez le permis porte de la Chapelle, et votre tour de périphérique traverse mes postes et mes projets.",
    code: "Code",
    conduct: "Conduite",
    codeGoal: (toPass: number, total: number) =>
      `Ramassez ${toPass}\u00a0panneaux blancs sur ${total}.`,
    conductGoal: (toPass: number, total: number) =>
      `Gardez ${toPass}\u00a0points sur ${total}.`,
    start: { go: "Démarrer", slower: "Démarrer moins vite", faster: "Démarrer plus vite" },
    resume: { go: "Reprendre", slower: "Reprendre moins vite", faster: "Reprendre plus vite" },
    replay: { go: "Rejouer", slower: "Rejouer moins vite", faster: "Rejouer plus vite" },
    keys: "Flèches gauche et droite pour changer de voie, Espace pour la pause.",
    touch: "Touchez la gauche ou la droite de l’écran pour changer de voie.",
    area: "Le jeu",
    canvas: "La route vue depuis l’arrière de la voiture",
    left: "Se décaler d’une voie à gauche",
    right: "Se décaler d’une voie à droite",
    soundOn: "Activer le son",
    soundOff: "Couper le son",
    pause: "Pause",
    restart: "Recommencer",
    quit: "Quitter le jeu",
    drivingSchool: "AUTO-ÉCOLE",
    monolith: "MONOLITHE",
    today: "Aujourd’hui",
    project: "projet",
    insured: "Assuré\u00a0: le prochain choc est couvert",
    missedGate: "Raté\u00a0: pas d’assurance cette fois",
    released: "Le serveur prévient\u00a0: plus personne ne demande",
    flashed: (points: number) => `Flashé sur la voie réservée\u00a0: −${points}\u00a0point`,
    crashed: (points: number) => `Accrochage\u00a0: −${points}\u00a0points`,
    covered: "Accrochage couvert par l’assurance",
    passed: "Permis obtenu",
    failed: "Tour bouclé",
    perfect: "Sans-faute\u00a0: tous les panneaux, et pas un point perdu.",
    bothPassed: "Reçu au code et à la conduite.",
    missing: (signs: number, points: number) => {
      const code = `${signs}\u00a0${signs > 1 ? "panneaux" : "panneau"} au code`;
      const conduct = `${points}\u00a0${points > 1 ? "points" : "point"} à la conduite`;
      return `Pour le permis, il manquait ${[signs && code, points && conduct].filter(Boolean).join(" et ")}.`;
    },
    newBest: "C’est votre meilleur résultat.",
    best: (code: string, conduct: string) => `Votre meilleur résultat\u00a0: ${code} et ${conduct}.`,
    copy: "Copier mon résultat",
    copied: "Résultat copié",
    copyFailed: "Copie impossible",
    share: (code: string, conduct: string) =>
      `J’ai fait le tour du CV de Sacha Amara au volant\u00a0: ${code} au code, ${conduct} à la conduite. À vous\u00a0?`,
    truth: "Ce qui est vrai dans ce jeu",
    truthLink: "Lire ce qui est vrai",
    truthLead:
      "Chaque règle vient de ce que j’ai fait à cette étape. Au vrai permis aussi, il faut 35\u00a0bonnes réponses sur 40 au code, puis 20\u00a0points sur 31 à la conduite. Mais là, rouler sur une voie réservée suffit pour échouer.",
    collected: "Ramassé",
    missed: "Manqué",
    readMore: "Lire cette étape du CV",
  },
};

const en: typeof fr = {
  pageTitle: "Sacha Amara, full-stack Java/React and DevOps developer in Paris",
  pageDescription:
    "Six years of experience. Java, Spring Boot and React, from code to production: CI/CD, Kubernetes, observability. Now at the French Ministry of the Interior.",
  skipToContent: "Skip to content",
  nav: {
    label: "Sections",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
    game: "Game",
    openMenu: "Open the menu",
    closeMenu: "Close the menu",
  },
  switchLocale: "Passer en français",
  theme: {
    light: "Switch to light theme",
    dark: "Switch to dark theme",
  },
  period: {
    now: "Now",
    since: (start) => `since ${start}`,
    range: (start, end) => `${start} to ${end}`,
    years: (count) =>
      count < 1 ? "<\u00a01\u00a0year" : `${count}\u00a0${count === 1 ? "year" : "years"}`,
  },
  downloadCv: "Download my CV",
  contactMe: "Contact me",
  before: "Before",
  after: "After",
  traffic: {
    subject: "What I changed on RdvPermis, shown on the Paris ring road.",
    change:
      "Before, partner applications kept asking the server for news. After, the server tells them.",
    legend: "Traffic before or after the change",
    pause: "Pause the traffic",
    play: "Start the traffic",
    drive: "Play: 90\u00a0seconds at the wheel",
  },
  comparison: {
    title: "One minute, as the server sees it",
    example: "Example figures, not RdvPermis’s own.",
    questions: (count) => `${count} questions`,
    polling: (partners) =>
      `Every 15\u00a0seconds, all ${partners}\u00a0applications ask: “Anything\u00a0new?”`,
    message: "1\u00a0message",
    event: (partners) =>
      `When something changes, the server sends one message: “Something\u00a0new!” RabbitMQ tells all ${partners}\u00a0applications.`,
    partners: "Number of partner applications",
  },
  experience: { title: "Experience" },
  projects: { title: "Projects" },
  diagrams: {
    booking: "Booking",
    emails: "E-mails",
    blue: "Blue: old version",
    green: "Green: new version",
  },
  skills: {
    title: "Skills",
    lead: "My years of practice, on the job or on projects.",
    others: "I’ve also worked with",
  },
  education: { title: "Education and languages" },
  stack: "Stack",
  contact: {
    title: "Contact",
    text: "Questions about my work or this site? Email me.",
    copy: "Copy address",
    copied: "Address copied",
    copyFailed: "Could not copy",
  },
  opensInNewTab: "(new tab)",
  backToTop: "Back to top",
  cv: {
    pageTitle: "Sacha Amara’s CV",
    back: "Back to the site",
  },
  notFound: {
    title: "This page doesn’t exist",
    back: "Back to home",
  },
  game: {
    pageTitle: "Take my CV for a spin, a game by Sacha Amara",
    pageDescription:
      "A 90-second game: take a driving test on the Paris ring road, through my jobs and projects.",
    title: "Take my CV for a spin",
    lead: "A 90-second game: you take a driving test at Porte de la Chapelle, and your lap of the Paris ring road goes through my jobs and projects.",
    code: "Code",
    conduct: "Driving",
    codeGoal: (toPass, total) => `Pick up ${toPass} of the ${total}\u00a0white signs.`,
    conductGoal: (toPass, total) => `Keep ${toPass} of your ${total}\u00a0points.`,
    start: { go: "Start driving", slower: "Start slower", faster: "Start faster" },
    resume: { go: "Resume", slower: "Resume slower", faster: "Resume faster" },
    replay: { go: "Play again", slower: "Play slower", faster: "Play faster" },
    keys: "Left and right arrows to change lanes, Space to pause.",
    touch: "Tap the left or right of the screen to change lanes.",
    area: "The game",
    canvas: "The road, seen from behind the car",
    left: "Move one lane left",
    right: "Move one lane right",
    soundOn: "Turn the sound on",
    soundOff: "Turn the sound off",
    pause: "Pause",
    restart: "Start again",
    quit: "Leave the game",
    drivingSchool: "DRIVING SCHOOL",
    monolith: "MONOLITH",
    today: "Today",
    project: "project",
    insured: "Insured: the next crash is covered",
    missedGate: "Missed: no insurance this time",
    released: "The server tells them: nobody needs to ask",
    flashed: (points) => `Caught in the reserved lane: −${points}\u00a0point`,
    crashed: (points) => `Crash: −${points}\u00a0points`,
    covered: "Crash covered by the insurance",
    passed: "You passed",
    failed: "You made it round",
    perfect: "A perfect run: every sign, and not a point lost.",
    bothPassed: "Passed on both code and driving.",
    missing: (signs, points) => {
      const code = `${signs}\u00a0${signs > 1 ? "signs" : "sign"} for the code`;
      const conduct = `${points}\u00a0${points > 1 ? "points" : "point"} for the driving`;
      return `For the licence, you were short of ${[signs && code, points && conduct].filter(Boolean).join(" and ")}.`;
    },
    newBest: "That is your best result.",
    best: (code, conduct) => `Your best result: ${code} and ${conduct}.`,
    copy: "Copy my result",
    copied: "Result copied",
    copyFailed: "Could not copy",
    share: (code, conduct) =>
      `I drove round Sacha Amara’s CV: ${code} for the code, ${conduct} for the driving. Your turn?`,
    truth: "What is true in this game",
    truthLink: "Read what is true",
    truthLead:
      "Every rule comes from what I did at that stage. The real French test also takes 35\u00a0right answers out of 40 in the theory part, called “le code”, then 20\u00a0points out of 31 on the road. But there, driving in a reserved lane is enough to fail.",
    collected: "Picked up",
    missed: "Missed",
    readMore: "Read this part of the CV",
  },
};

const translations = { fr, en };

export type Locale = keyof typeof translations;
export type Translations = typeof fr;
export default translations;
