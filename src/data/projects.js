/**
 * @typedef {Object} Project
 * @property {string} slug Endereço estável da página.
 * @property {string} name
 * @property {string} category
 * @property {string} kind Projeto pessoal, comercial, acadêmico ou estudo técnico.
 * @property {string} summary
 * @property {string} context
 * @property {string} status
 * @property {string[]} tags Tecnologias confirmadas ou conceitos, conforme tagLabel.
 * @property {string} [tagLabel]
 * @property {{label: string, url: string}[]} repositories Vazio se o link não foi confirmado.
 * @property {string[]} features
 * @property {{title: string, description: string}[]} decisions
 * @property {{name: string, detail: string}[]} architecture
 * @property {string} [architectureTitle]
 * @property {string} [architectureIntro]
 * @property {string[]} quality
 * @property {string} [period]
 * @property {boolean} [production] Uso em produção confirmado pelo autor.
 * @property {boolean} [featured]
 * @property {string[]} [cardHighlights]
 * @property {string} [icon]
 * @property {string} [demo]
 * @property {{src: string, alt: string, width: number, height: number, caption?: string}} [image]
 * @property {boolean} [diagramOnCard] Mantém o diagrama no card da Home mesmo quando há image.
 * @property {string} [repositoryNotice]
 * @property {{intro: string, sections: {title: string, description: string}[]}} [technicalDocumentation]
 */
