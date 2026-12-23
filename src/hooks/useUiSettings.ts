import { useEffect, useState } from 'react';

export type GlassLevel = 'off' | 'light' | 'medium' | 'strong';
export type AccentTheme = 'blue' | 'indigo' | 'emerald' | 'amber';
export type ReadingFontSize = 'sm' | 'base' | 'lg';
export type ThemeMode = 'light' | 'dark' | 'system';

export interface UiSettings {
  themeMode: ThemeMode;
  glassLevel: GlassLevel;
  accent: AccentTheme;
  fontSize: ReadingFontSize;
  ambientBg: boolean;
  sidebarCollapsed: boolean;
  examDate: string;
}

const STORAGE_KEY = 'uit_ma006_ui_settings_v1';

export function getDefaultExamDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getDaysUntilExam(examDate: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(examDate)) return null;
  const [y, m, d] = examDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export const DEFAULT_UI_SETTINGS: UiSettings = {
  themeMode: 'dark',
  glassLevel: 'light',
  accent: 'blue',
  fontSize: 'base',
  ambientBg: true,
  sidebarCollapsed: false,
  examDate: getDefaultExamDate(),
};

export function useUiSettings() {
  const [settings, setSettings] = useState<UiSettings>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return { ...DEFAULT_UI_SETTINGS, examDate: getDefaultExamDate() };
      }
      const parsed = JSON.parse(raw) as Partial<UiSettings>;
      return {
        themeMode:
          parsed.themeMode && ['light', 'dark', 'system'].includes(parsed.themeMode)
            ? parsed.themeMode
            : DEFAULT_UI_SETTINGS.themeMode,
        glassLevel:
          parsed.glassLevel && ['off', 'light', 'medium', 'strong'].includes(parsed.glassLevel)
            ? parsed.glassLevel
            : DEFAULT_UI_SETTINGS.glassLevel,
        accent:
          parsed.accent && ['blue', 'indigo', 'emerald', 'amber'].includes(parsed.accent)
            ? parsed.accent
            : DEFAULT_UI_SETTINGS.accent,
        fontSize:
          parsed.fontSize && ['sm', 'base', 'lg'].includes(parsed.fontSize)
            ? parsed.fontSize
            : DEFAULT_UI_SETTINGS.fontSize,
        ambientBg:
          typeof parsed.ambientBg === 'boolean' ? parsed.ambientBg : DEFAULT_UI_SETTINGS.ambientBg,
        sidebarCollapsed:
          typeof parsed.sidebarCollapsed === 'boolean' ? parsed.sidebarCollapsed : false,
        examDate:
          typeof parsed.examDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.examDate)
            ? parsed.examDate
            : getDefaultExamDate(),
      };
    } catch {
      return { ...DEFAULT_UI_SETTINGS, examDate: getDefaultExamDate() };
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.glass = settings.glassLevel;
    root.dataset.accent = settings.accent;
    root.dataset.fontSize = settings.fontSize;
    root.dataset.ambient = settings.ambientBg ? 'on' : 'off';
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;
    const apply = (isDark: boolean) => {
      root.classList.toggle('dark', isDark);
    };

    if (settings.themeMode === 'dark') {
      apply(true);
      return;
    }
    if (settings.themeMode === 'light') {
      apply(false);
      return;
    }

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    apply(mq.matches);
    const onChange = (e: MediaQueryListEvent) => apply(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [settings.themeMode]);

  const updateSettings = (patch: Partial<UiSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const resetUiSettings = () =>
    setSettings((prev) => ({
      ...DEFAULT_UI_SETTINGS,
      examDate: prev.examDate,
      sidebarCollapsed: prev.sidebarCollapsed,
    }));

  return { settings, updateSettings, resetUiSettings };
}
