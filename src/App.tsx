import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AccessibilityDrawer } from './components/AccessibilityDrawer';
import { AdminLogin } from './components/AdminLogin';
import { AdminPanel } from './components/AdminPanel';
import { CertificateModal } from './components/CertificateModal';
import { CertificatesSection } from './components/CertificatesSection';
import { ColorVisionFilters } from './components/ColorVisionFilters';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { useAccessibility } from './hooks/useAccessibility';
import { usePortfolio } from './hooks/usePortfolio';
import type { CertificateItem, ProjectItem } from './shared/types';

function getCurrentRoute(): 'home' | 'admin' {
  return window.location.pathname.startsWith('/admin') ? 'admin' : 'home';
}

export default function App() {
  const { data, loading, error, save, resetToDefault } = usePortfolio();
  const a11y = useAccessibility(data.theme.defaultTheme);
  const [route, setRoute] = useState<'home' | 'admin'>(() => getCurrentRoute());
  const [a11yOpen, setA11yOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminAuthMode, setAdminAuthMode] = useState<'env' | 'claimed' | 'unconfigured'>('env');
  const [checkingAuth, setCheckingAuth] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (route !== 'admin') return;
    let active = true;
    setCheckingAuth(true);

    fetch('/api/admin/status', {
      headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {},
    })
      .then((res) => res.json())
      .then((status: { authenticated?: boolean; mode?: 'env' | 'claimed' | 'unconfigured' }) => {
        if (!active) return;
        if (status.mode) setAdminAuthMode(status.mode);
        if (!status.authenticated && adminToken) {
          setAdminToken(null);
        }
      })
      .catch(() => {
        if (active && adminToken) {
          setAdminToken(null);
        }
      })
      .finally(() => {
        if (active) setCheckingAuth(false);
      });

    return () => {
      active = false;
    };
  }, [route, adminToken]);

  const handleAdminLogout = useCallback(async () => {
    const current = adminToken;
    setAdminToken(null);
    if (current) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${current}` },
      }).catch(() => undefined);
    }
  }, [adminToken]);

  const handleUnauthorized = useCallback(() => {
    setAdminToken(null);
  }, []);

  const navigateTo = (nextRoute: 'home' | 'admin') => {
    const targetPath = nextRoute === 'admin' ? '/admin' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion={a11y.settings.reducedMotion ? 'always' : 'user'}>
      <ColorVisionFilters />
      <div id="app-visual-root" className="min-h-screen bg-[var(--canvas)] text-[var(--text-primary)]">
        {route === 'admin' ? (
          checkingAuth && !adminToken ? (
            <div className="flex min-h-screen items-center justify-center bg-[var(--canvas)] text-sm text-[var(--text-secondary)]">
              Verificando acesso...
            </div>
          ) : !adminToken ? (
            <AdminLogin
              mode={adminAuthMode}
              onAuthenticated={(token) => setAdminToken(token)}
              onBackToSite={() => navigateTo('home')}
            />
          ) : (
            <AdminPanel
              data={data}
              theme={a11y.theme}
              authToken={adminToken}
              onToggleTheme={a11y.toggleTheme}
              onSave={(nextData) => save(nextData, adminToken)}
              onReset={() => resetToDefault(adminToken)}
              onLogout={handleAdminLogout}
              onUnauthorized={handleUnauthorized}
              onBackToSite={() => navigateTo('home')}
            />
          )
        ) : (
          <>
            <Header
              brandName={data.profile.brandName}
              sectionsVisible={data.sectionsVisible}
              onOpenAccessibility={() => setA11yOpen(true)}
              isAccessibilityOpen={a11yOpen}
              onNavigateAdmin={() => navigateTo('admin')}
            />

            <main>
              {error && (
                <div
                  role="alert"
                  className="mx-auto mt-4 max-w-6xl px-4 md:px-6"
                >
                  <div className="rounded-xl border border-[var(--accent-blood)] bg-[var(--accent-blood-soft)] px-4 py-3 text-sm">
                    {error}
                  </div>
                </div>
              )}

              {loading && (
                <div className="sr-only" role="status">
                  Carregando portfólio...
                </div>
              )}

              <HeroSection
                data={data}
                theme={a11y.theme}
                onToggleTheme={a11y.toggleTheme}
                onNavigateAdmin={() => navigateTo('admin')}
                onOpenResume={() => setResumeOpen(true)}
              />

              {data.sectionsVisible.about && <AboutSection data={data} />}

              {data.sectionsVisible.projects && (
                <ProjectsSection
                  data={data}
                  onSelectProject={(project) => setSelectedProject(project)}
                />
              )}

              {data.sectionsVisible.skills && <SkillsSection data={data} />}

              {data.sectionsVisible.education && <EducationSection data={data} />}

              {data.sectionsVisible.certificates && (
                <CertificatesSection
                  data={data}
                  onSelectCertificate={(certificate) => setSelectedCertificate(certificate)}
                />
              )}

              {data.sectionsVisible.testimonials && <TestimonialsSection data={data} />}

              {data.sectionsVisible.contact && <ContactSection data={data} />}
            </main>

            <Footer data={data} onNavigateAdmin={() => navigateTo('admin')} />
          </>
        )}
      </div>

      {route === 'home' && (
        <>
          <AccessibilityDrawer
            open={a11yOpen}
            onClose={() => setA11yOpen(false)}
            settings={a11y.settings}
            theme={a11y.theme}
            onToggleTheme={a11y.toggleTheme}
            onIncreaseFont={a11y.increaseFont}
            onDecreaseFont={a11y.decreaseFont}
            onResetFont={a11y.resetFont}
            onToggleDyslexia={a11y.toggleDyslexia}
            onSetVisionMode={a11y.setVisionMode}
            onToggleHighContrast={a11y.toggleHighContrast}
            onToggleReducedMotion={a11y.toggleReducedMotion}
            onToggleFocusHighlight={a11y.toggleFocusHighlight}
            onResetAll={a11y.resetAllAccessibility}
            onNavigateAdmin={() => navigateTo('admin')}
          />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          <CertificateModal
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />

          <ResumeModal
            open={resumeOpen}
            data={data}
            onClose={() => setResumeOpen(false)}
          />
        </>
      )}
    </MotionConfig>
  );
}
