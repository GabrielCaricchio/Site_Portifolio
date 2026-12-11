import { Accessibility, Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { SectionVisibility } from '../shared/types';

interface HeaderProps {
  brandName: string;
  sectionsVisible: SectionVisibility;
  onOpenAccessibility: () => void;
  isAccessibilityOpen: boolean;
  onNavigateAdmin: () => void;
}

export function Header({
  brandName,
  sectionsVisible,
  onOpenAccessibility,
  isAccessibilityOpen,
  onNavigateAdmin,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'sobre', label: 'Sobre', visible: sectionsVisible.about },
    { id: 'projetos', label: 'Projetos', visible: sectionsVisible.projects },
    { id: 'habilidades', label: 'Stacks', visible: sectionsVisible.skills },
    { id: 'formacao', label: 'Formação', visible: sectionsVisible.education },
    { id: 'certificados', label: 'Certificados', visible: sectionsVisible.certificates },
    { id: 'contato', label: 'Contato', visible: sectionsVisible.contact },
  ].filter((item) => item.visible);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--canvas)]/92 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:gap-8 md:px-6">
        <a
          href="#topo"
          className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-blood)]"
        >
          {brandName}
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 text-sm font-medium text-[var(--text-secondary)] md:flex lg:gap-6"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--accent-blood)] hover:underline underline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAccessibility}
            aria-expanded={isAccessibilityOpen}
            aria-controls="accessibility-drawer"
            aria-label="Abrir painel de acessibilidade e tema"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-blood)] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-150 hover:bg-[var(--accent-blood-hover)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Accessibility className="h-4 w-4" aria-hidden="true" />
            <span>Acessibilidade</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="border-t border-[var(--border-hairline)] bg-[var(--surface)] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[var(--text-primary)] hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateAdmin();
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] px-3 text-sm font-semibold text-[var(--accent-blood)] hover:bg-[var(--accent-blood-soft)] cursor-pointer"
            >
              Painel Admin (Editar Site)
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
