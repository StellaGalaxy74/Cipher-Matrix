import type { LanguageCode, QrContentType, ScoreFactor } from '../src/types/investigation.ts';

export interface ServerLocaleCopy {
  errors: {
    rateLimit: string;
    invalidMessage: string;
    invalidUrl: string;
    invalidEmail: string;
    invalidPhone: string;
    invalidQr: string;
    invalidChat: string;
    aiMissing: string;
    aiAllUnavailable: string;
    aiAuthError: string;
    aiRateLimited: string;
    aiValidationError: string;
    aiInvalidJson: string;
    aiEmpty: string;
    aiFailed: string;
    cyberGuardEmpty: string;
    cyberGuardFailed: string;
    cyberGuardHighDemand: string;
    cyberGuardRateLimited: string;
    cyberGuardAuthError: string;
    cyberGuardValidationError: string;
  };
  notices: {
    httpsNote: string;
    malformedHttpsNote: string;
    phonePatternNotice: string;
    qrSafetyNotice: string;
    urlhausNotConfigured: string;
    urlhausFlagged: string;
    urlhausClean: string;
    urlhausFailed: string;
    abuseIpDbNotApplicable: string;
    abuseIpDbPrivateIp: string;
    abuseIpDbNotConfigured: string;
    abuseIpDbFlagged: string;
    abuseIpDbClean: string;
    abuseIpDbFailed: string;
    otxNotConfigured: string;
    otxInvalidIndicator: string;
    otxFlagged: string;
    otxClean: string;
    otxFailed: string;
    openPhishFlagged: string;
    openPhishClean: string;
    openPhishFailed: string;
    vtNotConfigured: string;
    vtReport: string;
    vtHttpError: string;
    vtFailed: string;
  };
  detectedLangs: {
    autoPattern: string;
    urlTechnical: string;
    qrTechnical: string;
  };
  fallbacks: {
    messageExplanation: string;
    messageActions: string[];
    messageLimitations: string;
    urlExplanation: string;
    urlActions: string[];
    urlLimitations: string;
    emailExplanation: string;
    emailActions: string[];
    emailLimitations: string;
    phoneExplanation: string;
    phoneActions: string[];
    phoneLimitations: string;
    qrExplanationWithFactors: string;
    qrExplanationClean: string;
    qrDetectedTypeEvidence: string;
    qrActions: string[];
    qrLimitations: string;
  };
  qrTypes: Record<QrContentType, string>;
  factors: {
    credentialRequest: [string, string];
    artificialUrgency: [string, string];
    prizeLure: [string, string];
    paymentCollect: [string, string];
    fakeJob: [string, string];
    investment: [string, string];
    delivery: [string, string];
    remoteAccess: [string, string];
    embeddedLinks: [string, string];
    callbackNumber: [string, string];
    malformedUrl: [string, string];
    missingHttps: [string, string];
    rawIp: [string, string];
    urlShortener: [string, string];
    suspiciousTld: [string, string];
    punycode: [string, string];
    atSymbol: [string, string];
    excessiveSubdomains: [string, string];
    brandLookalike: [string, string];
    sensitiveKeywordsUrl: [string, string];
    longUrl: [string, string];
    freeWebmailBrand: [string, string];
    senderLookalike: [string, string];
    riskyAttachment: [string, string];
    malformedSender: [string, string];
    nonStandardPhone: [string, string];
    unsolicitedHelpline: [string, string];
    deceptivePaymentQr: [string, string];
    prefilledAmountQr: [string, string];
    highValueAmountQr: [string, string];
    missingPayeeQr: [string, string];
    hiddenShortlinkQr: [string, string];
    suspiciousPaymentLinkQr: [string, string];
    cryptoQr: [string, string];
    openWifiQr: [string, string];
    wepWifiQr: [string, string];
    suspiciousSsidQr: [string, string];
    smsTriggerQr: [string, string];
    openPhishMatch: [string, string];
    urlhausMatch: [string, string];
    abuseIpDbMatch: [string, string];
    otxMatch: [string, string];
    vtDetections: [string, string];
    aiContextual: [string, string];
  };
}