/** @type {Project[]} */
export const projects = [
  {
    slug: "opspilot",
    featured: true,
    name: "OpsPilot",
    category: "Operações de suporte",
    kind: "Projeto pessoal · Backend",
    summary:
      "API para equipes de suporte de várias empresas, com triagem de tickets por IA, sugestão de incidentes, prazos de SLA e mensageria com Transactional Outbox.",
    tags: [
      "Java 21",
      "Spring Boot",
      "PostgreSQL",
      "RabbitMQ",
      "pgvector",
      "Docker",
      "Testcontainers",
      "Ollama",
    ],
    status: "Versão 1.0.0 · Repositório público",
    period: "Desde setembro de 2026",
    repositories: [
      {
        label: "Backend",
        url: "https://github.com/nun-es/opspilot-api",
      },
      {
        label: "Frontend",
        url: "https://github.com/nun-es/opspilot-front",
      },
    ],
    cardHighlights: [
      "IA apoiada em tickets parecidos já resolvidos (RAG)",
      "Eventos preservados se o RabbitMQ cair (Outbox)",
      "Mais de 600 testes automatizados e CI",
    ],
    context:
      "Uma equipe de suporte precisa decidir rápido o que é urgente, quem atende e se vários chamados têm a mesma origem. O OpsPilot reúne tickets, equipes, serviços e prazos de SLA de várias empresas e usa IA para apoiar a triagem. A decisão final é sempre de uma pessoa.",
    features: [
      "Empresas, usuários, equipes e serviços, com os dados de cada empresa isolados.",
      "Autenticação JWT e permissões por papel: administrador, gestor, atendente e cliente.",
      "Tickets com responsável, equipe, comentários e histórico de alterações.",
      "Políticas de SLA por serviço e prioridade, com prazos de primeira resposta e de resolução e alertas.",
      "Análise por IA que sugere prioridade, tipo, equipe e próximas ações, para a equipe aceitar ou rejeitar.",
      "Sugestão de incidente a partir de tickets relacionados, com atualização em tempo real.",
    ],
    decisions: [
      {
        title: "Transactional Outbox",
        description:
          "O evento é gravado no PostgreSQL na mesma transação da alteração que o gerou. Se o RabbitMQ estiver fora do ar, o evento continua pendente e é publicado depois, com novas tentativas em intervalos crescentes.",
      },
      {
        title: "Consumidores que toleram repetição",
        description:
          "A entrega é de pelo menos uma vez, então a mesma mensagem pode chegar de novo. Análise, embeddings e correlação são idempotentes por ticket e empresa. As falhas que persistem vão para uma dead-letter queue.",
      },
      {
        title: "RAG dentro do PostgreSQL",
        description:
          "Quando um ticket é resolvido, a solução vira um vetor salvo com pgvector. Um ticket novo busca até cinco soluções parecidas da mesma empresa e envia esse contexto ao modelo no Ollama.",
      },
      {
        title: "Limites documentados",
        description:
          "O reprocessamento das dead-letter queues é manual, e as atualizações em tempo real funcionam com uma única instância da API. O README explica o impacto e o caminho para evoluir cada ponto.",
      },
    ],
    architecture: [
      {
        name: "React",
        detail: "Interface web da operação",
      },
      {
        name: "API Spring Boot",
        detail: "REST, regras e consumidores",
      },
      {
        name: "PostgreSQL + pgvector",
        detail: "Dados, Outbox e busca vetorial",
      },
      {
        name: "RabbitMQ",
        detail: "Eventos, retry e DLQ",
      },
      {
        name: "Ollama",
        detail: "Análise e embeddings",
      },
    ],
    quality: [
      "Mais de 600 testes com JUnit 5, Mockito e Testcontainers.",
      "GitHub Actions compila o projeto e roda os testes em cada push e pull request da main.",
      "Migrações Flyway para versionar o esquema do PostgreSQL.",
      "Docker Compose com a API, o banco, o broker e os modelos de IA.",
    ],
    image: {
      src: "assets/images/opspilot-ticket-analysis.webp",
      alt: "Tela do OpsPilot com a análise de um ticket por IA, a sugestão de prioridade e um caso parecido já resolvido.",
      width: 1600,
      height: 900,
      caption: "Análise de um ticket com IA. Os dados da tela são de exemplo.",
    },
    diagramOnCard: true,
  },
  {
    slug: "avaliacao-projetos-integradores",
    technicalDocumentation: {
      sections: [{ title: "Fluxo acadêmico implementado", description: "Controllers Laravel integram React e TypeScript via Inertia. A coordenação importa projetos por CSV, gera QR Codes em lote e exporta resultados. O envio do aluno exige dez notas entre 0 e 10, valida o domínio do e-mail institucional e verifica avaliações anteriores do mesmo projeto." }],
    },
    featured: true,
    production: true,
    name: "Avaliação de Projetos Integradores",
    category: "Avaliação digital",
    kind: "Projeto para a coordenação · Em produção",
    summary:
      "Sistema solicitado pela coordenação de ADS e Sistemas de Informação, usado em produção a cada semestre. Alunos avaliam os projetos e o coordenador acompanha quais projetos cada aluno avaliou.",
    tags: ["Laravel", "React", "TypeScript", "PostgreSQL", "Docker"],
    status: "Em produção · Uso semestral",
    repositories: [],
    context:
      "O coordenador dos cursos de Sistemas de Informação e Análise e Desenvolvimento de Sistemas solicitou um sistema para organizar a avaliação dos Projetos Integradores. A solução permite que os alunos avaliem os projetos e que a coordenação tenha acesso a todos eles, com visibilidade sobre quais projetos cada aluno avaliou. O sistema está em produção e é utilizado a cada semestre nas avaliações.",
    features: [
      "Avaliação dos Projetos Integradores pelos alunos dos cursos de ADS e Sistemas de Informação.",
      "Acesso aos critérios de avaliação por QR Code.",
      "Avaliação digital com critérios de clareza, originalidade, impacto e execução.",
      "Acesso do coordenador a todos os projetos.",
      "Consulta, pela coordenação, de quais projetos cada aluno avaliou.",
    ],
    cardHighlights: [
      "Solicitado pelo coordenador dos cursos de ADS e Sistemas de Informação",
      "Em produção, com uso recorrente a cada semestre",
      "Rastreabilidade das avaliações por aluno para a coordenação",
    ],
    decisions: [],
    architecture: [
      {
        name: "QR Code",
        detail: "Entrada do aluno na avaliação",
      },
      {
        name: "React / TypeScript",
        detail: "Interface de avaliação e painel com Inertia",
      },
      {
        name: "Laravel",
        detail: "Controllers Laravel e validação de avaliações",
      },
      {
        name: "PostgreSQL",
        detail: "Projetos, critérios e avaliações",
      },
      {
        name: "Coordenação",
        detail: "Acompanhamento e rastreabilidade",
      },
    ],
    architectureTitle: "Arquitetura da solução",
    architectureIntro:
      "Do acesso por QR Code ao acompanhamento das avaliações no painel da coordenação.",
    quality: [],
  },
  {
    slug: "gestao-estoque-ordens-servico",
    featured: true,
    name: "Sistema de Gestão de Estoque e Serviços Prestados ao Cliente",
    category: "Gestão de estoque e ordens de serviço",
    kind: "Projeto comercial · Em finalização",
    summary:
      "Sistema web multiempresa para gestão de produtos, estoque, clientes e ordens de serviço. Desenvolvido para comercialização, está em finalização, com o primeiro cliente aguardando a conclusão e a implantação.",
    tags: ["React", "TypeScript", "Laravel", "PostgreSQL", "Docker"],
    status: "Em finalização · Implantação pendente",
    repositories: [],
    repositoryNotice: "Repositório privado por se tratar de um produto comercial.",
    technicalDocumentation: {
      endpoints: [
        { method: "GET", path: "/products", description: "Listagem paginada de produtos com filtros de estoque." },
        { method: "PATCH", path: "/service-orders/{orderId}/stage", description: "Atualização da etapa da ordem de serviço." },
        { method: "POST", path: "/service-orders/{orderId}/payments/{paymentId}/confirm", description: "Confirmação de pagamento vinculada à ordem e à empresa." },
      ],
      intro: "Visão pública e resumida do produto, sem exposição de código-fonte, dados de clientes ou configurações privadas. O modelo abaixo representa os conceitos do negócio, não o esquema físico do banco.",
      sections: [
        {
          title: "Responsabilidades por camada",
          description: "React e TypeScript usam Inertia para integrar a interface ao Laravel 12. Controllers coordenam as requisições, Form Requests validam entradas, Policies autorizam operações e services concentram regras de estoque, ordens de serviço e pagamentos. Models Eloquent e migrations organizam a persistência em PostgreSQL.",
        },
        {
          title: "Modelo de dados conceitual",
          description: "Empresas agrupam usuários, clientes, produtos e ordens de serviço por company_id. Ordens possuem itens de produtos, serviços e pagamentos; produtos possuem movimentações de estoque. Pagamentos usam chaves de idempotência por empresa e relacionamentos compostos para preservar o vínculo entre empresa e registros financeiros.",
        },
        {
          title: "Controle de acesso e isolamento",
          description: "Login por e-mail e senha com sessão Laravel, regeneração da sessão e limitação de tentativas. Rotas protegidas por auth e autorização via Gates e Policies verificam empresa e usuário ativo. Consultas são restritas à empresa; operações financeiras exigem perfil de proprietário.",
        },
        {
          title: "Ambiente e estágio de implantação",
          description: "Dockerfile multi-stage separa dependências Composer, build Vite e aplicação PHP-FPM. Docker Compose define aplicação, worker de fila, Nginx e PostgreSQL, além dos serviços de integração WhatsApp. GitHub Actions configura build e execução do PHPUnit; não há workflow de deploy automático nos arquivos analisados. A implantação do primeiro cliente permanece pendente.",
        },
      ],
    },
    context:
      "A gestão de serviços prestados ao cliente envolve produtos, estoque, acompanhamento dos atendimentos e o histórico de cada ordem de serviço. Desenvolvi um sistema web multiempresa para reunir essas informações, com controle de acesso e isolamento dos dados de cada empresa. O projeto tem finalidade comercial e está em fase de finalização, com o primeiro cliente aguardando a conclusão e a implantação da solução.",
    features: [
      "Gestão de produtos, estoque, clientes, serviços e ordens de serviço.",
      "Movimentações de estoque e controle de estoque mínimo.",
      "Acompanhamento dos serviços por status e histórico de atendimentos.",
      "Registros fotográficos dos serviços prestados.",
      "Controle de acesso e isolamento dos dados por empresa.",
    ],
    cardHighlights: [
      "Primeiro cliente aguardando a finalização e a implantação",
      "Operação multiempresa com isolamento de dados e controle de acesso",
      "Estoque e ordens de serviço com fotos, status e histórico",
    ],
    decisions: [
      {
        title: "Isolamento dos dados por empresa",
        description:
          "O sistema organiza os dados por empresa e aplica controle de acesso para separar as informações de cada operação.",
      },
      {
        title: "Acompanhamento dos serviços",
        description:
          "Status, registros fotográficos e histórico de atendimentos permitem acompanhar os serviços prestados ao cliente.",
      },
      {
        title: "Transações e concorrência",
        description:
          "Services de estoque e pagamentos usam DB::transaction e lockForUpdate para coordenar alterações de saldo e registros relacionados. Os testes incluem rollback e prevenção de consumo duplicado de itens.",
      },
    ],
    architecture: [
        { name: "React / TypeScript + Inertia", detail: "Interface integrada ao backend Laravel" },
        { name: "Controllers / Form Requests / Policies", detail: "Requisições, validação e autorização por empresa" },
        { name: "Services Laravel", detail: "Estoque, ordens de serviço e pagamentos transacionais" },
        { name: "PostgreSQL", detail: "Dados organizados por empresa" },
    ],
    quality: [
      "Testes PHPUnit de isolamento entre empresas, acesso de visitantes e restrições de operações financeiras por perfil.",
      "Testes de estoque insuficiente, rollback, consumo único e devolução de itens de ordens de serviço.",
      "Suítes para pagamentos, caixa, páginas Inertia, notificações e job de WhatsApp; implementação inspecionada, sem execução nesta análise.",
    ],
  },
  {
    slug: "rent-api",
    technicalDocumentation: {
      sections: [{ title: "Contratos e pagamentos transacionais", description: "ContractService valida proprietário, inquilino e imóvel disponível; cria o contrato, altera o imóvel para alugado e gera parcelas mensais na mesma transação. PaymentService verifica o proprietário informado e aceita confirmação apenas de parcelas pendentes ou vencidas. Há testes JUnit e Mockito para esses services." }],
    },
    icon: "home",
    name: "API de Gestão de Aluguéis",
    category: "API de gestão de aluguéis",
    summary:
      "API Java com Spring Boot para imóveis, contratos e parcelas mensais, com criação transacional da locação e validações de vínculo na confirmação de pagamentos.",
    tags: [
      "Java 21",
      "Spring Boot 3.5",
      "Spring Data JPA",
      "Hibernate",
      "PostgreSQL",
      "Flyway",
      "MapStruct",
      "JUnit 5",
      "Mockito",
      "Swagger",
      "HATEOAS",
    ],
    status: "Repositório público",
    repositories: [
      {
        label: "Repositório",
        url: "https://github.com/nun-es/rent-api",
      },
    ],
    context:
      "A gestão de um aluguel conecta disponibilidade do imóvel, vínculo entre proprietário e inquilino, vigência do contrato e pagamentos. A API organiza essas relações e implementa regras para criação de contratos e confirmação de parcelas.",
    features: [
      "Cadastro e consulta de proprietários, inquilinos e imóveis.",
      "Criação de contratos com verificação de disponibilidade e atualização do status do imóvel.",
      "Geração das parcelas mensais a partir das datas e do valor do contrato.",
      "Confirmação de pagamento com verificação do proprietário vinculado ao contrato.",
      "Respostas com links HATEOAS e documentação interativa OpenAPI / Swagger.",
      "Validação de papéis de proprietário e inquilino no domínio de locação.",
      "Estados do ciclo de locação, como ativos, expirados, pagos, vencidos e cancelados.",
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
      {
        title: "Papéis e vínculos no domínio",
        description:
          "O domínio valida papéis e vínculos das entidades; essas verificações não representam autenticação do solicitante.",
      },
    ],
    architecture: [
      {
        name: "REST Controllers",
        detail: "Endpoints e DTOs",
      },
      {
        name: "Services",
        detail: "Contratos e parcelas",
      },
      {
        name: "PostgreSQL",
        detail: "JPA e Flyway",
      },
    ],
    quality: [
      "Testes de services com JUnit e Mockito para os principais recursos.",
      "Migrações Flyway para versionar o esquema do PostgreSQL.",
      "Validações de estado do contrato e de vínculo na confirmação de pagamentos.",
    ],
    featured: true,
    kind: "Projeto pessoal · Backend",
    cardHighlights: [
      "Contratos, pagamentos e estados do ciclo de locação",
      "Transações e validações do domínio de locação",
    ],
  },
  {
    slug: "task-manager",
    technicalDocumentation: {
      sections: [{ title: "Identidade, paginação e mensageria", description: "TaskService associa tarefas ao usuário do JWT, verifica propriedade na consulta individual, conclusão e exclusão e oferece listagens paginadas por usuário. EmailPublisher publica boas-vindas e lembretes em RabbitMQ; TaskScheduled solicita lembretes periodicamente. Os testes incluem acesso indevido, recursos inexistentes e prevenção de incremento repetido de pontos." }],
    },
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
      {
        label: "Backend",
        url: "https://github.com/nun-es/api-task",
      },
      {
        label: "Frontend",
        url: "https://github.com/nun-es/front-task",
      },
    ],
    context:
      "Organizar tarefas envolve mais que cadastrar itens: cada usuário precisa acompanhar seus prazos, separar atividades por categoria e consultar o que está pendente ou concluído. O projeto reúne esse fluxo em uma interface Angular e uma API Java.",
    features: [
      "Cadastro e autenticação de usuários com Spring Security e JWT.",
      "Criação, consulta, conclusão e exclusão de tarefas, com verificações de vínculo ao usuário.",
      "Categorias, filtros por situação e listagens paginadas.",
      "Publicação de mensagens de boas-vindas e lembretes de tarefas em filas RabbitMQ.",
      "Interface Angular 17 com proteção de rotas e interceptor de autenticação.",
      "Streak de produtividade para acompanhar a continuidade do uso.",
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
      {
        name: "Angular",
        detail: "Interface e autenticação",
      },
      {
        name: "Spring Boot",
        detail: "API REST e regras",
      },
      {
        name: "PostgreSQL",
        detail: "Persistência com JPA",
      },
    ],
    quality: [
      "Testes de controllers, services e repositories com JUnit e Mockito.",
      "Migrações de banco versionadas com Flyway.",
      "Dockerfile e Docker Compose para a aplicação e o banco de dados.",
    ],
    kind: "Projeto pessoal · Full Stack",
    period: "Julho de 2025 — Agosto de 2025",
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
      {
        label: "Repositório",
        url: "https://github.com/nun-es/coffee-api",
      },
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
      {
        name: "REST Controllers",
        detail: "Usuários, cafés e compras",
      },
      {
        name: "PurchaseService",
        detail: "Saldo, preço e estoque",
      },
      {
        name: "PostgreSQL",
        detail: "Entidades e repositories",
      },
    ],
    quality: [
      "Exceções específicas para estoque e saldo insuficientes.",
      "DTOs para os contratos de entrada e saída da API.",
      "Organização em controllers, services, repositories e mappers.",
    ],
    kind: "Projeto pessoal · Backend",
  },
  {
    slug: "minimq",
    name: "MiniMQ",
    category: "Estudo de mensageria",
    kind: "Projeto de estudo técnico",
    summary:
      "Exploração prática do funcionamento de brokers como RabbitMQ, acompanhando uma mensagem do producer até o consumer.",
    tags: ["Mensageria", "Brokers de mensagens"],
    tagLabel: "Conceitos",
    status: "Estudo técnico",
    repositories: [],
    context:
      "Após um workshop de sistemas de mensageria na NexTI UniFAP, desenvolvi o MiniMQ para compreender, na prática, o funcionamento de brokers como RabbitMQ. O foco é entender o caminho das mensagens e a responsabilidade de cada componente.",
    features: [
      "Producers enviam mensagens para exchanges.",
      "Exchanges roteiam mensagens para queues.",
      "Queues armazenam mensagens para processamento por consumers.",
    ],
    decisions: [],
    architecture: [
      {
        name: "Producer",
        detail: "Envia mensagens",
      },
      {
        name: "Exchange",
        detail: "Roteia mensagens",
      },
      {
        name: "Queue",
        detail: "Armazena mensagens",
      },
      {
        name: "Consumer",
        detail: "Processa mensagens",
      },
    ],
    architectureTitle: "Fluxo de mensagens",
    architectureIntro:
      "O estudo acompanha a responsabilidade de cada etapa, do envio ao processamento.",
    quality: [],
  },

];
