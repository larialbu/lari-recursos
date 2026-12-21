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
 * Hero combining ganeko.dev's clean 2-column structure with laricode.com's Bauhaus pattern:
 * pill eyebrow, Bricolage Grotesque headline with coral dot, inline highlighted bio pills,
 * CLI copy bar, and arch-framed portrait with Bauhaus shapes.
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
          <div className="hero-eyebrow-pill">
            <span className="live-dot" aria-hidden="true" />
            <span>RECIFE · BR · LARICODE</span>
          </div>

          <h1 id="resources-title" className="page-title">
            {t.header.title}
            <span className="title-coral-dot" aria-hidden="true">
              .
            </span>
          </h1>

          <p className="page-subtitle">
            Da Larissa Albuquerque, líder{' '}
            <span className="bio-pill">GEG Recife</span>, dev{' '}
            <span className="bio-pill bio-pill--blue">@ BBTS</span> e mestranda no{' '}
            <span className="bio-pill bio-pill--coral">CIn/UFPE</span>.
          </p>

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
          <div className="bauhaus-sun-bg" aria-hidden="true" />
          <div className="bauhaus-coral-bg" aria-hidden="true" />
          <div className="hero-portrait-arch">
            <img
              src={`${import.meta.env.BASE_URL}lari-portrait.webp`}
              alt="Larissa Albuquerque"
              className="hero-portrait-img"
            />
          </div>
          <span className="portrait-badge">
            <span className="portrait-badge-dot" aria-hidden="true" />
            GOOGLE AMBASSADOR
          </span>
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
