// Builds the SVG artwork for the profile README: the GilangOS terminal header and the project cards.
// Run: node scripts/build-assets.mjs  (no dependencies)

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT = new URL("../assets/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(name, OUT), svg.trim() + "\n");

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ------------------------------------------------------------------ header */

function header(frozen = false) {
  const W = 1280, H = 470;
  const win = { x: 190, y: 80, w: 900, h: 330 };
  const fs = 17, lh = 27, x0 = win.x + 34;
  const charW = fs * 0.6;
  const prompt = "gilang@gilangos ~ %";
  const promptW = prompt.length * fs * 0.55; // lower bound, so the command never shows early

  // Each step: a typed command, then its output.
  const steps = [
    { cmd: "whoami", out: `<tspan font-weight="700" fill="#ffffff">Gilang Ramadhan</tspan><tspan fill="#8b949e"> · </tspan>Full-Stack Developer<tspan fill="#8b949e"> · </tspan>Jakarta, Indonesia` },
    { cmd: "cat focus.txt", out: "Commerce platforms, ERP workflows and the Linux servers they run on." },
    {
      cmd: "ls ~/projects",
      out: ["itech-commerce/", "julindo-erp/", "portfolio-web-os/", "dompetku/", "cari-loker/"]
        .map((p, k) => `<tspan fill="#64d2ff" font-weight="700"${k ? ' dx="16"' : ""}>${p}</tspan>`)
        .join(""),
    },
  ];

  let t = 0.7, y = win.y + 78, clips = "", body = "";
  steps.forEach((s, i) => {
    const n = s.cmd.length, per = 0.075;
    const values = [0, ...Array.from({ length: n }, (_, k) => promptW + 8 + (k + 1) * charW)].map((v, k) => (k === n ? 2000 : v).toFixed(1));
    const keyTimes = values.map((_, k) => (k / n).toFixed(3));
    clips += `<clipPath id="c${i}"><rect x="${x0 + promptW + 4}" y="${y - fs - 4}" height="${lh + 4}" width="${frozen ? 2000 : 0}"><animate attributeName="width" begin="${t.toFixed(2)}s" dur="${(n * per).toFixed(2)}s" calcMode="discrete" values="${values.join(";")}" keyTimes="${keyTimes.join(";")}" fill="freeze"/></rect></clipPath>`;
    body += `<g opacity="${frozen ? 1 : 0}"><set attributeName="opacity" to="1" begin="${(t - 0.35).toFixed(2)}s" fill="freeze"/>
      <text x="${x0}" y="${y}" class="m"><tspan fill="#30d158">gilang@gilangos</tspan><tspan fill="#c9d1d9"> ~ %</tspan></text>
      <text x="${x0}" y="${y}" class="m" clip-path="url(#c${i})"><tspan fill="transparent">${prompt}</tspan><tspan fill="#ffffff"> ${esc(s.cmd)}</tspan></text></g>`;
    t += n * per + 0.3;
    body += `<g opacity="${frozen ? 1 : 0}"><animate attributeName="opacity" from="0" to="1" begin="${t.toFixed(2)}s" dur="0.35s" fill="freeze"/>
      <text x="${x0}" y="${y + lh}" class="m" fill="#c9d1d9">${s.out}</text></g>`;
    t += 0.75;
    y += lh * 2 + 14;
  });
  // Final prompt with a blinking cursor.
  body += `<g opacity="${frozen ? 1 : 0}"><set attributeName="opacity" to="1" begin="${(t - 0.35).toFixed(2)}s" fill="freeze"/>
    <text x="${x0}" y="${y}" class="m"><tspan fill="#30d158">gilang@gilangos</tspan><tspan fill="#c9d1d9"> ~ %</tspan></text>
    <text x="${x0}" y="${y}" class="m"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;0.5;0.5;1" dur="1.1s" begin="${t.toFixed(2)}s" repeatCount="indefinite"/><tspan fill="transparent">${prompt}</tspan><tspan fill="#c9d1d9" dx="${charW * 0.6}">█</tspan></text></g>`;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gilang Ramadhan, Full-Stack Developer in Jakarta, Indonesia">
  <title>Gilang Ramadhan · Full-Stack Developer</title>
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d4aa3"/><stop offset="0.55" stop-color="#2f86e0"/><stop offset="1" stop-color="#9fd0f7"/>
    </linearGradient>
    <radialGradient id="sun" cx="0.8" cy="0.62" r="0.45">
      <stop offset="0" stop-color="#fff6d8" stop-opacity="0.85"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa877"/><stop offset="1" stop-color="#2f7350"/></linearGradient>
    <linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8a5a"/><stop offset="1" stop-color="#1f5a3a"/></linearGradient>
    <linearGradient id="h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#25694a"/><stop offset="1" stop-color="#123d2a"/></linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#04142b" flood-opacity="0.45"/></filter>
    <clipPath id="frame"><rect width="${W}" height="${H}" rx="22"/></clipPath>
    ${clips}
    <style>.m{font-family:${MONO};font-size:${fs}px}.s{font-family:${SANS}}</style>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <rect width="${W}" height="${H}" fill="url(#sun)"/>
    <path d="M0 330 C 180 270 330 300 480 320 S 820 250 1000 290 S 1200 300 1280 280 V ${H} H 0 Z" fill="url(#h1)" opacity="0.9"/>
    <path d="M0 380 C 200 330 380 370 560 360 S 900 320 1080 350 S 1230 360 1280 345 V ${H} H 0 Z" fill="url(#h2)"/>
    <path d="M0 420 C 240 395 420 425 640 410 S 1000 390 1280 405 V ${H} H 0 Z" fill="url(#h3)"/>

    <rect width="${W}" height="30" fill="#ffffff" fill-opacity="0.2"/>
    <g class="s" font-size="13.5" fill="#ffffff">
      <circle cx="24" cy="15" r="5" fill="#ffffff"/>
      <text x="40" y="20" font-weight="700">GilangOS</text>
      <text x="118" y="20" fill-opacity="0.92">Projects</text>
      <text x="186" y="20" fill-opacity="0.92">Resume</text>
      <text x="246" y="20" fill-opacity="0.92">Journal</text>
      <text x="${W - 20}" y="20" text-anchor="end" fill-opacity="0.92">Jakarta · GMT+7</text>
    </g>

    <g filter="url(#shadow)">
      <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="14" fill="#15181e"/>
    </g>
    <rect x="${win.x + 0.5}" y="${win.y + 0.5}" width="${win.w - 1}" height="${win.h - 1}" rx="14" fill="none" stroke="#ffffff" stroke-opacity="0.12"/>
    <path d="M${win.x} ${win.y + 40} V ${win.y + 14} a 14 14 0 0 1 14 -14 H ${win.x + win.w - 14} a 14 14 0 0 1 14 14 V ${win.y + 40} Z" fill="#23262d"/>
    <line x1="${win.x}" y1="${win.y + 40}" x2="${win.x + win.w}" y2="${win.y + 40}" stroke="#000000" stroke-opacity="0.5"/>
    <circle cx="${win.x + 22}" cy="${win.y + 20}" r="6.5" fill="#ff5f57"/>
    <circle cx="${win.x + 43}" cy="${win.y + 20}" r="6.5" fill="#febc2e"/>
    <circle cx="${win.x + 64}" cy="${win.y + 20}" r="6.5" fill="#28c840"/>
    <text x="${win.x + win.w / 2}" y="${win.y + 25}" text-anchor="middle" class="s" font-size="13.5" font-weight="600" fill="#9aa0a6">gilang@gilangos: ~ (zsh)</text>
    ${body}
  </g>
</svg>`;
}

/* ------------------------------------------------------------------- cards */

const THEMES = {
  light: { bg: "#ffffff", border: "#d0d7de", title: "#1f2328", text: "#424a53", muted: "#656d76", chipBg: "#f6f8fa", chipBorder: "#d0d7de", chipText: "#424a53" },
  dark: { bg: "#161b22", border: "#30363d", title: "#f0f6fc", text: "#c9d1d9", muted: "#8b949e", chipBg: "#21262d", chipBorder: "#30363d", chipText: "#c9d1d9" },
};

const projects = [
  {
    slug: "itech-commerce", ink: "#79B0FF", mono: "iT", name: "iTECH Commerce", kind: "Company project · case study",
    status: "Staging", accent: ["#0A5FC8", "#3D8BFF"],
    desc: ["B2B2C headless commerce: four PWAs for customers,", "admins, sales and delivery, with dealer pricing."],
    chips: ["MedusaJS", "Next.js", "PostgreSQL", "Redis"],
  },
  {
    slug: "julindo-erp", ink: "#ABA5FF", mono: "JL", name: "Julindo ERP", kind: "Client project · case study",
    status: "Staging", accent: ["#2C2676", "#5A50C8"],
    desc: ["Operations ERP for a logistics company: orders,", "dispatch, drivers and live GPS tracking."],
    chips: ["Next.js", "PostgreSQL", "Prisma", "WebSockets"],
  },
  {
    slug: "portfolio-web-os", ink: "#6CB6FF", mono: "OS", name: "GilangOS Portfolio", kind: "Open source · portfolio-web-os",
    status: "Live", accent: ["#0A84FF", "#5E5CE6"],
    desc: ["A portfolio that works like macOS: windows, Dock,", "Spotlight, a real Terminal and an iOS phone layout."],
    chips: ["Next.js 16", "TypeScript", "Tailwind CSS"],
  },
  {
    slug: "budget-management", ink: "#56D364", mono: "Rp", name: "Dompetku", kind: "Open source · budget-management",
    status: "Live demo", accent: ["#1F9D55", "#34C759"],
    desc: ["Mobile-first personal finance PWA: wallets, budgets,", "recurring transactions and debt tracking."],
    chips: ["Next.js 16", "Drizzle ORM", "PostgreSQL"],
  },
  {
    slug: "cari-loker", ink: "#FFB454", mono: "CL", name: "Cari Loker", kind: "Open source · cari-loker",
    status: "Open source", accent: ["#E8590C", "#FF9F0A"],
    desc: ["Searches seven Indonesian job portals at once,", "keeps an archive and matches vacancies to a CV."],
    chips: ["Python", "FastAPI", "React"],
  },
  {
    slug: "cv-builder", ink: "#D2A8FF", mono: "CV", name: "CV Builder", kind: "Open source · cv-builder",
    status: "Open source", accent: ["#8E44EC", "#BF5AF2"],
    desc: ["ATS-friendly CV builder: JSON career data, live A4", "preview, three templates, PDF and DOCX export."],
    chips: ["Next.js", "shadcn/ui", "TypeScript"],
  },
];

// Logos in assets/logos/<slug>.png are embedded, because an SVG shown as an image cannot load other files.
// Projects without one keep their two-letter badge.
function badge(p, c) {
  const file = new URL(`logos/${p.slug}.png`, OUT);
  if (!existsSync(file))
    return `<rect x="28" y="26" width="54" height="54" rx="14" fill="url(#g)"/>
    <text x="55" y="61" text-anchor="middle" font-size="21" font-weight="700" fill="#ffffff">${esc(p.mono)}</text>`;
  return `<clipPath id="logo"><rect x="28" y="26" width="54" height="54" rx="14"/></clipPath>
    <image x="28" y="26" width="54" height="54" clip-path="url(#logo)" href="data:image/png;base64,${readFileSync(file).toString("base64")}"/>
    <rect x="28.5" y="26.5" width="53" height="53" rx="13.5" fill="none" stroke="${c.border}"/>`;
}

function card(p, mode) {
  const c = THEMES[mode];
  const W = 600, H = 250;
  const [a1, a2] = p.accent;
  const statusW = p.status.length * 8.4 + 30;
  let cx = 28;
  const chips = p.chips
    .map((label) => {
      const w = label.length * 8.3 + 26;
      const g = `<rect x="${cx}" y="190" width="${w}" height="32" rx="16" fill="${c.chipBg}" stroke="${c.chipBorder}"/><text x="${cx + w / 2}" y="211" text-anchor="middle" font-size="15" fill="${c.chipText}">${esc(label)}</text>`;
      cx += w + 10;
      return g;
    })
    .join("");
  const dot = p.status.startsWith("Live") ? `<circle cx="${W - 28 - statusW + 16}" cy="46" r="4" fill="#2da44e"/>` : "";
  const statusTextX = W - 28 - statusW / 2 + (dot ? 6 : 0);

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.name)}: ${esc(p.desc.join(" "))}">
  <title>${esc(p.name)}</title>
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a1}"/><stop offset="1" stop-color="${a2}"/></linearGradient><clipPath id="shape"><rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16"/></clipPath></defs>
  <g font-family="${SANS}">
    <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="16" fill="${c.bg}" stroke="${c.border}"/>
    <rect x="0" y="0" width="${W}" height="5" fill="url(#g)" clip-path="url(#shape)"/>
    ${badge(p, c)}
    <text x="98" y="50" font-size="24" font-weight="700" fill="${c.title}">${esc(p.name)}</text>
    <text x="98" y="74" font-size="14.5" fill="${c.muted}">${esc(p.kind)}</text>
    <rect x="${W - 28 - statusW}" y="32" width="${statusW}" height="28" rx="14" fill="${a2}" fill-opacity="${mode === "dark" ? 0.2 : 0.12}"/>
    ${dot}
    <text x="${statusTextX}" y="51" text-anchor="middle" font-size="13.5" font-weight="600" fill="${mode === "dark" ? p.ink : a1}">${esc(p.status)}</text>
    <text x="28" y="128" font-size="17.5" fill="${c.text}">${esc(p.desc[0])}</text>
    <text x="28" y="154" font-size="17.5" fill="${c.text}">${esc(p.desc[1])}</text>
    ${chips}
    <text x="${W - 30}" y="213" text-anchor="end" font-size="22" fill="${c.muted}">→</text>
  </g>
</svg>`;
}

save("header.svg", header());
if (process.env.STATIC) writeFileSync(process.env.STATIC, header(true));
for (const p of projects) for (const mode of ["light", "dark"]) save(`card-${p.slug}-${mode}.svg`, card(p, mode));
console.log("assets written");
