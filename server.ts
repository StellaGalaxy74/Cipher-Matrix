import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import type {
  InvestigationReport,
  LanguageCode,
  ScoreFactor,
  ThreatIntelBundle,
} from './src/types/investigation.ts';
import {
  classifyRiskScore,
  inspectUrlStructure,
  runEmailHeuristics,
  runMessageHeuristics,
  runPhoneHeuristics,
  runQrHeuristics,
} from './server/riskEngine.ts';
import {
  analyzeWithAiProviders,
  askCyberGuardAI,
  getConfiguredAiProviders,
  isAiConfigured,
  LANGUAGE_NAMES,
} from './server/aiProviderManager.ts';
import {
  getThreatIntelHealth,
  runThreatIntelligenceChecks,
} from './server/threatIntelService.ts';
import {
  formatTemplate,
  getServerCopy,
  localizeScoreFactors,
  translateQrContentTypeServer,
} from './server/localizedFallback.ts';

dotenv.config();

const VALID_LANGUAGES = new Set<LanguageCode>([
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

function normalizeLanguage(lang: unknown): LanguageCode {
  if (typeof lang === 'string' && VALID_LANGUAGES.has(lang as LanguageCode)) {
    return lang as LanguageCode;
  }
  return 'en';
}

function makeInvestigationId(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const ts = Date.now().toString().slice(-4);
  return `INV-${ts}-${rand}`;
}

function sanitizeSummary(text: string, max = 140): string {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  return cleaned.length > max ? `${cleaned.slice(0, max - 3)}...` : cleaned;
}

// Lightweight sliding-window rate limiter per IP
const rateBuckets = new Map<string, number[]>();
function rateLimiter(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 40;
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    const lang = normalizeLanguage(req.body?.reportLanguage || req.body?.language);
    res.status(429).json({
      error: getServerCopy(lang).errors.rateLimit,
    });
    return;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  next();
}

function evaluateThreatIntelBundle(threatIntel: ThreatIntelBundle): {
  extraScore: number;
  extraFactors: ScoreFactor[];
  aiSignals: string[];
} {
  let extraScore = 0;
  const extraFactors: ScoreFactor[] = [];
  const aiSignals: string[] = [];

  if (threatIntel.openPhish.flagged) {
    extraScore += 42;
    extraFactors.push({
      factor: 'OpenPhish Phishing Feed Match',
      weight: 42,
      detail: threatIntel.openPhish.note,
    });
  }
  aiSignals.push(`OpenPhish [${threatIntel.openPhish.status}]: ${threatIntel.openPhish.note}`);

  if (threatIntel.urlhaus.flagged) {
    extraScore += 40;
    extraFactors.push({
      factor: 'URLhaus Malware Database Match',
      weight: 40,
      detail: threatIntel.urlhaus.note,
    });
  }
  aiSignals.push(`URLhaus [${threatIntel.urlhaus.status}]: ${threatIntel.urlhaus.note}`);

  if (threatIntel.abuseIpDb.flagged) {
    extraScore += 35;
    extraFactors.push({
      factor: 'AbuseIPDB IP Reputation Match',
      weight: 35,
      detail: threatIntel.abuseIpDb.note,
    });
  }
  aiSignals.push(`AbuseIPDB [${threatIntel.abuseIpDb.status}]: ${threatIntel.abuseIpDb.note}`);

  if (threatIntel.alienVaultOtx.flagged) {
    extraScore += 28;
    extraFactors.push({
      factor: 'AlienVault OTX Threat Pulse Match',
      weight: 28,
      detail: threatIntel.alienVaultOtx.note,
    });
  }
  aiSignals.push(`AlienVault OTX [${threatIntel.alienVaultOtx.status}]: ${threatIntel.alienVaultOtx.note}`);

  if (threatIntel.virusTotal.flagged || (threatIntel.virusTotal.maliciousCount ?? 0) > 0) {
    extraScore += 35;
    extraFactors.push({
      factor: 'VirusTotal Malicious Detections',
      weight: 35,
      detail: threatIntel.virusTotal.note,
    });
  }
  aiSignals.push(`VirusTotal [${threatIntel.virusTotal.status}]: ${threatIntel.virusTotal.note}`);

  return { extraScore, extraFactors, aiSignals };
}

function combineHybridScore(params: {
  heuristicScore: number;
  heuristicFactors: ScoreFactor[];
  aiScore?: number;
  reportLanguage: LanguageCode;
}): { finalScore: number; factors: ScoreFactor[] } {
  const factors = [...params.heuristicFactors];
  if (typeof params.aiScore === 'number') {
    const finalScore = Math.max(
      0,
      Math.min(100, Math.round(params.heuristicScore * 0.4 + params.aiScore * 0.6))
    );
    factors.push({
      factor: 'AI Contextual Risk Assessment',
      weight: Math.round(params.aiScore * 0.6),
      detail: `Contextual language & social-engineering assessment contributed ${params.aiScore}/100 (60% hybrid weight).`,
    });
    return {
      finalScore,
      factors: localizeScoreFactors(factors, params.reportLanguage),
    };
  }
  return {
    finalScore: Math.max(0, Math.min(100, Math.round(params.heuristicScore))),
    factors: localizeScoreFactors(factors, params.reportLanguage),
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '200kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: isAiConfigured(),
      configuredProviders: getConfiguredAiProviders(),
      threatIntel: getThreatIntelHealth(),
      supportedLanguages: Object.keys(LANGUAGE_NAMES),
    });
  });

  app.post('/api/investigate/message', rateLimiter, async (req, res) => {
    const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;
    const copy = getServerCopy(reportLanguage);

    if (!content || content.length < 4 || content.length > 8000) {
      res.status(400).json({ error: copy.errors.invalidMessage });
      return;
    }

    const heuristics = runMessageHeuristics(content);
    const aiResult = await analyzeWithAiProviders({
      investigationType: 'message',
      untrustedContent: content,
      heuristicSignals: heuristics.matchedSignals,
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore: heuristics.heuristicScore,
      heuristicFactors: heuristics.factors,
      aiScore: aiResult.data?.aiRiskScore,
      reportLanguage,
    });

    const localizedHeuristicFactors = localizeScoreFactors(heuristics.factors, reportLanguage);

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'message',
      inputSummary: sanitizeSummary(content),
      detectedLanguage: aiResult.data?.detectedLanguage || copy.detectedLangs.autoPattern,
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory: aiResult.data?.scamCategory || heuristics.suspectedCategory,
      confidenceLevel: aiResult.data?.confidenceLevel || (heuristics.factors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : localizedHeuristicFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation: aiResult.data?.explanation || copy.fallbacks.messageExplanation,
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : localizedHeuristicFactors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : copy.fallbacks.messageActions,
      limitations: aiResult.data?.limitations || copy.fallbacks.messageLimitations,
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiProvider: aiResult.data?.unifiedAi.provider,
      aiModel: aiResult.data?.unifiedAi.model,
      unifiedAi: aiResult.data?.unifiedAi,
      aiNotice: aiResult.error,
    };

    res.json(report);
  });

  app.post('/api/investigate/url', rateLimiter, async (req, res) => {
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;
    const copy = getServerCopy(reportLanguage);

    if (!rawUrl || rawUrl.length < 4 || rawUrl.length > 2048) {
      res.status(400).json({ error: copy.errors.invalidUrl });
      return;
    }

    const structural = inspectUrlStructure(rawUrl);
    const threatIntel = await runThreatIntelligenceChecks({
      url: structural.details.normalizedUrl,
      hostname: structural.details.hostname,
      isIpAddress: structural.details.isIpAddress,
      lang: reportLanguage,
    });

    const evaluatedIntel = evaluateThreatIntelBundle(threatIntel);
    const extraFactors = [...structural.factors, ...evaluatedIntel.extraFactors];
    const heuristicScore = Math.min(95, structural.heuristicScore + evaluatedIntel.extraScore);
    const signalSummary = extraFactors.map((f) => `${f.factor}: ${f.detail}`);

    const aiResult = await analyzeWithAiProviders({
      investigationType: 'url',
      untrustedContent: `Submitted URL: ${rawUrl}\nNormalized Host: ${structural.details.hostname}\nHTTPS: ${structural.details.isHttps}\nTLD: .${structural.details.tld}\nShortener: ${structural.details.isShortener}\nIP Address Host: ${structural.details.isIpAddress}\nLookalike Target: ${structural.details.lookalikeTarget ?? 'None'}`,
      heuristicSignals: signalSummary,
      threatIntelSignals: evaluatedIntel.aiSignals,
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore,
      heuristicFactors: extraFactors,
      aiScore: aiResult.data?.aiRiskScore,
      reportLanguage,
    });

    const localizedExtraFactors = localizeScoreFactors(extraFactors, reportLanguage);

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'url',
      inputSummary: sanitizeSummary(rawUrl),
      detectedLanguage: aiResult.data?.detectedLanguage || copy.detectedLangs.urlTechnical,
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory:
        aiResult.data?.scamCategory ||
        (finalScore >= 20 ? 'Phishing' : 'Legitimate / Low Threat'),
      confidenceLevel: aiResult.data?.confidenceLevel || (extraFactors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : localizedExtraFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation: aiResult.data?.explanation || copy.fallbacks.urlExplanation,
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : localizedExtraFactors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : copy.fallbacks.urlActions,
      limitations: aiResult.data?.limitations || copy.fallbacks.urlLimitations,
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiProvider: aiResult.data?.unifiedAi.provider,
      aiModel: aiResult.data?.unifiedAi.model,
      unifiedAi: aiResult.data?.unifiedAi,
      aiNotice: aiResult.error,
      urlDetails: {
        ...structural.details,
        httpsNote:
          structural.details.protocol === 'invalid'
            ? copy.notices.malformedHttpsNote
            : copy.notices.httpsNote,
        threatIntel,
      },
    };

    res.json(report);
  });

  app.post('/api/investigate/email', rateLimiter, async (req, res) => {
    const senderEmail = typeof req.body?.senderEmail === 'string' ? req.body.senderEmail.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const body = typeof req.body?.body === 'string' ? req.body.body.trim() : '';
    const linksText = typeof req.body?.linksText === 'string' ? req.body.linksText.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;
    const copy = getServerCopy(reportLanguage);

    if (!senderEmail && !subject && !body) {
      res.status(400).json({ error: copy.errors.invalidEmail });
      return;
    }

    const emailHeuristics = runEmailHeuristics({ senderEmail, subject, body, linksText });
    const structuredContent = `Sender Email: ${senderEmail}\nSubject: ${subject}\nBody:\n${body}\nLinks:\n${linksText}`;

    const aiResult = await analyzeWithAiProviders({
      investigationType: 'email',
      untrustedContent: structuredContent.slice(0, 8000),
      heuristicSignals: emailHeuristics.factors.map((f) => f.factor),
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore: emailHeuristics.heuristicScore,
      heuristicFactors: emailHeuristics.factors,
      aiScore: aiResult.data?.aiRiskScore,
      reportLanguage,
    });

    const localizedEmailFactors = localizeScoreFactors(emailHeuristics.factors, reportLanguage);

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'email',
      inputSummary: sanitizeSummary(`${senderEmail ? `[${senderEmail}] ` : ''}${subject || body}`),
      detectedLanguage: aiResult.data?.detectedLanguage || copy.detectedLangs.autoPattern,
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory:
        aiResult.data?.scamCategory ||
        (finalScore >= 20 ? 'Phishing' : 'Legitimate / Low Threat'),
      confidenceLevel: aiResult.data?.confidenceLevel || (factors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : localizedEmailFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation: aiResult.data?.explanation || copy.fallbacks.emailExplanation,
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : localizedEmailFactors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : copy.fallbacks.emailActions,
      limitations: aiResult.data?.limitations || copy.fallbacks.emailLimitations,
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiProvider: aiResult.data?.unifiedAi.provider,
      aiModel: aiResult.data?.unifiedAi.model,
      unifiedAi: aiResult.data?.unifiedAi,
      aiNotice: aiResult.error,
      emailDetails: emailHeuristics.details,
    };

    res.json(report);
  });

  app.post('/api/investigate/phone', rateLimiter, async (req, res) => {
    const phoneNumber = typeof req.body?.phoneNumber === 'string' ? req.body.phoneNumber.trim() : '';
    const contextText = typeof req.body?.contextText === 'string' ? req.body.contextText.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;
    const copy = getServerCopy(reportLanguage);

    if (!phoneNumber || phoneNumber.length < 3 || phoneNumber.length > 3000) {
      res.status(400).json({ error: copy.errors.invalidPhone });
      return;
    }

    const heuristics = runPhoneHeuristics({ phoneNumber, contextText });
    const structuredContent = `Submitted Phone / Context: ${phoneNumber}\nAdditional Context: ${contextText}\nEntity Type: ${heuristics.details.entityKind}\nFormat Valid: ${heuristics.details.formatValid}`;

    const aiResult = await analyzeWithAiProviders({
      investigationType: 'phone',
      untrustedContent: structuredContent,
      heuristicSignals: heuristics.factors.map((f) => f.factor),
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore: heuristics.heuristicScore,
      heuristicFactors: heuristics.factors,
      aiScore: aiResult.data?.aiRiskScore,
      reportLanguage,
    });

    const localizedPhoneFactors = localizeScoreFactors(heuristics.factors, reportLanguage);

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'phone',
      inputSummary: sanitizeSummary(phoneNumber),
      detectedLanguage: aiResult.data?.detectedLanguage || copy.detectedLangs.autoPattern,
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory:
        aiResult.data?.scamCategory ||
        (finalScore >= 20 ? 'Vishing' : 'Legitimate / Low Threat'),
      confidenceLevel: aiResult.data?.confidenceLevel || (factors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : localizedPhoneFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation: aiResult.data?.explanation || copy.fallbacks.phoneExplanation,
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : localizedPhoneFactors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : copy.fallbacks.phoneActions,
      limitations: aiResult.data?.limitations || copy.fallbacks.phoneLimitations,
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiProvider: aiResult.data?.unifiedAi.provider,
      aiModel: aiResult.data?.unifiedAi.model,
      unifiedAi: aiResult.data?.unifiedAi,
      aiNotice: aiResult.error,
      phoneDetails: {
        ...heuristics.details,
        patternNotice: copy.notices.phonePatternNotice,
      },
    };

    res.json(report);
  });

  app.post('/api/investigate/qr', rateLimiter, async (req, res) => {
    const decodedContent =
      typeof req.body?.decodedContent === 'string' ? req.body.decodedContent.trim() : '';
    const sourceRaw = req.body?.sourceMethod;
    const sourceMethod: 'upload' | 'camera' | 'sample' =
      sourceRaw === 'camera' || sourceRaw === 'sample' ? sourceRaw : 'upload';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;
    const copy = getServerCopy(reportLanguage);

    if (!decodedContent || decodedContent.length < 2 || decodedContent.length > 4000) {
      res.status(400).json({ error: copy.errors.invalidQr });
      return;
    }

    const heuristics = runQrHeuristics(decodedContent, sourceMethod);
    const extraFactors = [...heuristics.factors];
    let combinedHeuristicScore = heuristics.heuristicScore;
    let attachedUrlDetails: InvestigationReport['urlDetails'];

    let qrIntelSignals: string[] = [];

    if (heuristics.decodedUrl) {
      const urlStruct = inspectUrlStructure(heuristics.decodedUrl);
      const threatIntel = await runThreatIntelligenceChecks({
        url: urlStruct.details.normalizedUrl,
        hostname: urlStruct.details.hostname,
        isIpAddress: urlStruct.details.isIpAddress,
        lang: reportLanguage,
      });
      attachedUrlDetails = {
        ...urlStruct.details,
        httpsNote:
          urlStruct.details.protocol === 'invalid'
            ? copy.notices.malformedHttpsNote
            : copy.notices.httpsNote,
        threatIntel,
      };
      const evaluatedIntel = evaluateThreatIntelBundle(threatIntel);
      combinedHeuristicScore = Math.min(95, combinedHeuristicScore + evaluatedIntel.extraScore);
      extraFactors.push(...evaluatedIntel.extraFactors);
      qrIntelSignals = evaluatedIntel.aiSignals;
    }

    const structuredContent = [
      `QR Source Method: ${sourceMethod}`,
      `Detected QR Content Type: ${heuristics.details.contentType}`,
      `Decoded QR Payload: ${decodedContent}`,
      heuristics.decodedUrl ? `Extracted URL: ${heuristics.decodedUrl}` : '',
      heuristics.details.paymentUri
        ? `Parsed Payment URI: scheme=${heuristics.details.paymentUri.scheme}, payee=${heuristics.details.paymentUri.payeeAddress ?? 'n/a'}, name=${heuristics.details.paymentUri.payeeName ?? 'n/a'}, amount=${heuristics.details.paymentUri.amount ?? 'n/a'}, note=${heuristics.details.paymentUri.note ?? 'n/a'}`
        : '',
      heuristics.details.wifiDetails
        ? `Parsed Wi-Fi: SSID=${heuristics.details.wifiDetails.ssid ?? 'n/a'}, encryption=${heuristics.details.wifiDetails.encryption ?? 'n/a'}`
        : '',
      heuristics.details.contactSummary
        ? `Parsed Contact: ${heuristics.details.contactSummary}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    const aiResult = await analyzeWithAiProviders({
      investigationType: 'qr',
      untrustedContent: structuredContent.slice(0, 8000),
      heuristicSignals: extraFactors.map((f) => `${f.factor}: ${f.detail}`),
      threatIntelSignals: qrIntelSignals,
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore: combinedHeuristicScore,
      heuristicFactors: extraFactors,
      aiScore: aiResult.data?.aiRiskScore,
      reportLanguage,
    });

    const localizedExtraFactors = localizeScoreFactors(extraFactors, reportLanguage);
    const localizedQrType = translateQrContentTypeServer(heuristics.details.contentType, reportLanguage);

    const fallbackCategory =
      finalScore >= 20
        ? heuristics.suspectedCategory !== 'Legitimate / Low Threat'
          ? heuristics.suspectedCategory
          : 'QR Code Phishing'
        : 'Legitimate / Low Threat';

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'qr',
      inputSummary: sanitizeSummary(`[${heuristics.details.contentType}] ${decodedContent}`),
      detectedLanguage: aiResult.data?.detectedLanguage || copy.detectedLangs.qrTechnical,
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory: aiResult.data?.scamCategory || fallbackCategory,
      confidenceLevel: aiResult.data?.confidenceLevel || (extraFactors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : localizedExtraFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation:
        aiResult.data?.explanation ||
        formatTemplate(
          extraFactors.length > 0
            ? copy.fallbacks.qrExplanationWithFactors
            : copy.fallbacks.qrExplanationClean,
          { type: localizedQrType }
        ),
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : localizedExtraFactors.length > 0
            ? localizedExtraFactors.map((f) => f.detail)
            : [formatTemplate(copy.fallbacks.qrDetectedTypeEvidence, { type: localizedQrType })],
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : copy.fallbacks.qrActions,
      limitations: aiResult.data?.limitations || copy.fallbacks.qrLimitations,
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiProvider: aiResult.data?.unifiedAi.provider,
      aiModel: aiResult.data?.unifiedAi.model,
      unifiedAi: aiResult.data?.unifiedAi,
      aiNotice: aiResult.error,
      qrDetails: {
        ...heuristics.details,
        safetyNotice: copy.notices.qrSafetyNotice,
        urlDetails: attachedUrlDetails,
      },
    };

    res.json(report);
  });

  app.post('/api/cyberguard/chat', rateLimiter, async (req, res) => {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const language = normalizeLanguage(req.body?.language);
    const copy = getServerCopy(language);
    const history = Array.isArray(req.body?.history)
      ? req.body.history
          .filter(
            (h: unknown): h is { role: 'user' | 'assistant'; content: string } =>
              typeof h === 'object' &&
              h !== null &&
              ((h as { role?: string }).role === 'user' || (h as { role?: string }).role === 'assistant') &&
              typeof (h as { content?: unknown }).content === 'string'
          )
          .slice(-10)
      : [];

    if (!message || message.length > 4000) {
      res.status(400).json({ error: copy.errors.invalidChat });
      return;
    }

    const result = await askCyberGuardAI({ message, history, language });
    if (result.error) {
      res.status(result.status || 500).json({ error: result.error });
      return;
    }

    res.json({
      reply: result.reply,
      provider: result.provider,
      model: result.model,
      language,
      timestamp: new Date().toISOString(),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`CIPHER MATRIX server listening on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
