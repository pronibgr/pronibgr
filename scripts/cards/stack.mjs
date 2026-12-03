import { W, chip, p, sectionTitle, svg, txt } from "../theme.mjs";

const STACK = [
  [
    "languages",
    [
      ["brand:python", "python"],
      ["code", "c++"],
      ["brand:dotnet", "c#"],
      ["brand:rust", "rust"],
      ["code", "lua"],
    ],
  ],
  [
    "systems & infra",
    [
      ["brand:linux", "linux"],
      ["brand:docker", "docker"],
      ["desktop_windows", "os builds"],
    ],
  ],
  [
    "hardware & sec",
    [
      ["deployed_code", "microcontrollers"],
      ["bolt", "electronics"],
      ["terminal", "pentesting"],
    ],
  ],
];

export const stack = () => {
  let y = 86;
  let d = 0.1;
  const groups = [];
  for (const [title, items] of STACK) {
    const gy = y;
    groups.push(txt(28, gy + 14, title.toLowerCase(), 12, p.onSurfaceVariant, 600, "fade", d, "start", ' letter-spacing="1.4"'));
    let x = 28;
    let cy = gy + 26;
    for (const [ic, label] of items) {
      const probe = chip(0, 0, label, ic);
      if (x + probe.w > W - 28) {
        x = 28;
        cy += 44;
      }
      const placed = chip(x, cy, label, ic, d);
      groups.push(placed.svg);
      x += placed.w + 8;
      d += 0.05;
    }
    y = cy + 36 + 22;
  }
  const h = y + 6;
  const b = [
    `<rect width="${W}" height="${h}" rx="32" fill="${p.surfaceContainerLow}"/>`,
    sectionTitle(28, 26, "tech stack", "code"),
    ...groups,
  ];
  return svg(W, h, b.join(""), "tech stack");
};
