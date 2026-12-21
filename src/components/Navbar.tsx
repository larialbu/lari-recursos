import { LARICODE_HOME_URL, type Locale } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface NavbarProps {
  locale: Locale;
  siteVisits: number;
  t: TranslationDict['nav'];
  onToggleLocale: () => void;
}

/**
 * Slim announcement bar + clean editorial navbar inspired by the reference structure.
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
          <a
            href={LARICODE_HOME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brand-mark"
            aria-label="Laricode Home"
          >
            <img src={`${import.meta.env.BASE_URL}lari-portrait.webp`} alt="" className="brand-avatar" />
            <span>laricode</span>
            <span className="brand-slash">/</span>
            <span>{t.brandSlug}</span>
          </a>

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
