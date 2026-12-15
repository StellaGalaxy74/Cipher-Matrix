import { useTranslation } from 'react-i18next';
import { AlertTriangle, Bell, CheckCheck, Eye, Info, ShieldAlert, Trash2 } from 'lucide-react';
import { formatLocalizedDate, translateCategory, translateRiskLevel } from '../i18n';
import type { AppNotification, InvestigationReport } from '../types/investigation';

interface NotificationsViewProps {
  notifications: AppNotification[];
  history: InvestigationReport[];
  onMarkAllRead: () => void;
  onDismiss: (id: string) => void;
  onClearAll: () => void;
  onInspectReport: (report: InvestigationReport) => void;
}

export function NotificationsView({
  notifications,
  history,
  onMarkAllRead,
  onDismiss,
  onClearAll,
  onInspectReport,
}: NotificationsViewProps) {
  const { t, i18n } = useTranslation();

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Bell className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('notifications.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('notifications.subtitle')}
            </p>
          </div>
        </div>

        {notifications.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-[#164A70] text-xs font-medium text-slate-700 dark:text-[#8BE8FF] hover:border-[#00BFFF]"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              {t('notifications.markAllRead')}
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/40 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-500/10"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t('notifications.clearAlerts')}
            </button>
          </div>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-12 text-center space-y-2">
          <Bell className="w-8 h-8 text-sky-600 dark:text-[#00BFFF] mx-auto" />
          <div className="text-sm font-semibold text-slate-900 dark:text-white">
            {t('notifications.emptyTitle')}
          </div>
          <p className="text-xs text-slate-500 dark:text-[#9CB8D0] max-w-md mx-auto">
            {t('notifications.emptyDesc')}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((item) => {
            const linkedReport = item.reportId
              ? history.find((r) => r.id === item.reportId)
              : undefined;

            const displayTitle = linkedReport
              ? `${translateRiskLevel(t, linkedReport.riskClassification)} (${linkedReport.riskScore}/100) — ${translateCategory(t, linkedReport.scamCategory)}`
              : item.title;

            const icon =
              item.severity === 'critical' ? (
                <ShieldAlert className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              ) : item.severity === 'warning' ? (
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-5 h-5 text-[#00BFFF] shrink-0 mt-0.5" />
              );

            return (
              <div
                key={item.id}
                className={`rounded-xl border backdrop-blur-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 transition-colors ${
                  item.read
                    ? 'border-slate-200 dark:border-[#164A70]/65 bg-white/80 dark:bg-[#0A1930]/55'
                    : 'border-[#00BFFF]/55 bg-white/95 dark:bg-[#0A1930]/78 shadow-[0_0_14px_rgba(0,191,255,0.14)]'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  {icon}
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {displayTitle}
                      </span>
                      {!item.read && (
                        <span className="px-1.5 py-0.5 rounded bg-[#00BFFF]/15 text-[10px] font-semibold text-sky-700 dark:text-[#00E5FF]">
                          {t('notifications.newBadge')}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-[#9CB8D0] leading-relaxed">
                      {item.message}
                    </p>
                    <div className="text-[11px] font-mono text-slate-400 dark:text-[#9CB8D0]/80">
                      {formatLocalizedDate(item.timestamp, i18n.language)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {linkedReport && (
                    <button
                      type="button"
                      onClick={() => onInspectReport(linkedReport)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-xs font-medium text-slate-700 dark:text-[#8BE8FF] hover:border-[#00BFFF]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      {t('common.viewReport')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onDismiss(item.id)}
                    aria-label={t('common.delete')}
                    className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-500 dark:text-[#9CB8D0] hover:text-rose-400 hover:border-rose-500/40"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
