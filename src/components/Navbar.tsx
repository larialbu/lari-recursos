import { LARI_APPS_URL, LARICODE_HOME_URL, type Locale } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface NavbarProps {
  locale: Locale;
  siteVisits: number;
  t: TranslationDict['nav'];
  onToggleLocale: () => void;
}

/**
 * Top visit bar (without bottom divider line) + floating pill capsule navbar.
 */
export function Navbar({ locale, siteVisits, t, onToggleLocale }: NavbarProps) {
  return (
    <>
      <div className="announcement-bar">
        <span className="live-dot" aria-hidden="true" />
        <span data-testid="site-visits-badge">
          {siteVisits} {t.siteVisitsLabel}
        </span>
        <span className="announcement-sep" aria-hidden="true">
          ·
        </span>
        <a href="#skills" className="announcement-link">
          {t.resourcesLabel} →
        </a>
      </div>

      <div className="navbar-wrap">
        <header className="navbar-capsule">
          <div className="brand-group">
            <a
              href={LARI_APPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Apps ↗
            </a>
            <a
              href={LARICODE_HOME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-mark-circle"
              aria-label="Laricode Home"
            >
              LA
            </a>
            <span className="bauhaus-trio" aria-hidden="true">
              <span className="shape-circle" />
              <span className="shape-square" />
              <span className="shape-triangle" />
            </span>
          </div>

          <nav className="nav-actions" aria-label="Navegação principal">
            <a href="#skills" className="nav-link">
              Skills
            </a>
            <a href="#projetos" className="nav-link">
              {locale === 'pt' ? 'Projetos' : 'Projects'}
            </a>
            <a href="#roadmaps" className="nav-link">
              Roadmaps
            </a>
            <a href="#cupons" className="nav-link">
              {locale === 'pt' ? 'Cupons' : 'Coupons'}
            </a>
            <a
              href={LARI_APPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Apps ↗
            </a>
            <a
              href={LARICODE_HOME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              {t.backToSite} ↗
            </a>
            <button
              type="button"
              id="lang-toggle"
              className="lang-toggle"
              onClick={onToggleLocale}
              title={t.toggleTitle}
              aria-label={t.toggleTitle}
            >
              {locale === 'pt' ? 'EN' : 'PT'}
            </button>
          </nav>
        </header>
      </div>
    </>
  );
}
