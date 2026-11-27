import { chip, icon, p, shape, svg, textWidth, txt, wrap } from "../theme.mjs";

const SHAPES = ["cookie", "clover", "sunny", "flower"];
const LANG_ICONS = {
  rust: "brand:rust",
  python: "brand:python",
  typescript: "brand:typescript",
  "c#": "brand:dotnet",
  "c++": "code",
  html: "language",
};

const pickIcon = (name, desc, lang) => {
  const hay = `${name} ${desc}`.toLowerCase();
  if (hay.includes("browser") || hay.includes("web")) return "language";
  if (hay.includes("term") || hay.includes("portfolio")) return "terminal";
  return LANG_ICONS[(lang ?? "").toLowerCase()] ?? "code";
};

export const projectCard = (repo, index = 0) => {
  const w = 412;
  const h = 232;
  const d0 = 0.08 * index;
  const title = repo.name.toLowerCase();
  const text = (repo.description || "no description yet.").toLowerCase();
  const lang = repo.primaryLanguage?.name?.toLowerCase();
  const tags = lang ? [lang] : [];
  const ic = pickIcon(title, text, lang);
  const sh = SHAPES[index % SHAPES.length];
  const stars = repo.stargazerCount ?? 0;

  const b = [`<rect width="${w}" height="${h}" rx="28" fill="${p.surfaceContainerHigh}"/>`];
  b.push(`<g class="pop" style="animation-delay:${d0.toFixed(2)}s"><path class="spin" d="${shape(sh, 52, 52, 30)}" fill="${p.primaryContainer}"/></g>`);
  b.push(`<g class="pop" style="animation-delay:${(d0 + 0.08).toFixed(2)}s">${icon(ic, 39, 39, 26, p.onPrimaryContainer)}</g>`);
  b.push(`<circle cx="${w - 40}" cy="40" r="18" fill="${p.surfaceContainerHighest}"/>`);
  b.push(icon("arrow_outward", w - 50, 30, 20, p.onSurfaceVariant));

  const tx = 24;
  b.push(txt(tx, 116, title, 23, p.onSurface, 650, "up", d0 + 0.1));
  wrap(text, 15, w - 48, 400, 2).forEach((line, i) => {
    b.push(txt(tx, 142 + i * 21, line, 15, p.onSurfaceVariant, 400, "up", d0 + 0.18 + i * 0.05));
  });

  let x = tx;
  tags.forEach((tag, i) => {
    const c = chip(x, 184, tag, null, d0 + 0.3 + i * 0.06, 28, 13, "tonal");
    b.push(c.svg);
    x += c.w + 6;
  });

  const label = String(stars);
  const sw = textWidth(label, 14, 600);
  b.push(`<g class="pop" style="animation-delay:${(d0 + 0.4).toFixed(2)}s">`);
  b.push(icon("star", w - 24 - sw - 22, 188, 19, p.primary));
  b.push(txt(w - 24, 203, label, 14, p.onSurfaceVariant, 600, "", null, "end"));
  b.push(`</g>`);

  return svg(w, h, b.join(""), title);
};

export const allReposCard = (login) => {
  const w = 412;
  const h = 232;
  const b = [`<rect width="${w}" height="${h}" rx="28" fill="${p.primaryContainer}"/>`];
  b.push(`<g class="pop" style="animation-delay:.24s"><path class="spin" d="${shape("flower", 52, 52, 30)}" fill="${p.secondaryContainer}"/></g>`);
  b.push(`<g class="pop" style="animation-delay:.32s">${icon("book_2", 39, 39, 26, p.primary)}</g>`);
  b.push(`<circle cx="${w - 40}" cy="40" r="18" fill="${p.secondaryContainer}"/>`);
  b.push(icon("arrow_outward", w - 50, 30, 20, p.onPrimaryContainer));
  b.push(txt(24, 116, "all repositories", 23, p.onPrimaryContainer, 650, "up", 0.3));
  b.push(txt(24, 142, `browse every public repo on github.com/${login}`, 15, p.onSecondaryContainer, 400, "up", 0.38));
  b.push(chip(24, 184, "open github", null, 0.46, 28, 13, "tonal").svg);
  return svg(w, h, b.join(""), "all repositories");
};
