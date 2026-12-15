import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  FileJson,
  Info,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
} from 'lucide-react';
import {
  formatLocalizedDate,
  translateCategory,
  translateConfidence,
  translateEntityKind,
  translateQrContentType,
  translateRiskLevel,
  translateSourceMethod,
} from '../i18n';
import type { InvestigationReport, RiskClassification } from '../types/investigation';
import { downloadJson, downloadPdfReport, formatReportAsText } from '../utils/reportExport';

interface InvestigationReportCardProps {
  report: InvestigationReport;
  onNotify?: (msg: string) => void;
}

export function getRiskStyle(classification: RiskClassification) {
  switch (classification) {
    case 'LOW RISK':
      return {
        textClass: 'text-sky-700 dark:text-[#00E5FF]',
        barClass: 'bg-[#00E5FF]',
        borderClass: 'border-[#00E5FF]/35',
        badgeClass: 'border-[#00E5FF]/45 bg-[#00E5FF]/10 text-sky-700 dark:text-[#00E5FF]',
        Icon: ShieldCheck,
      };
    case 'MODERATE RISK':
      return {
        textClass: 'text-blue-700 dark:text-[#00BFFF]',
        barClass: 'bg-[#00BFFF]',
        borderClass: 'border-[#00BFFF]/35',
        badgeClass: 'border-[#00BFFF]/45 bg-[#00BFFF]/10 text-blue-700 dark:text-[#00BFFF]',
        Icon: Info,
      };
    case 'SUSPICIOUS':
      return {
        textClass: 'text-amber-700 dark:text-amber-400',
        barClass: 'bg-amber-500',
        borderClass: 'border-amber-500/30',
        badgeClass: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300',
        Icon: AlertTriangle,
      };
    case 'HIGH RISK':
      return {
        textClass: 'text-orange-700 dark:text-orange-400',
        barClass: 'bg-orange-500',
        borderClass: 'border-orange-500/30',
        badgeClass: 'border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-300',
        Icon: ShieldAlert,
      };
    case 'CRITICAL':
      return {
        textClass: 'text-rose-700 dark:text-rose-400',
        barClass: 'bg-rose-500',
        borderClass: 'border-rose-500/30',
        badgeClass: 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300',
        Icon: ShieldX,
      };
  }
}

function formatProviderLabel(provider?: string): string {
  switch (provider?.toLowerCase()) {
    case 'groq':
      return 'Groq';
    case 'sambanova':
      return 'SambaNova';
    case 'openrouter':
      return 'OpenRouter';
    case 'cloudflare':
      return 'Cloudflare';
    default:
      return provider || '';
  }
}

function getIntelBadgeClass(status?: string): string {
  switch (status) {
    case 'flagged':
      return 'border-rose-500/45 bg-rose-500/15 text-rose-700 dark:text-rose-300';
    case 'clean':
      return 'border-[#00E5FF]/45 bg-[#00E5FF]/10 text-sky-700 dark:text-[#00E5FF]';
    case 'unavailable':
      return 'border-amber-500/45 bg-amber-500/10 text-amber-700 dark:text-amber-300';
    default:
      return 'border-slate-300 dark:border-[#164A70] bg-slate-100 dark:bg-[#071B35] text-slate-600 dark:text-[#9CB8D0]';
  }
}

