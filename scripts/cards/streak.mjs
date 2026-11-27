import { W, icon, p, sectionTitle, shape, svg, txt } from "../theme.mjs";

const H = 204;

export const streak = (s) => {
  const b = [`<rect width="${W}" height="${H}" rx="32" fill="${p.surfaceContainerLow}"/>`];
  b.push(sectionTitle(28, 26, "streak", "bolt"));

  const cols = [
    ["bolt", `${s.current} days`, "current streak", "cookie"],
    ["calendar_month", `${s.longest} days`, "longest this year", "clover"],
    ["commit", `${s.activeDays} days`, "active days", "sunny"],
  ];
  const gap = 14;
  const cw = (W - 56 - gap * 2) / 3;
  cols.forEach(([ic, val, label, sh], i) => {
    const x = 28 + i * (cw + gap);
    const y = 84;
    b.push(`<g class="up" style="animation-delay:${(0.1 + i * 0.1).toFixed(2)}s">`);
    b.push(`<rect x="${x.toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="94" rx="24" fill="${p.surfaceContainerHigh}"/>`);
    b.push(`<path d="${shape(sh, x + 32, y + 34, 18)}" fill="${p.primaryContainer}"/>`);
    b.push(icon(ic, x + 22, y + 24, 20, p.onPrimaryContainer));
    b.push(txt(x + 60, y + 44, val, 26, p.onSurface, 700));
    b.push(txt(x + 20, y + 76, label, 14, p.onSurfaceVariant, 500));
    b.push(`</g>`);
  });

  return svg(W, H, b.join(""), "streak");
};
