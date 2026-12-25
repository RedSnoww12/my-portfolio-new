import type { Locale } from "@/i18n/translations";

export type Localized<T = string> = Record<Locale, T>;

export interface Engagement {
  id: string;
  name: Localized;
  role: Localized;
  /** "YYYY-MM", or "YYYY" when the month is not known. */
  start: string;
  /** Left out while the work is still going on. */
  end?: string;
  /** What was achieved, in one line. The largest text of its block. */
  headline: Localized;
  paragraphs: Localized<string[]>;
  stack: string[];
  link?: { label: Localized; href: string };
  /** An illustration that belongs to this story. */
  figure?: "polling" | "ringRoad";
}

export interface Project extends Engagement {
  diagram: "emails" | "blueGreen";
  caption: Localized;
}

export const personalInfo = {
  name: "Sacha Amara",
  title: {
    fr: "développeur full-stack Java, React et DevOps",
    en: "full-stack Java, React and DevOps developer",
  },
  intro: {
    fr: "Six ans d’expérience dans l’assurance, le secteur public et la mobilité. Aujourd’hui au ministère de l’Intérieur, à Paris.",
    en: "Six years of experience in insurance, the public sector and mobility. Now at the French Ministry of the Interior, in Paris.",
  },
  email: "amarasacha2@gmail.com",
  github: "https://github.com/RedSnoww12",
  linkedin: "https://www.linkedin.com/in/sacha-amara-pirollo-77320b1a8/",
  location: "Paris",
  /** Printed from the /cv page: see the README. */
  cv: { fr: "/cv-sacha-amara-fr.pdf", en: "/cv-sacha-amara-en.pdf" },
};

export const experiences: Engagement[] = [
  {
    id: "interieur",
    name: { fr: "Ministère de l’Intérieur", en: "French Ministry of the Interior" },
    role: {
      fr: "Développeur full-stack Java/React et DevOps",
      en: "Full-stack Java/React and DevOps developer",
    },
    start: "2025-09",
    headline: {
      fr: "Mon initiative\u00a0: un serveur qui prévient, au lieu d’être interrogé en boucle",
      en: "My initiative: a server that sends updates, instead of being asked over and over",
    },
    paragraphs: {
      fr: [
        "RdvPermis gère les rendez-vous aux examens du permis de conduire. J’ai proposé de remplacer le polling des logiciels partenaires par des événements RabbitMQ, avec un stream par département, pour alléger le système. J’ai conçu et développé la solution, et rédigé la décision d’architecture (ADR).",
        "Au quotidien, je développe des API REST sécurisées et des interfaces React en TypeScript, dans une architecture hexagonale, avec une livraison par semaine. J’ai créé des tableaux de bord pour les équipes métier, et j’assure le support de production de niveau\u00a03 deux semaines par trimestre. L’équipe compte quatre développeurs, un tech lead et un PO, dans un programme de 150\u00a0personnes.",
      ],
      en: [
        "RdvPermis is the booking service for French driving tests. I proposed replacing the polling done by partner software with RabbitMQ events, one stream per French department, to take load off the system. I designed and built it, and wrote the architecture decision record (ADR).",
        "Day to day, I build secure REST APIs and React interfaces in TypeScript, with a hexagonal architecture and one release a week. I created dashboards for the business teams, and I handle level-3 production support two weeks per quarter. The team is four developers, a tech lead and a product owner, within a program of 150\u00a0people.",
      ],
    },
    figure: "polling",
    link: {
      label: {
        fr: "RdvPermis sur service-public.gouv.fr",
        en: "RdvPermis on service-public.gouv.fr, in French",
      },
      href: "https://www.service-public.gouv.fr/particuliers/vosdroits/R59785",
    },
    stack: [
      "Java",
      "TypeScript",
      "Spring Boot",
      "Spring Security",
      "Keycloak",
      "RabbitMQ",
      "React",
      "Docker",
      "GitLab CI",
      "Ansible",
      "Terraform",
      "Grafana",
    ],
  },
  {
    id: "axa",
    name: { fr: "AXA France", en: "AXA France" },
    role: {
      fr: "Développeur full-stack Java/React",
      en: "Full-stack Java/React developer",
    },
    start: "2022-09",
    end: "2025-09",
    headline: {
      fr: "La souscription en ligne, refaite en React et Spring Boot",
      en: "Buying insurance online, rebuilt in React and Spring Boot",
    },
    paragraphs: {
      fr: [
        "En alternance pendant mon master, j’ai participé à la refonte des parcours de souscription, avec React\u00a018 et TypeScript pour l’interface, et Java\u00a021 côté serveur. J’ai mis en place des tests BDD en Gherkin, développé en TDD et déployé les applications en conteneurs sur OpenShift.",
        "Dans l’équipe Scrum, j’écrivais les user stories et je participais à la planification des sprints.",
      ],
      en: [
        "As an apprentice during my master’s, I worked on rebuilding the online purchase journeys, with React\u00a018 and TypeScript for the interface, and Java\u00a021 on the server. I set up BDD tests in Gherkin, worked with TDD, and deployed the applications in containers on OpenShift.",
        "In the Scrum team, I wrote user stories and took part in sprint planning.",
      ],
    },
    stack: ["Java 17\u00a0→\u00a021", "TypeScript", "Spring Boot", "React 18", "Gherkin", "Docker", "OpenShift"],
  },
  {
    id: "semeru",
    name: { fr: "SEMERU", en: "SEMERU" },
    role: { fr: "Développeur Java/Angular", en: "Java/Angular developer" },
    start: "2020-09",
    end: "2022-09",
    headline: {
      fr: "Superviser le périphérique parisien, du monolithe aux microservices",
      en: "Monitoring the Paris ring road, from a monolith to microservices",
    },
    paragraphs: {
      fr: [
        "C’est la route dessinée en haut de cette page. J’ai travaillé à la refonte d’un logiciel qui la supervise\u00a0: un seul bloc, découpé en microservices Spring Boot, avec une interface Angular.",
        "J’ai développé le microservice qui intègre en temps réel les données du radar de voie réservée, déjà avec des événements RabbitMQ.",
      ],
      en: [
        "That is the road drawn at the top of this page. I worked on rebuilding software that monitors it: a monolith, split into Spring Boot microservices with an Angular interface.",
        "I built the microservice that takes in data from the reserved-lane radar in real time, already with RabbitMQ events.",
      ],
    },
    figure: "ringRoad",
    stack: ["Java 11\u00a0→\u00a017", "TypeScript", "Spring Boot", "RabbitMQ", "Angular", "Docker"],
  },
];

