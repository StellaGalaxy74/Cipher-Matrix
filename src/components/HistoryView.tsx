import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, FileDown, FileJson, History, Search, Trash2, X } from 'lucide-react';
import {
  formatLocalizedDate,
  translateCategory,
  translateInvestigationType,
  translateRiskLevel,
} from '../i18n';
import type { InvestigationReport, InvestigationType, RiskClassification } from '../types/investigation';
import { downloadJson, downloadPdfReport } from '../utils/reportExport';
import { getRiskStyle, InvestigationReportCard } from './InvestigationReportCard';

interface HistoryViewProps {
  history: InvestigationReport[];
  maskSensitivePreview: boolean;
  initialSearch?: string;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onNotify: (msg: string) => void;
}

export function HistoryView({
  history,
  maskSensitivePreview,
  initialSearch = '',
  onDeleteRecord,
  onClearAll,
  onNotify,
}: HistoryViewProps) {
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState(initialSearch);
  const [typeFilter, setTypeFilter] = useState<'all' | InvestigationType>('all');
  const [riskFilter, setRiskFilter] = useState<'all' | RiskClassification>('all');
  const [selectedReport, setSelectedReport] = useState<InvestigationReport | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    if (initialSearch) {
      setSearch(initialSearch);
    }
  }, [initialSearch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return history.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (riskFilter !== 'all' && item.riskClassification !== riskFilter) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.inputSummary.toLowerCase().includes(q) ||
        item.scamCategory.toLowerCase().includes(q) ||
        translateCategory(t, item.scamCategory).toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q)
      );
    });
  }, [history, search, typeFilter, riskFilter, t]);

  const formatPreview = (text: string) => {
    if (!maskSensitivePreview || text.length <= 24) return text;
    return `${text.slice(0, 18)}••••••${text.slice(-4)}`;
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-start gap-3">
            <History className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xl font-bold cyber-heading">{t('history.title')}</h2>
              <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
                {t('history.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {history.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => downloadJson(history, 'cipher-matrix-history.json')}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] transition-colors"
                >
                  <FileJson className="w-3.5 h-3.5" />
                  {t('history.exportAllJson')}
                </button>
                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-rose-500/40 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {t('common.clearAll')}
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll();
                        setSelectedReport(null);
                        setConfirmClear(false);
                      }}
                      className="px-3 py-2 text-xs font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-500 transition-colors"
                    >
                      {t('common.delete')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-600 dark:text-[#9CB8D0]"
                    >
                      {t('common.close')}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <p className="text-xs text-slate-500 dark:text-[#9CB8D0]">{t('history.privacyNote')}</p>

        {/* Search & Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-[#9CB8D0] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('history.searchPlaceholder')}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | InvestigationType)}
            aria-label={t('history.filterByType')}
            className="rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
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
            onChange={(e) => setRiskFilter(e.target.value as 'all' | RiskClassification)}
            aria-label={t('history.filterByRisk')}
            className="rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
          >
            <option value="all">{t('common.filterAll')}</option>
            <option value="LOW RISK">{t('riskLevels.low')}</option>
            <option value="MODERATE RISK">{t('riskLevels.moderate')}</option>
            <option value="SUSPICIOUS">{t('riskLevels.suspicious')}</option>
            <option value="HIGH RISK">{t('riskLevels.high')}</option>
            <option value="CRITICAL">{t('riskLevels.critical')}</option>
          </select>
        </div>

        {/* Records List */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center space-y-2">
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              {t('history.emptyTitle')}
            </div>
            <p className="text-xs text-slate-500 dark:text-[#9CB8D0] max-w-md mx-auto">
              {t('history.emptyDesc')}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 dark:divide-[#164A70]/60">
            {filtered.map((item) => {
              const style = getRiskStyle(item.riskClassification);
              return (
                <div
                  key={item.id}
                  className="py-3.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {formatPreview(item.inputSummary)}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#9CB8D0]">
                      <span className="font-mono tabular-nums">{item.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{translateInvestigationType(t, item.type)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{translateCategory(t, item.scamCategory)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatLocalizedDate(item.timestamp, i18n.language)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <span className={`text-sm font-bold font-mono tabular-nums ${style.textClass}`}>
                        {item.riskScore}/100
                      </span>
                      <div className={`text-xs ${style.textClass}`}>
                        {translateRiskLevel(t, item.riskClassification)}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedReport(item)}
                      title={t('common.viewReport')}
                      className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35]"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadPdfReport(item, t, i18n.language)}
                      title={t('common.exportPdf')}
                      className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-white hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35]"
                    >
                      <FileDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteRecord(item.id);
                        if (selectedReport?.id === item.id) setSelectedReport(null);
                      }}
                      title={t('common.delete')}
                      className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedReport && (
        <div className="space-y-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setSelectedReport(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-600 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35]"
            >
              <X className="w-3.5 h-3.5" />
              {t('common.close')}
            </button>
          </div>
          <InvestigationReportCard report={selectedReport} onNotify={onNotify} />
        </div>
      )}
    </div>
  );
}
