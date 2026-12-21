import { useState } from 'react';
import { ROADMAP_TRACKS, type Locale } from '../data/resources';
import type { TranslationDict } from '../i18n/translations';

interface RoadmapsSectionProps {
  locale: Locale;
  t: TranslationDict['roadmaps'];
}

/**
 * Interactive study roadmap section with 3 track tabs and phase status cards.
 */
export function RoadmapsSection({ locale, t }: RoadmapsSectionProps) {
  const [activeTrackId, setActiveTrackId] = useState(ROADMAP_TRACKS[0].id);
  const currentTrack =
    ROADMAP_TRACKS.find((track) => track.id === activeTrackId) ?? ROADMAP_TRACKS[0];

  return (
    <section id="roadmaps" className="resource-section" aria-labelledby="roadmaps-heading">
      <div className="section-header">
        <div>
          <span className="section-kicker">{t.kicker}</span>
          <h2 id="roadmaps-heading" className="section-title">
            {t.title}
          </h2>
        </div>
      </div>

      <div className="roadmap-controls">
        <div className="roadmap-tabs" role="tablist" aria-label={t.title}>
          {ROADMAP_TRACKS.map((track) => {
            const isSelected = track.id === currentTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`roadmap-tab ${isSelected ? 'roadmap-tab--active' : ''}`}
                onClick={() => setActiveTrackId(track.id)}
              >
                {track.label[locale]}
              </button>
            );
          })}
        </div>

        <span className="progress-pill">{currentTrack.progress[locale]}</span>
      </div>

      <div className="roadmap-grid" role="tabpanel">
        {currentTrack.phases.map((phase) => {
          const phaseLabel =
            locale === 'en' ? phase.phase.replace('FASE', 'PHASE') : phase.phase;
          return (
            <article key={phase.phase} className="phase-card">
              <div className="phase-meta">
                <span className="phase-number">{phaseLabel}</span>
                <span className={`phase-status phase-status--${phase.statusType}`}>
                  {phase.statusLabel[locale]}
                </span>
              </div>

            <h3 className="card-title">{phase.title[locale]}</h3>

            <ul className="phase-checklist">
              {phase.items.map((item) => (
                <li key={item.pt}>{item[locale]}</li>
              ))}
            </ul>

              <div className="tags-row">
                {phase.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
