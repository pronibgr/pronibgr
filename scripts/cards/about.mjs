import { W, icon, p, sectionTitle, svg, txt } from "../theme.mjs";

const ABOUT = [
  ["person", "beginner developer, pentester & electronics enthusiast"],
  ["bolt", "love building microcontroller-based electronic devices"],
  ["terminal", "experimenting with os builds, linux & docker"],
  ["code", "coding in python, c++, c#, rust, and lua · whoami"],
];

export const about = () => {
  const row = 54;
  const h = 92 + row * ABOUT.length;
  const b = [`<rect width="${W}" height="${h}" rx="32" fill="${p.surfaceContainerLow}"/>`];
  b.push(sectionTitle(28, 26, "about me", "favorite"));
  ABOUT.forEach(([ic, label], i) => {
    const y = 86 + i * row;
    b.push(`<g class="up" style="animation-delay:${(0.15 + i * 0.1).toFixed(2)}s">`);
    b.push(`<rect x="28" y="${y}" width="${W - 56}" height="${row - 8}" rx="16" fill="${p.surfaceContainerHigh}"/>`);
    b.push(`<circle cx="54" cy="${y + (row - 8) / 2}" r="15" fill="${p.secondaryContainer}"/>`);
    b.push(icon(ic, 45, y + (row - 8) / 2 - 9, 18, p.onSecondaryContainer));
    b.push(txt(82, y + (row - 8) / 2 + 6, label, 17, p.onSurface, 500));
    b.push(`</g>`);
  });
  return svg(W, h, b.join(""), "about me");
};
