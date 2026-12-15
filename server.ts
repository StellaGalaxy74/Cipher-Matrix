import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import type {
  InvestigationReport,
  LanguageCode,
  ScoreFactor,
} from './src/types/investigation.ts';
import {
  classifyRiskScore,
  inspectUrlStructure,
  runEmailHeuristics,
  runMessageHeuristics,
  runPhoneUpiHeuristics,
} from './server/riskEngine.ts';
import {
  analyzeWithGemini,
  askCyberGuardAI,
  isGeminiConfigured,
  LANGUAGE_NAMES,
} from './server/geminiService.ts';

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
    res.status(429).json({
      error: 'Too many investigation requests. Please wait a minute before trying again.',
    });
    return;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  next();
}

async function checkOptionalThreatIntel(urlToCheck: string) {
  const gsbKey = process.env.GOOGLE_SAFE_BROWSING_API_KEY;
  const vtKey = process.env.VIRUSTOTAL_API_KEY;

  const googleSafeBrowsing = {
    configured: Boolean(gsbKey),
    checked: false,
    flagged: false,
    threats: [] as string[],
    note: gsbKey
      ? 'Google Safe Browsing lookup executed.'
      : 'Optional GOOGLE_SAFE_BROWSING_API_KEY not configured; structural heuristics applied.',
  };

  if (gsbKey) {
    try {
      const resp = await fetch(
        `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(gsbKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            client: { clientId: 'cipher-matrix', clientVersion: '1.0.0' },
            threatInfo: {
              threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
              platformTypes: ['ANY_PLATFORM'],
              threatEntryTypes: ['URL'],
              threatEntries: [{ url: urlToCheck }],
            },
          }),
          signal: AbortSignal.timeout(5000),
        }
      );
      if (resp.ok) {
        const data = (await resp.json()) as { matches?: Array<{ threatType?: string }> };
        googleSafeBrowsing.checked = true;
        if (Array.isArray(data.matches) && data.matches.length > 0) {
          googleSafeBrowsing.flagged = true;
          googleSafeBrowsing.threats = data.matches
            .map((m) => m.threatType || 'THREAT')
            .filter(Boolean);
          googleSafeBrowsing.note = 'Flagged by Google Safe Browsing.';
        } else {
          googleSafeBrowsing.note = 'No match returned by Google Safe Browsing (not a guarantee of safety).';
        }
      } else {
        googleSafeBrowsing.note = `Google Safe Browsing lookup returned HTTP ${resp.status}.`;
      }
    } catch {
      googleSafeBrowsing.note = 'Google Safe Browsing lookup timed out or failed.';
    }
  }

  const virusTotal = {
    configured: Boolean(vtKey),
    checked: false,
    maliciousCount: undefined as number | undefined,
    suspiciousCount: undefined as number | undefined,
    note: vtKey
      ? 'VirusTotal lookup executed.'
      : 'Optional VIRUSTOTAL_API_KEY not configured; structural heuristics applied.',
  };

  if (vtKey) {
    try {
      const urlId = Buffer.from(urlToCheck).toString('base64url');
      const resp = await fetch(`https://www.virustotal.com/api/v3/urls/${urlId}`, {
        headers: { 'x-apikey': vtKey },
        signal: AbortSignal.timeout(5000),
      });
      if (resp.ok) {
        const data = (await resp.json()) as {
          data?: { attributes?: { last_analysis_stats?: { malicious?: number; suspicious?: number } } };
        };
        const stats = data.data?.attributes?.last_analysis_stats;
        virusTotal.checked = true;
        virusTotal.maliciousCount = stats?.malicious ?? 0;
        virusTotal.suspiciousCount = stats?.suspicious ?? 0;
        virusTotal.note = `VirusTotal report: ${virusTotal.maliciousCount} malicious, ${virusTotal.suspiciousCount} suspicious detections.`;
      } else {
        virusTotal.note = `VirusTotal lookup returned HTTP ${resp.status}.`;
      }
    } catch {
      virusTotal.note = 'VirusTotal lookup timed out or failed.';
    }
  }

  return { googleSafeBrowsing, virusTotal };
}

