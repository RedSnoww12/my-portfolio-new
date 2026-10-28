export const personalInfo = {
  name: "Sacha AMARA",
  title: "Developpeur Full-Stack Java / React & DevOps",
  bio: "6 ans d'experience en developpement Full-Stack Java/React (assurance, secteur public, mobilite). Je concois des API Spring Boot securisees (Keycloak, Spring Security) et des interfaces React, et j'interviens sur toute la chaine de livraison : CI/CD, infrastructure as code, observabilite et support de production N3.",
  email: "amarasacha2@gmail.com",
  github: "https://github.com/RedSnoww12",
  linkedin: "https://www.linkedin.com/in/sacha-amara-pirollo-77320b1a8/",
  location: "Paris, France",
};

export interface Skill {
  name: string;
  level: number; // 1-5
  category: "languages" | "frameworks" | "devops" | "databases" | "methods" | "tools";
}

export const skills: Skill[] = [
  // Languages
  { name: "Java 21", level: 5, category: "languages" },
  { name: "TypeScript", level: 5, category: "languages" },
  { name: "SQL", level: 4, category: "languages" },
  { name: "HTML5 & CSS3", level: 4, category: "languages" },

  // Frameworks
  { name: "Spring Boot / Security", level: 4, category: "frameworks" },
  { name: "React JS", level: 4, category: "frameworks" },
  { name: "React Native", level: 4, category: "frameworks" },
  { name: "Angular", level: 3, category: "frameworks" },
  { name: "Spring Cloud Eureka", level: 4, category: "frameworks" },
  { name: "Hibernate / JPA", level: 4, category: "frameworks" },
  { name: "Keycloak (OAuth2 / OIDC)", level: 4, category: "frameworks" },

  // DevOps
  { name: "Docker", level: 4, category: "devops" },
  { name: "Kubernetes", level: 4, category: "devops" },
  { name: "OpenShift", level: 4, category: "devops" },
  { name: "GitLab CI/CD", level: 4, category: "devops" },
  { name: "Azure Pipeline", level: 4, category: "devops" },
  { name: "Ansible", level: 4, category: "devops" },
  { name: "Terraform", level: 3, category: "devops" },
  { name: "Helm", level: 3, category: "devops" },

  // Databases
  { name: "PostgreSQL", level: 4, category: "databases" },
  { name: "MySQL", level: 4, category: "databases" },
  { name: "MongoDB", level: 4, category: "databases" },
  { name: "Flyway", level: 4, category: "databases" },

  // Methods
  { name: "SAFe", level: 4, category: "methods" },
  { name: "Scrum / Agile", level: 5, category: "methods" },
  { name: "TDD", level: 4, category: "methods" },
  { name: "Clean Code / SOLID", level: 5, category: "methods" },
  { name: "BDD (Gherkin)", level: 4, category: "methods" },
  { name: "Hexagonal Architecture", level: 4, category: "methods" },

  // Tools
  { name: "Prometheus", level: 4, category: "tools" },
  { name: "Grafana", level: 4, category: "tools" },
  { name: "Loki", level: 4, category: "tools" },
  { name: "SonarQube", level: 4, category: "tools" },
  { name: "Checkmarx", level: 3, category: "tools" },
  { name: "RabbitMQ", level: 4, category: "tools" },
  { name: "Kafka", level: 3, category: "tools" },
  { name: "OpenAPI", level: 4, category: "tools" },
  { name: "Figma", level: 3, category: "tools" },
];

