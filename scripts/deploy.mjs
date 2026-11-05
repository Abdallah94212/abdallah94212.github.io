/* Publication par branche : construit le site pour son adresse GitHub Pages
   et pousse le résultat sur la branche gh-pages, que GitHub Pages sert
   ensuite tel quel (mode « Deploy from a branch »).
   Lancé à chaque push sur main par .github/workflows/deploy.yml, ou à la
   main avec npm run deploy.
   Variables : PAGES_URL et BASE_PATH (adresse du site), DEPLOY_REMOTE (remote
   git, « origin » par défaut) ou DEPLOY_URL (adresse de push complète, en CI). */
import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PAGES_URL = process.env.PAGES_URL ?? "https://fluffy-adventure-2mezmgr.pages.github.io";
const BASE_PATH = process.env.BASE_PATH || "/";
const REMOTE = process.env.DEPLOY_REMOTE ?? "origin";
const run = (command, args, options = {}) => execFileSync(command, args, { stdio: "inherit", ...options });
const read = (command, args) => execFileSync(command, args, { encoding: "utf8" }).trim();

const remoteUrl = process.env.DEPLOY_URL ?? read("git", ["remote", "get-url", REMOTE]);
const commit = read("git", ["rev-parse", "--short", "HEAD"]);

run("npx", ["astro", "build"], { env: { ...process.env, SITE_URL: PAGES_URL, BASE_PATH } });

const dir = mkdtempSync(join(tmpdir(), "gh-pages-"));
try {
  cpSync("dist", dir, { recursive: true });
  // Sans ce fichier, GitHub Pages passerait le site dans Jekyll et ignorerait _astro/.
  writeFileSync(join(dir, ".nojekyll"), "");
  run("git", ["init", "-q", "-b", "gh-pages"], { cwd: dir });
  run("git", ["add", "-A"], { cwd: dir });
  run("git", ["commit", "-q", "-m", `build: publish ${commit}`], { cwd: dir });
  run("git", ["push", "-q", "--force", remoteUrl, "gh-pages"], { cwd: dir });
  console.log(`Publié sur ${PAGES_URL}${BASE_PATH} (branche gh-pages).`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
