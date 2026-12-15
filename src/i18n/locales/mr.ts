import type { TranslationDictionary } from '../types';
import { en } from './en';

export const mr: TranslationDictionary = {
  ...en,
  meta: {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
  },
  brand: {
    appTitle: 'CIPHER MATRIX',
    tagline: 'क्लिक करण्यापूर्वी विचार करा. विश्वास ठेवण्यापूर्वी तपासा.',
  },
  nav: {
    dashboard: 'डॅशबोर्ड',
    messageAnalyzer: 'संदेश विश्लेषक',
    urlInvestigator: 'URL तपासणी',
    emailDetector: 'ईमेल तपासणी',
    phoneUpiCheck: 'फोन आणि UPI तपासणी',
    cyberGuard: 'सायबरगार्ड AI',
    history: 'तपास इतिहास',
    indiaReporting: 'भारत तक्रार (1930)',
    learningCenter: 'सायबर सुरक्षा आणि प्रश्नमंजुषा',
    settings: 'सेटिंग्ज',
    about: 'प्रकल्प व गोपनीयता',
  },
  common: {
    ...en.common,
    startInvestigation: 'नवीन तपास सुरू करा',
    analyze: 'तपास करा',
    analyzing: 'विश्लेषण सुरू आहे...',
    clear: 'साफ करा',
    copyReport: 'अहवाल कॉपी करा',
    exportJson: 'JSON निर्यात',
    exportPdf: 'PDF डाउनलोड',
    riskScore: 'धोका गुण',
    on: 'चालू',
    off: 'बंद',
  },
  riskLevels: {
    low: 'कमी धोका',
    moderate: 'मध्यम धोका',
    suspicious: 'संशयास्पद',
    high: 'उच्च धोका',
    critical: 'अत्यंत गंभीर',
  },
};
