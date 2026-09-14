import { projects } from "../data/projects.js";
import { profile } from "../data/profile.js";
import { escape, icon, tags, externalLink, json, layout } from "./shared.js";

export function projectPage(project, config) {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const path = `projetos/${project.slug}/`;
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Início",
        item: config.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.name,
        item: new URL(path, config.siteUrl).href,
      },
    ],
  };
  const content = `<div class="container project-page"><nav class="breadcrumbs" aria-label="Localização"><a href="${config.base}">Início</a><span aria-hidden="true">/</span><a href="${config.base}#projetos">Projetos</a><span aria-hidden="true">/</span><span aria-current="page">${escape(project.name)}</span></nav>
    <header class="project-hero"><p class="eyebrow"><span>0${index + 1}</span> ${escape(project.category)}</p><div class="project-title-row"><h1>${escape(project.name)}</h1><span class="project-status"><span class="tiny-dot" aria-hidden="true"></span>${escape(project.status)}</span></div><p class="project-lead">${escape(project.summary)}</p><p class="project-kind">${escape(project.kind)}</p>${project.period ? `<p class="project-period">${escape(project.period)}</p>` : ""}${tags(project.tags, project.tagLabel)}<div class="project-repositories">${project.repositories.map((repository, position) => externalLink(repository.url, repository.label, `button ${position ? "button-secondary" : "button-primary"}`)).join("")}${project.demo ? externalLink(project.demo, "Abrir demonstração", "button button-secondary") : ""}</div></header>
    ${project.repositoryNotice ? `<div class="source-note">${icon("code")}<p>${escape(project.repositoryNotice)}</p></div>` : ""}
    <div class="project-detail-layout"><nav class="project-toc" aria-label="Nesta página"><span class="eyebrow">NESTA PÁGINA</span><a href="#contexto">Contexto</a><a href="#funcionalidades">Funcionalidades</a><a href="#arquitetura">Arquitetura</a>${project.technicalDocumentation ? '<a href="#documentacao">Documentação técnica</a>' : ""}${project.decisions.length ? '<a href="#decisoes">Decisões técnicas</a>' : ""}${project.quality.length ? '<a href="#qualidade">Qualidade</a>' : ""}${project.image ? '<a href="#interface">Interface</a>' : ""}</nav>
    <div class="project-sections"><section id="contexto"><p class="eyebrow">O PROBLEMA</p><h2>Contexto e objetivo</h2><p>${escape(project.context)}</p></section>
    <section id="funcionalidades"><p class="eyebrow">O QUE FOI CONSTRUÍDO</p><h2>Principais funcionalidades</h2><ul class="feature-list">${project.features.map((feature) => `<li>${icon("check")}<span>${escape(feature)}</span></li>`).join("")}</ul></section>
    <section id="arquitetura"><p class="eyebrow">COMO SE ORGANIZA</p><h2>${escape(project.architectureTitle || "Arquitetura em perspectiva")}</h2><p>${escape(project.architectureIntro || "Visão simplificada das responsabilidades presentes no código.")}</p><ol class="architecture-flow">${project.architecture.map((layer, position) => `<li><span class="architecture-number">0${position + 1}</span><div><h3>${escape(layer.name)}</h3><p>${escape(layer.detail)}</p></div>${position < project.architecture.length - 1 ? '<span class="architecture-arrow" aria-hidden="true">↓</span>' : ""}</li>`).join("")}</ol></section>
    ${project.technicalDocumentation ? `<section id="documentacao"><p class="eyebrow">VISÃO TÉCNICA DO PRODUTO</p><h2>Documentação técnica</h2><p>${escape(project.technicalDocumentation.intro)}</p><div class="decision-list">${project.technicalDocumentation.sections.map((item) => `<article><h3>${escape(item.title)}</h3><p>${escape(item.description)}</p></article>`).join("")}${project.technicalDocumentation.endpoints?.length ? `<article><h3>Rotas HTTP selecionadas</h3><p>Exemplos reais de rotas web autenticadas. Os identificadores são placeholders; não há dados de clientes. As páginas usam Inertia e as ações podem responder com redirecionamento, não com JSON de uma API pública.</p><ul class="technical-routes">${project.technicalDocumentation.endpoints.map((endpoint) => `<li><code>${escape(endpoint.method)} ${escape(endpoint.path)}</code><p>${escape(endpoint.description)}</p></li>`).join("")}</ul></article>` : ""}</div></section>` : ""}
    ${project.decisions.length ? `<section id="decisoes"><p class="eyebrow">POR TRÁS DA IMPLEMENTAÇÃO</p><h2>Decisões técnicas</h2><div class="decision-list">${project.decisions.map((decision) => `<article><h3>${escape(decision.title)}</h3><p>${escape(decision.description)}</p></article>`).join("")}</div></section>` : ""}
    ${project.quality.length ? `<section id="qualidade"><p class="eyebrow">ENGENHARIA</p><h2>Qualidade da implementação</h2><ul class="feature-list">${project.quality.map((item) => `<li>${icon("check")}<span>${escape(item)}</span></li>`).join("")}</ul></section>` : ""}
    ${project.image ? `<section id="interface"><p class="eyebrow">A APLICAÇÃO</p><h2>Interface em contexto</h2><figure class="project-screenshot"><img src="${config.base}${escape(project.image.src)}" alt="${escape(project.image.alt)}" width="${project.image.width}" height="${project.image.height}" loading="lazy" decoding="async"><figcaption>${escape(project.image.caption || project.image.alt)}</figcaption></figure></section>` : ""}
    ${project.repositories.length ? `<div class="source-note">${icon("code")}<p>Implementação e instruções de execução: ${project.repositories.map((repository) => `<a href="${escape(repository.url)}" target="_blank" rel="noopener noreferrer">${escape(repository.label)}<span class="sr-only"> (abre em nova aba)</span></a>`).join(" e ")}.</p></div>` : ""}</div></div>
    <nav class="next-project" aria-label="Outros projetos"><a class="text-link" href="${config.base}#projetos">← Todos os projetos</a><a href="${config.base}projetos/${next.slug}/"><span class="eyebrow">PRÓXIMO PROJETO</span><strong>${escape(next.name)} ${icon("arrow")}</strong></a></nav></div><script type="application/ld+json">${json(breadcrumbs)}</script>`;
  return layout({
    ...config,
    content,
    title: `${project.name} | ${profile.name} · Backend Developer`,
    description: project.summary,
    path,
    active: "projetos",
  });
}

export function notFoundPage(config) {
  return layout({
    ...config,
    title: `Página não encontrada | ${profile.name}`,
    noindex: true,
    path: "404.html",
    content: `<section class="not-found container"><p class="eyebrow">HTTP 404 · PÁGINA NÃO ENCONTRADA</p><span class="error-code" aria-hidden="true">404<span>_</span></span><h1>Essa rota não existe.</h1><p>O endereço pode ter mudado. Meus projetos e contatos continuam na página inicial.</p><a class="button button-primary" href="${config.base}">Voltar ao início ${icon("arrow")}</a></section>`,
  });
}
