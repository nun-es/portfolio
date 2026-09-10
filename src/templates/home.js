import {
  profile,
  experiences,
  education,
  courses,
  activities,
  recommendation,
} from "../data/profile.js";
import { projects } from "../data/projects.js";
import { skills } from "../data/skills.js";
import {
  escape,
  icon,
  tags,
  externalLink,
  sectionHeading,
  layout,
} from "./shared.js";

function blueprint() {
  return `<figure class="blueprint" aria-labelledby="blueprint-title">
    <div class="blueprint-top"><span class="mono">backend / overview</span><span class="blueprint-symbol" aria-hidden="true">${icon("code")}</span></div>
    <div class="blueprint-body">
      <div class="request-label"><span class="request-method">HTTP</span><span>uma requisição, várias responsabilidades</span></div>
      <div class="flow-line" aria-hidden="true"></div>
      <div class="service-node"><div class="node-icon">${icon("server")}</div><div><span class="mono">APPLICATION LAYER</span><strong>Java + Spring Boot</strong><p>APIs · validação · regras de negócio</p></div><span class="node-dot" aria-hidden="true"></span></div>
      <div class="flow-branches" aria-hidden="true"><span></span><span></span></div>
      <div class="support-nodes"><div class="support-node">${icon("database")}<strong>Persistência</strong><span>SQL / PostgreSQL</span></div><div class="support-node">${icon("layers")}<strong>Entrega</strong><span>Docker / Linux</span></div></div>
      <div class="blueprint-note">${icon("check")}<span>Testes, organização e evolução do código.</span></div>
    </div>
    <figcaption id="blueprint-title"><span class="tiny-dot" aria-hidden="true"></span>Meu foco de desenvolvimento<span class="mono" aria-hidden="true">FIG. 01</span></figcaption>
  </figure>`;
}

function projectVisual(project, base) {
  if (!project.featured)
    return `<div class="project-mini-icon">${icon(project.icon || "code")}</div>`;

  const preview = project.image
    ? `<div class="browser-frame"><div class="browser-bar"><span aria-hidden="true">● ● ●</span><span>${escape(project.slug)} / preview</span></div><img src="${base}${escape(project.image.src)}" alt="${escape(project.image.alt)}" width="${project.image.width}" height="${project.image.height}" loading="lazy" decoding="async"></div>`
    : `<ol class="architecture-flow" aria-label="Responsabilidades no código de ${escape(project.name)}">${project.architecture.map((layer, index) => `<li><span class="architecture-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><div><strong>${escape(layer.name)}</strong><p>${escape(layer.detail)}</p></div>${index < project.architecture.length - 1 ? '<span class="architecture-arrow" aria-hidden="true">↓</span>' : ""}</li>`).join("")}</ol>`;
  return `<div class="project-visual"><div class="visual-label"><span class="mono">${escape(project.name.toUpperCase())}</span><span class="mono">${project.image ? "INTERFACE" : "ARQUITETURA"}</span></div>${preview}<div class="visual-foot"><span>${icon("code")} ${escape(project.category)}</span></div></div>`;
}

function projectCard(project, index, base) {
  const featured = Boolean(project.featured);
  return `<article class="project-card ${featured ? "project-featured" : "project-compact"}">
    ${projectVisual(project, base)}<div class="project-content"><div class="project-topline"><span class="mono">${String(index + 1).padStart(2, "0")} / ${escape(project.category)}</span>${featured ? '<span class="featured-label">Em destaque</span>' : ""}</div><p class="project-kind">${escape(project.kind)}</p><h3><a href="${base}projetos/${project.slug}/">${escape(project.name)}</a></h3><p>${escape(project.summary)}</p>${project.cardHighlights?.length ? `<ul class="project-proof">${project.cardHighlights.map((item) => `<li>${icon("check")} ${escape(item)}</li>`).join("")}</ul>` : ""}${tags(project.tags.slice(0, featured ? 6 : 4), project.tagLabel)}<a class="text-link project-link" href="${base}projetos/${project.slug}/">Explorar projeto <span class="sr-only">${escape(project.name)}</span>${icon("arrow")}</a></div>
  </article>`;
}

