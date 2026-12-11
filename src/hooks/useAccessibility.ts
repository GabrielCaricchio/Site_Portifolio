import { useEffect, useState } from 'react';
import { DEFAULT_ACCESSIBILITY_SETTINGS } from '../shared/defaultPortfolio';
import { clampFontScale } from '../shared/portfolioLogic';
import type { AccessibilitySettings, ColorTheme, ColorVisionMode } from '../shared/types';

const STORAGE_A11Y_KEY = 'ingrid_portfolio_a11y_v1';
const STORAGE_THEME_KEY = 'ingrid_portfolio_theme_v1';

export function useAccessibility(defaultTheme: ColorTheme = 'light') {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_A11Y_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
        return {
          ...DEFAULT_ACCESSIBILITY_SETTINGS,
          ...parsed,
          fontScale: clampFontScale(parsed.fontScale ?? 100),
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_ACCESSIBILITY_SETTINGS;
  });

  const [theme, setTheme] = useState<ColorTheme>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return defaultTheme;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${settings.fontScale}%`;
    root.setAttribute('data-dyslexia', settings.dyslexiaFont ? 'true' : 'false');
    root.setAttribute('data-vision', settings.visionMode);
    root.setAttribute('data-contrast', settings.highContrast ? 'high' : 'normal');
    root.setAttribute('data-reduced-motion', settings.reducedMotion ? 'true' : 'false');
    root.setAttribute('data-focus-highlight', settings.focusHighlight ? 'true' : 'false');
    try {
      localStorage.setItem(STORAGE_A11Y_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const increaseFont = () =>
    setSettings((prev) => ({ ...prev, fontScale: clampFontScale(prev.fontScale + 12.5) }));

  const decreaseFont = () =>
    setSettings((prev) => ({ ...prev, fontScale: clampFontScale(prev.fontScale - 12.5) }));

  const resetFont = () => setSettings((prev) => ({ ...prev, fontScale: 100 }));

  const toggleDyslexia = () =>
    setSettings((prev) => ({ ...prev, dyslexiaFont: !prev.dyslexiaFont }));

  const setVisionMode = (visionMode: ColorVisionMode) =>
    setSettings((prev) => ({ ...prev, visionMode }));

  const toggleHighContrast = () =>
    setSettings((prev) => ({ ...prev, highContrast: !prev.highContrast }));

  const toggleReducedMotion = () =>
    setSettings((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));

  const toggleFocusHighlight = () =>
    setSettings((prev) => ({ ...prev, focusHighlight: !prev.focusHighlight }));

  const resetAllAccessibility = () => {
    setSettings(DEFAULT_ACCESSIBILITY_SETTINGS);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return {
    settings,
    theme,
    setTheme,
    toggleTheme,
    increaseFont,
    decreaseFont,
    resetFont,
    toggleDyslexia,
    setVisionMode,
    toggleHighContrast,
    toggleReducedMotion,
    toggleFocusHighlight,
    resetAllAccessibility,
  };
}
