import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CouponsSection } from './components/CouponsSection';
import { DetailModal, type ModalState } from './components/DetailModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResourcesHeader } from './components/ResourcesHeader';
import { RoadmapsSection } from './components/RoadmapsSection';
import { SkillsSection } from './components/SkillsSection';
import { Toast } from './components/Toast';
import {
  COUPONS,
  OPEN_SOURCE_PROJECTS,
  PERSONAL_PROJECTS,
  SKILLS,
  type CategoryFilter,
  type Locale,
  type ProjectDetailItem,
  type SkillItem,
} from './data/resources';
import { TRANSLATIONS } from './i18n/translations';
import {
  getAnalyticsSnapshot,
  trackSiteVisit,
  trackSkillClick,
} from './utils/analytics';
import { copyToClipboard } from './utils/clipboard';

export function App() {
  const [locale, setLocale] = useState<Locale>('pt');
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modal, setModal] = useState<ModalState>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [siteVisits, setSiteVisits] = useState<number>(() => getAnalyticsSnapshot().siteVisits);
  const [skillClicks, setSkillClicks] = useState<Record<string, number>>(
    () => getAnalyticsSnapshot().skillClicks
  );
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const visits = trackSiteVisit();
    setSiteVisits(visits);
  }, []);

  const t = TRANSLATIONS[locale];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSkills = useMemo(() => {
    if (!normalizedQuery) return SKILLS;
    return SKILLS.filter(
      (s) =>
        s.command.toLowerCase().includes(normalizedQuery) ||
        s.description[locale].toLowerCase().includes(normalizedQuery)
    );
  }, [locale, normalizedQuery]);

  const filteredCoupons = useMemo(() => {
    if (!normalizedQuery) return COUPONS;
    return COUPONS.filter(
      (c) =>
        c.partner.toLowerCase().includes(normalizedQuery) ||
        c.title[locale].toLowerCase().includes(normalizedQuery) ||
        c.description[locale].toLowerCase().includes(normalizedQuery) ||
        (c.code?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  }, [locale, normalizedQuery]);

  const filteredPersonal = useMemo(() => {
    if (!normalizedQuery) return PERSONAL_PROJECTS;
    return PERSONAL_PROJECTS.filter(
      (p) =>
        p.title[locale].toLowerCase().includes(normalizedQuery) ||
        p.summary[locale].toLowerCase().includes(normalizedQuery) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  }, [locale, normalizedQuery]);

  const filteredOpenSource = useMemo(() => {
    if (!normalizedQuery) return OPEN_SOURCE_PROJECTS;
    return OPEN_SOURCE_PROJECTS.filter(
      (p) =>
        p.title[locale].toLowerCase().includes(normalizedQuery) ||
        p.summary[locale].toLowerCase().includes(normalizedQuery) ||
        p.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  }, [locale, normalizedQuery]);

  const totalSkillClicks = useMemo(
    () => Object.values(skillClicks).reduce((sum, count) => sum + count, 0),
    [skillClicks]
  );

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleCopy = useCallback(
    async (text: string, feedbackMessage: string) => {
      const result = await copyToClipboard(text);
      showToast(result.ok ? feedbackMessage : t.toast.copyError);
    },
    [showToast, t.toast.copyError]
  );

  const handleSelectSkill = useCallback((skill: SkillItem, rank: number) => {
    const updated = trackSkillClick(skill.command);
    setSkillClicks(updated);
    setModal({
      type: 'skill',
      skill,
      rank,
      clicks: updated[skill.command] ?? 1,
    });
  }, []);

  const handleCopyProjectContext = useCallback(
    (project: ProjectDetailItem) => {
      const contextText = `${project.title[locale]} — ${project.summary[locale]}\nTags: ${project.tags.join(', ')}${project.repoUrl ? `\nRepo: ${project.repoUrl}` : ''}`;
      void handleCopy(contextText, t.toast.copiedContext);
    },
    [handleCopy, locale, t.toast.copiedContext]
  );

  const showSection = (section: Exclude<CategoryFilter, 'all'>) =>
    activeFilter === 'all' || activeFilter === section;

  const hasVisibleResults =
    (showSection('skills') && filteredSkills.length > 0) ||
    (showSection('coupons') && filteredCoupons.length > 0) ||
    (showSection('roadmaps') && !normalizedQuery) ||
    (showSection('personal') && filteredPersonal.length > 0) ||
    (showSection('opensource') && filteredOpenSource.length > 0);

  return (
    <>
      <Navbar
        locale={locale}
        siteVisits={siteVisits}
        t={t.nav}
        onToggleLocale={() => setLocale((prev) => (prev === 'pt' ? 'en' : 'pt'))}
      />

      <main className="main-content">
        <div className="container">
          <ResourcesHeader
            t={t}
            activeFilter={activeFilter}
            searchQuery={searchQuery}
            siteVisits={siteVisits}
            totalSkillClicks={totalSkillClicks}
            onSelectFilter={setActiveFilter}
            onSearchChange={setSearchQuery}
            onCopyCli={handleCopy}
          />

          {!hasVisibleResults && (
            <div className="empty-state">{t.header.emptySearch}</div>
          )}

          {showSection('skills') && (
            <SkillsSection
              locale={locale}
              t={t.skills}
              skills={filteredSkills}
              skillClicks={skillClicks}
              onSelectSkill={handleSelectSkill}
              onCopy={handleCopy}
              toastCopiedPrompt={t.toast.copiedPrompt}
              onOpenHardSkills={() => setModal({ type: 'hard-skills' })}
            />
          )}

          {showSection('coupons') && (
            <CouponsSection
              locale={locale}
              t={t.coupons}
              coupons={filteredCoupons}
              toastCopiedCoupon={t.toast.copiedCoupon}
              onCopy={handleCopy}
            />
          )}

          {showSection('roadmaps') && !normalizedQuery && (
            <RoadmapsSection locale={locale} t={t.roadmaps} />
          )}

          {showSection('personal') && (
            <ProjectsSection
              id="projetos-pessoais"
              headingId="personal-heading"
              locale={locale}
              kicker={t.personal.kicker}
              title={t.personal.title}
              viewDetailsLabel={t.personal.viewDetails}
              copyContextLabel={t.personal.copyContext}
              items={filteredPersonal}
              onSelectProject={(project) => setModal({ type: 'project', project })}
              onCopyContext={handleCopyProjectContext}
            />
          )}

          {showSection('opensource') && (
            <ProjectsSection
              id="open-source"
              headingId="opensource-heading"
              locale={locale}
              kicker={t.opensource.kicker}
              title={t.opensource.title}
              viewDetailsLabel={t.opensource.viewDetails}
              copyContextLabel={t.opensource.copyContext}
              items={filteredOpenSource}
              showGithubLink
              githubLinkLabel={t.opensource.githubLink}
              onSelectProject={(project) => setModal({ type: 'project', project })}
              onCopyContext={handleCopyProjectContext}
            />
          )}
        </div>
      </main>

      <Footer
        t={t.footer}
        toastCopiedEmail={t.toast.copiedEmail}
        onCopy={handleCopy}
      />

      <DetailModal
        modal={modal}
        locale={locale}
        t={t.modal}
        clicksUnit={t.skills.clicksUnit}
        toastCopiedPrompt={t.toast.copiedPrompt}
        toastCopiedCli={t.toast.copiedCli}
        onCopy={handleCopy}
        onClose={() => setModal(null)}
      />

      <Toast message={toastMessage} />
    </>
  );
}

export default App;
