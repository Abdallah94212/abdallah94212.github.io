/* Contenu du CV. Même source que le portfolio (profile.ts et projects.ts),
   réécrite pour tenir sur une page A4 : chaque ligne doit apporter un fait
   vérifiable (dates, lieux, technologies, missions).
   Deux présentations s'en servent : la composition artistique affichée sur
   le site (CvPoster, champs « brief » et logos) et le document professionnel
   imprimé ou téléchargé en PDF (CvSheet, textes complets). */
import type { ImageMetadata } from "astro";
import type { LogoName } from "./logos";
import portrait from "../assets/portrait.jpg";
import { projectBySlug } from "./projects";

export const cvHeadline = {
  status: "Étudiant en informatique à Epitech (Pré-MSc)",
  availability: "Recherche une alternance de deux ans à partir de janvier 2027",
} as const;

/** Accroche du CV, identique dans les deux versions. */
export const cvSummary =
  "Étudiant en Pré-MSc à Epitech, j’analyse les données, je conçois des interfaces et je développe des solutions adaptées aux besoins. Pendant six mois de stage chez I2M Advisory, cabinet de conseil au service de grands groupes bancaires, j’ai développé et mis en ligne une application de données en Python, Streamlit et SQL Server. Je souhaite désormais m’investir sur la durée dans des projets concrets, en développement, en data et sur le web.";


/** Photo professionnelle, reprise par les deux CV et la section À propos.
    Sans `image`, les mises en page se resserrent sans emplacement vide. */
export const cvPhoto: { image?: ImageMetadata; alt: string } = {
  image: portrait,
  alt: "Portrait d’Abdallah Borji",
};

export interface CvItem {
  title: string;
  place: string;
  when: string;
  /** Nature du poste (« stage »), ajoutée à l'intitulé dans le PDF. */
  kind?: string;
  context?: string;
  points?: string[];
  /** Récit suivi de l'expérience, pour le CV ATS (à la place des puces). */
  description?: string;
  /** Version courte du même récit, pour la composition artistique. */
  brief?: string;
  /** Technologies, affichées en logos dans la composition artistique. */
  logos?: LogoName[];
}

export const cvExperience: CvItem[] = [
  {
    title: "Développeur logiciel Data",
    kind: "stage",
    place: "I2M Advisory",
    when: "Janvier – juin 2026",
    description:
      "Au sein d’I2M Advisory, cabinet de conseil intervenant auprès de grands groupes bancaires, j’ai participé au développement d’une application destinée à faciliter l’importation, l’analyse et la restitution des données de portefeuilles clients. Développée en Python et Streamlit et connectée à une base SQL Server, cette solution permettait de contrôler les données importées, d’identifier automatiquement les correspondances entre colonnes et de détecter les changements de structure avant leur intégration en base. J’ai également développé des fonctionnalités de visualisation et de restitution, comprenant des tableaux de bord interactifs, des graphiques, des exports CSV et la génération de factsheets PDF. Enfin, j’ai contribué à la mise en ligne de l’application sur Streamlit Cloud, à l’automatisation des imports avec n8n et à la configuration de l’environnement de développement sous Docker.",
    brief:
      "Développement d’une application de traitement et d’analyse de données financières chez I2M Advisory. Conçue avec Python, Streamlit et SQL Server, elle permettait de contrôler les imports, d’analyser les portefeuilles clients et de produire des tableaux de bord et des factsheets PDF. Participation à sa mise en ligne et à l’automatisation des traitements.",
    logos: ["python", "streamlit", "sqlserver", "docker"],
  },
  {
    title: "Animateur (BAFA)",
    place: "Aroéven, Champigny-sur-Marne",
    when: "2025",
    points: [
      "Animation d’enfants de 3 à 6 ans en centre de loisirs municipal : activités ludiques et sportives préparées en équipe d’animateurs, sécurité et bien-être au quotidien.",
    ],
    brief: "Centre de loisirs municipal, enfants de 3 à 6 ans.",
  },
  {
    title: "Stage d’observation en expertise comptable",
    place: "Borji Expertise Comptable, Pontault-Combault",
    when: "2020",
    points: ["Découverte du fonctionnement d’un cabinet : procédures, délais et confidentialité des informations."],
  },
];

export const cvEducation: CvItem[] = [
  {
    title: "Pré-MSc",
    place: "Epitech, Paris",
    when: "2026 – aujourd’hui",
    context: "Informatique et développement logiciel, en préparation du MSc d’Epitech.",
  },
  {
    title: "Business & Technology Manager",
    place: "Epitech Digital School, Paris",
    when: "2024 – 2026",
    context: "1re et 2e années du programme MSc (RNCP niveau 7) : management, digitalisation, gestion de projet.",
    brief: "MSc, RNCP niveau 7, 1re et 2e années",
  },
  { title: "Baccalauréat général", place: "Lycée Samuel Champlain, Chennevières-sur-Marne", when: "2024" },
];

