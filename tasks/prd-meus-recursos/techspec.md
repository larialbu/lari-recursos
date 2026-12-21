# Especificação técnica

## Resumo

A solução será implementada como uma Single-Page Application (SPA) estática em **React + TypeScript + Vite**, utilizando CSS custom properties dedicadas (`tokens.css`) para reproduzir fielmente o sistema visual editorial/Bauhaus "paper & ink" com acentos dopamina do `laricode.com`. Todo o conteúdo curado (13 Agent Skills, 5 cupons, 3 trilhas de roadmap, projetos pessoais e iniciativas open source) e os dicionários bilíngues (`PT`/`EN`) residem em módulos TypeScript tipados, garantindo carregamento instantâneo e build estático sem dependência de backend.

A interface é organizada em componentes modulares e acessíveis, com filtragem por categoria sincronizada com estado e hash/parâmetro de URL, cópia para área de transferência com fallback seguro e feedback via toast (`aria-live="polite"`), abas interativas para roadmaps e modal/drawer acessível (`role="dialog"`) para detalhes técnicos.

## Arquitetura do sistema

### Visão dos componentes

- **`src/App.tsx`**: Orquestrador principal de estado (idioma `pt` | `en`, categoria ativa `all` | `skills` | `coupons` | `roadmaps` | `personal` | `opensource`, item selecionado para modal e mensagem do toast).
- **`src/components/Navbar.tsx`**: Cápsula flutuante superior com logo `LA` + 3 formas geométricas Bauhaus (círculo azul Klein, quadrado coral, triângulo marigold), indicador de seção "Meus Recursos", link para `https://www.laricode.com/` e botão circular `PT`/`EN`.
- **`src/components/ResourcesHeader.tsx`**: Título principal, subtítulo e barra de filtros em pílula (`Todos`, `Skills`, `Cupons (5)`, `Roadmaps`, `Projetos Pessoais`, `Open Source`).
- **`src/components/SkillsSection.tsx`**: Lista das 13 Agent Skills (`lari-skills`) com comando monospace, descrição e link para `SKILL.md`, botão de cópia do pedido de instalação para agentes e banner horizontal "Hard Skills & Stack Técnica".
- **`src/components/CouponsSection.tsx`**: Grade de 5 cards de cupons (`HOSTGATOR`, `ALURA`, `USE_T.I`, `CASA DO CÓDIGO`, `FIAP`) com botão de cópia do código e CTA externo.
- **`src/components/RoadmapsSection.tsx`**: Controle de 3 abas (`IA Aplicada & Agentes`, `Arquitetura & Full Stack`, `Pesquisa (CIn/UFPE)`), contador de progresso e cards de fase (`FASE 01..03`) com status, checklist e tags.
- **`src/components/ProjectsSection.tsx`**: Renderiza as seções de Projetos Pessoais e Open Source com link para `https://github.com/larialbu` e botões "Ver detalhes".
- **`src/components/DetailModal.tsx`**: Modal/drawer acessível para exibir a stack completa de Hard Skills ou detalhes aprofundados de Projetos Pessoais e Open Source, com fechamento por botão, tecla `Escape` e clique no backdrop.
- **`src/components/Footer.tsx`**: Rodapé minimalista com links para `laricode.com`, GitHub `@larialbu` e botão para copiar `contato.lari.devcode@gmail.com`.
- **`src/components/Toast.tsx`**: Notificação flutuante acessível (`aria-live="polite"`) exibida após ações de cópia.
- **`src/utils/clipboard.ts`**: Utilitário de cópia usando `navigator.clipboard.writeText` com fallback para `document.execCommand('copy')`.

## Design de implementação

### Principais interfaces

```ts
export type Locale = 'pt' | 'en';
export type CategoryFilter = 'all' | 'skills' | 'coupons' | 'roadmaps' | 'personal' | 'opensource';

export interface LocalizedText {
  pt: string;
  en: string;
}

export interface ClipboardResult {
  ok: boolean;
}
```

### Modelos de dados

#### `SkillItem` — Item de Agent Skill (`lari-skills`)

