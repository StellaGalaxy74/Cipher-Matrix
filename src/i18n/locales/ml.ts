import type { TranslationDictionary } from '../types';
import { en } from './en';

export const ml: TranslationDictionary = {
  ...en,
  meta: {
    code: 'ml',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
  },
  brand: {
    appTitle: 'CIPHER MATRIX',
    tagline: 'ക്ലിക്ക് ചെയ്യുന്നതിന് മുമ്പ് ചിന്തിക്കുക. വിശ്വസിക്കുന്നതിന് മുമ്പ് പരിശോധിക്കുക.',
  },
  nav: {
    dashboard: 'ഡാഷ്‌ബോർഡ്',
    messageAnalyzer: 'സന്ദേശ വിശകലനം',
    urlInvestigator: 'URL പരിശോധന',
    emailDetector: 'ഇമെയിൽ പരിശോധന',
    phoneUpiCheck: 'ഫോൺ & UPI പരിശോധന',
    cyberGuard: 'സൈബർഗാർഡ് AI',
    history: 'അന്വേഷണ ചരിത്രം',
    indiaReporting: 'ഇന്ത്യ റിപ്പോർട്ടിംഗ് (1930)',
    learningCenter: 'സൈബർ സുരക്ഷ & ക്വിസ്',
    settings: 'ക്രമീകരണങ്ങൾ',
    about: 'പദ്ധതിയും സ്വകാര്യതയും',
  },
  common: {
    ...en.common,
    startInvestigation: 'പുതിയ അന്വേഷണം തുടങ്ങുക',
    analyze: 'പരിശോധിക്കുക',
    analyzing: 'വിശകലനം ചെയ്യുന്നു...',
    clear: 'മായ്ക്കുക',
    copyReport: 'റിപ്പോർട്ട് പകർത്തുക',
    exportJson: 'JSON എക്സ്പോർട്ട്',
    exportPdf: 'PDF ഡൗൺലോഡ്',
    riskScore: 'അപകട സ്കോർ',
    on: 'ഓൺ',
    off: 'ഓഫ്',
  },
  riskLevels: {
    low: 'കുറഞ്ഞ അപകടസാധ്യത',
    moderate: 'മിതമായ അപകടസാധ്യത',
    suspicious: 'സംശയാസ്പദം',
    high: 'ഉയർന്ന അപകടസാധ്യത',
    critical: 'അതീവ ഗുരുതരം',
  },
  settings: {
    ...en.settings,
    title: 'ക്രമീകരണങ്ങൾ',
    uiLanguage: 'ആപ്പ് ഭാഷ',
    binaryRainLabel: 'ബൈനറി മഴ പശ്ചാത്തലം',
  },
};
