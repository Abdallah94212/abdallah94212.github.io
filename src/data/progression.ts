/* La page Progression : comment chaque étape du parcours a rendu le travail
   plus rigoureux. Chaque chapitre relie une expérience réelle à ce qu'elle a
   demandé et à ce qu'elle a changé ; les faits viennent de profile.ts,
   projects.ts et cv.ts. Les technologies citées doivent déjà exister dans ces
   données : le build échoue sinon (voir la vérification en bas du fichier). */
import { cvProjects, cvSkills, cvToolbox } from "./cv";
import { journey, skillGroups } from "./profile";
import { archive, projects } from "./projects";

export const progressionIntro =
  "Deux années de formation intensive, un concours national, six mois de stage, puis l’entrée en Pré-MSc. De ce parcours, je retiens surtout la rigueur, apprise sous des délais courts et face à des exigences précises : celles d’un jury, du RGPD, puis d’un cabinet de conseil.";

export interface Chapter {
  id: string;
  /** Intitulé court, pour le sommaire. */
  short: string;
  when: string;
  experience: string;
  place: string;
  /** La leçon, en titre. */
  lesson: string;
  context: string;
  demand: string;
  facts: string[];
  /** Les formats de la formation, en petite frise. */
  steps?: { name: string; text: string }[];
  outcomeLabel: string;
  outcome: string;
  techs: string[];
}

export const chapters: Chapter[] = [
  {
    id: "formation",
    short: "Formation",
    when: "2024 – 2026",
    experience: "Formation intensive",
    place: "Epitech Digital School",
    lesson: "Apprendre vite, sans bâcler",
    context:
      "Pendant deux ans, les cours ont alterné avec des formats intensifs : exercices quotidiens, rushs, projets en équipe. Chacun arrivait avec une technologie à prendre en main et une date de rendu qui ne bougeait pas. Je suis passé ainsi du HTML et du JavaScript à Node.js et MySQL, puis à React, à React Native et à Python pour la data.",
    demand:
      "Avec un délai court, il faut commencer avant d’avoir tout compris. J’ai appris à découper un sujet, à chercher dans la documentation ce dont j’avais besoin au moment où j’en avais besoin, et à garder du temps pour vérifier. Les projets en équipe ont ajouté une autre exigence : se répartir le travail à trois et livrer sa part à temps pour la soutenance.",
    facts: [
      "Scoolize : à la première soutenance, le jury a pointé l’absence de back-end. L’équipe a construit l’API, testée contre une vraie base.",
      "Victory Vision Analytics : un jeu de données construit en cinq étapes conservées, pour pouvoir revenir en arrière.",
      "Soccer Stat : un script de nettoyage écrit avant la moindre analyse.",
    ],
    steps: [
      { name: "Exercices", text: "Les premières semaines : un sujet par jour, en JavaScript, HTML et CSS." },
      { name: "Rushs", text: "Un sujet, un délai court : un catalogue de meubles avec recherche et filtres, en HTML, CSS et JavaScript." },
      { name: "Projets web", text: "Une API REST avec Express et MySQL, puis une boutique en React avec un back-office Strapi." },
      { name: "Projets longs", text: "Scoolize en équipe de trois, une application mobile en React Native, deux applications data en Python." },
    ],
    outcomeLabel: "Ce que ça a changé",
    outcome: "J’avance par étapes : je découpe, je livre une première version qui fonctionne, puis je l’améliore.",
    techs: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MySQL", "PostgreSQL", "React", "React Native", "Python", "pandas", "scikit-learn"],
  },
  {
    id: "prix-tf1",
    short: "Prix TF1",
    when: "2025",
    experience: "Prix national TF1",
    place: "Lauréat, catégorie Sécurité & Confidentialité",
    lesson: "Chaque choix doit se justifier",
    context:
      "En 2025, j’ai participé à un concours national : concevoir une page de confidentialité conforme au RGPD, gestion des cookies comprise, du contenu jusqu’au design. J’ai été lauréat dans la catégorie Sécurité & Confidentialité.",
    demand:
      "Cette fois, le cadre était réglementaire. Chaque phrase devait correspondre à une obligation réelle, chaque élément d’interface laisser à l’utilisateur la maîtrise de ses données. Un texte approximatif ou un bouton ambigu suffisait à rendre la page non conforme : il fallait relire, comparer avec les règles, corriger.",
    facts: [],
    outcomeLabel: "Ce que ça a changé",
    outcome: "Je relis un travail en vérifiant à quelle exigence répond chaque élément.",
    techs: [],
  },
  {
    id: "i2m",
    short: "I2M Advisory",
    when: "Janv. – juin 2026",
    experience: "Stage de développeur logiciel data",
    place: "I2M Advisory",
    lesson: "Vérifier avant de livrer",
    context:
      "Pendant six mois, j’ai développé une application de données pour I2M Advisory, un cabinet de conseil qui intervient auprès d’acteurs bancaires, dont Natixis. Construite en Python et Streamlit sur une base SQL Server, elle importe des fichiers, analyse les données et en restitue les résultats : tableaux de bord de portefeuilles, graphiques, factsheets en PDF.",
    demand:
      "Pour la première fois, mon code répondait aux besoins des clients d’une entreprise. Un import mal fait ne se voit pas tout de suite : il fausse tout ce qui en dépend. J’ai donc ajouté des contrôles aux étapes sensibles, et j’ai appris à travailler en autonomie, de la demande jusqu’à la mise en ligne.",
    facts: [
      "Pour les imports, une correspondance des colonnes suggérée, testée, puis enregistrée.",
      "La détection des changements de structure d’un fichier à l’autre.",
      "Une mise en ligne sur Streamlit Cloud, après avoir remplacé un pilote de base de données incompatible avec l’hébergement.",
    ],
    outcomeLabel: "Ce que ça a changé",
    outcome: "Je considère une fonctionnalité terminée quand j’ai contrôlé ce qu’elle écrit en base ou ce qu’elle affiche.",
    techs: ["Python", "Streamlit", "SQL Server", "Plotly", "n8n", "Docker"],
  },
  {
    id: "pre-msc",
    short: "Pré-MSc",
    when: "Depuis 2026",
    experience: "Pré-MSc",
    place: "Epitech, Paris",
    lesson: "Appliquer la méthode, plus loin",
    context:
      "Depuis 2026, je suis en Pré-MSc à Epitech : informatique, développement logiciel et conception de projets techniques, en préparation du MSc. L’année a commencé par une piscine en Python, puis un bootcamp web.",
    demand:
      "J’y retrouve des formats intensifs que je connais, avec des exigences techniques plus élevées. Ce que j’ai construit pendant la formation et le stage me sert dès maintenant : découper un sujet, vérifier ce que je rends, apprendre ce qui manque quand le projet le demande.",
    facts: [],
    outcomeLabel: "La suite",
    outcome: "Une alternance de janvier à août 2027, pour appliquer cette méthode à des projets d’entreprise, sur la durée.",
    techs: ["Python", "Shell"],
  },
];

