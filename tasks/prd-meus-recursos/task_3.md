# Tarefa 3.0: Implementação dos componentes de interface e orquestração em App

## Visão geral

Implementar todos os componentes visuais e interativos do site standalone "Meus Recursos — Laricode", conectando estado de idioma, filtro por categoria, abas de roadmap, modais acessíveis, ações de cópia e toast de confirmação.

<skills>
### Conformidade com skills
Nenhuma skill local em `.agents/skills`.
</skills>

<rules>
### Conformidade com o AGENTS.md e as rules
Sem `AGENTS.md` ou `.agents/rules/` prévios.
</rules>

<requirements>
RF1, RF2, RF3, RF4, RF5, RF6, RF7, RF8, RF9, RF10.
</requirements>

## Subtarefas

- [ ] 3.1 Criar `Navbar.tsx`, `ResourcesHeader.tsx`, `Footer.tsx` e `Toast.tsx`
- [ ] 3.2 Criar `SkillsSection.tsx`, `CouponsSection.tsx`, `RoadmapsSection.tsx` e `ProjectsSection.tsx`
- [ ] 3.3 Criar `DetailModal.tsx` com acessibilidade (`role="dialog"`, fechamento via `Escape` e backdrop)
- [ ] 3.4 Integrar tudo em `src/App.tsx` e `src/main.tsx`

## Detalhes de implementação

Ver seção **Arquitetura do sistema > Visão dos componentes** em `tasks/prd-meus-recursos/techspec.md`.

## Critérios de aceitação relacionados

- CA-01
- CA-02
- CA-03
- CA-04
- CA-05
- CA-06
- CA-07

## Testes da tarefa

Cobertos pelos testes de integração da Tarefa 4.0.

## Arquivos relevantes

- `src/components/Navbar.tsx`
- `src/components/ResourcesHeader.tsx`
- `src/components/SkillsSection.tsx`
- `src/components/CouponsSection.tsx`
- `src/components/RoadmapsSection.tsx`
- `src/components/ProjectsSection.tsx`
- `src/components/DetailModal.tsx`
- `src/components/Footer.tsx`
- `src/components/Toast.tsx`
- `src/App.tsx`
- `src/main.tsx`