export const projects: Project[] = [
  {
    id: "mycloseshop",
    diagram: "emails",
    caption: {
      fr: "Les e-mails de rendez-vous, de confirmation et de paiement partent par RabbitMQ\u00a0: l’utilisateur ne les attend pas.",
      en: "Booking, confirmation and payment e-mails go through RabbitMQ, so the user never waits for them.",
    },
    name: { fr: "MyCloseShop", en: "MyCloseShop" },
    role: { fr: "Lead back-end et ops", en: "Back-end and ops lead" },
    start: "2024",
    headline: {
      fr: "Une application mobile de prise de rendez-vous",
      en: "A mobile app for booking appointments",
    },
    paragraphs: {
      fr: [
        "Nous sommes cinq, deux au front et trois au back. Je mène le back-end et l’infrastructure\u00a0: choix d’architecture, revues de code et répartition des tâches.",
        "L’application est en React Native. Derrière, des microservices Spring Boot, une base PostgreSQL et un déploiement sur AKS, le Kubernetes d’Azure.",
      ],
      en: [
        "There are five of us, two on the front end and three on the back end. I lead the back end and the infrastructure: architecture choices, code reviews and task allocation.",
        "The app is in React Native. Behind it, Spring Boot microservices, a PostgreSQL database, and a deployment on AKS, Azure’s Kubernetes.",
      ],
    },
    stack: [
      "Java 21",
      "TypeScript",
      "Spring Boot",
      "PostgreSQL",
      "Flyway",
      "RabbitMQ",
      "AKS",
      "React Native",
    ],
  },
  {
    id: "quantum-motors",
    diagram: "blueGreen",
    caption: {
      fr: "Déploiement blue/green\u00a0: le trafic passe d’une version à l’autre sans interruption.",
      en: "Blue/green deployment: traffic moves from one version to the next with zero downtime.",
    },
    name: { fr: "Quantum Motors", en: "Quantum Motors" },
    role: { fr: "Développeur DevOps", en: "DevOps developer" },
    start: "2025",
    end: "2025",
    headline: {
      fr: "Une infrastructure passée sur Kubernetes",
      en: "An infrastructure moved to Kubernetes",
    },
    paragraphs: {
      fr: [
        "J’ai travaillé à la migration de l’infrastructure vers Docker et Kubernetes, et à l’installation de la plateforme GitLab avec Ansible. Le pipeline enchaîne build, tests, analyse de qualité et déploiement.",
        "La supervision repose sur Prometheus, Grafana et Loki.",
      ],
      en: [
        "I worked on moving the infrastructure to Docker and Kubernetes, and on installing the GitLab platform with Ansible. The pipeline runs build, tests, quality analysis and deployment.",
        "Monitoring relies on Prometheus, Grafana and Loki.",
      ],
    },
    stack: ["Docker", "Kubernetes", "GitLab CI", "Ansible", "Prometheus", "Grafana", "Loki"],
  },
];

