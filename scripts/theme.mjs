import { readFileSync } from "node:fs";
import { brand as extraBrand } from "./icons.mjs";

export const W = 840;

const ICONS = JSON.parse(readFileSync(new URL("../data/icons.json", import.meta.url), "utf8"));
const REPO_ICONS = JSON.parse(readFileSync(new URL("../data/repo-icons.json", import.meta.url), "utf8"));
const METRICS = JSON.parse(readFileSync(new URL("../data/metrics.json", import.meta.url), "utf8"));
const FONT = readFileSync(new URL("../fonts/GoogleSansFlex-subset.woff2", import.meta.url)).toString("base64");

export const p = {
  surfaceContainer: "#15231c",
  surfaceContainerLow: "#121e18",
  surfaceContainerHigh: "#1c2d24",
  surfaceContainerHighest: "#253a2f",
  primary: "#34d399",
  onPrimary: "#062816",
  primaryContainer: "#1a4731",
  onPrimaryContainer: "#a7f3d0",
  secondary: "#6ee7b7",
  secondaryContainer: "#213c2e",
  onSecondaryContainer: "#bce3ce",
  tertiary: "#2dd4bf",
  tertiaryContainer: "#1b3d3b",
  onTertiaryContainer: "#a7f3eb",
  onSurface: "#e1efe7",
  onSurfaceVariant: "#9cb8a8",
  outline: "#5b7667",
  outlineVariant: "#2d4337",
};

export const mix = (a, b, t) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((x, i) => Math.round(x + (pb[i] - x) * t).toString(16).padStart(2, "0")).join("")}`;
};

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);

export const textWidth = (s, size, weight = 400) => {
  const key = String([400, 500, 600, 700].reduce((a, b) => (Math.abs(b - weight) < Math.abs(a - weight) ? b : a)));
  const table = METRICS[key] ?? METRICS["400"];
  let sum = 0;
  for (const ch of String(s)) sum += table[ch] ?? 0.55;
  return sum * size;
};

export const wrap = (s, size, width, weight = 400, lines = 2) => {
  const out = [];
  let cur = "";
  for (const word of String(s ?? "").split(/\s+/).filter(Boolean)) {
    const trial = cur ? `${cur} ${word}` : word;
    if (textWidth(trial, size, weight) <= width) cur = trial;
    else {
      if (cur) out.push(cur);
      cur = word;
    }
  }
  if (cur) out.push(cur);
  if (out.length > lines) {
    out.length = lines;
    while (textWidth(out[lines - 1] + "…", size, weight) > width && out[lines - 1].includes(" ")) {
      out[lines - 1] = out[lines - 1].replace(/\s+\S*$/, "");
    }
    out[lines - 1] += "…";
  }
  return out;
};

export const shape = (kind, cx, cy, r) => {
  const specs = {
    cookie: [9, 0.07, 1.0],
    cookie12: [12, 0.05, 1.0],
    clover: [4, 0.2, 1.0],
    sunny: [8, 0.1, 2.2],
    flower: [8, 0.16, 1.0],
    pill: [2, 0.0, 1.0],
  };
  const [n, a, sharp] = specs[kind];
  const pts = [];
  const steps = 180;
  for (let i = 0; i < steps; i++) {
    const t = (2 * Math.PI * i) / steps;
    const w = Math.cos(n * t);
    const wave = Math.sign(w) * Math.abs(w) ** (1 / sharp);
    const rr = r * (1 - a + a * wave);
    pts.push(`${(cx + rr * Math.cos(t - Math.PI / 2)).toFixed(1)} ${(cy + rr * Math.sin(t - Math.PI / 2)).toFixed(1)}`);
  }
  return `M${pts.join(" L")} Z`;
};

export const icon = (name, x, y, size, fill) => {
  if (name.startsWith("brand:")) {
    const k = name.slice(6);
    const d = ICONS.brand[k] ?? extraBrand[k];
    if (!d) return "";
    const s = size / 24;
    return `<path d="${d}" fill="${fill}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})"/>`;
  }
  const sym = ICONS.symbol[name] ?? REPO_ICONS[name];
  if (!sym) return "";
  const [vx, vy, vw] = sym.vb.split(" ").map(Number);
  const s = size / vw;
  return `<path d="${sym.d}" fill="${fill}" transform="translate(${(x - vx * s).toFixed(1)} ${(y - vy * s).toFixed(1)}) scale(${s.toFixed(4)})"/>`;
};

export const txt = (x, y, s, size, fill, weight = 400, cls = "", delay = null, anchor = "start", extra = "") => {
  let style = `font-size:${size}px;font-weight:${weight};`;
  if (delay !== null) style += `animation-delay:${delay.toFixed(2)}s;`;
  const c = cls ? ` class="${cls}"` : "";
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="${fill}" text-anchor="${anchor}" style="${style}"${c}${extra}>${esc(s)}</text>`;
};

