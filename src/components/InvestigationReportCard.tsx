import { useState } from 'react';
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
import type { TranslationDictionary } from '../i18n/types';
import { translateCategory, translateRiskLevel } from '../i18n';
import type { InvestigationReport, RiskClassification } from '../types/investigation';
import { downloadJson, downloadPdfReport, formatReportAsText } from '../utils/reportExport';

interface InvestigationReportCardProps {
  report: InvestigationReport;
  t: TranslationDictionary;
  onNotify?: (msg: string) => void;
}

export function getRiskStyle(classification: RiskClassification) {
  switch (classification) {
    case 'LOW RISK':
      return {
        textClass: 'text-sky-700 dark:text-[#00E5FF]',
        barClass: 'bg-[#00E5FF]',
        borderClass: 'border-[#00E5FF]/35',
        Icon: ShieldCheck,
      };
    case 'MODERATE RISK':
      return {
        textClass: 'text-blue-700 dark:text-[#00BFFF]',
        barClass: 'bg-[#00BFFF]',
        borderClass: 'border-[#00BFFF]/35',
        Icon: Info,
      };
    case 'SUSPICIOUS':
      return {
        textClass: 'text-amber-700 dark:text-amber-400',
        barClass: 'bg-amber-500',
        borderClass: 'border-amber-500/30',
        Icon: AlertTriangle,
      };
    case 'HIGH RISK':
      return {
        textClass: 'text-orange-700 dark:text-orange-400',
        barClass: 'bg-orange-500',
        borderClass: 'border-orange-500/30',
        Icon: ShieldAlert,
      };
    case 'CRITICAL':
      return {
        textClass: 'text-rose-700 dark:text-rose-400',
        barClass: 'bg-rose-500',
        borderClass: 'border-rose-500/30',
        Icon: ShieldX,
      };
  }
}

