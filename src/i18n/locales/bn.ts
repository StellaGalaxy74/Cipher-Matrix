import type { TranslationDictionary } from '../types';
import { en } from './en';

export const bn: TranslationDictionary = {
  ...en,
  meta: {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
  },
  brand: {
    appTitle: 'CIPHER MATRIX',
    tagline: 'ক্লিক করার আগে ভাবুন। বিশ্বাস করার আগে যাচাই করুন।',
  },
  nav: {
    dashboard: 'ড্যাশবোর্ড',
    messageAnalyzer: 'বার্তা বিশ্লেষক',
    urlInvestigator: 'URL অনুসন্ধানকারী',
    emailDetector: 'ইমেইল যাচাইকারী',
    phoneUpiCheck: 'ফোন ও UPI যাচাই',
    cyberGuard: 'সাইবারগার্ড AI',
    history: 'তদন্তের ইতিহাস',
    indiaReporting: 'ভারত রিপোর্টিং (1930)',
    learningCenter: 'সাইবার নিরাপত্তা ও কুইজ',
    settings: 'সেটিংস',
    about: 'প্রকল্প ও গোপনীয়তা',
  },
  common: {
    ...en.common,
    startInvestigation: 'নতুন তদন্ত শুরু করুন',
    analyze: 'তদন্ত করুন',
    analyzing: 'বিশ্লেষণ করা হচ্ছে...',
    clear: 'মুছুন',
    copyReport: 'রিপোর্ট কপি করুন',
    exportJson: 'JSON এক্সপোর্ট',
    exportPdf: 'PDF ডাউনলোড',
    riskScore: 'ঝুঁকির স্কোর',
    on: 'চালু',
    off: 'বন্ধ',
  },
  riskLevels: {
    low: 'কম ঝুঁকি',
    moderate: 'মাঝারি ঝুঁকি',
    suspicious: 'সন্দেহজনক',
    high: 'উচ্চ ঝুঁকি',
    critical: 'অত্যন্ত গুরুতর',
  },
};
