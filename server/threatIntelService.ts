import net from 'node:net';
import type { LanguageCode, ThreatIntelBundle } from '../src/types/investigation.ts';
import { formatTemplate, getServerCopy } from './localizedFallback.ts';

const OPENPHISH_DEFAULT_FEED_URL = 'https://openphish.com/feed.txt';
const OPENPHISH_CACHE_TTL_MS = 15 * 60_000;
const INTEL_TIMEOUT_MS = 5500;

let openPhishCache: {
  feedUrl: string;
  expiresAt: number;
  urls: Set<string>;
  hostPaths: Set<string>;
} | null = null;

export interface ThreatIntelOptions {
  fetchFn?: typeof fetch;
  nowFn?: () => number;
  env?: Record<string, string | undefined>;
}

export function resetThreatIntelCache(): void {
  openPhishCache = null;
}

function getEnv(key: string, opts?: ThreatIntelOptions): string {
  const src = opts?.env ?? process.env;
  return (src[key] ?? '').trim();
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const clean = ip.replace(/^\[|\]$/g, '').split('%')[0].toLowerCase();
  if (net.isIPv4(clean)) {
    const parts = clean.split('.').map(Number);
    if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(clean)) {
    if (clean === '::' || clean === '::1') return true;
    if (clean.startsWith('fe80:') || clean.startsWith('fc') || clean.startsWith('fd')) return true;
    if (clean.startsWith('::ffff:')) {
      return isPrivateOrReservedIp(clean.slice(7));
    }
    return false;
  }
  return false;
}

function isSafeExternalFeedUrl(rawUrl: string): boolean {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return false;
    const host = u.hostname.toLowerCase();
    if (host === 'localhost' || host.endsWith('.local') || host.endsWith('.internal')) return false;
    if (net.isIP(host) && isPrivateOrReservedIp(host)) return false;
    return true;
  } catch {
    return false;
  }
}

function normalizeUrlKey(rawUrl: string): { full: string; hostPath: string } {
  try {
    const u = new URL(rawUrl);
    const host = u.hostname.toLowerCase().replace(/^www\./, '');
    const path = u.pathname.replace(/\/+$/, '') || '/';
    return {
      full: u.href.toLowerCase().replace(/\/+$/, ''),
      hostPath: `${host}${path}`.toLowerCase(),
    };
  } catch {
    const clean = rawUrl.trim().toLowerCase().replace(/\/+$/, '');
    return { full: clean, hostPath: clean };
  }
}

async function checkUrlhaus(
  targetUrl: string,
  lang: LanguageCode,
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle['urlhaus']> {
  const copy = getServerCopy(lang);
  const authKey = getEnv('URLHAUS_AUTH_KEY', opts);
  const fetchFn = opts?.fetchFn ?? fetch;

  if (!authKey) {
    return {
      configured: false,
      checked: false,
      status: 'not_configured',
      flagged: false,
      note: copy.notices.urlhausNotConfigured,
    };
  }

  try {
    const resp = await fetchFn('https://urlhaus-api.abuse.ch/v1/url/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Auth-Key': authKey,
      },
      body: new URLSearchParams({ url: targetUrl }).toString(),
      signal: AbortSignal.timeout(INTEL_TIMEOUT_MS),
    });

    if (!resp.ok) {
      return {
        configured: true,
        checked: false,
        status: 'unavailable',
        flagged: false,
        note: formatTemplate(copy.notices.urlhausFailed, { status: resp.status }),
      };
    }

    const data = (await resp.json()) as {
      query_status?: string;
      threat?: string;
      url_status?: string;
      urlhaus_reference?: string;
    };

    if (data.query_status === 'ok') {
      return {
        configured: true,
        checked: true,
        status: 'flagged',
        flagged: true,
        threat: data.threat || 'malware_download',
        urlStatus: data.url_status,
        reference: data.urlhaus_reference,
        note: formatTemplate(copy.notices.urlhausFlagged, {
          threat: data.threat || 'malware_download',
        }),
      };
    }

    if (data.query_status === 'no_results') {
      return {
        configured: true,
        checked: true,
        status: 'clean',
        flagged: false,
        note: copy.notices.urlhausClean,
      };
    }

    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: formatTemplate(copy.notices.urlhausFailed, { status: data.query_status || 'unknown' }),
    };
  } catch {
    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: formatTemplate(copy.notices.urlhausFailed, { status: 'network' }),
    };
  }
}

