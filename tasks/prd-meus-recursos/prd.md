# Documento de Requisitos do Produto (PRD)

## Visão geral

O **Meus Recursos — Laricode** é um site standalone dedicado exclusivamente à curadoria de recursos técnicos, habilidades de agentes de IA (Agent Skills), cupons exclusivos de parceiros, roadmaps de estudo, projetos pessoais e iniciativas open source da Larissa Albuquerque (`laricode.com`). Atualmente, essa experiência vive como uma sub-aba (`#projetos`) dentro do portfólio principal `https://www.laricode.com/`.

Ao extrair essa seção para uma aplicação web independente, o público-alvo — pessoas desenvolvedoras, estudantes de tecnologia, entusiastas de IA aplicada e recrutadores/parceiros — ganha um endereço focado, rápido, compartilhável e navegável diretamente, preservando integralmente a identidade visual editorial/Bauhaus "paper & ink" com acentos dopamina do `laricode.com`.

## Objetivos

- **Independência e compartilhamento**: Disponibilizar a experiência completa de "Meus Recursos" em um site autônomo, com carregamento rápido e URLs/âncoras diretas por categoria.
- **Fidelidade visual e de marca**: Reproduzir com 100% de consistência os tokens visuais, tipografia, bordas, controles em pílula e linguagem visual do `laricode.com`.
- **Conversão e utilidade prática**: Permitir cópia com 1 clique para cupons de desconto, prompt de instalação das 13 Agent Skills (`lari-skills`) e e-mail de contato, com feedback visual imediato.
- **Descoberta e filtragem**: Garantir que visitantes filtrem rapidamente entre `Todos`, `Skills`, `Cupons (5)`, `Roadmaps`, `Projetos Pessoais` e `Open Source`, além de alternar entre Português (`PT`) e Inglês (`EN`).
- **Qualidade e acessibilidade**: Atingir navegação completa por teclado, contraste adequado, responsividade mobile/tablet/desktop e cobertura de testes automatizados e validação E2E.

## Histórias de usuário

- **US1**: Como pessoa desenvolvedora usando agentes de IA, quero visualizar a lista das 13 Agent Skills do `lari-skills` e copiar o prompt de instalação com um clique para começar a usá-las no meu ambiente sem precisar navegar manualmente pelo repositório.
- **US2**: Como estudante ou profissional de tecnologia, quero filtrar por "Cupons (5)" e copiar o código promocional de parceiros (HostGator, Alura, Use_T.I, Casa do Código) ou acessar a bolsa FIAP para aproveitar os descontos rapidamente.
- **US3**: Como visitante interessado na trilha técnica da Larissa, quero navegar pelas abas do roadmap ("IA Aplicada & Agentes", "Arquitetura & Full Stack", "Pesquisa CIn/UFPE") para acompanhar fases concluídas, em andamento e próximos passos.
- **US4**: Como recrutador ou colaborador open source, quero inspecionar os detalhes dos projetos pessoais e repositórios open source (`lari-skills`, `lari-sdd`, Templates Full Stack) em modais/drawers dedicados sem sair da página.
- **US5**: Como visitante internacional, quero alternar o idioma do site entre Português (`PT`) e Inglês (`EN`) pelo botão no cabeçalho para ler todo o conteúdo na minha língua de preferência.
- **US6**: Como visitante que chegou pelo site independente, quero poder voltar facilmente para o portfólio principal (`https://www.laricode.com/`) ou copiar o e-mail de contato no rodapé.

## Principais funcionalidades

### 1. Navegação em Cápsula e Identidade Editorial/Bauhaus
Cabeçalho flutuante em formato de pílula com a marca `LA`, os 3 ícones geométricos Bauhaus (círculo azul Klein, quadrado coral, triângulo marigold), título "Meus Recursos", link para o portfólio principal (`laricode.com`) e seletor de idioma `PT`/`EN`.
- **RF1**: Exibir navbar flutuante responsiva com identidade visual `LA` + formas Bauhaus, link externo para `https://www.laricode.com/` e botão de alternância de idioma `PT`/`EN`.

