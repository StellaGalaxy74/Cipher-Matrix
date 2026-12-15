import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Area,
  AreaChart,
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
import {
  Activity,
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Eye,
  FileBarChart2,
  Globe,
  Link2,
  Mail,
  MessageSquareWarning,
  QrCode,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  formatLocalizedDate,
  translateCategory,
  translateInvestigationType,
  translateRiskLevel,
} from '../i18n';
import type {
  InvestigationReport,
  InvestigationType,
  RiskClassification,
  SystemHealthStatus,
} from '../types/investigation';
import { getRiskStyle } from './InvestigationReportCard';

interface DashboardViewProps {
  history: InvestigationReport[];
  systemHealth: SystemHealthStatus;
  saveHistoryLocally: boolean;
  onStartInvestigation: () => void;
  onViewThreatReports: () => void;
  onSelectReport: (report: InvestigationReport) => void;
  onNavigateModule: (tab: 'message' | 'url' | 'email' | 'phone' | 'qr' | 'cyberguard') => void;
  onLaunchCyberGuardPrompt: (prompt: string) => void;
  onLoadDemoCases: () => void;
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
  systemHealth,
  saveHistoryLocally,
  onStartInvestigation,
  onViewThreatReports,
  onSelectReport,
  onNavigateModule,
  onLaunchCyberGuardPrompt,
  onLoadDemoCases,
}: DashboardViewProps) {
  const { t, i18n } = useTranslation();
  const [tableSearch, setTableSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | InvestigationType>('all');
  const [riskFilter, setRiskFilter] = useState<'all' | RiskClassification>('all');
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');
  const [page, setPage] = useState(1);
  const [quickPrompt, setQuickPrompt] = useState('');

  const pageSize = 5;

  const total = history.length;
  const safeCount = history.filter((r) => r.riskClassification === 'LOW RISK').length;
  const threatsDetectedCount = history.filter((r) => r.riskClassification !== 'LOW RISK').length;
  const highRiskCount = history.filter(
    (r) => r.riskClassification === 'HIGH RISK' || r.riskClassification === 'CRITICAL'
  ).length;
  const hasDemoRecords = history.some((r) => r.isDemo);

  const avgRiskScore =
    total > 0 ? Math.round(history.reduce((sum, item) => sum + item.riskScore, 0) / total) : null;

  const riskChartData = [
    {
      name: t('riskLevels.low'),
      value: history.filter((r) => r.riskClassification === 'LOW RISK').length,
      color: '#00E5FF',
    },
    {
      name: t('riskLevels.moderate'),
      value: history.filter((r) => r.riskClassification === 'MODERATE RISK').length,
      color: '#00BFFF',
    },
    {
      name: t('riskLevels.suspicious'),
      value: history.filter((r) => r.riskClassification === 'SUSPICIOUS').length,
      color: '#F59E0B',
    },
    {
      name: t('riskLevels.high'),
      value: history.filter((r) => r.riskClassification === 'HIGH RISK').length,
      color: '#F97316',
    },
    {
      name: t('riskLevels.critical'),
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
    .slice(0, 6);

  const timelineData = useMemo(() => {
    const dayMap = new Map<string, { date: string; total: number; threats: number }>();
    for (const item of [...history].reverse()) {
      const label = formatLocalizedDate(item.timestamp, i18n.language, 'monthDay');
      const existing = dayMap.get(label) || { date: label, total: 0, threats: 0 };
      existing.total += 1;
      if (item.riskClassification !== 'LOW RISK') {
        existing.threats += 1;
      }
      dayMap.set(label, existing);
    }
    return Array.from(dayMap.values());
  }, [history, i18n.language]);

  const filteredTableRows = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    const list = history.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (riskFilter !== 'all' && item.riskClassification !== riskFilter) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.inputSummary.toLowerCase().includes(q) ||
        item.scamCategory.toLowerCase().includes(q)
      );
    });
    list.sort((a, b) => {
      const cmp =
        sortBy === 'score'
          ? a.riskScore - b.riskScore
          : new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [history, tableSearch, typeFilter, riskFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredTableRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedRows = filteredTableRows.slice((safePage - 1) * pageSize, safePage * pageSize);

  const recentSecurityAlerts = useMemo(
    () => history.filter((r) => r.riskClassification !== 'LOW RISK').slice(0, 4),
    [history]
  );

  const quickPrompts = t('cyberGuard.quickPrompts', { returnObjects: true }) as string[];
  const recommendations = t('dashboard.recommendations', { returnObjects: true }) as string[];

  const toggleSort = (col: 'date' | 'score') => {
    if (sortBy === col) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortBy(col);
      setSortDir('desc');
    }
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* 1. Welcome Command Center Section */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 shadow-[0_0_28px_rgba(0,191,255,0.1)]">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#00BFFF]/45 bg-[#00BFFF]/12 text-[11px] font-semibold tracking-wide text-sky-700 dark:text-[#00E5FF]">
              <ShieldCheck className="w-3.5 h-3.5" />
              {systemHealth.aiConfigured ? t('report.aiActive') : t('report.aiFallback')}
            </span>
            {hasDemoRecords && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-amber-500/40 bg-amber-500/10 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                {t('dashboard.demoDataBadge')}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance cyber-heading">
            {t('dashboard.welcomeTitle')}
          </h1>
          <p className="text-sm text-slate-600 dark:text-[#9CB8D0] leading-relaxed">
            {t('dashboard.welcomeSubtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartInvestigation}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all whitespace-nowrap shadow-[0_0_20px_rgba(0,191,255,0.34)] border border-[#00BFFF]/60"
          >
            <Search className="w-4 h-4" />
            {t('common.startInvestigation')}
          </button>
          <button
            type="button"
            onClick={onViewThreatReports}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] bg-white/70 dark:bg-[#071B35]/70 text-slate-800 dark:text-[#8BE8FF] text-xs sm:text-sm font-semibold uppercase tracking-wide transition-all whitespace-nowrap"
          >
            <FileBarChart2 className="w-4 h-4" />
            {t('common.viewThreatReports')}
          </button>
        </div>
      </div>

      {/* 2. 4 Live Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF]/80 bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 transition-all hover:shadow-[0_0_20px_rgba(0,191,255,0.16)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.totalInvestigations')}
            </span>
            <Activity className="w-4 h-4 text-[#00BFFF]" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-slate-900 dark:text-white">
            <AnimatedCounter value={total} />
          </div>
          {avgRiskScore !== null && (
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-[#8BE8FF]">
              {t('common.meanRiskLabel', { score: avgRiskScore })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF]/80 bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 transition-all hover:shadow-[0_0_20px_rgba(0,191,255,0.16)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.threatsDetected')}
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-amber-600 dark:text-amber-400">
            <AnimatedCounter value={threatsDetectedCount} />
          </div>
          {total > 0 && (
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.scannedPct', {
                pct: Math.round((threatsDetectedCount / total) * 100),
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00E5FF]/80 bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 transition-all hover:shadow-[0_0_20px_rgba(0,229,255,0.16)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.safeItems')}
            </span>
            <ShieldCheck className="w-4 h-4 text-[#00E5FF]" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-sky-600 dark:text-[#00E5FF]">
            <AnimatedCounter value={safeCount} />
          </div>
          {total > 0 && (
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.verifiedLowPct', {
                pct: Math.round((safeCount / total) * 100),
              })}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-rose-400/70 bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 transition-all hover:shadow-[0_0_20px_rgba(244,63,94,0.16)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
              {t('dashboard.highRiskItems')}
            </span>
            <ShieldAlert className="w-4 h-4 text-rose-400" />
          </div>
          <div className="mt-2.5 text-3xl font-bold text-rose-600 dark:text-rose-400">
            <AnimatedCounter value={highRiskCount} />
          </div>
          {total > 0 && (
            <div className="mt-1.5 text-[11px] font-mono text-slate-500 dark:text-[#9CB8D0]">
              {highRiskCount > 0 ? t('dashboard.immediateReview') : t('dashboard.zeroCritical')}
            </div>
          )}
        </div>
      </div>

      {/* 3. Quick Investigation Panel */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700 dark:text-[#8BE8FF]">
            {t('dashboard.quickInvestigationTitle')}
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              id: 'message' as const,
              title: t('dashboard.quickCards.messageTitle'),
              desc: t('dashboard.quickCards.messageDesc'),
              Icon: MessageSquareWarning,
            },
            {
              id: 'url' as const,
              title: t('dashboard.quickCards.urlTitle'),
              desc: t('dashboard.quickCards.urlDesc'),
              Icon: Link2,
            },
            {
              id: 'email' as const,
              title: t('dashboard.quickCards.emailTitle'),
              desc: t('dashboard.quickCards.emailDesc'),
              Icon: Mail,
            },
            {
              id: 'qr' as const,
              title: t('dashboard.quickCards.paymentTitle'),
              desc: t('dashboard.quickCards.paymentDesc'),
              Icon: QrCode,
            },
          ].map(({ id, title, desc, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => onNavigateModule(id)}
              className="text-left rounded-xl border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-4 transition-all hover:shadow-[0_0_18px_rgba(0,191,255,0.2)] group flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="p-2 rounded-lg bg-[#00BFFF]/12 border border-[#00BFFF]/30 text-sky-600 dark:text-[#00E5FF]">
                  <Icon className="w-4 h-4" />
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 dark:text-[#9CB8D0] group-hover:text-[#00E5FF] group-hover:translate-x-0.5 transition-all shrink-0" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white group-hover:dark:text-[#8BE8FF] transition-colors">
                  {title}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-[#9CB8D0] leading-relaxed">
                  {desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Threat Monitoring & Risk Distribution Panels */}
      {history.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-8 text-center space-y-4">
          <ShieldCheck className="w-9 h-9 text-sky-600 dark:text-[#00E5FF] mx-auto" />
          <div className="space-y-1.5 max-w-lg mx-auto">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {t('dashboard.emptyHistoryTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#9CB8D0] leading-relaxed">
              {t('dashboard.emptyHistoryDesc')}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartInvestigation}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              <Search className="w-3.5 h-3.5" />
              {t('common.startInvestigation')}
            </button>
            <button
              type="button"
              onClick={onLoadDemoCases}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#00BFFF]/50 bg-[#00BFFF]/10 hover:bg-[#00BFFF]/20 text-sky-700 dark:text-[#8BE8FF] text-xs font-semibold transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t('dashboard.loadDemoData')}
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Threat Monitoring Timeline + Category Breakdown */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#00BFFF]" />
                {t('dashboard.threatMonitoring')}
              </h2>
              <span className="text-[11px] font-mono text-slate-500 dark:text-[#9CB8D0]">
                {t('dashboard.timelineTitle')}
              </span>
            </div>

            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timelineData} margin={{ left: -12, right: 8, top: 6, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dashTotalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#00BFFF" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="dashThreatGrad" x1="0" y1="0" x2="0" y2="1">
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
                    fill="url(#dashTotalGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="threats"
                    name={t('dashboard.threatsDetected')}
                    stroke="#00E5FF"
                    strokeWidth={2}
                    fill="url(#dashThreatGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-[#164A70]/60">
              <div className="text-xs font-semibold text-slate-700 dark:text-[#8BE8FF] mb-2">
                {t('dashboard.categoryBreakdown')}
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={categoryChartData} layout="vertical" margin={{ left: 6, right: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(22,74,112,0.4)" />
                    <XAxis type="number" allowDecimals={false} tick={{ fill: '#9CB8D0', fontSize: 10 }} />
                    <YAxis
                      type="category"
                      dataKey="category"
                      width={132}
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
          </div>

          {/* Interactive Risk Distribution Donut Chart */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 flex flex-col justify-between space-y-4">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
              {t('dashboard.riskDistribution')}
            </h2>

            <div className="h-64 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskChartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={90}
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
              <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                  {total}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#9CB8D0]">
                  {t('common.scans')}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-[#164A70]/60">
              {riskChartData.map((d, i) => {
                const pct = total > 0 ? Math.round((d.value / total) * 100) : 0;
                return (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-700 dark:text-[#9CB8D0]">
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-sm shrink-0"
                        style={{ backgroundColor: d.color }}
                      />
                      <span>{d.name}</span>
                    </div>
                    <span className="font-mono tabular-nums text-slate-900 dark:text-[#8BE8FF]">
                      {d.value} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 5. Recent Investigations Data Table */}
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF]">
            {t('dashboard.recentInvestigations')}
          </h2>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-[#9CB8D0] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => {
                  setTableSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={t('common.searchPlaceholder')}
                className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/90 dark:bg-[#030914]/85 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF] w-52"
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value as 'all' | InvestigationType);
                setPage(1);
              }}
              aria-label={t('history.filterByType')}
              className="rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/90 dark:bg-[#030914]/85 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            >
              <option value="all">{t('history.typeAll')}</option>
              <option value="message">{t('history.typeMessage')}</option>
              <option value="url">{t('history.typeUrl')}</option>
              <option value="email">{t('history.typeEmail')}</option>
              <option value="phone">{t('history.typePhone')}</option>
              <option value="qr">{t('history.typeQr')}</option>
            </select>

            <select
              value={riskFilter}
              onChange={(e) => {
                setRiskFilter(e.target.value as 'all' | RiskClassification);
                setPage(1);
              }}
              aria-label={t('history.filterByRisk')}
              className="rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/90 dark:bg-[#030914]/85 px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            >
              <option value="all">{t('common.filterAll')}</option>
              <option value="LOW RISK">{t('riskLevels.low')}</option>
              <option value="MODERATE RISK">{t('riskLevels.moderate')}</option>
              <option value="SUSPICIOUS">{t('riskLevels.suspicious')}</option>
              <option value="HIGH RISK">{t('riskLevels.high')}</option>
              <option value="CRITICAL">{t('riskLevels.critical')}</option>
            </select>
          </div>
        </div>

        {pagedRows.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500 dark:text-[#9CB8D0]">
            {t('common.noData')}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-[#164A70]/70 text-slate-500 dark:text-[#9CB8D0]">
                    <th className="py-2.5 px-3 font-semibold">{t('dashboard.tableColumns.id')}</th>
                    <th className="py-2.5 px-3 font-semibold">{t('dashboard.tableColumns.type')}</th>
                    <th className="py-2.5 px-3 font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort('date')}
                        className="inline-flex items-center gap-1 hover:text-[#00E5FF]"
                      >
                        {t('dashboard.tableColumns.date')}
                        <ArrowDownUp className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-3 font-semibold">
                      <button
                        type="button"
                        onClick={() => toggleSort('score')}
                        className="inline-flex items-center gap-1 hover:text-[#00E5FF]"
                      >
                        {t('dashboard.tableColumns.score')}
                        <ArrowDownUp className="w-3 h-3" />
                      </button>
                    </th>
                    <th className="py-2.5 px-3 font-semibold">
                      {t('dashboard.tableColumns.classification')}
                    </th>
                    <th className="py-2.5 px-3 font-semibold">
                      {t('dashboard.tableColumns.status')}
                    </th>
                    <th className="py-2.5 px-3 font-semibold text-right">
                      {t('dashboard.tableColumns.action')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-[#164A70]/50">
                  {pagedRows.map((item) => {
                    const style = getRiskStyle(item.riskClassification);
                    const isFlagged =
                      item.riskClassification === 'HIGH RISK' ||
                      item.riskClassification === 'CRITICAL' ||
                      item.riskClassification === 'SUSPICIOUS';
                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/70 dark:hover:bg-[#071B35]/60 transition-colors"
                      >
                        <td className="py-3 px-3 font-mono tabular-nums text-slate-800 dark:text-[#8BE8FF]">
                          <div>{item.id}</div>
                          {item.isDemo && (
                            <span className="text-[10px] text-amber-500">
                              {t('common.demoBadge')}
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-3">
                          <div className="font-medium text-slate-900 dark:text-white">
                            {translateInvestigationType(t, item.type)}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-[#9CB8D0] truncate max-w-[220px]">
                            {item.inputSummary}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono text-slate-500 dark:text-[#9CB8D0] whitespace-nowrap">
                          {formatLocalizedDate(item.timestamp, i18n.language, 'short')}
                        </td>
                        <td className={`py-3 px-3 font-mono font-bold tabular-nums ${style.textClass}`}>
                          {item.riskScore}/100
                        </td>
                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded border text-[11px] font-semibold whitespace-nowrap ${style.badgeClass}`}
                          >
                            {translateRiskLevel(t, item.riskClassification)}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-slate-700 dark:text-[#9CB8D0] whitespace-nowrap">
                          {isFlagged ? t('dashboard.statusFlagged') : t('dashboard.statusCompleted')}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => onSelectReport(item)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] text-slate-700 dark:text-[#8BE8FF] text-xs font-medium whitespace-nowrap"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            {t('common.viewReport')}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Rows */}
            <div className="md:hidden space-y-3">
              {pagedRows.map((item) => {
                const style = getRiskStyle(item.riskClassification);
                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-200 dark:border-[#164A70]/70 bg-slate-50/80 dark:bg-[#071B35]/60 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-sky-700 dark:text-[#8BE8FF]">
                        {item.id}
                      </span>
                      <span className={`text-xs font-bold font-mono ${style.textClass}`}>
                        {item.riskScore}/100 · {translateRiskLevel(t, item.riskClassification)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 dark:text-white line-clamp-2">
                      {item.inputSummary}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-slate-500 dark:text-[#9CB8D0]">
                        {translateInvestigationType(t, item.type)} ·{' '}
                        {formatLocalizedDate(item.timestamp, i18n.language, 'short')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectReport(item)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-[#00E5FF]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {t('common.viewReport')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-[#164A70]/60 text-xs text-slate-600 dark:text-[#9CB8D0]">
                <span>
                  {t('common.page')} {safePage} / {totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1 rounded-lg border border-slate-300 dark:border-[#164A70] disabled:opacity-40 hover:border-[#00BFFF]"
                  >
                    {t('common.previous')}
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-3 py-1 rounded-lg border border-slate-300 dark:border-[#164A70] disabled:opacity-40 hover:border-[#00BFFF]"
                  >
                    {t('common.next')}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* 6. Bottom Command Trio */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI CyberGuard Assistant Panel */}
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
                <Bot className="w-4 h-4 text-[#00E5FF]" />
                {t('dashboard.cyberGuardPanelTitle')}
              </h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-[#9CB8D0]">
                <Globe className="w-3 h-3 text-[#00BFFF]" />
                {t('meta.nativeName')}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-[#9CB8D0] leading-relaxed">
              {t('cyberGuard.subtitle')}
            </p>
            <div className="space-y-1.5">
              {quickPrompts.slice(0, 2).map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onLaunchCyberGuardPrompt(prompt)}
                  className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 dark:border-[#164A70]/80 hover:border-[#00BFFF] bg-slate-50/70 dark:bg-[#071B35]/60 text-xs text-slate-700 dark:text-[#9CB8D0] hover:dark:text-[#00E5FF] transition-colors line-clamp-2"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!quickPrompt.trim()) {
                onNavigateModule('cyberguard');
                return;
              }
              onLaunchCyberGuardPrompt(quickPrompt.trim());
              setQuickPrompt('');
            }}
            className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-[#164A70]/60"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={quickPrompt}
                onChange={(e) => setQuickPrompt(e.target.value)}
                placeholder={t('cyberGuard.placeholder')}
                className="flex-1 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/90 dark:bg-[#030914]/85 px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
              />
              <button
                type="submit"
                aria-label={t('cyberGuard.send')}
                className="px-3 py-2 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigateModule('cyberguard')}
              className="w-full py-2 rounded-lg border border-[#00BFFF]/50 bg-[#00BFFF]/10 hover:bg-[#00BFFF]/20 text-sky-700 dark:text-[#8BE8FF] text-xs font-semibold transition-colors"
            >
              {t('dashboard.cyberGuardPanelCta')}
            </button>
          </form>
        </div>

        {/* System Status Panel */}
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
            <Database className="w-4 h-4 text-[#00BFFF]" />
            {t('dashboard.systemStatusTitle')}
          </h2>

          <div className="space-y-2.5 text-xs">
            {[
              {
                label: t('dashboard.systemComponents.frontend'),
                ok: true,
                statusText: t('dashboard.statusLabels.operational'),
              },
              {
                label: t('dashboard.systemComponents.aiConnection'),
                ok: systemHealth.backendOnline && systemHealth.aiConfigured,
                statusText: !systemHealth.backendOnline
                  ? t('dashboard.statusLabels.disconnected')
                  : systemHealth.aiConfigured
                    ? `${t('dashboard.statusLabels.connected')} (${systemHealth.configuredProviders.map((p) => p.toUpperCase()).join('/')})`
                    : t('dashboard.statusLabels.notConfigured'),
              },
              {
                label: t('dashboard.systemComponents.database'),
                ok: saveHistoryLocally,
                statusText: saveHistoryLocally
                  ? t('dashboard.statusLabels.operational')
                  : t('dashboard.statusLabels.paused'),
              },
              {
                label: t('dashboard.systemComponents.binaryAnimation'),
                ok: true,
                statusText: t('dashboard.statusLabels.operational'),
              },
              {
                label: t('dashboard.systemComponents.investigationEngine'),
                ok: systemHealth.backendOnline,
                statusText: systemHealth.backendOnline
                  ? t('dashboard.statusLabels.operational')
                  : t('dashboard.statusLabels.disconnected'),
              },
            ].map((row, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 dark:border-[#164A70]/70 bg-slate-50/75 dark:bg-[#071B35]/60 px-3 py-2.5"
              >
                <span className="text-slate-700 dark:text-[#9CB8D0]">{row.label}</span>
                <span
                  className={`font-mono font-semibold ${
                    row.ok
                      ? 'text-sky-700 dark:text-[#00E5FF]'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {row.statusText}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Security Alerts & Recommendations */}
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#00E5FF]" />
            {recentSecurityAlerts.length > 0
              ? t('dashboard.securityAlertsTitle')
              : t('dashboard.latestRecommendations')}
          </h2>

          {recentSecurityAlerts.length > 0 ? (
            <div className="space-y-2.5">
              {recentSecurityAlerts.map((alert) => {
                const style = getRiskStyle(alert.riskClassification);
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => onSelectReport(alert)}
                    className="w-full text-left rounded-lg border border-slate-200 dark:border-[#164A70]/80 hover:border-[#00BFFF] bg-slate-50/75 dark:bg-[#071B35]/60 p-3 space-y-1 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-bold ${style.textClass}`}>
                        {translateRiskLevel(t, alert.riskClassification)}
                      </span>
                      <span className="font-mono text-slate-500 dark:text-[#8BE8FF]">
                        {alert.riskScore}/100
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-white line-clamp-2">
                      {alert.inputSummary}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <ul className="space-y-2.5 text-xs text-slate-700 dark:text-[#9CB8D0] leading-relaxed">
              {recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#00BFFF] shrink-0 mt-0.5" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
