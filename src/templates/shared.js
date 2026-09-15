import { profile } from "../data/profile.js";

export const escape = (value = "") =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
export const json = (value) => JSON.stringify(value).replace(/</g, "\\u003c");

const paths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  external: '<path d="M7 17 17 7M7 7h10v10"/>',
  code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
  server:
    '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
  database:
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  layers:
    '<path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H4v13h4"/>',
  moon: '<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  github:
    '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.7c3.3-.4 6.7-1.6 6.7-7.3A5.7 5.7 0 0 0 19 4a5.3 5.3 0 0 0-.1-4S17.6-.4 15 1.5a15 15 0 0 0-6 0C6.4-.4 5.1 0 5.1 0A5.3 5.3 0 0 0 5 4a5.7 5.7 0 0 0-1.7 4c0 5.7 3.4 6.9 6.7 7.3A3.5 3.5 0 0 0 9 18v4" transform="translate(0 2) scale(.9)"/>',
  cup: '<path d="M5 8h12v7a6 6 0 0 1-12 0V8Zm12 1h2a3 3 0 1 1 0 6h-2M8 2v2m5-2v2M3 22h16"/>',
  home: '<path d="m3 10 9-7 9 7v10H3V10Zm6 10v-7h6v7"/>',
};
export const icon = (name, className = "") =>
  `<svg class="icon ${className}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.code}</svg>`;
export const tags = (items, label = "Tecnologias") =>
  items.length
    ? `<ul class="tags" aria-label="${escape(label)}">${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`
    : "";
export const externalLink = (url, label, className = "text-link") =>
  `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}${icon("external")}<span class="sr-only"> (abre em nova aba)</span></a>`;
export const sectionHeading = (number, eyebrow, title, description = "") =>
  `<div class="section-heading"><div><p class="eyebrow"><span>${number}</span> ${escape(eyebrow)}</p><h2>${title}</h2></div>${description ? `<p class="section-description">${escape(description)}</p>` : ""}</div>`;

export function layout({
  content,
  title,
  description = profile.description,
  path = "",
  base,
  siteUrl,
  active = "",
  noindex = false,
}) {
  const canonical = new URL(path, siteUrl).href;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.fullName,
    alternateName: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: [
      "Java",
      "Kotlin",
      "Spring Boot",
      "Backend Development",
      "REST APIs",
      "Docker",
      "SQL",
    ],
    address: {
      "@type": "PostalAddress",
      ...profile.address,
    },
  };
  const nav = [
    ["sobre", "Sobre"],
    ["experiencia", "Experiência"],
    ["projetos", "Projetos"],
    ["competencias", "Stack"],
  ];
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <meta name="author" content="${escape(profile.name)}">
  <meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}">
  <meta name="theme-color" content="#fafafa">
  ${noindex ? "" : `<link rel="canonical" href="${escape(canonical)}">`}
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${escape(profile.name)} · ${escape(profile.role)}">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(canonical)}">
  <meta property="og:image" content="${escape(new URL("assets/images/og-image.png", siteUrl).href)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(profile.name)} — ${escape(profile.role)}. ${escape(profile.focus)}.">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escape(title)}">
  <meta name="twitter:description" content="${escape(description)}">
  <meta name="twitter:image" content="${escape(new URL("assets/images/og-image.png", siteUrl).href)}">
  <link rel="icon" href="${base}assets/images/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="${base}assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script>try{if(localStorage.getItem('portfolio-theme')==='dark'){document.documentElement.dataset.theme='dark';document.querySelector('meta[name="theme-color"]').content='#111111'}}catch{}</script>
  <link rel="stylesheet" href="${base}assets/css/site.css">
  <link rel="stylesheet" href="${base}assets/css/professional.css">
  <script type="application/ld+json">${json(person)}</script>
  <script type="module" src="${base}assets/js/main.js"></script>
</head>
<body>
  <a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${base}" aria-label="${escape(profile.name)} — início"><span class="brand-mark" aria-hidden="true">in<span>.</span></span><span>${escape(profile.name)}<span class="brand-dot">.</span></span></a>
      <nav id="site-menu" class="site-nav" aria-label="Navegação principal">${nav.map(([id, label]) => `<a href="${base}#${id}" data-section="${id}"${active === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}<a class="nav-contact" href="${base}#contato" data-section="contato">Vamos conversar ${icon("external")}</a></nav>
      <div class="header-controls"><div class="language-controls" role="group" aria-label="Idioma" hidden><button type="button" data-language="pt" lang="pt-BR" aria-label="Português" aria-pressed="true">PT</button><button type="button" data-language="en" lang="en" aria-label="English" aria-pressed="false">EN</button></div><button class="icon-button theme-toggle" type="button" aria-label="Ativar tema escuro" hidden>${icon("moon", "theme-moon")}${icon("sun", "theme-sun")}</button><button class="icon-button menu-toggle" type="button" aria-controls="site-menu" aria-expanded="false" aria-label="Abrir menu" hidden>${icon("menu")}</button></div>
    </div>
  </header>
  <main id="conteudo" tabindex="-1">${content}</main>
  <footer class="site-footer container"><a class="brand" href="${base}"><span class="brand-mark" aria-hidden="true">in<span>.</span></span><span>${escape(profile.name)}<span class="brand-dot">.</span></span></a><p>${escape(profile.role)} · ${escape(profile.location)}</p><a class="text-link" href="#conteudo">Voltar ao topo <span aria-hidden="true">↑</span></a></footer>
  <div class="toast" role="status" aria-live="polite" aria-atomic="true"></div>
</body>
</html>`;
}