export const skillCategories: Record<string, string> = {
  languages: "Langages",
  frameworks: "Frameworks",
  devops: "DevOps & CI/CD",
  databases: "Bases de donnees",
  methods: "Methodologies",
  tools: "Outils",
};

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: "professional" | "project";
  description: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    company: "Ministere de l'Interieur",
    role: "Developpeur Full-Stack Java/React & DevOps",
    period: "Sept. 2025 - Aujourd'hui",
    location: "Paris",
    type: "professional",
    description: [
      "Build & Run des applications RDVPermis (prise de rendez-vous aux examens du permis de conduire) et ConSta, dans une equipe de 4 devs, 1 Tech Lead et 1 PO, au sein d'un programme SAFe de 150 personnes.",
      "Projet d'innovation (initiative personnelle) : notification des editeurs partenaires via RabbitMQ (streams par departement) en remplacement du polling, pour reduire la charge sur le SI, et redaction de l'ADR associe.",
      "Conception et developpement d'API REST : validation des entrees, gestion centralisee des erreurs (@ControllerAdvice), documentation OpenAPI.",
      "Securisation via Spring Security et Keycloak : flows Authorization Code et Client Credentials, gestion des roles (JWT, @PreAuthorize).",
      "Architecture hexagonale (ports & adaptateurs) et optimisation des requetes JPQL.",
      "DevOps : stockage objet S3 (Ansible / Terraform), pipelines CI/CD avec analyse de securite Checkmarx, livraisons hebdomadaires (recette, preprod, prod).",
      "Observabilite : dashboards metier et techniques (Prometheus, Loki, Grafana), pyramide de tests et support de production N3.",
    ],
    skills: ["Java", "Spring Boot", "Spring Security", "Keycloak", "React", "RabbitMQ", "Testcontainers", "GitLab CI", "Checkmarx", "Ansible", "Terraform", "Grafana"],
  },
  {
    company: "AXA France",
    role: "Developpeur Full-Stack Java/React",
    period: "Sept. 2022 - Sept. 2025",
    location: "Paris",
    type: "professional",
    description: [
      "Refonte des parcours de souscription en ligne en ReactJS 18 et Java 21 Spring Boot, ameliorant l'experience utilisateur et la maintenabilite du code.",
      "Deploiement d'applications conteneurisees sur OpenShift (CaaS) pour assurer la scalabilite et la fiabilite en production.",
      "Participation au cycle Agile Scrum : redaction des user stories, planification des sprints et suivi des ceremonies.",
      "Mise en place de tests BDD avec Gherkin et developpement pilote par les tests (TDD), garantissant la qualite du code et le respect des principes SOLID.",
    ],
    skills: ["Java 17 → 21", "React", "Gherkin", "TDD", "JUnit", "Mockito", "Docker", "SOLID", "Agile Scrum"],
  },
  {
    company: "SEMERU",
    role: "Developpeur Java/Angular",
    period: "Sept. 2020 - Sept. 2022",
    location: "Paris",
    type: "professional",
    description: [
      "Refonte d'un logiciel d'hypervision du peripherique parisien : migration d'une architecture monolithique vers une architecture microservices Angular/Spring Boot, ameliorant la maintenabilite et les performances.",
      "Developpement d'un microservice d'integration en temps reel des donnees du radar de voie reservee, via une architecture evenementielle (RabbitMQ).",
    ],
    skills: ["Java 11 → 17", "Spring Boot", "Angular", "API REST", "RabbitMQ", "Event Driven", "Docker"],
  },
];

export interface Project {
  title: string;
  role: string;
  period: string;
  description: string[];
  skills: string[];
  github?: string;
}

export const projects: Project[] = [
  {
    title: "MyCloseShop",
    role: "Lead Back-end & Ops",
    period: "2024 - Aujourd'hui",
    description: [
      "Application mobile de prise de rendez-vous en React Native, developpee en equipe de 5 (2 developpeurs front, 3 back).",
      "Lead technique du back-end et de l'infrastructure : choix d'architecture, revues de code, repartition des taches.",
      "Back-end en microservices Spring Boot, APIs REST securisees (Spring Security, JWT) et decouverte de services Spring Cloud Eureka.",
      "Persistance PostgreSQL avec Hibernate/JPA et migrations versionnees via Flyway, deploiement sur AKS (Azure Kubernetes Service).",
      "Communication asynchrone via RabbitMQ : envoi des e-mails de rendez-vous, de confirmation et de paiement sans bloquer le parcours utilisateur.",
    ],
    skills: ["Java 21", "Spring Boot", "Spring Security", "JWT", "JPA", "PostgreSQL", "Flyway", "Eureka", "RabbitMQ", "AKS", "React Native"],
    github: "https://github.com/RedSnoww12",
  },
  {
    title: "Quantum Motors",
    role: "Developpeur DevOps",
    period: "2025",
    description: [
      "Migration complete de l'infrastructure vers Docker/Kubernetes, standardisant les deploiements sur un cluster K8s.",
      "Installation automatisee d'une plateforme GitLab CI/CD (via Ansible) et deploiement de runners GitLab sur le cluster.",
      "Pipeline CI/CD complete (build, tests, analyse qualite, deploiement) avec strategie Blue/Green pour zero downtime.",
      "Stack de supervision PLG (Prometheus, Grafana, Loki) pour monitorer la performance de l'ecosysteme applicatif.",
    ],
    skills: ["Docker", "Kubernetes", "GitLab CI/CD", "Prometheus", "Grafana", "Loki", "Ansible"],
  },
];

export const education = {
  degree: "Master Architecte Logiciel & Developpeur d'Application (M2)",
  school: "ETNA Paris",
  period: "2022 - 2025",
  description: "3 ans d'alternance sur base de 3 semaines en entreprise sur projets.",
};

export interface Language {
  name: string;
  level: string;
  flag: string;
}

export const languages: Language[] = [
  { name: "Francais", level: "Natif", flag: "FR" },
  { name: "Anglais", level: "B2 - Professionnel", flag: "EN" },
];