const CSS = `
@font-face{font-family:G;src:url(data:font/woff2;base64,${FONT}) format('woff2');font-weight:400 800}
text{font-family:G,'Google Sans','Segoe UI',Roboto,sans-serif;font-variation-settings:'ROND' 100}
.up{animation:up .8s cubic-bezier(.05,.7,.1,1) both}
.pop{transform-box:fill-box;transform-origin:center;animation:pop .6s cubic-bezier(.34,1.56,.64,1) both}
.fade{animation:fade .9s ease both}
.spin{transform-box:fill-box;transform-origin:center;animation:spin 40s linear infinite}
.spin-r{transform-box:fill-box;transform-origin:center;animation:spin 28s linear infinite reverse}
.bob{transform-box:fill-box;transform-origin:center;animation:bob 7s ease-in-out infinite}
.breathe{transform-box:fill-box;transform-origin:center;animation:breathe 6s ease-in-out infinite}
.grow{transform-box:fill-box;transform-origin:left center;animation:grow 1.1s cubic-bezier(.2,0,0,1) both}
.wght{animation:wght 1.6s cubic-bezier(.2,0,0,1) .2s both}
.wave{animation:wave 2.4s linear infinite}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:scale(1)}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(12deg)}}
@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes wght{from{font-variation-settings:'ROND' 100,'wght' 400}to{font-variation-settings:'ROND' 100,'wght' 760}}
@keyframes wave{from{transform:translateX(0)}to{transform:translateX(-48px)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
`;

export const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><style>${CSS}</style>${body}</svg>`;

export const chip = (x, y, label, ic = null, delay = 0, h = 36, size = 15, style = "outlined") => {
  const pad = 14;
  const iw = ic ? 18 : 0;
  const gap = ic ? 8 : 0;
  const w = pad * 2 + iw + gap + textWidth(label, size, 500);
  const bg =
    style === "tonal"
      ? `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="10" fill="${p.secondaryContainer}"/>`
      : `<rect x="${x + 0.5}" y="${y + 0.5}" width="${(w - 1).toFixed(1)}" height="${h - 1}" rx="10" fill="${p.surfaceContainerLow}" stroke="${p.outlineVariant}"/>`;
  const fg = style === "tonal" ? p.onSecondaryContainer : p.onSurfaceVariant;
  const icSvg = ic ? icon(ic, x + pad, y + (h - 18) / 2, 18, p.primary) : "";
  return {
    w,
    svg: `<g class="pop" style="animation-delay:${delay.toFixed(2)}s">${bg}${icSvg}${txt(x + pad + iw + gap, y + h / 2 + size * 0.36, label, size, fg, 500)}</g>`,
  };
};

export const sectionTitle = (x, y, label, ic, delay = 0) => {
  const tile = `<path class="pop" style="animation-delay:${delay.toFixed(2)}s" d="${shape("cookie", x + 20, y + 20, 20)}" fill="${p.primaryContainer}"/>`;
  const i = `<g class="pop" style="animation-delay:${(delay + 0.05).toFixed(2)}s">${icon(ic, x + 9, y + 9, 22, p.onPrimaryContainer)}</g>`;
  return tile + i + txt(x + 54, y + 28, label, 24, p.onSurface, 600, "up", delay);
};
