import { describe, expect, it, vi } from 'vitest';
import { COUPONS, OPEN_SOURCE_PROJECTS, PERSONAL_PROJECTS, ROADMAP_TRACKS, SKILLS } from '../data/resources';
import { copyToClipboard } from '../utils/clipboard';

describe('TU-01: copyToClipboard', () => {
  it('usa navigator.clipboard.writeText quando disponível e retorna ok: true', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const result = await copyToClipboard('LARIDEV');

    expect(writeText).toHaveBeenCalledWith('LARIDEV');
    expect(result).toEqual({ ok: true });
  });
});

describe('TU-02: Dados curados de Meus Recursos', () => {
  it('contém exatamente 13 Agent Skills e 5 cupons de parceiros', () => {
    expect(SKILLS).toHaveLength(13);
    expect(COUPONS).toHaveLength(5);
    expect(ROADMAP_TRACKS).toHaveLength(3);
    expect(PERSONAL_PROJECTS.length).toBeGreaterThanOrEqual(1);
    expect(OPEN_SOURCE_PROJECTS).toHaveLength(3);
  });
});
