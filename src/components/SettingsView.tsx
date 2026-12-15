import { useTranslation } from 'react-i18next';
import { RotateCcw, Settings } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../i18n';
import type { LanguageCode, UserSettings } from '../types/investigation';
import { DEFAULT_SETTINGS } from '../utils/storage';

interface SettingsViewProps {
  settings: UserSettings;
  onUpdateSettings: (next: UserSettings) => void;
  onNotify: (msg: string) => void;
}

export function SettingsView({
  settings,
  onUpdateSettings,
  onNotify,
}: SettingsViewProps) {
  const { t, i18n } = useTranslation();

  const update = (patch: Partial<UserSettings>) => {
    const next = { ...settings, ...patch };
    onUpdateSettings(next);
    const toastText = i18n.getFixedT(next.language)('settings.savedToast');
    onNotify(toastText);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Settings className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('settings.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('settings.subtitle')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onUpdateSettings(DEFAULT_SETTINGS);
            onNotify(i18n.getFixedT(DEFAULT_SETTINGS.language)('settings.savedToast'));
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors self-start"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          {t('settings.resetDefaults')}
        </button>
      </div>

      {/* Language Preferences */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-4">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#00BFFF]">
          {t('settings.languageSection')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t('settings.uiLanguage')}
            </label>
            <select
              value={settings.language}
              onChange={(e) => {
                const lang = e.target.value as LanguageCode;
                update({
                  language: lang,
                  reportLanguage: settings.followAppLanguageForReports
                    ? lang
                    : settings.reportLanguage,
                });
              }}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914] px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.name})
                </option>
              ))}
            </select>
          </div>

          {!settings.followAppLanguageForReports && (
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
                {t('settings.reportLanguage')}
              </label>
              <select
                value={settings.reportLanguage}
                onChange={(e) => update({ reportLanguage: e.target.value as LanguageCode })}
                className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914] px-3 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName} ({lang.name})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="space-y-3 pt-2">
          <label className="flex items-center justify-between gap-4 text-sm text-slate-700 dark:text-white/90 cursor-pointer">
            <span>{t('settings.autoDetectInput')}</span>
            <input
              type="checkbox"
              checked={settings.autoDetectInputLanguage}
              onChange={(e) => update({ autoDetectInputLanguage: e.target.checked })}
              className="w-4 h-4 accent-[#1677FF]"
            />
          </label>

          <label className="flex items-center justify-between gap-4 text-sm text-slate-700 dark:text-white/90 cursor-pointer">
            <span>{t('settings.followAppLanguage')}</span>
            <input
              type="checkbox"
              checked={settings.followAppLanguageForReports}
              onChange={(e) =>
                update({
                  followAppLanguageForReports: e.target.checked,
                  reportLanguage: e.target.checked ? settings.language : settings.reportLanguage,
                })
              }
              className="w-4 h-4 accent-[#1677FF]"
            />
          </label>
        </div>
      </div>

      {/* Visual & Matrix Binary Rain Controls */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-5">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#00E5FF]">
          {t('settings.visualSection')}
        </h3>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
            {t('settings.themeLabel')}
          </div>
          <div className="grid grid-cols-2 gap-2 max-w-sm">
            {(['dark', 'light'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => update({ theme: mode })}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors ${
                  settings.theme === mode
                    ? 'bg-[#1677FF] border-[#00BFFF] text-white shadow-[0_0_12px_rgba(0,191,255,0.28)]'
                    : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF]'
                }`}
              >
                {mode === 'dark' ? t('settings.darkTheme') : t('settings.lightTheme')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t('settings.rainSpeedLabel')}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['slow', t('settings.speedSlow')],
                  ['normal', t('settings.speedNormal')],
                  ['fast', t('settings.speedFast')],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => update({ binaryRainSpeed: val })}
                  className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    settings.binaryRainSpeed === val
                      ? 'bg-[#1677FF] border-[#00BFFF] text-white'
                      : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t('settings.rainIntensityLabel')}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['low', t('settings.intensityLow')],
                  ['medium', t('settings.intensityMedium')],
                  ['high', t('settings.intensityHigh')],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => update({ binaryRainIntensity: val })}
                  className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    settings.binaryRainIntensity === val
                      ? 'bg-[#1677FF] border-[#00BFFF] text-white'
                      : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t('settings.glowEffectLabel')}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => update({ binaryRainGlow: true })}
                className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors ${
                  settings.binaryRainGlow
                    ? 'bg-[#1677FF] border-[#00BFFF] text-white'
                    : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0]'
                }`}
              >
                {t('common.on')}
              </button>
              <button
                type="button"
                onClick={() => update({ binaryRainGlow: false })}
                className={`px-2 py-2 text-xs font-medium rounded-lg border transition-colors ${
                  !settings.binaryRainGlow
                    ? 'bg-slate-700 border-slate-600 text-white'
                    : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0]'
                }`}
              >
                {t('common.off')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy & Notifications */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-3">
        <h3 className="text-sm font-bold text-sky-700 dark:text-[#00BFFF]">
          {t('settings.privacySection')}
        </h3>

        <label className="flex items-center justify-between gap-4 text-sm text-slate-700 dark:text-white/90 cursor-pointer">
          <span>{t('settings.saveHistoryLabel')}</span>
          <input
            type="checkbox"
            checked={settings.saveHistoryLocally}
            onChange={(e) => update({ saveHistoryLocally: e.target.checked })}
            className="w-4 h-4 accent-[#1677FF]"
          />
        </label>

        <label className="flex items-center justify-between gap-4 text-sm text-slate-700 dark:text-white/90 cursor-pointer">
          <span>{t('settings.maskPreviewLabel')}</span>
          <input
            type="checkbox"
            checked={settings.maskSensitivePreview}
            onChange={(e) => update({ maskSensitivePreview: e.target.checked })}
            className="w-4 h-4 accent-[#1677FF]"
          />
        </label>

        <label className="flex items-center justify-between gap-4 text-sm text-slate-700 dark:text-white/90 cursor-pointer">
          <span>{t('settings.notificationsLabel')}</span>
          <input
            type="checkbox"
            checked={settings.notificationsEnabled}
            onChange={(e) => update({ notificationsEnabled: e.target.checked })}
            className="w-4 h-4 accent-[#1677FF]"
          />
        </label>
      </div>
    </div>
  );
}
