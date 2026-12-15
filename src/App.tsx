import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Bot,
  Globe,
  History,
  Info,
  LayoutDashboard,
  Link2,
  Mail,
  Menu,
  MessageSquareWarning,
  Phone,
  Search,
  Settings,
  ShieldAlert,
  X,
} from 'lucide-react';
import { BinaryRainCanvas } from './components/BinaryRainCanvas';
import { BrandLogo } from './components/BrandLogo';
import { DashboardView } from './components/DashboardView';
import {
  EmailDetector,
  MessageAnalyzer,
  PhoneUpiInvestigator,
  UrlInvestigator,
} from './components/AnalyzersView';
import { CyberGuardChatView } from './components/CyberGuardChatView';
import { HistoryView } from './components/HistoryView';
import { IndiaReportingView } from './components/IndiaReportingView';
import { LearningCenterView } from './components/LearningCenterView';
import { SettingsView } from './components/SettingsView';
import { AboutView } from './components/AboutView';
import { InvestigationReportCard } from './components/InvestigationReportCard';
import { getDictionary, SUPPORTED_LANGUAGES } from './i18n';
import type { InvestigationReport, LanguageCode, UserSettings } from './types/investigation';
import {
  clearStoredHistory,
  loadHistory,
  loadSettings,
  saveHistory,
  saveSettings,
} from './utils/storage';

type ActiveTab =
  | 'dashboard'
  | 'message'
  | 'url'
  | 'email'
  | 'phone_upi'
  | 'cyberguard'
  | 'history'
  | 'india_reporting'
  | 'learning'
  | 'settings'
  | 'about';

