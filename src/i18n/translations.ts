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
    years: (count: number) => `${count}\u00a0${count > 1 ? "ans" : "an"}`,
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
  },
  calculator: {
    title: "Faites le calcul",
    partners: "Logiciels partenaires",
    interval: "Une question toutes les",
    seconds: (count: string) => `${count}\u00a0s`,
    changes: "Changements par heure",
    requests: (count: string) => `${count} requêtes par heure`,
    messages: (count: string) => `${count} messages publiés par heure`,
    saving: (ratio: string) => `Le serveur est sollicité ${ratio}\u00a0fois moins souvent`,
    noSaving: "Avec ces chiffres, le polling suffisait.",
    example: "Valeurs d’exemple, pas celles de RdvPermis.",
    method:
      "Avant, le serveur répond à chaque question de chaque logiciel. Après, il publie une fois par changement, et RabbitMQ distribue aux logiciels abonnés.",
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
    lead: "Ce que j’ai utilisé, où et quand.",
    technology: "Technologie",
    used: "Utilisation",
    onTheJob: "En poste",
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
    years: (count) => `${count}\u00a0${count === 1 ? "year" : "years"}`,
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
  },
  calculator: {
    title: "Do the math",
    partners: "Partner applications",
    interval: "One question every",
    seconds: (count) => `${count}\u00a0s`,
    changes: "Changes per hour",
    requests: (count) => `${count} requests per hour`,
    messages: (count) => `${count} messages published per hour`,
    saving: (ratio) => `The server is called on ${ratio}\u00a0times less often`,
    noSaving: "With these numbers, polling was fine.",
    example: "Example values, not RdvPermis figures.",
    method:
      "Before, the server answers every question from every application. After, it publishes once per change, and RabbitMQ passes it on to the applications that subscribed.",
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
    lead: "What I’ve used, where and when.",
    technology: "Technology",
    used: "Used",
    onTheJob: "On the job",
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
};

const translations = { fr, en };

export type Locale = keyof typeof translations;
export type Translations = typeof fr;
export default translations;
