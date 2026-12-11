import {
  Contrast,
  Eye,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Type,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { AccessibilitySettings, ColorTheme, ColorVisionMode } from '../shared/types';

interface AccessibilityDrawerProps {
  open: boolean;
  onClose: () => void;
  settings: AccessibilitySettings;
  theme: ColorTheme;
  onToggleTheme: () => void;
  onIncreaseFont: () => void;
  onDecreaseFont: () => void;
  onResetFont: () => void;
  onToggleDyslexia: () => void;
  onSetVisionMode: (mode: ColorVisionMode) => void;
  onToggleHighContrast: () => void;
  onToggleReducedMotion: () => void;
  onToggleFocusHighlight: () => void;
  onResetAll: () => void;
  onNavigateAdmin: () => void;
}

const VISION_OPTIONS: Array<{ value: ColorVisionMode; label: string }> = [
  { value: 'default', label: 'Padrão' },
  { value: 'protanopia', label: 'Protanopia (vermelho)' },
  { value: 'deuteranopia', label: 'Deuteranopia (verde)' },
  { value: 'tritanopia', label: 'Tritanopia (azul)' },
  { value: 'achromatopsia', label: 'Monocromático' },
];

export function AccessibilityDrawer({
  open,
  onClose,
  settings,
  theme,
  onToggleTheme,
  onIncreaseFont,
  onDecreaseFont,
  onResetFont,
  onToggleDyslexia,
  onSetVisionMode,
  onToggleHighContrast,
  onToggleReducedMotion,
  onToggleFocusHighlight,
  onResetAll,
  onNavigateAdmin,
}: AccessibilityDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a11y-drawer-title"
      id="accessibility-drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[var(--border-hairline)] bg-[var(--surface)] p-5 text-[var(--text-primary)] shadow-2xl sm:p-6">
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <h2 id="a11y-drawer-title" className="font-display text-2xl font-bold">
              Acessibilidade &amp; Aparência
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Ajustes salvos automaticamente neste navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel de acessibilidade"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] hover:border-[var(--accent-blood)] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-1 flex-col gap-5">
          {/* Modo Claro / Escuro */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                {theme === 'dark' ? (
                  <Moon className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
                )}
                <div>
                  <div className="text-sm font-semibold">Esquema de Cores</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Ativo: {theme === 'dark' ? 'Modo Escuro' : 'Modo Claro'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="min-h-[44px] rounded-lg bg-[var(--accent-blood)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-blood-hover)] cursor-pointer whitespace-nowrap shrink-0"
              >
                {theme === 'dark' ? 'Ativar Modo Claro' : 'Ativar Modo Escuro'}
              </button>
            </div>
          </section>

          {/* Tamanho da Fonte */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Type className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
                <span className="text-sm font-semibold">Tamanho da Fonte</span>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-[var(--accent-blood)]">
                {settings.fontScale}%
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={onDecreaseFont}
                aria-label="Diminuir tamanho da fonte"
                className="min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] text-sm font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
              >
                A-
              </button>
              <button
                type="button"
                onClick={onResetFont}
                aria-label="Restaurar tamanho padrão da fonte"
                className="min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] text-sm font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
              >
                Padrão
              </button>
              <button
                type="button"
                onClick={onIncreaseFont}
                aria-label="Aumentar tamanho da fonte"
                className="min-h-[44px] rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] text-sm font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
              >
                A+
              </button>
            </div>
          </section>

          {/* Leitura & Dislexia */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Fonte para Dislexia</div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Tipografia OpenDyslexic e espaçamento ampliado
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.dyslexiaFont}
                onClick={onToggleDyslexia}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  settings.dyslexiaFont
                    ? 'bg-[var(--accent-blood)] text-white'
                    : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                {settings.dyslexiaFont ? 'Ativada' : 'Ativar'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
              <div className="flex items-start gap-2">
                <Contrast className="mt-0.5 h-4 w-4 text-[var(--accent-blood)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold">Alto Contraste (WCAG AAA)</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Máxima distinção entre fundo e texto
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.highContrast}
                onClick={onToggleHighContrast}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  settings.highContrast
                    ? 'bg-[var(--accent-blood)] text-white'
                    : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                {settings.highContrast ? 'Ativado' : 'Ativar'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
              <div className="flex items-start gap-2">
                <Sparkles className="mt-0.5 h-4 w-4 text-[var(--accent-blood)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold">Reduzir Animações</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Desativa transições e movimentos contínuos
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reducedMotion}
                onClick={onToggleReducedMotion}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  settings.reducedMotion
                    ? 'bg-[var(--accent-blood)] text-white'
                    : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                {settings.reducedMotion ? 'Ativado' : 'Ativar'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-3">
              <div className="flex items-start gap-2">
                <SlidersHorizontal className="mt-0.5 h-4 w-4 text-[var(--accent-blood)] shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold">Realce de Foco &amp; Leitura</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Contorno reforçado na navegação por teclado
                  </div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.focusHighlight}
                onClick={onToggleFocusHighlight}
                className={`min-h-[40px] rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  settings.focusHighlight
                    ? 'bg-[var(--accent-blood)] text-white'
                    : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)]'
                }`}
              >
                {settings.focusHighlight ? 'Ativado' : 'Ativar'}
              </button>
            </div>
          </section>

          {/* Daltonismo / Visão */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4">
            <div className="mb-3 flex items-center gap-2">
              <Eye className="h-4 w-4 text-[var(--accent-blood)]" aria-hidden="true" />
              <span className="text-sm font-semibold">Adaptação para Daltonismo &amp; Visão</span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {VISION_OPTIONS.map((opt) => {
                const active = settings.visionMode === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSetVisionMode(opt.value)}
                    aria-pressed={active}
                    className={`min-h-[42px] rounded-lg px-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-blood)] text-white'
                        : 'border border-[var(--border-hairline)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--accent-blood)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Administração */}
          <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] p-4 space-y-2.5">
            <div className="text-xs font-semibold text-[var(--text-secondary)]">
              Administração
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateAdmin();
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--surface)] border border-[var(--border-hairline)] px-4 text-sm font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
            >
              Abrir Painel Admin (Editar Tudo por GUI)
            </button>
          </section>
        </div>

        <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
          <button
            type="button"
            onClick={onResetAll}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] px-4 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-blood)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Restaurar Configurações de Acessibilidade</span>
          </button>
        </div>
      </div>
    </div>
  );
}
