import { experiences, courses, education } from "./profile.js";

// Conteúdo do PDF enviado pelo autor e das atualizações confirmadas na conversa.
export const resumeProfile = {
  name: "Igor Nunes Leandro",
  title: "Desenvolvedor Backend · Java, Kotlin e Spring Boot",
  location: "Crato, Ceará, Brasil",
  phone: "(88) 99607-5018",
  phoneUrl: "tel:+5588996075018",
  summary:
    "Desenvolvedor de software com foco em backend Java, Kotlin e Spring Boot. Experiência na manutenção e evolução de sistemas corporativos, incluindo PDV com Java e Kotlin, APIs REST, regras de negócio, controle de acesso e bancos de dados relacionais. Atuação também com Laravel, React e TypeScript em sistemas de serviços, além de Docker e ambientes Linux. Projetos próprios e institucionais conectam essa experiência a demandas reais de gestão e avaliação acadêmica.",
};

export const resumeSkills = [
  { label: "Backend e linguagens", items: "Java · Kotlin · Spring Boot · Spring Web · Spring Data JPA · Spring Security · PHP · Laravel" },
  { label: "APIs e segurança", items: "REST · JSON · JWT · RBAC · Validação · Tratamento de exceções" },
  { label: "Dados e persistência", items: "SQL · PostgreSQL · MySQL · JPA · Hibernate · Flyway" },
  { label: "Testes e mensageria", items: "JUnit · Mockito · RabbitMQ" },
  { label: "Frontend", items: "React · TypeScript" },
  { label: "Ferramentas e práticas", items: "Git · Docker · Docker Compose · Linux · Maven · Gradle · Swagger / OpenAPI · POO · Clean Code · Code review · Scrum" },
];

const highlights = {
  "Eres Informática": [
    "Manutenção e evolução de PDV com Java e Kotlin, com correções, melhorias e implementação de regras de negócio.",
    "Criação e otimização de APIs REST, tratamento centralizado de exceções e integração entre componentes.",
    "Refatoração do controle de acesso, transferindo regras de autorização para serviços dedicados em Java e Kotlin.",
    "Sustentação e modernização gradual de sistemas legados, preservando regras existentes.",
    "Desenvolvimento de sistemas de ordens de serviço com Laravel, PHP, React e TypeScript, utilizando Git e code review.",
  ],
  "NexTI UniFAP": [
    "Desenvolvimento de plataforma de gestão de estágios, com perfis de acesso, documentos e processos acadêmicos.",
    "Desenvolvimento e consumo de APIs, regras de negócio e integração entre backend e interface, com atuação em Python/Django e Go/Gin.",
    "Contribuição para automações que reduziram em aproximadamente 40% o tempo de cadastro e acompanhamento manual.",
    "Uso de Docker, Docker Compose, Git e code review, com participação em planning, refinamentos, reviews e retrospectivas.",
  ],
};

export const resumeExperiences = experiences
  .filter((item) => highlights[item.company])
  .map((item) => ({ ...item, role: "Desenvolvedor Full Stack", highlights: highlights[item.company] }));

export const resumeEducation = education.map((item, index) => ({
  ...item,
  period: index === 0 ? "2024 — Conclusão prevista em 2026" : item.period,
}));

export const resumeCourses = courses.slice(0, 3).map((course) => ({ ...course, year: "2025" }));
