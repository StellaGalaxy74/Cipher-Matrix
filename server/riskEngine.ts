import type {
  EmailInspectionDetails,
  PhoneInspectionDetails,
  QrContentType,
  QrInspectionDetails,
  RiskClassification,
  ScoreFactor,
  UrlInspectionDetails,
} from '../src/types/investigation.ts';

const SHORTENER_DOMAINS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'goo.gl',
  'ow.ly',
  'is.gd',
  'buff.ly',
  'cutt.ly',
  'rb.gy',
  'shorturl.at',
  'tiny.cc',
  'rebrand.ly',
  'clk.im',
]);

const SUSPICIOUS_TLDS = new Set([
  'xyz',
  'top',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'click',
  'link',
  'work',
  'zip',
  'mov',
  'cam',
  'cfd',
  'sbs',
  'icu',
  'rest',
  'loan',
  'win',
  'bid',
]);

const FREE_WEBMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'proton.me',
  'protonmail.com',
  'rediffmail.com',
  'yandex.com',
  'mail.com',
  'aol.com',
]);

const PROTECTED_BRANDS = [
  'sbi',
  'onlinesbi',
  'hdfcbank',
  'icicibank',
  'axisbank',
  'kotak',
  'paytm',
  'phonepe',
  'google',
  'gpay',
  'amazon',
  'flipkart',
  'microsoft',
  'apple',
  'paypal',
  'netflix',
  'whatsapp',
  'instagram',
  'epfo',
  'uidai',
  'aadhaar',
  'incometax',
  'indiapost',
  'bluedart',
  'delhivery',
  'fedex',
  'dhl',
  'rbi',
  'npci',
];

