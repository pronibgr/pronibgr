import { W, chip, icon, p, sectionTitle, svg, txt } from "../theme.mjs";

const JOBS = [
  { period: "dec 2026 — ??", company: "news-ai", role: "creator & developer", active: true },
  { period: "sep 2026 — ??", company: "lumen browser", role: "creator & developer · lightweight linux browser", active: true },
  { period: "nov 2026 — nov 2026", company: "project vix (failed)", role: "experimental project · archived", active: false },
];

export const experience = () => {
  const row = 72;
  const h = 92 + row * JOBS.length;
  const b = [`<rect width="${W}" height="${h}" rx="32" fill="${p.surfaceContainerLow}"/>`];
  b.push(sectionTitle(28, 26, "experience", "schedule"));
  JOBS.forEach((job, i) => {
    const y = 86 + i * row;
    const ch = chip(0, 0, job.period, null, 0, 30, 13, job.active ? "tonal" : "outlined");
    const cx = W - 28 - 16 - ch.w;
    const placed = chip(cx, y + 17, job.period, null, 0.25 + i * 0.1, 30, 13, job.active ? "tonal" : "outlined");
    b.push(`<g class="up" style="animation-delay:${(0.15 + i * 0.1).toFixed(2)}s">`);
    b.push(`<rect x="28" y="${y}" width="${W - 56}" height="64" rx="18" fill="${p.surfaceContainerHigh}"/>`);
    b.push(`<circle cx="56" cy="${y + 32}" r="16" fill="${job.active ? p.primaryContainer : p.surfaceContainerHighest}"/>`);
    b.push(icon(job.active ? "bolt" : "terminal", 47, y + 23, 18, job.active ? p.onPrimaryContainer : p.onSurfaceVariant));
    b.push(txt(86, y + 28, job.company, 17, p.onSurface, 600));
    b.push(txt(86, y + 48, job.role, 14, p.onSurfaceVariant, 400));
    b.push(placed.svg);
    b.push(`</g>`);
  });
  return svg(W, h, b.join(""), "experience");
};
