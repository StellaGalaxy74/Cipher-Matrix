export type LanguageCode =
  | 'en'
  | 'kn'
  | 'hi'
  | 'ta'
  | 'te'
  | 'ml'
  | 'mr'
  | 'bn'
  | 'es'
  | 'fr';

export type InvestigationType = 'message' | 'url' | 'email' | 'phone_upi';

export type RiskClassification =
  | 'LOW RISK'
  | 'MODERATE RISK'
  | 'SUSPICIOUS'
  | 'HIGH RISK'
  | 'CRITICAL';

export const SCAM_CATEGORIES = [
  'Phishing',
  'Smishing',
  'Vishing',
  'UPI fraud',
  'Online shopping fraud',
  'Fake job scams',
  'Investment fraud',
  'Lottery scams',
  'Identity theft',
  'Social media impersonation',
  'Romance scams',
  'Technical support scams',
  'Banking fraud',
  'Delivery scams',
  'Malware threats',
] as const;

export type ScamCategory = (typeof SCAM_CATEGORIES)[number] | 'Legitimate / Low Threat';

export interface SuspiciousPhrase {
  phrase: string;
  explanation: string;
}

export interface ScoreFactor {
  factor: string;
  weight: number;
  detail: string;
}

export interface UrlInspectionDetails {
  submittedUrl: string;
  normalizedUrl: string;
  protocol: string;
  hostname: string;
  tld: string;
  subdomains: string[];
  isHttps: boolean;
  isIpAddress: boolean;
  isShortener: boolean;
  hasPunycode: boolean;
  hasAtSymbol: boolean;
  excessiveSubdomains: boolean;
  lookalikeTarget: string | null;
  urlLength: number;
  httpsNote: string;
  threatIntel: {
    googleSafeBrowsing: {
      configured: boolean;
      checked: boolean;
      flagged: boolean;
      threats: string[];
      note: string;
    };
    virusTotal: {
      configured: boolean;
      checked: boolean;
      maliciousCount?: number;
      suspiciousCount?: number;
      note: string;
    };
  };
}

export interface EmailInspectionDetails {
  senderEmail: string;
  senderDomain: string;
  subject: string;
  isFreeWebmail: boolean;
  extractedLinks: string[];
  suspectedBrandImpersonation: string | null;
}

export interface PhoneUpiInspectionDetails {
  entityKind: 'phone' | 'upi' | 'payment_message';
  submittedValue: string;
  formatValid: boolean;
  parsedHandle?: string;
  pspProvider?: string;
  patternNotice: string;
}

export interface InvestigationReport {
  id: string;
  timestamp: string;
  type: InvestigationType;
  inputSummary: string;
  detectedLanguage: string;
  reportLanguage: LanguageCode;
  riskScore: number;
  riskClassification: RiskClassification;
  scamCategory: string;
  confidenceLevel: 'Low' | 'Moderate' | 'High';
  suspiciousPhrases: SuspiciousPhrase[];
  warningSigns: string[];
  scoreFactors: ScoreFactor[];
  explanation: string;
  evidence: string[];
  recommendedActions: string[];
  limitations: string;
  aiAnalysisAvailable: boolean;
  aiNotice?: string;
  urlDetails?: UrlInspectionDetails;
  emailDetails?: EmailInspectionDetails;
  phoneUpiDetails?: PhoneUpiInspectionDetails;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: LanguageCode;
  isError?: boolean;
}

export interface UserSettings {
  language: LanguageCode;
  reportLanguage: LanguageCode;
  autoDetectInputLanguage: boolean;
  followAppLanguageForReports: boolean;
  theme: 'dark' | 'light';
  binaryRainEnabled: boolean;
  binaryRainSpeed: 'slow' | 'normal' | 'fast';
  binaryRainIntensity: 'low' | 'medium' | 'high';
  binaryRainGlow: boolean;
  notificationsEnabled: boolean;
  reducedMotionOverride: boolean;
  saveHistoryLocally: boolean;
  maskSensitivePreview: boolean;
}
