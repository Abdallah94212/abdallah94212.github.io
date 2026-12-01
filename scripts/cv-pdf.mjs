/* Génère le CV à télécharger (public/CV-Abdallah-Borji.pdf) à partir de la
   page /cv/ du build, avec le rendu d'impression de Chrome : c'est le
   document professionnel (CvSheet), pas la composition artistique.
   À relancer après chaque modification du CV : npm run cv:pdf
   Utilise Google Chrome s'il est installé, sinon le Chromium de Playwright
   (npx playwright install chromium). */
import { writeFile } from "node:fs/promises";
import { preview } from "astro";
import { chromium } from "playwright-core";

const FILE = "CV-Abdallah-Borji.pdf";

const server = await preview({ logLevel: "error", server: { port: 4399 } });
let browser;

try {
  browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  const page = await browser.newPage();
  const base = (process.env.BASE_PATH ?? "").replace(/\/$/, "");
  await page.goto(`http://localhost:${server.port}${base}/cv/`, { waitUntil: "networkidle" });

  // En média « print », seule la version professionnelle est affichée (en
  // Arial, police du système) : on attend la fin du chargement des polices.
  await page.emulateMedia({ media: "print" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    // La photo, si elle existe, doit être chargée avant l'impression.
    await Promise.all([...document.querySelectorAll(".cv-print img")].map((img) => img.decode().catch(() => {})));
  });
  if (!(await page.locator(".cv-print .cv").isVisible())) throw new Error("La version imprimable du CV n'est pas affichée.");
  const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true });

  // Garde-fou : le CV doit tenir sur une seule page A4.
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0;
  if (pages !== 1) throw new Error(`Le CV fait ${pages} pages : il doit tenir sur une seule.`);

  await writeFile(`public/${FILE}`, pdf);
  await writeFile(`dist/${FILE}`, pdf);
  console.log(`${FILE} : 1 page A4, ${Math.round(pdf.length / 1024)} Ko.`);
} finally {
  // Libère toujours le port du serveur, même si le navigateur n'a pas démarré.
  try {
    await browser?.close();
  } finally {
    await server.stop();
  }
}
