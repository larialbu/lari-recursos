import { useState } from 'react';
import { SKILLS, type CategoryFilter } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface ResourcesHeaderProps {
  t: TranslationDict;
  activeFilter: CategoryFilter;
  searchQuery: string;
  siteVisits: number;
  totalSkillClicks: number;
  onSelectFilter: (filter: CategoryFilter) => void;
  onSearchChange: (value: string) => void;
  onCopyCli: (command: string, feedbackMessage: string) => Promise<void>;
}

const FILTER_ORDER: CategoryFilter[] = [
  'all',
  'skills',
  'coupons',
  'roadmaps',
  'personal',
  'opensource',
];

const CLI_COMMAND = 'npx skills add larialbu/lari-skills';

/**
 * Clean asymmetric hero header with inline CLI copy, live metrics, and search/category controls.
 */
export function ResourcesHeader({
  t,
  activeFilter,
  searchQuery,
  siteVisits,
  totalSkillClicks,
  onSelectFilter,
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
      <div className="hero-grid">
        <div>
          <h1 id="resources-title" className="page-title">
            {t.header.title}
          </h1>
          <p className="page-subtitle">{t.header.subtitle}</p>

          <div className="cli-box" style={{ marginTop: '20px' }}>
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
        </div>

        <div className="metrics-strip">
          <div className="metric-chip">
            <span className="metric-value">{SKILLS.length}</span>
            <span>{t.header.metricsSkills}</span>
          </div>
          <div className="metric-chip" data-testid="total-skill-clicks">
            <span className="metric-value">{totalSkillClicks}</span>
            <span>{t.header.metricsClicks}</span>
          </div>
          <div className="metric-chip" data-testid="hero-site-visits">
            <span className="metric-value">{siteVisits}</span>
            <span>{t.header.metricsVisits}</span>
          </div>
        </div>
      </div>

      <div className="controls-row">
        <div className="filter-bar" role="group" aria-label="Filtrar recursos por categoria">
          {FILTER_ORDER.map((key) => {
            const isActive = activeFilter === key;
            return (
              <button
                key={key}
                type="button"
                className={`filter-pill ${isActive ? 'filter-pill--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onSelectFilter(key)}
              >
                {t.filters[key]}
              </button>
            );
          })}
        </div>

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