function heroSection() {
  return `<section class="hero container" aria-labelledby="hero-title">
    <div class="hero-copy"><p class="eyebrow"><span class="tiny-dot" aria-hidden="true"></span>${escape(profile.name.toUpperCase())}</p><h1 id="hero-title">${escape(profile.role)}</h1><p class="hero-headline">${escape(profile.headline)}</p><p class="hero-description">${escape(profile.introduction)}</p><div class="hero-actions"><a class="button button-primary" href="#projetos">Ver projetos ${icon("arrow")}</a>${externalLink(profile.linkedin, "LinkedIn", "button button-secondary")}</div><div class="hero-socials">${externalLink(profile.github, "GitHub")}<a class="text-link" href="#contato">Contato ${icon("arrow")}</a></div></div>
    ${blueprint()}
    <div class="hero-bottom"><span>${icon("pin")} ${escape(profile.location)}</span><div class="hero-stack" aria-label="Foco técnico"><span>Java</span><span>Spring Boot</span><span>REST APIs</span><span>SQL</span><span>Docker</span></div><a href="#experiencia" class="scroll-cue">Conheça minha experiência <span aria-hidden="true">↓</span></a></div>
  </section>`;
}

function projectsSection(base) {
  return `
  <section class="section projects-section" id="projetos" aria-labelledby="projects-title"><div class="container">
    ${sectionHeading("03", "PROJETOS SELECIONADOS", '<span id="projects-title">O código por trás<br>das soluções.</span>', "Projetos que mostram como organizo regras de negócio, persistência, segurança e testes.")}
    <div class="projects-grid">${projects.map((project, index) => projectCard(project, index, base)).join("")}</div>
    <div class="section-end"><span>Código, contexto e decisões técnicas em cada projeto.</span>${externalLink(profile.github + "?tab=repositories", "Todos os repositórios")}</div>
  </div></section>`;
}

function experienceSection() {
  return `<section class="section container experience-section" id="experiencia" aria-labelledby="experience-title">
    ${sectionHeading("02", "EXPERIÊNCIA PROFISSIONAL", '<span id="experience-title">Software na prática.</span>', "Uma base construída entre aplicações web, mobile, integrações e sistemas em produção.")}
    <div class="experience-layout"><aside class="experience-aside"><span class="large-brace" aria-hidden="true">{ }</span><p>Da regra de negócio<br>ao deploy.</p><span>Experiência em diferentes camadas do desenvolvimento, aplicada ao meu caminho em backend.</span></aside><div class="experience-list">${experiences.map((experience, index) => `<article class="experience-item${experience.current ? " experience-current" : ""}${experience.compact ? " experience-compact" : ""}"><div class="experience-marker" aria-hidden="true">${String(index + 1).padStart(2, "0")}</div><div class="experience-company"><p class="eyebrow company-name">${escape(experience.company)}</p>${experience.current ? '<span class="current-label">Atuação atual</span>' : ""}</div><h3>${escape(experience.role)}</h3><p class="experience-period">${escape(experience.period)}</p><p class="experience-meta"><span>${escape(experience.type)}</span><span>${escape(experience.location)}</span>${experience.mode ? `<span>${escape(experience.mode)}</span>` : ""}</p><p class="experience-summary">${escape(experience.summary)}</p>${experience.highlights.length ? `<ul class="detail-list">${experience.highlights.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>` : ""}${tags(experience.technologies)}</article>`).join("")}</div></div>
  </section>`;
}

function skillsSection() {
  const primarySkill = skills.find((skill) => skill.primary);
  return `
  <section class="section skills-section" id="competencias" aria-labelledby="skills-title"><div class="container">
    ${sectionHeading("04", "STACK & ENGENHARIA", '<span id="skills-title">Ferramentas com contexto.</span>', "Meu foco atual e as tecnologias que fazem parte da minha experiência e formação.")}
    <div class="skills-layout"><div class="primary-skill"><span class="eyebrow">FOCO PRINCIPAL</span><div class="primary-skill-icon">${icon("server")}</div><h3>${primarySkill.headline.map((line) => `<span>${escape(line)}</span>`).join(" ")}</h3><p>${escape(primarySkill.description)}</p>${tags(primarySkill.technologies)}<span class="mono">construir · testar · evoluir</span></div><div class="skills-grid">${skills
      .filter((skill) => !skill.primary)
      .map(
        (skill, index) =>
          `<article class="skill-group"><span class="mono skill-index">/ 0${index + 1}</span><h3>${escape(skill.name)}</h3><p>${escape(skill.description)}</p>${tags(skill.technologies)}</article>`,
      )
      .join("")}</div></div>
  </div></section>`;
}