/** Évolution technique : ce qui a été appris en formation, puis repris ou
    ajouté en entreprise (stage et site d'I2M Advisory). */
export const techIntro =
  "Les technologies ont suivi les projets : apprises en formation, souvent pour un rendu proche, puis reprises ou complétées en entreprise, pour l’outil et le site du cabinet.";

/** « work » : seulement ce que l'entreprise a ajouté au socle de la formation. */
export const techRows: { domain: string; school: string[]; work: string[] }[] = [
  { domain: "Interfaces web", school: ["HTML", "CSS", "JavaScript", "React", "React Native"], work: ["Next.js", "TypeScript", "Tailwind CSS"] },
  { domain: "Serveur et données", school: ["Node.js", "Express", "MySQL", "PostgreSQL", "Prisma", "Docker"], work: ["SQL Server"] },
  { domain: "Data", school: ["Python", "pandas", "scikit-learn", "Plotly", "Streamlit"], work: ["n8n", "ReportLab"] },
];

/* Vérification : cohérence avec le reste des données. Chaque nom doit déjà figurer
   dans les compétences, les projets, les dépôts, le CV ou le parcours. */
const split = (text: string) => text.split(/\s*[·,/]\s*/).filter(Boolean);
const known = new Set(
  [
    ...skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
    ...projects.flatMap((project) => project.stack),
    ...archive.flatMap((repo) => split(repo.stack)),
    ...cvProjects.flatMap((item) => split(item.stack)),
    ...cvToolbox.flatMap((group) => group.items.map((item) => item.name)),
    ...cvSkills.flatMap((group) => split(group.items)),
    ...journey.flatMap((item) => item.tags ?? []),
  ].flatMap((name) => [name, ...split(name)]),
);
const unknown = [...chapters.flatMap((chapter) => chapter.techs), ...techRows.flatMap((row) => [...row.school, ...row.work])].filter((tech) => !known.has(tech));
if (unknown.length) throw new Error(`Technologies absentes des données du portfolio : ${[...new Set(unknown)].join(", ")}`);