export const education = {
  degree: {
    fr: "Master Architecte logiciel et développeur d’application (M2)",
    en: "Master’s in Software Architecture and Application Development",
  },
  school: "ETNA, Paris",
  start: "2022",
  end: "2025",
  description: {
    fr: "Trois ans d’alternance chez AXA France, trois semaines par mois en entreprise.",
    en: "Three-year apprenticeship at AXA France, working there three weeks a month.",
  },
};

export const spokenLanguages: Localized = {
  fr: "Français, langue maternelle. Anglais B2, niveau professionnel.",
  en: "French, native speaker. English B2, professional level.",
};

export const programmingLanguages: Localized = {
  fr: "Java 21, TypeScript et SQL",
  en: "Java 21, TypeScript and SQL",
};

export interface Skill {
  name: string;
  /** Ids of the experiences and projects where it was used. The years are counted from their dates. */
  usedIn: string[];
}

export const skillFields: { name: Localized; skills: Skill[] }[] = [
  {
    name: { fr: "Back-end", en: "Back end" },
    skills: [
      { name: "Java", usedIn: ["semeru", "axa", "interieur", "mycloseshop"] },
      { name: "Spring Boot", usedIn: ["semeru", "axa", "interieur", "mycloseshop"] },
      { name: "RabbitMQ", usedIn: ["semeru", "interieur", "mycloseshop"] },
      { name: "Spring Security", usedIn: ["interieur", "mycloseshop"] },
      { name: "Hibernate/JPA", usedIn: ["interieur", "mycloseshop"] },
      { name: "PostgreSQL, Flyway", usedIn: ["mycloseshop"] },
      { name: "Keycloak", usedIn: ["interieur"] },
    ],
  },
  {
    name: { fr: "Front-end", en: "Front end" },
    skills: [
      { name: "TypeScript", usedIn: ["semeru", "axa", "interieur", "mycloseshop"] },
      { name: "React", usedIn: ["axa", "interieur"] },
      { name: "React Native", usedIn: ["mycloseshop"] },
      { name: "Angular", usedIn: ["semeru"] },
    ],
  },
  {
    name: { fr: "Tests", en: "Testing" },
    skills: [
      { name: "JUnit, Mockito", usedIn: ["semeru", "axa", "interieur"] },
      { name: "Gherkin", usedIn: ["axa"] },
    ],
  },
  {
    name: { fr: "DevOps", en: "DevOps" },
    skills: [
      { name: "Docker", usedIn: ["semeru", "axa", "interieur", "quantum-motors"] },
      { name: "OpenShift", usedIn: ["axa"] },
      { name: "Kubernetes", usedIn: ["mycloseshop", "quantum-motors"] },
      { name: "GitLab CI", usedIn: ["interieur", "quantum-motors"] },
      { name: "Ansible", usedIn: ["interieur", "quantum-motors"] },
      { name: "Prometheus", usedIn: ["interieur", "quantum-motors"] },
      { name: "Grafana, Loki", usedIn: ["interieur", "quantum-motors"] },
      { name: "Terraform", usedIn: ["interieur"] },
    ],
  },
];

export const otherSkills: Localized = {
  fr: "OpenAPI, Kafka, MySQL, SonarQube, l’architecture hexagonale, SOLID, le TDD, Scrum et SAFe",
  en: "OpenAPI, Kafka, MySQL, SonarQube, hexagonal architecture, SOLID, TDD, Scrum and SAFe",
};

