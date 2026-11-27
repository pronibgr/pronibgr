import { W, icon, mix, p, sectionTitle, shape, svg, textWidth, txt } from "../theme.mjs";

export const stats = (s) => {
  const langs = s.languages ?? [];
  const total = langs.reduce((a, [, v]) => a + v, 0) || 1;
  const legend = [];
  let lx = 28;
  let lrow = 0;
  for (const [name, v] of langs) {
    const label = `${name.toLowerCase()} ${((100 * v) / total).toFixed(1).replace(".0", "")}%`;
    const lw = 15 + textWidth(label, 14, 500) + 18;
    if (lx + lw > W - 28) {
      lx = 28;
      lrow += 1;
    }
    legend.push([lx, lrow, label]);
    lx += lw;
  }

  const h = 400 + lrow * 26;
  const b = [`<rect width="${W}" height="${h}" rx="32" fill="${p.surfaceContainerLow}"/>`];
  b.push(sectionTitle(28, 26, "github activity", "monitoring"));

  const tiles = [
    ["star", `${s.stars}`, "stars earned", "cookie"],
    ["commit", `${s.contributions}`, "contributions this year", "clover"],
    ["book_2", `${s.repos}`, "public repos", "sunny"],
    ["group", `${s.followers}`, "followers", "flower"],
  ];
  tiles.forEach(([ic, value, label, sh], i) => {
    const tx = 28 + (i % 2) * 196;
    const ty = 86 + Math.floor(i / 2) * 106;
    const d = 0.1 + i * 0.08;
    b.push(`<g class="up" style="animation-delay:${d.toFixed(2)}s">`);
    b.push(`<rect x="${tx}" y="${ty}" width="184" height="96" rx="24" fill="${p.surfaceContainerHigh}"/>`);
    b.push(`<path d="${shape(sh, tx + 34, ty + 34, 18)}" fill="${p.primaryContainer}"/>`);
    b.push(icon(ic, tx + 24, ty + 24, 20, p.onPrimaryContainer));
    b.push(txt(tx + 62, ty + 46, value, 30, p.onSurface, 700));
    b.push(txt(tx + 20, ty + 78, label, 14, p.onSurfaceVariant, 500));
    b.push(`</g>`);
  });

  const rx = 432;
  b.push(txt(rx, 100, "last 21 days", 14, p.onSurfaceVariant, 600, "fade", 0.1));
  const gap = 6;
  const cw = (W - 28 - rx - gap * 6) / 7;
  const ch = 46;
  "smtwtfs".split("").forEach((letter, i) => {
    b.push(txt(rx + i * (cw + gap) + cw / 2, 124, letter, 12, p.onSurfaceVariant, 600, "fade", 0.15, "middle"));
  });

  const base = p.surfaceContainerHighest;
  const levels = [base, mix(base, p.primary, 0.4), mix(base, p.primary, 0.65), mix(base, p.primary, 0.85), p.primary];
  const days21 = s.days21 ?? [];
  const peak = Math.max(...days21.flat().filter(Boolean).map((d) => d.c), 1);

  days21.forEach((wk, wi) => {
    wk.forEach((d, di) => {
      const x = rx + di * (cw + gap);
      const y = 136 + wi * (ch + 6);
      const delay = 0.2 + (wi * 7 + di) * 0.025;
      if (!d) {
        b.push(
          `<rect class="pop" style="animation-delay:${delay.toFixed(3)}s" x="${(x + 0.75).toFixed(1)}" y="${y + 0.75}" width="${(cw - 1.5).toFixed(1)}" height="${ch - 1.5}" rx="14" fill="none" stroke="${p.outlineVariant}" stroke-width="1.5" stroke-dasharray="4 4"/>`,
        );
        return;
      }
      const lvl = d.c === 0 ? 0 : Math.min(4, 1 + Math.round((3 * d.c) / peak));
      const fg = lvl >= 3 ? p.onPrimary : p.onSurfaceVariant;
      let cell = `<rect x="${x.toFixed(1)}" y="${y}" width="${cw.toFixed(1)}" height="${ch}" rx="14" fill="${levels[lvl]}"/>`;
      if (d.today) {
        cell += `<rect x="${(x - 3).toFixed(1)}" y="${y - 3}" width="${(cw + 6).toFixed(1)}" height="${ch + 6}" rx="17" fill="none" stroke="${p.primary}" stroke-width="2"/>`;
      }
      cell += txt(x + cw / 2, y + ch / 2 + 5, String(d.day), 14, fg, 600, "", null, "middle");
      b.push(`<g class="pop" style="animation-delay:${delay.toFixed(3)}s">${cell}</g>`);
    });
  });

  const ly = 322;
  b.push(txt(28, ly, "languages across all my repositories", 14, p.onSurfaceVariant, 600, "fade", 0.3));
  const surf = p.surfaceContainerLow;
  const colors = [
    p.primary,
    p.tertiary,
    p.secondary,
    mix(p.primary, surf, 0.45),
    mix(p.tertiary, surf, 0.45),
    mix(p.secondary, surf, 0.45),
  ];
  const bw = W - 56;
  const gaps = 4 * Math.max(0, langs.length - 1);
  const widths = langs.map(([, v]) => Math.max(8, ((bw - gaps) * v) / total));
  const k = (bw - gaps) / (widths.reduce((a, c) => a + c, 0) || 1);
  let bx = 28;
  const segs = widths.map((sw, i) => {
    const out = `<rect x="${bx.toFixed(1)}" y="${ly + 12}" width="${(sw * k).toFixed(1)}" height="14" rx="7" fill="${colors[i % colors.length]}"/>`;
    bx += sw * k + 4;
    return out;
  });
  b.push(`<g class="grow" style="animation-delay:.4s">${segs.join("")}</g>`);

  legend.forEach(([x, row, label], i) => {
    const ly2 = ly + 50 + row * 26;
    b.push(`<g class="fade" style="animation-delay:${(0.6 + i * 0.06).toFixed(2)}s"><circle cx="${x + 5}" cy="${ly2 - 5}" r="5" fill="${colors[i % colors.length]}"/>`);
    b.push(txt(x + 15, ly2, label, 14, p.onSurfaceVariant, 500) + `</g>`);
  });

  return svg(W, h, b.join(""), "github activity");
};
