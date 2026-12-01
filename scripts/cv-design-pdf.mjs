/* Exporte le CV design (la feuille A4 affichée sur /cv/, CvPoster) en PDF,
   avec le rendu d'écran : couleurs, polices pixel et logos. Il ne remplace
   pas le PDF du site (CV-Abdallah-Borji.pdf, version ATS de npm run cv:pdf)
   et n'est pas publié : il est écrit là où on le demande.
   Utilisation : npm run cv:pdf:design -- <fichier.pdf>
   (par défaut : CV-Abdallah-Borji-design.pdf dans le dossier courant). */
import { writeFile } from "node:fs/promises";
import { preview } from "astro";
import { chromium } from "playwright-core";

const out = process.argv[2] || "CV-Abdallah-Borji-design.pdf";
const server = await preview({ logLevel: "error", server: { port: 4398 } });
let browser;

try {
  browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  const base = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
  const site = new URL(`${base}/`, process.env.SITE_URL || "https://abdallah94212.github.io").href;

  /* Ouvre /cv/ dans une fenêtre de la largeur d'une page A4 (210 mm = 794 px)
     et ne garde que la feuille, à 210 mm de large. Les liens internes (études
     de cas) visent le site en ligne, pas le serveur local. */
  const open = async (scale) => {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: scale });
    await page.goto(`http://localhost:${server.port}${base}/cv/`, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "screen", reducedMotion: "reduce" });
    await page.evaluate(async (site) => {
      const sheet = document.querySelector("[data-cv-sheet]");
      if (!sheet) throw new Error("La feuille du CV design est introuvable.");
      sheet.removeAttribute("data-cv-sheet");
      for (const link of sheet.querySelectorAll("a[href]")) {
        if (link.href.startsWith(location.origin)) link.href = new URL(link.href.slice(location.origin.length).replace(/^\/+/, ""), site).href;
      }
      Object.assign(sheet.style, { width: "210mm", margin: "0", boxShadow: "none", cursor: "auto" });
      document.body.replaceChildren(sheet);
      Object.assign(document.body.style, { margin: "0", padding: "0", minHeight: "0", background: "#fff" });
      const style = document.createElement("style");
      style.textContent = "@page { size: A4; margin: 0 } html, body { min-height: 0 !important }";
      document.head.append(style);
      await document.fonts.ready;
      await Promise.all([...sheet.querySelectorAll("img")].map((img) => img.decode().catch(() => {})));
    }, site);
    return page;
  };

  /* Le prénom est rayé avec background-clip: text, que le moteur PDF de
     Chrome dessine sans découpe. On le capture à l'écran en haute définition
     et on le pose en fond du même élément ; le texte reste dessous,
     transparent, donc toujours sélectionnable. */
  const shot = await open(4);
  const firstName = (await shot.locator(".p-name__first").screenshot()).toString("base64");
  await shot.close();

  const page = await open(1);
  await page.evaluate((png) => {
    const el = document.querySelector(".p-name__first");
    Object.assign(el.style, {
      background: `url(data:image/png;base64,${png}) 0 0 / 100% 100% no-repeat`,
      webkitBackgroundClip: "border-box",
      backgroundClip: "border-box",
    });
  }, firstName);

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0;
  if (pages !== 1) throw new Error(`Le CV design fait ${pages} pages : il doit tenir sur une seule.`);
  await writeFile(out, pdf);
  console.log(`${out} : 1 page A4, ${Math.round(pdf.length / 1024)} Ko.`);
} finally {
  try {
    await browser?.close();
  } finally {
    await server.stop();
  }
}