export const cvProfile: Localized = {
  fr: "Développeur full-stack Java/React avec six ans d’expérience dans l’assurance, le secteur public et la mobilité. Je conçois des API Spring Boot sécurisées (Keycloak, Spring Security) et des interfaces React, et j’interviens sur toute la chaîne de livraison\u00a0: CI/CD, infrastructure as code, observabilité et support de production N3. J’ai notamment remplacé un mécanisme de polling par une architecture événementielle RabbitMQ, et créé des tableaux de bord pour les équipes métier.",
  en: "Full-stack Java/React developer with six years of experience in insurance, the public sector and mobility. I design secure Spring Boot APIs (Keycloak, Spring Security) and React interfaces, and I work across the whole delivery chain: CI/CD, infrastructure as code, observability and level-3 production support. I replaced a polling mechanism with an event-driven RabbitMQ architecture, and created dashboards for the business teams.",
};

/** Full detail of the experiences and projects listed on the CV, by id. Only the CV page shows it. */
export const cvEntries: Record<string, { points: Localized<string[]>; stack: string }> = {
  interieur: {
    points: {
      fr: [
        "Développement et exploitation de RdvPermis (rendez-vous aux examens du permis de conduire) et de ConSta, dans une équipe de quatre développeurs, un tech lead et un PO, au sein d’un programme SAFe de 150\u00a0personnes.",
        "Initiative personnelle\u00a0: notification des éditeurs partenaires par RabbitMQ, avec un stream par département, à la place du polling, pour réduire la charge du SI. Conception, réalisation et rédaction de l’ADR.",
        "API REST\u00a0: validation des entrées, gestion centralisée des erreurs, documentation OpenAPI.",
        "Sécurité avec Spring Security et Keycloak (OAuth2/OIDC), gestion des rôles par JWT.",
        "Architecture hexagonale, optimisation des requêtes JPQL.",
        "Stockage objet S3 avec Ansible et Terraform, pipelines CI/CD avec analyse de sécurité, livraisons hebdomadaires en recette, préprod et prod.",
        "Tableaux de bord métier et techniques avec Prometheus, Loki et Grafana.",
        "Pyramide de tests, support de production N3 deux semaines par trimestre.",
      ],
      en: [
        "Building and running RdvPermis (booking service for driving tests) and ConSta, in a team of four developers, a tech lead and a product owner, within a SAFe program of 150\u00a0people.",
        "Personal initiative: partner notifications over RabbitMQ, with one stream per French department, replacing polling to reduce the load on the system. Design, implementation and architecture decision record.",
        "REST APIs: input validation, centralized error handling, OpenAPI documentation.",
        "Security with Spring Security and Keycloak (OAuth2/OIDC), role management with JWT.",
        "Hexagonal architecture, JPQL query optimization.",
        "S3 object storage with Ansible and Terraform, CI/CD pipelines with security scanning, weekly releases to staging, pre-production and production.",
        "Business and technical dashboards with Prometheus, Loki and Grafana.",
        "Test pyramid, level-3 production support two weeks per quarter.",
      ],
    },
    stack:
      "Java, TypeScript, Spring Boot, Spring Security, Keycloak, RabbitMQ, JPQL, React, Vite, Vitest, JUnit, Mockito, Testcontainers, Docker, GitLab CI, Checkmarx, Ansible, Terraform, S3, Prometheus, Loki, Grafana",
  },
  axa: {
    points: {
      fr: [
        "Refonte des parcours de souscription en ligne avec React\u00a018, Java\u00a021 et Spring Boot.",
        "Déploiement d’applications conteneurisées sur OpenShift (CaaS).",
        "Tests BDD avec Gherkin, développement piloté par les tests (TDD), principes SOLID.",
        "Équipe Scrum\u00a0: rédaction des user stories, planification des sprints, suivi des cérémonies.",
      ],
      en: [
        "Worked on rebuilding the online insurance purchase journeys with React\u00a018, Java\u00a021 and Spring Boot.",
        "Deployed containerized applications on OpenShift (CaaS).",
        "BDD tests with Gherkin, test-driven development (TDD), SOLID principles.",
        "Scrum team: writing user stories, planning sprints, taking part in ceremonies.",
      ],
    },
    stack: "Java 17 → 21, TypeScript, Spring Boot, React 18, JUnit, Mockito, Gherkin, Docker, OpenShift",
  },
  semeru: {
    points: {
      fr: [
        "Refonte d’un logiciel d’hypervision du périphérique parisien\u00a0: migration d’un monolithe vers des microservices Spring Boot, avec une interface Angular.",
        "Développement d’un microservice d’intégration en temps réel des données du radar de voie réservée, en architecture événementielle (RabbitMQ).",
      ],
      en: [
        "Worked on rebuilding monitoring software for the Paris ring road, from a monolith to Spring Boot microservices with an Angular interface.",
        "Built a microservice that ingests data from the reserved-lane radar in real time, on an event-driven architecture (RabbitMQ).",
      ],
    },
    stack: "Java 11 → 17, TypeScript, Spring Boot, REST, RabbitMQ, Angular, JUnit, Mockito, Docker",
  },
  mycloseshop: {
    points: {
      fr: [
        "Application mobile de prise de rendez-vous, développée à cinq (deux développeurs front, trois back).",
        "Lead technique du back-end et de l’infrastructure\u00a0: choix d’architecture, revues de code, répartition des tâches.",
        "Microservices Spring Boot, API REST sécurisées (Spring Security, JWT), découverte de services avec Eureka.",
        "PostgreSQL avec Hibernate/JPA, migrations versionnées avec Flyway, déploiement sur AKS (Azure Kubernetes Service).",
        "Envoi asynchrone des e-mails de rendez-vous, de confirmation et de paiement par RabbitMQ.",
      ],
      en: [
        "Mobile app for booking appointments, built by five developers (two front-end, three back-end).",
        "Technical lead for the back end and infrastructure: architecture choices, code reviews, task allocation.",
        "Spring Boot microservices, REST APIs secured with Spring Security and JWT, service discovery with Eureka.",
        "PostgreSQL with Hibernate/JPA, versioned migrations with Flyway, deployed on AKS (Azure Kubernetes Service).",
        "Asynchronous booking, confirmation and payment e-mails over RabbitMQ.",
      ],
    },
    stack:
      "Java 21, TypeScript, Spring Boot, Spring Security, JWT, JPA, PostgreSQL, Flyway, Eureka, RabbitMQ, AKS, React Native",
  },
};

