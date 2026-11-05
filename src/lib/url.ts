/* Préfixe les liens internes avec le chemin de base (utile si le site est
   publié dans un sous-dossier, par exemple sur GitHub Pages). */
export function url(path = "/") {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const projectUrl = (slug: string) => url(`/projets/${slug}/`);

/** Adresse complète d'une page du site, à partir de `Astro.site`. */
export const absoluteUrl = (path: string, site: URL | undefined) => (site ? new URL(url(path), site).href : undefined);

/** Adresse sans protocole, ni « www. », ni barre finale : « github.com/nom ». */
export const shortUrl = (href: string) => href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