### 2. Filtro por Categorias em Pílulas
Barra de filtros logo abaixo do cabeçalho da página permitindo visualizar tudo ou isolar uma categoria específica.
- **RF2**: Permitir filtragem instantânea entre `Todos`, `Skills`, `Cupons (5)`, `Roadmaps`, `Projetos Pessoais` e `Open Source`, destacando a pílula ativa e atualizando as seções visíveis (e hash/query da URL).

### 3. Catálogo de Skills (`lari-skills`) e Hard Skills
Lista completa das 13 Agent Skills com comando em fonte monoespaçada, descrição e link direto para o `SKILL.md` no GitHub, além do botão de cópia de instalação e banner de Hard Skills.
- **RF3**: Exibir as 13 Agent Skills (`/sdd-architect`, `/context-harness`, `/rag-reviewer`, `/research-structurer`, `/collab-visibility`, `/literature-synthesizer`, `/hackathon-architect`, `/cfp-curator`, `/tech-content-scripter`, `/socratic-code-mentor`, `/video-edit-style`, `/lesson`, `/token-saver`) com links externos para `github.com/larialbu/lari-skills`.
- **RF4**: Fornecer botão "Copiar pedido de instalação pro seu agente" que copia um prompt pronto para a área de transferência com feedback visual (toast/estado copiado).
- **RF5**: Exibir o banner horizontal "Hard Skills & Stack Técnica" com botão "Ver stack completa" que abre um modal/drawer detalhando a stack (IA Generativa, AI Agents, RAG, MCP, React, Next.js, NestJS, TypeScript, Cloud).

### 4. Cupons Exclusivos de Parceiros
Grade de cards com os 5 parceiros oficiais (`HOSTGATOR`, `ALURA`, `USE_T.I`, `CASA DO CÓDIGO`, `FIAP`).
- **RF6**: Exibir os 5 cards de cupons com selo do parceiro, título, descrição, código copiável com 1 clique (`LARIDEV`, `star_lari`, `laridev`, `AF-b5d2572e`) quando aplicável e botão CTA externo abrindo em nova aba.

### 5. Roadmaps ("O que estou estudando")
Seção interativa com 3 abas de trilhas de estudo e indicador de progresso.
- **RF7**: Permitir alternar entre as 3 trilhas (`IA Aplicada & Agentes`, `Arquitetura & Full Stack`, `Pesquisa (CIn/UFPE)`), exibindo fases numeradas (`FASE 01`, `FASE 02`, `FASE 03`), status visual (`Concluído & Aplicado`, `Em andamento · Foco Atual`, `Próximos Passos`), itens de checklist e tags de tecnologias.

### 6. Projetos Pessoais e Open Source com Detalhes
Seções dedicadas para Projetos Pessoais (`Agentes Autônomos, RAG & Second Brain`) e Open Source (`lari-skills`, `lari-sdd`, `Templates Full Stack, MCP & Agentes IA`), com link para `github.com/larialbu`.
- **RF8**: Exibir os cards de Projetos Pessoais e Open Source com categoria, título, descrição, tags e botão "Ver detalhes" que abre um modal/drawer acessível com informações aprofundadas e links relevantes.

### 7. Internacionalização (PT/EN) e Rodapé de Contato
Suporte completo a Português e Inglês e rodapé enxuto com links e cópia de e-mail.
- **RF9**: Traduzir dinamicamente toda a interface (navegação, títulos, filtros, descrições, botões, modais, toasts) ao alternar entre `PT` e `EN`.
- **RF10**: Exibir rodapé com link para `laricode.com`, GitHub `@larialbu` e botão para copiar `contato.lari.devcode@gmail.com`.

## Critérios de aceitação

