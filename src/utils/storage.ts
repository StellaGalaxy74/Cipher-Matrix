import type { InvestigationReport, UserSettings } from '../types/investigation';

const HISTORY_KEY = 'scsi_investigation_history_v1';
const SETTINGS_KEY = 'scsi_user_settings_v1';

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  reportLanguage: 'en',
  autoDetectInputLanguage: true,
  followAppLanguageForReports: true,
  theme: 'dark',
  binaryRainEnabled: true,
  binaryRainSpeed: 'normal',
  binaryRainIntensity: 'medium',
  binaryRainGlow: true,
  notificationsEnabled: true,
  reducedMotionOverride: false,
  saveHistoryLocally: true,
  maskSensitivePreview: false,
};

export function loadSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<UserSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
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
