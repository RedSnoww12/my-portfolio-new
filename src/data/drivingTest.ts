import type { Localized } from "@/data/resume";

export interface Stage {
  /** Id of the experience or project it tells: the name, the dates and the technologies come from there. */
  id: string;
  /** Metres per second. */
  speed: number;
  lanes?: "reserved" | "blueGreen";
  /** What the player has to do. */
  rule: Localized;
  /** What to do instead, from a given row of the road on. */
  then?: { row: number; rule: Localized };
  /** What it has to do with the CV, in one short line shown on the road once the stage is over. */
  truth: Localized;
  /** The same in full, for the page. */
  fact: Localized;
  /** Read in turn by the gates, by the gantries over closed lanes or by the signs before an exit. */
  words?: Localized<string[]>;
  /** The technology that frees the road: how slow it is before that, and what to do after. */
  release?: { technology: string; jamSpeed: number; rule: Localized };
  /**
   * The road, one row every 24 metres, first met first, one character per lane:
   *
   *     +  the next technology     c  a car      #  a closed lane
   *     g  a gate to go under      t  a truck    r  a radar over the lane
   *     !  the release             ?  partner software, asking
   *     m  a microservice, part of the monolith until it splits
   *     e  an e-mail van, which comes from the lane on its left
   *     >  an e-mail van that takes the exit before the player gets there
   *     *  a technology missed earlier in the lap, once the release is caught
   */
  road: string[];
}

/** The driving test, in the order the work started. */
export const stages: Stage[] = [
  {
    id: "semeru",
    speed: 39,
    lanes: "reserved",
    rule: {
      fr: "Voie de gauche réservée\u00a0: le radar vous guette",
      en: "The left lane is reserved: mind the radar",
    },
    then: {
      row: 8,
      rule: {
        fr: "Le monolithe se découpe en microservices\u00a0: faufilez-vous",
        en: "The monolith splits into microservices: weave through",
      },
    },
    truth: {
      fr: "Dans mon CV\u00a0: le microservice qui lit ce radar",
      en: "On my CV: the microservice that reads this radar",
    },
    fact: {
      fr: "Le radar de voie réservée existe\u00a0: j’ai développé le microservice qui intègre ses données en temps réel. Et le logiciel qui supervise le périphérique était bien un monolithe\u00a0: j’ai travaillé à le découper en microservices.",
      en: "The reserved-lane radar is real: I built the microservice that takes in its data in real time. And the software that monitors the ring road really was a monolith: I worked on splitting it into microservices.",
    },
    road: [
      "..+.",
      "....",
      ".cc.",
      "....",
      "...+",
      "....",
      "....",
      "r.cc",
      "....",
      ".+..",
      "....",
      "....",
      "....",
      "m+mm",
      "....",
      "....",
      "mm+m",
      "....",
      "....",
      "m..m",
      "....",
      "..+.",
    ],
  },
  {
    id: "axa",
    speed: 44,
    rule: {
      fr: "Passez sous «\u00a0Étant donné\u00a0», «\u00a0Quand\u00a0» et «\u00a0Alors\u00a0» pour être assuré",
      en: "Drive under “Given”, “When” and “Then” to get insured",
    },
    then: {
      row: 11,
      rule: {
        fr: "Voilà les conteneurs\u00a0: gardez vos distances",
        en: "Here come the containers: keep your distance",
      },
    },
    truth: {
      fr: "Dans mon CV\u00a0: des tests en Gherkin chez AXA",
      en: "On my CV: Gherkin tests at AXA",
    },
    fact: {
      fr: "«\u00a0Étant donné, quand, alors\u00a0»\u00a0: c’est du Gherkin, la langue des tests BDD que j’ai mis en place sur les parcours de souscription en ligne. Les applications partaient bien en conteneurs, sur OpenShift.",
      en: "“Given, when, then” is Gherkin, the language of the BDD tests I set up for the online purchase journeys. The applications did leave in containers, on OpenShift.",
    },
    words: {
      fr: ["Étant donné", "Quand", "Alors"],
      en: ["Given", "When", "Then"],
    },
    road: [
      "..+.",
      "....",
      ".g..",
      "....",
      ".+..",
      "....",
      "..g.",
      "....",
      "..+.",
      "....",
      "...g",
      "....",
      "...+",
      "....",
      "....",
      "t.+t",
      "....",
      "....",
      "t+tt",
      "....",
      "....",
      ".t.t",
      "....",
      "..+.",
    ],
  },
  {
    id: "mycloseshop",
    speed: 46,
    rule: {
      fr: "Les e-mails sortent à droite\u00a0: laissez-les passer",
      en: "E-mails leave on the right: let them through",
    },
    truth: {
      fr: "Dans mon CV\u00a0: ces e-mails partent par RabbitMQ",
      en: "On my CV: these e-mails go through RabbitMQ",
    },
    fact: {
      fr: "MyCloseShop sert à prendre rendez-vous. Les e-mails de rendez-vous, de confirmation et de paiement prennent un autre chemin, RabbitMQ\u00a0: l’utilisateur ne les attend pas.",
      en: "MyCloseShop is for booking appointments. Booking, confirmation and payment e-mails take another way, RabbitMQ, so the user never waits for them.",
    },
    words: {
      fr: ["E-mails", "E-mails"],
      en: ["E-mails", "E-mails"],
    },
    road: [
      "..+.",
      "....",
      "..+>",
      "....",
      "..e.",
      "....",
      ".+..",
      "....",
      ".+..",
      "....",
      ".e..",
      "....",
      "..+>",
      "....",
      "..+.",
      "....",
      "e.e.",
      "....",
      ".+..",
      "....",
      ".+..",
    ],
  },
  {
    id: "quantum-motors",
    speed: 47,
    lanes: "blueGreen",
    rule: {
      fr: "Restez sur la version bleue, puis basculez au déploiement",
      en: "Stay on the blue version, then switch at deployment",
    },
    truth: {
      fr: "Dans mon CV\u00a0: un déploiement sans interruption",
      en: "On my CV: a deployment with zero downtime",
    },
    fact: {
      fr: "C’est un déploiement blue/green\u00a0: la nouvelle version se prépare à côté de l’ancienne, puis le trafic passe de l’une à l’autre sans interruption. Le pipeline du projet enchaînait bien ces quatre étapes.",
      en: "That is a blue/green deployment: the new version is prepared next to the old one, then traffic moves over with zero downtime. The project’s pipeline did run those four steps.",
    },
    words: {
      fr: ["Build", "Tests", "Qualité", "Déploiement"],
      en: ["Build", "Tests", "Quality", "Deployment"],
    },
    road: [
      ".+..",
      "....",
      "..##",
      "....",
      ".c..",
      "....",
      "+...",
      "....",
      "c.##",
      ".+..",
      "....",
      ".c..",
      "....",
      "+...",
      "....",
      "c.##",
      ".+..",
      "....",
      "....",
      "##..",
      "..+.",
      "....",
      "..+.",
    ],
  },
  {
    id: "interieur",
    speed: 68,
    release: {
      technology: "RabbitMQ",
      jamSpeed: 32,
      rule: {
        fr: "La voie est libre\u00a0: les panneaux manqués reviennent",
        en: "The road is clear: the signs you missed are back",
      },
    },
    rule: {
      fr: "Les «\u00a0?\u00a0» bloquent la route\u00a0: attrapez le «\u00a0!\u00a0»",
      en: "The “?” are blocking the road: catch the “!”",
    },
    truth: {
      fr: "Dans mon CV\u00a0: un serveur qui prévient, au lieu d’être interrogé en boucle",
      en: "On my CV: a server that sends updates, instead of being asked over and over",
    },
    fact: {
      fr: "Les logiciels partenaires de RdvPermis demandaient sans arrêt s’il y avait du nouveau. J’ai proposé que le serveur les prévienne, par RabbitMQ, avec un stream par département.",
      en: "RdvPermis’s partner applications kept asking whether anything was new. I proposed that the server tell them instead, over RabbitMQ, with one stream per French department.",
    },
    road: [
      "?..?",
      "....",
      "?.+?",
      "....",
      "....",
      "?+??",
      "....",
      "....",
      "??+?",
      "....",
      "....",
      "?!.?",
      "....",
      "?...",
      "!!!!",
      "....",
      "....",
      "..+.",
      "..*.",
      "....",
      ".+..",
      ".*..",
      "....",
      "+...",
      "*...",
      "....",
      ".+..",
      ".*..",
      "....",
      "..+.",
      "..*.",
      "....",
      "...+",
      "...*",
      "....",
      "..+.",
      "..*.",
      "....",
      ".+..",
      ".*..",
    ],
  },
];

