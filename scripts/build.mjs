import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { fetchProfile } from "./github.mjs";
import { hero } from "./cards/hero.mjs";
import { about } from "./cards/about.mjs";
import { experience } from "./cards/experience.mjs";
import { stack } from "./cards/stack.mjs";
import { allReposCard, projectCard } from "./cards/projects.mjs";
import { stats } from "./cards/stats.mjs";
import { streak } from "./cards/streak.mjs";
import { footer, wave } from "./cards/extras.mjs";

const login = process.env.PROFILE_LOGIN ?? "pronibgr";
const root = new URL("../", import.meta.url);
const out = new URL("assets/", root);
mkdirSync(out, { recursive: true });

const profile = await fetchProfile(login);
const repos = profile.projects.slice(0, 3);

const files = {
  hero: hero(),
  about: about(),
  experience: experience(),
  stack: stack(),
  stats: stats(profile),
  streak: streak(profile),
  wave: wave(),
  footer: footer(new Date().toISOString().slice(0, 16).replace("T", " ") + " utc"),
  "project-all": allReposCard(login),
  ...Object.fromEntries(repos.map((r, i) => [`project-${r.name.toLowerCase()}`, projectCard(r, i)])),
};

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(new URL(`${name}.svg`, out), svg);
  console.log(`${name}.svg ${(svg.length / 1024).toFixed(1)} KB`);
}

const v = (name) => createHash("sha1").update(files[name] ?? "").digest("hex").slice(0, 8);
const img = (name, alt, width = "100%") => {
  const src = `assets/${name}.svg?v=${v(name)}`;
  return `<picture><source media="(prefers-color-scheme: dark)" srcset="${src}"><img src="${src}" width="${width}" alt="${alt}"></picture>`;
};

const link = (href, inner) => `<a href="${href}">${inner}</a>`;

const projectTiles = [
  ...repos.map((r) => link(r.url, img(`project-${r.name.toLowerCase()}`, r.name.toLowerCase(), "49%"))),
  link(`https://github.com/${login}?tab=repositories`, img("project-all", "all repositories", "49%")),
];

const projectRows = [];
for (let i = 0; i < projectTiles.length; i += 2) {
  projectRows.push(projectTiles.slice(i, i + 2).join("&nbsp;"));
}

const readme = `<div align="center">

<p>${img("hero", "hello, friend. — pronibgr")}</p>

<p>${img("about", "about me")}</p>

<p>${img("experience", "experience")}</p>

<p>${img("stack", "tech stack")}</p>

${projectRows.map((row) => `<p>${row}</p>`).join("\n\n")}

<p>${img("stats", "github activity")}</p>

<p>${img("streak", "streak")}</p>

<p>${img("wave", "")}</p>

<p>${img("footer", "updated")}</p>

</div>
`;
writeFileSync(new URL("README.md", root), readme);
