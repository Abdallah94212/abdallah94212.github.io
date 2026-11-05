/* Consignes aux moteurs de recherche, avec l'adresse du sitemap du site
   réellement publié (elle dépend du dépôt qui déploie). */
import type { APIRoute } from "astro";
import { url } from "../lib/url";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("`site` doit être défini dans astro.config.mjs pour générer robots.txt.");
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL(url("/sitemap.xml"), site).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
