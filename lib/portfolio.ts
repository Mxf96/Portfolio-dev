export const profile = {
  name: "Maxime Falcetta",
  initials: "M",
  title: "Développeur Web Full Stack",
  intro:
    "Je conçois des applications web accessibles, performantes et maintenables, de l’interface utilisateur à la logique serveur.",
  email: "m.falcetta.web.developer@gmail.com",
  github: "https://github.com/Mxf96",
  linkedin: "https://www.linkedin.com/in/maxime-falcetta/",
  cvPdf: "",
  availability: "",
};

export const skills = [
  {
    id: "01",
    title: "Front-end",
    description: "Interfaces responsives, accessibles et interactives.",
    items: [
      "HTML5",
      "CSS3",
      "SCSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
  },
  {
    id: "02",
    title: "Back-end",
    description: "Logique métier, services web et authentification.",
    items: ["PHP", "Node.js", "Express", "Python", "API REST", "JWT"],
  },
  {
    id: "03",
    title: "Bases de données & conception",
    description:
      "Modélisation conceptuelle et logique des données, relations et persistance.",
    items: ["SQL", "SQLite", "Prisma ORM", "Looping", "Merise", "MCD", "MLD"],
  },
  {
    id: "04",
    title: "Environnements & outils",
    description: "Développement local, gestion de versions et déploiement.",
    items: ["WampServer (WAMP)", "Git", "GitHub", "VS Code", "Vercel", "Figma"],
  },
  {
    id: "05",
    title: "Tests & qualité",
    description:
      "Prévention des régressions et amélioration de l’expérience utilisateur.",
    items: [
      "Vitest",
      "Testing Library",
      "Lighthouse",
      "WAVE",
      "Accessibilité",
      "Responsive Design",
    ],
  },
  {
    id: "06",
    title: "Logiciels & automatisation",
    description: "Applications de bureau, extensions et automatisations.",
    items: ["Python", "C#", "CustomTkinter", "Nextcord", "BepInEx"],
  },
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  label: string;
  summary: string;
  context: string;
  features: string[];
  stack: string[];
  color: string;
  mark: string;
  status: string;
  github?: string;
  demo?: string;
  image?: string;
  role: string;
};
export const projects: Project[] = [
  {
    slug: "kasa",
    name: "Kasa",
    category: "Web",
    label: "Application web",
    summary:
      "Plateforme de réservation de logements avec authentification, favoris et navigation accessible.",
    context:
      "Projet de formation centré sur une interface de réservation connectée à une API existante. Travail sur la récupération des données, l’architecture des composants et la qualité de l’expérience.",
    features: [
      "Catalogue et fiches détaillées des logements",
      "Carrousel de photos accessible au clavier",
      "Authentification et favoris persistants",
      "Tests unitaires avec Vitest et Testing Library",
    ],
    stack: ["Next.js", "React", "TypeScript", "SCSS", "API REST", "Vitest"],
    color: "coral",
    mark: "K",
    status: "Réalisé",
    role: "Développement front-end",
  },
  {
    slug: "abricot",
    name: "Abricot.co",
    category: "Web",
    label: "SaaS",
    summary:
      "Interface de gestion de projets et de tâches, avec tableau Kanban et gestion des permissions.",
    context:
      "Projet de formation de développement front-end à partir de maquettes et d’un back-end fourni. Mise en place de l’authentification, des écrans de suivi et des règles d’accès.",
    features: [
      "Tableau de bord des tâches assignées",
      "Vues liste et Kanban",
      "Gestion des rôles et permissions",
      "Authentification via cookie HttpOnly",
    ],
    stack: ["Next.js", "React", "TypeScript", "SCSS", "API REST"],
    color: "orange",
    mark: "A",
    status: "Réalisé",
    role: "Développement front-end",
  },
  {
    slug: "fm-match-commentary",
    name: "FM Match Commentary",
    category: "Logiciel",
    label: "Application desktop",
    summary:
      "Logiciel de commentaires audio synchronisés avec les événements des matchs de Football Manager.",
    context:
      "Projet personnel d’application de bureau. Le logiciel détecte et classe les événements de match, puis sélectionne et joue des commentaires audio.",
    features: [
      "Capture et classification des événements",
      "Moteur de lecture de commentaires",
      "Interface de contrôle et paramètres audio",
      "Tests de classification et packaging Windows",
    ],
    stack: ["Python", "CustomTkinter", "PyInstaller"],
    color: "violet",
    mark: "FM",
    status: "Projet personnel",
    role: "Conception et développement",
  },
  {
    slug: "notifybot",
    name: "NotifyBot",
    category: "Automatisation",
    label: "Bot Discord",
    summary: "Bot de notifications vocales et de gestion de membres protégés.",
    context:
      "Projet personnel d’automatisation de fonctionnalités Discord, avec configuration persistante et contrôles de permissions.",
    features: [
      "Commandes slash",
      "Notifications vocales conditionnelles",
      "Gestion de la configuration par serveur",
      "Contrôle d’accès aux commandes",
    ],
    stack: ["Python", "Nextcord", "JSON", "Raspberry Pi"],
    color: "blue",
    mark: "N",
    status: "Projet personnel",
    role: "Conception et développement",
  },
  {
    slug: "plugins-fm27",
    name: "Plugins FM27",
    category: "Logiciel",
    label: "Extensions",
    summary:
      "Extensions pour adapter certaines interfaces de Football Manager.",
    context:
      "Développement personnel de plugins permettant d’explorer et d’ajuster des interfaces Unity à l’exécution.",
    features: [
      "Diagnostic des composants d’interface",
      "Ajustement des portraits dans la vue effectif",
      "Intégration via BepInEx",
    ],
    stack: ["C#", "Unity", "BepInEx", "IL2CPP"],
    color: "mint",
    mark: "C#",
    status: "Projet personnel",
    role: "Développement de plugins",
  },
  {
    slug: "fm-mod-custom",
    name: "FM Mod Custom",
    category: "Web",
    label: "Plateforme web",
    summary:
      "Projet de site centralisant logiciels, extensions et téléchargements dédiés à Football Manager.",
    context:
      "Projet de vitrine et de distribution de mods. L’architecture et l’identité visuelle sont définies ; le site n’est pas présenté comme livré.",
    features: [
      "Page de présentation du logiciel",
      "Fiches dédiées aux plugins",
      "Téléchargements individuels et pack global",
      "Mode clair et sombre prévu",
    ],
    stack: ["Web", "UI Design"],
    color: "violet",
    mark: "FMC",
    status: "En préparation",
    role: "Conception du site",
  },
];

export const education: {
  title: string;
  school: string;
  period: string;
  status: string;
  detail: string;
  credential?: string;
  certificationImage?: string;
}[] = [
  {
    title: "Développeur web et web mobile",
    school: "Metz Numeric School",
    period: "2022/2024",
    status: "Formation terminée — titre RNCP niveau 5",
    detail:
      "Développement d’applications React avec JavaScript, React, HTML, CSS, API, Git et GitHub.",
    certificationImage: "/certification/Titre RNCP 5 - Bac+2.jpg",
  },
  {
    title: "Développeur d'application JavaScript React",
    school: "OpenClassrooms",
    period: "2025/2026",
    status: "Formation terminée — titre RNCP niveau 6",
    detail:
      "Développement d’applications React avec JavaScript, React, HTML, CSS, API, Git et GitHub.",
    certificationImage: "/certification/Titre RNCP 6 - Bac+3-4.jpg",
  },
  {
    title: "Développeur d’application Full-stack",
    school: "OpenClassrooms",
    period: "2026",
    status: "Formation terminée — titre RNCP niveau 6 à confirmer",
    detail:
      "Développement d’applications React et Next.js, TypeScript, intégration d’API, accessibilité et tests.",
    certificationImage: "/certification/Titre RNCP 6 - Bac+3-4.jpg",
  },
];
export const experience: {
  title: string;
  organization: string;
  period: string;
  detail: string;
}[] = [];