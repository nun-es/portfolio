# Auditoria de conteúdo

Revisão: **7 de setembro de 2026**. Esta auditoria orienta a manutenção dos dados em `src/data/`; não representa certificação da qualidade dos projetos externos.

## Origem das informações

- **Portfólio original ([script.js](https://github.com/nun-es/portfolio/blob/752105c7315f22322551abefa2cf88dd5a6a93bc/script.js) e `index.html`):** nome, localização, contato, experiências na Eres Informática e NexTI / UniFAP, formação, competição acadêmica e cursos. Esses fatos foram preservados e reescritos; não houve verificação independente de vínculos profissionais ou credenciais.
- **Orientação do autor nesta evolução:** posicionamento em backend com Java e Spring Boot e conhecimentos complementares. Tecnologias listadas em `skills.js` não indicam senioridade, anos de uso ou experiência profissional com cada item.
- **GitHub público:** READMEs, dependências e arquivos de implementação consultados para conferir os projetos. Em caso de divergência, a descrição prioriza o código. Os projetos externos não foram compilados nem tiveram suas suítes executadas nesta auditoria.

## Evidências técnicas

| Projeto | O que foi conferido | Fontes |
| --- | --- | --- |
| Task Manager | Java 21, Spring Boot, JPA, PostgreSQL, Flyway, MapStruct, Spring Security, JWT e dependências de testes | [pom.xml](https://github.com/nun-es/api-task/blob/ff7e12ebbb9fb72c0ed0d2d9e351ef9dfbb8e361/pom.xml) |
| Task Manager | Paginação e verificação do vínculo entre usuário e tarefa em operações individuais | [TaskService.java](https://github.com/nun-es/api-task/blob/ff7e12ebbb9fb72c0ed0d2d9e351ef9dfbb8e361/src/main/java/com/example/apitask/services/TaskService.java) |
| Task Manager | Publicação de mensagens para filas de boas-vindas e tarefas com RabbitTemplate | [EmailPublisher.java](https://github.com/nun-es/api-task/blob/ff7e12ebbb9fb72c0ed0d2d9e351ef9dfbb8e361/src/main/java/com/example/apitask/email/EmailPublisher.java) |
| Task Manager | Arquivos de testes de controllers, services e repositories; Dockerfile e Compose | [Testes](https://github.com/nun-es/api-task/tree/ff7e12ebbb9fb72c0ed0d2d9e351ef9dfbb8e361/src/test), [Compose](https://github.com/nun-es/api-task/blob/ff7e12ebbb9fb72c0ed0d2d9e351ef9dfbb8e361/docker-compose.yml) |
| Task Manager Web | Angular 17.3, rotas, guard e interceptor; origem da captura de interface | [package.json](https://github.com/nun-es/front-task/blob/main/package.json), [código](https://github.com/nun-es/front-task/tree/main/src/app), [README](https://github.com/nun-es/front-task/blob/main/README.md) |
| Rent API | Java 21, Spring Boot, PostgreSQL, Flyway, MapStruct, HATEOAS e OpenAPI | [pom.xml](https://github.com/nun-es/rent-api/blob/704839e077615f7401afa2b1da7cdaebad22da0d/pom.xml) |
| Rent API | Criação transacional de contratos, mudança de disponibilidade e geração de parcelas; confirmação com verificação do proprietário | [ContractService.java](https://github.com/nun-es/rent-api/blob/704839e077615f7401afa2b1da7cdaebad22da0d/src/main/java/com/example/apiRent/services/ContractService.java), [PaymentService.java](https://github.com/nun-es/rent-api/blob/704839e077615f7401afa2b1da7cdaebad22da0d/src/main/java/com/example/apiRent/services/PaymentService.java) |
| Rent API | Arquivos de testes de services | [Testes](https://github.com/nun-es/rent-api/tree/704839e077615f7401afa2b1da7cdaebad22da0d/src/test/java/com/example/apiRent/services) |
| Coffee API | Java 21, Spring Boot, JPA e PostgreSQL | [pom.xml](https://github.com/nun-es/coffee-api/blob/cb50bf2c4f21fd6b1fc32565b7d68132266224a5/pom.xml) |
| Coffee API | Cálculos com BigDecimal, verificações de saldo/estoque e mapeamento manual | [PurchaseService.java](https://github.com/nun-es/coffee-api/blob/cb50bf2c4f21fd6b1fc32565b7d68132266224a5/src/main/java/com/example/coffe/services/PurchaseService.java), [mappers](https://github.com/nun-es/coffee-api/tree/cb50bf2c4f21fd6b1fc32565b7d68132266224a5/src/main/java/com/example/coffe/mappers) |

## Correções e limites

- **Coffee API:** o README citava MapStruct, mas o código usa mapeadores manuais e não declara essa dependência. O fluxo de compra não tem `@Transactional`; a descrição não promete atomicidade ou consistência transacional. Não foram encontrados testes específicos das regras de compra, apenas teste de contexto.
- **Rent API:** Spring Security aparece no README como planejado e não consta no `pom.xml`. A verificação do proprietário na regra de pagamento não deve ser apresentada como autenticação implementada.
- **Task Manager:** foi confirmada a publicação em RabbitMQ. Não se afirma entrega garantida de e-mail, funcionamento de um consumidor Gmail ou cobertura integral de autorização.
- **Todos os projetos:** presença de testes não comprova aprovação, cobertura ou confiabilidade em produção. Diagramas representam responsabilidades lógicas, não uma infraestrutura implantada. “Repositório público” descreve disponibilidade do código; não significa projeto concluído ou serviço online.
- **Experiência e formação:** não há datas de emprego, duração de vínculos, métricas profissionais, arquivo de currículo ou URLs de certificados no conteúdo original. Os cursos são apresentados como formação complementar. O período acadêmico `2024–2026` foi preservado sem afirmar conclusão. Não se presume vínculo empregatício atual.

## Manutenção dos campos

- Mantenha `slug` estável para preservar os endereços das páginas. Use `repositories` para links do código e instruções de execução.
- `demo` é opcional: inclua uma URL somente após verificar a demonstração. Ausência do campo deve ocultar o botão.
- `image` é opcional e deve conter captura real, texto alternativo descritivo, caminho da imagem e dimensões. Prefira um arquivo local otimizado. Confira se o template utiliza esses campos ao adicionar outra captura.
- Mantenha `quality` como array; use `[]` quando não houver conteúdo comprovado. O template omite a seção vazia. Separe organização de código de evidências de testes: uma lista de boas práticas não demonstra cobertura.
- Registre decisões existentes no código. Métricas, dificuldades enfrentadas, aprendizados pessoais e resultados exigem relato do autor ou evidência adicional; não devem ser deduzidos de nomes de bibliotecas.
- Ao trocar o projeto em destaque ou reordenar projetos, confira imagem, legendas e pontos técnicos da Home. Ao modificar perfil ou stack, confira também a Home e os metadados, evitando informações divergentes.
