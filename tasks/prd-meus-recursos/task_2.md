# Tarefa 2.0: Dados curados, internacionalização PT/EN e utilitário de clipboard

## Visão geral

Estruturar todos os dados curados da página "Meus Recursos" (13 Agent Skills, 5 cupons, 3 trilhas de roadmap, projetos pessoais, open source e hard skills) com traduções completas PT/EN, além do utilitário de cópia para área de transferência.

<skills>
### Conformidade com skills
Nenhuma skill local em `.agents/skills`.
</skills>

<rules>
### Conformidade com o AGENTS.md e as rules
Sem `AGENTS.md` ou `.agents/rules/` prévios.
</rules>

<requirements>
RF3, RF4, RF5, RF6, RF7, RF8, RF9, RF10.
</requirements>

## Subtarefas

- [ ] 2.1 Criar `src/data/resources.ts` com as 13 `lari-skills`, os 5 cupons, as 3 trilhas de roadmap, os projetos pessoais, os itens open source e a lista de hard skills
- [ ] 2.2 Criar `src/i18n/translations.ts` com todos os textos de interface em PT e EN
- [ ] 2.3 Criar `src/utils/clipboard.ts` com suporte a `navigator.clipboard` e fallback seguro
- [ ] 2.4 Criar testes de unidade `TU-01` e `TU-02`

## Detalhes de implementação

Ver seção **Design de implementação > Modelos de dados** em `tasks/prd-meus-recursos/techspec.md`.

## Critérios de aceitação relacionados

- CA-01
- CA-03
- CA-05
- CA-06
- CA-07

## Testes da tarefa

### Testes de unidade (se aplicável)

- [ ] TU-01 — `copyToClipboard` usa `navigator.clipboard`
- [ ] TU-02 — Dados curados contêm 13 skills e 5 cupons

## Arquivos relevantes

- `src/data/resources.ts`
- `src/i18n/translations.ts`
- `src/utils/clipboard.ts`
- `src/__tests__/resources.test.ts`