export default function App() {
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [history, setHistory] = useState<InvestigationReport[]>(() => loadHistory());
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [modalReport, setModalReport] = useState<InvestigationReport | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const t = useMemo(() => getDictionary(settings.language), [settings.language]);

  const effectiveReportLanguage: LanguageCode = settings.followAppLanguageForReports
    ? settings.language
    : settings.reportLanguage;

  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = settings.language;
  }, [settings.theme, settings.language]);

  const showNotification = (msg: string) => {
    if (!settings.notificationsEnabled) return;
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleUpdateSettings = (next: UserSettings) => {
    setSettings(next);
    saveSettings(next);
  };

  const handleLanguageChange = (code: LanguageCode) => {
    const next: UserSettings = {
      ...settings,
      language: code,
      reportLanguage: settings.followAppLanguageForReports ? code : settings.reportLanguage,
    };
    handleUpdateSettings(next);
    setLanguageMenuOpen(false);
  };

  const handleReportGenerated = (report: InvestigationReport) => {
    if (settings.saveHistoryLocally) {
      setHistory((prev) => {
        const next = [report, ...prev].slice(0, 100);
        saveHistory(next);
        return next;
      });
    }
    if (report.riskClassification === 'HIGH RISK' || report.riskClassification === 'CRITICAL') {
      showNotification(`${report.riskClassification}: ${report.riskScore}/100`);
    }
  };

  const handleDeleteRecord = (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveHistory(next);
      return next;
    });
  };

  const handleClearAllHistory = () => {
    setHistory([]);
    clearStoredHistory();
  };

  const navItems: Array<{ id: ActiveTab; label: string; Icon: typeof LayoutDashboard }> = [
    { id: 'dashboard', label: t.nav.dashboard, Icon: LayoutDashboard },
    { id: 'message', label: t.nav.messageAnalyzer, Icon: MessageSquareWarning },
    { id: 'url', label: t.nav.urlInvestigator, Icon: Link2 },
    { id: 'email', label: t.nav.emailDetector, Icon: Mail },
    { id: 'phone_upi', label: t.nav.phoneUpiCheck, Icon: Phone },
    { id: 'cyberguard', label: t.nav.cyberGuard, Icon: Bot },
    { id: 'history', label: t.nav.history, Icon: History },
    { id: 'india_reporting', label: t.nav.indiaReporting, Icon: ShieldAlert },
    { id: 'learning', label: t.nav.learningCenter, Icon: BookOpen },
    { id: 'settings', label: t.nav.settings, Icon: Settings },
    { id: 'about', label: t.nav.about, Icon: Info },
  ];

  const activeNavLabel = navItems.find((n) => n.id === activeTab)?.label || t.nav.dashboard;
  const activeLangMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === settings.language) || SUPPORTED_LANGUAGES[0];

  return (
    <div className="min-h-screen relative text-slate-900 dark:text-white">
      <BinaryRainCanvas
        enabled={settings.binaryRainEnabled}
        speed={settings.binaryRainSpeed}
        intensity={settings.binaryRainIntensity}
        glow={settings.binaryRainGlow}
        theme={settings.theme}
        reducedMotionOverride={settings.reducedMotionOverride}
      />

      <div className="relative z-10 min-h-screen flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#071B35]/88 backdrop-blur-md">
          <div className="p-5 border-b border-slate-200 dark:border-[#164A70]/70 flex items-center gap-3">
            <BrandLogo className="w-10 h-10 shrink-0" />
            <div className="min-w-0">
              <div className="text-base font-extrabold tracking-wider cyber-heading leading-tight truncate font-display">
                {t.brand.appTitle}
              </div>
              <div className="text-[11px] text-sky-700 dark:text-[#9CB8D0] truncate mt-0.5">
                {t.brand.tagline}
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-1">
            {navItems.map(({ id, label, Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium transition-all text-left ${
                    active
                      ? 'bg-[#1677FF]/15 text-sky-700 dark:text-[#00E5FF] border border-sky-500/40 dark:border-[#00BFFF]/60 shadow-[0_0_12px_rgba(0,191,255,0.16)]'
                      : 'text-slate-600 dark:text-[#9CB8D0] hover:bg-slate-100 dark:hover:bg-[#0A1930]/80 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Mobile Slide-Over Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#030914]/70 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-72 max-w-[85vw] h-full bg-white dark:bg-[#071B35] border-r border-slate-200 dark:border-[#164A70] flex flex-col z-10">
              <div className="p-4 border-b border-slate-200 dark:border-[#164A70]/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo className="w-8 h-8 shrink-0" />
                  <span className="text-sm font-extrabold tracking-wider truncate font-display cyber-heading">
                    {t.brand.appTitle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.common.close}
                  className="p-2 rounded-lg text-slate-500 dark:text-[#9CB8D0] hover:bg-slate-100 dark:hover:bg-[#0A1930]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-3 space-y-1">
                {navItems.map(({ id, label, Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setActiveTab(id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-medium text-left ${
                        active
                          ? 'bg-[#1677FF]/15 text-sky-700 dark:text-[#00E5FF] border border-[#00BFFF]/50'
                          : 'text-slate-700 dark:text-[#9CB8D0]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>
          </div>
        )}

        {/* Main Viewport */}
        <div className="flex-1 lg:pl-68 flex flex-col min-w-0">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#164A70] bg-white/90 dark:bg-[#071B35]/86 backdrop-blur-md px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation"
                className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-[#164A70] text-slate-700 dark:text-white"
              >
                <Menu className="w-4 h-4" />
              </button>
              <span className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] truncate">
                {activeNavLabel}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLanguageMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#0A1930] text-xs font-medium text-slate-800 dark:text-white hover:border-[#00BFFF] transition-colors whitespace-nowrap shrink-0"
                >
                  <Globe className="w-3.5 h-3.5 text-sky-600 dark:text-[#00BFFF]" />
                  <span>{activeLangMeta.nativeName}</span>
                </button>

                {languageMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setLanguageMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-[#164A70] bg-white dark:bg-[#0A1930] shadow-xl py-1.5 z-50 max-h-80 overflow-y-auto">
                      {SUPPORTED_LANGUAGES.map((lang) => (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between transition-colors ${
                            settings.language === lang.code
                              ? 'bg-[#00BFFF]/15 text-sky-700 dark:text-[#00E5FF] font-semibold'
                              : 'text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#071B35]'
                          }`}
                        >
                          <span>{lang.nativeName}</span>
                          <span className="text-slate-400 dark:text-[#9CB8D0] text-[11px]">
                            {lang.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold transition-all shadow-[0_0_14px_rgba(0,191,255,0.28)] whitespace-nowrap shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                {t.common.startInvestigation}
              </button>
            </div>
          </header>

          {/* Main Content Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardView
                history={history}
                t={t}
                onStartInvestigation={() => setActiveTab('message')}
                onSelectReport={(report) => setModalReport(report)}
                onNavigateModule={(tab) => setActiveTab(tab)}
              />
            )}

            {activeTab === 'message' && (
              <MessageAnalyzer
                t={t}
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'url' && (
              <UrlInvestigator
                t={t}
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'email' && (
              <EmailDetector
                t={t}
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'phone_upi' && (
              <PhoneUpiInvestigator
                t={t}
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'cyberguard' && (
              <CyberGuardChatView t={t} language={settings.language} />
            )}

            {activeTab === 'history' && (
              <HistoryView
                history={history}
                t={t}
                maskSensitivePreview={settings.maskSensitivePreview}
                onDeleteRecord={handleDeleteRecord}
                onClearAll={handleClearAllHistory}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'india_reporting' && <IndiaReportingView t={t} />}

            {activeTab === 'learning' && <LearningCenterView t={t} />}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                t={t}
                onUpdateSettings={handleUpdateSettings}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'about' && <AboutView t={t} />}
          </main>

          {/* Clean Footer */}
          <footer className="px-6 py-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs text-slate-500 dark:text-[#9CB8D0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span>
              {t.brand.appTitle} — {t.brand.tagline}
            </span>
            <span>Helpline 1930 · cybercrime.gov.in</span>
          </footer>
        </div>
      </div>

      {/* Report Inspection Modal from Dashboard */}
      {modalReport && (
        <div className="fixed inset-0 z-50 bg-[#030914]/75 backdrop-blur-xs overflow-y-auto p-4 sm:p-8 flex items-start justify-center">
          <div className="max-w-4xl w-full space-y-3 my-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setModalReport(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-[#0A1930] border border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] text-xs font-semibold text-slate-800 dark:text-white"
              >
                <X className="w-4 h-4" />
                {t.common.close}
              </button>
            </div>
            <InvestigationReportCard
              report={modalReport}
              t={t}
              onNotify={showNotification}
            />
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-lg border border-[#00BFFF]/50 bg-[#0A1930] text-[#8BE8FF] px-4 py-2.5 text-xs font-medium shadow-[0_0_18px_rgba(0,191,255,0.28)]"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
