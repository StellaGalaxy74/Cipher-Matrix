import i18n, { type TFunction } from 'i18next';
import { initReactI18next } from 'react-i18next';
import type {
  InvestigationType,
  LanguageCode,
  QrContentType,
  RiskClassification,
} from '../types/investigation';
import { loadSettings } from '../utils/storage';
import en from './locales/en.json';
import kn from './locales/kn.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import te from './locales/te.json';
import ml from './locales/ml.json';
import mr from './locales/mr.json';
import bn from './locales/bn.json';
import es from './locales/es.json';
import fr from './locales/fr.json';

export type TranslationDictionary = typeof en;

export interface LearningTopic {
  id: string;
  title: string;
  summary: string;
  tips: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuickStartStep {
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const LOCALE_RESOURCES = {
  en: { translation: en },
  kn: { translation: kn },
  hi: { translation: hi },
  ta: { translation: ta },
  te: { translation: te },
  ml: { translation: ml },
  mr: { translation: mr },
  bn: { translation: bn },
  es: { translation: es },
  fr: { translation: fr },
} as const;

export const SUPPORTED_LANGUAGES: Array<{
  code: LanguageCode;
  name: string;
  nativeName: string;
}> = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
];

export const LOCALE_MAP: Record<LanguageCode, string> = {
  en: 'en-US',
  kn: 'kn-IN',
  hi: 'hi-IN',
  ta: 'ta-IN',
  te: 'te-IN',
  ml: 'ml-IN',
  mr: 'mr-IN',
  bn: 'bn-IN',
  es: 'es-ES',
  fr: 'fr-FR',
};

function collectSchemaIssues(
  base: unknown,
  candidate: unknown,
  prefix: string,
  issues: string[]
): void {
  if (Array.isArray(base)) {
    if (!Array.isArray(candidate) || candidate.length !== base.length) {
      issues.push(`${prefix} (array length mismatch)`);
      return;
    }
    base.forEach((item, idx) => {
      collectSchemaIssues(item, candidate[idx], `${prefix}[${idx}]`, issues);
    });
    return;
  }

  if (base && typeof base === 'object') {
    if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
      issues.push(`${prefix} (missing object)`);
      return;
    }
    const baseRecord = base as Record<string, unknown>;
    const candRecord = candidate as Record<string, unknown>;
    for (const key of Object.keys(baseRecord)) {
      if (!(key in candRecord)) {
        issues.push(`${prefix}.${key}`);
      } else {
        collectSchemaIssues(
          baseRecord[key],
          candRecord[key],
          prefix ? `${prefix}.${key}` : key,
          issues
        );
      }
    }
    return;
  }

  if (typeof candidate !== typeof base || (typeof candidate === 'string' && candidate.trim() === '')) {
    issues.push(`${prefix} (empty or type mismatch)`);
  }
}

export function validateLocaleParity(): Record<LanguageCode, string[]> {
  const report = {} as Record<LanguageCode, string[]>;
  for (const { code } of SUPPORTED_LANGUAGES) {
    const issues: string[] = [];
    if (code !== 'en') {
      collectSchemaIssues(en, LOCALE_RESOURCES[code].translation, '', issues);
    }
    report[code] = issues;
  }
  return report;
}

const initialLanguage: LanguageCode =
  typeof window !== 'undefined' ? loadSettings().language : 'en';

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: LOCALE_RESOURCES,
    lng: initialLanguage,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES.map((l) => l.code),
    interpolation: {
      escapeValue: false,
    },
    returnObjects: true,
    react: {
      useSuspense: false,
    },
  });
}

if (import.meta.env.DEV) {
  const parity = validateLocaleParity();
  for (const [code, issues] of Object.entries(parity)) {
    if (issues.length > 0) {
      console.warn(`[i18n] Locale '${code}' has missing/mismatched keys:`, issues);
    }
  }
}

export function normalizeLanguageCode(lang?: string): LanguageCode {
  if (lang && lang in LOCALE_MAP) {
    return lang as LanguageCode;
  }
  return 'en';
}

export function formatLocalizedDate(
  value: string | number | Date,
  lang?: string,
  style: 'short' | 'datetime' | 'monthDay' = 'datetime'
): string {
  const code = normalizeLanguageCode(lang || i18n.language);
  const locale = LOCALE_MAP[code] || 'en-US';
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  try {
    if (style === 'short') {
      return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(date);
    }
    if (style === 'monthDay') {
      return new Intl.DateTimeFormat(locale, {
        month: 'short',
        day: 'numeric',
      }).format(date);
    }
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return date.toLocaleString();
  }
}

export function translateRiskLevel(
  t: TFunction,
  level: RiskClassification | string
): string {
  switch (level) {
    case 'LOW RISK':
      return t('riskLevels.low');
    case 'MODERATE RISK':
      return t('riskLevels.moderate');
    case 'SUSPICIOUS':
      return t('riskLevels.suspicious');
    case 'HIGH RISK':
      return t('riskLevels.high');
    case 'CRITICAL':
      return t('riskLevels.critical');
    default:
      return level;
  }
}

export function translateCategory(t: TFunction, category: string): string {
  const key = `categories.${category}`;
  const translated = t(key, { defaultValue: '' });
  return translated || category;
}

export function translateConfidence(
  t: TFunction,
  confidence: 'Low' | 'Moderate' | 'High' | string
): string {
  switch (confidence) {
    case 'Low':
      return t('common.confidenceLevels.low');
    case 'Moderate':
      return t('common.confidenceLevels.moderate');
    case 'High':
      return t('common.confidenceLevels.high');
    default:
      return confidence;
  }
}

export function translateQrContentType(
  t: TFunction,
  contentType: QrContentType | string
): string {
  switch (contentType) {
    case 'URL':
      return t('qrInvestigator.contentTypes.url');
    case 'UPI Payment URI':
      return t('qrInvestigator.contentTypes.upiPaymentUri');
    case 'Payment Link':
      return t('qrInvestigator.contentTypes.paymentLink');
    case 'Contact Details':
      return t('qrInvestigator.contentTypes.contactDetails');
    case 'Wi-Fi Credentials':
      return t('qrInvestigator.contentTypes.wifiCredentials');
    case 'Communication Action':
      return t('qrInvestigator.contentTypes.communicationAction');
    case 'Plain Text':
      return t('qrInvestigator.contentTypes.plainText');
    default:
      return contentType;
  }
}

export function translateSourceMethod(
  t: TFunction,
  method: 'upload' | 'camera' | 'sample' | string
): string {
  switch (method) {
    case 'upload':
      return t('qrInvestigator.sourceMethods.upload');
    case 'camera':
      return t('qrInvestigator.sourceMethods.camera');
    case 'sample':
      return t('qrInvestigator.sourceMethods.sample');
    default:
      return method;
  }
}

export function translateEntityKind(
  t: TFunction,
  kind: 'phone' | 'call_context' | string
): string {
  switch (kind) {
    case 'phone':
      return t('phoneInvestigator.entityKinds.phone');
    case 'call_context':
      return t('phoneInvestigator.entityKinds.call_context');
    default:
      return kind;
  }
}

export function translateInvestigationType(
  t: TFunction,
  type: InvestigationType | string
): string {
  switch (type) {
    case 'message':
      return t('history.typeMessage');
    case 'url':
      return t('history.typeUrl');
    case 'email':
      return t('history.typeEmail');
    case 'phone':
      return t('history.typePhone');
    case 'qr':
      return t('history.typeQr');
    default:
      return type;
  }
}

export default i18n;
