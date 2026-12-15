import type { InvestigationReport, LanguageCode, UserSettings } from '../types/investigation';

const HISTORY_KEY = 'scsi_investigation_history_v1';
const SETTINGS_KEY = 'scsi_user_settings_v1';

const SUPPORTED_CODES: ReadonlySet<LanguageCode> = new Set([
  'en',
  'kn',
  'hi',
  'ta',
  'te',
  'ml',
  'mr',
  'bn',
  'es',
  'fr',
]);

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const candidates = [
    ...(Array.isArray(navigator.languages) ? navigator.languages : []),
    navigator.language,
  ].filter(Boolean);

  for (const tag of candidates) {
    const base = tag.toLowerCase().split(/[-_]/)[0] as LanguageCode;
    if (SUPPORTED_CODES.has(base)) {
      return base;
    }
  }
  return 'en';
}

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  reportLanguage: 'en',
  autoDetectInputLanguage: true,
  followAppLanguageForReports: true,
  theme: 'dark',
  binaryRainSpeed: 'normal',
  binaryRainIntensity: 'medium',
  binaryRainGlow: true,
  notificationsEnabled: true,
  saveHistoryLocally: true,
  maskSensitivePreview: false,
};

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) {
      const detected = detectBrowserLanguage();
      return {
        ...DEFAULT_SETTINGS,
        language: detected,
        reportLanguage: detected,
      };
    }
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    const merged = { ...DEFAULT_SETTINGS, ...parsed };
    if (!SUPPORTED_CODES.has(merged.language)) merged.language = 'en';
    if (!SUPPORTED_CODES.has(merged.reportLanguage)) merged.reportLanguage = merged.language;
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function loadHistory(): InvestigationReport[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as InvestigationReport[]) : [];
  } catch {
    return [];
  }
}

export function saveHistory(records: InvestigationReport[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(records.slice(0, 100)));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function clearStoredHistory(): void {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch {
    // Ignore
  }
}