const SERVER_COPY: Record<LanguageCode, ServerLocaleCopy> = {
  en: {
    errors: {
      rateLimit: 'Too many investigation requests. Please wait a minute before trying again.',
      invalidMessage: 'Please provide a message between 4 and 8000 characters.',
      invalidUrl: 'Please enter a valid URL (4 to 2048 characters).',
      invalidEmail: 'Please provide sender email, subject, or email body to analyze.',
      invalidPhone: 'Please enter a phone number or suspicious call context to investigate.',
      invalidQr: 'Please provide decoded QR content (2 to 4000 characters) to investigate.',
      invalidChat: 'Please enter a question under 4000 characters.',
      aiMissing: 'No free AI provider API key is configured. Set GROQ_API_KEY (recommended primary), SAMBANOVA_API_KEY, or OPENROUTER_API_KEY in Settings > Secrets to enable AI-powered contextual analysis.',
      aiAllUnavailable: 'All configured AI providers are temporarily busy or unreachable. Deterministic heuristic and threat-intelligence results are shown below.',
      aiAuthError: 'AI provider authentication failed (HTTP 401/403). Please verify your API key in Settings > Secrets.',
      aiRateLimited: 'AI provider free-tier rate limit or quota reached. Showing deterministic heuristic results; please retry shortly.',
      aiValidationError: 'AI request was rejected due to invalid input parameters. Showing heuristic results.',
      aiInvalidJson: 'AI provider returned an unstructured response. Showing deterministic heuristic results below.',
      aiEmpty: 'AI provider returned an empty response.',
      aiFailed: 'AI contextual analysis unavailable: {msg}',
      cyberGuardEmpty: 'CyberGuard AI returned an empty response.',
      cyberGuardFailed: 'CyberGuard AI error: {msg}',
      cyberGuardHighDemand: 'All configured AI providers are temporarily experiencing high demand. Please retry in a few moments.',
      cyberGuardRateLimited: 'Free-tier AI rate limit reached. Please wait briefly before sending another question.',
      cyberGuardAuthError: 'AI provider authentication failed. Please check your configured API key in Settings > Secrets.',
      cyberGuardValidationError: 'Could not process that question due to request formatting limits.',
    },
    notices: {
      httpsNote: 'HTTPS encryption protects data in transit between your browser and the server, but HTTPS alone NEVER guarantees a website is legitimate—phishing sites routinely use free SSL certificates.',
      malformedHttpsNote: 'URL syntax is malformed. Note that valid HTTPS alone never guarantees a site is safe—phishing sites routinely obtain SSL/TLS certificates.',
      phonePatternNotice: 'Pattern-based risk indicators identify suspicious wording or impersonation cues only. They do NOT query private telecom registries or verify criminal identity.',
      qrSafetyNotice: 'Decoded content is displayed strictly as plain text. CIPHER MATRIX never opens QR links or initiates payments automatically.',
      urlhausNotConfigured: 'URLhaus lookup not checked (optional URLHAUS_AUTH_KEY not configured — not a guarantee of safety).',
      urlhausFlagged: 'Flagged by URLhaus malware database ({threat}).',
      urlhausClean: 'No match in URLhaus database (not a guarantee of safety).',
      urlhausFailed: 'URLhaus lookup unavailable ({status}) — never interpret an incomplete check as safe.',
      abuseIpDbNotApplicable: 'AbuseIPDB applies only to raw IPv4/IPv6 addresses (skipped for domain hostname).',
      abuseIpDbPrivateIp: 'Private or reserved IP range skipped from external reputation queries.',
      abuseIpDbNotConfigured: 'AbuseIPDB lookup not checked (optional ABUSEIPDB_API_KEY not configured — not a guarantee of safety).',
      abuseIpDbFlagged: 'AbuseIPDB flagged IP ({score}% abuse confidence across {reports} reports).',
      abuseIpDbClean: 'AbuseIPDB reports {score}% abuse confidence ({reports} reports) — not a guarantee of safety.',
      abuseIpDbFailed: 'AbuseIPDB lookup unavailable ({status}) — failure does not imply the IP is safe.',
      otxNotConfigured: 'AlienVault OTX lookup not checked (optional OTX_API_KEY not configured — not a guarantee of safety).',
      otxInvalidIndicator: 'Indicator could not be queried in AlienVault OTX.',
      otxFlagged: 'AlienVault OTX matched {pulses} threat pulse(s).',
      otxClean: 'No active AlienVault OTX threat pulses found (not a guarantee of safety).',
      otxFailed: 'AlienVault OTX lookup unavailable ({status}) — failure does not imply safety.',
      openPhishFlagged: 'Exact URL match found in live OpenPhish phishing feed.',
      openPhishClean: 'No exact match in current OpenPhish feed (not a guarantee of safety).',
      openPhishFailed: 'OpenPhish feed temporarily unavailable — never interpret a failed check as safe.',
      vtNotConfigured: 'Optional VIRUSTOTAL_API_KEY (non-commercial) not configured; heuristic checks applied.',
      vtReport: 'VirusTotal report: {malicious} malicious, {suspicious} suspicious detections.',
      vtHttpError: 'VirusTotal lookup unavailable (HTTP {status}) — failure does not imply safety.',
      vtFailed: 'VirusTotal lookup timed out or failed — never interpret a failed check as safe.',
    },
    detectedLangs: {
      autoPattern: 'Auto-detected via pattern rules',
      urlTechnical: 'URL / Technical',
      qrTechnical: 'QR Payload / Technical',
    },
    fallbacks: {
      messageExplanation: 'Rule-based heuristic scan completed. Configure a free AI provider key (such as GROQ_API_KEY) in Settings > Secrets for full multilingual AI contextual explanation.',
      messageActions: [
        'Do not click unverified links or share OTPs, PINs, or passwords.',
        'Independently verify claims through the official organization website or app.',
      ],
      messageLimitations: 'This score is a heuristic assessment combining pattern matching and AI analysis, not a statistically validated probability.',
      urlExplanation: 'URL structural inspection completed. Note that HTTPS encryption alone never guarantees a website is safe.',
      urlActions: [
        'Do not open suspicious URLs or enter credentials on unverified domains.',
        'Type official bank or government URLs manually rather than clicking message links.',
      ],
      urlLimitations: 'This tool inspects URL structure safely without automatically visiting or executing the target webpage. Scores are heuristic assessments.',
      emailExplanation: 'Email structural and keyword heuristics completed. Verify sender domain authenticity before replying or clicking links.',
      emailActions: [
        'Inspect the actual sender domain rather than the display name.',
        'Never download unexpected attachments or reset passwords from emailed links.',
      ],
      emailLimitations: 'Email header SPF/DKIM/DMARC records are not directly queried from raw mail servers here; scores are heuristic assessments.',
      phoneExplanation: 'Phone format and call-pretext pattern validation completed. Always verify customer care numbers via official banking apps or cards.',
      phoneActions: [
        'Never share OTPs, PINs, or remote screen-sharing access with unsolicited callers.',
        'Verify customer support numbers only from official websites or the back of your card.',
      ],
      phoneLimitations: 'Pattern checks cannot query private telecom subscriber registries or verify whether a phone number is tied to an official law-enforcement record.',
      qrExplanationWithFactors: 'Decoded {type} QR payload safely without opening links or triggering payments. Review the detected structural or contextual risk indicators below before acting.',
      qrExplanationClean: 'Decoded {type} QR payload safely without opening links or triggering payments. No obvious structural phishing or deceptive payment indicators were triggered by local heuristics.',
      qrDetectedTypeEvidence: 'Detected QR type: {type}',
      qrActions: [
        'Inspect the plain-text decoded URL or payee address carefully before visiting or paying.',
        'Never authorize a payment QR code expecting to receive money or refunds.',
        'Avoid connecting to unencrypted public Wi-Fi QR networks for banking or logins.',
      ],
      qrLimitations: 'CIPHER MATRIX decodes and inspects QR payloads safely without visiting target URLs or executing payment URIs. Heuristic scores are advisory indicators, not guarantees.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI Payment URI',
      'Payment Link': 'Payment Link',
      'Contact Details': 'Contact Details',
      'Wi-Fi Credentials': 'Wi-Fi Credentials',
      'Communication Action': 'Communication Action',
      'Plain Text': 'Plain Text',
    },
    factors: {
      credentialRequest: ['Credential or OTP Request', 'Requests sensitive authentication secrets (OTP, PIN, CVV, or password).'],
      artificialUrgency: ['Artificial Urgency or Account Threat', 'Uses high-pressure deadlines or account suspension threats to rush action.'],
      prizeLure: ['Unsolicited Prize or Lottery Lure', 'Promises unexpected cash rewards, lottery winnings, or cashback prizes.'],
      paymentCollect: ['Payment Collect Manipulation', 'References payment handles, QR codes, or PIN entry to receive money (a classic payment reversal trap).'],
      fakeJob: ['Unverified Job or Task-Income Offer', 'Promises high daily earnings for minimal effort or requests upfront registration fees.'],
      investment: ['Guaranteed High-Return Investment Claim', 'Promises unrealistic or risk-free financial returns.'],
      delivery: ['Delivery / Customs Fee Pretext', 'Claims a parcel is held and requests link verification or small fee payment.'],
      remoteAccess: ['Remote Access or APK Installation Request', 'Asks the user to install remote-control tools or unverified APK files.'],
      embeddedLinks: ['Embedded Link Presence', 'Detected {count} embedded URL(s) requiring verification.'],
      callbackNumber: ['Urgent Callback Number', 'Combines urgent verification claims with a callback phone number.'],
      malformedUrl: ['Malformed URL Structure', 'The submitted URL could not be parsed cleanly as a standard web address.'],
      missingHttps: ['Missing HTTPS Encryption', 'Uses unencrypted HTTP rather than HTTPS, exposing transmitted data.'],
      rawIp: ['Raw IP Address Hostname', 'Uses a numeric IP address instead of a verifiable domain name.'],
      urlShortener: ['URL Shortener Obscuration', 'Shortened links conceal the true destination domain and redirect path.'],
      suspiciousTld: ['High-Abuse Top-Level Domain (.{tld})', 'The .{tld} domain extension is frequently observed in disposable phishing campaigns.'],
      punycode: ['Internationalized Punycode (IDN Homograph Risk)', 'Domain contains xn-- encoding, which can visually mimic legitimate characters.'],
      atSymbol: ['Credential / @ Redirect Trick', 'URL contains an @ symbol, which browsers interpret as userinfo before the real host.'],
      excessiveSubdomains: ['Excessive Subdomain Nesting', 'Contains {count} subdomains, often used to disguise the registrable root domain.'],
      brandLookalike: ['Potential Brand Lookalike ({brand})', 'Hostname closely resembles or embeds "{brand}" outside its official domain.'],
      sensitiveKeywordsUrl: ['Sensitive Action Keywords in URL', 'URL path or host combines authentication/financial keywords with structural anomalies.'],
      longUrl: ['Unusually Long URL', 'Long URLs with extensive parameters are often used to obfuscate redirect targets.'],
      freeWebmailBrand: ['Official Brand Claim from Free Webmail Domain', 'Content references "{brand}" while sender uses public webmail ({domain}) instead of an official corporate domain.'],
      senderLookalike: ['Sender Domain Lookalike ({brand})', 'Sender domain "{domain}" appears to mimic "{brand}".'],
      riskyAttachment: ['High-Risk Attachment Extension Referenced', 'References executable, script, archive, or macro-enabled attachment formats.'],
      malformedSender: ['Malformed Sender Email Address', 'The sender address does not follow a valid domain format.'],
      nonStandardPhone: ['Non-Standard Phone Number Format', 'Number does not match standard E.164, toll-free, or Indian 10-digit numbering format.'],
      unsolicitedHelpline: ['Unsolicited Helpline or Authority Pretext', 'Number is paired with customer care, refund, disconnection, or authority impersonation claims.'],
      deceptivePaymentQr: ['Deceptive Payment URI Context', 'QR payment URI embeds refund, cashback, prize, or support keywords—remember scanning a payment QR only SENDS money, never receives funds.'],
      prefilledAmountQr: ['Pre-Filled Payment Amount Request', 'QR code encodes a fixed outgoing transfer request of {currency} {amount}. Verify payee before authorizing.'],
      highValueAmountQr: ['High-Value Pre-Filled Payment', 'Encodes a high pre-filled transfer amount ({amount}); confirm this is not an unexpected payment redirection.'],
      missingPayeeQr: ['Malformed or Incomplete Payment Payee Address', 'Payment URI is missing a clear payee identifier (pa parameter).'],
      hiddenShortlinkQr: ['Hidden Destination via QR Shortlink', 'QR codes already obscure URLs visually; combining a QR code with a URL shortener completely hides the final destination.'],
      suspiciousPaymentLinkQr: ['Suspicious Payment Redirection Link', 'QR points to a payment or checkout link showing structural anomalies or unverified domain cues.'],
      cryptoQr: ['Irreversible Cryptocurrency Payment QR', 'Encodes a {scheme} wallet transfer address; crypto transfers cannot be reversed if sent to an impersonator.'],
      openWifiQr: ['Unencrypted Open Wi-Fi Network QR', 'Connects devices to an open Wi-Fi network without encryption, exposing unencrypted traffic to interception.'],
      wepWifiQr: ['Obsolete WEP Wi-Fi Encryption', 'WEP encryption is broken and unsafe for sensitive logins or banking.'],
      suspiciousSsidQr: ['Suspicious Public Wi-Fi SSID Name', 'Network name "{ssid}" resembles an unverified public or brand lure hotspot.'],
      smsTriggerQr: ['Pre-Composed SMS Trigger QR', 'Scanning triggers a pre-filled SMS action—review recipient and message text carefully before sending.'],
      openPhishMatch: ['OpenPhish Phishing Feed Match', '{note}'],
      urlhausMatch: ['URLhaus Malware Database Match', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP Reputation Match', '{note}'],
      otxMatch: ['AlienVault OTX Threat Pulse Match', '{note}'],
      vtDetections: ['VirusTotal Malicious Detections', '{note}'],
      aiContextual: ['AI Contextual Risk Assessment', 'Contextual language & social-engineering assessment contributed {score}/100 (60% hybrid weight).'],
    },
  },
  kn: {
    errors: {
      rateLimit: 'ಹಲವು ತನಿಖಾ ವಿನಂತಿಗಳು ಬಂದಿವೆ. ದಯವಿಟ್ಟು ಒಂದು ನಿಮಿಷ ಕಾದು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      invalidMessage: 'ದಯವಿಟ್ಟು 4 ರಿಂದ 8000 ಅಕ್ಷರಗಳ ನಡುವಿನ ಸಂದೇಶವನ್ನು ನೀಡಿ.',
      invalidUrl: 'ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ URL ನಮೂದಿಸಿ (4 ರಿಂದ 2048 ಅಕ್ಷರಗಳು).',
      invalidEmail: 'ವಿಶ್ಲೇಷಿಸಲು ದಯವಿಟ್ಟು ಕಳುಹಿಸುವವರ ಇಮೇಲ್, ವಿಷಯ ಅಥವಾ ಇಮೇಲ್ ಪಠ್ಯವನ್ನು ನೀಡಿ.',
      invalidPhone: 'ತನಿಖೆ ಮಾಡಲು ದಯವಿಟ್ಟು ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಸಂಶಯಾಸ್ಪದ ಕರೆಯ ವಿವರವನ್ನು ನಮೂದಿಸಿ.',
      invalidQr: 'ತನಿಖೆ ಮಾಡಲು ದಯವಿಟ್ಟು ಡಿಕೋಡ್ ಮಾಡಿದ QR ವಿವರವನ್ನು (2 ರಿಂದ 4000 ಅಕ್ಷರಗಳು) ನೀಡಿ.',
      invalidChat: 'ದಯವಿಟ್ಟು 4000 ಅಕ್ಷರಗಳ ಒಳಗಿನ ಪ್ರಶ್ನೆಯನ್ನು ನಮೂದಿಸಿ.',
      aiMissing: 'ಯಾವುದೇ ಉಚಿತ AI ಪೂರೈಕೆದಾರ API ಕೀ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ. AI ವಿಶ್ಲೇಷಣೆಗಾಗಿ Settings > Secrets ನಲ್ಲಿ GROQ_API_KEY (ಅಥವಾ SAMBANOVA_API_KEY / OPENROUTER_API_KEY) ಹೊಂದಿಸಿ.',
      aiAllUnavailable: 'ಕಾನ್ಫಿಗರ್ ಮಾಡಲಾದ ಎಲ್ಲಾ AI ಪೂರೈಕೆದಾರರು ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ನಿಯಮ-ಆಧಾರಿತ ಮತ್ತು ಬೆದರಿಕೆ-ಗುಪ್ತಚರ ಫಲಿತಾಂಶಗಳನ್ನು ಕೆಳಗೆ ತೋರಿಸಲಾಗಿದೆ.',
      aiAuthError: 'AI ಪೂರೈಕೆದಾರರ ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ (HTTP 401/403). Settings > Secrets ನಲ್ಲಿ ನಿಮ್ಮ API ಕೀ ಪರಿಶೀಲಿಸಿ.',
      aiRateLimited: 'ಉಚಿತ AI ಸೇವೆಯ ದರ ಮಿತಿ ತಲುಪಿದೆ. ನಿಯಮ-ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ; ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      aiValidationError: 'ಅಮಾನ್ಯ ವಿನಂತಿ ನಿಯತಾಂಕಗಳಿಂದ AI ವಿನಂತಿ ತಿರಸ್ಕರಿಸಲ್ಪಟ್ಟಿದೆ.',
      aiInvalidJson: 'AI ಪೂರೈಕೆದಾರರು ಅಮಾನ್ಯ ಸ್ವರೂಪದ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಿದ್ದಾರೆ. ಸ್ಥಳೀಯ ವಿಶ್ಲೇಷಣೆಯನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      aiEmpty: 'AI ಪೂರೈಕೆದಾರರು ಖಾಲಿ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೀಡಿದ್ದಾರೆ.',
      aiFailed: 'AI ವಿಶ್ಲೇಷಣೆ ಲಭ್ಯವಿಲ್ಲ: {msg}',
      cyberGuardEmpty: 'ಸೈಬರ್‌ಗಾರ್ಡ್ AI ಖಾಲಿ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ನೀಡಿದೆ.',
      cyberGuardFailed: 'ಸೈಬರ್‌ಗಾರ್ಡ್ AI ದೋಷ: {msg}',
      cyberGuardHighDemand: 'ಎಲ್ಲಾ AI ಪೂರೈಕೆದಾರರು ತಾತ್ಕಾಲಿಕವಾಗಿ ಹೆಚ್ಚಿನ ಬೇಡಿಕೆಯಲ್ಲಿವೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      cyberGuardRateLimited: 'ಉಚಿತ AI ದರ ಮಿತಿ ತಲುಪಿದೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಕಾದು ಮತ್ತೆ ಕೇಳಿ.',
      cyberGuardAuthError: 'AI ದೃಢೀಕರಣ ವಿಫಲವಾಗಿದೆ. Settings > Secrets ನಲ್ಲಿ API ಕೀ ಪರಿಶೀಲಿಸಿ.',
      cyberGuardValidationError: 'ವಿನಂತಿ ವಿನ್ಯಾಸ ಮಿತಿಯಿಂದ ಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
    },
    notices: {
      httpsNote: 'HTTPS ಎನ್‌ಕ್ರಿಪ್ಶನ್ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಮತ್ತು ಸರ್ವರ್ ನಡುವಿನ ದತ್ತಾಂಶವನ್ನು ಮಾತ್ರ ರಕ್ಷಿಸುತ್ತದೆ, ಆದರೆ HTTPS ಮಾತ್ರ ವೆಬ್‌ಸೈಟ್ ನೈಜವಾಗಿದೆ ಎಂದು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ—ಫಿಶಿಂಗ್ ಸೈಟ್‌ಗಳೂ ಉಚಿತ SSL ಪ್ರಮಾಣಪತ್ರ ಬಳಸುತ್ತವೆ.',
      malformedHttpsNote: 'URL ವಿನ್ಯಾಸ ದೋಷಪೂರಿತವಾಗಿದೆ. ಮಾನ್ಯ HTTPS ಮಾತ್ರ ಸೈಟ್ ಸುರಕ್ಷಿತ ಎಂದು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.',
      phonePatternNotice: 'ಮಾದರಿ-ಆಧಾರಿತ ಅಪಾಯ ಸೂಚಕಗಳು ಸಂಶಯಾಸ್ಪದ ಪದಗಳು ಅಥವಾ ಅನುಕರಣೆಯ ಸುಳಿವುಗಳನ್ನು ಮಾತ್ರ ಗುರುತಿಸುತ್ತವೆ. ಅವು ಖಾಸಗಿ ಟೆಲಿಕಾಂ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದಿಲ್ಲ.',
      qrSafetyNotice: 'ಡಿಕೋಡ್ ಮಾಡಿದ ವಿವರವನ್ನು ಸರಳ ಪಠ್ಯವಾಗಿ ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ. CIPHER MATRIX ಎಂದಿಗೂ QR ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯುವುದಿಲ್ಲ ಅಥವಾ ಪಾವತಿಗಳನ್ನು ಪ್ರಾರಂಭಿಸುವುದಿಲ್ಲ.',
      urlhausNotConfigured: 'URLhaus ಪರಿಶೀಲನೆ ನಡೆಸಲಾಗಿಲ್ಲ (ಐಚ್ಛಿಕ URLHAUS_AUTH_KEY ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ — ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      urlhausFlagged: 'URLhaus ಮಾಲ್‌ವೇರ್ ಡೇಟಾಬೇಸ್‌ನಿಂದ ಎಚ್ಚರಿಕೆ ಗುರುತಿಸಲಾಗಿದೆ ({threat}).',
      urlhausClean: 'URLhaus ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ (ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      urlhausFailed: 'URLhaus ಪರಿಶೀಲನೆ ಲಭ್ಯವಿಲ್ಲ ({status}) — ಅಪೂರ್ಣ ಪರಿಶೀಲನೆಯನ್ನು ಸುರಕ್ಷಿತವೆಂದು ಭಾವಿಸಬೇಡಿ.',
      abuseIpDbNotApplicable: 'AbuseIPDB ಕೇವಲ ನೇರ IPv4/IPv6 ವಿಳಾಸಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ (ಡೊಮೇನ್‌ಗೆ ಬಿಡಲಾಗಿದೆ).',
      abuseIpDbPrivateIp: 'ಖಾಸಗಿ ಅಥವಾ ಮೀಸಲು IP ವ್ಯಾಪ್ತಿಯನ್ನು ಬಾಹ್ಯ ಪರಿಶೀಲನೆಯಿಂದ ಬಿಡಲಾಗಿದೆ.',
      abuseIpDbNotConfigured: 'AbuseIPDB ಪರಿಶೀಲನೆ ನಡೆಸಲಾಗಿಲ್ಲ (ಐಚ್ಛಿಕ ABUSEIPDB_API_KEY ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ — ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      abuseIpDbFlagged: 'AbuseIPDB IP ಅನ್ನು ಗುರುತಿಸಿದೆ ({reports} ವರದಿಗಳಲ್ಲಿ {score}% ದುರುಪಯೋಗ ವಿಶ್ವಾಸ).',
      abuseIpDbClean: 'AbuseIPDB ವರದಿ: {score}% ದುರುಪಯೋಗ ವಿಶ್ವಾಸ ({reports} ವರದಿಗಳು) — ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ.',
      abuseIpDbFailed: 'AbuseIPDB ಪರಿಶೀಲನೆ ಲಭ್ಯವಿಲ್ಲ ({status}) — ವಿಫಲತೆಯು IP ಸುರಕ್ಷಿತವೆಂದು ಅರ್ಥವಲ್ಲ.',
      otxNotConfigured: 'AlienVault OTX ಪರಿಶೀಲನೆ ನಡೆಸಲಾಗಿಲ್ಲ (ಐಚ್ಛಿಕ OTX_API_KEY ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ — ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      otxInvalidIndicator: 'AlienVault OTX ನಲ್ಲಿ ಸೂಚಕವನ್ನು ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      otxFlagged: 'AlienVault OTX ನಲ್ಲಿ {pulses} ಬೆದರಿಕೆ ಪಲ್ಸ್(ಗಳು) ಕಂಡುಬಂದಿವೆ.',
      otxClean: 'AlienVault OTX ನಲ್ಲಿ ಸಕ್ರಿಯ ಬೆದರಿಕೆ ಪಲ್ಸ್ ಕಂಡುಬಂದಿಲ್ಲ (ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      otxFailed: 'AlienVault OTX ಪರಿಶೀಲನೆ ಲಭ್ಯವಿಲ್ಲ ({status}) — ವಿಫಲತೆಯು ಸುರಕ್ಷತೆಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.',
      openPhishFlagged: 'ಲೈವ್ OpenPhish ಫಿಶಿಂಗ್ ಫೀಡ್‌ನಲ್ಲಿ ನಿಖರ URL ಹೊಂದಾಣಿಕೆ ಕಂಡುಬಂದಿದೆ.',
      openPhishClean: 'ಪ್ರಸ್ತುತ OpenPhish ಫೀಡ್‌ನಲ್ಲಿ ನಿಖರ ಹೊಂದಾಣಿಕೆ ಇಲ್ಲ (ಸುರಕ್ಷತೆಯ ಖಾತರಿಯಲ್ಲ).',
      openPhishFailed: 'OpenPhish ಫೀಡ್ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ — ವಿಫಲವಾದ ಪರಿಶೀಲನೆಯನ್ನು ಸುರಕ್ಷಿತವೆಂದು ಭಾವಿಸಬೇಡಿ.',
      vtNotConfigured: 'ಐಚ್ಛಿಕ VIRUSTOTAL_API_KEY ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ; ರಚನಾತ್ಮಕ ನಿಯಮಗಳನ್ನು ಅನ್ವಯಿಸಲಾಗಿದೆ.',
      vtReport: 'VirusTotal ವರದಿ: {malicious} ಹಾನಿಕಾರಕ, {suspicious} ಸಂಶಯಾಸ್ಪದ ಪತ್ತೆಗಳು.',
      vtHttpError: 'VirusTotal ಪರಿಶೀಲನೆ ಲಭ್ಯವಿಲ್ಲ (HTTP {status}) — ವಿಫಲತೆಯು ಸುರಕ್ಷತೆಯನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.',
      vtFailed: 'VirusTotal ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ ಅಥವಾ ಸಮಯ ಮೀರಿದೆ — ಸುರಕ್ಷಿತವೆಂದು ಭಾವಿಸಬೇಡಿ.',
    },
    detectedLangs: {
      autoPattern: 'ನಿಯಮಗಳ ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತ ಪತ್ತೆ',
      urlTechnical: 'URL / ತಾಂತ್ರಿಕ',
      qrTechnical: 'QR ವಿವರ / ತಾಂತ್ರಿಕ',
    },
    fallbacks: {
      messageExplanation: 'ನಿಯಮ-ಆಧಾರಿತ ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣಗೊಂಡಿದೆ. ಪೂರ್ಣ ಬಹುಭಾಷಾ AI ವಿವರಣೆಗಾಗಿ Settings > Secrets ನಲ್ಲಿ GROQ_API_KEY ನಂತಹ ಉಚಿತ AI ಕೀ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ.',
      messageActions: [
        'ಅನಧಿಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ ಅಥವಾ OTP, ಪಿನ್, ಪಾಸ್‌ವರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ಅಧಿಕೃತ ಸಂಸ್ಥೆಯ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಆ್ಯಪ್ ಮೂಲಕ ಮಾಹಿತಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
      ],
      messageLimitations: 'ಈ ಅಂಕವು ಮಾದರಿ ಹೊಂದಾಣಿಕೆ ಮತ್ತು AI ವಿಶ್ಲೇಷಣೆಯ ಮಾರ್ಗದರ್ಶಿ ಸೂಚಕವಾಗಿದೆ; ಶೇಕಡಾವಾರು ಖಚಿತ ಸಂಭವನೀಯತೆಯಲ್ಲ.',
      urlExplanation: 'URL ರಚನಾತ್ಮಕ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ. HTTPS ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಮಾತ್ರ ವೆಬ್‌ಸೈಟ್ ಸುರಕ್ಷಿತ ಎಂದು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.',
      urlActions: [
        'ಸಂಶಯಾಸ್ಪದ URL ಗಳನ್ನು ತೆರೆಯಬೇಡಿ ಅಥವಾ ಪರಿಶೀಲಿಸದ ಡೊಮೇನ್‌ಗಳಲ್ಲಿ ವಿವರ ನಮೂದಿಸಬೇಡಿ.',
        'ಸಂದೇಶದ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡುವ ಬದಲು ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ URL ಅನ್ನು ನೀವೇ ಟೈಪ್ ಮಾಡಿ.',
      ],
      urlLimitations: 'ಈ ಸಾಧನವು ಗುರಿ ವೆಬ್‌ಪುಟವನ್ನು ತೆರೆಯದೆಯೇ URL ರಚನೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
      emailExplanation: 'ಇಮೇಲ್ ರಚನಾತ್ಮಕ ಮತ್ತು ಕೀವರ್ಡ್ ವಿಶ್ಲೇಷಣೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಪ್ರತ್ಯುತ್ತರಿಸುವ ಅಥವಾ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡುವ ಮೊದಲು ಕಳುಹಿಸುವವರ ಡೊಮೇನ್ ಪರಿಶೀಲಿಸಿ.',
      emailActions: [
        'ಪ್ರದರ್ಶನ ಹೆಸರಿನ ಬದಲು ನಿಜವಾದ ಕಳುಹಿಸುವವರ ಡೊಮೇನ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ.',
        'ಅನಿರೀಕ್ಷಿತ ಅಟ್ಯಾಚ್‌ಮೆಂಟ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ ಅಥವಾ ಇಮೇಲ್ ಲಿಂಕ್‌ಗಳಿಂದ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಬೇಡಿ.',
      ],
      emailLimitations: 'ಇಲ್ಲಿ ಮೇಲ್ ಸರ್ವರ್‌ಗಳಿಂದ ನೇರವಾಗಿ SPF/DKIM/DMARC ದಾಖಲೆಗಳನ್ನು ಪ್ರಶ್ನಿಸಲಾಗುವುದಿಲ್ಲ; ಅಂಕಗಳು ಮಾರ್ಗದರ್ಶಿ ಸೂಚಕಗಳಾಗಿವೆ.',
      phoneExplanation: 'ಫೋನ್ ವಿನ್ಯಾಸ ಮತ್ತು ಕರೆ-ನೆಪ ಮಾದರಿ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗಳನ್ನು ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಅಥವಾ ಕಾರ್ಡ್ ಮೂಲಕವೇ ಪರಿಶೀಲಿಸಿ.',
      phoneActions: [
        'ಅಪರಿಚಿತ ಕರೆ ಮಾಡುವವರೊಂದಿಗೆ OTP, ಪಿನ್ ಅಥವಾ ರಿಮೋಟ್ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಪ್ರವೇಶವನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಿಂದ ಮಾತ್ರ ಗ್ರಾಹಕ ಸೇವಾ ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
      phoneLimitations: 'ಮಾದರಿ ಪರಿಶೀಲನೆಗಳು ಖಾಸಗಿ ಟೆಲಿಕಾಂ ಚಂದಾದಾರರ ದಾಖಲೆಗಳನ್ನು ಪ್ರಶ್ನಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
      qrExplanationWithFactors: 'ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯದೆ ಅಥವಾ ಪಾವತಿ ಆರಂಭಿಸದೆ {type} QR ವಿವರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಡಿಕೋಡ್ ಮಾಡಲಾಗಿದೆ. ಕ್ರಮ ಕೈಗೊಳ್ಳುವ ಮೊದಲು ಕೆಳಗಿನ ಅಪಾಯ ಸೂಚಕಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      qrExplanationClean: 'ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯದೆ ಅಥವಾ ಪಾವತಿ ಆರಂಭಿಸದೆ {type} QR ವಿವರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಡಿಕೋಡ್ ಮಾಡಲಾಗಿದೆ. ಸ್ಥಳೀಯ ನಿಯಮಗಳಲ್ಲಿ ಸ್ಪಷ್ಟ ಫಿಶಿಂಗ್ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
      qrDetectedTypeEvidence: 'ಪತ್ತೆಯಾದ QR ಪ್ರಕಾರ: {type}',
      qrActions: [
        'ಭೇಟಿ ನೀಡುವ ಅಥವಾ ಪಾವತಿಸುವ ಮೊದಲು ಡಿಕೋಡ್ ಮಾಡಿದ URL ಅಥವಾ ಪಾವತಿ ವಿಳಾಸವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.',
        'ಹಣ ಅಥವಾ ರೀಫಂಡ್ ಪಡೆಯಲು ಎಂದಿಗೂ ಪಾವತಿ QR ಕೋಡ್ ಅನುಮೋದಿಸಬೇಡಿ.',
        'ಬ್ಯಾಂಕಿಂಗ್ ಅಥವಾ ಲಾಗಿನ್‌ಗಳಿಗಾಗಿ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗದ ಸಾರ್ವಜನಿಕ Wi-Fi QR ನೆಟ್‌ವರ್ಕ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸಬೇಡಿ.',
      ],
      qrLimitations: 'CIPHER MATRIX ಗುರಿ URL ಗಳಿಗೆ ಭೇಟಿ ನೀಡದೆ QR ವಿವರಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಡಿಕೋಡ್ ಮಾಡಿ ಪರಿಶೀಲಿಸುತ್ತದೆ.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI ಪಾವತಿ URI',
      'Payment Link': 'ಪಾವತಿ ಲಿಂಕ್',
      'Contact Details': 'ಸಂಪರ್ಕ ವಿವರಗಳು',
      'Wi-Fi Credentials': 'Wi-Fi ವಿವರಗಳು',
      'Communication Action': 'ಸಂವಹನ ಕ್ರಿಯೆ',
      'Plain Text': 'ಸರಳ ಪಠ್ಯ',
    },
    factors: {
      credentialRequest: ['ರುಜುವಾತು ಅಥವಾ OTP ವಿನಂತಿ', 'ಸೂಕ್ಷ್ಮ ದೃಢೀಕರಣ ರಹಸ್ಯಗಳನ್ನು (OTP, ಪಿನ್, CVV, ಪಾಸ್‌ವರ್ಡ್) ಕೇಳುತ್ತದೆ.'],
      artificialUrgency: ['ಕೃತಕ ತುರ್ತು ಅಥವಾ ಖಾತೆ ಬೆದರಿಕೆ', 'ತಕ್ಷಣದ ಕ್ರಮಕ್ಕೆ ಒತ್ತಾಯಿಸಲು ಗಡುವು ಅಥವಾ ಖಾತೆ ಸ್ಥಗಿತದ ಬೆದರಿಕೆ ಬಳಸುತ್ತದೆ.'],
      prizeLure: ['ಅಪೇಕ್ಷಿಸದ ಬಹುಮಾನ ಅಥವಾ ಲಾಟರಿ ಆಮಿಷ', 'ಅನಿರೀಕ್ಷಿತ ನಗದು ಬಹುಮಾನ, ಲಾಟರಿ ಗೆಲುವು ಅಥವಾ ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಭರವಸೆ ನೀಡುತ್ತದೆ.'],
      paymentCollect: ['ಪಾವತಿ ಸಂಗ್ರಹ ಕುತಂತ್ರ', 'ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಅಥವಾ ಪಿನ್ ನಮೂದಿಸಲು ಕೇಳುತ್ತದೆ (ಕ್ಲಾಸಿಕ್ ಹಣ ಕದಿಯುವ ಬಲೆ).'],
      fakeJob: ['ಪರಿಶೀಲಿಸದ ಉದ್ಯೋಗ ಅಥವಾ ಟಾಸ್ಕ್ ಆದಾಯ ಆಫರ್', 'ಕಡಿಮೆ ಶ್ರಮಕ್ಕೆ ಹೆಚ್ಚು ದೈನಂದಿನ ಆದಾಯ ಭರವಸೆ ಅಥವಾ ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುತ್ತದೆ.'],
      investment: ['ಖಚಿತ ಹೆಚ್ಚು-ಲಾಭದ ಹೂಡಿಕೆ ಹಕ್ಕು', 'ಅವಾಸ್ತವಿಕ ಅಥವಾ ಅಪಾಯ-ರಹಿತ ಆರ್ಥಿಕ ಲಾಭದ ಭರವಸೆ ನೀಡುತ್ತದೆ.'],
      delivery: ['ಡೆಲಿವರಿ / ಕಸ್ಟಮ್ಸ್ ಶುಲ್ಕದ ನೆಪ', 'ಪಾರ್ಸೆಲ್ ತಡೆಹಿಡಿಯಲಾಗಿದೆ ಎಂದು ಹೇಳಿ ಲಿಂಕ್ ಪರಿಶೀಲನೆ ಅಥವಾ ಶುಲ್ಕ ಪಾವತಿ ಕೇಳುತ್ತದೆ.'],
      remoteAccess: ['ರಿಮೋಟ್ ಆ್ಯಕ್ಸೆಸ್ ಅಥವಾ APK ಇನ್‌ಸ್ಟಾಲ್ ವಿನಂತಿ', 'ರಿಮೋಟ್-ಕಂಟ್ರೋಲ್ ಟೂಲ್ ಅಥವಾ ಅಪರಿಚಿತ APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕೇಳುತ್ತದೆ.'],
      embeddedLinks: ['ಒಳಗೊಂಡಿರುವ ಲಿಂಕ್‌ಗಳು', 'ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ {count} URL(ಗಳು) ಪತ್ತೆಯಾಗಿವೆ.'],
      callbackNumber: ['ತುರ್ತು ಮರಳಿ-ಕರೆ ಸಂಖ್ಯೆ', 'ತುರ್ತು ಪರಿಶೀಲನೆ ಹಕ್ಕುಗಳೊಂದಿಗೆ ಫೋನ್ ಸಂಖ್ಯೆಯನ್ನು ಸಂಯೋಜಿಸುತ್ತದೆ.'],
      malformedUrl: ['ದೋಷಪೂರಿತ URL ರಚನೆ', 'ಸಲ್ಲಿಸಿದ URL ಅನ್ನು ಪ್ರಮಾಣಿತ ವೆಬ್ ವಿಳಾಸವಾಗಿ ಪಾರ್ಸ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'],
      missingHttps: ['HTTPS ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಕೊರತೆ', 'HTTPS ಬದಲಿಗೆ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗದ HTTP ಬಳಸುತ್ತದೆ, ಇದು ದತ್ತಾಂಶವನ್ನು ಬಹಿರಂಗಪಡಿಸುತ್ತದೆ.'],
      rawIp: ['ನೇರ IP ವಿಳಾಸ ಹೋಸ್ಟ್‌ನೇಮ್', 'ಪರಿಶೀಲಿಸಬಹುದಾದ ಡೊಮೇನ್ ಹೆಸರಿನ ಬದಲಿಗೆ ಸಂಖ್ಯಾತ್ಮಕ IP ವಿಳಾಸ ಬಳಸುತ್ತದೆ.'],
      urlShortener: ['URL ಶಾರ್ಟ್‌ನರ್ ಮರೆಮಾಚುವಿಕೆ', 'ಶಾರ್ಟ್ ಲಿಂಕ್‌ಗಳು ನಿಜವಾದ ಗಮ್ಯಸ್ಥಾನ ಡೊಮೇನ್ ಅನ್ನು ಮರೆಮಾಡುತ್ತವೆ.'],
      suspiciousTld: ['ಹೆಚ್ಚು ದುರುಪಯೋಗದ TLD (.{tld})', '.{tld} ಡೊಮೇನ್ ವಿಸ್ತರಣೆಯನ್ನು ತಾತ್ಕಾಲಿಕ ಫಿಶಿಂಗ್ ಅಭಿಯಾನಗಳಲ್ಲಿ ಹೆಚ್ಚಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.'],
      punycode: ['ಪ್ಯೂನಿಕೋಡ್ (IDN ಹೋಮೋಗ್ರಾಫ್ ಅಪಾಯ)', 'ಡೊಮೇನ್ xn-- ಎನ್‌ಕೋಡಿಂಗ್ ಹೊಂದಿದ್ದು, ನೈಜ ಅಕ್ಷರಗಳನ್ನು ಅನುಕರಿಸಬಹುದು.'],
      atSymbol: ['ರುಜುವಾತು / @ ಮರುನಿರ್ದೇಶನ ತಂತ್ರ', 'URL ನಲ್ಲಿ @ ಚಿಹ್ನೆ ಇದೆ, ಇದು ನಿಜವಾದ ಹೋಸ್ಟ್ ಅನ್ನು ಮರೆಮಾಡಬಹುದು.'],
      excessiveSubdomains: ['ಅತಿಯಾದ ಸಬ್‌ಡೊಮೇನ್ ಬಳಕೆ', '{count} ಸಬ್‌ಡೊಮೇನ್‌ಗಳನ್ನು ಹೊಂದಿದ್ದು, ಮೂಲ ಡೊಮೇನ್ ಮರೆಮಾಡಲು ಬಳಸಲಾಗುತ್ತದೆ.'],
      brandLookalike: ['ಸಂಭಾವ್ಯ ಬ್ರಾಂಡ್ ಅನುಕರಣೆ ({brand})', 'ಹೋಸ್ಟ್ ಹೆಸರು ಅಧಿಕೃತ ಡೊಮೇನ್ ಹೊರಗೆ "{brand}" ಅನ್ನು ಅನುಕರಿಸುತ್ತದೆ.'],
      sensitiveKeywordsUrl: ['URL ನಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಕ್ರಿಯಾ ಪದಗಳು', 'URL ಪಥ ಅಥವಾ ಹೋಸ್ಟ್ ರಚನಾತ್ಮಕ ದೋಷಗಳೊಂದಿಗೆ ಹಣಕಾಸು/ಲಾಗಿನ್ ಪದಗಳನ್ನು ಹೊಂದಿದೆ.'],
      longUrl: ['ಅಸಾಮಾನ್ಯವಾಗಿ ಉದ್ದವಾದ URL', 'ಮರುನಿರ್ದೇಶನ ಗುರಿಗಳನ್ನು ಮರೆಮಾಡಲು ಉದ್ದವಾದ URL ಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.'],
      freeWebmailBrand: ['ಉಚಿತ ವೆಬ್‌ಮೇಲ್‌ನಿಂದ ಅಧಿಕೃತ ಬ್ರಾಂಡ್ ಹಕ್ಕು', 'ವಿಷಯವು "{brand}" ಅನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ ಆದರೆ ಕಳುಹಿಸುವವರು ಉಚಿತ ವೆಬ್‌ಮೇಲ್ ({domain}) ಬಳಸಿದ್ದಾರೆ.'],
      senderLookalike: ['ಕಳುಹಿಸುವವರ ಡೊಮೇನ್ ಅನುಕರಣೆ ({brand})', 'ಕಳುಹಿಸುವವರ ಡೊಮೇನ್ "{domain}" "{brand}" ಅನ್ನು ಅನುಕರಿಸುವಂತಿದೆ.'],
      riskyAttachment: ['ಹೆಚ್ಚು ಅಪಾಯದ ಅಟ್ಯಾಚ್‌ಮೆಂಟ್ ವಿಸ್ತರಣೆ', 'ಕಾರ್ಯಗತಗೊಳಿಸಬಹುದಾದ, ಸ್ಕ್ರಿಪ್ಟ್ ಅಥವಾ ಮ್ಯಾಕ್ರೋ-ಸಕ್ರಿಯ ಫೈಲ್‌ಗಳನ್ನು ಉಲ್ಲೇಖಿಸುತ್ತದೆ.'],
      malformedSender: ['ದೋಷಪೂರಿತ ಕಳುಹಿಸುವವರ ಇಮೇಲ್', 'ಕಳುಹಿಸುವವರ ವಿಳಾಸವು ಮಾನ್ಯ ಡೊಮೇನ್ ವಿನ್ಯಾಸವನ್ನು ಅನುಸರಿಸುವುದಿಲ್ಲ.'],
      nonStandardPhone: ['ಅಸಾಮಾನ್ಯ ಫೋನ್ ಸಂಖ್ಯೆ ವಿನ್ಯಾಸ', 'ಸಂಖ್ಯೆಯು ಪ್ರಮಾಣಿತ E.164, ಟೋಲ್-ಫ್ರೀ ಅಥವಾ ಭಾರತೀಯ 10-ಅಂಕಿಯ ವಿನ್ಯಾಸಕ್ಕೆ ಹೊಂದುವುದಿಲ್ಲ.'],
      unsolicitedHelpline: ['ಅನಧಿಕೃತ ಹೆಲ್ಪ್‌ಲೈನ್ ಅಥವಾ ಅಧಿಕಾರಿ ನೆಪ', 'ಕಸ್ಟಮರ್ ಕೇರ್, ರೀಫಂಡ್, ಸಂಪರ್ಕ ಕಡಿತ ಅಥವಾ ಅಧಿಕಾರಿ ಅನುಕರಣೆ ಹಕ್ಕುಗಳೊಂದಿಗೆ ಸಂಖ್ಯೆ ಇದೆ.'],
      deceptivePaymentQr: ['ಮೋಸದ ಪಾವತಿ URI ಸಂದರ್ಭ', 'QR ಪಾವತಿ URI ರೀಫಂಡ್, ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಅಥವಾ ಬಹುಮಾನ ಪದಗಳನ್ನು ಹೊಂದಿದೆ—ಪಾವತಿ QR ಕೇವಲ ಹಣ ಕಳುಹಿಸುತ್ತದೆ, ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ.'],
      prefilledAmountQr: ['ಮುಂಚಿತವಾಗಿ ತುಂಬಿದ ಪಾವತಿ ಮೊತ್ತ', 'QR ಕೋಡ್ {currency} {amount} ವರ್ಗಾವಣೆ ವಿನಂತಿಯನ್ನು ಹೊಂದಿದೆ. ದೃಢೀಕರಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.'],
      highValueAmountQr: ['ಹೆಚ್ಚು ಮೌಲ್ಯದ ಮುಂಚಿತ ಪಾವತಿ', 'ಹೆಚ್ಚಿನ ಮೊತ್ತವನ್ನು ({amount}) ಹೊಂದಿದೆ; ಇದು ಅನಿರೀಕ್ಷಿತ ಪಾವತಿ ಅಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.'],
      missingPayeeQr: ['ದೋಷಪೂರಿತ ಪಾವತಿ ಸ್ವೀಕರಿಸುವವರ ವಿಳಾಸ', 'ಪಾವತಿ URI ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಸ್ವೀಕರಿಸುವವರ ಗುರುತು (pa) ಇಲ್ಲ.'],
      hiddenShortlinkQr: ['QR ಶಾರ್ಟ್‌ಲಿಂಕ್ ಮೂಲಕ ಮರೆಮಾಡಿದ ಗುರಿ', 'QR ಕೋಡ್ ಜೊತೆ URL ಶಾರ್ಟ್‌ನರ್ ಸೇರಿಸುವುದರಿಂದ ಅಂತಿಮ ತಾಣ ಸಂಪೂರ್ಣವಾಗಿ ಮರೆಯಾಗುತ್ತದೆ.'],
      suspiciousPaymentLinkQr: ['ಸಂಶಯಾಸ್ಪದ ಪಾವತಿ ಮರುನಿರ್ದೇಶನ ಲಿಂಕ್', 'QR ರಚನಾತ್ಮಕ ದೋಷಗಳನ್ನು ಹೊಂದಿರುವ ಪಾವತಿ ಲಿಂಕ್‌ಗೆ ಸೂಚಿಸುತ್ತದೆ.'],
      cryptoQr: ['ಮರಳಿ ಪಡೆಯಲಾಗದ ಕ್ರಿಪ್ಟೋ ಪಾವತಿ QR', '{scheme} ವಾಲೆಟ್ ವಿಳಾಸವನ್ನು ಹೊಂದಿದೆ; ವಂಚಕರಿಗೆ ಕಳುಹಿಸಿದರೆ ಮರಳಿ ಪಡೆಯಲಾಗುವುದಿಲ್ಲ.'],
      openWifiQr: ['ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗದ ಮುಕ್ತ Wi-Fi QR', 'ಎನ್‌ಕ್ರಿಪ್ಶನ್ ಇಲ್ಲದ ಮುಕ್ತ Wi-Fi ಗೆ ಸಂಪರ್ಕಿಸುತ್ತದೆ, ಇದು ದತ್ತಾಂಶವನ್ನು ಅಪಾಯಕ್ಕೆ ತಳ್ಳುತ್ತದೆ.'],
      wepWifiQr: ['ಹಳೆಯ WEP Wi-Fi ಎನ್‌ಕ್ರಿಪ್ಶನ್', 'WEP ಎನ್‌ಕ್ರಿಪ್ಶನ್ ದುರ್ಬಲವಾಗಿದ್ದು ಬ್ಯಾಂಕಿಂಗ್‌ಗೆ ಅಸುರಕ್ಷಿತವಾಗಿದೆ.'],
      suspiciousSsidQr: ['ಸಂಶಯಾಸ್ಪದ ಸಾರ್ವಜನಿಕ Wi-Fi SSID ಹೆಸರು', 'ನೆಟ್‌ವರ್ಕ್ ಹೆಸರು "{ssid}" ಪರಿಶೀಲಿಸದ ಸಾರ್ವಜನಿಕ ಅಥವಾ ಬ್ರಾಂಡ್ ಆಮಿಷ ಹಾಟ್‌ಸ್ಪಾಟ್ ತರಹ ಇದೆ.'],
      smsTriggerQr: ['ಮುಂಚಿತ-ರಚಿತ SMS ಟ್ರಿಗರ್ QR', 'ಸ್ಕ್ಯಾನ್ ಮಾಡುವುದರಿಂದ SMS ಕ್ರಿಯೆ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ—ಕಳುಹಿಸುವ ಮೊದಲು ವಿವರ ಪರಿಶೀಲಿಸಿ.'],
      openPhishMatch: ['OpenPhish ಫಿಶಿಂಗ್ ಫೀಡ್ ಹೊಂದಾಣಿಕೆ', '{note}'],
      urlhausMatch: ['URLhaus ಮಾಲ್‌ವೇರ್ ಡೇಟಾಬೇಸ್ ಹೊಂದಾಣಿಕೆ', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP ಖ್ಯಾತಿ ಹೊಂದಾಣಿಕೆ', '{note}'],
      otxMatch: ['AlienVault OTX ಬೆದರಿಕೆ ಪಲ್ಸ್ ಹೊಂದಾಣಿಕೆ', '{note}'],
      vtDetections: ['VirusTotal ಹಾನಿಕಾರಕ ಪತ್ತೆಗಳು', '{note}'],
      aiContextual: ['AI ಸಂದರ್ಭೋಚಿತ ಅಪಾಯ ಮೌಲ್ಯಮಾಪನ', 'ಸಂದರ್ಭೋಚಿತ ಭಾಷೆ ಮತ್ತು ಸಾಮಾಜಿಕ ಎಂಜಿನಿಯರಿಂಗ್ ವಿಶ್ಲೇಷಣೆ {score}/100 (60% ಹೈಬ್ರಿಡ್ ತೂಕ) ಕೊಡುಗೆ ನೀಡಿದೆ.'],
    },
  },
  hi: {
    errors: {
      rateLimit: 'बहुत अधिक जांच अनुरोध भेजे गए हैं। कृपया पुनः प्रयास करने से पहले एक मिनट प्रतीक्षा करें।',
      invalidMessage: 'कृपया 4 से 8000 अक्षरों के बीच का संदेश दर्ज करें।',
      invalidUrl: 'कृपया एक मान्य URL दर्ज करें (4 से 2048 अक्षर)।',
      invalidEmail: 'विश्लेषण करने के लिए कृपया प्रेषक ईमेल, विषय या ईमेल पाठ प्रदान करें।',
      invalidPhone: 'जांच करने के लिए कृपया फोन नंबर या संदिग्ध कॉल संदर्भ दर्ज करें।',
      invalidQr: 'जांच करने के लिए कृपया डिकोड किया गया QR विवरण (2 से 4000 अक्षर) प्रदान करें।',
      invalidChat: 'कृपया 4000 अक्षरों से कम का प्रश्न दर्ज करें।',
      aiMissing: 'कोई निःशुल्क AI प्रदाता API कुंजी कॉन्फ़िगर नहीं है। AI विश्लेषण के लिए Settings > Secrets में GROQ_API_KEY (या SAMBANOVA_API_KEY / OPENROUTER_API_KEY) सेट करें।',
      aiAllUnavailable: 'सभी कॉन्फ़िगर किए गए AI प्रदाता अस्थायी रूप से व्यस्त या अनुपलब्ध हैं। नीचे नियम-आधारित और ख़तरा-सूचना परिणाम दिखाए गए हैं।',
      aiAuthError: 'AI प्रदाता प्रमाणीकरण विफल (HTTP 401/403)। कृपया Settings > Secrets में अपनी API कुंजी जांचें।',
      aiRateLimited: 'निःशुल्क AI दर सीमा या कोटा पूरा हो गया है। नियम-आधारित परिणाम दिखाए जा रहे हैं; कृपया थोड़ी देर बाद प्रयास करें।',
      aiValidationError: 'अमान्य इनपुट पैरामीटर के कारण AI अनुरोध अस्वीकार कर दिया गया।',
      aiInvalidJson: 'AI प्रदाता ने असंरचित प्रतिक्रिया लौटाई। नीचे ह्युरिस्टिक परिणाम दिखाए जा रहे हैं।',
      aiEmpty: 'AI प्रदाता ने खाली प्रतिक्रिया दी।',
      aiFailed: 'AI विश्लेषण उपलब्ध नहीं है: {msg}',
      cyberGuardEmpty: 'साइबरगार्ड AI ने खाली प्रतिक्रिया दी।',
      cyberGuardFailed: 'साइबरगार्ड AI त्रुटि: {msg}',
      cyberGuardHighDemand: 'सभी कॉन्फ़िगर किए गए AI प्रदाता अस्थायी रूप से भारी मांग पर हैं। कृपया कुछ क्षण बाद पुनः प्रयास करें।',
      cyberGuardRateLimited: 'निःशुल्क AI दर सीमा पूरी हो गई है। कृपया थोड़ा प्रतीक्षा करके फिर पूछें।',
      cyberGuardAuthError: 'AI प्रमाणीकरण विफल रहा। कृपया Settings > Secrets में API कुंजी जांचें।',
      cyberGuardValidationError: 'अनुरोध प्रारूप सीमा के कारण प्रश्न संसाधित नहीं हो सका।',
    },
    notices: {
      httpsNote: 'HTTPS एन्क्रिप्शन केवल ब्राउज़र और सर्वर के बीच डेटा सुरक्षित रखता है, लेकिन अकेले HTTPS कभी सुरक्षित वेबसाइट की गारंटी नहीं देता—फ़िशिंग साइटें भी मुफ़्त SSL प्रमाणपत्र का उपयोग करती हैं।',
      malformedHttpsNote: 'URL संरचना अमान्य है। ध्यान दें कि अकेला HTTPS कभी साइट के सुरक्षित होने की गारंटी नहीं देता।',
      phonePatternNotice: 'पैटर्न-आधारित जोखिम संकेतक केवल संदिग्ध शब्दों या प्रतिरूपण संकेतों की पहचान करते हैं। वे निजी टेलीकॉम डेटाबेस की जांच नहीं करते।',
      qrSafetyNotice: 'डिकोड की गई सामग्री केवल सादे पाठ के रूप में दिखाई जाती है। CIPHER MATRIX कभी भी QR लिंक स्वतः नहीं खोलता या भुगतान शुरू नहीं करता।',
      urlhausNotConfigured: 'URLhaus जांच नहीं की गई (वैकल्पिक URLHAUS_AUTH_KEY कॉन्फ़िगर नहीं है — सुरक्षा की गारंटी नहीं)।',
      urlhausFlagged: 'URLhaus मैलवेयर डेटाबेस द्वारा फ़्लैग किया गया ({threat})।',
      urlhausClean: 'URLhaus डेटाबेस में कोई मिलान नहीं मिला (यह सुरक्षा की गारंटी नहीं है)।',
      urlhausFailed: 'URLhaus जांच अनुपलब्ध ({status}) — अधूरी जांच को सुरक्षित न मानें।',
      abuseIpDbNotApplicable: 'AbuseIPDB केवल सीधे IPv4/IPv6 पते पर लागू होता है (डोमेन के लिए छोड़ा गया)।',
      abuseIpDbPrivateIp: 'निजी या आरक्षित IP श्रेणी को बाहरी जांच से छोड़ा गया।',
      abuseIpDbNotConfigured: 'AbuseIPDB जांच नहीं की गई (वैकल्पिक ABUSEIPDB_API_KEY कॉन्फ़िगर नहीं है — सुरक्षा की गारंटी नहीं)।',
      abuseIpDbFlagged: 'AbuseIPDB ने IP फ़्लैग किया ({reports} रिपोर्ट में {score}% दुरुपयोग स्कोर)।',
      abuseIpDbClean: 'AbuseIPDB रिपोर्ट: {score}% दुरुपयोग स्कोर ({reports} रिपोर्ट) — यह सुरक्षा की गारंटी नहीं है।',
      abuseIpDbFailed: 'AbuseIPDB जांच अनुपलब्ध ({status}) — विफलता का अर्थ यह नहीं कि IP सुरक्षित है।',
      otxNotConfigured: 'AlienVault OTX जांच नहीं की गई (वैकल्पिक OTX_API_KEY कॉन्फ़िगर नहीं है — सुरक्षा की गारंटी नहीं)।',
      otxInvalidIndicator: 'AlienVault OTX में संकेतक की जांच नहीं हो सकी।',
      otxFlagged: 'AlienVault OTX में {pulses} ख़तरा पल्स मिले।',
      otxClean: 'AlienVault OTX में कोई सक्रिय ख़तरा पल्स नहीं मिला (सुरक्षा की गारंटी नहीं)।',
      otxFailed: 'AlienVault OTX जांच अनुपलब्ध ({status}) — विफलता सुरक्षा का प्रमाण नहीं है।',
      openPhishFlagged: 'लाइव OpenPhish फ़िशिंग फ़ीड में सटीक URL मिलान मिला।',
      openPhishClean: 'वर्तमान OpenPhish फ़ीड में कोई सटीक मिलान नहीं मिला (सुरक्षा की गारंटी नहीं)।',
      openPhishFailed: 'OpenPhish फ़ीड अस्थायी रूप से अनुपलब्ध है — विफल जांच को सुरक्षित न समझें।',
      vtNotConfigured: 'वैकल्पिक VIRUSTOTAL_API_KEY कॉन्फ़िगर नहीं है; संरचनात्मक नियम लागू किए गए।',
      vtReport: 'VirusTotal रिपोर्ट: {malicious} दुर्भावनापूर्ण, {suspicious} संदिग्ध पहचान।',
      vtHttpError: 'VirusTotal जांच अनुपलब्ध (HTTP {status}) — विफलता सुरक्षा का प्रमाण नहीं है।',
      vtFailed: 'VirusTotal जांच विफल रही या समय समाप्त हो गया — विफल जांच को सुरक्षित न मानें।',
    },
    detectedLangs: {
      autoPattern: 'पैटर्न नियमों द्वारा स्वतः पहचाना गया',
      urlTechnical: 'URL / तकनीकी',
      qrTechnical: 'QR पेलोड / तकनीकी',
    },
    fallbacks: {
      messageExplanation: 'नियम-आधारित ह्युरिस्टिक स्कैन पूरा हुआ। पूर्ण बहुभाषी AI व्याख्या के लिए Settings > Secrets में GROQ_API_KEY जैसी निःशुल्क AI कुंजी कॉन्फ़िगर करें।',
      messageActions: [
        'असत्यापित लिंक पर क्लिक न करें और OTP, पिन या पासवर्ड साझा न करें।',
        'आधिकारिक संगठन की वेबसाइट या ऐप के माध्यम से दावों की स्वतंत्र रूप से पुष्टि करें।',
      ],
      messageLimitations: 'यह स्कोर पैटर्न मिलान और AI विश्लेषण का एक ह्युरिस्टिक आकलन है, सांख्यिकीय रूप से प्रमाणित संभावना नहीं।',
      urlExplanation: 'URL संरचनात्मक जांच पूरी हुई। ध्यान दें कि अकेले HTTPS एन्क्रिप्शन वेबसाइट के सुरक्षित होने की गारंटी नहीं देता।',
      urlActions: [
        'संदिग्ध URL न खोलें और असत्यापित डोमेन पर क्रेडेंशियल दर्ज न करें।',
        'संदेश लिंक पर क्लिक करने के बजाय आधिकारिक बैंक या सरकारी URL स्वयं टाइप करें।',
      ],
      urlLimitations: 'यह टूल लक्ष्य वेबपेज खोले बिना सुरक्षित रूप से URL संरचना की जांच करता है।',
      emailExplanation: 'ईमेल संरचना और कीवर्ड ह्युरिस्टिक्स पूरे हुए। उत्तर देने या लिंक क्लिक करने से पहले प्रेषक डोमेन सत्यापित करें।',
      emailActions: [
        'प्रदर्शन नाम के बजाय वास्तविक प्रेषक डोमेन की जांच करें।',
        'अप्रत्याशित अटैचमेंट डाउनलोड न करें और ईमेल लिंक से पासवर्ड रीसेट न करें।',
      ],
      emailLimitations: 'यहां मेल सर्वर से SPF/DKIM/DMARC रिकॉर्ड सीधे क्वेरी नहीं किए जाते; स्कोर ह्युरिस्टिक आकलन हैं।',
      phoneExplanation: 'फोन प्रारूप और कॉल-बहाना पैटर्न जांच पूरी हुई। ग्राहक सेवा नंबर हमेशा आधिकारिक बैंकिंग ऐप या कार्ड से सत्यापित करें।',
      phoneActions: [
        'अजनबी कॉल करने वालों के साथ OTP, पिन या रिमोट स्क्रीन-शेयरिंग साझा न करें।',
        'केवल आधिकारिक वेबसाइट या अपने कार्ड के पीछे से कस्टमर सपोर्ट नंबर सत्यापित करें।',
      ],
      phoneLimitations: 'पैटर्न जांच निजी टेलीकॉम ग्राहक रजिस्ट्रियों की क्वेरी नहीं कर सकती।',
      qrExplanationWithFactors: 'लिंक खोले या भुगतान शुरू किए बिना {type} QR पेलोड सुरक्षित रूप से डिकोड किया गया। कार्रवाई करने से पहले नीचे दिए जोखिम संकेतक देखें।',
      qrExplanationClean: 'लिंक खोले या भुगतान शुरू किए बिना {type} QR पेलोड सुरक्षित रूप से डिकोड किया गया। स्थानीय नियमों में कोई स्पष्ट फ़िशिंग संकेत नहीं मिला।',
      qrDetectedTypeEvidence: 'पहचाना गया QR प्रकार: {type}',
      qrActions: [
        'विज़िट करने या भुगतान करने से पहले डिकोड किए गए URL या प्राप्तकर्ता पते की सावधानीपूर्वक जांच करें।',
        'पैसे या रिफ़ंड प्राप्त करने की अपेक्षा में कभी भुगतान QR कोड को अधिकृत न करें।',
        'बैंकिंग या लॉगिन के लिए बिना एन्क्रिप्शन वाले सार्वजनिक Wi-Fi QR नेटवर्क से न जुड़ें।',
      ],
      qrLimitations: 'CIPHER MATRIX लक्ष्य URL खोले बिना QR पेलोड को सुरक्षित रूप से डिकोड और जांचता है।',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI भुगतान URI',
      'Payment Link': 'भुगतान लिंक',
      'Contact Details': 'संपर्क विवरण',
      'Wi-Fi Credentials': 'Wi-Fi विवरण',
      'Communication Action': 'संचार क्रिया',
      'Plain Text': 'सादा पाठ',
    },
    factors: {
      credentialRequest: ['क्रेडेंशियल या OTP अनुरोध', 'संवेदनशील प्रमाणीकरण जानकारी (OTP, पिन, CVV, पासवर्ड) मांगता है।'],
      artificialUrgency: ['कृत्रिम तात्कालिकता या खाता धमकी', 'कार्रवाई में जल्दबाजी कराने के लिए खाता बंद करने की धमकी देता है।'],
      prizeLure: ['अनचाहा इनाम या लॉटरी लालच', 'अप्रत्याशित नकद इनाम, लॉटरी जीत या कैशबैक का वादा करता है।'],
      paymentCollect: ['भुगतान संग्रह हेरफेर', 'पैसे पाने के लिए QR कोड या पिन दर्ज करने को कहता है (पैसे कटने का जाल)।'],
      fakeJob: ['असत्यापित नौकरी या टास्क आय प्रस्ताव', 'कम मेहनत में भारी दैनिक कमाई का वादा करता है या पंजीकरण शुल्क मांगता है।'],
      investment: ['गारंटीशुदा उच्च-लाभ निवेश दावा', 'अवास्तविक या जोखिम-मुक्त वित्तीय रिटर्न का वादा करता है।'],
      delivery: ['डिलीवरी / कस्टम शुल्क बहाना', 'पार्सल रुके होने का दावा कर लिंक सत्यापन या शुल्क भुगतान मांगता है।'],
      remoteAccess: ['रिमोट एक्सेस या APK इंस्टॉल अनुरोध', 'रिमोट-कंट्रोल ऐप या असत्यापित APK फ़ाइल इंस्टॉल करने को कहता है।'],
      embeddedLinks: ['सन्निहित लिंक की उपस्थिति', 'सत्यापन की आवश्यकता वाले {count} एम्बेडेड URL मिले।'],
      callbackNumber: ['तत्काल कॉलबैक नंबर', 'तत्काल सत्यापन दावों के साथ एक कॉलबैक फोन नंबर जोड़ता है।'],
      malformedUrl: ['विकृत URL संरचना', 'सबमिट किया गया URL मानक वेब पते के रूप में पार्स नहीं हो सका।'],
      missingHttps: ['HTTPS एन्क्रिप्शन अनुपस्थित', 'HTTPS के बजाय बिना एन्क्रिप्शन वाला HTTP उपयोग करता है।'],
      rawIp: ['कच्चा IP पता होस्टनाम', 'सत्यापन योग्य डोमेन नाम के बजाय संख्यात्मक IP पते का उपयोग करता है।'],
      urlShortener: ['URL शॉर्टनर छिपाव', 'शॉर्ट लिंक वास्तविक गंतव्य डोमेन को छिपाते हैं।'],
      suspiciousTld: ['उच्च-दुरुपयोग वाला TLD (.{tld})', '.{tld} डोमेन एक्सटेंशन अक्सर डिस्पोजेबल फ़िशिंग अभियानों में देखा जाता है।'],
      punycode: ['अंतर्राष्ट्रीय प्यूनीकोड (IDN होमोग्राफ जोखिम)', 'डोमेन में xn-- एन्कोडिंग है, जो वैध अक्षरों की नकल कर सकती है।'],
      atSymbol: ['क्रेडेंशियल / @ रीडायरेक्ट ट्रिक', 'URL में @ चिह्न है, जो वास्तविक होस्ट को छिपा सकता है।'],
      excessiveSubdomains: ['अत्यधिक सबडोमेन नेस्टिंग', 'इसमें {count} सबडोमेन हैं, जिनका उपयोग मूल डोमेन छिपाने में होता है।'],
      brandLookalike: ['संभावित ब्रांड नकल ({brand})', 'होस्टनाम आधिकारिक डोमेन के बाहर "{brand}" जैसा दिखता है।'],
      sensitiveKeywordsUrl: ['URL में संवेदनशील क्रिया शब्द', 'URL पथ संरचनात्मक विसंगतियों के साथ लॉगिन/वित्तीय शब्द जोड़ता है।'],
      longUrl: ['असामान्य रूप से लंबा URL', 'रीडायरेक्ट लक्ष्य छिपाने के लिए लंबे URL उपयोग किए जाते हैं।'],
      freeWebmailBrand: ['मुफ़्त वेबमेल से आधिकारिक ब्रांड दावा', 'सामग्री "{brand}" का संदर्भ देती है जबकि प्रेषक मुफ़्त वेबमेल ({domain}) उपयोग करता है।'],
      senderLookalike: ['प्रेषक डोमेन नकल ({brand})', 'प्रेषक डोमेन "{domain}" "{brand}" की नकल प्रतीत होता है।'],
      riskyAttachment: ['उच्च-जोखिम अटैचमेंट एक्सटेंशन', 'निष्पादन योग्य, स्क्रिप्ट या मैक्रो-सक्षम फ़ाइल प्रारूपों का उल्लेख है।'],
      malformedSender: ['विकृत प्रेषक ईमेल पता', 'प्रेषक का पता मान्य डोमेन प्रारूप का पालन नहीं करता।'],
      nonStandardPhone: ['गैर-मानक फोन नंबर प्रारूप', 'नंबर मानक E.164, टोल-फ़्री या भारतीय 10-अंकीय प्रारूप से मेल नहीं खाता।'],
      unsolicitedHelpline: ['अनचाही हेल्पलाइन या अधिकारी बहाना', 'नंबर कस्टमर केयर, रिफ़ंड, डिस्कनेक्शन या अधिकारी प्रतिरूपण दावों से जुड़ा है।'],
      deceptivePaymentQr: ['भ्रामक भुगतान URI संदर्भ', 'QR भुगतान URI में रिफ़ंड, कैशबैक या इनाम शब्द हैं—भुगतान QR केवल पैसे भेजता है, प्राप्त नहीं करता।'],
      prefilledAmountQr: ['पूर्व-भरा भुगतान राशि अनुरोध', 'QR कोड {currency} {amount} के निश्चित भुगतान का अनुरोध करता है। अनुमति देने से पहले जांचें।'],
      highValueAmountQr: ['उच्च-मूल्य पूर्व-भरा भुगतान', 'बड़ी पूर्व-भरी राशि ({amount}) एन्कोड करता है; पुष्टि करें कि यह अनपेक्षित भुगतान नहीं है।'],
      missingPayeeQr: ['अधूरा या विकृत प्राप्तकर्ता पता', 'भुगतान URI में स्पष्ट प्राप्तकर्ता पहचानकर्ता (pa) नहीं है।'],
      hiddenShortlinkQr: ['QR शॉर्टलिंक द्वारा छिपा गंतव्य', 'QR कोड के साथ URL शॉर्टनर मिलाने से अंतिम गंतव्य पूरी तरह छिप जाता है।'],
      suspiciousPaymentLinkQr: ['संदिग्ध भुगतान रीडायरेक्ट लिंक', 'QR संरचनात्मक विसंगतियों वाले भुगतान लिंक की ओर इशारा करता है।'],
      cryptoQr: ['अपरिवर्तनीय क्रिप्टोकरेंसी भुगतान QR', '{scheme} वॉलेट पता एन्कोड करता है; गलत व्यक्ति को भेजे गए क्रिप्टो वापस नहीं हो सकते।'],
      openWifiQr: ['असुरक्षित खुला Wi-Fi नेटवर्क QR', 'बिना एन्क्रिप्शन वाले खुले Wi-Fi से जोड़ता है, जिससे डेटा चोरी हो सकता है।'],
      wepWifiQr: ['पुराना WEP Wi-Fi एन्क्रिप्शन', 'WEP एन्क्रिप्शन टूटा हुआ है और बैंकिंग के लिए असुरक्षित है।'],
      suspiciousSsidQr: ['संदिग्ध सार्वजनिक Wi-Fi SSID नाम', 'नेटवर्क नाम "{ssid}" एक असत्यापित या नकली ब्रांड हॉटस्पॉट जैसा दिखता है।'],
      smsTriggerQr: ['पूर्व-रचित SMS ट्रिगर QR', 'स्कैन करने से पूर्व-लिखित SMS ट्रिगर होता है—भेजने से पहले प्राप्तकर्ता और पाठ जांचें।'],
      openPhishMatch: ['OpenPhish फ़िशिंग फ़ीड मिलान', '{note}'],
      urlhausMatch: ['URLhaus मैलवेयर डेटाबेस मिलान', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP प्रतिष्ठा मिलान', '{note}'],
      otxMatch: ['AlienVault OTX ख़तरा पल्स मिलान', '{note}'],
      vtDetections: ['VirusTotal दुर्भावनापूर्ण पहचान', '{note}'],
      aiContextual: ['AI प्रासंगिक जोखिम आकलन', 'प्रासंगिक भाषा और सोशल-इंजीनियरिंग विश्लेषण ने {score}/100 (60% हाइब्रिड भार) का योगदान दिया।'],
    },
  },
  ta: {
    errors: {
      rateLimit: 'அதிக விசாரணை கோரிக்கைகள் வந்துள்ளன. மீண்டும் முயற்சிக்கும் முன் ஒரு நிமிடம் காத்திருக்கவும்.',
      invalidMessage: '4 முதல் 8000 எழுத்துகளுக்குள் ஒரு செய்தியை வழங்கவும்.',
      invalidUrl: 'சரியான URL-ஐ உள்ளிடவும் (4 முதல் 2048 எழுத்துகள்).',
      invalidEmail: 'பகுப்பாய்வு செய்ய அனுப்புநர் மின்னஞ்சல், பொருள் அல்லது மின்னஞ்சல் உரையை வழங்கவும்.',
      invalidPhone: 'விசாரிக்க தொலைபேசி எண் அல்லது சந்தேகத்திற்கிடமான அழைப்பு விவரத்தை உள்ளிடவும்.',
      invalidQr: 'விசாரிக்க டிகோட் செய்யப்பட்ட QR விவரத்தை (2 முதல் 4000 எழுத்துகள்) வழங்கவும்.',
      invalidChat: '4000 எழுத்துகளுக்குக் குறைவான கேள்வியை உள்ளிடவும்.',
      aiMissing: 'இலவச AI API விசை எதுவும் கட்டமைக்கப்படவில்லை. AI பகுப்பாய்வுக்கு Settings > Secrets இல் GROQ_API_KEY (அல்லது SAMBANOVA_API_KEY / OPENROUTER_API_KEY) அமைக்கவும்.',
      aiAllUnavailable: 'கட்டமைக்கப்பட்ட அனைத்து AI வழங்குநர்களும் தற்காலிகமாக கிடைக்கவில்லை. கீழே விதி-அடிப்படையிலான மற்றும் அச்சுறுத்தல்-தகவல் முடிவுகள் காட்டப்பட்டுள்ளன.',
      aiAuthError: 'AI வழங்குநர் அங்கீகாரம் தோல்வியடைந்தது (HTTP 401/403). Settings > Secrets இல் API விசையைச் சரிபார்க்கவும்.',
      aiRateLimited: 'இலவச AI பயன்பாட்டு வரம்பு எட்டப்பட்டது. விதி-அடிப்படையிலான முடிவுகள் காட்டப்படுகின்றன; சிறிது நேரத்தில் மீண்டும் முயற்சிக்கவும்.',
      aiValidationError: 'தவறான உள்ளீட்டு அளவுருக்கள் காரணமாக AI கோரிக்கை நிராகரிக்கப்பட்டது.',
      aiInvalidJson: 'AI வழங்குநர் ஒழுங்கற்ற பதிலை அளித்தது. உள்ளூர் விதி முடிவுகள் காட்டப்படுகின்றன.',
      aiEmpty: 'AI வழங்குநர் வெற்றுப் பதிலை அளித்தது.',
      aiFailed: 'AI பகுப்பாய்வு கிடைக்கவில்லை: {msg}',
      cyberGuardEmpty: 'சைபர்கார்ட் AI வெற்றுப் பதிலை அளித்தது.',
      cyberGuardFailed: 'சைபர்கார்ட் AI பிழை: {msg}',
      cyberGuardHighDemand: 'அனைத்து AI வழங்குநர்களும் தற்காலிகமாக அதிக பயன்பாட்டில் உள்ளன. சிறிது நேரம் கழித்து முயற்சிக்கவும்.',
      cyberGuardRateLimited: 'இலவச AI வரம்பு எட்டப்பட்டது. சற்று காத்திருந்து மீண்டும் கேட்கவும்.',
      cyberGuardAuthError: 'AI அங்கீகாரம் தோல்வி. Settings > Secrets இல் API விசையைச் சரிபார்க்கவும்.',
      cyberGuardValidationError: 'கோரிக்கை வடிவமைப்பு வரம்பால் கேள்வியைச் செயலாக்க முடியவில்லை.',
    },
    notices: {
      httpsNote: 'HTTPS குறியாக்கம் உலாவிக்கும் சேவையகத்திற்கும் இடையிலான தரவை மட்டுமே பாதுகாக்கிறது; HTTPS மட்டுமே தளம் பாதுகாப்பானது என்பதற்கு உத்தரவாதம் அளிக்காது.',
      malformedHttpsNote: 'URL அமைப்பு தவறானது. செல்லுபடியாகும் HTTPS மட்டுமே தளம் பாதுகாப்பானது என்று உறுதிப்படுத்தாது.',
      phonePatternNotice: 'முறை-அடிப்படையிலான குறிகாட்டிகள் சந்தேகத்திற்கிடமான சொற்கள் மற்றும் ஆள்மாறாட்ட அறிகுறிகளை மட்டுமே கண்டறிகின்றன; தனியார் தொலைத்தொடர்பு தரவுகளை அணுகுவதில்லை.',
      qrSafetyNotice: 'டிகோட் செய்யப்பட்ட உள்ளடக்கம் சாதாரண உரையாக மட்டுமே காட்டப்படுகிறது. CIPHER MATRIX தானாகவே QR இணைப்புகளைத் திறக்கவோ பணம் செலுத்தவோ செய்யாது.',
      urlhausNotConfigured: 'URLhaus சோதனை செய்யப்படவில்லை (விருப்ப URLHAUS_AUTH_KEY இல்லை — பாதுகாப்பிற்கு உத்தரவாதம் அல்ல).',
      urlhausFlagged: 'URLhaus தீம்பொருள் தரவுத்தளத்தால் குறிக்கப்பட்டது ({threat}).',
      urlhausClean: 'URLhaus தரவுத்தளத்தில் பொருத்தம் இல்லை (பாதுகாப்பிற்கான உத்தரவாதம் அல்ல).',
      urlhausFailed: 'URLhaus சோதனை கிடைக்கவில்லை ({status}) — முழுமையற்ற சோதனையை பாதுகாப்பானதாகக் கருதாதீர்கள்.',
      abuseIpDbNotApplicable: 'AbuseIPDB நேரடி IPv4/IPv6 முகவரிகளுக்கு மட்டுமே பொருந்தும் (டொமைனுக்குத் தவிர்க்கப்பட்டது).',
      abuseIpDbPrivateIp: 'தனியார் அல்லது ஒதுக்கப்பட்ட IP வரம்பு வெளிப்புற சோதனையிலிருந்து தவிர்க்கப்பட்டது.',
      abuseIpDbNotConfigured: 'AbuseIPDB சோதனை செய்யப்படவில்லை (விருப்ப ABUSEIPDB_API_KEY இல்லை — பாதுகாப்பிற்கு உத்தரவாதம் அல்ல).',
      abuseIpDbFlagged: 'AbuseIPDB IP-ஐக் குறித்தது ({reports} புகார்களில் {score}% தவறான பயன்பாடு).',
      abuseIpDbClean: 'AbuseIPDB அறிக்கை: {score}% தவறான பயன்பாடு ({reports} புகார்கள்) — பாதுகாப்பிற்கு உத்தரவாதம் அல்ல.',
      abuseIpDbFailed: 'AbuseIPDB சோதனை கிடைக்கவில்லை ({status}) — தோல்வி என்பது IP பாதுகாப்பானது என அர்த்தமல்ல.',
      otxNotConfigured: 'AlienVault OTX சோதனை செய்யப்படவில்லை (விருப்ப OTX_API_KEY இல்லை — பாதுகாப்பிற்கு உத்தரவாதம் அல்ல).',
      otxInvalidIndicator: 'AlienVault OTX இல் குறிகாட்டியைச் சோதிக்க முடியவில்லை.',
      otxFlagged: 'AlienVault OTX இல் {pulses} அச்சுறுத்தல் அறிகுறி(கள்) கண்டறியப்பட்டன.',
      otxClean: 'AlienVault OTX இல் செயலில் உள்ள அச்சுறுத்தல்கள் இல்லை (பாதுகாப்பிற்கு உத்தரவாதம் அல்ல).',
      otxFailed: 'AlienVault OTX சோதனை கிடைக்கவில்லை ({status}) — தோல்வி பாதுகாப்பைக் குறிக்காது.',
      openPhishFlagged: 'நேரடி OpenPhish ஃபிஷிங் பட்டியலில் சரியான URL பொருத்தம் கண்டறியப்பட்டது.',
      openPhishClean: 'தற்போதைய OpenPhish பட்டியலில் பொருத்தம் இல்லை (பாதுகாப்பிற்கு உத்தரவாதம் அல்ல).',
      openPhishFailed: 'OpenPhish ஊட்டம் தற்காலிகமாக கிடைக்கவில்லை — தோல்வியுற்ற சோதனையை பாதுகாப்பானது என எண்ணாதீர்கள்.',
      vtNotConfigured: 'விருப்ப VIRUSTOTAL_API_KEY கட்டமைக்கப்படவில்லை; கட்டமைப்பு விதிகள் பயன்படுத்தப்பட்டன.',
      vtReport: 'VirusTotal அறிக்கை: {malicious} தீங்கிழைக்கும், {suspicious} சந்தேகத்திற்கிடமான கண்டறிதல்கள்.',
      vtHttpError: 'VirusTotal சோதனை கிடைக்கவில்லை (HTTP {status}) — தோல்வி பாதுகாப்பைக் குறிக்காது.',
      vtFailed: 'VirusTotal சோதனை தோல்வியடைந்தது அல்லது நேரம் முடிந்தது — பாதுகாப்பானது என எண்ணாதீர்கள்.',
    },
    detectedLangs: {
      autoPattern: 'விதிகள் மூலம் தானாகக் கண்டறியப்பட்டது',
      urlTechnical: 'URL / தொழில்நுட்பம்',
      qrTechnical: 'QR தரவு / தொழில்நுட்பம்',
    },
    fallbacks: {
      messageExplanation: 'விதி-அடிப்படையிலான சோதனை முடிந்தது. முழு பன்மொழி AI விளக்கத்திற்கு Settings > Secrets இல் GROQ_API_KEY போன்ற இலவச AI விசையை கட்டமைக்கவும்.',
      messageActions: [
        'சரிபார்க்கப்படாத இணைப்புகளைக் கிளிக் செய்யாதீர்கள்; OTP, PIN அல்லது கடவுச்சொற்களைப் பகிராதீர்கள்.',
        'அதிகாரப்பூர்வ இணையதளம் அல்லது செயலி மூலம் தகவல்களைத் தனியாகச் சரிபார்க்கவும்.',
      ],
      messageLimitations: 'இந்த மதிப்பெண் முறை பொருத்தம் மற்றும் AI பகுப்பாய்வின் வழிகாட்டி மதிப்பீடாகும்; புள்ளிவிவர ரீதியான உறுதியான நிகழ்தகவு அல்ல.',
      urlExplanation: 'URL கட்டமைப்பு சோதனை முடிந்தது. HTTPS மட்டுமே ஒரு இணையதளம் பாதுகாப்பானது என்று உத்தரவாதம் அளிக்காது.',
      urlActions: [
        'சந்தேகத்திற்கிடமான URL-களைத் திறக்காதீர்கள்; சரிபார்க்கப்படாத தளங்களில் விவரங்களை உள்ளிடாதீர்கள்.',
        'செய்தி இணைப்புகளைக் கிளிக் செய்வதற்குப் பதிலாக அதிகாரப்பூர்வ URL-களை நீங்களே தட்டச்சு செய்யவும்.',
      ],
      urlLimitations: 'இந்தக் கருவி இலக்கு இணையப்பக்கத்தைத் திறக்காமல் URL கட்டமைப்பைப் பாதுகாப்பாகச் சோதிக்கிறது.',
      emailExplanation: 'மின்னஞ்சல் கட்டமைப்பு மற்றும் முக்கியச் சொல் சோதனை முடிந்தது. பதிலளிக்கும் முன் அனுப்புநர் டொமைனைச் சரிபார்க்கவும்.',
      emailActions: [
        'காட்சிப் பெயருக்குப் பதிலாக உண்மையான அனுப்புநர் டொமைனைச் சரிபார்க்கவும்.',
        'எதிர்பாராத இணைப்புக் கோப்புகளைப் பதிவிறக்காதீர்கள்.',
      ],
      emailLimitations: 'இங்கு அஞ்சல் சேவையகங்களிலிருந்து SPF/DKIM/DMARC பதிவுகள் நேரடியாகப் பெறப்படவில்லை.',
      phoneExplanation: 'தொலைபேசி வடிவம் மற்றும் அழைப்பு முறை சரிபார்ப்பு முடிந்தது. வாடிக்கையாளர் சேவை எண்களை அதிகாரப்பூர்வ வங்கி செயலி மூலம் சரிபார்க்கவும்.',
      phoneActions: [
        'தெரியாத அழைப்பாளர்களிடம் OTP, PIN அல்லது திரைப் பகிர்வு அனுமதியை வழங்காதீர்கள்.',
        'அதிகாரப்பூர்வ இணையதளம் அல்லது அட்டையின் பின்புறம் உள்ள எண்ணை மட்டுமே நம்பவும்.',
      ],
      phoneLimitations: 'முறை சோதனைகள் தனியார் தொலைத்தொடர்பு சந்தாதாரர் பதிவுகளை அணுக முடியாது.',
      qrExplanationWithFactors: 'இணைப்புகளைத் திறக்காமல் {type} QR தரவு பாதுகாப்பாக டிகோட் செய்யப்பட்டது. செயல்படும் முன் கீழுள்ள அபாய அறிகுறிகளைப் பார்க்கவும்.',
      qrExplanationClean: 'இணைப்புகளைத் திறக்காமல் {type} QR தரவு பாதுகாப்பாக டிகோட் செய்யப்பட்டது. உள்ளூர் விதிகளில் வெளிப்படையான மோசடி அறிகுறிகள் இல்லை.',
      qrDetectedTypeEvidence: 'கண்டறியப்பட்ட QR வகை: {type}',
      qrActions: [
        'திறக்கும் முன் அல்லது பணம் செலுத்தும் முன் டிகோட் செய்யப்பட்ட URL அல்லது பெறுநர் முகவரியைச் சரிபார்க்கவும்.',
        'பணம் அல்லது பணத்தைத் திரும்பப் பெற ஒருபோதும் கட்டண QR குறியீட்டை அங்கீகரிக்காதீர்கள்.',
        'வங்கிப் பரிவர்த்தனைகளுக்குப் பாதுகாப்பற்ற பொது Wi-Fi QR நெட்வொர்க்குகளில் இணையாதீர்கள்.',
      ],
      qrLimitations: 'CIPHER MATRIX இலக்கு URL-களைத் திறக்காமல் QR தரவைப் பாதுகாப்பாகச் சோதிக்கிறது.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI கட்டண URI',
      'Payment Link': 'கட்டண இணைப்பு',
      'Contact Details': 'தொடர்பு விவரங்கள்',
      'Wi-Fi Credentials': 'Wi-Fi விவரங்கள்',
      'Communication Action': 'தொடர்பு நடவடிக்கை',
      'Plain Text': 'சாதாரண உரை',
    },
    factors: {
      credentialRequest: ['கடவுச்சொல் அல்லது OTP கோரிக்கை', 'OTP, PIN, CVV அல்லது கடவுச்சொல் போன்ற முக்கியத் தகவல்களைக் கேட்கிறது.'],
      artificialUrgency: ['செயற்கை அவசரம் அல்லது கணக்கு மிரட்டல்', 'உடனடி நடவடிக்கை எடுக்க கணக்கு முடக்கப்படும் என மிரட்டுகிறது.'],
      prizeLure: ['தேவையற்ற பரிசு அல்லது லாட்டரி ஆசை', 'எதிர்பாராத பணப் பரிசு, லாட்டரி அல்லது கேஷ்பேக் தருவதாகக் கூறுகிறது.'],
      paymentCollect: ['கட்டண வசூல் சூழ்ச்சி', 'பணம் பெற QR ஸ்கேன் செய்யவோ PIN உள்ளிடவோ கோருகிறது (பணம் இழக்கும் பொறி).'],
      fakeJob: ['சரிபார்க்கப்படாத வேலை அல்லது டாஸ்க் வருமானம்', 'குறைந்த உழைப்பில் அதிக தினசரி வருமானம் அல்லது முன்பணம் கேட்கிறது.'],
      investment: ['உறுதியளிக்கப்பட்ட அதிக லாப முதலீடு', 'நம்பமுடியாத அல்லது ஆபத்தில்லாத நிதி வருமானத்தை உறுதியளிக்கிறது.'],
      delivery: ['டெலிவரி / சுங்கக் கட்டணப் பொய்', 'பார்சல் நிறுத்தப்பட்டுள்ளதாகக் கூறி இணைப்பு சரிபார்ப்பு அல்லது கட்டணம் கேட்கிறது.'],
      remoteAccess: ['ரிமோட் அணுகல் அல்லது APK கோரிக்கை', 'திரைப் பகிர்வு செயலிகள் அல்லது தெரியாத APK கோப்புகளை நிறுவக் கோருகிறது.'],
      embeddedLinks: ['உள்ளமைக்கப்பட்ட இணைப்புகள்', 'சரிபார்க்க வேண்டிய {count} URL(கள்) கண்டறியப்பட்டன.'],
      callbackNumber: ['அவசரத் தொடர்பு எண்', 'அவசரச் சரிபார்ப்புடன் ஒரு தொலைபேசி எண்ணை இணைக்கிறது.'],
      malformedUrl: ['தவறான URL அமைப்பு', 'வழங்கப்பட்ட URL-ஐ நிலையான இணைய முகவரியாகப் படிக்க முடியவில்லை.'],
      missingHttps: ['HTTPS குறியாக்கம் இல்லை', 'பாதுகாப்பான HTTPS-க்குப் பதிலாக HTTP பயன்படுத்துகிறது.'],
      rawIp: ['நேரடி IP முகவரி ஹோஸ்ட்', 'சரிபார்க்கக்கூடிய டொமைனுக்குப் பதிலாக எண் IP முகவரியைப் பயன்படுத்துகிறது.'],
      urlShortener: ['குறுகிய URL மறைப்பு', 'குறுகிய இணைப்புகள் உண்மையான இலக்கு டொமைனை மறைக்கின்றன.'],
      suspiciousTld: ['அதிகத் தவறான பயன்பாட்டு TLD (.{tld})', '.{tld} நீட்டிப்பு தற்காலிக ஃபிஷிங் தளங்களில் அதிகம் காணப்படுகிறது.'],
      punycode: ['பன்னாட்டு Punycode (IDN ஆள்மாறாட்ட அபாயம்)', 'டொமைனில் xn-- குறியீடு உள்ளது; இது உண்மையான எழுத்துகளைப் போலத் தோன்றலாம்.'],
      atSymbol: ['கடவுச்சொல் / @ திசைதிருப்பல் தந்திரம்', 'URL இல் @ குறியீடு உள்ளது; இது உண்மையான தளத்தை மறைக்கலாம்.'],
      excessiveSubdomains: ['அதிகப்படியான துணை டொமைன்கள்', 'அசல் டொமைனை மறைக்க {count} துணை டொமைன்களைக் கொண்டுள்ளது.'],
      brandLookalike: ['சாத்தியமான பிராண்ட் ஆள்மாறாட்டம் ({brand})', 'ஹோஸ்ட் பெயர் அதிகாரப்பூர்வ டொமைனுக்கு வெளியே "{brand}" போல் உள்ளது.'],
      sensitiveKeywordsUrl: ['URL இல் முக்கியச் சொற்கள்', 'கட்டமைப்பு முரண்பாடுகளுடன் வங்கி/உள்நுழைவு சொற்களைக் கொண்டுள்ளது.'],
      longUrl: ['வழக்கத்திற்கு மாறான நீளமான URL', 'திசைதிருப்பும் இலக்குகளை மறைக்க நீளமான URL பயன்படுத்தப்படுகிறது.'],
      freeWebmailBrand: ['இலவச வெப்மெயிலில் இருந்து பிராண்ட் உரிமைகோரல்', 'உள்ளடக்கம் "{brand}" ஐக் குறிப்பிடுகிறது ஆனால் அனுப்புநர் இலவச மின்னஞ்சலை ({domain}) பயன்படுத்துகிறார்.'],
      senderLookalike: ['அனுப்புநர் டொமைன் ஆள்மாறாட்டம் ({brand})', 'அனுப்புநர் டொமைன் "{domain}" என்பது "{brand}" போல் தோன்றுகிறது.'],
      riskyAttachment: ['ஆபத்தான இணைப்புக் கோப்பு வகை', 'செயல்படுத்தக்கூடிய கோப்புகள் அல்லது மேக்ரோ கோப்புகளைக் குறிப்பிடுகிறது.'],
      malformedSender: ['தவறான அனுப்புநர் மின்னஞ்சல் முகவரி', 'அனுப்புநர் முகவரி சரியான டொமைன் வடிவத்தில் இல்லை.'],
      nonStandardPhone: ['தவறான தொலைபேசி எண் வடிவம்', 'எண் நிலையான E.164, கட்டணமில்லா அல்லது இந்திய 10-இலக்க வடிவத்தில் இல்லை.'],
      unsolicitedHelpline: ['போலி உதவி எண் அல்லது அதிகாரி நடிப்பு', 'வாடிக்கையாளர் சேவை, பணம் திரும்பப் பெறுதல் அல்லது அதிகாரி மிரட்டலுடன் தொடர்புடையது.'],
      deceptivePaymentQr: ['ஏமாற்றும் கட்டண URI சூழல்', 'QR கட்டண URI இல் refund, cashback அல்லது பரிசு சொற்கள் உள்ளன—கட்டண QR பணம் அனுப்ப மட்டுமே.'],
      prefilledAmountQr: ['முன்கூட்டியே நிரப்பப்பட்ட கட்டணத் தொகை', 'QR குறியீடு {currency} {amount} அனுப்பக் கோருகிறது. அனுமதிக்கும் முன் சரிபார்க்கவும்.'],
      highValueAmountQr: ['அதிக மதிப்புள்ள முன்கூட்டிய கட்டணம்', 'அதிகத் தொகையை ({amount}) கொண்டுள்ளது; எதிர்பாராத கட்டணம் அல்ல என்பதை உறுதிப்படுத்தவும்.'],
      missingPayeeQr: ['முழுமையற்ற பெறுநர் முகவரி', 'கட்டண URI இல் தெளிவான பெறுநர் முகவரி (pa) இல்லை.'],
      hiddenShortlinkQr: ['QR குறுகிய இணைப்பு மூலம் மறைக்கப்பட்ட இலக்கு', 'QR உடன் குறுகிய இணைப்பைச் சேர்ப்பது இறுதி இலக்கை முழுமையாக மறைக்கிறது.'],
      suspiciousPaymentLinkQr: ['சந்தேகத்திற்கிடமான கட்டண திசைதிருப்பல் இணைப்பு', 'முரண்பாடுகள் உள்ள கட்டண இணைப்பைச் சுட்டிக்காட்டுகிறது.'],
      cryptoQr: ['திரும்பப் பெற முடியாத கிரிப்டோ கட்டண QR', '{scheme} பணப்பை முகவரியைக் கொண்டுள்ளது; அனுப்பிய பின் திரும்பப் பெற முடியாது.'],
      openWifiQr: ['குறியாக்கம் இல்லாத திறந்த Wi-Fi QR', 'பாதுகாப்பற்ற திறந்த Wi-Fi உடன் இணைக்கிறது; தரவு திருடப்படலாம்.'],
      wepWifiQr: ['பழைய WEP Wi-Fi குறியாக்கம்', 'WEP குறியாக்கம் உடையக்கூடியது மற்றும் வங்கிச் சேவைக்குப் பாதுகாப்பற்றது.'],
      suspiciousSsidQr: ['சந்தேகத்திற்கிடமான பொது Wi-Fi பெயர்', 'நெட்வொர்க் பெயர் "{ssid}" சரிபார்க்கப்படாத கவர்ச்சி ஹாட்ஸ்பாட் போல் உள்ளது.'],
      smsTriggerQr: ['முன்-நிரப்பப்பட்ட SMS தூண்டும் QR', 'ஸ்கேன் செய்வது SMS அனுப்பத் தூண்டும்—அனுப்பும் முன் சரிபார்க்கவும்.'],
      openPhishMatch: ['OpenPhish ஃபிஷிங் ஊட்டப் பொருத்தம்', '{note}'],
      urlhausMatch: ['URLhaus தீம்பொருள் தரவுத்தளப் பொருத்தம்', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP நற்பெயர் பொருத்தம்', '{note}'],
      otxMatch: ['AlienVault OTX அச்சுறுத்தல் பொருத்தம்', '{note}'],
      vtDetections: ['VirusTotal தீங்கிழைக்கும் கண்டறிதல்கள்', '{note}'],
      aiContextual: ['AI சூழல் அபாய மதிப்பீடு', 'சூழல் மொழி மற்றும் சமூகப் பொறியியல் பகுப்பாய்வு {score}/100 (60% எடை) பங்களித்தது.'],
    },
  },
  te: {
    errors: {
      rateLimit: 'చాలా ఎక్కువ విచారణ అభ్యర్థనలు వచ్చాయి. మళ్లీ ప్రయత్నించే ముందు ఒక నిமிஷం ఆగండి.',
      invalidMessage: 'దయచేసి 4 నుండి 8000 అక్షరాల మధ్య సందేశాన్ని అందించండి.',
      invalidUrl: 'దయచేసి చెల్లుబాటు అయ్యే URL నమోదు చేయండి (4 నుండి 2048 అక్షరాలు).',
      invalidEmail: 'విశ్లేషించడానికి పంపినవారి ఇమెయిల్, సబ్జెక్ట్ లేదా ఇమెయిల్ వివరాలను అందించండి.',
      invalidPhone: 'విచారించడానికి ఫోన్ నంబర్ లేదా అనుమానాస్పద కాల్ సందర్భాన్ని నమోదు చేయండి.',
      invalidQr: 'విచారించడానికి డీకోడ్ చేసిన QR కంటెంట్‌ను (2 నుండి 4000 అక్షరాలు) అందించండి.',
      invalidChat: 'దయచేసి 4000 అక్షరాల లోపు ప్రశ్నను నమోదు చేయండి.',
      aiMissing: 'ఉచిత AI ప్రదాత API కీ ఏదీ కాన్ఫిగర్ చేయబడలేదు. AI విశ్లేషణ కోసం Settings > Secrets లో GROQ_API_KEY (లేదా SAMBANOVA_API_KEY / OPENROUTER_API_KEY) సెట్ చేయండి.',
      aiAllUnavailable: 'కాన్ఫిగర్ చేసిన అన్ని AI ప్రదాతలు తాత్కాలికంగా అందుబాటులో లేవు. దిగువ నియమ-ఆధారిత మరియు ముప్పు-గూఢచార ఫలితాలు చూపబడ్డాయి.',
      aiAuthError: 'AI ప్రదాత ప్రామాణీకరణ విఫలమైంది (HTTP 401/403). Settings > Secrets లో మీ API కీని తనిఖీ చేయండి.',
      aiRateLimited: 'ఉచిత AI రేటు పరిమితి చేరుకుంది. నియమ-ఆధారిత ఫలితాలు చూపబడుతున్నాయి; దయచేసి కొద్దిసేపటి తర్వాత ప్రయత్నించండి.',
      aiValidationError: 'చెల్లని ఇన్‌పుట్ పారామీటర్ల వల్ల AI అభ్యర్థన తిరస్కరించబడింది.',
      aiInvalidJson: 'AI ప్రదాత క్రమరహిత ప్రతిస్పందన ఇచ్చింది. స్థానిక విశ్లేషణ ఫలితాలు చూపబడుతున్నాయి.',
      aiEmpty: 'AI ప్రదాత ఖాళీ ప్రతిస్పందన ఇచ్చింది.',
      aiFailed: 'AI విశ్లేషణ అందుబాటులో లేదు: {msg}',
      cyberGuardEmpty: 'సైబర్‌గార్డ్ AI ఖాళీ ప్రతిస్పందనను ఇచ్చింది.',
      cyberGuardFailed: 'సైబర్‌గార్డ్ AI లోపం: {msg}',
      cyberGuardHighDemand: 'అన్ని AI ప్రదాతలు తాత్కాలికంగా అధిక డిమాండ్‌లో ఉన్నాయి. దయచేసి కొద్దిసేపటి తర్వాత మళ్లీ ప్రయత్నించండి.',
      cyberGuardRateLimited: 'ఉచిత AI రేటు పరిమితి చేరుకుంది. దయచేసి కాసేపు ఆగి మళ్లీ అడగండి.',
      cyberGuardAuthError: 'AI ప్రామాణీకరణ విఫలమైంది. Settings > Secrets లో API కీని తనిఖీ చేయండి.',
      cyberGuardValidationError: 'అభ్యర్థన ఫార్మాట్ పరిమితి వల్ల ప్రశ్నను ప్రాసెస్ చేయలేకపోయాము.',
    },
    notices: {
      httpsNote: 'HTTPS ఎన్‌క్రిప్షన్ బ్రౌజర్ మరియు సర్వర్ మధ్య డేటాను మాత్రమే రక్షిస్తుంది; HTTPS మాత్రమే సైట్ నిజమైనదని హామీ ఇవ్వదు.',
      malformedHttpsNote: 'URL నిర్మాణం సరిగ్గా లేదు. చెల్లుబాటు అయ్యే HTTPS మాత్రమే సైట్ సురక్షితమని హామీ ఇవ్వదు.',
      phonePatternNotice: 'ప్యాటర్న్ ఆధారిత సూచికలు అనుమానాస్పద పదాలు లేదా నకలు సంకేతాలను మాత్రమే గుర్తిస్తాయి; ప్రైవేట్ టెలికాం డేటాబేస్‌లను తనిఖీ చేయవు.',
      qrSafetyNotice: 'డీకోడ్ చేసిన కంటెంట్ సాదా టెక్స్ట్‌గా మాత్రమే చూపబడుతుంది. CIPHER MATRIX ఎప్పుడూ QR లింక్‌లను ఆటోమేటిక్‌గా తెరవదు.',
      urlhausNotConfigured: 'URLhaus తనిఖీ చేయబడలేదు (ఐచ్ఛిక URLHAUS_AUTH_KEY కాన్ఫిగర్ చేయబడలేదు — భద్రతకు హామీ కాదు).',
      urlhausFlagged: 'URLhaus మాల్‌వేర్ డేటాబేస్ ద్వారా ఫ్లాగ్ చేయబడింది ({threat}).',
      urlhausClean: 'URLhaus డేటాబేస్‌లో సరిపోలిక లేదు (భద్రతకు హామీ కాదు).',
      urlhausFailed: 'URLhaus తనిఖీ అందుబాటులో లేదు ({status}) — అసంపూర్ణ తనిఖీని సురక్షితంగా భావించవద్దు.',
      abuseIpDbNotApplicable: 'AbuseIPDB కేవలం నేరుగా IPv4/IPv6 చిరునామాలకు మాత్రమే వర్తిస్తుంది (డొమైన్‌కు దాటవేయబడింది).',
      abuseIpDbPrivateIp: 'ప్రైవేట్ లేదా రిజర్వ్ చేయబడిన IP పరిధిని బాహ్య తనిఖీ నుండి దాటవేశాము.',
      abuseIpDbNotConfigured: 'AbuseIPDB తనిఖీ చేయబడలేదు (ఐచ్ఛిక ABUSEIPDB_API_KEY కాన్ఫిగర్ చేయబడలేదు — భద్రతకు హామీ కాదు).',
      abuseIpDbFlagged: 'AbuseIPDB IP ని ఫ్లాగ్ చేసింది ({reports} నివేదికలలో {score}% దుర్వినియోగ స్కోరు).',
      abuseIpDbClean: 'AbuseIPDB నివేదిక: {score}% దుర్వినియోగ స్కోరు ({reports} నివేదికలు) — భద్రతకు హామీ కాదు.',
      abuseIpDbFailed: 'AbuseIPDB తనిఖీ అందుబాటులో లేదు ({status}) — విఫలమైతే IP సురక్షితమని అర్థం కాదు.',
      otxNotConfigured: 'AlienVault OTX తనిఖీ చేయబడలేదు (ఐచ్ఛిక OTX_API_KEY కాన్ఫిగర్ చేయబడలేదు — భద్రతకు హామీ కాదు).',
      otxInvalidIndicator: 'AlienVault OTX లో సూచికను తనిఖీ చేయలేకపోయాము.',
      otxFlagged: 'AlienVault OTX లో {pulses} ముప్పు పల్స్(లు) సరిపోలాయి.',
      otxClean: 'AlienVault OTX లో క్రియాశీల ముప్పు పల్స్‌లు లేవు (భద్రతకు హామీ కాదు).',
      otxFailed: 'AlienVault OTX తనిఖీ అందుబాటులో లేదు ({status}) — విఫలమైతే సురక్షితమని భావించవద్దు.',
      openPhishFlagged: 'లైవ్ OpenPhish ఫిషింగ్ ఫీడ్‌లో ఖచ్చితమైన URL సరిపోలిక దొరికింది.',
      openPhishClean: 'ప్రస్తుత OpenPhish ఫీడ్‌లో ఖచ్చితమైన సరిపోలిక లేదు (భద్రతకు హామీ కాదు).',
      openPhishFailed: 'OpenPhish ఫీడ్ తాత్కాలికంగా అందుబాటులో లేదు — విఫలమైన తనిఖీని సురక్షితంగా భావించవద్దు.',
      vtNotConfigured: 'ఐచ్ఛిక VIRUSTOTAL_API_KEY కాన్ఫిగర్ చేయబడలేదు; నిర్మాణ నియమాలు వర్తించబడ్డాయి.',
      vtReport: 'VirusTotal నివేదిక: {malicious} హానికర, {suspicious} అనుమానాస్పద గుర్తింపులు.',
      vtHttpError: 'VirusTotal తనిఖీ అందుబాటులో లేదు (HTTP {status}) — విఫలమైతే సురక్షితంగా భావించవద్దు.',
      vtFailed: 'VirusTotal తనిఖీ విఫలమైంది లేదా సమయం ముగిసింది — సురక్షితమని భావించవద్దు.',
    },
    detectedLangs: {
      autoPattern: 'నియమాల ద్వారా ఆటో-గుర్తింపు',
      urlTechnical: 'URL / సాంకేతికం',
      qrTechnical: 'QR పేలోడ్ / సాంకేతికం',
    },
    fallbacks: {
      messageExplanation: 'నియమ-ఆధారిత స్కాన్ పూర్తయింది. పూర్తి బహుభాషా AI వివరణ కోసం Settings > Secrets లో GROQ_API_KEY వంటి ఉచిత AI కీని కాన్ఫిగర్ చేయండి.',
      messageActions: [
        'ధృవీకరించని లింక్‌లను క్లిక్ చేయవద్దు లేదా OTP, PIN, పాస్‌వర్డ్‌లను పంచుకోవద్దు.',
        'అధికారిక సంస్థ వెబ్‌సైట్ లేదా యాప్ ద్వారా వివరాలను స్వతంత్రంగా ధృవీకరించండి.',
      ],
      messageLimitations: 'ఈ స్కోరు ప్యాటర్న్ సరిపోలిక మరియు AI విశ్లేషణల అంచనా మాత్రమే; గణాంకపరమైన ఖచ్చితమైన సంభావ్యత కాదు.',
      urlExplanation: 'URL నిర్మాణ తనిఖీ పూర్తయింది. HTTPS ఎన్‌క్రిప్షన్ మాత్రమే వెబ్‌సైట్ సురక్షితమని హామీ ఇవ్వదు.',
      urlActions: [
        'అనుమానాస్పద URL లను తెరవవద్దు లేదా ధృవీకరించని డొమైన్‌లలో వివరాలను నమోదు చేయవద్దు.',
        'సందేశ లింక్‌లపై క్లిక్ చేయకుండా అధికారిక బ్యాంక్ లేదా ప్రభుత్వ URL లను మీరే టైప్ చేయండి.',
      ],
      urlLimitations: 'ఈ సాధనం వెబ్‌పేజీని తెరవకుండానే URL నిర్మాణాన్ని సురక్షితంగా పరిశీలిస్తుంది.',
      emailExplanation: 'ఇమెయిల్ నిర్మాణ మరియు కీవర్డ్ తనిఖీ పూర్తయింది. సమాధానం ఇచ్చే ముందు పంపినవారి డొమైన్‌ను ధృవీకరించండి.',
      emailActions: [
        'ప్రదర్శన పేరుకు బదులుగా అసలు పంపినవారి డొమైన్‌ను తనిఖీ చేయండి.',
        'అనూహ్య అటాచ్‌మెంట్‌లను డౌన్‌లోడ్ చేయవద్దు లేదా ఇమెయిల్ లింక్‌ల నుండి పాస్‌వర్డ్‌లను రీసెట్ చేయవద్దు.',
      ],
      emailLimitations: 'మెయిల్ సర్వర్‌ల నుండి SPF/DKIM/DMARC రికార్డులు నేరుగా తనిఖీ చేయబడవు.',
      phoneExplanation: 'ఫోన్ ఫార్మాట్ మరియు కాల్-నెప ప్యాటర్న్ ధృవీకరణ పూర్తయింది. కస్టమర్ కేర్ నంబర్లను అధికారిక బ్యాంకింగ్ యాప్ ద్వారానే తనిఖీ చేయండి.',
      phoneActions: [
        'అపరిచిత కాలర్‌లతో OTP, PIN లేదా రిమోట్ స్క్రీన్-షేరింగ్ యాక్సెస్ పంచుకోవద్దు.',
        'అధికారిక వెబ్‌సైట్ లేదా మీ కార్డు వెనుక నుండి మాత్రమే కస్టమర్ సపోర్ట్ నంబర్లను ధృవీకరించండి.',
      ],
      phoneLimitations: 'ప్యాటర్న్ తనిఖీలు ప్రైవేట్ టెలికాం సబ్‌స్క్రైబర్ రిజిస్ట్రీలను ప్రశ్నించలేవు.',
      qrExplanationWithFactors: 'లింక్‌లను తెరవకుండా {type} QR పేలోడ్‌ను సురక్షితంగా డీకోడ్ చేశాము. చర్య తీసుకునే ముందు దిగువ ప్రమాద సూచికలను సమీక్షించండి.',
      qrExplanationClean: 'లింక్‌లను తెరవకుండా {type} QR పేలోడ్‌ను సురక్షితంగా డీకోడ్ చేశాము. స్థానిక నియమాలలో స్పష్టమైన మోసపూరిత సూచికలు లేవు.',
      qrDetectedTypeEvidence: 'గుర్తించిన QR రకం: {type}',
      qrActions: [
        'సందర్శించే లేదా చెల్లించే ముందు డీకోడ్ చేసిన URL లేదా చెల్లింపుదారు చిరునామాను జాగ్రత్తగా తనిఖీ చేయండి.',
        'డబ్బు లేదా రీఫండ్ పొందడానికి ఎప్పుడూ చెల్లింపు QR కోడ్‌ను ఆమోదించవద్దు.',
        'బ్యాంకింగ్ లేదా లాగిన్‌ల కోసం ఎన్‌క్రిప్ట్ చేయని పబ్లిక్ Wi-Fi QR నెట్‌వర్క్‌లకు కనెక్ట్ చేయవద్దు.',
      ],
      qrLimitations: 'CIPHER MATRIX లక్ష్య URL లను సందర్శించకుండానే QR పేలోడ్‌లను సురక్షితంగా తనిఖీ చేస్తుంది.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI చెల్లింపు URI',
      'Payment Link': 'చెల్లింపు లింక్',
      'Contact Details': 'సంప్రదింపు వివరాలు',
      'Wi-Fi Credentials': 'Wi-Fi వివరాలు',
      'Communication Action': 'కమ్యూనికేషన్ చర్య',
      'Plain Text': 'సాదా వచనం',
    },
    factors: {
      credentialRequest: ['క్రెడెన్షియల్ లేదా OTP అభ్యర్థన', 'సున్నితమైన వివరాలను (OTP, PIN, CVV, పాస్‌వర్డ్) అడుగుతుంది.'],
      artificialUrgency: ['కృత్రిమ అత్యవసరం లేదా ఖాతా బెదిరింపు', 'తక్షణ చర్య కోసం గడువు లేదా ఖాతా నిలిపివేత బెదిరింపును ఉపయోగిస్తుంది.'],
      prizeLure: ['అనపేక్షిత బహుమతి లేదా లాటరీ ఆశ', 'ఊహించని నగదు బహుమతులు, లాటరీ లేదా క్యాష్‌బ్యాక్ హామీ ఇస్తుంది.'],
      paymentCollect: ['చెల్లింపు వసూలు మోసం', 'డబ్బు పొందడానికి QR స్కాన్ లేదా PIN నమోదు చేయమని అడుగుతుంది (డబ్బు పోయే వల).'],
      fakeJob: ['ధృవీకరించని ఉద్యోగం లేదా టాస్క్ ఆదాయ ఆఫర్', 'తక్కువ శ్రమకు అధిక రోజువారీ ఆదాయం లేదా ముందస్తు రుసుము అడుగుతుంది.'],
      investment: ['హామీ అధిక-లాభ పెట్టుబడి క్లెయిమ్', 'అవాస్తవ లేదా రిస్క్-రహిత ఆర్థిక రాబడిని హామీ ఇస్తుంది.'],
      delivery: ['డెలివరీ / కస్టమ్స్ ఫీజు నెపం', 'పార్శిల్ ఆగిపోయిందని చెప్పి లింక్ ధృవీకరణ లేదా రుసుము చెల్లింపు అడుగుతుంది.'],
      remoteAccess: ['రిమోట్ యాక్సెస్ లేదా APK ఇన్‌స్టాల్ అభ్యర్థన', 'రిమోట్-కంట్రోల్ యాప్‌లు లేదా తెలియని APK ఫైళ్లను ఇన్‌స్టాల్ చేయమని అడుగుతుంది.'],
      embeddedLinks: ['పొందుపరిచిన లింక్‌లు', 'ధృవీకరణ అవసరమైన {count} URL(లు) గుర్తించబడ్డాయి.'],
      callbackNumber: ['అత్యవసర కాల్‌బ్యాక్ నంబర్', 'అత్యవసర ధృవీకరణతో ఫోన్ నంబర్‌ను జతచేస్తుంది.'],
      malformedUrl: ['తప్పు URL నిర్మాణం', 'సమర్పించిన URL ను ప్రామాణిక వెబ్ చిరునామాగా చదవలేకపోయాము.'],
      missingHttps: ['HTTPS ఎన్‌క్రిప్షన్ లేదు', 'సురక్షిత HTTPS కు బదులుగా HTTP ఉపయోగిస్తుంది.'],
      rawIp: ['నేరుగా IP చిరునామా హోస్ట్', 'ధృవీకరించదగిన డొమైన్‌కు బదులుగా సంఖ్య IP చిరునామాను ఉపయోగిస్తుంది.'],
      urlShortener: ['URL షార్ట్‌నర్ మరుగు', 'షార్ట్ లింక్‌లు అసలు గమ్యస్థాన డొమైన్‌ను దాచిపెడతాయి.'],
      suspiciousTld: ['అధిక-దుర్వినియోగ TLD (.{tld})', '.{tld} పొడిగింపు తరచుగా నకిలీ ఫిషింగ్ ప్రచారాలలో కనిపిస్తుంది.'],
      punycode: ['ప్యూనీకోడ్ (IDN హోమోగ్రాఫ్ ప్రమాదం)', 'డొమైన్‌లో xn-- ఎన్‌కోడింగ్ ఉంది, ఇది నిజమైన అక్షరాలను అనుకరించగలదు.'],
      atSymbol: ['క్రెడెన్షియల్ / @ రీడైరెక్ట్ ట్రిక్', 'URL లో @ చిహ్నం ఉంది, ఇది అసలు హోస్ట్‌ను దాచగలదు.'],
      excessiveSubdomains: ['అధిక సబ్‌డొమైన్‌ల వాడకం', 'అసలు డొమైన్‌ను దాచడానికి {count} సబ్‌డొమైన్‌లను కలిగి ఉంది.'],
      brandLookalike: ['సంభావ్య బ్రాండ్ నకలు ({brand})', 'హోస్ట్ పేరు అధికారిక డొమైన్ వెలుపల "{brand}" ను పోలి ఉంటుంది.'],
      sensitiveKeywordsUrl: ['URL లో సున్నితమైన కీవర్డ్‌లు', 'నిర్మాణ లోపాలతో బ్యాంకింగ్/లాగిన్ పదాలను కలిగి ఉంది.'],
      longUrl: ['అసాధారణమైన పొడవైన URL', 'లక్ష్యాలను దాచడానికి పొడవైన URL లు ఉపయోగించబడతాయి.'],
      freeWebmailBrand: ['ఉచిత వెబ్‌మెయిల్ నుండి బ్రాండ్ క్లెయిమ్', 'కంటెంట్ "{brand}" ను సూచిస్తుంది కానీ పంపినవారు ఉచిత ఇమెయిల్ ({domain}) వాడారు.'],
      senderLookalike: ['పంపినవారి డొమైన్ నకలు ({brand})', 'పంపినవారి డొమైన్ "{domain}" "{brand}" ను అనుకరిస్తోంది.'],
      riskyAttachment: ['ప్రమాదకర అటాచ్‌మెంట్ ఫార్మాట్', 'ఎగ్జిక్యూటబుల్, స్క్రిప్ట్ లేదా మాక్రో ఫైళ్లను సూచిస్తుంది.'],
      malformedSender: ['తప్పు పంపినవారి ఇమెయిల్ చిరునామా', 'పంపినవారి చిరునామా చెల్లుబాటు అయ్యే డొమైన్ ఫార్మాట్‌లో లేదు.'],
      nonStandardPhone: ['ప్రామాణికం కాని ఫోన్ నంబర్ ఫార్మాట్', 'నంబర్ ప్రామాణిక E.164, టోల్-ఫ్రీ లేదా భారతీయ 10-అంకెల ఫార్మాట్‌తో సరిపోలదు.'],
      unsolicitedHelpline: ['నకిలీ హెల్ప్‌లైన్ లేదా అధికారి నెపం', 'కస్టమర్ కేర్, రీఫండ్ లేదా అధికారి నకలు వాదనలతో జతచేయబడింది.'],
      deceptivePaymentQr: ['మోసపూరిత చెల్లింపు URI సందర్భం', 'QR చెల్లింపు URI లో refund, cashback లేదా బహుమతి పదాలు ఉన్నాయి—చెల్లింపు QR డబ్బు పంపడానికి మాత్రమే.'],
      prefilledAmountQr: ['ముందుగా నింపిన చెల్లింపు మొత్తం', 'QR కోడ్ {currency} {amount} బదిలీని అభ్యర్థిస్తుంది. ఆమోదించే ముందు ధృవీకరించండి.'],
      highValueAmountQr: ['అధిక-విలువ ముందస్తు చెల్లింపు', 'అధిక మొత్తాన్ని ({amount}) కలిగి ఉంది; ఇది అనూహ్య చెల్లింపు కాదని నిర్ధారించండి.'],
      missingPayeeQr: ['అసంపూర్ణ చెల్లింపు స్వీకర్త చిరునామా', 'చెల్లింపు URI లో స్పష్టమైన స్వీకర్త గుర్తింపు (pa) లేదు.'],
      hiddenShortlinkQr: ['QR షార్ట్‌లింక్ ద్వారా దాచిన లక్ష్యం', 'QR తో URL షార్ట్‌నర్ కలపడం ద్వారా తుది గమ్యస్థానం పూర్తిగా మరుగున పడుతుంది.'],
      suspiciousPaymentLinkQr: ['అనుమానాస్పద చెల్లింపు రీడైరెక్ట్ లింక్', 'నిర్మాణ లోపాలున్న చెల్లింపు లింక్‌ను సూచిస్తుంది.'],
      cryptoQr: ['తిరిగి పొందలేని క్రిప్టో చెల్లింపు QR', '{scheme} వాలెట్ చిరునామాను కలిగి ఉంది; పంపిన తర్వాత వెనక్కి తీసుకోలేరు.'],
      openWifiQr: ['ఎన్‌క్రిప్షన్ లేని ఓపెన్ Wi-Fi QR', 'ఎన్‌క్రిప్షన్ లేని పబ్లిక్ Wi-Fi కి కనెక్ట్ చేస్తుంది, ఇది డేటాకు ప్రమాదకరం.'],
      wepWifiQr: ['పాత WEP Wi-Fi ఎన్‌క్రిప్షన్', 'WEP ఎన్‌క్రిప్షన్ బలహీనమైనది మరియు బ్యాంకింగ్‌కు సురక్షితం కాదు.'],
      suspiciousSsidQr: ['అనుమానాస్పద పబ్లిక్ Wi-Fi SSID పేరు', 'నెట్‌వర్క్ పేరు "{ssid}" ధృవీకరించని పబ్లిక్ హాట్‌స్పాట్ వలె ఉంది.'],
      smsTriggerQr: ['ముందుగా రాసిన SMS ట్రిగ్గర్ QR', 'స్కాన్ చేయడం వల్ల SMS చర్య ప్రారంభమవుతుంది—పంపే ముందు తనిఖీ చేయండి.'],
      openPhishMatch: ['OpenPhish ఫిషింగ్ ఫీడ్ సరిపోలిక', '{note}'],
      urlhausMatch: ['URLhaus మాల్‌వేర్ డేటాబేస్ సరిపోలిక', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP ఖ్యాతి సరిపోలిక', '{note}'],
      otxMatch: ['AlienVault OTX ముప్పు పల్స్ సరిపోలిక', '{note}'],
      vtDetections: ['VirusTotal హానికర గుర్తింపులు', '{note}'],
      aiContextual: ['AI సందర్భోచిత ప్రమాద అంచనా', 'సందర్భ భాష మరియు సోషల్-ఇంజనీరింగ్ విశ్లేషణ {score}/100 (60% వెయిట్) అందించింది.'],
    },
  },
  ml: {
    errors: {
      rateLimit: 'വളരെയധികം അന്വേഷണ അഭ്യർത്ഥനകൾ വന്നിരിക്കുന്നു. വീണ്ടും ശ്രമിക്കുന്നതിന് മുമ്പ് ഒരു മിനിറ്റ് കാത്തിരിക്കുക.',
      invalidMessage: '4 മുതൽ 8000 അക്ഷരങ്ങൾ വരെയുള്ള സന്ദേശം നൽകുക.',
      invalidUrl: 'സാധുവായ ഒരു URL നൽകുക (4 മുതൽ 2048 അക്ഷരങ്ങൾ).',
      invalidEmail: 'വിശകലനം ചെയ്യാൻ അയച്ചയാളുടെ ഇമെയിൽ, വിഷയം അല്ലെങ്കിൽ ഉള്ളടക്കം നൽകുക.',
      invalidPhone: 'പരിശോധിക്കാൻ ഫോൺ നമ്പറോ സംശയാസ്പദ കോൾ വിവരമോ നൽകുക.',
      invalidQr: 'പരിശോധിക്കാൻ ഡീകോഡ് ചെയ്ത QR വിവരങ്ങൾ (2 മുതൽ 4000 അക്ഷരങ്ങൾ) നൽകുക.',
      invalidChat: '4000 അക്ഷരങ്ങളിൽ താഴെയുള്ള ഒരു ചോദ്യം നൽകുക.',
      aiMissing: 'സൗജന്യ AI ദാതാവിന്റെ API കീ ക്രമീകരിച്ചിട്ടില്ല. AI വിശകലനത്തിന് Settings > Secrets-ൽ GROQ_API_KEY (അല്ലെങ്കിൽ SAMBANOVA_API_KEY / OPENROUTER_API_KEY) സജ്ജമാക്കുക.',
      aiAllUnavailable: 'ക്രമീകരിച്ച എല്ലാ AI ദാതാക്കളും താൽക്കാലികമായി ലഭ്യമല്ല. നിയമ-അധിഷ്ഠിത ഫലങ്ങൾ താഴെ കാണിച്ചിരിക്കുന്നു.',
      aiAuthError: 'AI ദാതാവിന്റെ പ്രാമാണീകരണം പരാജയപ്പെട്ടു (HTTP 401/403). Settings > Secrets-ൽ API കീ പരിശോധിക്കുക.',
      aiRateLimited: 'സൗജന്യ AI നിരക്ക് പരിധി എത്തി. നിയമ-അധിഷ്ഠിത ഫലങ്ങൾ കാണിക്കുന്നു; ദയവായി അല്പസമയത്തിന് ശേഷം വീണ്ടും ശ്രമിക്കുക.',
      aiValidationError: 'അസാധുവായ ഇൻപുട്ട് കാരണത്താൽ AI അഭ്യർത്ഥന നിരസിക്കപ്പെട്ടു.',
      aiInvalidJson: 'AI ദാതാവ് ക്രമരഹിതമായ മറുപടി നൽകി. പ്രാദേശിക വിശകലന ഫലങ്ങൾ കാണിക്കുന്നു.',
      aiEmpty: 'AI ദാതാവ് ശൂന്യമായ മറുപടി നൽകി.',
      aiFailed: 'AI വിശകലനം ലഭ്യമല്ല: {msg}',
      cyberGuardEmpty: 'സൈബർഗാർഡ് AI ശൂന്യമായ മറുപടി നൽകി.',
      cyberGuardFailed: 'സൈബർഗാർഡ് AI പിശക്: {msg}',
      cyberGuardHighDemand: 'എല്ലാ AI ദാതാക്കളും താൽക്കാലികമായി തിരക്കിലാണ്. ദയവായി കുറച്ചു നിമിഷങ്ങൾക്ക് ശേഷം വീണ്ടും ശ്രമിക്കുക.',
      cyberGuardRateLimited: 'സൗജന്യ AI നിരക്ക് പരിധി എത്തി. ദയവായി അല്പം കാത്തിരിക്കുക.',
      cyberGuardAuthError: 'AI പ്രാമാണീകരണം പരാജയപ്പെട്ടു. Settings > Secrets-ൽ API കീ പരിശോധിക്കുക.',
      cyberGuardValidationError: 'അഭ്യർത്ഥന ഫോർമാറ്റ് പരിധി കാരണം ചോദ്യം പ്രോസസ്സ് ചെയ്യാനായില്ല.',
    },
    notices: {
      httpsNote: 'HTTPS എൻക്രിപ്ഷൻ യാത്രയിലുള്ള ഡാറ്റയെ മാത്രമേ സംരക്ഷിക്കൂ; HTTPS മാത്രം ഒരു വെബ്‌സൈറ്റിന്റെ വിശ്വാസ്യത ഉറപ്പാക്കുന്നില്ല.',
      malformedHttpsNote: 'URL ഘടന തെറ്റാണ്. സാധുവായ HTTPS മാത്രം സുരക്ഷ ഉറപ്പാക്കുന്നില്ല.',
      phonePatternNotice: 'പാറ്റേൺ അധിഷ്ഠിത സൂചകങ്ങൾ സംശയാസ്പദ വാക്കുകളെ മാത്രമേ വിലയിരുത്തുന്നുള്ളൂ; സ്വകാര്യ ടെലികോം ഡാറ്റാബേസുകൾ പരിശോധിക്കുന്നില്ല.',
      qrSafetyNotice: 'ഡീകോഡ് ചെയ്ത ഉള്ളടക്കം പ്ലെയിൻ ടെക്സ്റ്റായി മാത്രമാണ് കാണിക്കുന്നത്. CIPHER MATRIX ഒരിക്കലും QR ലിങ്കുകൾ സ്വയം തുറക്കില്ല.',
      urlhausNotConfigured: 'URLhaus പരിശോധിച്ചില്ല (ഐച്ഛിക URLHAUS_AUTH_KEY ക്രമീകരിച്ചിട്ടില്ല — സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      urlhausFlagged: 'URLhaus മാൽവെയർ ഡാറ്റാബേസ് അടയാളപ്പെടുത്തി ({threat}).',
      urlhausClean: 'URLhaus ഡാറ്റാബേസിൽ പൊരുത്തം കണ്ടെത്തിയില്ല (സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      urlhausFailed: 'URLhaus പരിശോധന ലഭ്യമല്ല ({status}) — അപൂർണ്ണ പരിശോധനയെ സുരക്ഷിതമായി കരുതരുത്.',
      abuseIpDbNotApplicable: 'AbuseIPDB നേരിട്ടുള്ള IPv4/IPv6 വിലാസങ്ങൾക്ക് മാത്രമേ ബാധകമാകൂ (ഡൊമെയ്‌നിനായി ഒഴിവാക്കി).',
      abuseIpDbPrivateIp: 'സ്വകാര്യ അല്ലെങ്കിൽ റിസർവ് ചെയ്ത IP പരിധി ബാഹ്യ പരിശോധനയിൽ നിന്ന് ഒഴിവാക്കി.',
      abuseIpDbNotConfigured: 'AbuseIPDB പരിശോധിച്ചില്ല (ഐച്ഛിക ABUSEIPDB_API_KEY ക്രമീകരിച്ചിട്ടില്ല — സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      abuseIpDbFlagged: 'AbuseIPDB IP അടയാളപ്പെടുത്തി ({reports} റിപ്പോർട്ടുകളിൽ {score}% ദുരുപയോഗ സ്കോർ).',
      abuseIpDbClean: 'AbuseIPDB റിപ്പോർട്ട്: {score}% ദുരുപയോഗ സ്കോർ ({reports} റിപ്പോർട്ടുകൾ) — സുരക്ഷാ ഗ്യാരണ്ടിയല്ല.',
      abuseIpDbFailed: 'AbuseIPDB പരിശോധന ലഭ്യമല്ല ({status}) — പരാജയം IP സുരക്ഷിതമാണെന്ന് അർത്ഥമാക്കുന്നില്ല.',
      otxNotConfigured: 'AlienVault OTX പരിശോധിച്ചില്ല (ഐച്ഛിക OTX_API_KEY ക്രമീകരിച്ചിട്ടില്ല — സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      otxInvalidIndicator: 'AlienVault OTX-ൽ സൂചകം പരിശോധിക്കാൻ കഴിഞ്ഞില്ല.',
      otxFlagged: 'AlienVault OTX-ൽ {pulses} ഭീഷണി പൾസ്(കൾ) കണ്ടെത്തി.',
      otxClean: 'AlienVault OTX-ൽ സജീവ ഭീഷണി പൾസുകളില്ല (സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      otxFailed: 'AlienVault OTX പരിശോധന ലഭ്യമല്ല ({status}) — പരാജയം സുരക്ഷയെ സൂചിപ്പിക്കുന്നില്ല.',
      openPhishFlagged: 'തത്സമയ OpenPhish ഫിഷിംഗ് ഫീഡിൽ കൃത്യമായ URL പൊരുത്തം കണ്ടെത്തി.',
      openPhishClean: 'നിലവിലെ OpenPhish ഫീഡിൽ പൊരുത്തം കണ്ടെത്തിയില്ല (സുരക്ഷാ ഗ്യാരണ്ടിയല്ല).',
      openPhishFailed: 'OpenPhish ഫീഡ് താൽക്കാലികമായി ലഭ്യമല്ല — പരാജയപ്പെട്ട പരിശോധനയെ സുരക്ഷിതമായി കരുതരുത്.',
      vtNotConfigured: 'VIRUSTOTAL_API_KEY ക്രമീകരിച്ചിട്ടില്ല; ഘടനാപരമായ നിയമങ്ങൾ പ്രയോഗിച്ചു.',
      vtReport: 'VirusTotal റിപ്പോർട്ട്: {malicious} ഹാനികരം, {suspicious} സംശയാസ്പദം.',
      vtHttpError: 'VirusTotal പരിശോധന ലഭ്യമല്ല (HTTP {status}) — സുരക്ഷയെ സൂചിപ്പിക്കുന്നില്ല.',
      vtFailed: 'VirusTotal പരിശോധന പരാജയപ്പെട്ടു അല്ലെങ്കിൽ സമയം കഴിഞ്ഞു — സുരക്ഷിതമായി കരുതരുത്.',
    },
    detectedLangs: {
      autoPattern: 'നിയമങ്ങളിലൂടെ സ്വയം കണ്ടെത്തിയത്',
      urlTechnical: 'URL / സാങ്കേതികം',
      qrTechnical: 'QR പേലോഡ് / സാങ്കേതികം',
    },
    fallbacks: {
      messageExplanation: 'നിയമ-അധിഷ്ഠിത സ്കാൻ പൂർത്തിയായി. പൂർണ്ണ ബഹുഭാഷാ AI വിശദീകരണത്തിനായി Settings > Secrets-ൽ GROQ_API_KEY പോലുള്ള സൗജന്യ AI കീ ക്രമീകരിക്കുക.',
      messageActions: [
        'സ്ഥിരീകരിക്കാത്ത ലിങ്കുകളിൽ ക്ലിക്ക് ചെയ്യുകയോ OTP, PIN, പാസ്‌വേഡുകൾ പങ്കിടുകയോ ചെയ്യരുത്.',
        'ഔദ്യോഗിക വെബ്‌സൈറ്റോ ആപ്പോ വഴി വിവരങ്ങൾ നേരിട്ട് സ്ഥിരീകരിക്കുക.',
      ],
      messageLimitations: 'ഈ സ്കോർ പാറ്റേൺ പരിശോധനയും AI വിശകലനവും ചേർന്നുള്ള മാർഗ്ഗനിർദ്ദേശമാണ്; ഉറപ്പായ സാധ്യതയല്ല.',
      urlExplanation: 'URL ഘടനാപരമായ പരിശോധന പൂർത്തിയായി. HTTPS മാത്രം വെബ്‌സൈറ്റ് സുരക്ഷിതമാണെന്ന് ഉറപ്പാക്കുന്നില്ല.',
      urlActions: [
        'സംശയാസ്പദ URL-കൾ തുറക്കുകയോ സ്ഥിരീകരിക്കാത്ത ഡൊമെയ്‌നുകളിൽ വിവരങ്ങൾ നൽകുകയോ ചെയ്യരുത്.',
        'സന്ദേശ ലിങ്കുകളിൽ ക്ലിക്ക് ചെയ്യാതെ ഔദ്യോഗിക URL-കൾ നേരിട്ട് ടൈപ്പ് ചെയ്യുക.',
      ],
      urlLimitations: 'ഈ ഉപകരണം വെബ്‌പേജ് തുറക്കാതെ തന്നെ URL ഘടന സുരക്ഷിതമായി പരിശോധിക്കുന്നു.',
      emailExplanation: 'ഇമെയിൽ ഘടനയും കീവേഡ് പരിശോധനയും പൂർത്തിയായി. മറുപടി നൽകുന്നതിന് മുമ്പ് അയച്ചയാളുടെ ഡൊമെയ്ൻ പരിശോധിക്കുക.',
      emailActions: [
        'പ്രദർശിപ്പിക്കുന്ന പേരിന് പകരം യഥാർത്ഥ അയച്ചയാളുടെ ഡൊമെയ്ൻ പരിശോധിക്കുക.',
        'അപ്രതീക്ഷിത അറ്റാച്ച്‌മെന്റുകൾ ഡൗൺലോഡ് ചെയ്യരുത്.',
      ],
      emailLimitations: 'മെയിൽ സെർവറുകളിൽ നിന്ന് SPF/DKIM/DMARC രേഖകൾ നേരിട്ട് പരിശോധിക്കുന്നില്ല.',
      phoneExplanation: 'ഫോൺ ഫോർമാറ്റും കോൾ-പാറ്റേൺ പരിശോധനയും പൂർത്തിയായി. ഔദ്യോഗിക ബാങ്കിംഗ് ആപ്പ് വഴി നമ്പറുകൾ സ്ഥിരീകരിക്കുക.',
      phoneActions: [
        'അപരിചിത കോളർമാരുമായി OTP, PIN അല്ലെങ്കിൽ സ്ക്രീൻ-ഷെയറിംഗ് പങ്കിടരുത്.',
        'ഔദ്യോഗിക വെബ്‌സൈറ്റിൽ നിന്നോ കാർഡിന്റെ പിന്നിൽ നിന്നോ മാത്രം കസ്റ്റമർ കെയർ നമ്പർ എടുക്കുക.',
      ],
      phoneLimitations: 'പാറ്റേൺ പരിശോധനകൾക്ക് സ്വകാര്യ ടെലികോം വിവരങ്ങൾ പരിശോധിക്കാനാവില്ല.',
      qrExplanationWithFactors: 'ലിങ്കുകൾ തുറക്കാതെ {type} QR വിവരങ്ങൾ സുരക്ഷിതമായി ഡീകോഡ് ചെയ്തു. പ്രവർത്തിക്കുന്നതിന് മുമ്പ് താഴെയുള്ള അപകട സൂചകങ്ങൾ കാണുക.',
      qrExplanationClean: 'ലിങ്കുകൾ തുറക്കാതെ {type} QR വിവരങ്ങൾ സുരക്ഷിതമായി ഡീകോഡ് ചെയ്തു. പ്രാദേശിക നിയമങ്ങളിൽ വ്യക്തമായ തട്ടിപ്പ് സൂചകങ്ങളില്ല.',
      qrDetectedTypeEvidence: 'കണ്ടെത്തിയ QR തരം: {type}',
      qrActions: [
        'തുറക്കുന്നതിനോ പണം അയയ്ക്കുന്നതിനോ മുമ്പ് ഡീകോഡ് ചെയ്ത URL അല്ലെങ്കിൽ വിലാസം പരിശോധിക്കുക.',
        'പണമോ റീഫണ്ടോ ലഭിക്കാൻ ഒരിക്കലും പേയ്‌മെന്റ് QR കോഡ് അംഗീകരിക്കരുത്.',
        'ബാങ്കിംഗിനായി സുരക്ഷിതമല്ലാത്ത പൊതു Wi-Fi QR നെറ്റ്‌വർക്കുകളിൽ കണക്റ്റ് ചെയ്യരുത്.',
      ],
      qrLimitations: 'CIPHER MATRIX ലക്ഷ്യ URL തുറക്കാതെ തന്നെ QR വിവരങ്ങൾ സുരക്ഷിതമായി പരിശോധിക്കുന്നു.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI പേയ്‌മെന്റ് URI',
      'Payment Link': 'പേയ്‌മെന്റ് ലിങ്ക്',
      'Contact Details': 'കോൺടാക്റ്റ് വിവരങ്ങൾ',
      'Wi-Fi Credentials': 'Wi-Fi വിവരങ്ങൾ',
      'Communication Action': 'ആശയവിനിമയ നടപടി',
      'Plain Text': 'സാധാരണ വാചകം',
    },
    factors: {
      credentialRequest: ['പാസ്‌വേഡ് അല്ലെങ്കിൽ OTP അഭ്യർത്ഥന', 'OTP, PIN, CVV അല്ലെങ്കിൽ പാസ്‌വേഡ് പോലുള്ള രഹസ്യങ്ങൾ ആവശ്യപ്പെടുന്നു.'],
      artificialUrgency: ['കൃത്രിമ അടിയന്തരാവസ്ഥ അല്ലെങ്കിൽ അക്കൗണ്ട് ഭീഷണി', 'അക്കൗണ്ട് ബ്ലോക്ക് ചെയ്യുമെന്ന് ഭീഷണിപ്പെടുത്തി തിരക്കുകൂട്ടുന്നു.'],
      prizeLure: ['അപ്രതീക്ഷിത സമ്മാന അല്ലെങ്കിൽ ലോട്ടറി പ്രലോഭനം', 'ലോട്ടറി, ക്യാഷ്ബാക്ക് അല്ലെങ്കിൽ സമ്മാനങ്ങൾ വാഗ്ദാനം ചെയ്യുന്നു.'],
      paymentCollect: ['പേയ്‌മെന്റ് തട്ടിപ്പ് സൂചന', 'പണം ലഭിക്കാൻ QR സ്കാൻ ചെയ്യാനോ PIN നൽകാനോ പറയുന്നു (പണം നഷ്ടപ്പെടുന്ന കെണി).'],
      fakeJob: ['സ്ഥിരീകരിക്കാത്ത ജോലി അല്ലെങ്കിൽ ടാസ്ക് വരുമാന വാഗ്ദാനം', 'ഉയർന്ന പ്രതിദിന വരുമാനം വാഗ്ദാനം ചെയ്യുകയോ രജിസ്ട്രേഷൻ ഫീസ് ചോദിക്കുകയോ ചെയ്യുന്നു.'],
      investment: ['ഉറപ്പായ ഉയർന്ന ലാഭ നിക്ഷേപ അവകാശവാദം', 'അയാഥാർത്ഥവും നഷ്ടമില്ലാത്തതുമായ സാമ്പത്തിക ലാഭം വാഗ്ദാനം ചെയ്യുന്നു.'],
      delivery: ['ഡെലിവറി / കസ്റ്റംസ് ഫീസ് വ്യാജ കാരണം', 'പാർസൽ തടഞ്ഞുവെച്ചെന്ന് പറഞ്ഞ് ലിങ്ക് പരിശോധനയോ ഫീസോ ചോദിക്കുന്നു.'],
      remoteAccess: ['റിമോട്ട് ആക്സസ് അല്ലെങ്കിൽ APK ഇൻസ്റ്റാൾ ആവശ്യം', 'റിമോട്ട്-കൺട്രോൾ ആപ്പുകളോ അജ്ഞാത APK ഫയലുകളോ ഇൻസ്റ്റാൾ ചെയ്യാൻ പറയുന്നു.'],
      embeddedLinks: ['ഉൾപ്പെടുത്തിയ ലിങ്കുകൾ', 'പരിശോധന ആവശ്യമുള്ള {count} URL(കൾ) കണ്ടെത്തി.'],
      callbackNumber: ['അടിയന്തര കോൾബാക്ക് നമ്പർ', 'അടിയന്തര പരിശോധനാ അവകാശവാദത്തോടൊപ്പം ഫോൺ നമ്പർ നൽകുന്നു.'],
      malformedUrl: ['തെറ്റായ URL ഘടന', 'നൽകിയ URL സാധാരണ വെബ് വിലാസമായി വായിക്കാൻ കഴിഞ്ഞില്ല.'],
      missingHttps: ['HTTPS എൻക്രിപ്ഷൻ ഇല്ല', 'HTTPS-ന് പകരം സുരക്ഷിതമല്ലാത്ത HTTP ഉപയോഗിക്കുന്നു.'],
      rawIp: ['നേരിട്ടുള്ള IP വിലാസ ഹോസ്റ്റ്', 'ഡൊമെയ്ൻ പേരിന് പകരം IP വിലാസം ഉപയോഗിക്കുന്നു.'],
      urlShortener: ['URL ഷോർട്ടനർ മറവ്', 'ഷോർട്ട് ലിങ്കുകൾ യഥാർത്ഥ ലക്ഷ്യ ഡൊമെയ്ൻ മറയ്ക്കുന്നു.'],
      suspiciousTld: ['ഉയർന്ന ദുരുപയോഗ TLD (.{tld})', '.{tld} എക്സ്റ്റൻഷൻ താൽക്കാലിക ഫിഷിംഗ് സൈറ്റുകളിൽ സാധാരണമാണ്.'],
      punycode: ['പ്യൂണികോഡ് (IDN ഹോമോഗ്രാഫ് ഭീഷണി)', 'ഡൊമെയ്നിൽ xn-- എൻകോഡിംഗ് ഉണ്ട്; ഇത് യഥാർത്ഥ അക്ഷരങ്ങളെ അനുകരിക്കാം.'],
      atSymbol: ['@ റീഡയറക്ട് തന്ത്രം', 'URL-ൽ @ ചിഹ്നമുണ്ട്; ഇത് യഥാർത്ഥ ഹോസ്റ്റിനെ മറയ്ക്കാൻ ഉപയോഗിക്കാം.'],
      excessiveSubdomains: ['അമിത സബ്‌ഡൊമെയ്‌നുകൾ', 'യഥാർത്ഥ ഡൊമെയ്ൻ മറയ്ക്കാൻ {count} സബ്‌ഡൊമെയ്‌നുകൾ ഉപയോഗിക്കുന്നു.'],
      brandLookalike: ['സാധ്യതയുള്ള ബ്രാൻഡ് അനുകരണം ({brand})', 'ഹോസ്റ്റ് നാമം ഔദ്യോഗിക ഡൊമെയ്‌നിന് പുറത്ത് "{brand}" നെ അനുകരിക്കുന്നു.'],
      sensitiveKeywordsUrl: ['URL-ൽ സംവേദനക്ഷമമായ വാക്കുകൾ', 'ഘടനാപരമായ പിഴവുകളോടൊപ്പം ലോഗിൻ/ബാങ്കിംഗ് വാക്കുകൾ അടങ്ങിയിരിക്കുന്നു.'],
      longUrl: ['അസാധാരണമായ നീളമുള്ള URL', 'ലക്ഷ്യം മറയ്ക്കാൻ നീളമുള്ള URL ഉപയോഗിക്കുന്നു.'],
      freeWebmailBrand: ['സൗജന്യ വെബ്‌മെയിലിൽ നിന്നുള്ള ബ്രാൻഡ് അവകാശവാദം', 'ഉള്ളടക്കം "{brand}" പരാമർശിക്കുമ്പോൾ അയച്ചയാൾ സൗജന്യ മെയിൽ ({domain}) ഉപയോഗിക്കുന്നു.'],
      senderLookalike: ['അയച്ചയാളുടെ ഡൊമെയ്ൻ അനുകരണം ({brand})', '"{domain}" എന്ന ഡൊമെയ്ൻ "{brand}" നെ അനുകരിക്കുന്നതായി തോന്നുന്നു.'],
      riskyAttachment: ['അപകടകരമായ അറ്റാച്ച്‌മെന്റ് തരം', 'എക്സിക്യൂട്ടബിൾ, സ്ക്രിപ്റ്റ് അല്ലെങ്കിൽ മാക്രോ ഫയലുകൾ പരാമർശിക്കുന്നു.'],
      malformedSender: ['തെറ്റായ ഇമെയിൽ വിലാസം', 'അയച്ചയാളുടെ വിലാസം സാധുവായ ഡൊമെയ്ൻ ഫോർമാറ്റിലല്ല.'],
      nonStandardPhone: ['സാധാരണമല്ലാത്ത ഫോൺ നമ്പർ ഘടന', 'നമ്പർ E.164, ടോൾ-ഫ്രീ അല്ലെങ്കിൽ ഇന്ത്യൻ 10-അക്ക ഘടനയുമായി പൊരുത്തപ്പെടുന്നില്ല.'],
      unsolicitedHelpline: ['വ്യാജ ഹെൽപ്പ്‌ലൈൻ അല്ലെങ്കിൽ അധികാരി വ്യാജം', 'കസ്റ്റമർ കെയർ, റീഫണ്ട് അല്ലെങ്കിൽ അധികാരി ഭീഷണിയുമായി ബന്ധപ്പെടുത്തിയിരിക്കുന്നു.'],
      deceptivePaymentQr: ['വഞ്ചനാപരമായ പേയ്‌മെന്റ് URI', 'QR പേയ്‌മെന്റിൽ refund, cashback അല്ലെങ്കിൽ സമ്മാന വാക്കുകളുണ്ട്—പേയ്‌മെന്റ് QR പണം അയയ്ക്കാൻ മാത്രമാണ്.'],
      prefilledAmountQr: ['മുൻകൂട്ടി നിശ്ചയിച്ച തുക അഭ്യർത്ഥന', 'QR കോഡ് {currency} {amount} അയയ്ക്കാൻ ആവശ്യപ്പെടുന്നു. അംഗീകരിക്കും മുമ്പ് പരിശോധിക്കുക.'],
      highValueAmountQr: ['ഉയർന്ന തുക മുൻകൂർ പേയ്‌മെന്റ്', 'ഉയർന്ന തുക ({amount}) ഉൾക്കൊള്ളുന്നു; അപ്രതീക്ഷിത പേയ്‌മെന്റല്ലെന്ന് ഉറപ്പാക്കുക.'],
      missingPayeeQr: ['അപൂർണ്ണമായ സ്വീകർത്താവിന്റെ വിലാസം', 'പേയ്‌മെന്റ് URI-ൽ വ്യക്തമായ സ്വീകർത്താവ് (pa) ഇല്ല.'],
      hiddenShortlinkQr: ['QR ഷോർട്ട്‌ലിങ്ക് വഴി മറച്ച ലക്ഷ്യം', 'QR-നൊപ്പം ഷോർട്ട് ലിങ്ക് ചേർക്കുന്നത് യഥാർത്ഥ വിലാസം പൂർണ്ണമായും മറയ്ക്കുന്നു.'],
      suspiciousPaymentLinkQr: ['സംശയാസ്പദ പേയ്‌മെന്റ് റീഡയറക്ട് ലിങ്ക്', 'ഘടനാപരമായ പിഴവുകളുള്ള പേയ്‌മെന്റ് ലിങ്കിലേക്ക് നയിക്കുന്നു.'],
      cryptoQr: ['തിരിച്ചെടുക്കാനാവാത്ത ക്രിപ്റ്റോ പേയ്‌മെന്റ് QR', '{scheme} വാലറ്റ് വിലാസമാണ്; അയച്ചാൽ തിരിച്ചെടുക്കാനാവില്ല.'],
      openWifiQr: ['എൻക്രിപ്ഷൻ ഇല്ലാത്ത ഓപ്പൺ Wi-Fi QR', 'സുരക്ഷിതമല്ലാത്ത തുറന്ന Wi-Fi-യിലേക്ക് ബന്ധിപ്പിക്കുന്നു.'],
      wepWifiQr: ['പഴയ WEP Wi-Fi എൻക്രിപ്ഷൻ', 'WEP സുരക്ഷിതമല്ല, ബാങ്കിംഗിന് ഉപയോഗിക്കരുത്.'],
      suspiciousSsidQr: ['സംശയാസ്പദ പൊതു Wi-Fi പേര്', 'നെറ്റ്‌വർക്ക് പേര് "{ssid}" വ്യാജ പൊതു ഹോട്ട്‌സ്‌പോട്ട് പോലെ തോന്നുന്നു.'],
      smsTriggerQr: ['മുൻകൂട്ടി തയ്യാറാക്കിയ SMS ട്രിഗർ QR', 'സ്കാൻ ചെയ്യുന്നത് SMS അയയ്ക്കാൻ പ്രേരിപ്പിക്കുന്നു—അയയ്ക്കും മുമ്പ് പരിശോധിക്കുക.'],
      openPhishMatch: ['OpenPhish ഫിഷിംഗ് ഫീഡ് പൊരുത്തം', '{note}'],
      urlhausMatch: ['URLhaus മാൽവെയർ ഡാറ്റാബേസ് പൊരുത്തം', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP പ്രശസ്തി പൊരുത്തം', '{note}'],
      otxMatch: ['AlienVault OTX ഭീഷണി പൾസ് പൊരുത്തം', '{note}'],
      vtDetections: ['VirusTotal ഹാനികര കണ്ടെത്തലുകൾ', '{note}'],
      aiContextual: ['AI സാഹചര്യ അപകട വിലയിരുത്തൽ', 'ഭാഷാ-സാഹചര്യ വിശകലനം {score}/100 (60% ഭാരം) സംഭാവന നൽകി.'],
    },
  },
  mr: {
    errors: {
      rateLimit: 'खूप जास्त तपास विनंत्या आल्या आहेत. पुन्हा प्रयत्न करण्यापूर्वी कृपया एक मिनिट थांबा.',
      invalidMessage: 'कृपया 4 ते 8000 वर्णांदरम्यान संदेश प्रविष्ट करा.',
      invalidUrl: 'कृपया वैध URL प्रविष्ट करा (4 ते 2048 वर्ण).',
      invalidEmail: 'विश्लेषणासाठी कृपया प्रेषक ईमेल, विषय किंवा ईमेल मजकूर द्या.',
      invalidPhone: 'तपासणीसाठी कृपया फोन नंबर किंवा संशयास्पद कॉल संदर्भ द्या.',
      invalidQr: 'तपासणीसाठी कृपया डीकोड केलेला QR मजकूर (2 ते 4000 वर्ण) द्या.',
      invalidChat: 'कृपया 4000 वर्णांच्या आत प्रश्न प्रविष्ट करा.',
      aiMissing: 'कोणतीही मोफत AI प्रदाता API की कॉन्फिगर केलेली नाही. AI विश्लेषणासाठी Settings > Secrets मध्ये GROQ_API_KEY (किंवा SAMBANOVA_API_KEY / OPENROUTER_API_KEY) सेट करा.',
      aiAllUnavailable: 'सर्व कॉन्फिगर केलेले AI प्रदाते तात्पुरते व्यस्त किंवा अनुपलब्ध आहेत. खाली नियम-आधारित आणि धोका-माहिती निकाल दाखवले आहेत.',
      aiAuthError: 'AI प्रदाता प्रमाणीकरण अयशस्वी झाले (HTTP 401/403). Settings > Secrets मध्ये तुमची API की तपासा.',
      aiRateLimited: 'मोफत AI दर मर्यादा पूर्ण झाली आहे. नियम-आधारित निकाल दाखवले जात आहेत; कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.',
      aiValidationError: 'अमान्य इनपुट घटकांमुळे AI विनंती नाकारली गेली.',
      aiInvalidJson: 'AI प्रदात्याने असंरचित प्रतिसाद दिला. स्थानिक विश्लेषण निकाल दाखवले जात आहेत.',
      aiEmpty: 'AI प्रदात्याने रिकामा प्रतिसाद दिला.',
      aiFailed: 'AI विश्लेषण उपलब्ध नाही: {msg}',
      cyberGuardEmpty: 'सायबरगार्ड AI ने रिकामा प्रतिसाद दिला.',
      cyberGuardFailed: 'सायबरगार्ड AI त्रुटी: {msg}',
      cyberGuardHighDemand: 'सर्व AI प्रदाते तात्पुरते जास्त मागणीवर आहेत. कृपया काही क्षणांनी पुन्हा प्रयत्न करा.',
      cyberGuardRateLimited: 'मोफत AI दर मर्यादा गाठली आहे. कृपया थोडा वेळ थांबून पुन्हा विचारा.',
      cyberGuardAuthError: 'AI प्रमाणीकरण अयशस्वी झाले. Settings > Secrets मध्ये API की तपासा.',
      cyberGuardValidationError: 'विनंती स्वरूप मर्यादेमुळे प्रश्न प्रक्रिया करता आला नाही.',
    },
    notices: {
      httpsNote: 'HTTPS एन्क्रिप्शन फक्त डेटा प्रवास सुरक्षित ठेवते, परंतु केवळ HTTPS कधीही वेबसाइट सुरक्षित असल्याची हमी देत नाही.',
      malformedHttpsNote: 'URL रचना अमान्य आहे. केवळ वैध HTTPS सुरक्षिततेची हमी देत नाही.',
      phonePatternNotice: 'नमुना-आधारित निर्देशक केवळ संशयास्पद शब्द किंवा तोतयागिरीचे संकेत ओळखतात; ते खाजगी टेलिकॉम डेटाबेस तपासत नाहीत.',
      qrSafetyNotice: 'डीकोड केलेला मजकूर फक्त साध्या मजकुरात दाखवला जातो. CIPHER MATRIX कधीही QR दुवे आपोआप उघडत नाही.',
      urlhausNotConfigured: 'URLhaus तपासणी केली नाही (ऐच्छिक URLHAUS_AUTH_KEY कॉन्फिगर केलेली नाही — सुरक्षिततेची हमी नाही).',
      urlhausFlagged: 'URLhaus मालवेअर डेटाबेसने चिन्हांकित केले ({threat}).',
      urlhausClean: 'URLhaus डेटाबेसमध्ये जुळणारे आढळले नाही (ही सुरक्षिततेची हमी नाही).',
      urlhausFailed: 'URLhaus तपासणी उपलब्ध नाही ({status}) — अपूर्ण तपासणी सुरक्षित समजू नका.',
      abuseIpDbNotApplicable: 'AbuseIPDB फक्त थेट IPv4/IPv6 पत्त्यांसाठी लागू होते (डोमेनसाठी वगळले).',
      abuseIpDbPrivateIp: 'खाजगी किंवा राखीव IP श्रेणी बाह्य तपासणीतून वगळली.',
      abuseIpDbNotConfigured: 'AbuseIPDB तपासणी केली नाही (ऐच्छिक ABUSEIPDB_API_KEY कॉन्फिगर केलेली नाही — सुरक्षिततेची हमी नाही).',
      abuseIpDbFlagged: 'AbuseIPDB ने IP चिन्हांकित केला ({reports} अहवालांमध्ये {score}% गैरवापर स्कोर).',
      abuseIpDbClean: 'AbuseIPDB अहवाल: {score}% गैरवापर स्कोर ({reports} अहवाल) — ही सुरक्षिततेची हमी नाही.',
      abuseIpDbFailed: 'AbuseIPDB तपासणी उपलब्ध नाही ({status}) — अयशस्वी झाल्यास IP सुरक्षित मानू नका.',
      otxNotConfigured: 'AlienVault OTX तपासणी केली नाही (ऐच्छिक OTX_API_KEY कॉन्फिगर केलेली नाही — सुरक्षिततेची हमी नाही).',
      otxInvalidIndicator: 'AlienVault OTX मध्ये निर्देशक तपासता आला नाही.',
      otxFlagged: 'AlienVault OTX मध्ये {pulses} धोका पल्स आढळले.',
      otxClean: 'AlienVault OTX मध्ये सक्रिय धोका पल्स नाहीत (ही सुरक्षिततेची हमी नाही).',
      otxFailed: 'AlienVault OTX तपासणी उपलब्ध नाही ({status}) — अयशस्वी होणे सुरक्षिततेचा पुरावा नाही.',
      openPhishFlagged: 'थेट OpenPhish फिशिंग फीडमध्ये अचूक URL जुळणी आढळली.',
      openPhishClean: 'सध्याच्या OpenPhish फीडमध्ये अचूक जुळणी नाही (ही सुरक्षिततेची हमी नाही).',
      openPhishFailed: 'OpenPhish फीड तात्पुरते अनुपलब्ध आहे — अयशस्वी तपासणी सुरक्षित समजू नका.',
      vtNotConfigured: 'VIRUSTOTAL_API_KEY कॉन्फिगर केलेली नाही; संरचनात्मक नियम लागू केले.',
      vtReport: 'VirusTotal अहवाल: {malicious} धोकादायक, {suspicious} संशयास्पद.',
      vtHttpError: 'VirusTotal तपासणी उपलब्ध नाही (HTTP {status}) — सुरक्षिततेचा पुरावा नाही.',
      vtFailed: 'VirusTotal तपासणी अयशस्वी किंवा वेळ संपला — सुरक्षित मानू नका.',
    },
    detectedLangs: {
      autoPattern: 'नियमांद्वारे स्वयं-ओळखलेले',
      urlTechnical: 'URL / तांत्रिक',
      qrTechnical: 'QR पेलोड / तांत्रिक',
    },
    fallbacks: {
      messageExplanation: 'नियम-आधारित तपासणी पूर्ण झाली. पूर्ण बहुभाषिक AI स्पष्टीकरणासाठी Settings > Secrets मध्ये GROQ_API_KEY सारखी मोफत AI की कॉन्फिगर करा.',
      messageActions: [
        'अप्रमाणित दुव्यांवर क्लिक करू नका किंवा OTP, PIN, पासवर्ड शेअर करू नका.',
        'अधिकृत वेबसाइट किंवा ॲपद्वारे दाव्यांची स्वतंत्रपणे खात्री करा.',
      ],
      messageLimitations: 'हा गुण नमुना जुळणी आणि AI विश्लेषणाचा मार्गदर्शक अंदाज आहे; सांख्यिकीयदृष्ट्या सिद्ध शक्यता नाही.',
      urlExplanation: 'URL संरचनात्मक तपासणी पूर्ण झाली. केवळ HTTPS वेबसाइट सुरक्षित असल्याची हमी देत नाही.',
      urlActions: [
        'संशयास्पद URL उघडू नका किंवा अप्रमाणित डोमेनवर तपशील भरू नका.',
        'संदेशातील दुव्यांवर क्लिक करण्याऐवजी अधिकृत बँक किंवा सरकारी URL स्वतः टाइप करा.',
      ],
      urlLimitations: 'हे साधन लक्ष्य वेबपृष्ठ न उघडता URL रचना सुरक्षितपणे तपासते.',
      emailExplanation: 'ईमेल रचना आणि कीवर्ड तपासणी पूर्ण झाली. उत्तर देण्यापूर्वी प्रेषक डोमेन तपासा.',
      emailActions: [
        'प्रदर्शन नावाऐवजी वास्तविक प्रेषक डोमेन तपासा.',
        'अपेक्षित नसलेले अटॅचमेंट डाउनलोड करू नका.',
      ],
      emailLimitations: 'येथे मेल सर्व्हरवरून SPF/DKIM/DMARC नोंदी थेट तपासल्या जात नाहीत.',
      phoneExplanation: 'फोन स्वरूप आणि कॉल नमुना तपासणी पूर्ण झाली. अधिकृत बँकिंग ॲपद्वारे नंबर सत्यापित करा.',
      phoneActions: [
        'अनोळखी कॉलरसोबत OTP, PIN किंवा स्क्रीन-शेअरिंग शेअर करू नका.',
        'अधिकृत वेबसाइट किंवा कार्डच्या मागील भागावरूनच ग्राहक सेवा क्रमांक घ्या.',
      ],
      phoneLimitations: 'नमुना तपासणी खाजगी टेलिकॉम ग्राहक नोंदणी तपासू शकत नाही.',
      qrExplanationWithFactors: 'दुवे न उघडता {type} QR पेलोड सुरक्षितपणे डीकोड केला. कृती करण्यापूर्वी खालील धोक्याचे संकेत पहा.',
      qrExplanationClean: 'दुवे न उघडता {type} QR पेलोड सुरक्षितपणे डीकोड केला. स्थानिक नियमांमध्ये स्पष्ट फसवणूक आढळली नाही.',
      qrDetectedTypeEvidence: 'ओळखलेला QR प्रकार: {type}',
      qrActions: [
        'उघडण्यापूर्वी किंवा पैसे पाठवण्यापूर्वी डीकोड केलेला URL किंवा प्राप्तकर्ता पत्ता काळजीपूर्वक तपासा.',
        'पैसे किंवा परतावा मिळवण्यासाठी कधीही पेमेंट QR कोड मंजूर करू नका.',
        'बँकिंगसाठी असुरक्षित सार्वजनिक Wi-Fi QR नेटवर्कशी जोडू नका.',
      ],
      qrLimitations: 'CIPHER MATRIX लक्ष्य URL उघडल्याशिवाय QR पेलोड सुरक्षितपणे तपासते.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI पेमेंट URI',
      'Payment Link': 'पेमेंट दुवा',
      'Contact Details': 'संपर्क तपशील',
      'Wi-Fi Credentials': 'Wi-Fi तपशील',
      'Communication Action': 'संपर्क कृती',
      'Plain Text': 'साधा मजकूर',
    },
    factors: {
      credentialRequest: ['क्रेडेन्शियल किंवा OTP विनंती', 'संवेदनशील माहिती (OTP, PIN, CVV, पासवर्ड) मागते.'],
      artificialUrgency: ['कृत्रिम तातडी किंवा खाते धमकी', 'घाई करण्यासाठी खाते बंद करण्याची धमकी देते.'],
      prizeLure: ['अयाचित बक्षीस किंवा लॉटरी आमिष', 'अनपेक्षित रोख बक्षीस, लॉटरी किंवा कॅशबॅकचे आमिष दाखवते.'],
      paymentCollect: ['पेमेंट फसवणूक युक्ती', 'पैसे मिळवण्यासाठी QR स्कॅन किंवा PIN टाकण्यास सांगते (पैसे कापण्याचा सापळा).'],
      fakeJob: ['अप्रमाणित नोकरी किंवा टास्क उत्पन्न ऑफर', 'कमी श्रमात जास्त दैनिक कमाई किंवा नोंदणी शुल्क मागते.'],
      investment: ['हमी उच्च-परतावा गुंतवणूक दावा', 'अवास्तविक आणि जोखीम-मुक्त आर्थिक परताव्याचे आश्वासन देते.'],
      delivery: ['डिलिव्हरी / कस्टम शुल्क बहाणा', 'पार्सल अडकल्याचा दावा करून दुवा पडताळणी किंवा शुल्क मागते.'],
      remoteAccess: ['रिमोट ॲक्सेस किंवा APK विनंती', 'रिमोट-कंट्रोल ॲप्स किंवा अज्ञात APK फाइल्स इन्स्टॉल करण्यास सांगते.'],
      embeddedLinks: ['अंतर्निहित दुवे', 'पडताळणी आवश्यक असलेले {count} URL आढळले.'],
      callbackNumber: ['तातडीचा कॉलबॅक क्रमांक', 'तातडीच्या पडताळणीसह फोन नंबर जोडते.'],
      malformedUrl: ['चुकीची URL रचना', 'सबमिट केलेला URL मानक वेब पत्ता म्हणून वाचता आला नाही.'],
      missingHttps: ['HTTPS एन्क्रिप्शन नाही', 'HTTPS ऐवजी असुरक्षित HTTP वापरते.'],
      rawIp: ['थेट IP पत्ता होस्ट', 'प्रमाणित डोमेनऐवजी संख्यात्मक IP पत्ता वापरते.'],
      urlShortener: ['URL शॉर्टनर लपवणूक', 'शॉर्ट दुवे मूळ गंतव्य डोमेन लपवतात.'],
      suspiciousTld: ['उच्च-दुरुपयोग TLD (.{tld})', '.{tld} विस्तार तात्पुरत्या फिशिंग मोहिमांमध्ये वारंवार दिसतो.'],
      punycode: ['प्युनीकोड (IDN होमोग्राफ धोका)', 'डोमेनमध्ये xn-- एन्कोडिंग आहे, जे वैध अक्षरांची नक्कल करू शकते.'],
      atSymbol: ['@ पुनर्निर्देशन युक्ती', 'URL मध्ये @ चिन्ह आहे, जे मूळ होस्ट लपवू शकते.'],
      excessiveSubdomains: ['अतिरिक्त सबडोमेन नेस्टिंग', 'मूळ डोमेन लपवण्यासाठी {count} सबडोमेन वापरते.'],
      brandLookalike: ['संभाव्य ब्रँड नक्कल ({brand})', 'होस्टनेम अधिकृत डोमेनबाहेर "{brand}" सारखे दिसते.'],
      sensitiveKeywordsUrl: ['URL मध्ये संवेदनशील शब्द', 'संरचनात्मक विसंगतींसह लॉगिन/आर्थिक शब्द वापरते.'],
      longUrl: ['असामान्य लांब URL', 'लक्ष्य लपवण्यासाठी लांब URL वापरला आहे.'],
      freeWebmailBrand: ['मोफत वेबमेलवरून ब्रँड दावा', 'मजकूर "{brand}" चा उल्लेख करतो पण प्रेषक मोफत ईमेल ({domain}) वापरतो.'],
      senderLookalike: ['प्रेषक डोमेन नक्कल ({brand})', 'प्रेषक डोमेन "{domain}" हे "{brand}" ची नक्कल वाटते.'],
      riskyAttachment: ['धोकादायक अटॅचमेंट फाइल प्रकार', 'एक्झिक्युटेबल, स्क्रिप्ट किंवा मॅक्रो फाइल्सचा संदर्भ देते.'],
      malformedSender: ['चुकीचा प्रेषक ईमेल पत्ता', 'प्रेषक पत्ता वैध डोमेन स्वरूपात नाही.'],
      nonStandardPhone: ['अप्रमाणित फोन नंबर स्वरूप', 'क्रमांक E.164, टोल-फ्री किंवा भारतीय 10-अंकी स्वरूपाशी जुळत नाही.'],
      unsolicitedHelpline: ['बनावट हेल्पलाइन किंवा अधिकारी बहाणा', 'ग्राहक सेवा, परतावा किंवा अधिकारी तोतयागिरीशी जोडलेले.'],
      deceptivePaymentQr: ['फसवा पेमेंट URI संदर्भ', 'QR पेमेंटमध्ये refund, cashback किंवा बक्षीस शब्द आहेत—पेमेंट QR फक्त पैसे पाठवतो.'],
      prefilledAmountQr: ['पूर्व-भरलेली पेमेंट रक्कम', 'QR कोड {currency} {amount} पाठवण्याची विनंती करतो. मंजूर करण्यापूर्वी तपासा.'],
      highValueAmountQr: ['उच्च-मूल्य पूर्व-भरलेले पेमेंट', 'मोठी रक्कम ({amount}) समाविष्ट आहे; हे अनपेक्षित पेमेंट नाही ना याची खात्री करा.'],
      missingPayeeQr: ['अपूर्ण प्राप्तकर्ता पत्ता', 'पेमेंट URI मध्ये स्पष्ट प्राप्तकर्ता (pa) नाही.'],
      hiddenShortlinkQr: ['QR शॉर्टलिंकद्वारे लपलेले लक्ष्य', 'QR सोबत शॉर्ट दुवा जोडल्याने अंतिम गंतव्य पूर्णपणे लपते.'],
      suspiciousPaymentLinkQr: ['संशयास्पद पेमेंट पुनर्निर्देशन दुवा', 'संरचनात्मक विसंगती असलेल्या पेमेंट दुव्याकडे निर्देश करते.'],
      cryptoQr: ['अपरिवर्तनीय क्रिप्टो पेमेंट QR', '{scheme} वॉलेट पत्ता आहे; पाठवल्यास परत मिळत नाही.'],
      openWifiQr: ['एन्क्रिप्शन नसलेले खुले Wi-Fi QR', 'असुरक्षित खुल्या Wi-Fi शी जोडते.'],
      wepWifiQr: ['जुने WEP Wi-Fi एन्क्रिप्शन', 'WEP असुरक्षित आहे, बँकिंगसाठी वापरू नका.'],
      suspiciousSsidQr: ['संशयास्पद सार्वजनिक Wi-Fi नाव', 'नेटवर्क नाव "{ssid}" अप्रमाणित सार्वजनिक हॉटस्पॉटसारखे दिसते.'],
      smsTriggerQr: ['पूर्व-लिहिलेला SMS ट्रिगर QR', 'स्कॅन केल्याने SMS कृती सुरू होते—पाठवण्यापूर्वी तपासा.'],
      openPhishMatch: ['OpenPhish फिशिंग फीड जुळणी', '{note}'],
      urlhausMatch: ['URLhaus मालवेअर डेटाबेस जुळणी', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP प्रतिष्ठा जुळणी', '{note}'],
      otxMatch: ['AlienVault OTX धोका पल्स जुळणी', '{note}'],
      vtDetections: ['VirusTotal धोकादायक शोध', '{note}'],
      aiContextual: ['AI संदर्भ धोका मूल्यांकन', 'संदर्भ भाषा आणि सोशल-इंजिनीअरिंग विश्लेषणाने {score}/100 (60% भार) योगदान दिले.'],
    },
  },
  bn: {
    errors: {
      rateLimit: 'অনেক বেশি তদন্তের অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে আবার চেষ্টা করার আগে এক মিনিট অপেক্ষা করুন।',
      invalidMessage: 'অনুগ্রহ করে ৪ থেকে ৮০০০ অক্ষরের মধ্যে একটি বার্তা দিন।',
      invalidUrl: 'অনুগ্রহ করে একটি বৈধ URL লিখুন (৪ থেকে ২০৪৮ অক্ষর)।',
      invalidEmail: 'বিশ্লেষণের জন্য অনুগ্রহ করে প্রেরকের ইমেইল, বিষয় বা মূল পাঠ্য দিন।',
      invalidPhone: 'তদন্তের জন্য অনুগ্রহ করে ফোন নম্বর বা সন্দেহজনক কলের বিবরণ দিন।',
      invalidQr: 'তদন্তের জন্য অনুগ্রহ করে ডিকোড করা QR তথ্য (২ থেকে ৪০০০ অক্ষর) দিন।',
      invalidChat: 'অনুগ্রহ করে ৪০০০ অক্ষরের মধ্যে একটি প্রশ্ন লিখুন।',
      aiMissing: 'কোনো বিনামূল্যের AI প্রদানকারীর API কী কনফিগার করা নেই। AI বিশ্লেষণের জন্য Settings > Secrets-এ GROQ_API_KEY (অথবা SAMBANOVA_API_KEY / OPENROUTER_API_KEY) সেট করুন।',
      aiAllUnavailable: 'সকল কনফিগার করা AI প্রদানকারী সাময়িকভাবে ব্যস্ত বা অনুপলব্ধ। নিচে নিয়ম-ভিত্তিক ও থ্রেট-ইন্টেল ফলাফল দেখানো হয়েছে।',
      aiAuthError: 'AI প্রদানকারীর প্রমাণীকরণ ব্যর্থ হয়েছে (HTTP 401/403)। Settings > Secrets-এ আপনার API কী যাচাই করুন।',
      aiRateLimited: 'বিনামূল্যের AI সীমা পূর্ণ হয়েছে। নিয়ম-ভিত্তিক ফলাফল দেখানো হচ্ছে; অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
      aiValidationError: 'অবৈধ ইনপুট প্যারামিটারের কারণে AI অনুরোধ প্রত্যাখ্যাত হয়েছে।',
      aiInvalidJson: 'AI প্রদানকারী অগঠিত উত্তর দিয়েছে। স্থানীয় বিশ্লেষণের ফলাফল দেখানো হচ্ছে।',
      aiEmpty: 'AI প্রদানকারী খালি উত্তর দিয়েছে।',
      aiFailed: 'AI বিশ্লেষণ অনুপলব্ধ: {msg}',
      cyberGuardEmpty: 'সাইবারগার্ড AI খালি উত্তর দিয়েছে।',
      cyberGuardFailed: 'সাইবারগার্ড AI ত্রুটি: {msg}',
      cyberGuardHighDemand: 'সকল AI প্রদানকারী সাময়িকভাবে বেশি চাপে আছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।',
      cyberGuardRateLimited: 'বিনামূল্যের AI সীমা পূর্ণ হয়েছে। অনুগ্রহ করে একটু অপেক্ষা করে আবার জিজ্ঞাসা করুন।',
      cyberGuardAuthError: 'AI প্রমাণীকরণ ব্যর্থ হয়েছে। Settings > Secrets-এ API কী যাচাই করুন।',
      cyberGuardValidationError: 'অনুরোধের ফরম্যাট সীমার কারণে প্রশ্নটি প্রক্রিয়া করা যায়নি।',
    },
    notices: {
      httpsNote: 'HTTPS এনক্রিপশন কেবল পরিবহনের সময় ডেটা সুরক্ষিত রাখে; শুধু HTTPS কখনোই ওয়েবসাইটের নিরাপত্তা নিশ্চিত করে না।',
      malformedHttpsNote: 'URL গঠন ত্রুটিপূর্ণ। বৈধ HTTPS একাই কোনো সাইটের নিরাপত্তা নিশ্চিত করে না।',
      phonePatternNotice: 'প্যাটার্ন-ভিত্তিক সূচক শুধু সন্দেহজনক শব্দ বা ছদ্মবেশের ইঙ্গিত শনাক্ত করে; ব্যক্তিগত টেলিকম ডেটাবেস যাচাই করে না।',
      qrSafetyNotice: 'ডিকোড করা বিষয়বস্তু শুধু সাধারণ টেক্সট হিসেবে দেখানো হয়। CIPHER MATRIX কখনোই স্বয়ংক্রিয়ভাবে QR লিংক খোলে না।',
      urlhausNotConfigured: 'URLhaus যাচাই করা হয়নি (ঐচ্ছিক URLHAUS_AUTH_KEY কনফিগার করা নেই — নিরাপত্তার গ্যারান্টি নয়)।',
      urlhausFlagged: 'URLhaus ম্যালওয়্যার ডেটাবেস দ্বারা ঝুঁকিপূর্ণ হিসেবে চিহ্নিত ({threat})।',
      urlhausClean: 'URLhaus ডেটাবেসে কোনো মিল পাওয়া যায়নি (এটি নিরাপত্তার গ্যারান্টি নয়)।',
      urlhausFailed: 'URLhaus যাচাই অনুপলব্ধ ({status}) — অসম্পূর্ণ যাচাইকে নিরাপদ মনে করবেন না।',
      abuseIpDbNotApplicable: 'AbuseIPDB কেবল সরাসরি IPv4/IPv6 ঠিকানার ক্ষেত্রে প্রযোজ্য (ডোমেইনের জন্য বাদ দেওয়া হয়েছে)।',
      abuseIpDbPrivateIp: 'ব্যক্তিগত বা সংরক্ষিত IP পরিসীমা বাহ্যিক যাচাই থেকে বাদ দেওয়া হয়েছে।',
      abuseIpDbNotConfigured: 'AbuseIPDB যাচাই করা হয়নি (ঐচ্ছিক ABUSEIPDB_API_KEY কনফিগার করা নেই — নিরাপত্তার গ্যারান্টি নয়)।',
      abuseIpDbFlagged: 'AbuseIPDB IP-টিকে চিহ্নিত করেছে ({reports}টি রিপোর্টে {score}% অপব্যবহার স্কোর)।',
      abuseIpDbClean: 'AbuseIPDB রিপোর্ট: {score}% অপব্যবহার স্কোর ({reports}টি রিপোর্ট) — এটি নিরাপত্তার গ্যারান্টি নয়।',
      abuseIpDbFailed: 'AbuseIPDB যাচাই অনুপলব্ধ ({status}) — ব্যর্থতার অর্থ IP নিরাপদ নয়।',
      otxNotConfigured: 'AlienVault OTX যাচাই করা হয়নি (ঐচ্ছিক OTX_API_KEY কনফিগার করা নেই — নিরাপত্তার গ্যারান্টি নয়)।',
      otxInvalidIndicator: 'AlienVault OTX-এ সূচকটি যাচাই করা যায়নি।',
      otxFlagged: 'AlienVault OTX-এ {pulses}টি থ্রেট পালস পাওয়া গেছে।',
      otxClean: 'AlienVault OTX-এ সক্রিয় থ্রেট পালস পাওয়া যায়নি (নিরাপত্তার গ্যারান্টি নয়)।',
      otxFailed: 'AlienVault OTX যাচাই অনুপলব্ধ ({status}) — ব্যর্থতা নিরাপত্তার প্রমাণ নয়।',
      openPhishFlagged: 'লাইভ OpenPhish ফিশিং ফিডে সঠিক URL মিল পাওয়া গেছে।',
      openPhishClean: 'বর্তমান OpenPhish ফিডে সঠিক মিল পাওয়া যায়নি (নিরাপত্তার গ্যারান্টি নয়)।',
      openPhishFailed: 'OpenPhish ফিড সাময়িকভাবে অনুপলব্ধ — ব্যর্থ যাচাইকে নিরাপদ মনে করবেন না।',
      vtNotConfigured: 'VIRUSTOTAL_API_KEY কনফিগার করা নেই; কাঠামোগত নিয়ম প্রয়োগ করা হয়েছে।',
      vtReport: 'VirusTotal রিপোর্ট: {malicious} ক্ষতিকর, {suspicious} সন্দেহজনক শনাক্তকরণ।',
      vtHttpError: 'VirusTotal যাচাই অনুপলব্ধ (HTTP {status}) — ব্যর্থতা নিরাপত্তার প্রমাণ নয়।',
      vtFailed: 'VirusTotal যাচাই ব্যর্থ হয়েছে বা সময় শেষ হয়েছে — নিরাপদ মনে করবেন না।',
    },
    detectedLangs: {
      autoPattern: 'নিয়মের মাধ্যমে স্বয়ংক্রিয় শনাক্ত',
      urlTechnical: 'URL / প্রযুক্তিগত',
      qrTechnical: 'QR পেলোড / প্রযুক্তিগত',
    },
    fallbacks: {
      messageExplanation: 'নিয়ম-ভিত্তিক স্ক্যান সম্পন্ন হয়েছে। পূর্ণ বহুভাষিক AI ব্যাখ্যার জন্য Settings > Secrets-এ GROQ_API_KEY-এর মতো বিনামূল্যের AI কী কনফিগার করুন।',
      messageActions: [
        'অযাচাইকৃত লিংকে ক্লিক করবেন না বা OTP, PIN, পাসওয়ার্ড শেয়ার করবেন না।',
        'অফিসিয়াল ওয়েবসাইট বা অ্যাপের মাধ্যমে তথ্য স্বাধীনভাবে যাচাই করুন।',
      ],
      messageLimitations: 'এই স্কোরটি প্যাটার্ন ম্যাচিং এবং AI বিশ্লেষণের পরামর্শমূলক সূচক; পরিসংখ্যানগতভাবে প্রমাণিত সম্ভাবনা নয়।',
      urlExplanation: 'URL কাঠামোগত পরিদর্শন সম্পন্ন হয়েছে। শুধু HTTPS ওয়েবসাইটের নিরাপত্তা নিশ্চিত করে না।',
      urlActions: [
        'সন্দেহজনক URL খুলবেন না বা অযাচাইকৃত ডোমেইনে তথ্য দেবেন না।',
        'বার্তার লিংকে ক্লিক করার বদলে অফিসিয়াল ব্যাংক বা সরকারি URL নিজে টাইপ করুন।',
      ],
      urlLimitations: 'এই টুলটি লক্ষ্য ওয়েবপৃষ্ঠা না খুলেই নিরাপদে URL কাঠামো পরীক্ষা করে।',
      emailExplanation: 'ইমেইল কাঠামো ও কীওয়ার্ড বিশ্লেষণ সম্পন্ন হয়েছে। উত্তর দেওয়ার আগে প্রেরকের ডোমেইন যাচাই করুন।',
      emailActions: [
        'প্রদর্শিত নামের বদলে প্রকৃত প্রেরকের ডোমেইন পরীক্ষা করুন।',
        'অপ্রত্যাশিত সংযুক্তি ডাউনলোড করবেন না।',
      ],
      emailLimitations: 'মেইল সার্ভার থেকে সরাসরি SPF/DKIM/DMARC রেকর্ড এখানে যাচাই করা হয় না।',
      phoneExplanation: 'ফোন ফরম্যাট ও কল-প্যাটার্ন যাচাই সম্পন্ন হয়েছে। অফিসিয়াল ব্যাংক অ্যাপ থেকে কাস্টমার কেয়ার নম্বর যাচাই করুন।',
      phoneActions: [
        'অপরিচিত কলারদের সাথে OTP, PIN বা স্ক্রিন-শেয়ারিং অ্যাক্সেস শেয়ার করবেন না।',
        'কেবল অফিসিয়াল ওয়েবসাইট বা কার্ডের পেছন থেকে কাস্টমার কেয়ার নম্বর যাচাই করুন।',
      ],
      phoneLimitations: 'প্যাটার্ন যাচাই ব্যক্তিগত টেলিকম গ্রাহক তথ্য পরীক্ষা করতে পারে না।',
      qrExplanationWithFactors: 'লিংক না খুলেই {type} QR পেলোড নিরাপদে ডিকোড করা হয়েছে। পদক্ষেপ নেওয়ার আগে নিচের ঝুঁকির সংকেতগুলো দেখুন।',
      qrExplanationClean: 'লিংক না খুলেই {type} QR পেলোড নিরাপদে ডিকোড করা হয়েছে। স্থানীয় নিয়মে স্পষ্ট কোনো প্রতারণার ইঙ্গিত পাওয়া যায়নি।',
      qrDetectedTypeEvidence: 'শনাক্তকৃত QR ধরন: {type}',
      qrActions: [
        'দেখার বা পেমেন্ট করার আগে ডিকোড করা URL বা প্রাপকের ঠিকানা সতর্কতার সাথে পরীক্ষা করুন।',
        'টাকা বা রিফান্ড পাওয়ার আশায় কখনোই পেমেন্ট QR কোড অনুমোদন করবেন না।',
        'ব্যাংকিং বা লগইনের জন্য এনক্রিপশনবিহীন পাবলিক Wi-Fi QR নেটওয়ার্কে যুক্ত হবেন না।',
      ],
      qrLimitations: 'CIPHER MATRIX লক্ষ্য URL না খুলেই নিরাপদে QR পেলোড ডিকোড ও পরীক্ষা করে।',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'UPI পেমেন্ট URI',
      'Payment Link': 'পেমেন্ট লিংক',
      'Contact Details': 'পরিচিতির বিবরণ',
      'Wi-Fi Credentials': 'Wi-Fi তথ্য',
      'Communication Action': 'যোগাযোগ পদক্ষেপ',
      'Plain Text': 'সাধারণ টেক্সট',
    },
    factors: {
      credentialRequest: ['তথ্য বা OTP অনুরোধ', 'সংবেদনশীল তথ্য (OTP, PIN, CVV, পাসওয়ার্ড) চাইছে।'],
      artificialUrgency: ['কৃত্রিম তাড়াহুড়ো বা অ্যাকাউন্ট হুমকি', 'তাৎক্ষণিক পদক্ষেপের জন্য অ্যাকাউন্ট বন্ধের হুমকি দিচ্ছে।'],
      prizeLure: ['অযাচিত পুরস্কার বা লটারির প্রলোভন', 'অপ্রত্যাশিত নগদ পুরস্কার, লটারি বা ক্যাশব্যাকের প্রতিশ্রুতি দিচ্ছে।'],
      paymentCollect: ['পেমেন্ট প্রতারণার কৌশল', 'টাকা পেতে QR স্ক্যান বা PIN দিতে বলছে (টাকা কাটার ফাঁদ)।'],
      fakeJob: ['অযাচাইকৃত চাকরি বা টাস্ক আয়ের প্রস্তাব', 'সামান্য কাজে বেশি দৈনিক আয় বা অগ্রিম ফি চাইছে।'],
      investment: ['নিশ্চিত উচ্চ-লাভের বিনিয়োগ দাবি', 'অবাস্তব ও ঝুঁকিমুক্ত আর্থিক মুনাফার প্রতিশ্রুতি দিচ্ছে।'],
      delivery: ['ডেলিভারি / কাস্টমস ফির অজুহাত', 'পার্সেল আটকে থাকার দাবি করে লিংক যাচাই বা ফি চাইছে।'],
      remoteAccess: ['রিমোট অ্যাক্সেস বা APK অনুরোধ', 'রিমোট-কন্ট্রোল অ্যাপ বা অজানা APK ফাইল ইনস্টল করতে বলছে।'],
      embeddedLinks: ['যুক্ত লিংক উপস্থিতি', 'যাচাই প্রয়োজন এমন {count}টি URL শনাক্ত হয়েছে।'],
      callbackNumber: ['জরুরি কলব্যাক নম্বর', 'জরুরি যাচাই দাবির সাথে একটি ফোন নম্বর যুক্ত রয়েছে।'],
      malformedUrl: ['ত্রুটিপূর্ণ URL গঠন', 'জমা দেওয়া URL-টি মানক ওয়েব ঠিকানা হিসেবে পড়া যায়নি।'],
      missingHttps: ['HTTPS এনক্রিপশন অনুপস্থিত', 'নিরাপদ HTTPS-এর বদলে সাধারণ HTTP ব্যবহার করছে।'],
      rawIp: ['সরাসরি IP ঠিকানা হোস্ট', 'যাচাইযোগ্য ডোমেইনের বদলে সংখ্যাসূচক IP ঠিকানা ব্যবহার করছে।'],
      urlShortener: ['URL শর্টনার আড়াল', 'সংক্ষিপ্ত লিংক প্রকৃত গন্তব্য ডোমেইন লুকিয়ে রাখে।'],
      suspiciousTld: ['উচ্চ-অপব্যবহারের TLD (.{tld})', '.{tld} এক্সটেনশন অস্থায়ী ফিশিং প্রচারণায় বেশি দেখা যায়।'],
      punycode: ['পিউনিকোড (IDN হোমোগ্রাফ ঝুঁকি)', 'ডোমেইনে xn-- এনকোডিং আছে, যা আসল অক্ষরের অনুকরণ করতে পারে।'],
      atSymbol: ['@ রিডাইরেক্ট কৌশল', 'URL-এ @ চিহ্ন আছে, যা প্রকৃত হোস্টকে আড়াল করতে পারে।'],
      excessiveSubdomains: ['অতিরিক্ত সাবডোমেইন ব্যবহার', 'মূল ডোমেইন লুকাতে {count}টি সাবডোমেইন ব্যবহার করেছে।'],
      brandLookalike: ['সম্ভাব্য ব্র্যান্ড অনুকরণ ({brand})', 'হোস্টনাম অফিসিয়াল ডোমেইনের বাইরে "{brand}"-এর মতো দেখাচ্ছে।'],
      sensitiveKeywordsUrl: ['URL-এ সংবেদনশীল শব্দ', 'কাঠামোগত অসামঞ্জস্যের সাথে লগইন/ব্যাংকিং শব্দ রয়েছে।'],
      longUrl: ['অস্বাভাবিক দীর্ঘ URL', 'লক্ষ্য লুকাতে দীর্ঘ URL ব্যবহার করা হয়েছে।'],
      freeWebmailBrand: ['ফ্রি ওয়েবমেইল থেকে ব্র্যান্ড দাবি', 'বিষয়বস্তুতে "{brand}" উল্লেখ থাকলেও প্রেরক ফ্রি ইমেইল ({domain}) ব্যবহার করেছে।'],
      senderLookalike: ['প্রেরক ডোমেইন অনুকরণ ({brand})', 'প্রেরক ডোমেইন "{domain}" "{brand}"-এর অনুকরণ মনে হচ্ছে।'],
      riskyAttachment: ['উচ্চ-ঝুঁকির সংযুক্তি ফরম্যাট', 'এক্সিকিউটেবল, স্ক্রিপ্ট বা ম্যাক্রো ফাইলের উল্লেখ রয়েছে।'],
      malformedSender: ['ত্রুটিপূর্ণ প্রেরক ইমেইল', 'প্রেরকের ঠিকানা বৈধ ডোমেইন ফরম্যাটে নেই।'],
      nonStandardPhone: ['অস্বাভাবিক ফোন নম্বর ফরম্যাট', 'নম্বরটি মানক E.164, টোল-ফ্রি বা ভারতীয় ১০-অঙ্কের ফরম্যাটের সাথে মেলে না।'],
      unsolicitedHelpline: ['ভুয়া হেল্পলাইন বা কর্তৃপক্ষের অজুহাত', 'কাস্টমার কেয়ার, রিফান্ড বা কর্তৃপক্ষের ছদ্মবেশী দাবির সাথে যুক্ত।'],
      deceptivePaymentQr: ['প্রতারণামূলক পেমেন্ট URI প্রসঙ্গ', 'QR পেমেন্টে refund, cashback বা পুরস্কার শব্দ রয়েছে—পেমেন্ট QR কেবল টাকা পাঠায়।'],
      prefilledAmountQr: ['পূর্ব-নির্ধারিত পেমেন্ট পরিমাণ', 'QR কোড {currency} {amount} পাঠানোর অনুরোধ করছে। অনুমোদনের আগে যাচাই করুন।'],
      highValueAmountQr: ['উচ্চ-মূল্যের পূর্ব-নির্ধারিত পেমেন্ট', 'বড় অঙ্কের ({amount}) পরিমাণ রয়েছে; এটি অনাকাঙ্ক্ষিত নয় নিশ্চিত করুন।'],
      missingPayeeQr: ['অসম্পূর্ণ প্রাপকের ঠিকানা', 'পেমেন্ট URI-তে স্পষ্ট প্রাপক (pa) অনুপস্থিত।'],
      hiddenShortlinkQr: ['QR শর্টলিংকের মাধ্যমে লুকানো গন্তব্য', 'QR-এর সাথে শর্ট লিংক ব্যবহার করলে চূড়ান্ত ঠিকানা সম্পূর্ণ লুকিয়ে যায়।'],
      suspiciousPaymentLinkQr: ['সন্দেহজনক পেমেন্ট রিডাইরেক্ট লিংক', 'কাঠামোগত ত্রুটিযুক্ত পেমেন্ট লিংকের দিকে নির্দেশ করছে।'],
      cryptoQr: ['অপরিবর্তনীয় ক্রিপ্টো পেমেন্ট QR', '{scheme} ওয়ালেট ঠিকানা ধারণ করে; পাঠালে ফেরত পাওয়া যায় না।'],
      openWifiQr: ['এনক্রিপশনবিহীন উন্মুক্ত Wi-Fi QR', 'অসুরক্ষিত উন্মুক্ত Wi-Fi নেটওয়ার্কে সংযুক্ত করে।'],
      wepWifiQr: ['পুরানো WEP Wi-Fi এনক্রিপশন', 'WEP নিরাপদ নয় এবং ব্যাংকিংয়ের জন্য ঝুঁকিপূর্ণ।'],
      suspiciousSsidQr: ['সন্দেহজনক পাবলিক Wi-Fi নাম', 'নেটওয়ার্কের নাম "{ssid}" অযাচাইকৃত হটস্পটের মতো দেখাচ্ছে।'],
      smsTriggerQr: ['পূর্ব-লিখিত SMS ট্রিগার QR', 'স্ক্যান করলে SMS বার্তা চালু হয়—পাঠানোর আগে যাচাই করুন।'],
      openPhishMatch: ['OpenPhish ফিশিং ফিড মিল', '{note}'],
      urlhausMatch: ['URLhaus ম্যালওয়্যার ডেটাবেস মিল', '{note}'],
      abuseIpDbMatch: ['AbuseIPDB IP খ্যাতি মিল', '{note}'],
      otxMatch: ['AlienVault OTX থ্রেট পালস মিল', '{note}'],
      vtDetections: ['VirusTotal ক্ষতিকর শনাক্তকরণ', '{note}'],
      aiContextual: ['AI প্রাসঙ্গিক ঝুঁকি মূল্যায়ন', 'প্রাসঙ্গিক ভাষা ও সোশ্যাল-ইঞ্জিনিয়ারিং বিশ্লেষণ {score}/100 (৬০% ওজন) অবদান রেখেছে।'],
    },
  },
  es: {
    errors: {
      rateLimit: 'Demasiadas solicitudes de investigación. Espere un minuto antes de volver a intentarlo.',
      invalidMessage: 'Proporcione un mensaje de entre 4 y 8000 caracteres.',
      invalidUrl: 'Introduzca una URL válida (4 a 2048 caracteres).',
      invalidEmail: 'Proporcione el correo del remitente, asunto o cuerpo del correo para analizar.',
      invalidPhone: 'Introduzca un número de teléfono o contexto de llamada sospechoso para investigar.',
      invalidQr: 'Proporcione el contenido QR decodificado (2 a 4000 caracteres) para investigar.',
      invalidChat: 'Introduzca una pregunta de menos de 4000 caracteres.',
      aiMissing: 'No hay ninguna clave de proveedor de IA gratuito configurada. Configure GROQ_API_KEY (o SAMBANOVA_API_KEY / OPENROUTER_API_KEY) en Settings > Secrets para habilitar el análisis contextual con IA.',
      aiAllUnavailable: 'Todos los proveedores de IA configurados no están disponibles temporalmente. A continuación se muestran los resultados heurísticos y de inteligencia de amenazas.',
      aiAuthError: 'Falló la autenticación del proveedor de IA (HTTP 401/403). Verifique su clave API en Settings > Secrets.',
      aiRateLimited: 'Se alcanzó el límite gratuito del proveedor de IA. Mostrando análisis heurístico; inténtelo de nuevo en breve.',
      aiValidationError: 'La solicitud de IA fue rechazada por parámetros de entrada no válidos.',
      aiInvalidJson: 'El proveedor de IA devolvió una respuesta sin formato válido. Se muestran los resultados heurísticos.',
      aiEmpty: 'El proveedor de IA devolvió una respuesta vacía.',
      aiFailed: 'Análisis de IA no disponible: {msg}',
      cyberGuardEmpty: 'CyberGuard AI devolvió una respuesta vacía.',
      cyberGuardFailed: 'Error de CyberGuard AI: {msg}',
      cyberGuardHighDemand: 'Todos los proveedores de IA están experimentando alta demanda temporalmente. Inténtelo en unos momentos.',
      cyberGuardRateLimited: 'Se alcanzó el límite gratuito de IA. Espere un momento antes de enviar otra consulta.',
      cyberGuardAuthError: 'Error de autenticación de IA. Verifique su clave API en Settings > Secrets.',
      cyberGuardValidationError: 'No se pudo procesar esa pregunta por límites de formato de la solicitud.',
    },
    notices: {
      httpsNote: 'El cifrado HTTPS protege los datos en tránsito entre su navegador y el servidor, pero HTTPS por sí solo NUNCA garantiza que un sitio sea legítimo.',
      malformedHttpsNote: 'La sintaxis de la URL es incorrecta. Tenga en cuenta que un HTTPS válido por sí solo nunca garantiza seguridad.',
      phonePatternNotice: 'Los indicadores basados en patrones solo identifican redacción sospechosa o suplantación. NO consultan registros privados de telecomunicaciones.',
      qrSafetyNotice: 'El contenido decodificado se muestra estrictamente como texto plano. CIPHER MATRIX nunca abre enlaces QR ni inicia pagos automáticamente.',
      urlhausNotConfigured: 'URLhaus no verificado (URLHAUS_AUTH_KEY opcional no configurada — no garantiza seguridad).',
      urlhausFlagged: 'Marcado por la base de datos de malware URLhaus ({threat}).',
      urlhausClean: 'Sin coincidencias en URLhaus (no garantiza seguridad).',
      urlhausFailed: 'Consulta URLhaus no disponible ({status}) — nunca interprete un fallo como sitio seguro.',
      abuseIpDbNotApplicable: 'AbuseIPDB solo aplica a direcciones IPv4/IPv6 directas (omitido para nombres de dominio).',
      abuseIpDbPrivateIp: 'Rango IP privado o reservado omitido de consultas externas.',
      abuseIpDbNotConfigured: 'AbuseIPDB no verificado (ABUSEIPDB_API_KEY opcional no configurada — no garantiza seguridad).',
      abuseIpDbFlagged: 'AbuseIPDB marcó esta IP ({score}% de confianza de abuso en {reports} reportes).',
      abuseIpDbClean: 'Informe AbuseIPDB: {score}% de confianza de abuso ({reports} reportes) — no garantiza seguridad.',
      abuseIpDbFailed: 'Consulta AbuseIPDB no disponible ({status}) — un fallo no implica que la IP sea segura.',
      otxNotConfigured: 'AlienVault OTX no verificado (OTX_API_KEY opcional no configurada — no garantiza seguridad).',
      otxInvalidIndicator: 'No se pudo consultar el indicador en AlienVault OTX.',
      otxFlagged: 'AlienVault OTX encontró {pulses} pulso(s) de amenaza.',
      otxClean: 'Sin pulsos activos en AlienVault OTX (no garantiza seguridad).',
      otxFailed: 'Consulta AlienVault OTX no disponible ({status}) — un fallo no implica seguridad.',
      openPhishFlagged: 'Coincidencia exacta encontrada en el feed en vivo de phishing OpenPhish.',
      openPhishClean: 'Sin coincidencia exacta en el feed actual de OpenPhish (no garantiza seguridad).',
      openPhishFailed: 'Feed OpenPhish temporalmente no disponible — nunca interprete un fallo como seguro.',
      vtNotConfigured: 'VIRUSTOTAL_API_KEY opcional no configurada; se aplicaron heurísticas estructurales.',
      vtReport: 'Informe de VirusTotal: {malicious} maliciosas, {suspicious} sospechosas.',
      vtHttpError: 'VirusTotal no disponible (HTTP {status}) — un fallo no implica seguridad.',
      vtFailed: 'La consulta a VirusTotal agotó el tiempo o falló — no lo interprete como seguro.',
    },
    detectedLangs: {
      autoPattern: 'Detectado automáticamente por reglas de patrón',
      urlTechnical: 'URL / Técnico',
      qrTechnical: 'Contenido QR / Técnico',
    },
    fallbacks: {
      messageExplanation: 'Análisis heurístico basado en reglas completado. Configure una clave gratuita de proveedor de IA (como GROQ_API_KEY) en Settings > Secrets para obtener una explicación multilingüe completa.',
      messageActions: [
        'No haga clic en enlaces no verificados ni comparta OTP, PIN o contraseñas.',
        'Verifique de forma independiente a través del sitio web o aplicación oficial de la entidad.',
      ],
      messageLimitations: 'Esta puntuación es una evaluación heurística que combina coincidencia de patrones e IA, no una probabilidad estadística validada.',
      urlExplanation: 'Inspección estructural de URL completada. Recuerde que el cifrado HTTPS por sí solo nunca garantiza la seguridad de un sitio.',
      urlActions: [
        'No abra URL sospechosas ni introduzca credenciales en dominios no verificados.',
        'Escriba manualmente las direcciones oficiales en lugar de pulsar enlaces en mensajes.',
      ],
      urlLimitations: 'Esta herramienta inspecciona la estructura de la URL de forma segura sin visitar ni ejecutar la página de destino.',
      emailExplanation: 'Heurísticas estructurales y de palabras clave del correo completadas. Verifique el dominio real del remitente antes de responder o pulsar enlaces.',
      emailActions: [
        'Inspeccione el dominio real del remitente en lugar del nombre visible.',
        'Nunca descargue archivos adjuntos inesperados ni restablezca contraseñas desde enlaces recibidos por correo.',
      ],
      emailLimitations: 'Los registros SPF/DKIM/DMARC no se consultan directamente a los servidores de correo; las puntuaciones son heurísticas.',
      phoneExplanation: 'Validación de formato telefónico y pretextos de llamada completada. Verifique los números de atención en aplicaciones bancarias oficiales.',
      phoneActions: [
        'Nunca comparta códigos OTP, PIN ni acceso remoto de pantalla con desconocidos.',
        'Verifique los números de soporte únicamente en sitios oficiales o en el reverso de su tarjeta.',
      ],
      phoneLimitations: 'Las comprobaciones de patrones no pueden consultar registros privados de abonados telefónicos.',
      qrExplanationWithFactors: 'Contenido QR de tipo {type} decodificado de forma segura sin abrir enlaces ni iniciar pagos. Revise los indicadores de riesgo detectados antes de actuar.',
      qrExplanationClean: 'Contenido QR de tipo {type} decodificado de forma segura sin abrir enlaces ni iniciar pagos. Las heurísticas locales no activaron señales evidentes de fraude.',
      qrDetectedTypeEvidence: 'Tipo de QR detectado: {type}',
      qrActions: [
        'Inspeccione cuidadosamente la URL decodificada o la dirección del destinatario antes de visitar o pagar.',
        'Nunca autorice un código QR de pago esperando recibir dinero o reembolsos.',
        'Evite conectarse a redes Wi-Fi públicas sin cifrado mediante códigos QR para operar con su banco.',
      ],
      qrLimitations: 'CIPHER MATRIX decodifica e inspecciona cargas útiles QR de forma segura sin visitar URL de destino.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'URI de pago UPI',
      'Payment Link': 'Enlace de pago',
      'Contact Details': 'Datos de contacto',
      'Wi-Fi Credentials': 'Credenciales Wi-Fi',
      'Communication Action': 'Acción de comunicación',
      'Plain Text': 'Texto plano',
    },
    factors: {
      credentialRequest: ['Solicitud de credenciales o OTP', 'Solicita secretos de autenticación sensibles (OTP, PIN, CVV o contraseña).'],
      artificialUrgency: ['Urgencia artificial o amenaza a la cuenta', 'Usa plazos urgentes o amenazas de suspensión para apresurar al usuario.'],
      prizeLure: ['Premio o lotería no solicitados', 'Promete recompensas inesperadas, premios de lotería o reembolsos.'],
      paymentCollect: ['Manipulación de cobro de pagos', 'Solicita escanear QR o introducir PIN para recibir dinero (trampa clásica de envío de fondos).'],
      fakeJob: ['Oferta de empleo o tareas no verificada', 'Promete altos ingresos diarios con mínimo esfuerzo o exige pagos por adelantado.'],
      investment: ['Promesa de inversión con alto retorno garantizado', 'Promete rendimientos financieros irreales o sin riesgo.'],
      delivery: ['Pretexto de entrega o tasa aduanera', 'Afirma que un paquete está retenido y pide verificación o pago de tasa.'],
      remoteAccess: ['Solicitud de acceso remoto o APK', 'Pide instalar herramientas de control remoto o archivos APK no verificados.'],
      embeddedLinks: ['Presencia de enlaces incrustados', 'Se detectaron {count} URL incrustadas que requieren verificación.'],
      callbackNumber: ['Número de devolución de llamada urgente', 'Combina reclamos urgentes de verificación con un número telefónico.'],
      malformedUrl: ['Estructura de URL incorrecta', 'La URL enviada no pudo analizarse como una dirección web estándar.'],
      missingHttps: ['Falta de cifrado HTTPS', 'Utiliza HTTP sin cifrar en lugar de HTTPS, exponiendo los datos transmitidos.'],
      rawIp: ['Dirección IP sin dominio', 'Usa una dirección IP numérica en lugar de un nombre de dominio verificable.'],
      urlShortener: ['Ocultación mediante acortador de URL', 'Los enlaces acortados ocultan el dominio de destino real.'],
      suspiciousTld: ['Dominio de nivel superior de alto abuso (.{tld})', 'La extensión .{tld} se observa con frecuencia en campañas de phishing desechables.'],
      punycode: ['Punycode internacionalizado (riesgo IDN)', 'El dominio contiene codificación xn-- que puede imitar visualmente caracteres legítimos.'],
      atSymbol: ['Truco de redirección con @', 'La URL contiene un símbolo @ que puede ocultar el servidor real.'],
      excessiveSubdomains: ['Anidación excesiva de subdominios', 'Contiene {count} subdominios utilizados para disfrazar el dominio raíz.'],
      brandLookalike: ['Posible imitación de marca ({brand})', 'El nombre de host imita o incrusta "{brand}" fuera de su dominio oficial.'],
      sensitiveKeywordsUrl: ['Palabras clave sensibles en la URL', 'Combina palabras de acceso o banca con anomalías estructurales.'],
      longUrl: ['URL inusualmente larga', 'Las URL largas suelen usarse para ofuscar destinos de redirección.'],
      freeWebmailBrand: ['Suplantación de marca desde correo gratuito', 'Menciona "{brand}" mientras el remitente usa correo público ({domain}).'],
      senderLookalike: ['Dominio del remitente similar ({brand})', 'El dominio "{domain}" parece imitar a "{brand}".'],
      riskyAttachment: ['Extensión de adjunto de alto riesgo', 'Hace referencia a archivos ejecutables, scripts, comprimidos o con macros.'],
      malformedSender: ['Dirección de correo del remitente incorrecta', 'La dirección del remitente no sigue un formato de dominio válido.'],
      nonStandardPhone: ['Formato de teléfono no estándar', 'El número no coincide con formatos estándar E.164, gratuitos o móviles locales.'],
      unsolicitedHelpline: ['Pretexto de soporte técnico o autoridad', 'Número asociado a reclamos de soporte, reembolso, corte de servicio o autoridad.'],
      deceptivePaymentQr: ['Contexto engañoso en URI de pago', 'El QR incluye palabras de reembolso o premio; un QR de pago solo ENVÍA dinero.'],
      prefilledAmountQr: ['Solicitud con importe predefinido', 'El QR codifica una transferencia saliente fija de {currency} {amount}. Verifique antes de autorizar.'],
      highValueAmountQr: ['Pago predefinido de alto importe', 'Codifica un importe elevado ({amount}); confirme que no sea una redirección inesperada.'],
      missingPayeeQr: ['Dirección de beneficiario incompleta', 'El URI de pago carece de un identificador claro de destinatario (pa).'],
      hiddenShortlinkQr: ['Destino oculto mediante acortador QR', 'Combinar un código QR con un acortador oculta completamente el destino final.'],
      suspiciousPaymentLinkQr: ['Enlace sospechoso de redirección de pago', 'El QR apunta a un enlace de pago con anomalías estructurales.'],
      cryptoQr: ['QR de pago criptográfico irreversible', 'Codifica una cartera {scheme}; las transferencias cripto no pueden revertirse.'],
      openWifiQr: ['QR de red Wi-Fi abierta sin cifrado', 'Conecta dispositivos a una red Wi-Fi abierta sin cifrado, exponiendo el tráfico.'],
      wepWifiQr: ['Cifrado Wi-Fi WEP obsoleto', 'El cifrado WEP es vulnerable e inseguro para banca o accesos sensibles.'],
      suspiciousSsidQr: ['Nombre SSID de Wi-Fi público sospechoso', 'El nombre "{ssid}" parece un punto de acceso público o señuelo no verificado.'],
      smsTriggerQr: ['QR activador de SMS precompuesto', 'Escanear activa un SMS prellenado; revise el destinatario y el texto antes de enviarlo.'],
      openPhishMatch: ['Coincidencia en OpenPhish', '{note}'],
      urlhausMatch: ['Coincidencia en URLhaus', '{note}'],
      abuseIpDbMatch: ['Coincidencia en AbuseIPDB', '{note}'],
      otxMatch: ['Coincidencia en AlienVault OTX', '{note}'],
      vtDetections: ['Detecciones maliciosas en VirusTotal', '{note}'],
      aiContextual: ['Evaluación contextual de riesgo por IA', 'El análisis contextual de lenguaje aportó {score}/100 (peso híbrido del 60%).'],
    },
  },
  fr: {
    errors: {
      rateLimit: 'Trop de requêtes d’investigation. Veuillez patienter une minute avant de réessayer.',
      invalidMessage: 'Veuillez fournir un message contenant entre 4 et 8000 caractères.',
      invalidUrl: 'Veuillez saisir une URL valide (4 à 2048 caractères).',
      invalidEmail: 'Veuillez fournir l’e-mail de l’expéditeur, l’objet ou le corps du message à analyser.',
      invalidPhone: 'Veuillez saisir un numéro de téléphone ou un contexte d’appel suspect à examiner.',
      invalidQr: 'Veuillez fournir le contenu QR décodé (2 à 4000 caractères) à examiner.',
      invalidChat: 'Veuillez saisir une question de moins de 4000 caractères.',
      aiMissing: 'Aucune clé API de fournisseur d’IA gratuit n’est configurée. Définissez GROQ_API_KEY (ou SAMBANOVA_API_KEY / OPENROUTER_API_KEY) dans Settings > Secrets pour activer l’analyse IA.',
      aiAllUnavailable: 'Tous les fournisseurs d’IA configurés sont temporairement indisponibles. Les résultats heuristiques et de renseignement sur les menaces sont affichés ci-dessous.',
      aiAuthError: 'Échec de l’authentification du fournisseur d’IA (HTTP 401/403). Vérifiez votre clé API dans Settings > Secrets.',
      aiRateLimited: 'Limite gratuite du fournisseur d’IA atteinte. Affichage de l’analyse heuristique ; veuillez réessayer sous peu.',
      aiValidationError: 'La requête IA a été rejetée en raison de paramètres d’entrée invalides.',
      aiInvalidJson: 'Le fournisseur d’IA a renvoyé une réponse non structurée. Affichage des résultats heuristiques.',
      aiEmpty: 'Le fournisseur d’IA a renvoyé une réponse vide.',
      aiFailed: 'Analyse IA indisponible : {msg}',
      cyberGuardEmpty: 'CyberGuard AI a renvoyé une réponse vide.',
      cyberGuardFailed: 'Erreur CyberGuard AI : {msg}',
      cyberGuardHighDemand: 'Tous les fournisseurs d’IA connaissent temporairement une forte demande. Veuillez réessayer dans quelques instants.',
      cyberGuardRateLimited: 'Limite gratuite de l’IA atteinte. Veuillez patienter brièvement avant de poser une autre question.',
      cyberGuardAuthError: 'Échec d’authentification IA. Vérifiez votre clé API dans Settings > Secrets.',
      cyberGuardValidationError: 'Impossible de traiter cette question en raison des limites de formatage.',
    },
    notices: {
      httpsNote: 'Le chiffrement HTTPS protège uniquement les données en transit entre votre navigateur et le serveur, mais HTTPS seul ne garantit JAMAIS qu’un site est légitime.',
      malformedHttpsNote: 'La syntaxe de l’URL est incorrecte. Un certificat HTTPS valide ne garantit jamais à lui seul la sécurité d’un site.',
      phonePatternNotice: 'Les indicateurs basés sur des motifs identifient uniquement les formulations suspectes ou indices d’usurpation ; ils n’interrogent pas de registres privés.',
      qrSafetyNotice: 'Le contenu décodé est affiché strictement en texte brut. CIPHER MATRIX n’ouvre jamais les liens QR ni n’initie de paiements automatiquement.',
      urlhausNotConfigured: 'URLhaus non vérifié (clé optionnelle URLHAUS_AUTH_KEY non configurée — ne garantit pas la sécurité).',
      urlhausFlagged: 'Signalé par la base de malwares URLhaus ({threat}).',
      urlhausClean: 'Aucune correspondance dans URLhaus (ne garantit pas la sécurité).',
      urlhausFailed: 'Vérification URLhaus indisponible ({status}) — ne considérez jamais une vérification incomplète comme sûre.',
      abuseIpDbNotApplicable: 'AbuseIPDB s’applique uniquement aux adresses IPv4/IPv6 brutes (ignoré pour les domaines).',
      abuseIpDbPrivateIp: 'Plage IP privée ou réservée ignorée des requêtes externes.',
      abuseIpDbNotConfigured: 'AbuseIPDB non vérifié (ABUSEIPDB_API_KEY optionnelle non configurée — ne garantit pas la sécurité).',
      abuseIpDbFlagged: 'AbuseIPDB a signalé cette IP ({score} % de confiance d’abus sur {reports} signalements).',
      abuseIpDbClean: 'Rapport AbuseIPDB : {score} % de confiance d’abus ({reports} signalements) — ne garantit pas la sécurité.',
      abuseIpDbFailed: 'Vérification AbuseIPDB indisponible ({status}) — un échec ne signifie pas que l’IP est sûre.',
      otxNotConfigured: 'AlienVault OTX non vérifié (OTX_API_KEY optionnelle non configurée — ne garantit pas la sécurité).',
      otxInvalidIndicator: 'Impossible d’interroger cet indicateur sur AlienVault OTX.',
      otxFlagged: 'AlienVault OTX a identifié {pulses} alerte(s) de menace.',
      otxClean: 'Aucune alerte active trouvée dans AlienVault OTX (ne garantit pas la sécurité).',
      otxFailed: 'Vérification AlienVault OTX indisponible ({status}) — un échec n’implique pas la sécurité.',
      openPhishFlagged: 'Correspondance URL exacte détectée dans le flux en direct OpenPhish.',
      openPhishClean: 'Aucune correspondance exacte dans le flux OpenPhish actuel (ne garantit pas la sécurité).',
      openPhishFailed: 'Flux OpenPhish temporairement indisponible — ne considérez jamais un échec comme sûr.',
      vtNotConfigured: 'VIRUSTOTAL_API_KEY optionnelle non configurée ; heuristiques structurelles appliquées.',
      vtReport: 'Rapport VirusTotal : {malicious} malveillantes, {suspicious} suspectes.',
      vtHttpError: 'VirusTotal indisponible (HTTP {status}) — un échec n’implique pas la sécurité.',
      vtFailed: 'La vérification VirusTotal a expiré ou échoué — ne considérez pas comme sûr.',
    },
    detectedLangs: {
      autoPattern: 'Détecté automatiquement via règles de motifs',
      urlTechnical: 'URL / Technique',
      qrTechnical: 'Charge utile QR / Technique',
    },
    fallbacks: {
      messageExplanation: 'Analyse heuristique par règles terminée. Configurez une clé de fournisseur IA gratuit (comme GROQ_API_KEY) dans Settings > Secrets pour une explication multilingue complète.',
      messageActions: [
        'Ne cliquez pas sur des liens non vérifiés et ne partagez jamais OTP, PIN ou mots de passe.',
        'Vérifiez de manière indépendante via le site web ou l’application officielle de l’organisme.',
      ],
      messageLimitations: 'Ce score est une évaluation heuristique combinant détection de motifs et IA, et non une probabilité statistiquement validée.',
      urlExplanation: 'Inspection structurelle de l’URL terminée. Rappelez-vous que le chiffrement HTTPS seul ne garantit jamais la sûreté d’un site.',
      urlActions: [
        'N’ouvrez pas d’URL suspectes et ne saisissez pas d’identifiants sur des domaines non vérifiés.',
        'Saisissez manuellement les URL officielles plutôt que de cliquer sur les liens des messages.',
      ],
      urlLimitations: 'Cet outil inspecte la structure de l’URL en toute sécurité sans visiter ni exécuter la page cible.',
      emailExplanation: 'Heuristiques structurelles et mots-clés de l’e-mail terminés. Vérifiez l’authenticité du domaine expéditeur avant de répondre ou cliquer.',
      emailActions: [
        'Inspectez le véritable domaine de l’expéditeur plutôt que le nom affiché.',
        'Ne téléchargez jamais de pièces jointes inattendues et ne réinitialisez pas vos mots de passe depuis des liens reçus par e-mail.',
      ],
      emailLimitations: 'Les enregistrements SPF/DKIM/DMARC ne sont pas interrogés directement sur les serveurs mail.',
      phoneExplanation: 'Validation du format téléphonique et des prétextes d’appel terminée. Vérifiez toujours les numéros d’assistance via les applications bancaires officielles.',
      phoneActions: [
        'Ne partagez jamais de codes OTP, PIN ou d’accès d’écran à distance avec des appelants non sollicités.',
        'Vérifiez les numéros de support uniquement sur les sites officiels ou au dos de votre carte.',
      ],
      phoneLimitations: 'Les vérifications de motifs ne peuvent pas interroger les registres privés des opérateurs télécoms.',
      qrExplanationWithFactors: 'Contenu QR de type {type} décodé en toute sécurité sans ouvrir de liens ni déclencher de paiements. Examinez les indicateurs de risque ci-dessous avant d’agir.',
      qrExplanationClean: 'Contenu QR de type {type} décodé en toute sécurité sans ouvrir de liens ni déclencher de paiements. Aucun indice manifeste d’hameçonnage n’a été déclenché.',
      qrDetectedTypeEvidence: 'Type de QR détecté : {type}',
      qrActions: [
        'Inspectez attentivement l’URL décodée ou l’adresse du bénéficiaire avant de visiter ou de payer.',
        'N’autorisez jamais un QR code de paiement en espérant recevoir de l’argent ou un remboursement.',
        'Évitez de vous connecter à des réseaux Wi-Fi publics non chiffrés via QR pour vos opérations bancaires.',
      ],
      qrLimitations: 'CIPHER MATRIX décode et inspecte les contenus QR en toute sécurité sans visiter les URL cibles.',
    },
    qrTypes: {
      URL: 'URL',
      'UPI Payment URI': 'URI de paiement UPI',
      'Payment Link': 'Lien de paiement',
      'Contact Details': 'Coordonnées',
      'Wi-Fi Credentials': 'Identifiants Wi-Fi',
      'Communication Action': 'Action de communication',
      'Plain Text': 'Texte brut',
    },
    factors: {
      credentialRequest: ['Demande d’identifiants ou d’OTP', 'Demande des secrets d’authentification sensibles (OTP, PIN, CVV ou mot de passe).'],
      artificialUrgency: ['Urgence artificielle ou menace sur le compte', 'Utilise des délais pressants ou menaces de suspension pour précipiter l’action.'],
      prizeLure: ['Appât de prix ou loterie non sollicitée', 'Promet des gains en espèces, loteries ou remises inattendues.'],
      paymentCollect: ['Manipulation de collecte de paiement', 'Demande de scanner un QR ou saisir un PIN pour recevoir de l’argent (piège classique de débit).'],
      fakeJob: ['Offre d’emploi ou de tâches non vérifiée', 'Promet des revenus quotidiens élevés pour peu d’effort ou demande des frais d’inscription.'],
      investment: ['Promesse d’investissement à rendement garanti', 'Promet des rendements financiers irréalistes ou sans risque.'],
      delivery: ['Prétexte de livraison ou frais de douane', 'Prétend qu’un colis est bloqué et demande une vérification ou un paiement.'],
      remoteAccess: ['Demande d’accès à distance ou d’APK', 'Demande d’installer des outils de contrôle à distance ou des fichiers APK non vérifiés.'],
      embeddedLinks: ['Présence de liens intégrés', '{count} URL intégrée(s) détectée(s) nécessitant vérification.'],
      callbackNumber: ['Numéro de rappel urgent', 'Combine des demandes urgentes de vérification avec un numéro de rappel.'],
      malformedUrl: ['Structure d’URL incorrecte', 'L’URL soumise n’a pas pu être analysée comme une adresse web standard.'],
      missingHttps: ['Absence de chiffrement HTTPS', 'Utilise HTTP non chiffré au lieu de HTTPS, exposant les données transmises.'],
      rawIp: ['Adresse IP brute comme hôte', 'Utilise une adresse IP numérique au lieu d’un nom de domaine vérifiable.'],
      urlShortener: ['Dissimulation par raccourcisseur d’URL', 'Les liens raccourcis masquent le domaine de destination réel.'],
      suspiciousTld: ['Domaine de premier niveau à fort abus (.{tld})', 'L’extension .{tld} est fréquemment observée dans les campagnes de phishing jetables.'],
      punycode: ['Punycode internationalisé (risque IDN)', 'Le domaine contient un encodage xn-- pouvant imiter visuellement des caractères légitimes.'],
      atSymbol: ['Astuce de redirection @', 'L’URL contient un symbole @ pouvant dissimuler le véritable serveur cible.'],
      excessiveSubdomains: ['Imbrication excessive de sous-domaines', 'Contient {count} sous-domaines utilisés pour masquer le domaine racine.'],
      brandLookalike: ['Imitation potentielle de marque ({brand})', 'Le nom d’hôte imite ou intègre « {brand} » hors de son domaine officiel.'],
      sensitiveKeywordsUrl: ['Mots-clés sensibles dans l’URL', 'Combine des termes de connexion ou bancaires avec des anomalies structurelles.'],
      longUrl: ['URL inhabituellement longue', 'Les URL longues sont souvent utilisées pour obfusquer les cibles de redirection.'],
      freeWebmailBrand: ['Usurpation de marque depuis une messagerie gratuite', 'Le contenu mentionne « {brand} » mais l’expéditeur utilise une messagerie publique ({domain}).'],
      senderLookalike: ['Domaine expéditeur similaire ({brand})', 'Le domaine « {domain} » semble imiter « {brand} ».'],
      riskyAttachment: ['Extension de pièce jointe à haut risque', 'Référence des formats exécutables, scripts, archives ou macros.'],
      malformedSender: ['Adresse e-mail d’expéditeur incorrecte', 'L’adresse de l’expéditeur ne suit pas un format de domaine valide.'],
      nonStandardPhone: ['Format de numéro non standard', 'Le numéro ne correspond pas aux formats standards E.164, numéros verts ou locaux.'],
      unsolicitedHelpline: ['Prétexte d’assistance ou d’autorité', 'Numéro associé à un faux service client, remboursement, coupure ou usurpation d’autorité.'],
      deceptivePaymentQr: ['Contexte trompeur dans l’URI de paiement', 'L’URI contient des mots de remboursement ou prime ; un QR de paiement ENVOIE uniquement des fonds.'],
      prefilledAmountQr: ['Montant de paiement pré-rempli', 'Le QR code encode un transfert sortant fixe de {currency} {amount}. Vérifiez avant d’autoriser.'],
      highValueAmountQr: ['Paiement pré-rempli de montant élevé', 'Encode un montant élevé ({amount}) ; confirmez qu’il ne s’agit pas d’une redirection inattendue.'],
      missingPayeeQr: ['Adresse de bénéficiaire incomplète', 'L’URI de paiement ne comporte pas d’identifiant de bénéficiaire clair (pa).'],
      hiddenShortlinkQr: ['Destination masquée via lien raccourci QR', 'Combiner un QR code avec un raccourcisseur masque totalement la destination finale.'],
      suspiciousPaymentLinkQr: ['Lien suspect de redirection de paiement', 'Le QR pointe vers un lien de paiement présentant des anomalies structurelles.'],
      cryptoQr: ['QR de paiement crypto irréversible', 'Encode une adresse de portefeuille {scheme} ; les transferts crypto sont irréversibles.'],
      openWifiQr: ['QR de réseau Wi-Fi ouvert sans chiffrement', 'Connecte les appareils à un réseau Wi-Fi ouvert non chiffré, exposant le trafic.'],
      wepWifiQr: ['Chiffrement Wi-Fi WEP obsolète', 'Le chiffrement WEP est obsolète et dangereux pour les opérations bancaires.'],
      suspiciousSsidQr: ['Nom SSID Wi-Fi public suspect', 'Le nom de réseau « {ssid} » ressemble à un point d’accès public ou leurre non vérifié.'],
      smsTriggerQr: ['QR déclencheur de SMS pré-rempli', 'Le scan déclenche un SMS pré-rédigé ; vérifiez le destinataire et le texte avant l’envoi.'],
      openPhishMatch: ['Correspondance OpenPhish', '{note}'],
      urlhausMatch: ['Correspondance URLhaus', '{note}'],
      abuseIpDbMatch: ['Correspondance AbuseIPDB', '{note}'],
      otxMatch: ['Correspondance AlienVault OTX', '{note}'],
      vtDetections: ['Détections malveillantes VirusTotal', '{note}'],
      aiContextual: ['Évaluation contextuelle des risques par IA', 'L’analyse contextuelle du langage a contribué pour {score}/100 (poids hybride de 60 %).'],
    },
  },
};

function interpolate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`
  );
}

export function getServerCopy(lang: LanguageCode): ServerLocaleCopy {
  return SERVER_COPY[lang] || SERVER_COPY.en;
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return interpolate(template, vars);
}

export function translateQrContentTypeServer(type: QrContentType, lang: LanguageCode): string {
  const copy = getServerCopy(lang);
  return copy.qrTypes[type] || type;
}

export function localizeScoreFactors(factors: ScoreFactor[], lang: LanguageCode): ScoreFactor[] {
  if (lang === 'en') return factors;
  const fCopy = getServerCopy(lang).factors;

  return factors.map((item) => {
    const { factor, weight, detail } = item;

    const exactMap: Record<string, [string, string]> = {
      'Credential or OTP Request': fCopy.credentialRequest,
      'Artificial Urgency or Account Threat': fCopy.artificialUrgency,
      'Unsolicited Prize or Lottery Lure': fCopy.prizeLure,
      'Payment Collect Manipulation': fCopy.paymentCollect,
      'Unverified Job or Task-Income Offer': fCopy.fakeJob,
      'Guaranteed High-Return Investment Claim': fCopy.investment,
      'Delivery / Customs Fee Pretext': fCopy.delivery,
      'Remote Access or APK Installation Request': fCopy.remoteAccess,
      'Urgent Callback Number': fCopy.callbackNumber,
      'Malformed URL Structure': fCopy.malformedUrl,
      'Missing HTTPS Encryption': fCopy.missingHttps,
      'Raw IP Address Hostname': fCopy.rawIp,
      'URL Shortener Obscuration': fCopy.urlShortener,
      'Internationalized Punycode (IDN Homograph Risk)': fCopy.punycode,
      'Credential / @ Redirect Trick': fCopy.atSymbol,
      'Sensitive Action Keywords in URL': fCopy.sensitiveKeywordsUrl,
      'Unusually Long URL': fCopy.longUrl,
      'High-Risk Attachment Extension Referenced': fCopy.riskyAttachment,
      'Malformed Sender Email Address': fCopy.malformedSender,
      'Non-Standard Phone Number Format': fCopy.nonStandardPhone,
      'Unsolicited Helpline or Authority Pretext': fCopy.unsolicitedHelpline,
      'Deceptive Payment URI Context': fCopy.deceptivePaymentQr,
      'Malformed or Incomplete Payment Payee Address': fCopy.missingPayeeQr,
      'Hidden Destination via QR Shortlink': fCopy.hiddenShortlinkQr,
      'Suspicious Payment Redirection Link': fCopy.suspiciousPaymentLinkQr,
      'Unencrypted Open Wi-Fi Network QR': fCopy.openWifiQr,
      'Obsolete WEP Wi-Fi Encryption': fCopy.wepWifiQr,
      'Pre-Composed SMS Trigger QR': fCopy.smsTriggerQr,
    };

    if (exactMap[factor]) {
      const [lFactor, lDetail] = exactMap[factor];
      return { factor: lFactor, weight, detail: lDetail };
    }

    if (factor === 'Embedded Link Presence') {
      const count = detail.match(/\d+/)?.[0] || '1';
      return {
        factor: fCopy.embeddedLinks[0],
        weight,
        detail: interpolate(fCopy.embeddedLinks[1], { count }),
      };
    }

    const tldMatch = factor.match(/^High-Abuse Top-Level Domain \(\.(.+)\)$/);
    if (tldMatch) {
      return {
        factor: interpolate(fCopy.suspiciousTld[0], { tld: tldMatch[1] }),
        weight,
        detail: interpolate(fCopy.suspiciousTld[1], { tld: tldMatch[1] }),
      };
    }

    if (factor === 'Excessive Subdomain Nesting') {
      const count = detail.match(/\d+/)?.[0] || '3';
      return {
        factor: fCopy.excessiveSubdomains[0],
        weight,
        detail: interpolate(fCopy.excessiveSubdomains[1], { count }),
      };
    }

    const lookalikeMatch = factor.match(/^Potential Brand Lookalike \((.+)\)$/);
    if (lookalikeMatch) {
      return {
        factor: interpolate(fCopy.brandLookalike[0], { brand: lookalikeMatch[1] }),
        weight,
        detail: interpolate(fCopy.brandLookalike[1], { brand: lookalikeMatch[1] }),
      };
    }

    if (factor === 'Official Brand Claim from Free Webmail Domain') {
      const brand = detail.match(/"([^"]+)"/)?.[1] || '';
      const domain = detail.match(/\(([^)]+)\)/)?.[1] || '';
      return {
        factor: fCopy.freeWebmailBrand[0],
        weight,
        detail: interpolate(fCopy.freeWebmailBrand[1], { brand, domain }),
      };
    }

    const senderLookalikeMatch = factor.match(/^Sender Domain Lookalike \((.+)\)$/);
    if (senderLookalikeMatch) {
      const domain = detail.match(/"([^"]+)"/)?.[1] || '';
      return {
        factor: interpolate(fCopy.senderLookalike[0], { brand: senderLookalikeMatch[1] }),
        weight,
        detail: interpolate(fCopy.senderLookalike[1], { brand: senderLookalikeMatch[1], domain }),
      };
    }

    if (factor === 'Pre-Filled Payment Amount Request') {
      const m = detail.match(/request of (\S+) (\S+)\./);
      return {
        factor: fCopy.prefilledAmountQr[0],
        weight,
        detail: interpolate(fCopy.prefilledAmountQr[1], {
          currency: m?.[1] || 'INR',
          amount: m?.[2] || '',
        }),
      };
    }

    if (factor === 'High-Value Pre-Filled Payment') {
      const amt = detail.match(/\(([^)]+)\)/)?.[1] || '';
      return {
        factor: fCopy.highValueAmountQr[0],
        weight,
        detail: interpolate(fCopy.highValueAmountQr[1], { amount: amt }),
      };
    }

    if (factor === 'Irreversible Cryptocurrency Payment QR') {
      const scheme = detail.match(/Encodes a (\S+) wallet/)?.[1] || 'crypto';
      return {
        factor: fCopy.cryptoQr[0],
        weight,
        detail: interpolate(fCopy.cryptoQr[1], { scheme }),
      };
    }

    if (factor === 'Suspicious Public Wi-Fi SSID Name') {
      const ssid = detail.match(/"([^"]+)"/)?.[1] || '';
      return {
        factor: fCopy.suspiciousSsidQr[0],
        weight,
        detail: interpolate(fCopy.suspiciousSsidQr[1], { ssid }),
      };
    }

    if (factor === 'OpenPhish Phishing Feed Match') {
      return {
        factor: fCopy.openPhishMatch[0],
        weight,
        detail: interpolate(fCopy.openPhishMatch[1], { note: detail }),
      };
    }

    if (factor === 'URLhaus Malware Database Match') {
      return {
        factor: fCopy.urlhausMatch[0],
        weight,
        detail: interpolate(fCopy.urlhausMatch[1], { note: detail }),
      };
    }

    if (factor === 'AbuseIPDB IP Reputation Match') {
      return {
        factor: fCopy.abuseIpDbMatch[0],
        weight,
        detail: interpolate(fCopy.abuseIpDbMatch[1], { note: detail }),
      };
    }

    if (factor === 'AlienVault OTX Threat Pulse Match') {
      return {
        factor: fCopy.otxMatch[0],
        weight,
        detail: interpolate(fCopy.otxMatch[1], { note: detail }),
      };
    }

    if (factor === 'VirusTotal Malicious Detections') {
      return {
        factor: fCopy.vtDetections[0],
        weight,
        detail: interpolate(fCopy.vtDetections[1], { note: detail }),
      };
    }

    if (factor === 'AI Contextual Risk Assessment') {
      const aiScore = detail.match(/(\d+)\/100/)?.[1] || String(Math.round((weight / 0.6) || 0));
      return {
        factor: fCopy.aiContextual[0],
        weight,
        detail: interpolate(fCopy.aiContextual[1], { score: aiScore }),
      };
    }

    return item;
  });
}