/** Projets du portfolio, résumés pour le CV (le titre et le dépôt viennent de projects.ts). */
export const cvProjects = [
  {
    slug: "f1",
    subtitle: "Prédictions en Formule 1",
    stack: "Python · pandas · scikit-learn · Streamlit · Plotly",
    text: "Six saisons (2018–2023) croisées avec la météo : dashboard et simulateur. Deux classifieurs RandomForest estiment victoire et podium à partir de variables connues avant la course.",
    logos: ["python", "scikitlearn", "streamlit", "jupyter"],
  },
  {
    slug: "scoolize",
    subtitle: "Critères d’admission post-bac",
    stack: "Node.js · Express · PostgreSQL · Prisma",
    text: "Projet académique en équipe de trois, en réponse à un appel d’offres du ministère de l’Éducation : audit de Parcoursup, recherche UX et prototype, puis API REST avec authentification JWT et tests Jest.",
    logos: ["nodedotjs", "express", "postgresql", "prisma"],
  },
  {
    slug: "soccer-stat",
    subtitle: "Statistiques de football",
    stack: "Python · pandas · Seaborn · Streamlit",
    text: "Nettoyage d’un jeu de données brut sur les joueurs des cinq grands championnats européens, puis tableau de bord en huit vues : postes, nations, buteurs, ligues, fiche joueur.",
    logos: ["python", "pandas", "streamlit"],
  },
  {
    slug: "i2m-site",
    subtitle: "Site vitrine, réalisé pendant le stage",
    stack: "Next.js · TypeScript · Tailwind CSS",
    text: "Site d’un cabinet de conseil data pour la finance, non publié : pages d’expertise générées à partir de données, articles en MDX, formulaire de contact validé avec Zod.",
    logos: ["nextdotjs", "typescript", "tailwindcss"],
  },
] as const;

/** Les projets du CV, complétés par leur titre et leur dépôt (projects.ts). */
export const cvProjectEntries = cvProjects.map((item, index) => {
  const project = projectBySlug(item.slug);
  if (!project) throw new Error(`Projet introuvable : ${item.slug}`);
  return { ...item, number: String(index + 1).padStart(2, "0"), title: project.title, repo: project.repo };
});

export const cvOtherProjects = "Projets académiques : application mobile React Native, boutique React et Strapi, API REST Express et MySQL.";

export const cvSkills = [
  { title: "Développement", items: "Python, JavaScript, HTML / CSS, React, Streamlit" },
  { title: "Data", items: "SQL (SQL Server, PostgreSQL), pandas, Plotly, scikit-learn, ReportLab" },
  { title: "Outils", items: "Git / GitHub, Docker, n8n, Jupyter, Figma, Framer" },
  { title: "Méthodes", items: "Recueil des besoins, recherche UX, gestion de projet, marketing digital, RGPD" },
] as const;

/** Langages et outils en logos, pour la composition artistique. Mêmes
    compétences que cvSkills ; ce qui n'a pas de logo reste en texte. */
export const cvToolbox: { title: string; items: { name: string; logo: LogoName }[] }[] = [
  {
    title: "Langages et web",
    items: [
      { name: "Python", logo: "python" },
      { name: "JavaScript", logo: "javascript" },
      { name: "HTML", logo: "html5" },
      { name: "CSS", logo: "css" },
      { name: "React", logo: "react" },
    ],
  },
  {
    title: "Data",
    items: [
      { name: "SQL Server", logo: "sqlserver" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "pandas", logo: "pandas" },
      { name: "Streamlit", logo: "streamlit" },
      { name: "Jupyter", logo: "jupyter" },
    ],
  },
  {
    title: "Outils",
    items: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "Docker", logo: "docker" },
      { name: "n8n", logo: "n8n" },
      { name: "Figma", logo: "figma" },
      { name: "Framer", logo: "framer" },
    ],
  },
];

/** Compétences sans logo. */
export const cvMethods = [
  "SQL",
  "Plotly",
  "Visualisation de données",
  "Recueil des besoins",
  "Recherche UX",
  "Gestion de projet",
  "Marketing digital",
  "RGPD",
] as const;

export const cvAward: CvItem = {
  title: "Prix national TF1",
  place: "Lauréat, catégorie « Sécurité & Confidentialité »",
  context: "Page de confidentialité conforme au RGPD, gestion des cookies comprise, du contenu au design.",
  when: "2025",
};

export const cvInterests = [
  "Boxe anglaise en club",
  "Sports mécaniques",
  "Innovations et avancées technologiques",
] as const;