| Campo         | Tipo            | Obrigatório | Descrição                                |
| ------------- | --------------- | ----------- | ---------------------------------------- |
| `command`     | `string`        | sim         | Comando slash (ex.: `/sdd-architect`)    |
| `description` | `LocalizedText` | sim         | Descrição curta em PT e EN               |
| `url`         | `string`        | sim         | URL direta para o `SKILL.md` no GitHub   |

#### `CouponItem` — Cupom de parceiro

| Campo         | Tipo            | Obrigatório | Descrição                                |
| ------------- | --------------- | ----------- | ---------------------------------------- |
| `id`          | `string`        | sim         | Identificador único                      |
| `partner`     | `string`        | sim         | Nome em caixa alta (ex.: `HOSTGATOR`)    |
| `code`        | `string \| null` | não        | Código copiável ou `null` (ex.: FIAP)    |
| `title`       | `LocalizedText` | sim         | Título do benefício                      |
| `description` | `LocalizedText` | sim         | Descrição do desconto/parceria           |
| `ctaLabel`    | `LocalizedText` | sim         | Texto do botão externo                   |
| `url`         | `string`        | sim         | URL de destino                           |

#### `RoadmapTrack` e `RoadmapPhase` — Trilhas e fases de estudo

| Campo      | Tipo             | Obrigatório | Descrição                                  |
| ---------- | ---------------- | ----------- | ------------------------------------------ |
| `id`       | `string`         | sim         | Identificador da trilha                    |
| `label`    | `LocalizedText`  | sim         | Nome da aba                                |
| `progress` | `LocalizedText`  | sim         | Indicador (ex.: `1/3 concluídas`)          |
| `phases`   | `RoadmapPhase[]` | sim         | Lista ordenada de fases (`01`, `02`, `03`) |

#### `ProjectDetailItem` — Projeto Pessoal ou Open Source

| Campo         | Tipo            | Obrigatório | Descrição                                  |
| ------------- | --------------- | ----------- | ------------------------------------------ |
| `id`          | `string`        | sim         | Identificador único                        |
| `kind`        | `'personal' \| 'opensource'` | sim | Seção de origem                        |
| `eyebrow`     | `LocalizedText` | sim         | Rótulo superior                            |
| `title`       | `LocalizedText` | sim         | Título do card                             |
| `summary`     | `LocalizedText` | sim         | Resumo exibido no card                     |
| `details`     | `LocalizedText` | sim         | Descrição expandida exibida no modal       |
| `highlights`  | `LocalizedText[]` | sim       | Lista de pontos-chave no modal             |
| `tags`        | `string[]`      | sim         | Tags tecnológicas                          |
| `repoUrl`     | `string \| null` | não        | URL do repositório (quando aplicável)      |

### Endpoints da API (se aplicável)

Não aplicável — aplicação 100% estática no cliente, sem consumo de APIs ou backend.

## Pontos de integração

- **Google Fonts**: Carregamento das famílias `Bricolage Grotesque`, `Manrope` e `JetBrains Mono` via `<link>` em `index.html`.
- **Links externos**: `laricode.com`, `github.com/larialbu`, `github.com/larialbu/lari-skills`, parceiros de cupons (`hostgator.com.br`, `alura.com.br`, `useti.shop`, `casadocodigo.com.br`, `instagram.com/lari.devcode`), todos com `target="_blank" rel="noopener noreferrer"`.

## Abordagem de testes

Estratégia com **Vitest + React Testing Library + jsdom** para testes de unidade e integração de componentes, complementada por validação E2E em navegador real contra o servidor local.

### Testes de unidade

| ID    | Nome do caso de teste                         | Critérios de aceitação | Resultado esperado                                      |
| ----- | --------------------------------------------- | ---------------------- | ------------------------------------------------------- |
| TU-01 | `copyToClipboard` usa `navigator.clipboard`   | CA-03, CA-05, CA-07    | Retorna `{ ok: true }` e chama `writeText` com o valor  |
| TU-02 | Dados curados contêm 13 skills e 5 cupons     | CA-03, CA-05           | Arrays de skills (13) e cupons (5) íntegros e completos |

