import { readFileSync } from "node:fs";
import { W, chip, p, shape, svg, txt, wrap } from "../theme.mjs";

const H = 300;
const avatar = readFileSync(new URL("../../assets/avatar.jpg", import.meta.url)).toString("base64");

export const hero = () => {
  const b = [`<clipPath id="card"><rect width="${W}" height="${H}" rx="32"/></clipPath>`];
  b.push(`<rect width="${W}" height="${H}" rx="32" fill="${p.surfaceContainer}"/>`);
  b.push(`<g clip-path="url(#card)">`);
  b.push(`<path class="spin" d="${shape("flower", 780, 30, 150)}" fill="${p.primaryContainer}"/>`);
  b.push(`<path class="bob" d="${shape("clover", 690, 292, 62)}" fill="${p.tertiaryContainer}"/>`);
  b.push(`<path class="spin-r" d="${shape("sunny", 812, 236, 34)}" fill="${p.secondaryContainer}"/>`);
  b.push(`</g>`);

  const cx = 150;
  const cy = 150;
  b.push(`<path class="spin" d="${shape("sunny", cx, cy, 112)}" fill="${p.primary}" opacity=".9"/>`);
  b.push(`<clipPath id="ava"><path d="${shape("cookie12", cx, cy, 98)}"/></clipPath>`);
  b.push(`<path d="${shape("cookie12", cx, cy, 102)}" fill="${p.surfaceContainer}"/>`);
  b.push(`<g class="fade"><image href="data:image/jpeg;base64,${avatar}" x="${cx - 100}" y="${cy - 100}" width="200" height="200" clip-path="url(#ava)" preserveAspectRatio="xMidYMid slice"/></g>`);

  const x = 294;
  b.push(txt(x, 92, "hello, friend.", 22, p.onSurfaceVariant, 500, "up", 0.1));
  b.push(`<g class="up" style="animation-delay:.2s">${txt(x - 3, 156, "pronibgr", 68, p.onSurface, 400, "wght")}</g>`);

  const lines = wrap("pentester, electronics enthusiast & developer.", 19, 430, 400, 2);
  lines.forEach((line, i) => {
    b.push(txt(x, 194 + i * 26, line, 19, p.onSurfaceVariant, 400, "up", 0.35 + i * 0.08));
  });

  let cx2 = x;
  const chips = [
    ["terminal", "fsociety"],
    ["bolt", "electronics & mcu"],
    ["code", "py · c++ · c# · rust · lua"],
  ];
  chips.forEach(([ic, label], i) => {
    const c = chip(cx2, 236, label, ic, 0.6 + i * 0.1, 36, 15, "tonal");
    b.push(c.svg);
    cx2 += c.w + 8;
  });

  return svg(W, H, b.join(""), "hello, friend. — pronibgr");
};
