# Igor Nunes · Portfólio

Portfólio profissional com foco em backend Java, Kotlin e Spring Boot, disponível em **https://portfolio-cm5v.vercel.app/**.

A interface usa HTML estático, CSS e JavaScript nativo. Um pequeno gerador em Node.js monta a Home, sete páginas de projetos, um currículo e a página 404 a partir dos dados em `src/data/`. O navegador não precisa de framework, chamadas ao GitHub ou JavaScript para acessar o conteúdo principal.

## Executar localmente

Requisitos: **Node.js 22.13+ ou 24+** e npm. As dependências são usadas apenas no desenvolvimento e nos testes.

```sh
npm ci
npm run dev
```

Abra **http://127.0.0.1:4173/**. O comando gera o site e observa alterações nos arquivos; atualize o navegador após editar. Para visualizar somente o resultado de produção:

```sh
npm run build
npm run preview
```

`dist/` é gerado automaticamente e não deve ser editado ou versionado. O antigo `index.html` da raiz foi substituído pelos templates; não use o Live Server na raiz nem abra `playwright-report/index.html` para visualizar o portfólio — esse arquivo contém apenas o relatório de testes.

## Apresentação para recrutadores

A abertura destaca o foco em Java, Kotlin e Spring Boot, a atuação atual e caminhos diretos para projetos, contato e currículo. A identidade em preto, branco e cinza foi preservada.

O **OpsPilot** aparece primeiro nos projetos selecionados, porque é o projeto Java mais completo e tem código público. A página dele mostra uma captura da interface com dados de exemplo; o card da Home mantém o diagrama. O projeto de **Avaliação de Projetos Integradores** vem em seguida: foi solicitado pela coordenação de ADS e Sistemas de Informação, está em produção e é utilizado a cada semestre. O sistema comercial de gestão de estoque e ordens de serviço aparece depois, identificado como em finalização, com o primeiro cliente aguardando a conclusão e a implantação. A Rent API e o Task Manager também recebem destaque, com acesso ao código. Os destaques usam diagramas para manter a apresentação consistente; a captura do Task Manager foi removida da Home e da página do projeto.

O link **Ver currículo** abre **http://127.0.0.1:4173/resumo/**; a URL anterior foi mantida. O currículo reúne perfil, competências, experiência, projetos, formação e cursos, com conteúdo do PDF enviado pelo autor e das atualizações confirmadas na conversa. O design da página foi preservado.

Os botões **Baixar currículo (PDF · PT)** e **Baixar currículo (PDF · EN)** entregam versões em português e inglês, ambas em uma página A4. O currículo online acompanha o idioma selecionado no cabeçalho. **Imprimir / salvar PDF** usa o idioma atual da página. Os downloads e o conteúdo funcionam sem JavaScript.

Edite `src/data/resume.js` para atualizar os dados específicos do currículo, as competências e os pontos de experiência; projetos, formação e cursos reutilizam os dados do site. O PDF é gerado pelo mesmo template. Após alterar conteúdo ou estilos, atualize o arquivo publicado com:

```sh
node scripts/generate-resume.mjs
npm run build
```

A geração exige o Chromium do Playwright e funciona sem acessar serviços externos. O build normal copia `assets/documents/igor-nunes-curriculo.pdf` e `assets/documents/igor-nunes-resume-en.pdf` e não exige navegador.

## Organização

```text
src/
  data/
    profile.js       Perfil, contatos, experiência, formação e cursos
    resume.js        Dados e seleção de conteúdo do currículo
    projects.js      Projetos, funcionalidades e decisões técnicas
    skills.js        Competências organizadas por contexto
  templates/
    shared.js        HTML base, metadados e componentes compartilhados
    home.js          Home e apresentação dos projetos
    resume.js        Currículo e conteúdo para impressão
    project.js       Detalhes de projeto e página 404
assets/
  css/site.css       Tokens visuais, temas e layouts responsivos
  css/professional.css  Apresentação profissional e impressão do currículo
  js/main.js        Menu, tema, navegação ativa e copiar e-mail
  fonts/            Fontes WOFF2 locais e licenças OFL
  images/           Screenshot WebP, favicon e imagens de compartilhamento
scripts/
  build.mjs         Geração das páginas, sitemap e robots.txt
  serve.mjs         Servidor local e modo de desenvolvimento
  generate-social-image.mjs  Exportação da imagem Open Graph
tests/
  build.test.mjs    Conteúdo estático, SEO, rotas e segurança do build
  e2e/              Navegação, temas, responsividade e acessibilidade
```

## Atualizar o conteúdo

Edite `src/data/profile.js` para atualizar perfil, contato, textos da apresentação, experiência, cursos ou formação. Experiências, períodos, vínculo atual, formação e atividades mesclam os dados anteriores com o currículo PDF fornecido pelo autor em 15 de setembro de 2026. Formação é uma lista; não se presume conclusão antes da data informada.