### Testes de integração

| ID    | Nome do caso de teste                             | Critérios de aceitação | Resultado esperado                                             |
| ----- | ------------------------------------------------- | ---------------------- | -------------------------------------------------------------- |
| TI-01 | Alternância de idioma PT ↔ EN                     | CA-01                  | Todos os textos visíveis mudam para EN e retornam para PT      |
| TI-02 | Filtragem por categoria na barra de pílulas       | CA-02                  | Selecionar `Cupons (5)` exibe apenas Cupons e marca pílula     |
| TI-03 | Cópia de pedido de instalação, cupom e e-mail     | CA-03, CA-05, CA-07    | Aciona clipboard e exibe feedback visual/toast de confirmação  |
| TI-04 | Abertura e fechamento de modais (Stack e Detalhes)| CA-04                  | Abre modal `role="dialog"` e fecha com `Escape` ou botão fechar|
| TI-05 | Troca de abas no Roadmap                          | CA-06                  | Atualiza fases e progresso ao selecionar outra trilha          |

### Testes E2E

| ID     | Nome do caso de teste                              | Critérios de aceitação | Resultado esperado                                             |
| ------ | -------------------------------------------------- | ---------------------- | -------------------------------------------------------------- |
| E2E-01 | Navegação completa, filtros, idioma e modais       | CA-01..CA-07           | Fluxos reais sem erros de console e layout responsivo intacto  |

## Sequenciamento do desenvolvimento

### Ordem de construção

1. **Setup do projeto Vite + React + TypeScript + Vitest** e configuração de fontes e tokens CSS (`tokens.css`, `global.css`).
2. **Camada de dados e i18n** (`src/data/resources.ts`, `src/i18n/translations.ts`, `src/utils/clipboard.ts`).
3. **Componentes de layout e navegação** (`Navbar`, `ResourcesHeader`, `Footer`, `Toast`).
4. **Seções de conteúdo e modais** (`SkillsSection`, `CouponsSection`, `RoadmapsSection`, `ProjectsSection`, `DetailModal`).
5. **Testes automatizados (Vitest + RTL)**, build de produção e **verificação E2E no navegador**.

### Dependências técnicas

- Node.js / npm disponíveis no ambiente local.
- Pacotes: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `typescript`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`.

## Monitoramento e observabilidade

Não aplicável para aplicação estática sem backend; erros de build e runtime serão verificados via TypeScript (`tsc --noEmit`), Vitest e console do navegador na etapa de QA.

## Considerações técnicas

### Principais decisões

- **React + Vite + TypeScript**: Escolhido pela leveza, rapidez de build estático, tipagem segura dos dados curados e facilidade de testar componentes com Vitest/RTL.
- **CSS Modules / CSS Vanilla com Tokens**: Escolhido em vez de frameworks pesados para replicar com precisão cirúrgica os tokens exactos de `laricode.com` (`#f6f5f0`, `#1a4bff`, `#ff4d2a`, `#ffd23f`, `#00a86b`, `cubic-bezier(.16, 1, .3, 1)`).

### Riscos conhecidos

- **Clipboard API em contextos sem foco/HTTP**: Mitigado com fallback via `textarea` temporário + `execCommand('copy')`.

### Conformidade com o AGENTS.md e as rules

Este repositório foi iniciado vazio (`recursos-larissa`), não possuindo `AGENTS.md` ou `.agents/rules/` prévios. As boas práticas de código limpo, acessibilidade e semântica foram incorporadas diretamente nesta especificação.

### Conformidade com skills

Não há `.agents/skills/` locais neste workspace.

### Arquivos relevantes e dependentes

- `index.html`
- `package.json`
- `tsconfig.json`
- `vite.config.ts`
- `src/styles/tokens.css`
- `src/styles/global.css`
- `src/data/resources.ts`
- `src/i18n/translations.ts`
- `src/utils/clipboard.ts`
- `src/components/*`
- `src/App.tsx`
- `src/__tests__/App.test.tsx`
