import {
  CONTACT_EMAIL,
  GITHUB_PROFILE_URL,
  LARICODE_HOME_URL,
} from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface FooterProps {
  t: TranslationDict['footer'];
  toastCopiedEmail: string;
  onCopy: (text: string, feedbackMessage: string) => Promise<void>;
}

/**
 * Minimalist editorial footer with link back to laricode.com and copyable contact email.
 */
export function Footer({ t, toastCopiedEmail, onCopy }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-meta">{t.tagline}</span>
        <div className="footer-links">
          <a
            href={LARICODE_HOME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-surface"
          >
            {t.mainSite} ↗
          </a>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-surface"
          >
            GitHub ↗
          </a>
          <button
            type="button"
            className="btn btn-dark"
            onClick={() => onCopy(CONTACT_EMAIL, `${toastCopiedEmail} ${CONTACT_EMAIL}`)}
          >
            {t.copyEmail}
          </button>
        </div>
      </div>
    </footer>
  );
}
