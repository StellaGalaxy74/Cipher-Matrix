import { useTranslation } from 'react-i18next';
import { CheckCircle2, HelpCircle, LifeBuoy, ShieldCheck } from 'lucide-react';
import type { FaqItem, QuickStartStep } from '../i18n';
import type { SystemHealthStatus } from '../types/investigation';

interface HelpSupportViewProps {
  systemHealth: SystemHealthStatus;
  onNavigateReporting: () => void;
}

export function HelpSupportView({
  systemHealth,
  onNavigateReporting,
}: HelpSupportViewProps) {
  const { t } = useTranslation();
  const quickStartSteps = t('help.quickStartSteps', { returnObjects: true }) as QuickStartStep[];
  const faqs = t('help.faqs', { returnObjects: true }) as FaqItem[];

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <LifeBuoy className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('help.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('help.subtitle')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNavigateReporting}
          className="px-4 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)] whitespace-nowrap self-start"
        >
          {t('nav.indiaReporting')}
        </button>
      </div>

      {/* Quick Start Workflow */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#8BE8FF]">
          {t('help.quickStartTitle')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickStartSteps.map((step, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50/85 dark:bg-[#071B35]/65 p-4 space-y-1.5"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00BFFF] shrink-0" />
                <span>{step.title}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#9CB8D0] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#00E5FF] flex items-center gap-2">
          <HelpCircle className="w-4 h-4" />
          {t('help.faqTitle')}
        </h3>
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-slate-200 dark:border-[#164A70]/80 bg-slate-50/80 dark:bg-[#030914]/65 p-4 space-y-1"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</div>
              <p className="text-xs text-slate-600 dark:text-[#9CB8D0] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Server & Threat Intel Readiness */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#8BE8FF] flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#00BFFF]" />
          {t('dashboard.systemStatusTitle')}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg border border-slate-200 dark:border-[#164A70] p-3 flex items-center justify-between">
            <span className="text-slate-600 dark:text-[#9CB8D0]">
              {t('dashboard.systemComponents.aiConnection')}
            </span>
            <span className="font-mono font-semibold text-sky-700 dark:text-[#00E5FF]">
              {systemHealth.aiConfigured
                ? t('dashboard.statusLabels.connected')
                : t('dashboard.statusLabels.notConfigured')}
            </span>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#164A70] p-3 flex items-center justify-between">
            <span className="text-slate-600 dark:text-[#9CB8D0]">
              {t('urlInvestigator.threatIntelTitle')}
            </span>
            <span className="font-mono font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {systemHealth.openPhish ||
              systemHealth.urlhaus ||
              systemHealth.abuseIpDb ||
              systemHealth.alienVaultOtx ||
              systemHealth.virusTotal
                ? t('dashboard.statusLabels.connected')
                : t('dashboard.statusLabels.notConfigured')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
