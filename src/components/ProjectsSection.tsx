import {
  GITHUB_PROFILE_URL,
  type Locale,
  type ProjectDetailItem,
} from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface ProjectsSectionProps {
  id: string;
  headingId: string;
  locale: Locale;
  kicker: string;
  title: string;
  viewDetailsLabel: string;
  copyContextLabel: string;
  items: ProjectDetailItem[];
  showGithubLink?: boolean;
  githubLinkLabel?: string;
  onSelectProject: (project: ProjectDetailItem) => void;
  onCopyContext: (project: ProjectDetailItem) => void;
}

/**
 * Reusable section for Personal Projects and Open Source cards with copyable AI context.
 */
export function ProjectsSection({
  id,
  headingId,
  locale,
  kicker,
  title,
  viewDetailsLabel,
  copyContextLabel,
  items,
  showGithubLink = false,
  githubLinkLabel,
  onSelectProject,
  onCopyContext,
}: ProjectsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section id={id} className="resource-section" aria-labelledby={headingId}>
      <div className="section-header">
        <div>
          <span className="section-kicker">{kicker}</span>
          <h2 id={headingId} className="section-title">
            {title}
          </h2>
        </div>

        {showGithubLink && githubLinkLabel && (
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-surface"
          >
            {githubLinkLabel} ↗
          </a>
        )}
      </div>

      <div className="projects-grid">
        {items.map((item) => (
          <article key={item.id} className="card">
            <div>
              <div className="card-top-row">
                <span className="eyebrow-coral">{item.eyebrow[locale]}</span>
              </div>
              <h3 className="card-title">{item.title[locale]}</h3>
              <p className="card-text">{item.summary[locale]}</p>
            </div>

            <div>
              <div className="tags-row" style={{ marginBottom: '16px' }}>
                {item.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-actions">
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() => onSelectProject(item)}
                >
                  {viewDetailsLabel}
                </button>
                <button
                  type="button"
                  className="btn btn-surface"
                  onClick={() => onCopyContext(item)}
                >
                  ⧉ {copyContextLabel}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export type ProjectsModalTranslation = TranslationDict['personal'] | TranslationDict['opensource'];
