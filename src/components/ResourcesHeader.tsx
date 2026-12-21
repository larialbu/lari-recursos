import { useState } from 'react';
import { SKILLS } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface ResourcesHeaderProps {
  t: TranslationDict;
  searchQuery: string;
  siteVisits: number;
  totalSkillClicks: number;
  onSearchChange: (value: string) => void;
  onCopyCli: (command: string, feedbackMessage: string) => Promise<void>;
}

const CLI_COMMAND = 'npx skills add larialbu/lari-skills';

/**
 * ganeko.dev-style 2-column hero: headline + bio + CLI/metrics on the left,
 * portrait slot with ambient glow on the right, and full-width search bar below.
 */
export function ResourcesHeader({
  t,
  searchQuery,
  siteVisits,
  totalSkillClicks,
  onSearchChange,
  onCopyCli,
}: ResourcesHeaderProps) {
  const [cliCopied, setCliCopied] = useState(false);

  const handleCopyCli = async () => {
    await onCopyCli(CLI_COMMAND, t.toast.copiedCli);
    setCliCopied(true);
    window.setTimeout(() => setCliCopied(false), 2000);
  };

  return (
    <section className="page-header" aria-labelledby="resources-title">
      <div className="hero-grid hero-grid--portrait">
        <div className="hero-copy">
          <h1 id="resources-title" className="page-title">
            {t.header.title}
          </h1>
          <p className="page-subtitle">{t.header.subtitle}</p>

          <div className="cli-box" style={{ marginTop: '22px' }}>
            <div className="cli-cmd">
              <span className="cli-prompt" aria-hidden="true">
                $
              </span>
              <code>{CLI_COMMAND}</code>
            </div>
            <button
              type="button"
              className="cli-copy-btn"
              onClick={handleCopyCli}
              aria-label={`${t.header.cliCopy} ${CLI_COMMAND}`}
            >
              {cliCopied ? t.header.cliCopied : t.header.cliCopy}
            </button>
          </div>

          <div className="hero-inline-metrics">
            <span>
              <strong className="metric-value">{SKILLS.length}</strong> {t.header.metricsSkills}
            </span>
            <span aria-hidden="true">·</span>
            <span data-testid="total-skill-clicks">
              <strong className="metric-value">{totalSkillClicks}</strong> {t.header.metricsClicks}
            </span>
            <span aria-hidden="true">·</span>
            <span data-testid="hero-site-visits">
              <strong className="metric-value">{siteVisits}</strong> {t.header.metricsVisits}
            </span>
          </div>
        </div>

        <div className="hero-portrait-stage">
          <div className="hero-portrait-glow" aria-hidden="true" />
          <img
            src={`${import.meta.env.BASE_URL}lari-portrait.webp`}
            alt="Larissa Albuquerque"
            className="hero-portrait-img"
          />
        </div>
      </div>

      <div className="controls-row">
        <div className="search-wrap">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            type="search"
            className="search-input"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t.header.searchPlaceholder}
            aria-label={t.header.searchPlaceholder}
          />
        </div>
      </div>
    </section>
  );
}