async function checkAbuseIpDb(
  hostname: string,
  isIpAddress: boolean,
  lang: LanguageCode,
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle['abuseIpDb']> {
  const copy = getServerCopy(lang);
  const apiKey = getEnv('ABUSEIPDB_API_KEY', opts);
  const fetchFn = opts?.fetchFn ?? fetch;

  if (!isIpAddress || !net.isIP(hostname.replace(/^\[|\]$/g, ''))) {
    return {
      configured: Boolean(apiKey),
      checked: false,
      status: 'skipped',
      applicable: false,
      flagged: false,
      note: copy.notices.abuseIpDbNotApplicable,
    };
  }

  const cleanIp = hostname.replace(/^\[|\]$/g, '');
  if (isPrivateOrReservedIp(cleanIp)) {
    return {
      configured: Boolean(apiKey),
      checked: false,
      status: 'skipped',
      applicable: true,
      flagged: false,
      note: copy.notices.abuseIpDbPrivateIp,
    };
  }

  if (!apiKey) {
    return {
      configured: false,
      checked: false,
      status: 'not_configured',
      applicable: true,
      flagged: false,
      note: copy.notices.abuseIpDbNotConfigured,
    };
  }

  try {
    const resp = await fetchFn(
      `https://api.abuseipdb.com/api/v2/check?ipAddress=${encodeURIComponent(cleanIp)}&maxAgeInDays=90`,
      {
        headers: {
          Key: apiKey,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(INTEL_TIMEOUT_MS),
      }
    );

    if (!resp.ok) {
      return {
        configured: true,
        checked: false,
        status: 'unavailable',
        applicable: true,
        flagged: false,
        note: formatTemplate(copy.notices.abuseIpDbFailed, { status: resp.status }),
      };
    }

    const payload = (await resp.json()) as {
      data?: {
        abuseConfidenceScore?: number;
        totalReports?: number;
        isp?: string;
        countryCode?: string;
      };
    };

    const score = Number(payload.data?.abuseConfidenceScore ?? 0);
    const reports = Number(payload.data?.totalReports ?? 0);
    const flagged = score >= 25 || reports >= 3;

    return {
      configured: true,
      checked: true,
      status: flagged ? 'flagged' : 'clean',
      applicable: true,
      flagged,
      abuseConfidenceScore: score,
      totalReports: reports,
      isp: payload.data?.isp,
      countryCode: payload.data?.countryCode,
      note: flagged
        ? formatTemplate(copy.notices.abuseIpDbFlagged, { score, reports })
        : formatTemplate(copy.notices.abuseIpDbClean, { score, reports }),
    };
  } catch {
    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      applicable: true,
      flagged: false,
      note: formatTemplate(copy.notices.abuseIpDbFailed, { status: 'network' }),
    };
  }
}

async function checkAlienVaultOtx(
  hostname: string,
  isIpAddress: boolean,
  lang: LanguageCode,
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle['alienVaultOtx']> {
  const copy = getServerCopy(lang);
  const apiKey = getEnv('OTX_API_KEY', opts);
  const fetchFn = opts?.fetchFn ?? fetch;

  if (!apiKey) {
    return {
      configured: false,
      checked: false,
      status: 'not_configured',
      flagged: false,
      note: copy.notices.otxNotConfigured,
    };
  }

  const cleanHost = hostname.replace(/^\[|\]$/g, '');
  if (!cleanHost) {
    return {
      configured: true,
      checked: false,
      status: 'skipped',
      flagged: false,
      note: copy.notices.otxInvalidIndicator,
    };
  }

  if (isIpAddress && isPrivateOrReservedIp(cleanHost)) {
    return {
      configured: true,
      checked: false,
      status: 'skipped',
      flagged: false,
      note: copy.notices.abuseIpDbPrivateIp,
    };
  }

  const indicatorType = isIpAddress
    ? net.isIPv6(cleanHost)
      ? 'IPv6'
      : 'IPv4'
    : 'domain';

  try {
    const resp = await fetchFn(
      `https://otx.alienvault.com/api/v1/indicators/${indicatorType}/${encodeURIComponent(cleanHost)}/general`,
      {
        headers: {
          'X-OTX-API-KEY': apiKey,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(INTEL_TIMEOUT_MS),
      }
    );

    if (!resp.ok) {
      return {
        configured: true,
        checked: false,
        status: 'unavailable',
        flagged: false,
        note: formatTemplate(copy.notices.otxFailed, { status: resp.status }),
      };
    }

    const data = (await resp.json()) as {
      pulse_info?: { count?: number };
    };
    const pulseCount = Number(data.pulse_info?.count ?? 0);
    const flagged = pulseCount > 0;

    return {
      configured: true,
      checked: true,
      status: flagged ? 'flagged' : 'clean',
      flagged,
      pulseCount,
      note: flagged
        ? formatTemplate(copy.notices.otxFlagged, { pulses: pulseCount })
        : copy.notices.otxClean,
    };
  } catch {
    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: formatTemplate(copy.notices.otxFailed, { status: 'network' }),
    };
  }
}

async function checkOpenPhish(
  targetUrl: string,
  lang: LanguageCode,
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle['openPhish']> {
  const copy = getServerCopy(lang);
  const feedUrl = getEnv('OPENPHISH_FEED_URL', opts) || OPENPHISH_DEFAULT_FEED_URL;
  const fetchFn = opts?.fetchFn ?? fetch;
  const nowFn = opts?.nowFn ?? Date.now;

  if (!isSafeExternalFeedUrl(feedUrl)) {
    return {
      configured: false,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: copy.notices.openPhishFailed,
    };
  }

  try {
    const now = nowFn();
    if (!openPhishCache || openPhishCache.feedUrl !== feedUrl || openPhishCache.expiresAt <= now) {
      const resp = await fetchFn(feedUrl, {
        headers: { Accept: 'text/plain' },
        signal: AbortSignal.timeout(INTEL_TIMEOUT_MS),
      });
      if (!resp.ok) {
        return {
          configured: true,
          checked: false,
          status: 'unavailable',
          flagged: false,
          note: copy.notices.openPhishFailed,
        };
      }

      const rawFeed = await resp.text();
      const urls = new Set<string>();
      const hostPaths = new Set<string>();
      for (const line of rawFeed.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const norm = normalizeUrlKey(trimmed);
        urls.add(norm.full);
        hostPaths.add(norm.hostPath);
      }

      openPhishCache = {
        feedUrl,
        expiresAt: now + OPENPHISH_CACHE_TTL_MS,
        urls,
        hostPaths,
      };
    }

    const candidate = normalizeUrlKey(targetUrl);
    const flagged =
      openPhishCache.urls.has(candidate.full) || openPhishCache.hostPaths.has(candidate.hostPath);

    return {
      configured: true,
      checked: true,
      status: flagged ? 'flagged' : 'clean',
      flagged,
      note: flagged ? copy.notices.openPhishFlagged : copy.notices.openPhishClean,
    };
  } catch {
    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: copy.notices.openPhishFailed,
    };
  }
}

async function checkVirusTotal(
  targetUrl: string,
  hostname: string,
  isIpAddress: boolean,
  lang: LanguageCode,
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle['virusTotal']> {
  const copy = getServerCopy(lang);
  const vtKey = getEnv('VIRUSTOTAL_API_KEY', opts);
  const fetchFn = opts?.fetchFn ?? fetch;

  if (!vtKey) {
    return {
      configured: false,
      checked: false,
      status: 'not_configured',
      flagged: false,
      note: copy.notices.vtNotConfigured,
    };
  }

  const cleanHost = hostname.replace(/^\[|\]$/g, '');
  if (isIpAddress && isPrivateOrReservedIp(cleanHost)) {
    return {
      configured: true,
      checked: false,
      status: 'skipped',
      flagged: false,
      note: copy.notices.abuseIpDbPrivateIp,
    };
  }

  try {
    const endpoint =
      isIpAddress && net.isIP(cleanHost)
        ? `https://www.virustotal.com/api/v3/ip_addresses/${encodeURIComponent(cleanHost)}`
        : `https://www.virustotal.com/api/v3/urls/${Buffer.from(targetUrl).toString('base64url')}`;

    const resp = await fetchFn(endpoint, {
      headers: { 'x-apikey': vtKey },
      signal: AbortSignal.timeout(INTEL_TIMEOUT_MS),
    });

    if (!resp.ok) {
      return {
        configured: true,
        checked: false,
        status: 'unavailable',
        flagged: false,
        note: formatTemplate(copy.notices.vtHttpError, { status: resp.status }),
      };
    }

    const data = (await resp.json()) as {
      data?: { attributes?: { last_analysis_stats?: { malicious?: number; suspicious?: number } } };
    };
    const stats = data.data?.attributes?.last_analysis_stats;
    const maliciousCount = Number(stats?.malicious ?? 0);
    const suspiciousCount = Number(stats?.suspicious ?? 0);
    const flagged = maliciousCount > 0 || suspiciousCount > 1;

    return {
      configured: true,
      checked: true,
      status: flagged ? 'flagged' : 'clean',
      flagged,
      maliciousCount,
      suspiciousCount,
      note: formatTemplate(copy.notices.vtReport, {
        malicious: maliciousCount,
        suspicious: suspiciousCount,
      }),
    };
  } catch {
    return {
      configured: true,
      checked: false,
      status: 'unavailable',
      flagged: false,
      note: copy.notices.vtFailed,
    };
  }
}

export async function runThreatIntelligenceChecks(
  params: {
    url: string;
    hostname: string;
    isIpAddress: boolean;
    lang: LanguageCode;
  },
  opts?: ThreatIntelOptions
): Promise<ThreatIntelBundle> {
  const [urlhaus, abuseIpDb, alienVaultOtx, openPhish, virusTotal] = await Promise.all([
    checkUrlhaus(params.url, params.lang, opts),
    checkAbuseIpDb(params.hostname, params.isIpAddress, params.lang, opts),
    checkAlienVaultOtx(params.hostname, params.isIpAddress, params.lang, opts),
    checkOpenPhish(params.url, params.lang, opts),
    checkVirusTotal(params.url, params.hostname, params.isIpAddress, params.lang, opts),
  ]);

  return {
    urlhaus,
    abuseIpDb,
    alienVaultOtx,
    openPhish,
    virusTotal,
  };
}

export function getThreatIntelHealth(opts?: ThreatIntelOptions) {
  return {
    openPhish: isSafeExternalFeedUrl(getEnv('OPENPHISH_FEED_URL', opts) || OPENPHISH_DEFAULT_FEED_URL),
    urlhaus: Boolean(getEnv('URLHAUS_AUTH_KEY', opts)),
    abuseIpDb: Boolean(getEnv('ABUSEIPDB_API_KEY', opts)),
    alienVaultOtx: Boolean(getEnv('OTX_API_KEY', opts)),
    virusTotal: Boolean(getEnv('VIRUSTOTAL_API_KEY', opts)),
  };
}