export function classifyRiskScore(score: number): RiskClassification {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  if (clamped <= 19) return 'LOW RISK';
  if (clamped <= 39) return 'MODERATE RISK';
  if (clamped <= 59) return 'SUSPICIOUS';
  if (clamped <= 79) return 'HIGH RISK';
  return 'CRITICAL';
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function detectBrandLookalike(hostname: string): string | null {
  const cleanHost = hostname.toLowerCase().replace(/^www\./, '');
  const parts = cleanHost.split('.');
  const labels = parts.slice(0, Math.max(1, parts.length - 1));

  for (const label of labels) {
    // Check direct keyword embedding in non-official domain (e.g., sbi-kyc-update.xyz)
    for (const brand of PROTECTED_BRANDS) {
      if (label === brand) continue;
      if (label.includes(brand) && (label.includes('-') || label.length > brand.length + 2)) {
        return brand;
      }
      // Homoglyph / typo distance check for close misspellings (e.g. paypa1, amaz0n, sb1)
      const normalized = label
        .replace(/0/g, 'o')
        .replace(/1/g, 'l')
        .replace(/3/g, 'e')
        .replace(/5/g, 's')
        .replace(/@/g, 'a');
      if (normalized === brand && label !== brand) {
        return brand;
      }
      if (brand.length >= 5 && Math.abs(label.length - brand.length) <= 2) {
        if (levenshtein(label, brand) === 1 || levenshtein(normalized, brand) <= 1) {
          return brand;
        }
      }
    }
  }
  return null;
}

export function extractUrls(text: string): string[] {
  const matches = text.match(/https?:\/\/[^\s<>"{}|\\^`[\]]+|(?:www\.)[^\s<>"{}|\\^`[\]]+/gi) || [];
  return Array.from(new Set(matches.map((u) => u.replace(/[.,;!?)]+$/, '')))).slice(0, 10);
}

export function runMessageHeuristics(text: string): {
  heuristicScore: number;
  factors: ScoreFactor[];
  detectedLinks: string[];
  matchedSignals: string[];
  suspectedCategory: string;
} {
  const lower = text.toLowerCase();
  const factors: ScoreFactor[] = [];
  const matchedSignals: string[] = [];
  let score = 0;

  const patterns: Array<{
    regex: RegExp;
    weight: number;
    factor: string;
    detail: string;
    categoryHint?: string;
  }> = [
    {
      regex: /\b(otp|one[\s-]?time[\s-]?password|cvv|pin|mpin|upi[\s-]?pin|password|passcode|netbanking)\b|ಒಟಿಪಿ|ಪಿನ್|ಪಾಸ್‌ವರ್ಡ್|ओटीपी|पिन|पासवर्ड/i,
      weight: 30,
      factor: 'Credential or OTP Request',
      detail: 'Requests sensitive authentication secrets (OTP, PIN, CVV, or password).',
      categoryHint: 'Banking fraud',
    },
    {
      regex: /\b(urgent|immediately|suspended|blocked|deactivated|expire|within 24 hours|last warning|final notice|account closed|kyc update|kyc pending|pan update)\b|ತುರ್ತು|ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ|ಸ್ಥಗಿತ|ಕೆವೈಸಿ|तुरंत|बंद हो जाएगा|केवाईसी|அவசரம்|तत्काल/i,
      weight: 22,
      factor: 'Artificial Urgency or Account Threat',
      detail: 'Uses high-pressure deadlines or account suspension threats to rush action.',
      categoryHint: 'Phishing',
    },
    {
      regex: /\b(won|winner|lottery|prize|jackpot|crore|lakh|cashback|reward|claim now|congratulations|gift voucher|lucky draw)\b|ಬಹುಮಾನ|ಲಾಟರಿ|ಲಕ್ಷ|ಕೋಟಿ|लॉटरी|इनाम|जीत|பரிசு|లాటరీ/i,
      weight: 24,
      factor: 'Unsolicited Prize or Lottery Lure',
      detail: 'Promises unexpected cash rewards, lottery winnings, or cashback prizes.',
      categoryHint: 'Lottery scams',
    },
    {
      regex: /\b(upi|collect request|scan qr|receive money|enter pin to receive|gpay|phonepe|paytm|refund pending)\b|ಯುಪಿಐ|ಕ್ಯೂಆರ್|ಹಣ ಪಡೆಯಲು|यूपीआई|क्यूआर|पैसे पाने के लिए/i,
      weight: 20,
      factor: 'Payment Collect Manipulation',
      detail: 'References payment handles, QR codes, or PIN entry to receive money (a classic payment reversal trap).',
      categoryHint: 'Payment Fraud',
    },
    {
      regex: /\b(work from home|part[\s-]?time job|daily income|earn per day|telegram task|like and subscribe|registration fee|hr manager|selected for job)\b|ಮನೆಯಿಂದಲೇ ಕೆಲಸ|ಉದ್ಯೋಗ|पार्ट टाइम जॉब|घर बैठे कमाएं/i,
      weight: 20,
      factor: 'Unverified Job or Task-Income Offer',
      detail: 'Promises high daily earnings for minimal effort or requests upfront registration fees.',
      categoryHint: 'Fake job scams',
    },
    {
      regex: /\b(guaranteed returns|double your money|crypto signal|forex profit|vip trading|high return|100% profit)\b|ಹೂಡಿಕೆ|लाभ|निवेश/i,
      weight: 22,
      factor: 'Guaranteed High-Return Investment Claim',
      detail: 'Promises unrealistic or risk-free financial returns.',
      categoryHint: 'Investment fraud',
    },
    {
      regex: /\b(customs|parcel held|delivery failed|redelivery fee|india post|courier|package suspended)\b|ಪಾರ್ಸೆಲ್|ಡೆಲಿವರಿ|पार्सल|डिलीवरी/i,
      weight: 18,
      factor: 'Delivery / Customs Fee Pretext',
      detail: 'Claims a parcel is held and requests link verification or small fee payment.',
      categoryHint: 'Delivery scams',
    },
    {
      regex: /\b(anydesk|teamviewer|quicksupport|rustdesk|install apk|\.apk|remote access|screen share)\b/i,
      weight: 28,
      factor: 'Remote Access or APK Installation Request',
      detail: 'Asks the user to install remote-control tools or unverified APK files.',
      categoryHint: 'Malware threats',
    },
  ];

  let topCategory = 'Phishing';
  let topWeight = 0;

  for (const p of patterns) {
    if (p.regex.test(text)) {
      score += p.weight;
      factors.push({ factor: p.factor, weight: p.weight, detail: p.detail });
      matchedSignals.push(p.factor);
      if (p.weight > topWeight && p.categoryHint) {
        topWeight = p.weight;
        topCategory = p.categoryHint;
      }
    }
  }

  const detectedLinks = extractUrls(text);
  if (detectedLinks.length > 0) {
    let linkRisk = 0;
    for (const rawUrl of detectedLinks) {
      const inspection = inspectUrlStructure(rawUrl);
      if (inspection.heuristicScore >= 25) {
        linkRisk = Math.max(linkRisk, 22);
      } else {
        linkRisk = Math.max(linkRisk, 10);
      }
    }
    score += linkRisk;
    factors.push({
      factor: 'Embedded Link Presence',
      weight: linkRisk,
      detail: `Detected ${detectedLinks.length} embedded URL(s) requiring verification.`,
    });
    if (topWeight === 0) topCategory = 'Smishing';
  }

  // Phone number pressure ("call helpline immediately")
  if (/(\+?\d[\d\s-]{8,14}\d)/.test(lower) && /\b(call|helpline|support|customer care|verify)\b/i.test(lower)) {
    score += 12;
    factors.push({
      factor: 'Urgent Callback Number',
      weight: 12,
      detail: 'Combines urgent verification claims with a callback phone number.',
    });
  }

  return {
    heuristicScore: Math.min(95, score),
    factors,
    detectedLinks,
    matchedSignals,
    suspectedCategory: score >= 20 ? topCategory : 'Legitimate / Low Threat',
  };
}

export function inspectUrlStructure(rawInput: string): {
  details: Omit<UrlInspectionDetails, 'threatIntel'>;
  heuristicScore: number;
  factors: ScoreFactor[];
} {
  const trimmed = rawInput.trim();
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return {
      details: {
        submittedUrl: rawInput,
        normalizedUrl: trimmed,
        protocol: 'invalid',
        hostname: '',
        tld: '',
        subdomains: [],
        isHttps: false,
        isIpAddress: false,
        isShortener: false,
        hasPunycode: false,
        hasAtSymbol: trimmed.includes('@'),
        excessiveSubdomains: false,
        lookalikeTarget: null,
        urlLength: trimmed.length,
        httpsNote:
          'URL syntax is malformed. Note that valid HTTPS alone never guarantees a site is safe—phishing sites routinely obtain SSL/TLS certificates.',
      },
      heuristicScore: 45,
      factors: [
        {
          factor: 'Malformed URL Structure',
          weight: 45,
          detail: 'The submitted URL could not be parsed cleanly as a standard web address.',
        },
      ],
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const hostParts = hostname.split('.').filter(Boolean);
  const tld = hostParts.length > 1 ? hostParts[hostParts.length - 1] : '';
  const subdomains = hostParts.length > 2 ? hostParts.slice(0, hostParts.length - 2) : [];
  const isHttps = parsed.protocol === 'https:';
  const isIpAddress = /^(\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.includes(':');
  const isShortener = SHORTENER_DOMAINS.has(hostname.replace(/^www\./, ''));
  const hasPunycode = hostname.includes('xn--');
  const hasAtSymbol = Boolean(parsed.username || parsed.password || trimmed.includes('@'));
  const excessiveSubdomains = subdomains.length >= 3;
  const lookalikeTarget = detectBrandLookalike(hostname);

  const factors: ScoreFactor[] = [];
  let score = 0;

  if (!isHttps) {
    score += 18;
    factors.push({
      factor: 'Missing HTTPS Encryption',
      weight: 18,
      detail: 'Uses unencrypted HTTP rather than HTTPS, exposing transmitted data.',
    });
  }
  if (isIpAddress) {
    score += 32;
    factors.push({
      factor: 'Raw IP Address Hostname',
      weight: 32,
      detail: 'Uses a numeric IP address instead of a verifiable domain name.',
    });
  }
  if (isShortener) {
    score += 22;
    factors.push({
      factor: 'URL Shortener Obscuration',
      weight: 22,
      detail: 'Shortened links conceal the true destination domain and redirect path.',
    });
  }
  if (SUSPICIOUS_TLDS.has(tld)) {
    score += 20;
    factors.push({
      factor: `High-Abuse Top-Level Domain (.${tld})`,
      weight: 20,
      detail: `The .${tld} domain extension is frequently observed in disposable phishing campaigns.`,
    });
  }
  if (hasPunycode) {
    score += 28;
    factors.push({
      factor: 'Internationalized Punycode (IDN Homograph Risk)',
      weight: 28,
      detail: 'Domain contains xn-- encoding, which can visually mimic legitimate characters.',
    });
  }
  if (hasAtSymbol) {
    score += 30;
    factors.push({
      factor: 'Credential / @ Redirect Trick',
      weight: 30,
      detail: 'URL contains an @ symbol, which browsers interpret as userinfo before the real host.',
    });
  }
  if (excessiveSubdomains) {
    score += 16;
    factors.push({
      factor: 'Excessive Subdomain Nesting',
      weight: 16,
      detail: `Contains ${subdomains.length} subdomains, often used to disguise the registrable root domain.`,
    });
  }
  if (lookalikeTarget) {
    score += 35;
    factors.push({
      factor: `Potential Brand Lookalike (${lookalikeTarget})`,
      weight: 35,
      detail: `Hostname closely resembles or embeds "${lookalikeTarget}" outside its official domain.`,
    });
  }
  if (/(login|signin|verify|kyc|update|secure|wallet|bank|refund|claim)/i.test(parsed.pathname + parsed.search + hostname) && score > 0) {
    score += 12;
    factors.push({
      factor: 'Sensitive Action Keywords in URL',
      weight: 12,
      detail: 'URL path or host combines authentication/financial keywords with structural anomalies.',
    });
  }
  if (trimmed.length > 110) {
    score += 10;
    factors.push({
      factor: 'Unusually Long URL',
      weight: 10,
      detail: 'Long URLs with extensive parameters are often used to obfuscate redirect targets.',
    });
  }

  return {
    details: {
      submittedUrl: rawInput,
      normalizedUrl: parsed.href,
      protocol: parsed.protocol.replace(':', ''),
      hostname,
      tld,
      subdomains,
      isHttps,
      isIpAddress,
      isShortener,
      hasPunycode,
      hasAtSymbol,
      excessiveSubdomains,
      lookalikeTarget,
      urlLength: trimmed.length,
      httpsNote:
        'HTTPS encryption protects data in transit between your browser and the server, but HTTPS alone NEVER guarantees a website is legitimate—phishing sites routinely use free SSL certificates.',
    },
    heuristicScore: Math.min(95, score),
    factors,
  };
}

export function runEmailHeuristics(params: {
  senderEmail: string;
  subject: string;
  body: string;
  linksText: string;
}): {
  details: EmailInspectionDetails;
  heuristicScore: number;
  factors: ScoreFactor[];
} {
  const sender = params.senderEmail.trim().toLowerCase();
  const domainMatch = sender.match(/@([a-z0-9.-]+\.[a-z]{2,})$/i);
  const senderDomain = domainMatch ? domainMatch[1] : '';
  const isFreeWebmail = FREE_WEBMAIL_DOMAINS.has(senderDomain);

  const combinedText = `${params.subject}\n${params.body}\n${params.linksText}`;
  const msgHeuristics = runMessageHeuristics(combinedText);
  const extractedLinks = Array.from(
    new Set([...msgHeuristics.detectedLinks, ...extractUrls(params.linksText)])
  );

  const factors: ScoreFactor[] = [...msgHeuristics.factors];
  let score = msgHeuristics.heuristicScore;

  // Check if subject/body claims official institution while sending from free webmail
  let suspectedBrand: string | null = null;
  for (const brand of PROTECTED_BRANDS) {
    const regex = new RegExp(`\\b${brand}\\b`, 'i');
    if (regex.test(`${params.subject} ${params.body} ${sender.split('@')[0] || ''}`)) {
      suspectedBrand = brand;
      break;
    }
  }

  if (suspectedBrand && isFreeWebmail) {
    score += 32;
    factors.push({
      factor: 'Official Brand Claim from Free Webmail Domain',
      weight: 32,
      detail: `Content references "${suspectedBrand}" while sender uses public webmail (${senderDomain}) instead of an official corporate domain.`,
    });
  } else if (senderDomain) {
    const lookalike = detectBrandLookalike(senderDomain);
    if (lookalike) {
      suspectedBrand = lookalike;
      score += 35;
      factors.push({
        factor: `Sender Domain Lookalike (${lookalike})`,
        weight: 35,
        detail: `Sender domain "${senderDomain}" appears to mimic "${lookalike}".`,
      });
    }
  }

  if (/\.(html?|exe|scr|js|vbs|zip|iso|apk|xlsm|docm)\b/i.test(combinedText)) {
    score += 22;
    factors.push({
      factor: 'High-Risk Attachment Extension Referenced',
      weight: 22,
      detail: 'References executable, script, archive, or macro-enabled attachment formats.',
    });
  }

  if (!senderDomain && sender.length > 0) {
    score += 18;
    factors.push({
      factor: 'Malformed Sender Email Address',
      weight: 18,
      detail: 'The sender address does not follow a valid domain format.',
    });
  }

  return {
    details: {
      senderEmail: params.senderEmail.trim(),
      senderDomain: senderDomain || 'unknown',
      subject: params.subject.trim(),
      isFreeWebmail,
      extractedLinks,
      suspectedBrandImpersonation: suspectedBrand,
    },
    heuristicScore: Math.min(95, score),
    factors,
  };
}

export function runPhoneHeuristics(params: {
  phoneNumber: string;
  contextText: string;
}): {
  details: PhoneInspectionDetails;
  heuristicScore: number;
  factors: ScoreFactor[];
} {
  const raw = params.phoneNumber.trim();
  const combined = `${raw}\n${params.contextText}`.trim();
  const factors: ScoreFactor[] = [];
  let score = 0;

  const digitsOnly = raw.replace(/[\s()-]/g, '');
  const isPhoneCandidate = /^\+?\d{7,15}$/.test(digitsOnly);

  let entityKind: 'phone' | 'call_context' = 'call_context';
  let formatValid = false;

  if (isPhoneCandidate) {
    entityKind = 'phone';
    const indianMobile = /^(\+91|91|0)?[6-9]\d{9}$/.test(digitsOnly);
    const tollFree1800 = /^(1800|1860)\d{6,7}$/.test(digitsOnly);
    formatValid = indianMobile || tollFree1800 || /^\+\d{8,15}$/.test(digitsOnly);

    if (!formatValid) {
      score += 16;
      factors.push({
        factor: 'Non-Standard Phone Number Format',
        weight: 16,
        detail: 'Number does not match standard E.164, toll-free, or Indian 10-digit numbering format.',
      });
    }

    if (/(helpline|customer care|refund|kyc|electricity|disconnection|courier|police|cbi|customs|arrest|parcel)/i.test(params.contextText)) {
      score += 24;
      factors.push({
        factor: 'Unsolicited Helpline or Authority Pretext',
        weight: 24,
        detail: 'Number is paired with customer care, refund, disconnection, or authority impersonation claims.',
      });
    }
  } else {
    entityKind = 'call_context';
    formatValid = raw.length >= 4;
  }

  const msgHeuristics = runMessageHeuristics(combined);
  for (const f of msgHeuristics.factors) {
    factors.push(f);
    score += f.weight;
  }

  return {
    details: {
      entityKind,
      submittedValue: raw,
      formatValid,
      patternNotice:
        'Pattern-based risk indicators identify suspicious wording or impersonation cues only. They do NOT query private telecom registries or verify criminal identity.',
    },
    heuristicScore: Math.min(95, score),
    factors,
  };
}

function unescapeQrWifiField(val: string): string {
  return val.replace(/\\([\\;,:"])/g, '$1');
}

function parseQrWifiPayload(raw: string): { ssid?: string; encryption?: string; hidden?: boolean } {
  const body = raw.replace(/^WIFI:/i, '');
  const fields: Record<string, string> = {};
  let token = '';
  let escaped = false;

  for (let i = 0; i < body.length; i++) {
    const ch = body[i];
    if (escaped) {
      token += ch;
      escaped = false;
      continue;
    }
    if (ch === '\\') {
      token += ch;
      escaped = true;
      continue;
    }
    if (ch === ';') {
      const idx = token.indexOf(':');
      if (idx > 0) {
        const key = token.slice(0, idx).toUpperCase();
        const val = unescapeQrWifiField(token.slice(idx + 1));
        fields[key] = val;
      }
      token = '';
    } else {
      token += ch;
    }
  }

  return {
    ssid: fields.S || undefined,
    encryption: fields.T || 'nopass',
    hidden: fields.H ? fields.H.toLowerCase() === 'true' : undefined,
  };
}

function parseUpiUri(raw: string): {
  scheme: string;
  payeeAddress?: string;
  payeeName?: string;
  amount?: string;
  currency?: string;
  note?: string;
} {
  let queryStr = '';
  const qIndex = raw.indexOf('?');
  if (qIndex >= 0) {
    queryStr = raw.slice(qIndex + 1);
  }
  const params = new URLSearchParams(queryStr);
  return {
    scheme: 'upi',
    payeeAddress: params.get('pa') || undefined,
    payeeName: params.get('pn') || undefined,
    amount: params.get('am') || undefined,
    currency: params.get('cu') || undefined,
    note: params.get('tn') || undefined,
  };
}

function parseVCardOrMeCard(raw: string): string {
  if (/^BEGIN:VCARD/i.test(raw)) {
    const fn = raw.match(/^FN:(.*)$/im)?.[1]?.trim();
    const org = raw.match(/^ORG:(.*)$/im)?.[1]?.trim();
    const tel = raw.match(/^TEL[^:]*:(.*)$/im)?.[1]?.trim();
    const email = raw.match(/^EMAIL[^:]*:(.*)$/im)?.[1]?.trim();
    return [fn && `Name: ${fn}`, org && `Org: ${org}`, tel && `Tel: ${tel}`, email && `Email: ${email}`]
      .filter(Boolean)
      .join(' · ') || 'vCard Contact Record';
  }
  const name = raw.match(/N:([^;]+)/i)?.[1]?.trim();
  const tel = raw.match(/TEL:([^;]+)/i)?.[1]?.trim();
  const email = raw.match(/EMAIL:([^;]+)/i)?.[1]?.trim();
  return [name && `Name: ${name}`, tel && `Tel: ${tel}`, email && `Email: ${email}`]
    .filter(Boolean)
    .join(' · ') || 'MECARD Contact Record';
}

export function runQrHeuristics(
  decodedContent: string,
  sourceMethod: 'upload' | 'camera' | 'sample'
): {
  details: QrInspectionDetails;
  heuristicScore: number;
  factors: ScoreFactor[];
  decodedUrl?: string;
  suspectedCategory: string;
} {
  const raw = decodedContent.trim();
  const factors: ScoreFactor[] = [];
  let score = 0;
  let contentType: QrContentType = 'Plain Text';
  let decodedUrl: string | undefined;
  let paymentUri: QrInspectionDetails['paymentUri'];
  let wifiDetails: QrInspectionDetails['wifiDetails'];
  let contactSummary: string | undefined;
  let suspectedCategory = 'Legitimate / Low Threat';

  const safetyNotice =
    'Decoded content is displayed strictly as plain text. CIPHER MATRIX never opens QR links or initiates payments automatically.';

  if (/^upi:\/\/pay/i.test(raw) || /^upi:\/\//i.test(raw)) {
    contentType = 'UPI Payment URI';
    paymentUri = parseUpiUri(raw);
    const combinedPaymentText = [
      paymentUri.payeeAddress,
      paymentUri.payeeName,
      paymentUri.note,
    ]
      .filter(Boolean)
      .join(' ');

    if (
      /(refund|cashback|reward|prize|lottery|claim|kyc|helpdesk|support|verify|police|cbi|tax|fine)/i.test(
        combinedPaymentText
      )
    ) {
      score += 42;
      suspectedCategory = 'Payment Fraud';
      factors.push({
        factor: 'Deceptive Payment URI Context',
        weight: 42,
        detail:
          'QR payment URI embeds refund, cashback, prize, or support keywords—remember scanning a payment QR only SENDS money, never receives funds.',
      });
    }

    if (paymentUri.amount) {
      const numericAmt = Number(paymentUri.amount);
      if (!Number.isNaN(numericAmt) && numericAmt > 0) {
        score += 12;
        factors.push({
          factor: 'Pre-Filled Payment Amount Request',
          weight: 12,
          detail: `QR code encodes a fixed outgoing transfer request of ${paymentUri.currency || 'INR'} ${paymentUri.amount}. Verify payee before authorizing.`,
        });
      }
      if (!Number.isNaN(numericAmt) && numericAmt >= 10000) {
        score += 14;
        factors.push({
          factor: 'High-Value Pre-Filled Payment',
          weight: 14,
          detail: `Encodes a high pre-filled transfer amount (${paymentUri.amount}); confirm this is not an unexpected payment redirection.`,
        });
        suspectedCategory = 'Payment Fraud';
      }
    }

    if (!paymentUri.payeeAddress || !paymentUri.payeeAddress.includes('@')) {
      score += 24;
      factors.push({
        factor: 'Malformed or Incomplete Payment Payee Address',
        weight: 24,
        detail: 'Payment URI is missing a clear payee identifier (pa parameter).',
      });
      suspectedCategory = 'Payment Fraud';
    }
  } else if (/^(https?:\/\/|www\.)/i.test(raw)) {
    const urlInspection = inspectUrlStructure(raw);
    decodedUrl = urlInspection.details.normalizedUrl;

    const isPaymentUrl =
      /(\/pay\b|\/checkout|\/invoice|\/upi|payment|razorpay|cashfree|paytm|phonepe|gpay|paypal|collect)/i.test(
        raw
      );
    contentType = isPaymentUrl ? 'Payment Link' : 'URL';
    score += urlInspection.heuristicScore;
    factors.push(...urlInspection.factors);

    if (urlInspection.details.isShortener) {
      score += 10;
      factors.push({
        factor: 'Hidden Destination via QR Shortlink',
        weight: 10,
        detail: 'QR codes already obscure URLs visually; combining a QR code with a URL shortener completely hides the final destination.',
      });
    }

    if (isPaymentUrl && urlInspection.heuristicScore >= 20) {
      score += 14;
      factors.push({
        factor: 'Suspicious Payment Redirection Link',
        weight: 14,
        detail: 'QR points to a payment or checkout link showing structural anomalies or unverified domain cues.',
      });
      suspectedCategory = 'Payment Fraud';
    } else if (score >= 20) {
      suspectedCategory = 'QR Code Phishing';
    }
  } else if (/^(bitcoin:|ethereum:|solana:|litecoin:)/i.test(raw)) {
    contentType = 'Payment Link';
    const scheme = raw.split(':')[0].toLowerCase();
    paymentUri = {
      scheme,
      payeeAddress: raw.slice(scheme.length + 1).split('?')[0],
    };
    score += 22;
    suspectedCategory = 'Payment Fraud';
    factors.push({
      factor: 'Irreversible Cryptocurrency Payment QR',
      weight: 22,
      detail: `Encodes a ${scheme} wallet transfer address; crypto transfers cannot be reversed if sent to an impersonator.`,
    });
  } else if (/^WIFI:/i.test(raw)) {
    contentType = 'Wi-Fi Credentials';
    wifiDetails = parseQrWifiPayload(raw);
    const enc = (wifiDetails.encryption || 'nopass').toUpperCase();
    if (enc === 'NOPASS' || enc === 'NONE') {
      score += 32;
      suspectedCategory = 'QR Code Phishing';
      factors.push({
        factor: 'Unencrypted Open Wi-Fi Network QR',
        weight: 32,
        detail: 'Connects devices to an open Wi-Fi network without encryption, exposing unencrypted traffic to interception.',
      });
    } else if (enc === 'WEP') {
      score += 25;
      suspectedCategory = 'QR Code Phishing';
      factors.push({
        factor: 'Obsolete WEP Wi-Fi Encryption',
        weight: 25,
        detail: 'WEP encryption is broken and unsafe for sensitive logins or banking.',
      });
    }
    if (wifiDetails.ssid && /(bank|kyc|free[\s_-]?gov|otp|login|support|airtel|jio[\s_-]?free)/i.test(wifiDetails.ssid)) {
      score += 22;
      suspectedCategory = 'QR Code Phishing';
      factors.push({
        factor: 'Suspicious Public Wi-Fi SSID Name',
        weight: 22,
        detail: `Network name "${wifiDetails.ssid}" resembles an unverified public or brand lure hotspot.`,
      });
    }
  } else if (/^(BEGIN:VCARD|MECARD:)/i.test(raw)) {
    contentType = 'Contact Details';
    contactSummary = parseVCardOrMeCard(raw);
    const embeddedLinks = extractUrls(raw);
    if (embeddedLinks.length > 0) {
      decodedUrl = inspectUrlStructure(embeddedLinks[0]).details.normalizedUrl;
      const urlCheck = inspectUrlStructure(embeddedLinks[0]);
      if (urlCheck.heuristicScore >= 20) {
        score += urlCheck.heuristicScore;
        factors.push(...urlCheck.factors);
        suspectedCategory = 'QR Code Phishing';
      }
    }
    const msgCheck = runMessageHeuristics(raw);
    if (msgCheck.heuristicScore > 0) {
      score += msgCheck.heuristicScore;
      factors.push(...msgCheck.factors);
      suspectedCategory = 'QR Code Phishing';
    }
  } else if (/^(tel:|mailto:|sms:|smsto:|geo:)/i.test(raw)) {
    contentType = 'Communication Action';
    const msgCheck = runMessageHeuristics(raw);
    if (msgCheck.heuristicScore > 0) {
      score += msgCheck.heuristicScore;
      factors.push(...msgCheck.factors);
      suspectedCategory = msgCheck.suspectedCategory;
    } else if (/^(sms:|smsto:)/i.test(raw)) {
      score += 18;
      factors.push({
        factor: 'Pre-Composed SMS Trigger QR',
        weight: 18,
        detail: 'Scanning triggers a pre-filled SMS action—review recipient and message text carefully before sending.',
      });
    }
  } else {
    contentType = 'Plain Text';
    const msgCheck = runMessageHeuristics(raw);
    score += msgCheck.heuristicScore;
    factors.push(...msgCheck.factors);
    if (msgCheck.detectedLinks.length > 0) {
      decodedUrl = inspectUrlStructure(msgCheck.detectedLinks[0]).details.normalizedUrl;
    }
    if (msgCheck.heuristicScore >= 20) {
      suspectedCategory = msgCheck.suspectedCategory;
    }
  }

  return {
    details: {
      decodedContent: raw,
      contentType,
      sourceMethod,
      decodedUrl,
      paymentUri,
      wifiDetails,
      contactSummary,
      safetyNotice,
    },
    heuristicScore: Math.min(95, score),
    factors,
    decodedUrl,
    suspectedCategory,
  };
}
