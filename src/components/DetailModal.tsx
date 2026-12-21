import { useEffect } from 'react';
import {
  HARD_SKILL_GROUPS,
  type Locale,
  type ProjectDetailItem,
  type SkillItem,
} from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

export type ModalState =
  | { type: 'hard-skills' }
  | { type: 'project'; project: ProjectDetailItem }
  | { type: 'skill'; skill: SkillItem; rank: number; clicks: number }
  | null;

interface DetailModalProps {
  modal: ModalState;
  locale: Locale;
  t: TranslationDict['modal'];
  clicksUnit: string;
  toastCopiedPrompt: string;
  toastCopiedCli: string;
  onCopy: (text: string, feedbackMessage: string) => Promise<void>;
  onClose: () => void;
}

/**
 * Accessible dialog for Skill prompts (ganeko.dev style), Hard Skills stack, or Project details.
 */
export function DetailModal({
  modal,
  locale,
  t,
  clicksUnit,
  toastCopiedPrompt,
  toastCopiedCli,
  onCopy,
  onClose,
}: DetailModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const getSkillPrompt = (skill: SkillItem) =>
    locale === 'pt'
      ? `Instale e aplique a skill ${skill.command} usando as instruções de ${skill.url}. Resumo: ${skill.description.pt}`
      : `Install and apply the ${skill.command} skill using the instructions at ${skill.url}. Summary: ${skill.description.en}`;

  const getSkillCli = (skill: SkillItem) =>
    `npx skills add larialbu/lari-skills --skill ${skill.command.replace('/', '')}`;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="modal-header">
          <div>
            {modal.type === 'project' && (
              <span className="eyebrow-coral">{modal.project.eyebrow[locale]}</span>
            )}
            {modal.type === 'skill' && (
              <span className="eyebrow-coral">
                AGENT SKILL #{String(modal.rank).padStart(2, '0')} · {modal.clicks} {clicksUnit}
              </span>
            )}
            <h2 id="modal-title" className="card-title" style={{ marginTop: '4px', fontSize: '22px' }}>
              {modal.type === 'hard-skills'
                ? t.hardSkillsTitle
                : modal.type === 'skill'
                  ? modal.skill.command
                  : modal.project.title[locale]}
            </h2>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={t.close}
          >
            ×
          </button>
        </div>

        {modal.type === 'hard-skills' ? (
          <div>
            <p className="card-text" style={{ marginBottom: '18px' }}>
              {t.hardSkillsSubtitle}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {HARD_SKILL_GROUPS.map((group) => (
                <div key={group.category.pt}>
                  <h3 className="phase-number" style={{ margin: '0 0 8px' }}>
                    {group.category[locale]}
                  </h3>
                  <div className="tags-row">
                    {group.items.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : modal.type === 'skill' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="card-text" style={{ fontSize: '14.5px' }}>
              {modal.skill.description[locale]}
            </p>

            <div>
              <div className="prompt-header">
                <span className="phase-number">{t.skillPromptLabel}</span>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onCopy(getSkillPrompt(modal.skill), toastCopiedPrompt)}
                >
                  {t.copyPromptBtn}
                </button>
              </div>
              <pre className="prompt-box">
                <code>{getSkillPrompt(modal.skill)}</code>
              </pre>
            </div>

            <div>
              <span className="phase-number" style={{ display: 'block', marginBottom: '8px' }}>
                {t.skillCliLabel}
              </span>
              <div className="cli-box">
                <div className="cli-cmd">
                  <span className="cli-prompt" aria-hidden="true">
                    $
                  </span>
                  <code>{getSkillCli(modal.skill)}</code>
                </div>
                <button
                  type="button"
                  className="cli-copy-btn"
                  onClick={() => onCopy(getSkillCli(modal.skill), toastCopiedCli)}
                >
                  {t.copyCliBtn}
                </button>
              </div>
            </div>

            <div>
              <a
                href={modal.skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-surface"
              >
                {t.openSkillMd} ↗
              </a>
            </div>
          </div>
        ) : (
          <div>
            <p className="card-text">{modal.project.details[locale]}</p>
            <h3 className="phase-number" style={{ marginTop: '18px', marginBottom: '6px' }}>
              {t.highlightsTitle}
            </h3>
            <ul className="modal-list">
              {modal.project.highlights.map((item) => (
                <li key={item.pt}>{item[locale]}</li>
              ))}
            </ul>
            <div className="tags-row" style={{ marginBottom: '20px' }}>
              {modal.project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            {modal.project.repoUrl && (
              <a
                href={modal.project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                {t.openRepo} ↗
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
