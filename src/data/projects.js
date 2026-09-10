/**
 * @typedef {{ label: string, url: string }} Repository
 * @typedef {{ title: string, description: string }} TechnicalDecision
 * @typedef {{ name: string, detail: string }} ArchitectureLayer
 * @typedef {{ src: string, alt: string, width: number, height: number, caption?: string }} ProjectImage
 * @typedef {Object} Project
 * @property {string} slug
 * @property {string} name
 * @property {string} category
 * @property {string} summary
 * @property {string[]} tags
 * @property {string} status
 * @property {Repository[]} repositories
 * @property {string} context
 * @property {string[]} features
 * @property {TechnicalDecision[]} decisions
 * @property {ArchitectureLayer[]} architecture
 * @property {string[]} quality
 * @property {boolean} [featured]
 * @property {string[]} [cardHighlights]
 * @property {string} [icon]
 * @property {string} [demo] URL de uma demonstração real e verificada.
 * @property {ProjectImage} [image]
 */

// Conteúdo conferido no código público, além dos READMEs.
// Evitar adicionar métricas, demos ou status de desenvolvimento sem evidência.
// Os diagramas representam camadas lógicas, não topologias de produção.
/** @type {Project[]} */
export const projects = [
  {
    slug: "task-manager",
    featured: true,
    cardHighlights: [
      "Autenticação JWT e acesso por usuário",
      "Testes, migrações e ambiente Docker",
    ],
    name: "Task Manager",
    category: "Aplicação Full Stack",
    summary:
      "Gestão de tarefas com autenticação JWT, organização por categorias e uma API Spring Boot integrada ao Angular.",
    tags: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "RabbitMQ",
      "Docker",
      "Angular",
    ],
    status: "Repositório público",
    repositories: [
      { label: "Backend", url: "https://github.com/nun-es/api-task" },
      { label: "Frontend", url: "https://github.com/nun-es/front-task" },
    ],
    context:
      "Organizar tarefas envolve mais que cadastrar itens: cada usuário precisa acompanhar seus prazos, separar atividades por categoria e consultar o que está pendente ou concluído. O projeto reúne esse fluxo em uma interface Angular e uma API Java.",
    features: [
      "Cadastro e autenticação de usuários com Spring Security e JWT.",
      "Criação, consulta, conclusão e exclusão de tarefas, com verificações de vínculo ao usuário.",
      "Categorias, filtros por situação e listagens paginadas.",
      "Publicação de mensagens de boas-vindas e lembretes de tarefas em filas RabbitMQ.",
      "Interface Angular 17 com proteção de rotas e interceptor de autenticação.",
    ],
    decisions: [
      {
        title: "Responsabilidades em camadas",
        description:
          "Controllers recebem as requisições, services concentram as regras e repositories fazem o acesso a dados. DTOs e MapStruct separam os contratos da API das entidades de persistência.",
      },
      {
        title: "Autenticação e acesso por usuário",
        description:
          "Spring Security e JWT identificam o usuário autenticado. As operações de consulta individual, conclusão e exclusão verificam a quem a tarefa pertence.",
      },
      {
        title: "Mensageria para notificações",
        description:
          "Um publisher usa RabbitTemplate para enviar mensagens às filas de boas-vindas e de tarefas, separando sua publicação do processamento posterior das notificações.",
      },
    ],
    architecture: [
      { name: "Angular", detail: "Interface e autenticação" },
      { name: "Spring Boot", detail: "API REST e regras" },
      { name: "PostgreSQL", detail: "Persistência com JPA" },
    ],
    quality: [
      "Testes de controllers, services e repositories com JUnit e Mockito.",
      "Migrações de banco versionadas com Flyway.",
      "Dockerfile e Docker Compose para a aplicação e o banco de dados.",
    ],
    image: {
      src: "assets/images/task-manager.webp",
      alt: "Interface do Task Manager com lista de tarefas, filtros por situação e categorias.",
      caption: "Interface do Task Manager, conectada à API Spring Boot.",
      width: 1583,
      height: 754,
    },
  },
  {
    slug: "rent-api",
    icon: "home",
    name: "Rent Management API",
    category: "API de gestão de aluguéis",
    summary:
      "Modelagem do ciclo de locação: proprietários, inquilinos, imóveis, contratos e geração de parcelas mensais.",
    tags: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "OpenAPI",
      "HATEOAS",
      "JUnit",
    ],
    status: "Repositório público",
    repositories: [
      { label: "Repositório", url: "https://github.com/nun-es/rent-api" },
    ],
    context:
      "A gestão de um aluguel conecta disponibilidade do imóvel, vínculo entre proprietário e inquilino, vigência do contrato e pagamentos. A API organiza essas relações e implementa regras para criação de contratos e confirmação de parcelas.",
    features: [
      "Cadastro e consulta de proprietários, inquilinos e imóveis.",
      "Criação de contratos com verificação de disponibilidade e atualização do status do imóvel.",
      "Geração das parcelas mensais a partir das datas e do valor do contrato.",
      "Confirmação de pagamento com verificação do proprietário vinculado ao contrato.",
      "Respostas com links HATEOAS e documentação interativa OpenAPI / Swagger.",
    ],
    decisions: [
      {
        title: "Regras no domínio de locação",
        description:
          "Services coordenam contratos, imóveis e pagamentos. A criação de um contrato valida as entidades envolvidas, altera o imóvel para alugado e gera as parcelas.",
      },
      {
        title: "Transações na criação de contratos",
        description:
          "O fluxo utiliza @Transactional para agrupar as alterações de contrato, disponibilidade do imóvel e geração de pagamentos em uma operação de banco.",
      },
      {
        title: "Contratos de API explícitos",
        description:
          "DTOs e MapStruct organizam entrada e saída de dados. OpenAPI descreve os endpoints e HATEOAS adiciona links de navegação às respostas.",
      },
    ],
    architecture: [
      { name: "REST Controllers", detail: "Endpoints e DTOs" },
      { name: "Services", detail: "Contratos e parcelas" },
      { name: "PostgreSQL", detail: "JPA e Flyway" },
    ],
    quality: [
      "Testes de services com JUnit e Mockito para os principais recursos.",
      "Migrações Flyway para versionar o esquema do PostgreSQL.",
      "Validações de estado do contrato e de vínculo na confirmação de pagamentos.",
    ],
  },
  {
    slug: "coffee-api",
    icon: "cup",
    name: "Coffee API",
    category: "API de catálogo e compras",
    summary:
      "Uma API Java para usuários, catálogo de cafés e compras, com regras de saldo, quantidade e estoque.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Spring Data JPA", "Maven"],
    status: "Repositório público",
    repositories: [
      { label: "Repositório", url: "https://github.com/nun-es/coffee-api" },
    ],
    context:
      "O projeto explora um fluxo de compra que precisa relacionar usuário, saldo disponível e estoque dos produtos. A API cadastra usuários, expõe um catálogo inicial de cafés e registra os itens e as quantidades compradas.",
    features: [
      "Cadastro, consulta e exclusão de usuários.",
      "Catálogo de cafés carregado na inicialização da aplicação.",
      "Compra de diferentes cafés com cálculo do valor total e da quantidade.",
      "Verificações de saldo e estoque, atualização dos valores e registro da compra.",
    ],
    decisions: [
      {
        title: "Fluxo de compra no service",
        description:
          "PurchaseService reúne a consulta ao usuário e aos cafés, o cálculo do total e as verificações de saldo e estoque antes de concluir o registro da compra.",
      },
      {
        title: "Valores com BigDecimal",
        description:
          "O cálculo de subtotais, total da compra e saldo utiliza BigDecimal, mantendo a representação decimal dos valores monetários.",
      },
      {
        title: "Separação entre API e persistência",
        description:
          "DTOs e mapeadores manuais organizam as entradas e respostas. Entidades JPA e repositories cuidam da persistência no PostgreSQL.",
      },
    ],
    architecture: [
      { name: "REST Controllers", detail: "Usuários, cafés e compras" },
      { name: "PurchaseService", detail: "Saldo, preço e estoque" },
      { name: "PostgreSQL", detail: "Entidades e repositories" },
    ],
    quality: [
      "Exceções específicas para estoque e saldo insuficientes.",
      "DTOs para os contratos de entrada e saída da API.",
      "Organização em controllers, services, repositories e mappers.",
    ],
  },
];
