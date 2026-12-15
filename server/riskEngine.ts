import type {
  EmailInspectionDetails,
  PhoneUpiInspectionDetails,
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

const KNOWN_INDIAN_UPI_HANDLES = new Set([
  'okicici',
  'okaxis',
  'okhdfcbank',
  'oksbi',
  'ybl',
  'ibl',
  'axl',
  'paytm',
  'apl',
  'upi',
  'sbi',
  'icici',
  'hdfcbank',
  'axisbank',
  'kotak',
  'barodampay',
  'pnb',
  'fbl',
  'indus',
  'federal',
  'airtel',
  'jio',
  'postbank',
  'pingpay',
  'slice',
  'fam',
  'jupiteraxis',
  'naviaxis',
]);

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
      factor: 'Payment / UPI Collect Manipulation',
      detail: 'References payment handles, QR codes, or PIN entry to receive money (a classic UPI reversal scam).',
      categoryHint: 'UPI fraud',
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

export function runPhoneUpiHeuristics(params: {
  input: string;
  contextText: string;
}): {
  details: PhoneUpiInspectionDetails;
  heuristicScore: number;
  factors: ScoreFactor[];
} {
  const raw = params.input.trim();
  const combined = `${raw}\n${params.contextText}`.trim();
  const factors: ScoreFactor[] = [];
  let score = 0;

  // Detect UPI ID pattern: handle@psp
  const upiMatch = raw.match(/^([a-zA-Z0-9._-]{2,256})@([a-zA-Z]{2,64})$/);
  // Detect phone number pattern
  const digitsOnly = raw.replace(/[\s()-]/g, '');
  const isPhoneCandidate = /^\+?\d{7,15}$/.test(digitsOnly);

  let entityKind: 'phone' | 'upi' | 'payment_message' = 'payment_message';
  let formatValid = false;
  let parsedHandle: string | undefined;
  let pspProvider: string | undefined;

  if (upiMatch) {
    entityKind = 'upi';
    parsedHandle = upiMatch[1].toLowerCase();
    pspProvider = upiMatch[2].toLowerCase();
    formatValid = KNOWN_INDIAN_UPI_HANDLES.has(pspProvider) || /^[a-z]{2,15}$/.test(pspProvider);

    if (!KNOWN_INDIAN_UPI_HANDLES.has(pspProvider)) {
      score += 14;
      factors.push({
        factor: 'Uncommon UPI PSP Handle',
        weight: 14,
        detail: `The handle "@${pspProvider}" is not among the most common Indian bank PSP suffixes; verify carefully.`,
      });
    }

    if (/(helpdesk|support|customercare|refund|lottery|prize|cashback|verify|kyc|officer|police|cbi)/i.test(parsedHandle)) {
      score += 30;
      factors.push({
        factor: 'Impersonation Keywords in UPI Handle',
        weight: 30,
        detail: 'The UPI prefix contains support, refund, prize, or authority keywords frequently abused in impersonation.',
      });
    }
  } else if (isPhoneCandidate) {
    entityKind = 'phone';
    const indianMobile = /^(\+91|91|0)?[6-9]\d{9}$/.test(digitsOnly);
    const tollFree1800 = /^(1800|1860)\d{6,7}$/.test(digitsOnly);
    formatValid = indianMobile || tollFree1800 || /^\+\d{8,15}$/.test(digitsOnly);

    if (!formatValid) {
      score += 16;
      factors.push({
        factor: 'Non-Standard Phone Number Format',
        weight: 16,
        detail: 'Number does not match standard E.164 or Indian 10-digit numbering format.',
      });
    }

    if (/(helpline|customer care|refund|kyc|electricity|disconnection|courier)/i.test(params.contextText)) {
      score += 22;
      factors.push({
        factor: 'Unsolicited Customer Care / Disconnection Context',
        weight: 22,
        detail: 'Number is paired with customer care, refund, or service disconnection claims.',
      });
    }
  } else {
    entityKind = 'payment_message';
    formatValid = raw.length >= 6;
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
      parsedHandle,
      pspProvider,
      patternNotice:
        'Pattern-based risk indicators identify suspicious wording or impersonation cues only. They do NOT represent an official registry lookup or verify criminal identity.',
    },
    heuristicScore: Math.min(95, score),
    factors,
  };
}
