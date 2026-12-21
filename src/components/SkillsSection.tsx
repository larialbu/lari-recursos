import { useState } from 'react';
import {
  LARI_SKILLS_REPO_URL,
  SKILLS_INSTALL_PROMPT,
  type Locale,
  type SkillItem,
} from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface SkillsSectionProps {
  locale: Locale;
  t: TranslationDict['skills'];
  skills: SkillItem[];
  skillClicks: Record<string, number>;
  onSelectSkill: (skill: SkillItem, rank: number) => void;
  onCopy: (text: string, feedbackMessage: string) => Promise<void>;
  toastCopiedPrompt: string;
  onOpenHardSkills: () => void;
}

/**
 * Centered header + 2 action buttons + clean hairline-divided skill rows (ganeko.dev structure).
 */
export function SkillsSection({
  locale,
  t,
  skills,
  skillClicks,
  onSelectSkill,
  onCopy,
  toastCopiedPrompt,
  onOpenHardSkills,
}: SkillsSectionProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const handleCopyPrompt = async () => {
    await onCopy(SKILLS_INSTALL_PROMPT[locale], toastCopiedPrompt);
    setCopiedPrompt(true);
    window.setTimeout(() => setCopiedPrompt(false), 2000);
  };

  if (skills.length === 0) return null;

  return (
    <section id="skills" className="resource-section" aria-labelledby="skills-heading">
      <div className="section-header section-header--centered">
        <h2 id="skills-heading" className="section-title">
          {t.title}
        </h2>
        <div className="section-actions">
          <button
            type="button"
            id="btn-copy-skills-install"
            className="btn btn-surface"
            onClick={handleCopyPrompt}
          >
            ⧉ {copiedPrompt ? t.copiedBtn : t.copyInstallBtn}
          </button>
          <a
            href={LARI_SKILLS_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>{t.openGithub}</span>
            <span className="count-badge">{skills.length}</span>
          </a>
        </div>
      </div>

      <div className="skills-list" role="list">
        {skills.map((skill, index) => {
          const clicks = skillClicks[skill.command] ?? 0;
          const rank = index + 1;
          return (
            <button
              key={skill.command}
              type="button"
              className="skill-row"
              role="listitem"
              onClick={() => onSelectSkill(skill, rank)}
            >
              <code className="skill-cmd">{skill.command}</code>
              <span className="skill-desc">{skill.description[locale]}</span>
              <span
                className="skill-hits"
                data-testid={`skill-clicks-${skill.command.replace('/', '')}`}
              >
                {clicks} {t.clicksUnit}
              </span>
              <span className="skill-arrow" aria-hidden="true">
                →
              </span>
            </button>
          );
        })}
      </div>

      <div className="hard-skills-banner">
        <div>
          <h3 className="hard-skills-title">{t.hardSkillsTitle}</h3>
          <p className="hard-skills-list">{t.hardSkillsList}</p>
        </div>
        <button type="button" className="btn btn-surface" onClick={onOpenHardSkills}>
          {t.viewStackBtn}
        </button>
      </div>
    </section>
  );
}
