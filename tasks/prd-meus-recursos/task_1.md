# Tarefa 1.0: Setup do projeto, fontes e design tokens Paper & Ink / Bauhaus

## Visão geral

Inicializar o projeto React + TypeScript + Vite com suporte a Vitest/React Testing Library e configurar o sistema de design editorial/Bauhaus (`tokens.css`, `global.css`) e fontes (`Bricolage Grotesque`, `Manrope`, `JetBrains Mono`) em `index.html`.

<skills>
### Conformidade com skills
Nenhuma skill local em `.agents/skills`.
</skills>

<rules>
### Conformidade com o AGENTS.md e as rules
Projeto iniciado do zero, sem `AGENTS.md` ou `.agents/rules/` prévios.
</rules>

<requirements>
Estética Paper & Ink com acentos dopamina (`#f6f5f0`, `#111318`, `#1a4bff`, `#ff4d2a`, `#ffd23f`, `#00a86b`), bordas `1px`, raios em pílula e responsividade até `1080px`.
</requirements>

## Subtarefas

- [ ] 1.1 Criar `package.json`, `tsconfig.json`, `vite.config.ts` e instalar dependências (`react`, `react-dom`, `vite`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `jsdom`)
- [ ] 1.2 Configurar `index.html` com metadados PT/EN e Google Fonts (`Bricolage Grotesque`, `Manrope`, `JetBrains Mono`)
- [ ] 1.3 Criar `src/styles/tokens.css` e `src/styles/global.css` com todos os tokens de cor, tipografia, sombras, raios e utilitários de layout

## Detalhes de implementação

Ver seções **Resumo** e **Arquitetura do sistema** em `tasks/prd-meus-recursos/techspec.md`.

## Critérios de aceitação relacionados

- CA-01
- CA-02

## Testes da tarefa

Validação via `npm run build` / `tsc --noEmit` após conclusão.

## Arquivos relevantes

- `package.json`
- `tsconfig.json`
- `vite.config.ts`
- `index.html`
- `src/styles/tokens.css`
- `src/styles/global.css`
