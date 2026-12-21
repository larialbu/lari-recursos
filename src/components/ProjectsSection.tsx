import {
  GITHUB_PROFILE_URL,
  type Locale,
  type ProjectDetailItem,
} from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface ProjectsSectionProps {
  locale: Locale;
  t: TranslationDict['projects'];
  items: ProjectDetailItem[];
  repoStats: Record<string, { stars: number; forks: number }>;
  onSelectProject: (project: ProjectDetailItem) => void;
  onCopyContext: (project: ProjectDetailItem) => void;
}

/**
 * Clean, uncluttered Projects & Open Source showcase with live GitHub stars & forks.
 */
export function ProjectsSection({
  locale,
  t,
  items,
  repoStats,
  onSelectProject,
  onCopyContext,
}: ProjectsSectionProps) {
  if (items.length === 0) return null;

  const getCounts = (item: ProjectDetailItem) => {
    if (item.repoSlug && repoStats[item.repoSlug]) {
      return repoStats[item.repoSlug];
    }
    return { stars: item.stars, forks: item.forks };
  };

  const totalStars = items.reduce((sum, item) => sum + getCounts(item).stars, 0);
  const [featured, ...rest] = items;
  const featuredCounts = getCounts(featured);

  return (
    <section id="projetos" className="resource-section" aria-labelledby="projects-heading">
      <div className="section-header section-header--centered">
        <h2 id="projects-heading" className="section-title">
          {t.title}
        </h2>
        <div className="projects-subbar">
          <span className="projects-subtext">{t.subtitle}</span>
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-surface"
          >
            <span>☆ Star</span>
            <span className="count-badge">{totalStars}</span>
          </a>
        </div>
      </div>

      <div className={rest.length > 0 ? 'showcase-grid' : 'showcase-grid showcase-grid--single'}>
        <article className="showcase-featured">
          <div className="showcase-visual showcase-visual--featured">
            <span className="eyebrow-coral">{featured.eyebrow[locale]}</span>
            <h3 className="showcase-title" style={{ marginTop: '10px', marginBottom: 0 }}>
              {featured.title[locale]}
            </h3>
          </div>

          <div className="showcase-body">
            <div>
              <div className="project-title-row" style={{ marginBottom: '10px' }}>
                <span className="repo-stats" aria-label="GitHub stars and forks">
                  <span>★ {featuredCounts.stars}</span>
                  <span>⑂ {featuredCounts.forks}</span>
                </span>
              </div>
              <p className="card-text">{featured.summary[locale]}</p>
            </div>

            <div className="project-actions">
              <button
                type="button"
                className="btn btn-surface"
                onClick={() => onSelectProject(featured)}
              >
                {t.viewDetails}
              </button>
              <button
                type="button"
                className="btn btn-surface"
                onClick={() => onCopyContext(featured)}
              >
                ⧉ {t.copyContext}
              </button>
              {featured.repoUrl && (
                <a
                  href={featured.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-surface"
                >
                  {t.openRepo} ↗
                </a>
              )}
            </div>
          </div>
        </article>

        {rest.length > 0 && (
          <div className="showcase-stack">
            {rest.map((item) => {
              const counts = getCounts(item);
              return (
                <article key={item.id} className="showcase-item">
                  <div className="showcase-item-content">
                    <div className="project-title-row" style={{ marginBottom: '6px' }}>
                      <h3 className="card-title" style={{ margin: 0 }}>
                        {item.title[locale]}
                      </h3>
                      <span className="repo-stats" aria-label="GitHub stars and forks">
                        <span>★ {counts.stars}</span>
                        <span>⑂ {counts.forks}</span>
                      </span>
                    </div>
                    <p className="card-text" style={{ marginBottom: '14px' }}>
                      {item.summary[locale]}
                    </p>
                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn btn-surface"
                        onClick={() => onSelectProject(item)}
                      >
                        {t.viewDetails}
                      </button>
                      <button
                        type="button"
                        className="btn btn-surface"
                        onClick={() => onCopyContext(item)}
                      >
                        ⧉ {t.copyContext}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
