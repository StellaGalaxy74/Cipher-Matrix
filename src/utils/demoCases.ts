import i18n from '../i18n';
import type { InvestigationReport, LanguageCode } from '../types/investigation';

interface DemoFactorCopy {
  factor: string;
  detail: string;
}

export function buildDemonstrationCases(reportLanguage: LanguageCode): InvestigationReport[] {
  const fixedT = i18n.getFixedT(reportLanguage);
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600_000).toISOString();

  const limitations = fixedT('demoCases.limitations');

  const c1Factors = fixedT('demoCases.c1.factors', { returnObjects: true }) as DemoFactorCopy[];
  const c2Factors = fixedT('demoCases.c2.factors', { returnObjects: true }) as DemoFactorCopy[];
  const c3Factors = fixedT('demoCases.c3.factors', { returnObjects: true }) as DemoFactorCopy[];
  const c4Factors = fixedT('demoCases.c4.factors', { returnObjects: true }) as DemoFactorCopy[];
  const c5Factors = fixedT('demoCases.c5.factors', { returnObjects: true }) as DemoFactorCopy[];
  const c6Factors = fixedT('demoCases.c6.factors', { returnObjects: true }) as DemoFactorCopy[];

  return [
    {
      id: 'DEMO-8901',
      timestamp: hoursAgo(2),
      type: 'message',
      inputSummary:
        'URGENT: Your bank KYC is suspended. Update PAN at http://sbi-kyc-update-alert.xyz/verify within 2 hours.',
      detectedLanguage: fixedT('demoCases.c1.detectedLanguage'),
      reportLanguage,
      riskScore: 91,
      riskClassification: 'CRITICAL',
      scamCategory: 'Smishing',
      confidenceLevel: 'High',
      suspiciousPhrases: [
        {
          phrase: 'suspended ... within 2 hours',
          explanation: fixedT('demoCases.c1.phrase1Exp'),
        },
        {
          phrase: 'sbi-kyc-update-alert.xyz',
          explanation: fixedT('demoCases.c1.phrase2Exp'),
        },
      ],
      warningSigns: fixedT('demoCases.c1.warnings', { returnObjects: true }) as string[],
      scoreFactors: [
        {
          factor: c1Factors[0]?.factor || 'Urgency & Account Threat',
          weight: 35,
          detail: c1Factors[0]?.detail || '',
        },
        {
          factor: c1Factors[1]?.factor || 'Brand Lookalike URL',
          weight: 40,
          detail: c1Factors[1]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c1.explanation'),
      evidence: fixedT('demoCases.c1.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c1.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
    },
    {
      id: 'DEMO-8902',
      timestamp: hoursAgo(9),
      type: 'qr',
      inputSummary: '[URL] https://sbi-kyc-verify-portal.xyz/login?ref=qr_alert',
      detectedLanguage: fixedT('demoCases.c2.detectedLanguage'),
      reportLanguage,
      riskScore: 86,
      riskClassification: 'HIGH RISK',
      scamCategory: 'QR Code Phishing',
      confidenceLevel: 'High',
      suspiciousPhrases: [
        {
          phrase: 'sbi-kyc-verify-portal.xyz',
          explanation: fixedT('demoCases.c2.phrase1Exp'),
        },
      ],
      warningSigns: fixedT('demoCases.c2.warnings', { returnObjects: true }) as string[],
      scoreFactors: [
        {
          factor: c2Factors[0]?.factor || 'Potential Brand Lookalike (sbi)',
          weight: 35,
          detail: c2Factors[0]?.detail || '',
        },
        {
          factor: c2Factors[1]?.factor || 'High-Abuse Top-Level Domain (.xyz)',
          weight: 20,
          detail: c2Factors[1]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c2.explanation'),
      evidence: fixedT('demoCases.c2.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c2.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
      qrDetails: {
        decodedContent: 'https://sbi-kyc-verify-portal.xyz/login?ref=qr_alert',
        contentType: 'URL',
        sourceMethod: 'sample',
        decodedUrl: 'https://sbi-kyc-verify-portal.xyz/login?ref=qr_alert',
        safetyNotice: fixedT('qrInvestigator.safetyNotice'),
      },
    },
    {
      id: 'DEMO-8903',
      timestamp: hoursAgo(22),
      type: 'url',
      inputSummary: 'http://198.51.100.44/netbanking/auth',
      detectedLanguage: fixedT('demoCases.c3.detectedLanguage'),
      reportLanguage,
      riskScore: 72,
      riskClassification: 'HIGH RISK',
      scamCategory: 'Phishing',
      confidenceLevel: 'High',
      suspiciousPhrases: [],
      warningSigns: fixedT('demoCases.c3.warnings', { returnObjects: true }) as string[],
      scoreFactors: [
        {
          factor: c3Factors[0]?.factor || 'Raw IP Host',
          weight: 45,
          detail: c3Factors[0]?.detail || '',
        },
        {
          factor: c3Factors[1]?.factor || 'No HTTPS',
          weight: 27,
          detail: c3Factors[1]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c3.explanation'),
      evidence: fixedT('demoCases.c3.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c3.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
    },
    {
      id: 'DEMO-8904',
      timestamp: hoursAgo(36),
      type: 'email',
      inputSummary: 'hr-onboarding@global-task-rewards.top — Telegram Daily Task Payout Offer',
      detectedLanguage: fixedT('demoCases.c4.detectedLanguage'),
      reportLanguage,
      riskScore: 58,
      riskClassification: 'SUSPICIOUS',
      scamCategory: 'Fake job scams',
      confidenceLevel: 'Moderate',
      suspiciousPhrases: [
        {
          phrase: 'Telegram daily task payout',
          explanation: fixedT('demoCases.c4.phrase1Exp'),
        },
      ],
      warningSigns: fixedT('demoCases.c4.warnings', { returnObjects: true }) as string[],
      scoreFactors: [
        {
          factor: c4Factors[0]?.factor || 'Task Scam Pattern',
          weight: 38,
          detail: c4Factors[0]?.detail || '',
        },
        {
          factor: c4Factors[1]?.factor || 'Suspicious TLD',
          weight: 20,
          detail: c4Factors[1]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c4.explanation'),
      evidence: fixedT('demoCases.c4.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c4.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
    },
    {
      id: 'DEMO-8905',
      timestamp: hoursAgo(49),
      type: 'message',
      inputSummary:
        'ಭಾರತ ಸರ್ಕಾರದ ಉದ್ಯೋಗ ಮಾಹಿತಿ: ದಯವಿಟ್ಟು ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಮಾತ್ರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      detectedLanguage: fixedT('demoCases.c5.detectedLanguage'),
      reportLanguage,
      riskScore: 34,
      riskClassification: 'MODERATE RISK',
      scamCategory: 'Social media impersonation',
      confidenceLevel: 'Moderate',
      suspiciousPhrases: [],
      warningSigns: fixedT('demoCases.c5.warnings', { returnObjects: true }) as string[],
      scoreFactors: [
        {
          factor: c5Factors[0]?.factor || 'Forwarded Notice Ambiguity',
          weight: 34,
          detail: c5Factors[0]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c5.explanation'),
      evidence: fixedT('demoCases.c5.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c5.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
    },
    {
      id: 'DEMO-8906',
      timestamp: hoursAgo(68),
      type: 'url',
      inputSummary: 'https://cybercrime.gov.in/',
      detectedLanguage: fixedT('demoCases.c6.detectedLanguage'),
      reportLanguage,
      riskScore: 4,
      riskClassification: 'LOW RISK',
      scamCategory: 'Legitimate / Low Threat',
      confidenceLevel: 'High',
      suspiciousPhrases: [],
      warningSigns: [],
      scoreFactors: [
        {
          factor: c6Factors[0]?.factor || 'Official Government TLD',
          weight: 4,
          detail: c6Factors[0]?.detail || '',
        },
      ],
      explanation: fixedT('demoCases.c6.explanation'),
      evidence: fixedT('demoCases.c6.evidence', { returnObjects: true }) as string[],
      recommendedActions: fixedT('demoCases.c6.actions', { returnObjects: true }) as string[],
      limitations,
      aiAnalysisAvailable: false,
      isDemo: true,
    },
  ];
}
