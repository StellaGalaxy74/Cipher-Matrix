import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle2, ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react';
import type { QuickStartStep } from '../i18n';

export function IndiaReportingView() {
  const { t } = useTranslation();
  const steps = t('indiaReporting.steps', { returnObjects: true }) as QuickStartStep[];
  const evidenceItems = t('indiaReporting.evidenceItems', { returnObjects: true }) as string[];
  const emergencyItems = t('indiaReporting.emergencyItems', { returnObjects: true }) as string[];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('indiaReporting.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('indiaReporting.subtitle')}
            </p>
          </div>
        </div>

        {/* Official Helpline & Portal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-rose-700 dark:text-rose-300 font-bold text-base">
              <PhoneCall className="w-5 h-5" />
              <span>{t('indiaReporting.helplineTitle')}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-white/90">
              {t('indiaReporting.helplineDesc')}
            </p>
            <a
              href="tel:1930"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              1930
            </a>
          </div>

          <div className="rounded-xl border border-[#00BFFF]/40 bg-[#00BFFF]/10 p-5 space-y-3">
            <div className="flex items-center gap-2.5 text-sky-800 dark:text-[#8BE8FF] font-bold text-base">
              <ExternalLink className="w-5 h-5" />
              <span>{t('indiaReporting.portalTitle')}</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-700 dark:text-white/90">
              {t('indiaReporting.portalDesc')}
            </p>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {t('indiaReporting.openPortal')}
            </a>
          </div>
        </div>

        {/* Official Disclosure */}
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200">
          {t('indiaReporting.disclaimer')}
        </div>
      </div>

      {/* Action Steps */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-[#8BE8FF]">
          {t('indiaReporting.stepsTitle')}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((step, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-white/40 dark:bg-[#030914]/50 p-4 space-y-1.5"
            >
              <div className="text-sm font-semibold text-sky-700 dark:text-[#00E5FF]">
                {step.title}
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-[#9CB8D0]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Evidence Preservation & Precautions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
          <h3 className="text-sm font-bold text-sky-700 dark:text-[#00BFFF]">
            {t('indiaReporting.evidenceTitle')}
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {evidenceItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
          <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400">
            {t('indiaReporting.emergencyTitle')}
          </h3>
          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {emergencyItems.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
