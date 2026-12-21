# Tarefa 4.0: Testes de integração, build de produção e validação E2E

## Visão geral

Implementar a suíte de testes de integração (`TI-01`..`TI-05`), verificar build de produção (`tsc` + `vite build`) e validar a aplicação rodando no navegador real (`E2E-01`).

<skills>
### Conformidade com skills
Nenhuma skill local em `.agents/skills`.
</skills>

<rules>
### Conformidade com o AGENTS.md e as rules
Sem `AGENTS.md` ou `.agents/rules/` prévios.
</rules>

<requirements>
Todos os critérios de aceitação CA-01 a CA-07.
</requirements>

## Subtarefas

- [ ] 4.1 Implementar testes de integração `TI-01` a `TI-05` em `src/__tests__/App.test.tsx`
- [ ] 4.2 Executar `npm test` e `npm run build` sem erros
- [ ] 4.3 Executar validação E2E no navegador verificando responsividade, interações e ausência de erros

## Detalhes de implementação

Ver seção **Abordagem de testes** em `tasks/prd-meus-recursos/techspec.md`.

## Critérios de aceitação relacionados

- CA-01
- CA-02
- CA-03
- CA-04
- CA-05
- CA-06
- CA-07

## Testes da tarefa

### Testes de integração (se aplicável)

- [ ] TI-01 — Alternância de idioma PT ↔ EN
- [ ] TI-02 — Filtragem por categoria na barra de pílulas
- [ ] TI-03 — Cópia de pedido de instalação, cupom e e-mail
- [ ] TI-04 — Abertura e fechamento de modais (Stack e Detalhes)
- [ ] TI-05 — Troca de abas no Roadmap

### Testes E2E (se aplicável)

- [ ] E2E-01 — Navegação completa, filtros, idioma e modais

## Arquivos relevantes

- `src/__tests__/App.test.tsx`
- `src/__tests__/setup.ts`