export const cvSkills: { label: Localized; items: Localized }[] = [
  {
    label: { fr: "Langages", en: "Languages" },
    items: { fr: "Java 21, TypeScript, SQL", en: "Java 21, TypeScript, SQL" },
  },
  {
    label: { fr: "Back-end", en: "Back end" },
    items: {
      fr: "Spring Boot, Spring Security, Hibernate/JPA, API REST, OpenAPI",
      en: "Spring Boot, Spring Security, Hibernate/JPA, REST APIs, OpenAPI",
    },
  },
  {
    label: { fr: "Front-end", en: "Front end" },
    items: {
      fr: "React 19, React Native, Angular, HTML et CSS",
      en: "React 19, React Native, Angular, HTML and CSS",
    },
  },
  {
    label: { fr: "Messaging", en: "Messaging" },
    items: { fr: "RabbitMQ (streams), Kafka", en: "RabbitMQ (streams), Kafka" },
  },
  {
    label: { fr: "Sécurité", en: "Security" },
    items: {
      fr: "Keycloak (OAuth2/OIDC), JWT, Checkmarx",
      en: "Keycloak (OAuth2/OIDC), JWT, Checkmarx",
    },
  },
  {
    label: { fr: "DevOps", en: "DevOps" },
    items: {
      fr: "GitLab CI, Docker, OpenShift, Kubernetes, Ansible, Terraform",
      en: "GitLab CI, Docker, OpenShift, Kubernetes, Ansible, Terraform",
    },
  },
  {
    label: { fr: "Observabilité", en: "Observability" },
    items: { fr: "Prometheus, Loki, Grafana", en: "Prometheus, Loki, Grafana" },
  },
  {
    label: { fr: "Données", en: "Data" },
    items: { fr: "PostgreSQL, MySQL, Flyway", en: "PostgreSQL, MySQL, Flyway" },
  },
  {
    label: { fr: "Qualité", en: "Quality" },
    items: {
      fr: "TDD, BDD (Gherkin), SonarQube, architecture hexagonale, SOLID",
      en: "TDD, BDD (Gherkin), SonarQube, hexagonal architecture, SOLID",
    },
  },
  {
    label: { fr: "Méthodes", en: "Methods" },
    items: { fr: "Scrum, SAFe", en: "Scrum, SAFe" },
  },
];
