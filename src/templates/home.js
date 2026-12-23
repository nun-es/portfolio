import {
  profile,
  experiences,
  education,
  courses,
  activities,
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

function profileOverview(base) {
  const current = experiences.find((experience) => experience.current);
  return `<aside class="profile-overview" aria-labelledby="overview-title">
    <div class="overview-top"><span class="mono">PERFIL PROFISSIONAL</span>${icon("code")}</div>
    <div class="overview-current"><p class="eyebrow"><span class="tiny-dot" aria-hidden="true"></span>ATUALMENTE</p><h2 id="overview-title">${escape(current.company)}</h2><p>${escape(current.role)}</p><span>${escape(current.period)}</span></div>
    <dl class="overview-facts"><div><dt>Foco de carreira</dt><dd>Backend · Java & Spring Boot</dd></div><div><dt>Experiência prática</dt><dd>APIs, integrações, web e mobile</dd></div><div><dt>Da implementação à produção</dt><dd>Docker, Linux e deploy</dd></div></dl>
    <a class="overview-link" href="${base}resumo/"><span>Ver currículo</span>${icon("arrow")}</a>
  </aside>`;
}

function projectVisual(project, base) {
  if (!project.featured)
    return `<div class="project-mini-icon">${icon(project.icon || "code")}</div>`;

  const showImage = project.image && !project.diagramOnCard;
  const preview = showImage
    ? `<div class="browser-frame"><div class="browser-bar"><span aria-hidden="true">● ● ●</span><span>${escape(project.slug)} / preview</span></div><img src="${base}${escape(project.image.src)}" alt="${escape(project.image.alt)}" width="${project.image.width}" height="${project.image.height}" loading="lazy" decoding="async"></div>`
    : `<ol class="architecture-flow" aria-label="${project.production ? "Fluxo da solução de" : "Responsabilidades no código de"} ${escape(project.name)}">${project.architecture.map((layer, index) => `<li><span class="architecture-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><div><strong>${escape(layer.name)}</strong><p>${escape(layer.detail)}</p></div>${index < project.architecture.length - 1 ? '<span class="architecture-arrow" aria-hidden="true">↓</span>' : ""}</li>`).join("")}</ol>`;
  return `<div class="project-visual"><div class="visual-label"><span class="mono">${escape(project.name.toUpperCase())}</span><span class="mono">${showImage ? "INTERFACE" : project.production ? "FLUXO DA SOLUÇÃO" : "ARQUITETURA"}</span></div>${preview}<div class="visual-foot"><span>${icon("code")} ${escape(project.category)}</span></div></div>`;
}

function projectCard(project, index, base) {
  const featured = Boolean(project.featured);
  return `<article class="project-card ${featured ? "project-featured" : "project-compact"}">
    ${projectVisual(project, base)}<div class="project-content"><div class="project-topline"><span class="mono">${String(index + 1).padStart(2, "0")} / ${escape(project.category)}</span>${featured ? `<span class="featured-label">${project.production ? "Em produção" : "Em destaque"}</span>` : ""}</div><p class="project-kind">${escape(project.kind)}</p><h3><a href="${base}projetos/${project.slug}/">${escape(project.name)}</a></h3><p>${escape(project.summary)}</p>${project.cardHighlights?.length ? `<ul class="project-proof">${project.cardHighlights.map((item) => `<li>${icon("check")} ${escape(item)}</li>`).join("")}</ul>` : ""}${tags(project.tags.slice(0, featured ? 6 : 4), project.tagLabel)}<div class="project-actions"><a class="text-link project-link" href="${base}projetos/${project.slug}/">Explorar projeto <span class="sr-only">${escape(project.name)}</span>${icon("arrow")}</a>${project.repositories.length ? externalLink(project.repositories[0].url, "Ver código", "text-link project-source") : ""}</div></div>
  </article>`;
}

function heroSection(base) {
  return `<div class="hero-stage">
    <video class="hero-video" data-src="${base}assets/video/hero-vortex-loop.mp4" muted loop playsinline aria-hidden="true" tabindex="-1"></video>
    <section class="hero container" aria-labelledby="hero-title">
    <div class="hero-copy"><p class="eyebrow"><span class="tiny-dot" aria-hidden="true"></span>${escape(profile.name.toUpperCase())} <span class="hero-label">DESENVOLVIMENTO DE SOFTWARE</span></p><h1 id="hero-title">Desenvolvedor de software.<span>Foco em Java<br>& Spring Boot.</span></h1><p class="hero-description">${escape(profile.introduction)}</p><div class="hero-actions"><a class="button button-primary" href="#projetos">Ver projetos ${icon("arrow")}</a><a class="button button-secondary" href="#contato">Entrar em contato ${icon("mail")}</a></div><div class="hero-socials">${externalLink(profile.linkedin, "LinkedIn")}${externalLink(profile.github, "GitHub")}<a class="text-link" href="${base}resumo/">Currículo ${icon("arrow")}</a></div></div>
    ${profileOverview(base)}
    <div class="hero-bottom"><span>${icon("pin")} ${escape(profile.location)}</span><div class="hero-stack" aria-label="Foco técnico"><span>Java</span><span>Kotlin</span><span>Spring Boot</span><span>REST APIs</span><span>SQL</span><span>Docker</span></div><a href="#experiencia" class="scroll-cue">Conheça minha experiência <span aria-hidden="true">↓</span></a></div>
    </section>
  </div>`;
}

function evidenceSection(base) {
  return `<nav class="evidence-strip container" aria-label="Conheça meu trabalho"><a href="${base}projetos/avaliacao-projetos-integradores/"><span class="evidence-icon">${icon("layers")}</span><span><strong>Projeto em uso real</strong><span>Avaliações de ADS e SI, a cada semestre.</span></span>${icon("arrow")}</a><a href="${base}projetos/rent-api/"><span class="evidence-icon">${icon("server")}</span><span><strong>Backend com contexto</strong><span>Contratos, pagamentos e autorização na Rent API.</span></span>${icon("arrow")}</a><a href="${base}projetos/task-manager/"><span class="evidence-icon">${icon("code")}</span><span><strong>Uma solução completa</strong><span>API Spring Boot integrada a uma interface Angular.</span></span>${icon("arrow")}</a></nav>`;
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
  return `<section class="section trajectory-section" id="destaques" aria-labelledby="highlights-title"><div class="container">${sectionHeading("06", "DESTAQUES & ATIVIDADES", '<span id="highlights-title">Além da implementação.</span>')}<div class="activity-grid">${activities.map((activity) => `<article class="activity-item"><p class="eyebrow">${escape(activity.label)}</p><h3>${escape(activity.title)}</h3><p>${escape(activity.description)}</p></article>`).join("")}</div><details class="courses"><summary>Cursos e certificações<span aria-hidden="true">+</span></summary><ul>${courses.map((course) => `<li><strong>${escape(course.name)}</strong><span>${escape(course.provider)}${course.year ? ` · ${escape(course.year)}` : ""}</span></li>`).join("")}</ul></details></div></section>`;
}

function contactSection(base) {
  return `
  <section class="contact-section" id="contato" aria-labelledby="contact-title"><video class="section-video" data-src="${base}assets/video/hero-vortex-loop.mp4" muted loop playsinline aria-hidden="true" tabindex="-1"></video><div class="container contact-layout"><div><p class="eyebrow"><span>07</span> PRÓXIMA CONVERSA</p><h2 id="contact-title">Vamos falar<br>sobre <span>software?</span></h2><p>Para oportunidades em backend, projetos e boas conversas técnicas, estes são meus canais.</p></div><div class="contact-links"><a class="contact-email" href="mailto:${escape(profile.email)}"><span class="mono">E-MAIL</span><span>${escape(profile.email)}${icon("external")}</span></a><button type="button" class="copy-email text-link" data-email="${escape(profile.email)}" hidden>${icon("copy")}<span>Copiar e-mail</span></button><div class="contact-socials">${externalLink(profile.linkedin, "LinkedIn")}${externalLink(profile.github, "GitHub")}<a class="text-link" href="tel:${escape(profile.phone)}"><span>Telefone</span> ${escape(profile.phoneLabel)}</a></div></div></div></section>`;
}

export function homePage(config) {
  const content = [
    heroSection(config.base),
    evidenceSection(config.base),
    aboutSection(),
    experienceSection(),
    projectsSection(config.base),
    skillsSection(),
    educationSection(),
    communitySection(),
    contactSection(config.base),
  ].join("");
  return layout({
    ...config,
    content,
    title: profile.title,
  });
}
