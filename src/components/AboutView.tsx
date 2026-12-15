import { useTranslation } from 'react-i18next';
import { CheckCircle2, Info, LifeBuoy, Lock } from 'lucide-react';

export function AboutView() {
  const { t } = useTranslation();
  const objectives = t('about.objectives', { returnObjects: true }) as string[];
  const privacyPoints = t('about.privacyPoints', { returnObjects: true }) as string[];
  const helpPoints = t('about.helpPoints', { returnObjects: true }) as string[];

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Info className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('about.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('about.subtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-[#164A70]/70 text-xs">
          <div>
            <div className="text-slate-500 dark:text-[#9CB8D0]">{t('about.projectTitleLabel')}</div>
            <div className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
              {t('about.projectTitleValue')}
            </div>
          </div>
          <div>
            <div className="text-slate-500 dark:text-[#9CB8D0]">{t('about.domainLabel')}</div>
            <div className="mt-1 text-sm font-bold text-sky-700 dark:text-[#00E5FF]">
              {t('about.domainValue')}
            </div>
          </div>
        </div>
      </div>

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-2.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-[#8BE8FF]">
            {t('about.problemTitle')}
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CB8D0]">
            {t('about.problemBody')}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-2.5">
          <h3 className="text-base font-bold text-sky-700 dark:text-[#00BFFF]">
            {t('about.solutionTitle')}
          </h3>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9CB8D0]">
            {t('about.solutionBody')}
          </p>
        </div>
      </div>

      {/* Objectives & Expected Outcome */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-[#8BE8FF]">
          {t('about.objectivesTitle')}
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700 dark:text-white/90">
          {objectives.map((obj, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00BFFF] shrink-0 mt-0.5" />
              <span>{obj}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-slate-200 dark:border-[#164A70]/70 space-y-1.5">
          <h4 className="text-sm font-bold text-sky-700 dark:text-[#00E5FF]">
            {t('about.outcomeTitle')}
          </h4>
          <p className="text-sm text-slate-600 dark:text-[#9CB8D0]">{t('about.outcomeBody')}</p>
        </div>
      </div>

      {/* Privacy Policy & Help */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
          <h3 className="text-sm font-bold text-sky-700 dark:text-[#00BFFF] flex items-center gap-2">
            <Lock className="w-4 h-4" />
            {t('about.privacyTitle')}
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {privacyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00BFFF] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
          <h3 className="text-sm font-bold text-sky-700 dark:text-[#00E5FF] flex items-center gap-2">
            <LifeBuoy className="w-4 h-4" />
            {t('about.helpTitle')}
          </h3>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-[#9CB8D0]">
            {helpPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00E5FF] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
