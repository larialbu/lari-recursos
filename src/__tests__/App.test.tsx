import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('Meus Recursos (skills.sh style) — Integração', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it('TI-01: alterna o idioma entre PT e EN dinamicamente', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Skills, Cupons & Roadmaps' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Switch to English' }));

    expect(screen.getByRole('heading', { name: 'Skills, Coupons & Roadmaps' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mudar para Português' })).toHaveTextContent('PT');

    await user.click(screen.getByRole('button', { name: 'Mudar para Português' }));
    expect(screen.getByRole('heading', { name: 'Skills, Cupons & Roadmaps' })).toBeInTheDocument();
  });

  it('TI-02: filtra seções ao clicar nas pílulas de categoria e via busca', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Diretório de Skills' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Cupons Exclusivos' })).toBeInTheDocument();

    const couponsFilter = screen.getByRole('button', { name: 'Cupons (5)' });
    await user.click(couponsFilter);

    expect(couponsFilter).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'Cupons Exclusivos' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Diretório de Skills' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Todos' }));
    const searchInput = screen.getByRole('searchbox');
    await user.type(searchInput, 'sdd-architect');
    expect(screen.getByText('/sdd-architect')).toBeInTheDocument();
    expect(screen.queryByText('/token-saver')).not.toBeInTheDocument();
  });

  it('TI-03: copia CLI, pedido de instalação, cupom e e-mail com feedback via toast', async () => {
    const user = userEvent.setup();
    const clipboardSpy = vi.spyOn(navigator.clipboard, 'writeText');
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Copiar npx skills add larialbu/lari-skills' }));
    expect(clipboardSpy).toHaveBeenCalledWith('npx skills add larialbu/lari-skills');
    expect(screen.getByRole('status')).toHaveTextContent('Comando CLI copiado!');

    await user.click(screen.getByRole('button', { name: /Copiar pedido pro agente/i }));
    expect(clipboardSpy).toHaveBeenCalledWith(
      expect.stringContaining('https://github.com/larialbu/lari-skills')
    );
    expect(screen.getByRole('status')).toHaveTextContent('Prompt copiado!');

    await user.click(screen.getByRole('button', { name: 'Copiar LARIDEV' }));
    expect(clipboardSpy).toHaveBeenCalledWith('LARIDEV');
    expect(screen.getByRole('status')).toHaveTextContent('Cupom copiado: LARIDEV');

    await user.click(screen.getByRole('button', { name: 'Copiar e-mail' }));
    expect(clipboardSpy).toHaveBeenCalledWith('contato.lari.devcode@gmail.com');
    expect(screen.getByRole('status')).toHaveTextContent('E-mail copiado: contato.lari.devcode@gmail.com');
  });

  it('TI-04: abre e fecha modais de Hard Skills e Detalhes de Projeto', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Ver stack completa' }));
    const stackDialog = screen.getByRole('dialog');
    expect(within(stackDialog).getByText('Hard Skills & Stack Técnica')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const detailButtons = screen.getAllByRole('button', { name: 'Ver detalhes' });
    await user.click(detailButtons[0]);
    const projectDialog = screen.getByRole('dialog');
    expect(within(projectDialog).getByText('Agentes Autônomos, RAG & Second Brain')).toBeInTheDocument();

    await user.click(within(projectDialog).getByRole('button', { name: 'Fechar' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('TI-05: alterna abas no Roadmap atualizando fases e progresso', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText('1/3 concluídas')).toBeInTheDocument();

    const archTab = screen.getByRole('tab', { name: 'Arquitetura & Full Stack' });
    await user.click(archTab);

    expect(archTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('2/3 concluídas')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Fundamentos Modernos: TypeScript, React & Next.js' })
    ).toBeInTheDocument();
  });

  it('TI-06: abre tela da skill com prompt copiável e contabiliza acessos ao site e cliques', async () => {
    const user = userEvent.setup();
    const clipboardSpy = vi.spyOn(navigator.clipboard, 'writeText');
    render(<App />);

    expect(screen.getByTestId('site-visits-badge')).toHaveTextContent('1 acessos');
    expect(screen.getByTestId('hero-site-visits')).toHaveTextContent('1acessos ao site');

    const skillCounter = screen.getByTestId('skill-clicks-sdd-architect');
    expect(skillCounter).toHaveTextContent('0 acessos');

    const skillBtn = screen.getByText('/sdd-architect').closest('button')!;
    await user.click(skillBtn);

    expect(screen.getByTestId('skill-clicks-sdd-architect')).toHaveTextContent('1 acessos');
    expect(screen.getByTestId('total-skill-clicks')).toHaveTextContent('1cliques em skills');

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText('/sdd-architect')).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: 'Copiar prompt' }));
    expect(clipboardSpy).toHaveBeenCalledWith(expect.stringContaining('/sdd-architect'));
  });
});
