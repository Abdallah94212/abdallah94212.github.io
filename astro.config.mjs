import { defineConfig } from "astro/config";

export default defineConfig({
  // Adresse publique (GitHub Pages) : URL canoniques, balises Open Graph
  // absolues, sitemap et QR code du CV. Le workflow de déploiement fournit
  // l'adresse et le chemin de base du dépôt qui publie ; en local, le site
  // personnel sert de valeur par défaut.
  site: process.env.SITE_URL || "https://abdallah94212.github.io",
  base: process.env.BASE_PATH || "/",
  build: {
    // Petites feuilles intégrées au HTML, les autres en fichiers mis en cache
    // d'une page à l'autre (mesuré : intégrer tout n'accélère pas l'affichage).
    inlineStylesheets: "auto",
  },
  // Les pages projets sont préchargées au survol : la transition paraît instantanée.
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  devToolbar: { enabled: false },
});