function aboutSection() {
  return `<section class="section container about-section" id="sobre" aria-labelledby="about-title"><div class="about-copy"><p class="eyebrow"><span>01</span> SOBRE</p><h2 id="about-title">Uma visão ampla.<br>Uma direção clara.</h2>${profile.about.map((paragraph) => `<p>${escape(paragraph)}</p>`).join("")}${externalLink(profile.linkedin, "Mais sobre minha trajetória")}</div><aside class="delivery-note">${icon("server")}<p class="eyebrow">DO DESENVOLVIMENTO À PRODUÇÃO</p><h3>Backend, mobile e infraestrutura.</h3><p>${escape(profile.delivery)}</p>${tags(["Docker", "Linux", "Coolify", "Hostinger"])}</aside></section>`;
}

function educationSection() {
  return `<section class="section container education-section" id="formacao" aria-labelledby="education-title">${sectionHeading("05", "FORMAÇÃO ACADÊMICA", '<span id="education-title">Base técnica e formação.</span>')}<div class="education-grid">${education.map((item) => `<article class="education-block"><p class="eyebrow">${escape(item.institution)}</p><h3>${escape(item.course)}</h3><p class="education-period">${escape(item.period)}</p><p>${escape(item.description)}</p></article>`).join("")}</div></section>`;
}

function communitySection() {
  return `<section class="section trajectory-section" id="destaques" aria-labelledby="highlights-title"><div class="container">${sectionHeading("06", "DESTAQUES & ATIVIDADES", '<span id="highlights-title">Além da implementação.</span>')}<div class="activity-grid">${activities.map((activity) => `<article class="activity-item"><p class="eyebrow">${escape(activity.label)}</p><h3>${escape(activity.title)}</h3><p>${escape(activity.description)}</p></article>`).join("")}</div><figure class="recommendation"><p class="eyebrow">RECOMENDAÇÃO PROFISSIONAL</p><blockquote><p>${escape(recommendation.quote)}</p></blockquote><figcaption><strong>${escape(recommendation.author)}</strong><span>${escape(recommendation.relationship)}</span>${externalLink(profile.linkedin, "Ver perfil no LinkedIn")}</figcaption></figure><details class="courses"><summary>Cursos e certificações<span aria-hidden="true">+</span></summary><ul>${courses.map((course) => `<li><strong>${escape(course.name)}</strong><span>${escape(course.provider)}</span></li>`).join("")}</ul></details></div></section>`;
}

function contactSection() {
  return `
  <section class="contact-section" id="contato" aria-labelledby="contact-title"><div class="container contact-layout"><div><p class="eyebrow"><span>07</span> PRÓXIMA CONVERSA</p><h2 id="contact-title">Vamos falar<br>sobre <span>software?</span></h2><p>Para oportunidades em backend, projetos e boas conversas técnicas, estes são meus canais.</p></div><div class="contact-links"><a class="contact-email" href="mailto:${escape(profile.email)}"><span class="mono">E-MAIL</span><span>${escape(profile.email)}${icon("external")}</span></a><button type="button" class="copy-email text-link" data-email="${escape(profile.email)}" hidden>${icon("copy")}<span>Copiar e-mail</span></button><div class="contact-socials">${externalLink(profile.linkedin, "LinkedIn")}${externalLink(profile.github, "GitHub")}</div></div></div></section>`;
}

export function homePage(config) {
  const content = [
    heroSection(),
    aboutSection(),
    experienceSection(),
    projectsSection(config.base),
    skillsSection(),
    educationSection(),
    communitySection(),
    contactSection(),
  ].join("");
  return layout({
    ...config,
    content,
    title: profile.title,
  });
}