- **CA-01 (RF1, RF9)**: Dado o site carregado em Português, quando o usuário clica no botão `EN` na navbar, então todos os textos da interface são atualizados para Inglês e o botão passa a indicar `PT` (e vice-versa).
- **CA-02 (RF2)**: Dado o filtro padrão `Todos`, quando o usuário seleciona `Cupons (5)`, então apenas a seção de Cupons Exclusivos é exibida e a pílula `Cupons (5)` recebe o estado ativo.
- **CA-03 (RF3, RF4)**: Dado a seção de Skills visível, quando o usuário clica em "Copiar pedido de instalação pro seu agente", então o texto do prompt é copiado para a área de transferência e um feedback visual ("Copiado!") é exibido por alguns segundos.
- **CA-04 (RF5, RF8)**: Dado qualquer botão "Ver stack completa" ou "Ver detalhes", quando o usuário clica nele, então um modal/drawer acessível é aberto com foco gerenciado, podendo ser fechado por botão, tecla `Esc` ou clique no backdrop.
- **CA-05 (RF6)**: Dado os cards de cupons com código (`LARIDEV`, `star_lari`, `laridev`, `AF-b5d2572e`), quando o usuário clica no botão do cupom, então o código é copiado para a área de transferência com feedback visual imediato.
- **CA-06 (RF7)**: Dado a seção Roadmaps, quando o usuário clica na aba `Arquitetura & Full Stack` ou `Pesquisa (CIn/UFPE)`, então o conteúdo das fases e o indicador de progresso atualizam para refletir a trilha selecionada.
- **CA-07 (RF10)**: Dado o rodapé do site, quando o usuário clica no botão de copiar e-mail, então `contato.lari.devcode@gmail.com` é copiado para a área de transferência com confirmação visual.

## Experiência do usuário

- **Estética "Paper & Ink" + Bauhaus**: Fundo papel quente (`#f6f5f0`), superfícies brancas (`#ffffff`), tinta escura (`#111318`), bordas finas `1px`, tipografia expressiva (`Bricolage Grotesque` para títulos, `Manrope` para corpo, `JetBrains Mono` para comandos, códigos e badges) e acentos em Klein Blue (`#1a4bff`), Coral (`#ff4d2a`), Marigold (`#ffd23f`) e Mint (`#00a86b`).
- **Micro-interações**: Elevação suave nos cards ao passar o mouse (`cubic-bezier(.16, 1, .3, 1)`), feedback de cópia via toast acessível (`aria-live="polite"`) e estado inline no botão clicado.
- **Responsividade**: Layout fluido até `1080px` de largura máxima, adaptando grades para 1 coluna no mobile, 2 colunas em tablet e 2–3 colunas no desktop, com barra de filtros rolável horizontalmente ou quebrando em linhas sem causar overflow horizontal.
- **Acessibilidade**: Semântica HTML5 (`header`, `nav`, `main`, `section`, `footer`), `aria-pressed` / `aria-selected` nos filtros e abas, `role="dialog"` + `aria-modal="true"` nos modais e foco visível em todos os elementos interativos.

## Restrições técnicas de alto nível

- Aplicação web estática/SPA moderna executável localmente em ambiente de desenvolvimento e pronta para build de produção estático (ex.: Vercel, Netlify ou GitHub Pages).
- Sem dependência de backend proprietário ou banco de dados externo: todo o conteúdo curado é estruturado localmente de forma tipada e fácil de manter.
- Fontes web carregadas de forma performática (`Bricolage Grotesque`, `Manrope`, `JetBrains Mono`).
- Links externos devem abrir com `target="_blank"` e `rel="noopener noreferrer"`.

## Fora do escopo

- As demais páginas do portfólio principal (`Início` e `Minha bagagem` completas de `laricode.com`), que permanecem no site principal; este projeto foca exclusivamente no site standalone de **Meus Recursos**.
- Painel administrativo (CMS) ou autenticação de usuários para edição dinâmica de cupons/skills via banco de dados.
- Integração com APIs externas em tempo real para buscar dados do GitHub (os dados curados das skills e projetos residem no próprio projeto para garantir performance e fidelidade ao conteúdo atual).