Para adicionar um projeto, inclua um objeto em `src/data/projects.js`. O tipo `Project`, documentado com JSDoc nesse arquivo, descreve os campos. O build cria a página, os links e a entrada no sitemap automaticamente.

- `slug`: identificador único, como `minha-api`. Preserve-o após publicar para manter a URL.
- `summary` e `context`: resumo da solução e problema abordado.
- `features`, `decisions` e `architecture`: funcionalidades reais, decisões técnicas e responsabilidades do código.
- `repositories`: links com `label` e `url`; não há integração em tempo real com a API do GitHub.
- `quality`: evidências de organização, validação e testes. Use `[]` para ocultar a seção.
- `image`: opcional; use `src` relativo à raiz da publicação, como `assets/images/minha-api.webp`, `alt`, `width`, `height` e, opcionalmente, `caption`. As dimensões devem corresponder ao arquivo real.
- `diagramOnCard`: opcional; use `true` para manter o diagrama no card da Home quando o projeto tiver `image`.
- `featured` e `cardHighlights`: controlam os destaques na Home e a seleção do currículo. A ordem em `projects.js` define a apresentação. `production: true` identifica uso em produção confirmado pelo autor.
- `demo`: opcional; mostre apenas uma demonstração realmente disponível.

As tecnologias de `skills.js` representam experiência, projetos e conhecimentos informados pelo autor, sem percentuais ou níveis inventados. O grupo com `primary: true` recebe destaque visual.

Veja [a auditoria de conteúdo](docs/content-audit.md) para as fontes técnicas e os limites das informações apresentadas.

## Verificar a implementação

```sh
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Em um Linux novo, dependências de sistema do navegador podem exigir `npx playwright install --with-deps chromium`. Depois da preparação inicial, `npm run check` executa toda a sequência.

Os testes verificam publicação na raiz e em subdiretório, metadados, JSON-LD, imagens e destinos internos, preservação de arquivos pelo build, conteúdo sem JavaScript, 404 com status correto, teclado, menu mobile, copiar e-mail, temas, ausência de overflow e regras WCAG com axe. A auditoria automática complementa a revisão visual; não substitui uma avaliação manual completa de acessibilidade.

O relatório HTML fica em `playwright-report/`. Os testes publicam uma cópia isolada em uma pasta temporária, usando a porta `4175`, para não interferir no preview local.

## Publicar na Vercel

O arquivo `vercel.json` configura:

- Build: `npm run build`.
- Diretório de saída: `dist`.
- Rotas estáticas com barra final e página 404, sem fallback de SPA.

O canonical, Open Graph, Twitter card, JSON-LD, sitemap e robots usam por padrão **https://portfolio-cm5v.vercel.app/**. Se o domínio mudar, configure a variável de ambiente `SITE_URL` na Vercel antes do próximo build. Ela também aceita um subdiretório:

```sh
SITE_URL=https://example.com/portfolio/ npm run build
```

Não é necessário fornecer tokens, chaves de API ou variáveis secretas. Esta implementação prepara a publicação, mas não executa deploy nem altera o site público automaticamente.

## Identidade visual e assets

Os tokens no início de `assets/css/site.css` controlam as cores, a tipografia e o tema escuro. DM Sans e IBM Plex Mono são servidas localmente, com `font-display: swap`. Os ícones e diagramas são vetoriais. Os projetos em destaque usam diagramas de arquitetura ou fluxo da solução; a captura do Task Manager não é exibida.

A imagem Open Graph é um PNG pré-gerado. Para atualizar sua composição, edite `assets/images/og-image.svg` e execute:

```sh
node scripts/generate-social-image.mjs
```

Esse comando usa o Chromium instalado para os testes e as fontes locais. O build normal apenas copia os assets e não depende do navegador.

## Português e inglês

O controle **PT / EN**, ao lado do tema, traduz o conteúdo sem recarregar a página. A preferência é salva em `portfolio-language`, independentemente de `portfolio-theme`. O HTML inicial continua em português e funciona sem JavaScript; o catálogo inglês só é baixado quando necessário.

As traduções ficam em `assets/js/locales/en.js`, usando o texto original em português como chave. Ao alterar ou adicionar conteúdo, atualize a tradução correspondente. Nomes de empresas, tecnologias, identificadores de código e capturas reais são preservados. O seletor atualiza o idioma do documento, os textos alternativos, as descrições e os controles acessíveis; as URLs permanecem as mesmas.

## Próximas atualizações de conteúdo

Vale acrescentar links verificáveis de certificados e repositórios do MiniMQ e da avaliação acadêmica quando esses dados estiverem disponíveis. Novas demonstrações, resultados e decisões dos projetos devem ser adicionados com evidências ou informações do autor.
