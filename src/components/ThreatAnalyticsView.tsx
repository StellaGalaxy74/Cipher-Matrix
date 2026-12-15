import { useTranslation } from 'react-i18next';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, BarChart3, Globe, ShieldAlert } from 'lucide-react';
import { formatLocalizedDate, translateCategory, translateRiskLevel } from '../i18n';
import type { InvestigationReport } from '../types/investigation';

interface ThreatAnalyticsViewProps {
  history: InvestigationReport[];
  onStartInvestigation: () => void;
}

export function ThreatAnalyticsView({
  history,
  onStartInvestigation,
}: ThreatAnalyticsViewProps) {
  const { t, i18n } = useTranslation();

  const total = history.length;
  const avgScore =
    total > 0 ? Math.round(history.reduce((sum, r) => sum + r.riskScore, 0) / total) : 0;
  const demoCount = history.filter((r) => r.isDemo).length;

  // 1. Category stats
  const catMap = new Map<string, number>();
  for (const item of history) {
    catMap.set(item.scamCategory, (catMap.get(item.scamCategory) || 0) + 1);
  }
  const categoryData = Array.from(catMap.entries())
    .map(([category, count]) => ({
      name: translateCategory(t, category),
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  // 2. Daily timeline
  const dayMap = new Map<string, { date: string; total: number; threats: number }>();
  for (const item of [...history].reverse()) {
    const dayKey = formatLocalizedDate(item.timestamp, i18n.language, 'monthDay');
    const current = dayMap.get(dayKey) || { date: dayKey, total: 0, threats: 0 };
    current.total += 1;
    if (item.riskClassification !== 'LOW RISK') {
      current.threats += 1;
    }
    dayMap.set(dayKey, current);
  }
  const timelineData = Array.from(dayMap.values());

  // 3. Risk severity histogram
  const severityData = [
    {
      label: t('riskLevels.low'),
      count: history.filter((r) => r.riskClassification === 'LOW RISK').length,
      color: '#00E5FF',
    },
    {
      label: t('riskLevels.moderate'),
      count: history.filter((r) => r.riskClassification === 'MODERATE RISK').length,
      color: '#00BFFF',
    },
    {
      label: t('riskLevels.suspicious'),
      count: history.filter((r) => r.riskClassification === 'SUSPICIOUS').length,
      color: '#F59E0B',
    },
    {
      label: t('riskLevels.high'),
      count: history.filter((r) => r.riskClassification === 'HIGH RISK').length,
      color: '#F97316',
    },
    {
      label: t('riskLevels.critical'),
      count: history.filter((r) => r.riskClassification === 'CRITICAL').length,
      color: '#EF4444',
    },
  ];

  // 4. Language breakdown
  const langMap = new Map<string, number>();
  for (const item of history) {
    const langLabel = item.detectedLanguage || item.reportLanguage.toUpperCase();
    langMap.set(langLabel, (langMap.get(langLabel) || 0) + 1);
  }
  const languageData = Array.from(langMap.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-bold cyber-heading">{t('analytics.title')}</h2>
              {demoCount > 0 && (
                <span className="px-2 py-0.5 rounded border border-[#00BFFF]/40 bg-[#00BFFF]/10 text-[11px] font-medium text-sky-700 dark:text-[#8BE8FF]">
                  {t('dashboard.demoDataBadge')} ({demoCount})
                </span>
              )}
            </div>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('analytics.subtitle')}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onStartInvestigation}
          className="px-4 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)] whitespace-nowrap self-start"
        >
          {t('common.startInvestigation')}
        </button>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t('dashboard.totalInvestigations')}
          </div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
            {total}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t('common.meanLabel', { label: t('common.riskScore') })}
          </div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-sky-600 dark:text-[#00E5FF]">
            {avgScore}/100
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t('dashboard.highRiskItems')}
          </div>
          <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400">
            {
              history.filter(
                (r) => r.riskClassification === 'HIGH RISK' || r.riskClassification === 'CRITICAL'
              ).length
            }
          </div>
        </div>
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-12 text-center space-y-2">
          <ShieldAlert className="w-8 h-8 text-sky-600 dark:text-[#00BFFF] mx-auto" />
          <div className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('dashboard.emptyHistoryTitle')}
          </div>
          <p className="text-xs text-slate-500 dark:text-[#9CB8D0] max-w-md mx-auto">
            {t('dashboard.emptyHistoryDesc')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timeline Chart */}
          <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00BFFF]" />
              {t('analytics.timelineStats')}
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{ left: 0, right: 12, top: 8, bottom: 0 }}>
                  <defs>
                    <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#00BFFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,74,112,0.45)" />
                  <XAxis dataKey="date" tick={{ fill: '#9CB8D0', fontSize: 11 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#9CB8D0', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1930',
                      borderColor: '#164A70',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="total"
                    name={t('dashboard.totalInvestigations')}
                    stroke="#00BFFF"
                    strokeWidth={2}
                    fill="url(#totalGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="threats"
                    name={t('dashboard.threatsDetected')}
                    stroke="#00E5FF"
                    strokeWidth={2}
                    fill="url(#threatGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Scam Category Volume */}
          <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
              {t('analytics.categoryStats')}
            </h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} layout="vertical" margin={{ left: 10, right: 16 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,74,112,0.45)" />
                  <XAxis type="number" allowDecimals={false} tick={{ fill: '#9CB8D0', fontSize: 11 }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={140}
                    tick={{ fill: '#9CB8D0', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1930',
                      borderColor: '#164A70',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" fill="#00BFFF" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Severity Histogram */}
          <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
              {t('analytics.scoreHistogram')}
            </h3>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityData} margin={{ left: 0, right: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,74,112,0.45)" />
                  <XAxis dataKey="label" tick={{ fill: '#9CB8D0', fontSize: 10 }} />
                  <YAxis allowDecimals={false} tick={{ fill: '#9CB8D0', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1930',
                      borderColor: '#164A70',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {severityData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Languages Analyzed */}
          <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#00E5FF]" />
              {t('analytics.languageBreakdown')}
            </h3>
            <div className="space-y-3">
              {languageData.map((item) => {
                const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
                return (
                  <div key={item.language} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-slate-800 dark:text-white">
                        {item.language}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500 dark:text-[#8BE8FF]">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-[#030914] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#1677FF] via-[#00BFFF] to-[#00E5FF]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="pt-2 text-xs text-slate-500 dark:text-[#9CB8D0]">
              {translateRiskLevel(t, 'HIGH RISK')}:{' '}
              {history.filter((r) => r.riskClassification === 'HIGH RISK').length} ·{' '}
              {translateRiskLevel(t, 'CRITICAL')}:{' '}
              {history.filter((r) => r.riskClassification === 'CRITICAL').length}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
