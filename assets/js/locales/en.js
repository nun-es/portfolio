export default {
  "Operações de suporte": "Support operations",
  "API para equipes de suporte de várias empresas, com triagem de tickets por IA, sugestão de incidentes, prazos de SLA e mensageria com Transactional Outbox.": "An API for support teams across multiple companies, with AI ticket triage, incident suggestions, SLA deadlines and messaging with a Transactional Outbox.",
  "Versão 1.0.0 · Repositório público": "Version 1.0.0 · Public repository",
  "Desde setembro de 2026": "Since September 2026",
  "IA apoiada em tickets parecidos já resolvidos (RAG)": "AI backed by similar resolved tickets (RAG)",
  "Eventos preservados se o RabbitMQ cair (Outbox)": "Events are kept if RabbitMQ goes down (Outbox)",
  "Mais de 600 testes automatizados e CI": "More than 600 automated tests and CI",
  "Uma equipe de suporte precisa decidir rápido o que é urgente, quem atende e se vários chamados têm a mesma origem. O OpsPilot reúne tickets, equipes, serviços e prazos de SLA de várias empresas e usa IA para apoiar a triagem. A decisão final é sempre de uma pessoa.": "A support team has to decide quickly what is urgent, who handles it and whether several tickets share the same cause. OpsPilot brings together tickets, teams, services and SLA deadlines for multiple companies and uses AI to support triage. A person always makes the final decision.",
  "Empresas, usuários, equipes e serviços, com os dados de cada empresa isolados.": "Companies, users, teams and services, with each company's data isolated.",
  "Autenticação JWT e permissões por papel: administrador, gestor, atendente e cliente.": "JWT authentication and role-based permissions: administrator, manager, agent and customer.",
  "Tickets com responsável, equipe, comentários e histórico de alterações.": "Tickets with an assignee, team, comments and change history.",
  "Políticas de SLA por serviço e prioridade, com prazos de primeira resposta e de resolução e alertas.": "SLA policies per service and priority, with first-response and resolution deadlines and alerts.",
  "Análise por IA que sugere prioridade, tipo, equipe e próximas ações, para a equipe aceitar ou rejeitar.": "AI analysis that suggests priority, type, team and next actions, for the team to accept or reject.",
  "Sugestão de incidente a partir de tickets relacionados, com atualização em tempo real.": "Incident suggestions based on related tickets, with real-time updates.",
  "O evento é gravado no PostgreSQL na mesma transação da alteração que o gerou. Se o RabbitMQ estiver fora do ar, o evento continua pendente e é publicado depois, com novas tentativas em intervalos crescentes.": "Each event is saved in PostgreSQL in the same transaction as the change that produced it. If RabbitMQ is down, the event stays pending and is published later, with retries at increasing intervals.",
  "Consumidores que toleram repetição": "Consumers that tolerate redelivery",
  "A entrega é de pelo menos uma vez, então a mesma mensagem pode chegar de novo. Análise, embeddings e correlação são idempotentes por ticket e empresa. As falhas que persistem vão para uma dead-letter queue.": "Delivery is at least once, so the same message may arrive again. Analysis, embeddings and correlation are idempotent per ticket and company. Failures that persist go to a dead-letter queue.",
  "RAG dentro do PostgreSQL": "RAG inside PostgreSQL",
  "Quando um ticket é resolvido, a solução vira um vetor salvo com pgvector. Um ticket novo busca até cinco soluções parecidas da mesma empresa e envia esse contexto ao modelo no Ollama.": "When a ticket is resolved, its solution becomes a vector stored with pgvector. A new ticket retrieves up to five similar solutions from the same company and sends that context to the model in Ollama.",
  "Limites documentados": "Documented limits",
  "O reprocessamento das dead-letter queues é manual, e as atualizações em tempo real funcionam com uma única instância da API. O README explica o impacto e o caminho para evoluir cada ponto.": "Dead-letter queue reprocessing is manual, and real-time updates work with a single API instance. The README explains the impact and how each point could evolve.",
  "Interface web da operação": "Web interface for operations",
  "API Spring Boot": "Spring Boot API",
  "REST, regras e consumidores": "REST, business rules and consumers",
  "Dados, Outbox e busca vetorial": "Data, Outbox and vector search",
  "Eventos, retry e DLQ": "Events, retry and DLQ",
  "Análise e embeddings": "Analysis and embeddings",
  "Mais de 600 testes com JUnit 5, Mockito e Testcontainers.": "More than 600 tests with JUnit 5, Mockito and Testcontainers.",
  "GitHub Actions compila o projeto e roda os testes em cada push e pull request da main.": "GitHub Actions builds the project and runs the tests on every push and pull request to main.",
  "Docker Compose com a API, o banco, o broker e os modelos de IA.": "Docker Compose with the API, database, broker and AI models.",
  "Tela do OpsPilot com a análise de um ticket por IA, a sugestão de prioridade e um caso parecido já resolvido.": "OpsPilot screen showing the AI analysis of a ticket, the suggested priority and a similar resolved case.",
  "Análise de um ticket com IA. Os dados da tela são de exemplo.": "AI analysis of a ticket. The data on the screen is sample data.",
  "Responsabilidades no código de OpsPilot": "Code responsibilities in OpsPilot",
  "Interface de avaliação e painel com Inertia": "Assessment interface and dashboard with Inertia",
  "Controllers Laravel e validação de avaliações": "Laravel controllers and assessment validation",
  "API Java com Spring Boot para imóveis, contratos e parcelas mensais, com criação transacional da locação e validações de vínculo na confirmação de pagamentos.": "A Java and Spring Boot API for properties, contracts and monthly installments, with transactional rental creation and ownership validation when confirming payments.",
  "Validação de papéis de proprietário e inquilino no domínio de locação.": "Validation of owner and tenant roles in the rental domain.",
  "Papéis e vínculos no domínio": "Domain roles and relationships",
  "O domínio valida papéis e vínculos das entidades; essas verificações não representam autenticação do solicitante.": "The domain validates entity roles and relationships; these checks do not represent requester authentication.",
  "Transações e validações do domínio de locação": "Rental domain transactions and validations",
  "Fluxo acadêmico implementado": "Academic workflow",
  "Controllers Laravel integram React e TypeScript via Inertia. A coordenação importa projetos por CSV, gera QR Codes em lote e exporta resultados. O envio do aluno exige dez notas entre 0 e 10, valida o domínio do e-mail institucional e verifica avaliações anteriores do mesmo projeto.": "Laravel controllers integrate React and TypeScript through Inertia. Course coordination imports projects from CSV, generates QR codes in batches and exports results. Student submissions require ten scores between 0 and 10, validate the institutional email domain and check previous assessments of the same project.",
  "Contratos e pagamentos transacionais": "Transactional contracts and payments",
  "ContractService valida proprietário, inquilino e imóvel disponível; cria o contrato, altera o imóvel para alugado e gera parcelas mensais na mesma transação. PaymentService verifica o proprietário informado e aceita confirmação apenas de parcelas pendentes ou vencidas. Há testes JUnit e Mockito para esses services.": "ContractService validates the owner, tenant and available property; it creates the contract, marks the property as rented and generates monthly installments in the same transaction. PaymentService checks the supplied owner and accepts confirmation only for pending or overdue installments. JUnit and Mockito tests exist for these services.",
  "Identidade, paginação e mensageria": "Identity, pagination and messaging",
  "TaskService associa tarefas ao usuário do JWT, verifica propriedade na consulta individual, conclusão e exclusão e oferece listagens paginadas por usuário. EmailPublisher publica boas-vindas e lembretes em RabbitMQ; TaskScheduled solicita lembretes periodicamente. Os testes incluem acesso indevido, recursos inexistentes e prevenção de incremento repetido de pontos.": "TaskService associates tasks with the JWT user, checks ownership for individual retrieval, completion and deletion and provides paginated user-scoped listings. EmailPublisher publishes welcome messages and reminders to RabbitMQ; TaskScheduled requests reminders periodically. Tests include unauthorized access, missing resources and prevention of repeated point increments.",
  "Rotas HTTP selecionadas": "Selected HTTP routes",
  "Exemplos reais de rotas web autenticadas. Os identificadores são placeholders; não há dados de clientes. As páginas usam Inertia e as ações podem responder com redirecionamento, não com JSON de uma API pública.": "Real authenticated web route examples. Identifiers are placeholders; no customer data is included. Pages use Inertia and actions may return redirects rather than JSON from a public API.",
  "Listagem paginada de produtos com filtros de estoque.": "Paginated product listing with inventory filters.",
  "Atualização da etapa da ordem de serviço.": "Update a work order stage.",
  "Confirmação de pagamento vinculada à ordem e à empresa.": "Confirm a payment belonging to the work order and company.",
  "Transações e concorrência": "Transactions and concurrency",
  "Services de estoque e pagamentos usam DB::transaction e lockForUpdate para coordenar alterações de saldo e registros relacionados. Os testes incluem rollback e prevenção de consumo duplicado de itens.": "Inventory and payment services use DB::transaction and lockForUpdate to coordinate balance changes and related records. Tests include rollback and prevention of duplicate item consumption.",
  "React e TypeScript usam Inertia para integrar a interface ao Laravel 12. Controllers coordenam as requisições, Form Requests validam entradas, Policies autorizam operações e services concentram regras de estoque, ordens de serviço e pagamentos. Models Eloquent e migrations organizam a persistência em PostgreSQL.": "React and TypeScript use Inertia to integrate the interface with Laravel 12. Controllers coordinate requests, Form Requests validate input, Policies authorize operations and services handle inventory, work order and payment business logic. Eloquent models and migrations organize PostgreSQL persistence.",
  "Empresas agrupam usuários, clientes, produtos e ordens de serviço por company_id. Ordens possuem itens de produtos, serviços e pagamentos; produtos possuem movimentações de estoque. Pagamentos usam chaves de idempotência por empresa e relacionamentos compostos para preservar o vínculo entre empresa e registros financeiros.": "Companies group users, customers, products and work orders by company_id. Orders have product items, services and payments; products have inventory movements. Payments use per-company idempotency keys and composite relationships to preserve company ownership of financial records.",
  "Login por e-mail e senha com sessão Laravel, regeneração da sessão e limitação de tentativas. Rotas protegidas por auth e autorização via Gates e Policies verificam empresa e usuário ativo. Consultas são restritas à empresa; operações financeiras exigem perfil de proprietário.": "Email and password login with Laravel sessions, session regeneration and login rate limiting. Routes protected by auth and authorization through Gates and Policies check company ownership and active users. Queries are company-scoped; financial operations require the owner role.",
  "Dockerfile multi-stage separa dependências Composer, build Vite e aplicação PHP-FPM. Docker Compose define aplicação, worker de fila, Nginx e PostgreSQL, além dos serviços de integração WhatsApp. GitHub Actions configura build e execução do PHPUnit; não há workflow de deploy automático nos arquivos analisados. A implantação do primeiro cliente permanece pendente.": "A multi-stage Dockerfile separates Composer dependencies, the Vite build and PHP-FPM application. Docker Compose defines the application, queue worker, Nginx and PostgreSQL, alongside WhatsApp integration services. GitHub Actions configures builds and PHPUnit execution; no automatic deployment workflow was found in the inspected files. The first customer deployment remains pending.",
  "React / TypeScript + Inertia": "React / TypeScript + Inertia",
  "Interface integrada ao backend Laravel": "Interface integrated with the Laravel backend",
  "Controllers / Form Requests / Policies": "Controllers / Form Requests / Policies",
  "Requisições, validação e autorização por empresa": "Requests, validation and company-scoped authorization",
  "Estoque, ordens de serviço e pagamentos transacionais": "Inventory, work orders and transactional payments",
  "Testes PHPUnit de isolamento entre empresas, acesso de visitantes e restrições de operações financeiras por perfil.": "PHPUnit tests for company isolation, guest access and role-based restrictions on financial operations.",
  "Testes de estoque insuficiente, rollback, consumo único e devolução de itens de ordens de serviço.": "Tests for insufficient inventory, rollback, one-time consumption and work order item returns.",
  "Suítes para pagamentos, caixa, páginas Inertia, notificações e job de WhatsApp; implementação inspecionada, sem execução nesta análise.": "Suites for payments, cash management, Inertia pages, notifications and the WhatsApp job; implementation inspected but not executed in this analysis.",
  "Repositório privado por se tratar de um produto comercial.": "Private repository because this is a commercial product.",
  "Documentação técnica": "Technical documentation",
  "VISÃO TÉCNICA DO PRODUTO": "TECHNICAL PRODUCT OVERVIEW",
  "Visão pública e resumida do produto, sem exposição de código-fonte, dados de clientes ou configurações privadas. O modelo abaixo representa os conceitos do negócio, não o esquema físico do banco.": "A concise public overview of the product, without exposing source code, customer data or private configuration. The model below represents business concepts, not the physical database schema.",
  "Responsabilidades por camada": "Responsibilities by layer",
  "React e TypeScript compõem a interface de gestão. Laravel concentra as regras de negócio e o controle de acesso. PostgreSQL persiste os dados organizados por empresa. Essa visão descreve os componentes da solução, sem presumir a estrutura interna de classes ou diretórios.": "React and TypeScript form the management interface. Laravel handles business logic and access control. PostgreSQL stores data organized by company. This overview describes the solution's components without assuming its internal class or directory structure.",
  "Modelo de dados conceitual": "Conceptual data model",
  "Empresa define o contexto de cada operação. Produtos e movimentações representam o estoque; clientes, serviços e ordens de serviço representam os atendimentos. Status, fotos e histórico permitem acompanhar a execução dos serviços.": "The company defines the context for each operation. Products and movements represent inventory; customers, services and work orders represent service delivery. Statuses, photos and history support tracking service execution.",
  "Controle de acesso e isolamento": "Access control and isolation",
  "A solução aplica controle de acesso e separa os dados por empresa. Esses são requisitos centrais da operação multiempresa: cada empresa deve acessar somente as informações de sua própria operação.": "The solution applies access control and separates data by company. These are core requirements for multi-company operations: each company must access only its own operational information.",
  "Ambiente e estágio de implantação": "Environment and deployment stage",
  "Docker faz parte da stack do projeto. O produto está em finalização e o primeiro cliente aguarda a implantação; essa etapa ainda não é apresentada como uma entrega em produção.": "Docker is part of the project's stack. The product is being finalized and the first customer is awaiting deployment; this stage is not yet presented as a production release.",
  "Baixar currículo (PDF · PT)": "Download résumé (PDF · PT)",
  "Baixar currículo (PDF · EN)": "Download résumé (PDF · EN)",
  "Desenvolvedor Backend · Java, Kotlin e Spring Boot": "Backend Developer · Java, Kotlin and Spring Boot",
  "Crato, Ceará, Brasil": "Crato, Ceará, Brazil",
  "Perfil profissional": "Professional profile",
  "Competências técnicas": "Technical skills",
  "Desenvolvedor de software com foco em backend Java, Kotlin e Spring Boot. Experiência na manutenção e evolução de sistemas corporativos, incluindo PDV com Java e Kotlin, APIs REST, regras de negócio, controle de acesso e bancos de dados relacionais. Atuação também com Laravel, React e TypeScript em sistemas de serviços, além de Docker e ambientes Linux. Projetos próprios e institucionais conectam essa experiência a demandas reais de gestão e avaliação acadêmica.": "Software developer focused on backend development with Java, Kotlin and Spring Boot. Experience maintaining and improving business systems, including Java and Kotlin point-of-sale software, REST APIs, business logic, access control and relational databases. Also works with Laravel, React and TypeScript on service management systems, as well as Docker and Linux environments. Personal and institutional projects apply this experience to real management and academic assessment needs.",
  "Desenvolvedor backend com experiência em Java, Kotlin e Spring Boot na evolução de sistemas corporativos, APIs REST, regras de negócio, segurança e bancos relacionais. Atuação com Docker e Linux, além de projetos próprios com testes automatizados, mensageria e aplicações em produção.": "Backend developer experienced with Java, Kotlin and Spring Boot in the evolution of business systems, REST APIs, business logic, security and relational databases. Works with Docker and Linux, with personal projects involving automated testing, messaging and production applications.",
  Backend: "Backend",
  "Dados e qualidade": "Data and quality",
  "Outras tecnologias": "Other technologies",
  Ferramentas: "Tools",
  "Backend e linguagens": "Backend and languages",
  "APIs e segurança": "APIs and security",
  "Dados e persistência": "Data and persistence",
  "Testes e mensageria": "Testing and messaging",
  "Ferramentas e práticas": "Tools and practices",
  "REST · JSON · JWT · RBAC · Validação · Tratamento de exceções": "REST · JSON · JWT · RBAC · Validation · Exception handling",
  "Git · Docker · Docker Compose · Linux · Maven · Gradle · Swagger / OpenAPI · POO · Clean Code · Code review · Scrum": "Git · Docker · Docker Compose · Linux · Maven · Gradle · Swagger / OpenAPI · OOP · Clean Code · Code review · Scrum",
  "Desenvolvedor Full Stack": "Full-stack Developer",
  "Manutenção e evolução de PDV com Java e Kotlin, com correções, melhorias e implementação de regras de negócio.": "Maintained and improved point-of-sale software in Java and Kotlin, implementing fixes, enhancements and business logic.",
  "Criação e otimização de APIs REST, tratamento centralizado de exceções e integração entre componentes.": "Created and optimized REST APIs, centralized exception handling and component integrations.",
  "Refatoração do controle de acesso, transferindo regras de autorização para serviços dedicados em Java e Kotlin.": "Refactored access control, moving authorization rules into dedicated Java and Kotlin services.",
  "Sustentação e modernização gradual de sistemas legados, preservando regras existentes.": "Supported and gradually modernized legacy systems while preserving existing business rules.",
  "Desenvolvimento de sistemas de ordens de serviço com Laravel, PHP, React e TypeScript, utilizando Git e code review.": "Developed work order systems with Laravel, PHP, React and TypeScript, using Git and code review.",
  "Manutenção e evolução de PDV em Java e Kotlin, implementando regras de negócio, correções e melhorias.": "Maintained and improved point-of-sale software in Java and Kotlin, implementing business logic, fixes and enhancements.",
  "Manutenção e evolução de PDV em Flutter e Dart, implementando novos recursos, correções e melhorias.": "Maintained and improved point-of-sale software in Flutter and Dart, implementing new features, fixes and enhancements.",
  "Criação e otimização de APIs REST, integrações e tratamento centralizado de exceções.": "Created and optimized REST APIs, integrations and centralized exception handling.",
  "Refatoração do controle de acesso para serviços dedicados e modernização gradual de sistemas legados.": "Refactored access control into dedicated services and gradually modernized legacy systems.",
  "Desenvolvimento de sistema de ordens de serviço com Laravel, React e TypeScript, utilizando Git e code review.": "Developed a work order system with Laravel, React and TypeScript, using Git and code review.",
  "Desenvolvimento de sistema de ordens de serviço com PHP/Laravel, React, TypeScript e Docker.": "Developed a work order system with PHP/Laravel, React, TypeScript and Docker.",
  "Desenvolvimento de plataforma de gestão de estágios, com perfis de acesso, documentos e processos acadêmicos.": "Developed an internship management platform covering access profiles, documents and academic workflows.",
  "Desenvolvimento e consumo de APIs, regras de negócio e integração entre backend e interface, com atuação em Python/Django e Go/Gin.": "Developed and consumed APIs, implemented business logic and integrated backend and user interfaces, working with Python/Django and Go/Gin.",
  "Contribuição para automações que reduziram em aproximadamente 40% o tempo de cadastro e acompanhamento manual.": "Contributed to automations that reduced manual registration and tracking time by approximately 40%.",
  "Uso de Docker, Docker Compose, Git e code review, com participação em planning, refinamentos, reviews e retrospectivas.": "Used Docker, Docker Compose, Git and code review, participating in planning, refinement, reviews and retrospectives.",
  "Desenvolvimento de APIs e regras de negócio com Python/Django e Go/Gin para sistemas acadêmicos e sociais.": "Developed APIs and business logic with Python/Django and Go/Gin for academic and social systems.",
  "Automação de processos da plataforma de estágios, reduzindo em aproximadamente 40% o trabalho manual de cadastro e acompanhamento.": "Automated internship platform processes, reducing manual registration and tracking work by approximately 40%.",
  "Persistência com PostgreSQL e MongoDB, conteinerização com Docker e colaboração via Git e code review.": "Worked with PostgreSQL and MongoDB persistence, Docker containers, Git and code review.",
  "2024 — Conclusão prevista em 2026": "2024 — Expected graduation in 2026",
  "Técnico em Informática": "Technical Diploma in Computing",
  "2021 — 2023 · Concluído": "2021 — 2023 · Completed",
  "Cursos e formação complementar": "Courses and additional training",
  "Responsabilidades no código de Task Manager": "Code responsibilities in Task Manager",
  "Sistema de Gestão de Estoque e Serviços Prestados ao Cliente": "Inventory and Customer Service Management System",
  "SISTEMA DE GESTÃO DE ESTOQUE E SERVIÇOS PRESTADOS AO CLIENTE": "INVENTORY AND CUSTOMER SERVICE MANAGEMENT SYSTEM",
  "Sistema de Gestão de Estoque e Serviços Prestados ao Cliente | Igor Nunes · Backend Developer": "Inventory and Customer Service Management System | Igor Nunes · Backend Developer",
  "Responsabilidades no código de Sistema de Gestão de Estoque e Serviços Prestados ao Cliente": "Code responsibilities in the Inventory and Customer Service Management System",
  "Gestão de estoque e ordens de serviço": "Inventory and work order management",
  "Projeto comercial · Em finalização": "Commercial project · Being finalized",
  "SaaS multiempresa · Em finalização": "Multi-tenant SaaS · Being finalized",
  "SaaS comercial para gestão de produtos, estoque, clientes e ordens de serviço. A solução isola os dados de cada empresa, controla o acesso e acompanha atendimentos por status, fotos e histórico; o primeiro cliente aguarda a implantação.": "Commercial SaaS for managing products, inventory, customers and work orders. The solution isolates each company's data, controls access and tracks services through statuses, photos and history; the first customer is awaiting deployment.",
  "Em finalização · Implantação pendente": "Being finalized · Deployment pending",
  "Sistema web multiempresa para gestão de produtos, estoque, clientes e ordens de serviço. Desenvolvido para comercialização, está em finalização, com o primeiro cliente aguardando a conclusão e a implantação.": "A multi-company web system for managing products, inventory, customers and work orders. Developed for commercial use, it is being finalized, with the first customer awaiting completion and deployment.",
  "A gestão de serviços prestados ao cliente envolve produtos, estoque, acompanhamento dos atendimentos e o histórico de cada ordem de serviço. Desenvolvi um sistema web multiempresa para reunir essas informações, com controle de acesso e isolamento dos dados de cada empresa. O projeto tem finalidade comercial e está em fase de finalização, com o primeiro cliente aguardando a conclusão e a implantação da solução.": "Managing customer services involves products, inventory, service tracking and the history of each work order. I developed a multi-company web system to bring this information together, with access control and data isolation for each company. The project is intended for commercial use and is being finalized, with the first customer awaiting completion and deployment.",
  "Gestão de produtos, estoque, clientes, serviços e ordens de serviço.": "Management of products, inventory, customers, services and work orders.",
  "Movimentações de estoque e controle de estoque mínimo.": "Inventory movements and minimum stock control.",
  "Acompanhamento dos serviços por status e histórico de atendimentos.": "Service tracking through statuses and service history.",
  "Registros fotográficos dos serviços prestados.": "Photo records of services provided.",
  "Controle de acesso e isolamento dos dados por empresa.": "Access control and data isolation by company.",
  "Primeiro cliente aguardando a finalização e a implantação": "First customer awaiting completion and deployment",
  "Operação multiempresa com isolamento de dados e controle de acesso": "Multi-company operation with data isolation and access control",
  "Estoque e ordens de serviço com fotos, status e histórico": "Inventory and work orders with photos, statuses and history",
  "Isolamento dos dados por empresa": "Data isolation by company",
  "O sistema organiza os dados por empresa e aplica controle de acesso para separar as informações de cada operação.": "The system organizes data by company and applies access control to separate each company's information.",
  "Acompanhamento dos serviços": "Service tracking",
  "Status, registros fotográficos e histórico de atendimentos permitem acompanhar os serviços prestados ao cliente.": "Statuses, photo records and service history make it possible to track services provided to customers.",
  "Organização para manutenção e evolução": "Structure for maintenance and evolution",
  "A arquitetura e as regras de negócio foram organizadas para facilitar a manutenção e a evolução do sistema comercial.": "The architecture and business logic are organized to support maintenance and the evolution of the commercial system.",
  "Gestão de produtos, clientes e serviços": "Product, customer and service management",
  "Regras de negócio e controle de acesso": "Business logic and access control",
  "Dados organizados por empresa": "Data organized by company",
  "Backend com Java e Spring Boot": "Backend with Java and Spring Boot",
  "Fluxo da solução de Avaliação de Projetos Integradores": "Integrative Project Assessment workflow",
  "Arquitetura da solução de Avaliação de Projetos Integradores": "Integrative Project Assessment solution architecture",
  "Em produção": "In production",
  "Em produção · Uso semestral": "In production · Used every semester",
  "Projeto para a coordenação · Em produção": "Project for the course coordination · In production",
  "Projeto institucional · Em produção": "Institutional project · In production",
  "Sistema solicitado pela coordenação de ADS e SI para digitalizar as avaliações semestrais dos Projetos Integradores. Os alunos acessam os critérios por QR Code, enquanto a coordenação centraliza os projetos e rastreia as avaliações realizadas por cada aluno.": "A system requested by the Systems Analysis and Development and Information Systems course coordination to digitize the Integrative Project assessments held each semester. Students access the criteria via QR code, while the coordination team centralizes projects and tracks each student's submitted assessments.",
  "FLUXO DA SOLUÇÃO": "SOLUTION WORKFLOW",
  "Projeto em uso real": "A project in active use",
  "Avaliações de ADS e SI, a cada semestre.": "Course project evaluations, every semester.",
  "Sistema solicitado pela coordenação de ADS e Sistemas de Informação, usado em produção a cada semestre. Alunos avaliam os projetos e o coordenador acompanha quais projetos cada aluno avaliou.":
    "A system requested by the Systems Analysis and Development and Information Systems course coordination, used in production every semester. Students evaluate projects and the coordinator tracks which projects each student evaluated.",
  "O coordenador dos cursos de Sistemas de Informação e Análise e Desenvolvimento de Sistemas solicitou um sistema para organizar a avaliação dos Projetos Integradores. A solução permite que os alunos avaliem os projetos e que a coordenação tenha acesso a todos eles, com visibilidade sobre quais projetos cada aluno avaliou. O sistema está em produção e é utilizado a cada semestre nas avaliações.":
    "The coordinator of the Information Systems and Systems Analysis and Development courses requested a system to organize integrative project evaluations. Students evaluate projects while the coordinator can access all projects and see which ones each student evaluated. The system is in production and used for evaluations every semester.",
  "Avaliação dos Projetos Integradores pelos alunos dos cursos de ADS e Sistemas de Informação.": "Integrative project evaluations by Systems Analysis and Development and Information Systems students.",
  "Acesso do coordenador a todos os projetos.": "Coordinator access to all projects.",
  "Consulta, pela coordenação, de quais projetos cada aluno avaliou.": "The coordinator can review which projects each student evaluated.",
  "Solicitado pelo coordenador dos cursos de ADS e Sistemas de Informação": "Requested by the Systems Analysis and Development and Information Systems course coordinator",
  "Em produção, com uso recorrente a cada semestre": "In production, with recurring use every semester",
  "Rastreabilidade das avaliações por aluno para a coordenação": "Student evaluation tracking for the coordinator",
  Aluno: "Student",
  "Acessa o projeto por QR Code": "Accesses the project via QR code",
  Avaliação: "Evaluation",
  "Registra a avaliação pelos critérios": "Submits a criteria-based evaluation",
  Coordenação: "Course coordination",
  "Consulta os projetos avaliados por cada aluno": "Reviews the projects evaluated by each student",
  "Do acesso do aluno ao acompanhamento das avaliações pela coordenação.": "From student access to evaluation tracking by the course coordinator.",
  "Arquitetura da solução": "Solution architecture",
  "Do acesso por QR Code ao acompanhamento das avaliações no painel da coordenação.": "From QR code access to assessment tracking in the coordination dashboard.",
  "Entrada do aluno na avaliação": "Student entry point for the assessment",
  "Interface de avaliação e painel da coordenação": "Assessment interface and coordination dashboard",
  "API e regras do processo de avaliação": "API and assessment process business logic",
  "Projetos, critérios e avaliações": "Projects, criteria and assessments",
  "Acompanhamento e rastreabilidade": "Tracking and traceability",
  "Desenvolvedor de software.": "Software Developer.",
  "Foco em Java": "Focused on Java",
  "DESENVOLVIMENTO DE SOFTWARE": "SOFTWARE DEVELOPMENT",
  "Desenvolvo aplicações web e mobile, integro sistemas e acompanho o software até a produção. Meu foco de carreira é backend com Java e Spring Boot: APIs, regras de negócio e dados bem estruturados.":
    "I develop web and mobile applications, integrate systems and take software through to production. My career focus is backend development with Java and Spring Boot: APIs, business logic and well-structured data.",
  "Entrar em contato": "Get in touch",
  "PERFIL PROFISSIONAL": "PROFESSIONAL PROFILE",
  ATUALMENTE: "CURRENTLY",
  "Foco de carreira": "Career focus",
  "Experiência prática": "Hands-on experience",
  "APIs, integrações, web e mobile": "APIs, integrations, web and mobile",
  "Da implementação à produção": "From implementation to production",
  "Docker, Linux e deploy": "Docker, Linux and deployment",
  "Ver currículo": "View résumé",
  "Currículo": "Résumé",
  "Conheça meu trabalho": "Explore my work",
  "Experiência em produção": "Production experience",
  "Aplicações reais, da regra de negócio ao deploy.": "Real applications, from business logic to deployment.",
  "Backend com contexto": "Backend in context",
  "Contratos, pagamentos e autorização na Rent API.": "Contracts, payments and authorization in Rent API.",
  "Uma solução completa": "A complete solution",
  "API Spring Boot integrada a uma interface Angular.": "A Spring Boot API integrated with an Angular interface.",
  "Ver código": "View code",
  "← Voltar ao portfólio": "← Back to portfolio",
  "Imprimir / salvar PDF": "Print / save PDF",
  "CURRÍCULO": "RÉSUMÉ",
  "Currículo | Igor Nunes": "Résumé | Igor Nunes",
  Perfil: "Profile",
  "Experiência profissional": "Professional experience",
  "Projetos selecionados": "Selected projects",
  "Formação acadêmica": "Education",
  "Mais projetos e decisões técnicas:": "More projects and technical decisions:",
  Idioma: "Language",
  "(abre em nova aba)": "(opens in a new tab)",
  "Pular para o conteúdo": "Skip to content",
  "Igor Nunes — início": "Igor Nunes — home",
  "Navegação principal": "Main navigation",
  Projetos: "Projects",
  Experiência: "Experience",
  Sobre: "About",
  "Vamos conversar": "Let's talk",
  "Ativar tema claro": "Switch to light mode",
  "Ativar tema escuro": "Switch to dark mode",
  "Abrir menu": "Open menu",
  "Fechar menu": "Close menu",
  "Conheça minha experiência": "Explore my experience",
  "Foco técnico": "Technical focus",
  "uma requisição, várias responsabilidades":
    "one request, several responsibilities",
  "APIs · validação · regras de negócio": "APIs · validation · business logic",
  Persistência: "Persistence",
  Entrega: "Delivery",
  "Testes, organização e evolução do código.":
    "Testing, structure and code evolution.",
  "Meu foco de desenvolvimento": "My development focus",
  "PROJETOS SELECIONADOS": "SELECTED PROJECTS",
  "O código por trás": "The code behind",
  "das soluções.": "the solutions.",
  "Projetos que mostram como organizo regras de negócio, persistência, segurança e testes.":
    "Projects that show how I approach business logic, persistence, security and testing.",
  "Aplicação Full Stack": "Full-stack application",
  "API de gestão de aluguéis": "Rental management API",
  "API de catálogo e compras": "Catalog and purchase API",
  ARQUITETURA: "ARCHITECTURE",
  "Em destaque": "Featured",
  "Explorar projeto": "Explore project",
  Tecnologias: "Technologies",
  "Código, contexto e decisões técnicas em cada projeto.":
    "Code, context and technical decisions for each project.",
  "Todos os repositórios": "All repositories",
  "Gestão de tarefas com autenticação JWT, organização por categorias e uma API Spring Boot integrada ao Angular.":
    "Task management with JWT authentication, categories and a Spring Boot API integrated with Angular.",
  "Autenticação JWT e acesso por usuário":
    "JWT authentication and user-specific access",
  "Testes, migrações e ambiente Docker":
    "Tests, migrations and a Docker environment",
  "Uma API Java para usuários, catálogo de cafés e compras, com regras de saldo, quantidade e estoque.":
    "A Java API for users, a coffee catalog and purchases, with rules for balances, quantities and stock.",
  "Interface do Task Manager com lista de tarefas, filtros por situação e categorias.":
    "Task Manager interface with a task list, status filters and categories.",
  "Interface do Task Manager, conectada à API Spring Boot.":
    "Task Manager interface, connected to the Spring Boot API.",
  "EXPERIÊNCIA PROFISSIONAL": "PROFESSIONAL EXPERIENCE",
  "Software na prática.": "Software in practice.",
  "Uma base construída entre aplicações web, mobile, integrações e sistemas em produção.":
    "A foundation built through web and mobile applications, integrations and production systems.",
  "Da regra de negócio": "From business logic",
  "ao deploy.": "to deployment.",
  "Experiência em diferentes camadas do desenvolvimento, aplicada ao meu caminho em backend.":
    "Experience across different application layers, applied to my path in backend development.",
  "Desenvolvedor Web": "Web Developer",
  "STACK & ENGENHARIA": "STACK & ENGINEERING",
  "Ferramentas com contexto.": "Tools in context.",
  "Meu foco atual e as tecnologias que fazem parte da minha experiência e formação.":
    "My current focus and the technologies that are part of my experience and education.",
  "FOCO PRINCIPAL": "PRIMARY FOCUS",
  "Meu foco profissional: APIs, regras de negócio e persistência.":
    "My professional focus: APIs, business logic and persistence.",
  "construir · testar · evoluir": "build · test · improve",
  Deploy: "Deployment",
  "Uma visão ampla.": "A broad perspective.",
  "Uma direção clara.": "A clear direction.",
  "Mais sobre minha trajetória": "More about my background",
  "FORMAÇÃO ACADÊMICA": "EDUCATION",
  "Microsserviços com Spring Cloud": "Microservices with Spring Cloud",
  "Java completo · Orientação a objetos e projetos":
    "Complete Java · Object-oriented programming and projects",
  "Flutter · Integrações com NFC": "Flutter · NFC integrations",
  "Golang com uma aplicação completa": "Golang with a complete application",
  "PRÓXIMA CONVERSA": "GET IN TOUCH",
  "Vamos falar": "Let's talk",
  sobre: "about",
  "Para oportunidades em backend, projetos e boas conversas técnicas, estes são meus canais.":
    "For backend opportunities, projects and technical conversations, you can reach me here.",
  "E-MAIL": "EMAIL",
  "Copiar e-mail": "Copy email",
  "E-mail copiado!": "Email copied!",
  "Não foi possível copiar automaticamente. Selecione e copie o e-mail acima.":
    "Automatic copying was unavailable. Select and copy the email address above.",
  "Voltar ao topo": "Back to top",
  "Igor Nunes — Software Developer. Backend com Java e Spring Boot.":
    "Igor Nunes — Software Developer. Backend with Java and Spring Boot.",
  Localização: "Breadcrumbs",
  Início: "Home",
  "Repositório público": "Public repository",
  Repositório: "Repository",
  "Abrir demonstração": "Open demo",
  "Nesta página": "On this page",
  "NESTA PÁGINA": "ON THIS PAGE",
  Contexto: "Context",
  Funcionalidades: "Features",
  Arquitetura: "Architecture",
  "Decisões técnicas": "Technical decisions",
  Qualidade: "Quality",
  "O PROBLEMA": "THE PROBLEM",
  "Contexto e objetivo": "Context and objective",
  "O QUE FOI CONSTRUÍDO": "WHAT WAS BUILT",
  "Principais funcionalidades": "Key features",
  "COMO SE ORGANIZA": "HOW IT IS ORGANIZED",
  "Arquitetura em perspectiva": "Architecture overview",
  "Visão simplificada das responsabilidades presentes no código.":
    "A simplified view of the responsibilities in the code.",
  "POR TRÁS DA IMPLEMENTAÇÃO": "BEHIND THE IMPLEMENTATION",
  ENGENHARIA: "ENGINEERING",
  "Qualidade da implementação": "Implementation quality",
  "A APLICAÇÃO": "THE APPLICATION",
  "Interface em contexto": "Interface in context",
  "Implementação e instruções de execução:":
    "Source code and setup instructions:",
  e: "and",
  "Outros projetos": "Other projects",
  "← Todos os projetos": "← All projects",
  "PRÓXIMO PROJETO": "NEXT PROJECT",
  "Organizar tarefas envolve mais que cadastrar itens: cada usuário precisa acompanhar seus prazos, separar atividades por categoria e consultar o que está pendente ou concluído. O projeto reúne esse fluxo em uma interface Angular e uma API Java.":
    "Organizing tasks means more than adding items: each user needs to track deadlines, group activities by category and check what is pending or completed. This project brings that workflow together in an Angular interface and a Java API.",
  "Cadastro e autenticação de usuários com Spring Security e JWT.":
    "User registration and authentication with Spring Security and JWT.",
  "Criação, consulta, conclusão e exclusão de tarefas, com verificações de vínculo ao usuário.":
    "Create, retrieve, complete and delete tasks, with user ownership checks.",
  "Categorias, filtros por situação e listagens paginadas.":
    "Categories, status filters and paginated listings.",
  "Publicação de mensagens de boas-vindas e lembretes de tarefas em filas RabbitMQ.":
    "Publishing welcome messages and task reminders to RabbitMQ queues.",
  "Interface Angular 17 com proteção de rotas e interceptor de autenticação.":
    "Angular 17 interface with route guards and an authentication interceptor.",
  "Responsabilidades em camadas": "Layered responsibilities",
  "Controllers recebem as requisições, services concentram as regras e repositories fazem o acesso a dados. DTOs e MapStruct separam os contratos da API das entidades de persistência.":
    "Controllers receive requests, services hold business logic and repositories handle data access. DTOs and MapStruct separate API contracts from persistence entities.",
  "Autenticação e acesso por usuário":
    "Authentication and user-specific access",
  "Spring Security e JWT identificam o usuário autenticado. As operações de consulta individual, conclusão e exclusão verificam a quem a tarefa pertence.":
    "Spring Security and JWT identify the authenticated user. Individual retrieval, completion and deletion operations check task ownership.",
  "Mensageria para notificações": "Messaging for notifications",
  "Um publisher usa RabbitTemplate para enviar mensagens às filas de boas-vindas e de tarefas, separando sua publicação do processamento posterior das notificações.":
    "A publisher uses RabbitTemplate to send messages to welcome and task queues, separating message publication from subsequent notification processing.",
  "Interface e autenticação": "Interface and authentication",
  "API REST e regras": "REST API and business logic",
  "Persistência com JPA": "Persistence with JPA",
  "Testes de controllers, services e repositories com JUnit e Mockito.":
    "Controller, service and repository tests with JUnit and Mockito.",
  "Migrações de banco versionadas com Flyway.":
    "Versioned database migrations with Flyway.",
  "Dockerfile e Docker Compose para a aplicação e o banco de dados.":
    "Dockerfile and Docker Compose for the application and database.",
  "A gestão de um aluguel conecta disponibilidade do imóvel, vínculo entre proprietário e inquilino, vigência do contrato e pagamentos. A API organiza essas relações e implementa regras para criação de contratos e confirmação de parcelas.":
    "Rental management connects property availability, owner and tenant relationships, contract terms and payments. The API organizes these relationships and implements rules for creating contracts and confirming payments.",
  "Cadastro e consulta de proprietários, inquilinos e imóveis.":
    "Registration and retrieval of owners, tenants and properties.",
  "Criação de contratos com verificação de disponibilidade e atualização do status do imóvel.":
    "Contract creation with availability checks and property status updates.",
  "Geração das parcelas mensais a partir das datas e do valor do contrato.":
    "Monthly installment generation based on contract dates and amount.",
  "Confirmação de pagamento com verificação do proprietário vinculado ao contrato.":
    "Payment confirmation with checks for the owner associated with the contract.",
  "Respostas com links HATEOAS e documentação interativa OpenAPI / Swagger.":
    "Responses with HATEOAS links and interactive OpenAPI / Swagger documentation.",
  "Regras no domínio de locação": "Rental domain rules",
  "Services coordenam contratos, imóveis e pagamentos. A criação de um contrato valida as entidades envolvidas, altera o imóvel para alugado e gera as parcelas.":
    "Services coordinate contracts, properties and payments. Creating a contract validates the entities involved, marks the property as rented and generates installments.",
  "Transações na criação de contratos": "Transactions when creating contracts",
  "O fluxo utiliza @Transactional para agrupar as alterações de contrato, disponibilidade do imóvel e geração de pagamentos em uma operação de banco.":
    "The workflow uses @Transactional to group contract changes, property availability updates and payment generation into one database transaction.",
  "Contratos de API explícitos": "Explicit API contracts",
  "DTOs e MapStruct organizam entrada e saída de dados. OpenAPI descreve os endpoints e HATEOAS adiciona links de navegação às respostas.":
    "DTOs and MapStruct organize input and output data. OpenAPI describes endpoints, while HATEOAS adds navigation links to responses.",
  "Endpoints e DTOs": "Endpoints and DTOs",
  "Contratos e parcelas": "Contracts and installments",
  "JPA e Flyway": "JPA and Flyway",
  "Testes de services com JUnit e Mockito para os principais recursos.":
    "Service tests with JUnit and Mockito for the main resources.",
  "Migrações Flyway para versionar o esquema do PostgreSQL.":
    "Flyway migrations to version the PostgreSQL schema.",
  "Validações de estado do contrato e de vínculo na confirmação de pagamentos.":
    "Contract status and ownership checks when confirming payments.",
  "O projeto explora um fluxo de compra que precisa relacionar usuário, saldo disponível e estoque dos produtos. A API cadastra usuários, expõe um catálogo inicial de cafés e registra os itens e as quantidades compradas.":
    "This project explores a purchase workflow connecting users, available balances and product stock. The API registers users, exposes an initial coffee catalog and records purchased items and quantities.",
  "Cadastro, consulta e exclusão de usuários.":
    "User registration, retrieval and deletion.",
  "Catálogo de cafés carregado na inicialização da aplicação.":
    "A coffee catalog loaded when the application starts.",
  "Compra de diferentes cafés com cálculo do valor total e da quantidade.":
    "Purchasing different coffees with total price and quantity calculations.",
  "Verificações de saldo e estoque, atualização dos valores e registro da compra.":
    "Balance and stock checks, value updates and purchase recording.",
  "Fluxo de compra no service": "Purchase workflow in the service",
  "PurchaseService reúne a consulta ao usuário e aos cafés, o cálculo do total e as verificações de saldo e estoque antes de concluir o registro da compra.":
    "PurchaseService brings together user and coffee retrieval, total calculation, and balance and stock checks before recording the purchase.",
  "Valores com BigDecimal": "Values with BigDecimal",
  "O cálculo de subtotais, total da compra e saldo utiliza BigDecimal, mantendo a representação decimal dos valores monetários.":
    "Subtotals, purchase totals and balances are calculated with BigDecimal, preserving the decimal representation of monetary values.",
  "Separação entre API e persistência": "Separating the API from persistence",
  "DTOs e mapeadores manuais organizam as entradas e respostas. Entidades JPA e repositories cuidam da persistência no PostgreSQL.":
    "DTOs and manual mappers organize inputs and responses. JPA entities and repositories handle persistence in PostgreSQL.",
  "Usuários, cafés e compras": "Users, coffees and purchases",
  "Saldo, preço e estoque": "Balance, price and stock",
  "Entidades e repositories": "Entities and repositories",
  "Exceções específicas para estoque e saldo insuficientes.":
    "Specific exceptions for insufficient stock and balance.",
  "DTOs para os contratos de entrada e saída da API.":
    "DTOs for API input and output contracts.",
  "Organização em controllers, services, repositories e mappers.":
    "Organization into controllers, services, repositories and mappers.",
  "HTTP 404 · PÁGINA NÃO ENCONTRADA": "HTTP 404 · PAGE NOT FOUND",
  "Essa rota não existe.": "This route does not exist.",
  "O endereço pode ter mudado. Meus projetos e contatos continuam na página inicial.":
    "The address may have changed. You can still find my projects and contact details on the home page.",
  "Voltar ao início": "Back to home",
  "Página não encontrada | Igor Nunes": "Page not found | Igor Nunes",
  "Desenvolvedor de software com foco em backend Java, Kotlin e Spring Boot. Tenho experiência na manutenção e evolução de sistemas corporativos, incluindo PDV, APIs REST, controle de acesso e bancos de dados, além de aplicações web e mobile.":
    "Software developer with professional experience maintaining and evolving business systems, including point-of-sale software, REST APIs, access control and databases, as well as web and mobile applications. My focus is backend development with Java, Kotlin and Spring Boot.",
  "Portfólio de Igor Nunes, desenvolvedor de software com experiência em sistemas corporativos, web e mobile, com foco em backend Java, Kotlin, Spring Boot, APIs REST e SQL.":
    "Portfolio of Igor Nunes, a software developer with professional experience in business systems, web and mobile applications, focused on backend development with Java, Kotlin, Spring Boot, REST APIs and SQL.",
  "Sou Igor Nunes Leandro e atuo em diferentes etapas do desenvolvimento: interfaces, regras de negócio, APIs, integrações, dados e infraestrutura. Na Eres Informática, trabalho na evolução de um PDV com Java e Kotlin e em sistemas de ordens de serviço e painéis administrativos com PHP/Laravel e React/TypeScript. Minha experiência também inclui Flutter/Dart e manutenção pontual em Delphi.":
    "I am Igor Nunes Leandro, and I work across interfaces, business logic, APIs, integrations, data and infrastructure. At Eres Informática, I help evolve a Java and Kotlin point-of-sale system and develop service order systems and admin panels with PHP/Laravel and React/TypeScript. My experience also includes Flutter/Dart and occasional Delphi maintenance.",
  "Meu foco profissional é o ecossistema Java/Kotlin e Spring Boot: APIs REST, autorização, validação, tratamento de exceções e persistência. Aprofundo arquitetura, testes, SOLID e Clean Architecture em projetos próprios, com PostgreSQL, MySQL e experiência adicional com MongoDB.":
    "My professional focus is the Java/Kotlin and Spring Boot ecosystem: REST APIs, authorization, validation, exception handling and persistence. I deepen my knowledge of architecture, testing, SOLID and Clean Architecture through personal projects, using PostgreSQL and MySQL, with additional MongoDB experience.",
  "Também acompanho aplicações até a produção: containerização com Docker, servidores Linux, deploy e manutenção com Coolify e hospedagem na Hostinger.":
    "I also work on applications through to production: Docker containers, Linux servers, deployment and maintenance with Coolify and Hostinger hosting.",
  "Juazeiro do Norte, Ceará, Brasil": "Juazeiro do Norte, Ceará, Brazil",
  "Desenvolvedor Full Stack Mobile e Web":
    "Full-stack Mobile and Web Developer",
  "Tempo integral": "Full-time",
  "Dezembro de 2025 — Atual": "December 2025 — Present",
  Presencial: "On-site",
  "Desenvolvimento e manutenção de aplicações web e mobile, das funcionalidades e regras de negócio às integrações, APIs, bancos de dados e deploy em produção.":
    "Development and maintenance of web and mobile applications, from features and business logic to integrations, APIs, databases and production deployment.",
  "Aplicações com Java, Kotlin, PHP/Laravel e Flutter/Dart, além de manutenção pontual de sistemas em Delphi.":
    "Applications using Java, Kotlin, PHP/Laravel and Flutter/Dart, alongside occasional maintenance of Delphi systems.",
  "Manutenção e evolução de dois projetos distintos: um sistema de PDV desenvolvido em Java/Kotlin e uma aplicação mobile em Flutter/Dart, com implementação de novos recursos, correções e melhorias contínuas.":
    "Maintained and improved two separate projects: a Java/Kotlin point-of-sale system and a Flutter/Dart mobile application, implementing new features, fixes and ongoing improvements.",
  "Backend, APIs REST e integração entre sistemas, com regras de negócio e persistência em SQL e MySQL.":
    "Backend development, REST APIs and system integration, with business logic and SQL/MySQL persistence.",
  "Manutenção e evolução de um sistema PDV em Java e Kotlin, com correções, melhorias, regras de negócio e modernização gradual de sistemas legados.":
    "Maintenance and evolution of a Java and Kotlin point-of-sale system, including fixes, improvements, business logic and gradual modernization of legacy systems.",
  "Criação e otimização de APIs REST, tratamento centralizado de exceções e refatoração da autorização para serviços dedicados em Java e Kotlin, com persistência em SQL e MySQL.":
    "Development and optimization of REST APIs, centralized exception handling and refactoring authorization into dedicated Java and Kotlin services, with SQL and MySQL persistence.",
  "Desenvolvimento mobile com Flutter e Kotlin e integração das aplicações com serviços e APIs.":
    "Mobile development with Flutter and Kotlin, integrating applications with services and APIs.",
  "Sistemas de ordens de serviço para oficinas, pet shops e outros segmentos com PHP/Laravel e React/TypeScript, usando Git e code review. Testes, SOLID e Clean Architecture apoiam a manutenção, incluindo intervenções pontuais em Delphi.":
    "Service order systems for repair shops, pet shops and other businesses using PHP/Laravel and React/TypeScript, with Git and code review. Testing, SOLID and Clean Architecture support maintenance, including occasional Delphi work.",
  "Docker, ambientes Linux, Coolify e Hostinger para deploy e manutenção em produção.":
    "Docker, Linux environments, Coolify and Hostinger for deployment and production maintenance.",
  Estágio: "Internship",
  "Novembro de 2024 — Dezembro de 2025": "November 2024 — December 2025",
  "Desenvolvimento de software para problemas reais no ambiente acadêmico e social, com atuação em diferentes ecossistemas de backend.":
    "Software development for real problems in academic and social settings, working with different backend ecosystems.",
  "Plataforma de gestão de estágios com Python e Django, perfis de acesso, documentos e processos acadêmicos.":
    "Internship management platform with Python and Django, access roles, documents and academic workflows.",
  "APIs REST com Go e Gin para gestão de doações e descartes de medicamentos.":
    "REST APIs with Go and Gin for managing medicine donations and disposal.",
  "Endpoints, regras de negócio, integração entre componentes e persistência de dados com PostgreSQL e MongoDB.":
    "Endpoints, business logic, component integration and data persistence with PostgreSQL and MongoDB.",
  "Automações que contribuíram para reduzir em aproximadamente 40% o tempo de cadastro e acompanhamento manual. Uso de Docker, Docker Compose, Git, code review e práticas ágeis em planning, refinamentos, reviews e retrospectivas.":
    "Automations that helped reduce manual registration and tracking time by approximately 40%. Use of Docker, Docker Compose, Git, code review and agile practices in planning, refinement, reviews and retrospectives.",
  "Suporte Técnico": "Technical Support",
  "Agosto de 2023 — Dezembro de 2023": "August 2023 — December 2023",
  "Suporte técnico e manutenção de equipamentos, incluindo clonagem de HDs, manutenção de câmeras e testes de funcionamento para verificar qualidade e desempenho.":
    "Technical support and equipment maintenance, including hard drive cloning, camera maintenance and functional testing to check quality and performance.",
  "Tecnólogo em Análise e Desenvolvimento de Sistemas":
    "Degree in Systems Analysis and Development",
  "Janeiro de 2024 — Conclusão prevista: Dezembro de 2026":
    "January 2024 — Expected completion: December 2026",
  "Formação em desenvolvimento e engenharia de software, bancos de dados e backend. Projetos com Java, Spring Boot, SQL e PostgreSQL aplicam APIs REST, orientação a objetos, arquitetura e testes.":
    "Studies in software development and engineering, databases and backend development. Projects with Java, Spring Boot, SQL and PostgreSQL apply REST APIs, object-oriented programming, architecture and testing.",
  "Curso Técnico em Informática":
    "Technical Diploma in Computing",
  "Conhecimentos práticos de programação, redes de computadores, manutenção de computadores e tecnologia da informação.":
    "Practical knowledge of programming, computer networks, computer maintenance and information technology.",
  "Flutter · Dominando testes de integração":
    "Flutter · Mastering integration testing",
  "2º lugar na maratona interna de programação da UNIFAP":
    "2nd place in UNIFAP's internal programming contest",
  "Conquista acadêmica": "Academic achievement",
  "Conquista do 2º lugar na maratona interna de programação da UNIFAP, voltada à resolução de desafios de programação.":
    "Achieved 2nd place in UNIFAP's internal programming contest, focused on solving programming challenges.",
  "Workshop de Linux · NexTI UniFAP": "Linux Workshop · NexTI UniFAP",
  "Conhecimento compartilhado": "Knowledge sharing",
  "Workshop ministrado sobre Linux e suas distribuições, software livre, uso no mercado de tecnologia e em servidores, além de comandos essenciais de terminal.":
    "Delivered a workshop covering Linux and its distributions, free software, its use in the technology industry and servers, and essential terminal commands.",
  "Banco de dados": "Databases",
  "Modelagem, persistência e manipulação de dados.":
    "Data modeling, persistence and manipulation.",
  "Testes e qualidade": "Testing and quality",
  "Testes e princípios para organizar e manter aplicações.":
    "Testing and principles for organizing and maintaining applications.",
  Infraestrutura: "Infrastructure",
  "Ambientes, publicação e manutenção em produção.":
    "Environments, deployment and production maintenance.",
  "Experiência complementar": "Complementary experience",
  "Tecnologias utilizadas no trabalho com web e mobile.":
    "Technologies used in professional web and mobile development.",
  "Outras experiências backend": "Other backend experience",
  "Ecossistemas utilizados na minha trajetória profissional.":
    "Ecosystems used throughout my professional experience.",
  Mensageria: "Messaging",
  "Brokers, comunicação por mensagens e integração com serviços de e-mail.":
    "Brokers, messaging and integration with email services.",
  "Ecossistema Java": "Java ecosystem",
  "Ferramentas utilizadas nos projetos Java.": "Tools used in Java projects.",
  "API de Gestão de Aluguéis": "Rental Management API",
  "Projeto pessoal · Backend": "Personal project · Backend",
  "API Java com Spring Boot para o ciclo de locação: proprietários, inquilinos, imóveis, contratos, pagamentos mensais e autorização por papéis.":
    "A Java and Spring Boot API for the rental lifecycle: owners, tenants, properties, contracts, monthly payments and role-based authorization.",
  "Contratos, pagamentos e estados do ciclo de locação":
    "Contracts, payments and rental lifecycle states",
  "Autorização por papéis e validações de negócio":
    "Role-based authorization and business validation",
  "Autenticação baseada em papéis e autorização das operações.":
    "Role-based authentication and operation authorization.",
  "Estados do ciclo de locação, como ativos, expirados, pagos, vencidos e cancelados.":
    "Rental lifecycle states, including active, expired, paid, overdue and canceled.",
  "Segurança e regras de acesso": "Security and access rules",
  "Autenticação baseada em papéis e validações das regras de negócio organizam o acesso às operações do ciclo de locação.":
    "Role-based authentication and business rule validation organize access to rental lifecycle operations.",
  "Projeto pessoal · Full Stack": "Personal project · Full Stack",
  "Julho de 2025 — Agosto de 2025": "July 2025 — August 2025",
  "Streak de produtividade para acompanhar a continuidade do uso.":
    "Productivity streak to track consistent use.",
  "Estudo de mensageria": "Messaging study",
  "Projeto de estudo técnico": "Technical study project",
  "Exploração prática do funcionamento de brokers como RabbitMQ, acompanhando uma mensagem do producer até o consumer.":
    "A hands-on exploration of how brokers such as RabbitMQ work, following a message from producer to consumer.",
  "Brokers de mensagens": "Message brokers",
  Conceitos: "Concepts",
  "Estudo técnico": "Technical study",
  "Após um workshop de sistemas de mensageria na NexTI UniFAP, desenvolvi o MiniMQ para compreender, na prática, o funcionamento de brokers como RabbitMQ. O foco é entender o caminho das mensagens e a responsabilidade de cada componente.":
    "After a messaging systems workshop at NexTI UniFAP, I developed MiniMQ to gain a practical understanding of brokers such as RabbitMQ. The focus is on understanding the message flow and each component’s responsibility.",
  "Producers enviam mensagens para exchanges.":
    "Producers send messages to exchanges.",
  "Exchanges roteiam mensagens para queues.":
    "Exchanges route messages to queues.",
  "Queues armazenam mensagens para processamento por consumers.":
    "Queues store messages for processing by consumers.",
  "Envia mensagens": "Sends messages",
  "Roteia mensagens": "Routes messages",
  "Armazena mensagens": "Stores messages",
  "Processa mensagens": "Processes messages",
  "Fluxo de mensagens": "Message flow",
  "O estudo acompanha a responsabilidade de cada etapa, do envio ao processamento.":
    "The study follows each stage’s responsibility, from sending to processing.",
  "Avaliação de Projetos Integradores": "Integrative Project Assessment",
  "Avaliação digital": "Digital assessment",
  "Projeto acadêmico": "Academic project",
  "Sistema em produção na UniFAP para avaliação digital de Projetos Integradores dos cursos de ADS e Sistemas de Informação, com acesso por QR Code.":
    "A system in production at UniFAP for digital assessment of Integrative Projects in Systems Analysis and Development and Information Systems courses, with QR code access.",
  "Desenvolvido para o Centro Universitário Paraíso — UniFAP, o sistema está implantado em produção e substitui etapas manuais da avaliação de Projetos Integradores. O avaliador escaneia um QR Code, consulta os projetos e critérios e registra a avaliação digitalmente, em um fluxo mais ágil, transparente e acessível.":
    "Developed for Centro Universitário Paraíso — UniFAP, the system is deployed in production and replaces manual steps in Integrative Project assessment. Evaluators scan a QR code, review projects and criteria, and record their assessments digitally through a faster, more transparent and accessible workflow.",
  "Acesso aos critérios de avaliação por QR Code.":
    "Access to assessment criteria through a QR code.",
  "Avaliação digital com critérios de clareza, originalidade, impacto e execução.":
    "Digital assessment using clarity, originality, impact and execution criteria.",
  Avaliador: "Evaluator",
  "Inicia a avaliação": "Starts the assessment",
  "QR Code": "QR code",
  "Acessa o formulário": "Opens the form",
  Critérios: "Criteria",
  "Clareza, originalidade, impacto e execução":
    "Clarity, originality, impact and execution",
  "Registra a avaliação": "Records the assessment",
  "Fluxo da solução": "Solution workflow",
  "A jornada do avaliador, do acesso aos critérios até a avaliação digital.":
    "The evaluator’s journey, from accessing criteria to submitting a digital assessment.",
  "Ver projetos": "View projects",
  Contato: "Contact",
  SOBRE: "ABOUT",
  "DO DESENVOLVIMENTO À PRODUÇÃO": "FROM DEVELOPMENT TO PRODUCTION",
  "Backend, mobile e infraestrutura.": "Backend, mobile and infrastructure.",
  "Atuação atual": "Current role",
  "Base técnica e formação.": "Technical foundations and education.",
  "DESTAQUES & ATIVIDADES": "HIGHLIGHTS & ACTIVITIES",
  "Além da implementação.": "Beyond implementation.",
  "Cursos e certificações": "Courses and certifications",
  "Software Developer · Ceará, Brasil": "Software Developer · Ceará, Brazil",
  "Responsabilidades no código de API de Gestão de Aluguéis":
    "Code responsibilities in Rental Management API",
  "API DE GESTÃO DE ALUGUÉIS": "RENTAL MANAGEMENT API",
  "API de Gestão de Aluguéis | Igor Nunes · Backend Developer":
    "Rental Management API | Igor Nunes · Backend Developer",
  "Avaliação de Projetos Integradores | Igor Nunes · Backend Developer":
    "Integrative Project Assessment | Igor Nunes · Backend Developer",
  "POO":
    "OOP",
  "Mensageria e integrações":
    "Messaging and integrations",
  "Serviços de e-mail":
    "Email services",
  "Autenticação, autorização, contratos e tratamento de erros.":
    "Authentication, authorization, contracts and error handling.",
  "Validação":
    "Validation",
  "Tratamento de exceções":
    "Exception handling",
  "Projeto institucional":
    "Institutional project",
  "Em produção na UniFAP":
    "In production at UniFAP",
  "Gestão de Estoque e Serviços":
    "Inventory and Service Management",
  "Gestão de Estoque e Serviços | Igor Nunes · Backend Developer":
    "Inventory and Service Management | Igor Nunes · Backend Developer",
  "Gestão multiempresa":
    "Multi-company management",
  "Projeto comercial":
    "Commercial project",
  "Sistema web multiempresa para produtos, estoque, clientes e ordens de serviço, com React/TypeScript, Laravel, PostgreSQL e Docker. Em finalização para a primeira implantação.":
    "A multi-company web system for products, inventory, customers and service orders, built with React/TypeScript, Laravel, PostgreSQL and Docker. Being finalized for its first deployment.",
  "Em finalização":
    "Being finalized",
  "Sistema desenvolvido para comercialização, reunindo gestão de estoque e serviços prestados ao cliente em uma aplicação multiempresa. O primeiro cliente aguarda a conclusão e a implantação da solução.":
    "A system developed for commercialization, combining inventory and customer service management in a multi-company application. The first customer is waiting for completion and deployment.",
  "Gestão de produtos, clientes, serviços e ordens de serviço.":
    "Management of products, customers, services and service orders.",
  "Acompanhamento de serviços com registros fotográficos, status e histórico de atendimentos.":
    "Service tracking with photos, statuses and service history.",
  "Controle de acesso e isolamento de dados por empresa.":
    "Access control and data isolation per company.",
  "Separação de dados por empresa":
    "Data separation per company",
  "Regras de negócio, controle de acesso e isolamento de dados por empresa organizam a operação multiempresa e a evolução do sistema.":
    "Business rules, access control and data isolation per company structure the multi-company operation and support system evolution.",
  "Interface web de gestão":
    "Management web interface",
  "Persistência de produtos, estoque, clientes e serviços":
    "Persistence of products, inventory, customers and services",
  "Estoque, ordens de serviço e histórico de atendimentos":
    "Inventory, service orders and service history",
  "Controle de acesso e isolamento por empresa":
    "Access control and isolation per company",
  "Igor Nunes — Software Developer. Backend com Java, Kotlin e Spring Boot.":
    "Igor Nunes — Software Developer. Backend with Java, Kotlin and Spring Boot.",
  "Software Developer · Crato, Ceará, Brasil":
    "Software Developer · Crato, Ceará, Brazil",
  "Telefone":
    "Phone",
};