function ThreatIntelSection({
  threatIntel,
}: {
  threatIntel?: NonNullable<InvestigationReport['urlDetails']>['threatIntel'];
}) {
  const { t } = useTranslation();
  if (!threatIntel) return null;

  const entries: Array<{
    key: string;
    label: string;
    status: string;
    note: string;
  }> = [];

  if (threatIntel.openPhish) {
    entries.push({
      key: 'openPhish',
      label: t('urlInvestigator.openPhish'),
      status: threatIntel.openPhish.status || (threatIntel.openPhish.flagged ? 'flagged' : threatIntel.openPhish.checked ? 'clean' : 'unavailable'),
      note: threatIntel.openPhish.note,
    });
  }
  if (threatIntel.urlhaus) {
    entries.push({
      key: 'urlhaus',
      label: t('urlInvestigator.urlhaus'),
      status: threatIntel.urlhaus.status || (threatIntel.urlhaus.flagged ? 'flagged' : threatIntel.urlhaus.checked ? 'clean' : 'unavailable'),
      note: threatIntel.urlhaus.note,
    });
  }
  if (threatIntel.abuseIpDb) {
    entries.push({
      key: 'abuseIpDb',
      label: t('urlInvestigator.abuseIpDb'),
      status: threatIntel.abuseIpDb.status || (threatIntel.abuseIpDb.flagged ? 'flagged' : threatIntel.abuseIpDb.checked ? 'clean' : threatIntel.abuseIpDb.configured ? 'skipped' : 'not_configured'),
      note: threatIntel.abuseIpDb.note,
    });
  }
  if (threatIntel.alienVaultOtx) {
    entries.push({
      key: 'alienVaultOtx',
      label: t('urlInvestigator.alienVaultOtx'),
      status: threatIntel.alienVaultOtx.status || (threatIntel.alienVaultOtx.flagged ? 'flagged' : threatIntel.alienVaultOtx.checked ? 'clean' : 'not_configured'),
      note: threatIntel.alienVaultOtx.note,
    });
  }
  if (threatIntel.virusTotal) {
    entries.push({
      key: 'virusTotal',
      label: t('urlInvestigator.virusTotal'),
      status: threatIntel.virusTotal.status || (threatIntel.virusTotal.flagged ? 'flagged' : threatIntel.virusTotal.checked ? 'clean' : 'not_configured'),
      note: threatIntel.virusTotal.note,
    });
  }

  if (entries.length === 0 && threatIntel.googleSafeBrowsing) {
    entries.push({
      key: 'legacyUrlCheck',
      label: t('urlInvestigator.threatIntelTitle'),
      status: threatIntel.googleSafeBrowsing.flagged
        ? 'flagged'
        : threatIntel.googleSafeBrowsing.checked
          ? 'clean'
          : 'not_configured',
      note: threatIntel.googleSafeBrowsing.note,
    });
  }

  if (entries.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-semibold text-sky-700 dark:text-[#00E5FF]">
          {t('urlInvestigator.threatIntelTitle')}
        </div>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded border border-[#00E5FF]/35 bg-[#00E5FF]/10 text-sky-700 dark:text-[#8BE8FF]">
          {t('report.verifiedIntelLabel')}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        {entries.map((entry) => (
          <div
            key={entry.key}
            className="p-3 rounded-lg border border-slate-200 dark:border-[#164A70] bg-white/50 dark:bg-[#030914]/60 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-800 dark:text-white">{entry.label}</span>
              <span
                className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border ${getIntelBadgeClass(entry.status)}`}
              >
                {t(`urlInvestigator.intelStatusLabels.${entry.status}`, {
                  defaultValue: entry.status,
                })}
              </span>
            </div>
            <p className="text-slate-600 dark:text-[#9CB8D0] leading-relaxed">{entry.note}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-slate-500 dark:text-[#9CB8D0]">
        {t('urlInvestigator.intelSafetyNote')}
      </p>
    </div>
  );
}

export function InvestigationReportCard({ report, onNotify }: InvestigationReportCardProps) {
  const { t, i18n } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [copiedDecoded, setCopiedDecoded] = useState(false);
  const style = getRiskStyle(report.riskClassification);
  const RiskIcon = style.Icon;
  const providerLabel = formatProviderLabel(report.aiProvider);

  const handleCopyDecoded = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDecoded(true);
      onNotify?.(t('qrInvestigator.copiedDecoded'));
      setTimeout(() => setCopiedDecoded(false), 2000);
    } catch {
      onNotify?.(t('common.errorGeneric'));
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatReportAsText(report, t, i18n.language));
      setCopied(true);
      onNotify?.(t('common.copied'));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify?.(t('common.errorGeneric'));
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/78 backdrop-blur-md p-6 space-y-6 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
      {/* Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-[#164A70]/70">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#9CB8D0] font-mono tabular-nums">
            <span>{report.id}</span>
            <span aria-hidden="true">·</span>
            <span>{formatLocalizedDate(report.timestamp, i18n.language)}</span>
            <span aria-hidden="true">·</span>
            <span>{report.detectedLanguage}</span>
          </div>
          <h3 className="text-xl font-bold cyber-heading">{t('report.reportTitle')}</h3>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-[#9CB8D0]">
            <span>{report.aiAnalysisAvailable ? t('report.aiActive') : t('report.aiFallback')}</span>
            {report.aiAnalysisAvailable && providerLabel && (
              <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-[#00BFFF]/40 bg-[#00BFFF]/10 text-sky-700 dark:text-[#00E5FF]">
                {providerLabel}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#00E5FF]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copied ? t('common.copied') : t('common.copyReport')}
          </button>
          <button
            type="button"
            onClick={() => downloadJson(report, `${report.id}-report.json`, report.reportLanguage)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors whitespace-nowrap"
          >
            <FileJson className="w-3.5 h-3.5" />
            {t('common.exportJson')}
          </button>
          <button
            type="button"
            onClick={() => downloadPdfReport(report, t, i18n.language)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)] whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" />
            {t('common.exportPdf')}
          </button>
        </div>
      </div>

      {/* Optional AI Notice */}
      {report.aiNotice && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
          {report.aiNotice}
        </div>
      )}

      {/* Primary Metrics Strip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-5 border-b border-slate-200 dark:border-[#164A70]/70">
        <div className="space-y-2">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t('common.riskScore')}</div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-bold font-mono tabular-nums ${style.textClass}`}>
              {report.riskScore}
            </span>
            <span className="text-sm text-slate-400 dark:text-[#9CB8D0] font-mono">/ 100</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-[#030914] overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${style.barClass}`}
              style={{ width: `${report.riskScore}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t('common.riskClassification')}
          </div>
          <div className={`flex items-center gap-2 text-base font-bold ${style.textClass}`}>
            <RiskIcon className="w-5 h-5 shrink-0" />
            <span>{translateRiskLevel(t, report.riskClassification)}</span>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t('common.scamCategory')}
          </div>
          <div className="text-base font-semibold text-slate-900 dark:text-white">
            {translateCategory(t, report.scamCategory)}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t('common.confidence')}</div>
          <div className="text-base font-semibold text-slate-900 dark:text-white">
            {translateConfidence(t, report.confidenceLevel)}
          </div>
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t('common.detectedLanguage')}: {report.detectedLanguage}
          </div>
        </div>
      </div>

      {/* Detailed Assessment */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00BFFF]">
            {t('report.explanation')}
          </h4>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded border border-[#00BFFF]/35 bg-[#00BFFF]/10 text-sky-700 dark:text-[#8BE8FF]">
            {report.aiAnalysisAvailable
              ? t('report.aiGeneratedLabel')
              : t('report.heuristicFindingsLabel')}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-white/90">
          {report.explanation}
        </p>
        {report.aiAnalysisAvailable && (
          <p className="text-[11px] text-slate-500 dark:text-[#9CB8D0]">
            {t('report.aiConfidenceDisclaimer')}
          </p>
        )}
      </div>

      {/* URL Structural Details */}
      {report.urlDetails && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
          <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00E5FF]">
            {t('urlInvestigator.domainDetails')}
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('urlInvestigator.protocol')}
              </div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.protocol.toUpperCase()}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('urlInvestigator.hostname')}
              </div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white break-all">
                {report.urlDetails.hostname || '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t('urlInvestigator.tld')}</div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.tld ? `.${report.urlDetails.tld}` : '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('urlInvestigator.httpsStatus')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.isHttps
                  ? t('urlInvestigator.yesHttps')
                  : t('urlInvestigator.noHttp')}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('urlInvestigator.shortener')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.isShortener ? t('common.yes') : t('common.no')}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('urlInvestigator.lookalike')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.lookalikeTarget || t('common.noneDetected')}
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-600 dark:text-[#9CB8D0] bg-slate-100 dark:bg-[#071B35]/80 rounded-lg p-3 border border-slate-200 dark:border-[#164A70]">
            {report.urlDetails.httpsNote}
          </div>

          <ThreatIntelSection threatIntel={report.urlDetails.threatIntel} />
        </div>
      )}

      {/* Email Details */}
      {report.emailDetails && (
        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('emailDetector.senderLabel')}
              </div>
              <div className="mt-1 font-mono text-slate-900 dark:text-white break-all">
                {report.emailDetails.senderEmail || '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('emailDetector.senderDomain')}
              </div>
              <div className="mt-1 font-mono text-slate-900 dark:text-white">
                {report.emailDetails.senderDomain}
                {report.emailDetails.isFreeWebmail
                  ? ` (${t('emailDetector.freeWebmailNote')})`
                  : ''}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('emailDetector.brandReference')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.emailDetails.suspectedBrandImpersonation || t('common.noneDetected')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phone Details */}
      {report.phoneDetails && (
        <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('phoneInvestigator.entityKind')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {translateEntityKind(t, report.phoneDetails.entityKind)}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t('phoneInvestigator.formatStatus')}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.phoneDetails.formatValid
                  ? t('phoneInvestigator.validFormat')
                  : t('phoneInvestigator.invalidFormat')}
              </div>
            </div>
          </div>
          <p className="text-slate-500 dark:text-[#9CB8D0]">{report.phoneDetails.patternNotice}</p>
        </div>
      )}

      {/* QR Code Details (Strictly Non-Executable Plain Text) */}
      {report.qrDetails && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-4">
              <div>
                <span className="text-slate-500 dark:text-[#9CB8D0]">
                  {t('qrInvestigator.detectedTypeLabel')}:{' '}
                </span>
                <span className="font-semibold text-sky-700 dark:text-[#00E5FF]">
                  {translateQrContentType(t, report.qrDetails.contentType)}
                </span>
              </div>
              <div>
                <span className="text-slate-500 dark:text-[#9CB8D0]">
                  {t('qrInvestigator.sourceMethodLabel')}:{' '}
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {translateSourceMethod(t, report.qrDetails.sourceMethod)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopyDecoded(report.qrDetails!.decodedContent)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] text-xs font-medium text-slate-700 dark:text-white transition-colors"
            >
              {copiedDecoded ? (
                <Check className="w-3.5 h-3.5 text-[#00E5FF]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              {copiedDecoded ? t('qrInvestigator.copiedDecoded') : t('qrInvestigator.copyDecoded')}
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t('qrInvestigator.decodedContentLabel')}
            </div>
            <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-slate-900 dark:text-white bg-slate-100 dark:bg-[#030914]/85 rounded-lg p-3 border border-slate-200 dark:border-[#164A70]">
              {report.qrDetails.decodedContent}
            </pre>
          </div>

          {report.qrDetails.paymentUri && (
            <div className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50/80 dark:bg-[#071B35]/60 p-3.5 space-y-2">
              <div className="font-semibold text-slate-800 dark:text-[#8BE8FF]">
                {t('qrInvestigator.paymentDetailsTitle')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {report.qrDetails.paymentUri.payeeAddress && (
                  <div>
                    <div className="text-slate-500 dark:text-[#9CB8D0]">
                      {t('qrInvestigator.payeeAddress')}
                    </div>
                    <div className="font-mono text-slate-900 dark:text-white break-all">
                      {report.qrDetails.paymentUri.payeeAddress}
                    </div>
                  </div>
                )}
                {report.qrDetails.paymentUri.payeeName && (
                  <div>
                    <div className="text-slate-500 dark:text-[#9CB8D0]">
                      {t('qrInvestigator.payeeName')}
                    </div>
                    <div className="text-slate-900 dark:text-white">
                      {report.qrDetails.paymentUri.payeeName}
                    </div>
                  </div>
                )}
                {report.qrDetails.paymentUri.amount && (
                  <div>
                    <div className="text-slate-500 dark:text-[#9CB8D0]">
                      {t('qrInvestigator.amount')}
                    </div>
                    <div className="font-mono text-slate-900 dark:text-white">
                      {report.qrDetails.paymentUri.currency || ''}{' '}
                      {report.qrDetails.paymentUri.amount}
                    </div>
                  </div>
                )}
                {report.qrDetails.paymentUri.note && (
                  <div>
                    <div className="text-slate-500 dark:text-[#9CB8D0]">
                      {t('qrInvestigator.note')}
                    </div>
                    <div className="text-slate-900 dark:text-white">
                      {report.qrDetails.paymentUri.note}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {report.qrDetails.wifiDetails && (
            <div className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50/80 dark:bg-[#071B35]/60 p-3.5 space-y-2">
              <div className="font-semibold text-slate-800 dark:text-[#8BE8FF]">
                {t('qrInvestigator.wifiDetailsTitle')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('qrInvestigator.wifiSsid')}
                  </div>
                  <div className="font-mono text-slate-900 dark:text-white">
                    {report.qrDetails.wifiDetails.ssid || '—'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('qrInvestigator.wifiEncryption')}
                  </div>
                  <div className="font-mono text-slate-900 dark:text-white">
                    {report.qrDetails.wifiDetails.encryption || 'nopass'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {report.qrDetails.contactSummary && (
            <div className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50/80 dark:bg-[#071B35]/60 p-3.5 space-y-1">
              <div className="font-semibold text-slate-800 dark:text-[#8BE8FF]">
                {t('qrInvestigator.contactDetailsTitle')}
              </div>
              <p className="text-slate-700 dark:text-white">{report.qrDetails.contactSummary}</p>
            </div>
          )}

          {report.qrDetails.urlDetails && (
            <div className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50/80 dark:bg-[#071B35]/60 p-3.5 space-y-3">
              <div className="font-semibold text-slate-800 dark:text-[#00E5FF]">
                {t('qrInvestigator.linkedUrlTitle')}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('urlInvestigator.hostname')}
                  </div>
                  <div className="font-mono text-slate-900 dark:text-white break-all">
                    {report.qrDetails.urlDetails.hostname || '—'}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('urlInvestigator.httpsStatus')}
                  </div>
                  <div className="text-slate-900 dark:text-white">
                    {report.qrDetails.urlDetails.isHttps
                      ? t('urlInvestigator.yesHttps')
                      : t('urlInvestigator.noHttp')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('urlInvestigator.shortener')}
                  </div>
                  <div className="text-slate-900 dark:text-white">
                    {report.qrDetails.urlDetails.isShortener ? t('common.yes') : t('common.no')}
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">
                    {t('urlInvestigator.lookalike')}
                  </div>
                  <div className="text-slate-900 dark:text-white">
                    {report.qrDetails.urlDetails.lookalikeTarget || t('common.noneDetected')}
                  </div>
                </div>
              </div>
              <p className="text-slate-500 dark:text-[#9CB8D0]">
                {report.qrDetails.urlDetails.httpsNote}
              </p>
              <ThreatIntelSection threatIntel={report.qrDetails.urlDetails.threatIntel} />
            </div>
          )}

          <p className="text-slate-500 dark:text-[#9CB8D0]">{report.qrDetails.safetyNotice}</p>
        </div>
      )}

      {/* Suspicious Phrases */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
        <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00BFFF]">
          {t('report.suspiciousPhrases')}
        </h4>
        {report.suspiciousPhrases.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t('report.noSuspiciousPhrases')}
          </p>
        ) : (
          <div className="space-y-2.5">
            {report.suspiciousPhrases.map((item, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-slate-50 dark:bg-[#030914]/70 border border-slate-200 dark:border-[#164A70] space-y-1"
              >
                <div className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-300">
                  “{item.phrase}”
                </div>
                <div className="text-xs text-slate-600 dark:text-[#9CB8D0]">{item.explanation}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Warning Signs & Recommended Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-amber-700 dark:text-amber-400">
            {t('report.warningSigns')}
          </h4>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {report.warningSigns.map((sign, i) => (
              <li key={i} className="flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00E5FF]">
            {t('report.recommendedActions')}
          </h4>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {report.recommendedActions.map((action, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFFF] mt-0.5 shrink-0" />
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Score Factors */}
      {report.scoreFactors.length > 0 && (
        <div className="space-y-2.5 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t('common.scoreFactors')}
            </h4>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded border border-slate-300 dark:border-[#164A70] bg-slate-100 dark:bg-[#071B35] text-slate-600 dark:text-[#9CB8D0]">
              {t('report.heuristicFindingsLabel')}
            </span>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-[#164A70]/60 text-xs">
            {report.scoreFactors.map((f, idx) => (
              <div key={idx} className="py-2 flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-800 dark:text-white">{f.factor}</div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">{f.detail}</div>
                </div>
                <div className="font-mono tabular-nums text-sky-700 dark:text-[#00E5FF] shrink-0">
                  +{f.weight} {t('common.pts')}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Limitations */}
      <div className="pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs text-slate-500 dark:text-[#9CB8D0] space-y-1">
        <div className="font-semibold text-slate-700 dark:text-[#8BE8FF]">
          {t('report.limitationsTitle')}
        </div>
        <p>{report.limitations}</p>
        <p>{t('common.heuristicDisclaimer')}</p>
      </div>
    </section>
  );
}