/** The gates met on the way, and how far round the drawing of the ring road each one is. */
export const gates: { name: string; at: number }[] = [
  { name: "Porte d’Aubervilliers", at: 0.029 },
  { name: "Porte de la Villette", at: 0.058 },
  { name: "Porte de Pantin", at: 0.096 },
  { name: "Porte des Lilas", at: 0.14 },
  { name: "Porte de Bagnolet", at: 0.185 },
  { name: "Porte de Montreuil", at: 0.225 },
  { name: "Porte de Vincennes", at: 0.248 },
  { name: "Porte Dorée", at: 0.29 },
  { name: "Porte de Charenton", at: 0.313 },
  { name: "Porte de Bercy", at: 0.339 },
  { name: "Porte d’Ivry", at: 0.388 },
  { name: "Porte d’Italie", at: 0.413 },
  { name: "Porte de Gentilly", at: 0.448 },
  { name: "Porte d’Orléans", at: 0.492 },
  { name: "Porte de Châtillon", at: 0.517 },
  { name: "Porte de Vanves", at: 0.541 },
  { name: "Porte de Versailles", at: 0.585 },
  { name: "Porte de Sèvres", at: 0.606 },
  { name: "Porte de Saint-Cloud", at: 0.652 },
  { name: "Porte d’Auteuil", at: 0.692 },
  { name: "Porte de Passy", at: 0.725 },
  { name: "Porte de la Muette", at: 0.746 },
  { name: "Porte Dauphine", at: 0.78 },
  { name: "Porte Maillot", at: 0.806 },
  { name: "Porte de Champerret", at: 0.843 },
  { name: "Porte d’Asnières", at: 0.87 },
  { name: "Porte de Clichy", at: 0.9 },
  { name: "Porte de Saint-Ouen", at: 0.937 },
  { name: "Porte de Clignancourt", at: 0.971 },
];
