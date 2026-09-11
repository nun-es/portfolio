import { profile } from "../data/profile.js";
import { resumeProfile, resumeSkills, resumeExperiences, resumeProjects, resumeEducation, resumeCourses } from "../data/resume.js";
import { escape, externalLink, icon, layout } from "./shared.js";

export function resumePage(config) {
  const content = `<div class="container resume-page">
    <div class="resume-toolbar"><a class="text-link" href="${config.base}">← Voltar ao portfólio</a><div class="resume-actions"><a class="button button-primary" href="${config.base}assets/documents/igor-nunes-curriculo.pdf" download>Baixar currículo (PDF · PT)${icon("arrow")}</a><a class="button button-secondary" href="${config.base}assets/documents/igor-nunes-resume-en.pdf" download>Baixar currículo (PDF · EN)${icon("arrow")}</a><button class="button button-secondary print-resume" type="button" hidden>Imprimir / salvar PDF ${icon("arrow")}</button></div></div>
    <article class="resume-document" aria-labelledby="resume-title">
      <header class="resume-header"><p class="eyebrow">CURRÍCULO</p><h1 id="resume-title">${escape(resumeProfile.name)}</h1><p class="resume-focus">${escape(resumeProfile.title)}</p><div class="resume-contacts"><span>${escape(resumeProfile.location)}</span><a href="${escape(resumeProfile.phoneUrl)}">${escape(resumeProfile.phone)}</a><a href="mailto:${escape(profile.email)}">${escape(profile.email)}</a></div><div class="resume-socials">${externalLink(profile.linkedin, "LinkedIn")}${externalLink(profile.github, "GitHub")}</div></header>
      <section><h2>Perfil profissional</h2><p>${escape(resumeProfile.summary)}</p></section>
      <section><h2>Competências técnicas</h2><dl class="resume-skills">${resumeSkills.map((skill) => `<div><dt>${escape(skill.label)}</dt><dd>${escape(skill.items)}</dd></div>`).join("")}</dl></section>
      <section><h2>Experiência profissional</h2>${resumeExperiences.map((item) => `<article class="resume-item"><div class="resume-item-heading"><h3>${escape(item.company)}</h3><p>${escape(item.period)}</p></div><p class="resume-role"><span>${escape(item.role)}</span> · <span>${escape(item.type)}</span></p><ul class="resume-bullets">${item.highlights.map((highlight) => `<li>${escape(highlight)}</li>`).join("")}</ul></article>`).join("")}</section>
      <div class="resume-secondary">
        <section><h2>Projetos selecionados</h2><div class="resume-projects-list">${resumeProjects.map((project) => `<article class="resume-item"><h3><a href="${config.base}projetos/${project.slug}/">${escape(project.name)}</a></h3><p class="resume-project-kind">${escape(project.kind)}</p><p>${escape(project.summary)}</p>${project.tags.length ? `<p class="resume-tech">${escape(project.tags.slice(0, 6).join(" · "))}</p>` : ""}</article>`).join("")}</div></section>
        <div class="resume-aside"><section><h2>Formação acadêmica</h2>${resumeEducation.map((item) => `<article class="resume-item"><h3>${escape(item.course)}</h3><p>${escape(item.institution)}</p><p>${escape(item.period)}</p></article>`).join("")}</section>
        <section><h2>Cursos e formação complementar</h2><ul class="resume-courses">${resumeCourses.map((course) => `<li><strong>${escape(course.name)}</strong><span>${escape(course.provider)} · ${escape(course.year)}</span></li>`).join("")}</ul></section></div>
        <p class="resume-source">Mais projetos e decisões técnicas: <a href="${escape(config.siteUrl)}">${escape(config.siteUrl)}</a></p>
      </div>
    </article>
  </div>`;
  return layout({ ...config, content, title: `Currículo | ${profile.name}`, path: "resumo/" });
}
