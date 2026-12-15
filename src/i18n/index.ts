import type { LanguageCode, RiskClassification } from '../types/investigation';
import type { TranslationDictionary } from './types';
import { en } from './locales/en';
import { kn } from './locales/kn';
import { hi } from './locales/hi';
import { ta } from './locales/ta';
import { te } from './locales/te';
import { ml } from './locales/ml';
import { mr } from './locales/mr';
import { bn } from './locales/bn';
import { es } from './locales/es';
import { fr } from './locales/fr';

export const DICTIONARIES: Record<LanguageCode, TranslationDictionary> = {
  en,
  kn,
  hi,
  ta,
  te,
  ml,
  mr,
  bn,
  es,
  fr,
};

export const SUPPORTED_LANGUAGES: Array<{
  code: LanguageCode;
  name: string;
  nativeName: string;
}> = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
];

export function getDictionary(code: LanguageCode): TranslationDictionary {
  return DICTIONARIES[code] || DICTIONARIES.en;
}

export function translateRiskLevel(
  t: TranslationDictionary,
  level: RiskClassification
): string {
  switch (level) {
    case 'LOW RISK':
      return t.riskLevels.low;
    case 'MODERATE RISK':
      return t.riskLevels.moderate;
    case 'SUSPICIOUS':
      return t.riskLevels.suspicious;
    case 'HIGH RISK':
      return t.riskLevels.high;
    case 'CRITICAL':
      return t.riskLevels.critical;
    default:
      return level;
  }
}

export function translateCategory(t: TranslationDictionary, category: string): string {
  return t.categories[category] || category;
}
