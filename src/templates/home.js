import { profile, experiences, education, courses } from "../data/profile.js";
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
    ${projectVisual(project, base)}<div class="project-content"><div class="project-topline"><span class="mono">${String(index + 1).padStart(2, "0")} / ${escape(project.category)}</span>${featured ? '<span class="featured-label">Em destaque</span>' : ""}</div><h3><a href="${base}projetos/${project.slug}/">${escape(project.name)}</a></h3><p>${escape(project.summary)}</p>${project.cardHighlights?.length ? `<ul class="project-proof">${project.cardHighlights.map((item) => `<li>${icon("check")} ${escape(item)}</li>`).join("")}</ul>` : ""}${tags(project.tags.slice(0, featured ? 6 : 4))}<a class="text-link project-link" href="${base}projetos/${project.slug}/">Explorar projeto <span class="sr-only">${escape(project.name)}</span>${icon("arrow")}</a></div>
  </article>`;
}

function heroSection() {
  return `
  <section class="hero container" aria-labelledby="hero-title">
    <div class="hero-copy"><p class="eyebrow"><span class="tiny-dot" aria-hidden="true"></span> ${escape(profile.name.toUpperCase())} · ${escape(profile.role.toUpperCase())}</p><h1 id="hero-title">${escape(profile.headline[0])}<br><span>${escape(profile.headline[1])}</span></h1><p class="hero-description">${escape(profile.introduction)} Hoje, meu foco é <strong>${escape(profile.focus)}</strong>: ${escape(profile.focusDescription)}</p><div class="hero-actions"><a class="button button-primary" href="#projetos">Explorar projetos ${icon("arrow")}</a>${externalLink(profile.github, "GitHub", "button button-secondary")}</div><a class="hero-experience" href="#experiencia">Conheça minha experiência ${icon("arrow")}</a></div>
    ${blueprint()}
    <div class="hero-bottom"><span>${icon("pin")} ${escape(profile.location)}</span><div class="hero-stack" aria-label="Foco técnico"><span>Java</span><span>Spring Boot</span><span>REST APIs</span><span>SQL</span><span>Docker</span></div><a href="#projetos" class="scroll-cue" aria-label="Ir para projetos">Continue explorando <span aria-hidden="true">↓</span></a></div>
  </section>`;
}

function projectsSection(base) {
  return `
  <section class="section projects-section" id="projetos" aria-labelledby="projects-title"><div class="container">
    ${sectionHeading("01", "PROJETOS SELECIONADOS", '<span id="projects-title">O código por trás<br>das soluções.</span>', "Projetos que mostram como organizo regras de negócio, persistência, segurança e testes.")}
    <div class="projects-grid">${projects.map((project, index) => projectCard(project, index, base)).join("")}</div>
    <div class="section-end"><span>Código, contexto e decisões técnicas em cada projeto.</span>${externalLink(profile.github + "?tab=repositories", "Todos os repositórios")}</div>
  </div></section>`;
}

function experienceSection() {
  return `
  <section class="section container experience-section" id="experiencia" aria-labelledby="experience-title">
    ${sectionHeading("02", "EXPERIÊNCIA PROFISSIONAL", '<span id="experience-title">Software na prática.</span>', "Uma base construída entre aplicações web, mobile, integrações e sistemas em produção.")}
    <div class="experience-layout"><aside class="experience-aside"><span class="large-brace" aria-hidden="true">{ }</span><p>Da regra de negócio<br>ao deploy.</p><span>Experiência em diferentes camadas do desenvolvimento, aplicada ao meu caminho em backend.</span></aside><div class="experience-list">${experiences.map((experience, index) => `<article class="experience-item"><div class="experience-marker" aria-hidden="true">0${index + 1}</div><p class="eyebrow company-name">${escape(experience.company)}</p><h3>${escape(experience.role)}</h3><p class="experience-summary">${escape(experience.summary)}</p><ul class="detail-list">${experience.highlights.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>${tags(experience.technologies)}</article>`).join("")}</div></div>
  </section>`;
}

function skillsSection() {
  const primarySkill = skills.find((skill) => skill.primary);
  return `
  <section class="section skills-section" id="competencias" aria-labelledby="skills-title"><div class="container">
    ${sectionHeading("03", "STACK & ENGENHARIA", '<span id="skills-title">Ferramentas com contexto.</span>', "Meu foco atual e as tecnologias que fazem parte da minha experiência e formação.")}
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
  return `
  <section class="section container about-section" id="sobre" aria-labelledby="about-title">
    <div class="about-copy"><p class="eyebrow"><span>04</span> SOBRE & FORMAÇÃO</p><h2 id="about-title">Uma visão ampla.<br>Uma direção clara.</h2>${profile.about.map((paragraph) => `<p>${escape(paragraph)}</p>`).join("")}${externalLink(profile.linkedin, "Mais sobre minha trajetória")}</div>
    <div class="education-block"><div class="education-heading">${icon("code")}<span class="eyebrow">FORMAÇÃO ACADÊMICA</span></div><h3>${escape(education.course)}</h3><p>${escape(education.institution)}</p><span class="mono education-period">${escape(education.period)}</span><div class="achievement">${icon("check")}<span>${escape(education.achievement)}</span></div><details class="courses"><summary>Cursos e formação complementar<span aria-hidden="true">+</span></summary><ul>${courses.map((course) => `<li><strong>${escape(course.name)}</strong><span>${escape(course.provider)}</span></li>`).join("")}</ul></details></div>
  </section>`;
}

function contactSection() {
  return `
  <section class="contact-section" id="contato" aria-labelledby="contact-title"><div class="container contact-layout"><div><p class="eyebrow"><span>05</span> PRÓXIMA CONVERSA</p><h2 id="contact-title">Vamos falar<br>sobre <span>software?</span></h2><p>Para oportunidades em backend, projetos e boas conversas técnicas, estes são meus canais.</p></div><div class="contact-links"><a class="contact-email" href="mailto:${escape(profile.email)}"><span class="mono">E-MAIL</span><span>${escape(profile.email)}${icon("external")}</span></a><button type="button" class="copy-email text-link" data-email="${escape(profile.email)}" hidden>${icon("copy")}<span>Copiar e-mail</span></button><div class="contact-socials">${externalLink(profile.linkedin, "LinkedIn")}${externalLink(profile.github, "GitHub")}</div></div></div></section>`;
}

export function homePage(config) {
  const content = [
    heroSection(),
    projectsSection(config.base),
    experienceSection(),
    skillsSection(),
    aboutSection(),
    contactSection(),
  ].join("");
  return layout({
    ...config,
    content,
    title: `${profile.name} | Java & Spring Boot · Backend Developer`,
  });
}