export function InvestigationReportCard({
  report,
  t,
  onNotify,
}: InvestigationReportCardProps) {
  const [copied, setCopied] = useState(false);
  const style = getRiskStyle(report.riskClassification);
  const RiskIcon = style.Icon;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatReportAsText(report, t));
      setCopied(true);
      onNotify?.(t.common.copied);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify?.(t.common.errorGeneric);
    }
  };

  return (
    <section className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/95 dark:bg-[#0A1930]/90 backdrop-blur-md p-6 space-y-6 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
      {/* Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200 dark:border-[#164A70]/70">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#9CB8D0] font-mono tabular-nums">
            <span>{report.id}</span>
            <span aria-hidden="true">·</span>
            <span>{new Date(report.timestamp).toLocaleString()}</span>
            <span aria-hidden="true">·</span>
            <span>{report.detectedLanguage}</span>
          </div>
          <h3 className="text-xl font-bold cyber-heading">{t.report.reportTitle}</h3>
          <p className="text-xs text-slate-600 dark:text-[#9CB8D0]">
            {report.aiAnalysisAvailable ? t.report.aiActive : t.report.aiFallback}
          </p>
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
            {copied ? t.common.copied : t.common.copyReport}
          </button>
          <button
            type="button"
            onClick={() => downloadJson(report, `${report.id}-report.json`)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors whitespace-nowrap"
          >
            <FileJson className="w-3.5 h-3.5" />
            {t.common.exportJson}
          </button>
          <button
            type="button"
            onClick={() => downloadPdfReport(report, t)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)] whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" />
            {t.common.exportPdf}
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
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t.common.riskScore}</div>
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
            {t.common.riskClassification}
          </div>
          <div className={`flex items-center gap-2 text-base font-bold ${style.textClass}`}>
            <RiskIcon className="w-5 h-5 shrink-0" />
            <span>{translateRiskLevel(t, report.riskClassification)}</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {report.riskClassification}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t.common.scamCategory}</div>
          <div className="text-base font-semibold text-slate-900 dark:text-white">
            {translateCategory(t, report.scamCategory)}
          </div>
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{report.scamCategory}</div>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t.common.confidence}</div>
          <div className="text-base font-semibold text-slate-900 dark:text-white">
            {report.confidenceLevel}
          </div>
          <div className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t.common.detectedLanguage}: {report.detectedLanguage}
          </div>
        </div>
      </div>

      {/* Detailed Assessment */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00BFFF]">
          {t.report.explanation}
        </h4>
        <p className="text-sm leading-relaxed text-slate-700 dark:text-white/90">
          {report.explanation}
        </p>
      </div>

      {/* URL Structural Details */}
      {report.urlDetails && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
          <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00E5FF]">
            {t.urlInvestigator.domainDetails}
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-xs">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.urlInvestigator.protocol}</div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.protocol.toUpperCase()}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.urlInvestigator.hostname}</div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white break-all">
                {report.urlDetails.hostname || '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.urlInvestigator.tld}</div>
              <div className="mt-1 font-mono font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.tld ? `.${report.urlDetails.tld}` : '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t.urlInvestigator.httpsStatus}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.isHttps ? 'Yes (HTTPS)' : 'No (HTTP)'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t.urlInvestigator.shortener}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.isShortener ? 'Yes' : 'No'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">
                {t.urlInvestigator.lookalike}
              </div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.urlDetails.lookalikeTarget || 'None detected'}
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-600 dark:text-[#9CB8D0] bg-slate-100 dark:bg-[#071B35]/80 rounded-lg p-3 border border-slate-200 dark:border-[#164A70]">
            {report.urlDetails.httpsNote}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3 rounded-lg border border-slate-200 dark:border-[#164A70] bg-white/50 dark:bg-[#030914]/60">
              <div className="font-semibold text-slate-800 dark:text-white">
                Google Safe Browsing
              </div>
              <p className="mt-1 text-slate-600 dark:text-[#9CB8D0]">
                {report.urlDetails.threatIntel.googleSafeBrowsing.note}
              </p>
            </div>
            <div className="p-3 rounded-lg border border-slate-200 dark:border-[#164A70] bg-white/50 dark:bg-[#030914]/60">
              <div className="font-semibold text-slate-800 dark:text-white">VirusTotal</div>
              <p className="mt-1 text-slate-600 dark:text-[#9CB8D0]">
                {report.urlDetails.threatIntel.virusTotal.note}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Email Details */}
      {report.emailDetails && (
        <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.emailDetector.senderLabel}</div>
              <div className="mt-1 font-mono text-slate-900 dark:text-white break-all">
                {report.emailDetails.senderEmail || '—'}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">Sender Domain</div>
              <div className="mt-1 font-mono text-slate-900 dark:text-white">
                {report.emailDetails.senderDomain}
                {report.emailDetails.isFreeWebmail ? ' (Free Webmail)' : ''}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">Brand Reference</div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.emailDetails.suspectedBrandImpersonation || 'None detected'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Phone/UPI Details */}
      {report.phoneUpiDetails && (
        <div className="space-y-2 pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.phoneUpi.entityKind}</div>
              <div className="mt-1 font-semibold uppercase text-slate-900 dark:text-white">
                {report.phoneUpiDetails.entityKind}
              </div>
            </div>
            <div>
              <div className="text-slate-500 dark:text-[#9CB8D0]">{t.phoneUpi.formatStatus}</div>
              <div className="mt-1 font-semibold text-slate-900 dark:text-white">
                {report.phoneUpiDetails.formatValid ? 'Valid Format' : 'Unusual / Unverified Format'}
              </div>
            </div>
            {report.phoneUpiDetails.pspProvider && (
              <div>
                <div className="text-slate-500 dark:text-[#9CB8D0]">PSP Handle</div>
                <div className="mt-1 font-mono text-slate-900 dark:text-white">
                  @{report.phoneUpiDetails.pspProvider}
                </div>
              </div>
            )}
          </div>
          <p className="text-slate-500 dark:text-[#9CB8D0]">{report.phoneUpiDetails.patternNotice}</p>
        </div>
      )}

      {/* Suspicious Phrases */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-[#164A70]/70">
        <h4 className="text-sm font-semibold text-sky-700 dark:text-[#00BFFF]">
          {t.report.suspiciousPhrases}
        </h4>
        {report.suspiciousPhrases.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t.report.noSuspiciousPhrases}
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
            {t.report.warningSigns}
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
            {t.report.recommendedActions}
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
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.common.scoreFactors}
          </h4>
          <div className="divide-y divide-slate-200 dark:divide-[#164A70]/60 text-xs">
            {report.scoreFactors.map((f, idx) => (
              <div key={idx} className="py-2 flex items-start justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-800 dark:text-white">{f.factor}</div>
                  <div className="text-slate-500 dark:text-[#9CB8D0]">{f.detail}</div>
                </div>
                <div className="font-mono tabular-nums text-sky-700 dark:text-[#00E5FF] shrink-0">
                  +{f.weight} pts
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Limitations */}
      <div className="pt-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs text-slate-500 dark:text-[#9CB8D0] space-y-1">
        <div className="font-semibold text-slate-700 dark:text-[#8BE8FF]">
          {t.report.limitationsTitle}
        </div>
        <p>{report.limitations}</p>
        <p>{t.common.heuristicDisclaimer}</p>
      </div>
    </section>
  );
}