function combineHybridScore(params: {
  heuristicScore: number;
  heuristicFactors: ScoreFactor[];
  aiScore?: number;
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
    return { finalScore, factors };
  }
  return {
    finalScore: Math.max(0, Math.min(100, Math.round(params.heuristicScore))),
    factors,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '200kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: isGeminiConfigured(),
      threatIntel: {
        googleSafeBrowsing: Boolean(process.env.GOOGLE_SAFE_BROWSING_API_KEY),
        virusTotal: Boolean(process.env.VIRUSTOTAL_API_KEY),
      },
      supportedLanguages: Object.keys(LANGUAGE_NAMES),
    });
  });

  app.post('/api/investigate/message', rateLimiter, async (req, res) => {
    const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;

    if (!content || content.length < 4 || content.length > 8000) {
      res.status(400).json({ error: 'Please provide a message between 4 and 8000 characters.' });
      return;
    }

    const heuristics = runMessageHeuristics(content);
    const aiResult = await analyzeWithGemini({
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
    });

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'message',
      inputSummary: sanitizeSummary(content),
      detectedLanguage: aiResult.data?.detectedLanguage || 'Auto-detected via pattern rules',
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory: aiResult.data?.scamCategory || heuristics.suspectedCategory,
      confidenceLevel: aiResult.data?.confidenceLevel || (heuristics.factors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : heuristics.factors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation:
        aiResult.data?.explanation ||
        'Rule-based heuristic scan completed. Configure GEMINI_API_KEY for full multilingual AI contextual explanation.',
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : heuristics.factors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : [
              'Do not click unverified links or share OTPs, PINs, or passwords.',
              'Independently verify claims through the official organization website or app.',
            ],
      limitations:
        aiResult.data?.limitations ||
        'This score is a heuristic assessment combining pattern matching and AI analysis, not a statistically validated probability.',
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiNotice: aiResult.error,
    };

    res.json(report);
  });

  app.post('/api/investigate/url', rateLimiter, async (req, res) => {
    const rawUrl = typeof req.body?.url === 'string' ? req.body.url.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;

    if (!rawUrl || rawUrl.length < 4 || rawUrl.length > 2048) {
      res.status(400).json({ error: 'Please enter a valid URL (4 to 2048 characters).' });
      return;
    }

    const structural = inspectUrlStructure(rawUrl);
    const threatIntel = await checkOptionalThreatIntel(structural.details.normalizedUrl);

    let extraIntelScore = 0;
    const extraFactors = [...structural.factors];
    if (threatIntel.googleSafeBrowsing.flagged) {
      extraIntelScore += 40;
      extraFactors.push({
        factor: 'Google Safe Browsing Match',
        weight: 40,
        detail: `Flagged for: ${threatIntel.googleSafeBrowsing.threats.join(', ')}`,
      });
    }
    if ((threatIntel.virusTotal.maliciousCount ?? 0) > 0) {
      extraIntelScore += 35;
      extraFactors.push({
        factor: 'VirusTotal Malicious Detections',
        weight: 35,
        detail: threatIntel.virusTotal.note,
      });
    }

    const heuristicScore = Math.min(95, structural.heuristicScore + extraIntelScore);
    const signalSummary = extraFactors.map((f) => `${f.factor}: ${f.detail}`);

    const aiResult = await analyzeWithGemini({
      investigationType: 'url',
      untrustedContent: `Submitted URL: ${rawUrl}\nNormalized Host: ${structural.details.hostname}\nHTTPS: ${structural.details.isHttps}\nTLD: .${structural.details.tld}\nShortener: ${structural.details.isShortener}\nIP Address Host: ${structural.details.isIpAddress}\nLookalike Target: ${structural.details.lookalikeTarget ?? 'None'}`,
      heuristicSignals: signalSummary,
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore,
      heuristicFactors: extraFactors,
      aiScore: aiResult.data?.aiRiskScore,
    });

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'url',
      inputSummary: sanitizeSummary(rawUrl),
      detectedLanguage: aiResult.data?.detectedLanguage || 'URL / Technical',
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
          : extraFactors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation:
        aiResult.data?.explanation ||
        'URL structural inspection completed. Note that HTTPS encryption alone never guarantees a website is safe.',
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : extraFactors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : [
              'Do not open suspicious URLs or enter credentials on unverified domains.',
              'Type official bank or government URLs manually rather than clicking message links.',
            ],
      limitations:
        aiResult.data?.limitations ||
        'This tool inspects URL structure safely without automatically visiting or executing the target webpage. Scores are heuristic assessments.',
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiNotice: aiResult.error,
      urlDetails: {
        ...structural.details,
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

    if (!senderEmail && !subject && !body) {
      res.status(400).json({ error: 'Please provide sender email, subject, or email body to analyze.' });
      return;
    }

    const emailHeuristics = runEmailHeuristics({ senderEmail, subject, body, linksText });
    const structuredContent = `Sender Email: ${senderEmail}\nSubject: ${subject}\nBody:\n${body}\nLinks:\n${linksText}`;

    const aiResult = await analyzeWithGemini({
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
    });

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'email',
      inputSummary: sanitizeSummary(`${senderEmail ? `[${senderEmail}] ` : ''}${subject || body}`),
      detectedLanguage: aiResult.data?.detectedLanguage || 'Auto-detected via pattern rules',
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
          : emailHeuristics.factors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation:
        aiResult.data?.explanation ||
        'Email structural and keyword heuristics completed. Verify sender domain authenticity before replying or clicking links.',
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : emailHeuristics.factors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : [
              'Inspect the actual sender domain rather than the display name.',
              'Never download unexpected attachments or reset passwords from emailed links.',
            ],
      limitations:
        aiResult.data?.limitations ||
        'Email header SPF/DKIM/DMARC records are not directly queried from raw mail servers here; scores are heuristic assessments.',
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiNotice: aiResult.error,
      emailDetails: emailHeuristics.details,
    };

    res.json(report);
  });

  app.post('/api/investigate/phone-upi', rateLimiter, async (req, res) => {
    const input = typeof req.body?.input === 'string' ? req.body.input.trim() : '';
    const contextText = typeof req.body?.contextText === 'string' ? req.body.contextText.trim() : '';
    const reportLanguage = normalizeLanguage(req.body?.reportLanguage);
    const autoDetectInputLanguage = req.body?.autoDetectInputLanguage !== false;

    if (!input || input.length < 3 || input.length > 3000) {
      res.status(400).json({ error: 'Please enter a phone number, UPI ID, or payment request message.' });
      return;
    }

    const heuristics = runPhoneUpiHeuristics({ input, contextText });
    const structuredContent = `Submitted Identifier/Text: ${input}\nAdditional Context: ${contextText}\nEntity Type: ${heuristics.details.entityKind}\nFormat Valid: ${heuristics.details.formatValid}`;

    const aiResult = await analyzeWithGemini({
      investigationType: 'phone_upi',
      untrustedContent: structuredContent,
      heuristicSignals: heuristics.factors.map((f) => f.factor),
      reportLanguage,
      autoDetectInputLanguage,
    });

    const { finalScore, factors } = combineHybridScore({
      heuristicScore: heuristics.heuristicScore,
      heuristicFactors: heuristics.factors,
      aiScore: aiResult.data?.aiRiskScore,
    });

    const report: InvestigationReport = {
      id: makeInvestigationId(),
      timestamp: new Date().toISOString(),
      type: 'phone_upi',
      inputSummary: sanitizeSummary(input),
      detectedLanguage: aiResult.data?.detectedLanguage || 'Auto-detected via pattern rules',
      reportLanguage,
      riskScore: finalScore,
      riskClassification: classifyRiskScore(finalScore),
      scamCategory:
        aiResult.data?.scamCategory ||
        (finalScore >= 20 ? 'UPI fraud' : 'Legitimate / Low Threat'),
      confidenceLevel: aiResult.data?.confidenceLevel || (factors.length > 0 ? 'Moderate' : 'Low'),
      suspiciousPhrases: aiResult.data?.suspiciousPhrases || [],
      warningSigns:
        aiResult.data?.warningSigns?.length
          ? aiResult.data.warningSigns
          : heuristics.factors.map((f) => `${f.factor}: ${f.detail}`),
      scoreFactors: factors,
      explanation:
        aiResult.data?.explanation ||
        'Pattern and format validation completed. Remember: entering your UPI PIN is ONLY for sending money, never for receiving funds.',
      evidence:
        aiResult.data?.evidence?.length
          ? aiResult.data.evidence
          : heuristics.factors.map((f) => f.detail),
      recommendedActions:
        aiResult.data?.recommendedActions?.length
          ? aiResult.data.recommendedActions
          : [
              'Never enter your UPI PIN or approve a collect request to receive money or refunds.',
              'Verify customer care numbers only from your bank’s official app or the back of your card.',
            ],
      limitations:
        aiResult.data?.limitations ||
        'Pattern checks cannot verify whether an individual phone number or UPI handle is linked to an official law-enforcement fraud database.',
      aiAnalysisAvailable: Boolean(aiResult.data),
      aiNotice: aiResult.error,
      phoneUpiDetails: heuristics.details,
    };

    res.json(report);
  });

  app.post('/api/cyberguard/chat', rateLimiter, async (req, res) => {
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const language = normalizeLanguage(req.body?.language);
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
      res.status(400).json({ error: 'Please enter a question under 4000 characters.' });
      return;
    }

    const result = await askCyberGuardAI({ message, history, language });
    if (result.error) {
      res.status(result.status || 500).json({ error: result.error });
      return;
    }

    res.json({
      reply: result.reply,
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
