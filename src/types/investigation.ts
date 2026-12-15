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

export type InvestigationType = 'message' | 'url' | 'email' | 'phone' | 'qr';

export type QrContentType =
  | 'URL'
  | 'UPI Payment URI'
  | 'Payment Link'
  | 'Contact Details'
  | 'Wi-Fi Credentials'
  | 'Communication Action'
  | 'Plain Text';

export type RiskClassification =
  | 'LOW RISK'
  | 'MODERATE RISK'
  | 'SUSPICIOUS'
  | 'HIGH RISK'
  | 'CRITICAL';

export type UnifiedThreatLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type AiProviderName = 'groq' | 'sambanova' | 'openrouter' | 'cloudflare';

export interface UnifiedAiResponse {
  status: 'success';
  provider: AiProviderName;
  model?: string;
  threat_level: UnifiedThreatLevel;
  confidence: number;
  summary: string;
  findings: string[];
  evidence: string[];
  recommendations: string[];
  language: string;
}

export const SCAM_CATEGORIES = [
  'Phishing',
  'Smishing',
  'Vishing',
  'QR Code Phishing',
  'Payment Fraud',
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

export type ThreatIntelCheckStatus =
  | 'flagged'
  | 'clean'
  | 'unavailable'
  | 'not_configured'
  | 'skipped';

export interface UrlhausResult {
  configured: boolean;
  checked: boolean;
  status: ThreatIntelCheckStatus;
  flagged: boolean;
  threat?: string;
  urlStatus?: string;
  reference?: string;
  note: string;
}

export interface AbuseIpDbResult {
  configured: boolean;
  checked: boolean;
  status: ThreatIntelCheckStatus;
  applicable: boolean;
  flagged: boolean;
  abuseConfidenceScore?: number;
  totalReports?: number;
  isp?: string;
  countryCode?: string;
  note: string;
}

export interface AlienVaultOtxResult {
  configured: boolean;
  checked: boolean;
  status: ThreatIntelCheckStatus;
  flagged: boolean;
  pulseCount?: number;
  note: string;
}

export interface OpenPhishResult {
  configured: boolean;
  checked: boolean;
  status: ThreatIntelCheckStatus;
  flagged: boolean;
  note: string;
}

export interface VirusTotalResult {
  configured: boolean;
  checked: boolean;
  status: ThreatIntelCheckStatus;
  flagged: boolean;
  maliciousCount?: number;
  suspiciousCount?: number;
  note: string;
}

export interface ThreatIntelBundle {
  urlhaus: UrlhausResult;
  abuseIpDb: AbuseIpDbResult;
  alienVaultOtx: AlienVaultOtxResult;
  openPhish: OpenPhishResult;
  virusTotal: VirusTotalResult;
  // Optional legacy field for backwards compatibility with older saved localStorage reports
  googleSafeBrowsing?: {
    configured: boolean;
    checked: boolean;
    flagged: boolean;
    threats: string[];
    note: string;
  };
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
  threatIntel: ThreatIntelBundle;
}

export interface EmailInspectionDetails {
  senderEmail: string;
  senderDomain: string;
  subject: string;
  isFreeWebmail: boolean;
  extractedLinks: string[];
  suspectedBrandImpersonation: string | null;
}

export interface PhoneInspectionDetails {
  entityKind: 'phone' | 'call_context';
  submittedValue: string;
  formatValid: boolean;
  patternNotice: string;
}

export interface QrInspectionDetails {
  decodedContent: string;
  contentType: QrContentType;
  sourceMethod: 'upload' | 'camera' | 'sample';
  decodedUrl?: string;
  paymentUri?: {
    scheme: string;
    payeeAddress?: string;
    payeeName?: string;
    amount?: string;
    currency?: string;
    note?: string;
  };
  wifiDetails?: {
    ssid?: string;
    encryption?: string;
    hidden?: boolean;
  };
  contactSummary?: string;
  urlDetails?: UrlInspectionDetails;
  safetyNotice: string;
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
  aiProvider?: AiProviderName | string;
  aiModel?: string;
  unifiedAi?: UnifiedAiResponse;
  aiNotice?: string;
  isDemo?: boolean;
  urlDetails?: UrlInspectionDetails;
  emailDetails?: EmailInspectionDetails;
  phoneDetails?: PhoneInspectionDetails;
  qrDetails?: QrInspectionDetails;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: LanguageCode;
  provider?: AiProviderName | string;
  isError?: boolean;
}

export interface UserSettings {
  language: LanguageCode;
  reportLanguage: LanguageCode;
  autoDetectInputLanguage: boolean;
  followAppLanguageForReports: boolean;
  theme: 'dark' | 'light';
  binaryRainSpeed: 'slow' | 'normal' | 'fast';
  binaryRainIntensity: 'low' | 'medium' | 'high';
  binaryRainGlow: boolean;
  notificationsEnabled: boolean;
  saveHistoryLocally: boolean;
  maskSensitivePreview: boolean;
}

export interface SystemHealthStatus {
  checked: boolean;
  backendOnline: boolean;
  aiConfigured: boolean;
  configuredProviders: AiProviderName[];
  openPhish: boolean;
  urlhaus: boolean;
  abuseIpDb: boolean;
  alienVaultOtx: boolean;
  virusTotal: boolean;
  error?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'critical';
  timestamp: string;
  read: boolean;
  reportId?: string;
}
