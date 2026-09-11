import { experiences, courses, education } from "./profile.js";
import { projects } from "./projects.js";

// Conteúdo do PDF enviado pelo autor e das atualizações confirmadas na conversa.
export const resumeProfile = {
  name: "Igor Nunes Leandro",
  title: "Desenvolvedor Backend · Java, Kotlin e Spring Boot",
  location: "Crato, Ceará, Brasil",
  phone: "(88) 99607-5018",
  phoneUrl: "tel:+5588996075018",
  summary:
    "Desenvolvedor backend com experiência em Java, Kotlin e Spring Boot na evolução de sistemas corporativos, APIs REST, regras de negócio, segurança e bancos relacionais. Atuação com Docker e Linux, além de projetos próprios com testes automatizados, mensageria e aplicações em produção.",
};

export const resumeSkills = [
  { label: "Backend", items: "Java · Kotlin · Spring Boot · Spring Web · Spring Data JPA · Spring Security · REST · JWT" },
  { label: "Dados e qualidade", items: "PostgreSQL · MySQL · Hibernate · Flyway · JUnit · Mockito · RabbitMQ" },
  { label: "Outras tecnologias", items: "PHP · Laravel · Python · Django · Go · Gin · React · TypeScript" },
  { label: "Ferramentas", items: "Git · Docker · Linux · Maven · Gradle · Swagger / OpenAPI" },
];

const highlights = {
  "Eres Informática": [
    "Manutenção e evolução de PDV em Java e Kotlin, implementando regras de negócio, correções e melhorias.",
    "Manutenção e evolução de PDV em Flutter e Dart, implementando novos recursos, correções e melhorias.",
    "Criação e otimização de APIs REST, integrações e tratamento centralizado de exceções.",
    "Refatoração do controle de acesso para serviços dedicados e modernização gradual de sistemas legados.",
    "Desenvolvimento de sistema de ordens de serviço com PHP/Laravel, React, TypeScript e Docker.",
  ],
  "NexTI UniFAP": [
    "Desenvolvimento de APIs e regras de negócio com Python/Django e Go/Gin para sistemas acadêmicos e sociais.",
    "Automação de processos da plataforma de estágios, reduzindo em aproximadamente 40% o trabalho manual de cadastro e acompanhamento.",
    "Persistência com PostgreSQL e MongoDB, conteinerização com Docker e colaboração via Git e code review.",
  ],
};

export const resumeExperiences = experiences
  .filter((item) => highlights[item.company])
  .map((item) => ({ ...item, role: "Desenvolvedor Full Stack", highlights: highlights[item.company] }));

const resumeProjectDetails = {
  "avaliacao-projetos-integradores": {
    kind: "Projeto institucional · Em produção",
    summary: "Sistema solicitado pela coordenação de ADS e SI para digitalizar as avaliações semestrais dos Projetos Integradores. Os alunos acessam os critérios por QR Code, enquanto a coordenação centraliza os projetos e rastreia as avaliações realizadas por cada aluno.",
  },
  "gestao-estoque-ordens-servico": {
    kind: "SaaS multiempresa · Em finalização",
    summary: "SaaS comercial para gestão de produtos, estoque, clientes e ordens de serviço. A solução isola os dados de cada empresa, controla o acesso e acompanha atendimentos por status, fotos e histórico; o primeiro cliente aguarda a implantação.",
  },
};

export const resumeProjects = ["avaliacao-projetos-integradores", "gestao-estoque-ordens-servico"]
  .map((slug) => ({
    ...projects.find((project) => project.slug === slug),
    ...resumeProjectDetails[slug],
  }));

export const resumeEducation = education.map((item, index) => ({
  ...item,
  period: index === 0 ? "2024 — Conclusão prevista em 2026" : item.period,
}));

export const resumeCourses = courses.slice(0, 3).map((course) => ({ ...course, year: "2025" }));
