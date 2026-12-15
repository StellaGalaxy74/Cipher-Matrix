import { useEffect, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CheckCircle2, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import { translateCategory, translateRiskLevel } from '../i18n';
import type { InvestigationReport } from '../types/investigation';
import { getRiskStyle } from './InvestigationReportCard';

interface DashboardViewProps {
  history: InvestigationReport[];
  t: TranslationDictionary;
  onStartInvestigation: () => void;
  onSelectReport: (report: InvestigationReport) => void;
  onNavigateModule: (tab: 'message' | 'url' | 'email' | 'phone_upi') => void;
}

function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    const duration = 350;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <span className="tabular-nums font-mono">{display}</span>;
}

export function DashboardView({
  history,
  t,
  onStartInvestigation,
  onSelectReport,
  onNavigateModule,
}: DashboardViewProps) {
  const total = history.length;
  const safeCount = history.filter((r) => r.riskClassification === 'LOW RISK').length;
  const suspiciousCount = history.filter(
    (r) => r.riskClassification === 'MODERATE RISK' || r.riskClassification === 'SUSPICIOUS'
  ).length;
  const highRiskCount = history.filter(
    (r) => r.riskClassification === 'HIGH RISK' || r.riskClassification === 'CRITICAL'
  ).length;

  const riskChartData = [
    {
      name: t.riskLevels.low,
      value: history.filter((r) => r.riskClassification === 'LOW RISK').length,
      color: '#00E5FF',
    },
    {
      name: t.riskLevels.moderate,
      value: history.filter((r) => r.riskClassification === 'MODERATE RISK').length,
      color: '#00BFFF',
    },
    {
      name: t.riskLevels.suspicious,
      value: history.filter((r) => r.riskClassification === 'SUSPICIOUS').length,
      color: '#F59E0B',
    },
    {
      name: t.riskLevels.high,
      value: history.filter((r) => r.riskClassification === 'HIGH RISK').length,
      color: '#F97316',
    },
    {
      name: t.riskLevels.critical,
      value: history.filter((r) => r.riskClassification === 'CRITICAL').length,
      color: '#EF4444',
    },
  ].filter((d) => d.value > 0);

  const categoryCounts = new Map<string, number>();
  for (const item of history) {
    categoryCounts.set(item.scamCategory, (categoryCounts.get(item.scamCategory) || 0) + 1);
  }
  const categoryChartData = Array.from(categoryCounts.entries())
    .map(([cat, count]) => ({
      category: translateCategory(t, cat),
      count,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 7);

  return (
    <div className="space-y-6">
      {/* Hero Action Header */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance cyber-heading">
            {t.dashboard.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#9CB8D0]">{t.dashboard.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onStartInvestigation}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 shadow-[0_0_18px_rgba(0,191,255,0.32)]"
        >
          <Search className="w-4 h-4" />
          {t.common.startInvestigation}
        </button>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t.dashboard.totalInvestigations}
          </div>
          <div className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            <AnimatedCounter value={total} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t.dashboard.safeItems}
          </div>
          <div className="mt-2 text-3xl font-bold text-sky-600 dark:text-[#00E5FF]">
            <AnimatedCounter value={safeCount} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t.dashboard.suspiciousItems}
          </div>
          <div className="mt-2 text-3xl font-bold text-amber-600 dark:text-amber-400">
            <AnimatedCounter value={suspiciousCount} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t.dashboard.highRiskItems}
          </div>
          <div className="mt-2 text-3xl font-bold text-rose-600 dark:text-rose-400">
            <AnimatedCounter value={highRiskCount} />
          </div>
        </div>
      </div>

      {/* Quick Launch Investigation Modules */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { id: 'message' as const, title: t.nav.messageAnalyzer, desc: 'SMS · WhatsApp · Telegram' },
          { id: 'url' as const, title: t.nav.urlInvestigator, desc: 'Domain · HTTPS · Lookalike' },
          { id: 'email' as const, title: t.nav.emailDetector, desc: 'Sender · Phishing · Links' },
          { id: 'phone_upi' as const, title: t.nav.phoneUpiCheck, desc: 'UPI Handle · Helpline · Collect' },
        ].map((mod) => (
          <button
            key={mod.id}
            type="button"
            onClick={() => onNavigateModule(mod.id)}
            className="text-left rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-4 transition-all hover:shadow-[0_0_16px_rgba(0,191,255,0.18)] group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-900 dark:text-white group-hover:dark:text-[#8BE8FF] transition-colors">
                {mod.title}
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#9CB8D0] group-hover:text-[#00BFFF] transition-colors shrink-0" />
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-[#9CB8D0]">{mod.desc}</div>
          </button>
        ))}
      </div>

      {/* Data Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
            {t.dashboard.riskDistribution}
          </h2>
          {riskChartData.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-xs text-slate-500 dark:text-[#9CB8D0]">
              {t.common.noData}
            </div>
          ) : (
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={84}
                    paddingAngle={3}
                  >
                    {riskChartData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0A1930',
                      borderColor: '#164A70',
                      borderRadius: '8px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
          {riskChartData.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-[#9CB8D0]">
              {riskChartData.map((d, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-sm"
                    style={{ backgroundColor: d.color }}
                  />
                  <span>{d.name}</span>
                  <span className="font-mono tabular-nums text-slate-400 dark:text-[#8BE8FF]">
                    ({d.value})
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
            {t.dashboard.categoryBreakdown}
          </h2>
          {categoryChartData.length === 0 ? (
            <div className="h-60 flex items-center justify-center text-xs text-slate-500 dark:text-[#9CB8D0]">
              {t.common.noData}
            </div>
          ) : (
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryChartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,74,112,0.45)" />
                  <XAxis type="number" allowDecimals={false} tick={{ fill: '#9CB8D0', fontSize: 11 }} />
                  <YAxis
                    type="category"
                    dataKey="category"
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
          )}
        </div>
      </div>

      {/* Recent Investigations & Recommendations */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
            {t.dashboard.recentInvestigations}
          </h2>

          {history.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <ShieldCheck className="w-8 h-8 text-sky-600 dark:text-[#00BFFF] mx-auto" />
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                {t.dashboard.emptyHistoryTitle}
              </div>
              <p className="text-xs text-slate-500 dark:text-[#9CB8D0] max-w-md mx-auto">
                {t.dashboard.emptyHistoryDesc}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-[#164A70]/60">
              {history.slice(0, 6).map((item) => {
                const style = getRiskStyle(item.riskClassification);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectReport(item)}
                    className="w-full py-3 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-[#071B35]/70 px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {item.inputSummary}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#9CB8D0]">
                        <span className="font-mono tabular-nums">{item.id}</span>
                        <span aria-hidden="true">·</span>
                        <span>{translateCategory(t, item.scamCategory)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className={`text-sm font-bold font-mono tabular-nums ${style.textClass}`}>
                        {item.riskScore}/100
                      </div>
                      <div className={`text-xs font-medium ${style.textClass}`}>
                        {translateRiskLevel(t, item.riskClassification)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-sky-600 dark:text-[#00E5FF]" />
            {t.dashboard.latestRecommendations}
          </h2>
          <ul className="space-y-3 text-xs text-slate-700 dark:text-[#9CB8D0] leading-relaxed">
            {t.dashboard.recommendations.map((rec, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
