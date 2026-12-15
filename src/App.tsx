import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Globe,
  History,
  Info,
  LayoutDashboard,
  LifeBuoy,
  Link2,
  Mail,
  Menu,
  MessageSquareWarning,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Phone,
  QrCode,
  Search,
  Settings,
  ShieldAlert,
  Sun,
  User,
  X,
} from 'lucide-react';
import { BinaryRainCanvas } from './components/BinaryRainCanvas';
import { BrandLogo } from './components/BrandLogo';
import { DashboardView } from './components/DashboardView';
import {
  EmailDetector,
  MessageAnalyzer,
  PhoneInvestigator,
  UrlInvestigator,
} from './components/AnalyzersView';
import { QrInvestigatorView } from './components/QrInvestigatorView';
import { CyberGuardChatView } from './components/CyberGuardChatView';
import { ThreatAnalyticsView } from './components/ThreatAnalyticsView';
import { HistoryView } from './components/HistoryView';
import { IndiaReportingView } from './components/IndiaReportingView';
import { LearningCenterView } from './components/LearningCenterView';
import { NotificationsView } from './components/NotificationsView';
import { SettingsView } from './components/SettingsView';
import { AboutView } from './components/AboutView';
import { HelpSupportView } from './components/HelpSupportView';
import { InvestigationReportCard } from './components/InvestigationReportCard';
import {
  SUPPORTED_LANGUAGES,
  translateCategory,
  translateRiskLevel,
} from './i18n';
import type {
  AppNotification,
  InvestigationReport,
  LanguageCode,
  SystemHealthStatus,
  UserSettings,
} from './types/investigation';
import {
  clearStoredHistory,
  loadHistory,
  loadSettings,
  saveHistory,
  saveSettings,
} from './utils/storage';
import { buildDemonstrationCases } from './utils/demoCases';

type ActiveTab =
  | 'dashboard'
  | 'message'
  | 'url'
  | 'email'
  | 'phone'
  | 'qr'
  | 'cyberguard'
  | 'analytics'
  | 'history'
  | 'learning'
  | 'india_reporting'
  | 'about'
  | 'notifications'
  | 'settings'
  | 'help';

export default function App() {
  const { t, i18n } = useTranslation();
  const [settings, setSettings] = useState<UserSettings>(() => loadSettings());
  const [history, setHistory] = useState<InvestigationReport[]>(() => loadHistory());
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [historySearchQuery, setHistorySearchQuery] = useState('');
  const [cyberGuardInitialPrompt, setCyberGuardInitialPrompt] = useState<string | null>(null);
  const [modalReport, setModalReport] = useState<InvestigationReport | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [systemHealth, setSystemHealth] = useState<SystemHealthStatus>({
    checked: false,
    backendOnline: false,
    aiConfigured: false,
    configuredProviders: [],
    openPhish: false,
    urlhaus: false,
    abuseIpDb: false,
    alienVaultOtx: false,
    virusTotal: false,
  });
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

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
    if (i18n.language !== settings.language) {
      void i18n.changeLanguage(settings.language);
    }
  }, [settings.theme, settings.language, i18n]);

  useEffect(() => {
    let active = true;
    const checkHealth = async () => {
      try {
        const resp = await fetch('/api/health');
        if (!resp.ok) throw new Error('Health endpoint error');
        const data = (await resp.json()) as {
          ok?: boolean;
          aiConfigured?: boolean;
          configuredProviders?: SystemHealthStatus['configuredProviders'];
          threatIntel?: {
            openPhish?: boolean;
            urlhaus?: boolean;
            abuseIpDb?: boolean;
            alienVaultOtx?: boolean;
            virusTotal?: boolean;
          };
        };
        if (!active) return;
        const aiConfigured = Boolean(data.aiConfigured);
        setSystemHealth({
          checked: true,
          backendOnline: Boolean(data.ok),
          aiConfigured,
          configuredProviders: Array.isArray(data.configuredProviders)
            ? data.configuredProviders
            : [],
          openPhish: Boolean(data.threatIntel?.openPhish),
          urlhaus: Boolean(data.threatIntel?.urlhaus),
          abuseIpDb: Boolean(data.threatIntel?.abuseIpDb),
          alienVaultOtx: Boolean(data.threatIntel?.alienVaultOtx),
          virusTotal: Boolean(data.threatIntel?.virusTotal),
        });
        const healthTitle = aiConfigured ? t('report.aiActive') : t('report.aiFallback');
        const healthMessage = aiConfigured
          ? t('notifications.healthOnlineMsg')
          : t('notifications.healthFallbackMsg');
        setNotifications((prev) => {
          const existingIdx = prev.findIndex((n) => n.id === 'sys-health-init');
          if (existingIdx !== -1) {
            return prev.map((n) =>
              n.id === 'sys-health-init'
                ? { ...n, title: healthTitle, message: healthMessage }
                : n
            );
          }
          return [
            {
              id: 'sys-health-init',
              title: healthTitle,
              message: healthMessage,
              severity: aiConfigured ? 'info' : 'warning',
              timestamp: new Date().toISOString(),
              read: aiConfigured,
            },
            ...prev,
          ];
        });
      } catch {
        if (!active) return;
        setSystemHealth({
          checked: true,
          backendOnline: false,
          aiConfigured: false,
          configuredProviders: [],
          openPhish: false,
          urlhaus: false,
          abuseIpDb: false,
          alienVaultOtx: false,
          virusTotal: false,
          error: t('notifications.backendUnreachable'),
        });
      }
    };
    void checkHealth();
    return () => {
      active = false;
    };
  }, [settings.language, t]);

  const showNotification = (msg: string) => {
    if (!settings.notificationsEnabled) return;
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleUpdateSettings = (next: UserSettings) => {
    if (i18n.language !== next.language) {
      void i18n.changeLanguage(next.language);
    }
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
    if (
      report.riskClassification === 'HIGH RISK' ||
      report.riskClassification === 'CRITICAL' ||
      report.riskClassification === 'SUSPICIOUS'
    ) {
      const severity =
        report.riskClassification === 'CRITICAL' || report.riskClassification === 'HIGH RISK'
          ? 'critical'
          : 'warning';
      const localizedRisk = translateRiskLevel(t, report.riskClassification);
      const localizedCat = translateCategory(t, report.scamCategory);
      setNotifications((prev) => [
        {
          id: `alert-${report.id}`,
          title: `${localizedRisk} (${report.riskScore}/100) — ${localizedCat}`,
          message: report.inputSummary,
          severity,
          timestamp: report.timestamp,
          read: false,
          reportId: report.id,
        },
        ...prev,
      ]);
      if (report.riskClassification === 'HIGH RISK' || report.riskClassification === 'CRITICAL') {
        showNotification(`${localizedRisk}: ${report.riskScore}/100`);
      }
    }
  };

  const handleLoadDemoCases = () => {
    const demoCases = buildDemonstrationCases(effectiveReportLanguage);
    setHistory(demoCases);
    if (settings.saveHistoryLocally) {
      saveHistory(demoCases);
    }
    showNotification(t('dashboard.demoDataBadge'));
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

  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const navSections: Array<{
    sectionLabel: string;
    items: Array<{
      id: ActiveTab;
      label: string;
      Icon: typeof LayoutDashboard;
      badge?: number;
    }>;
  }> = [
    {
      sectionLabel: t('navSections.overview'),
      items: [{ id: 'dashboard', label: t('nav.dashboard'), Icon: LayoutDashboard }],
    },
    {
      sectionLabel: t('navSections.investigation'),
      items: [
        { id: 'message', label: t('nav.messageAnalyzer'), Icon: MessageSquareWarning },
        { id: 'url', label: t('nav.urlInvestigator'), Icon: Link2 },
        { id: 'email', label: t('nav.emailDetector'), Icon: Mail },
        { id: 'phone', label: t('nav.phoneInvestigator'), Icon: Phone },
        { id: 'qr', label: t('nav.qrInvestigator'), Icon: QrCode },
      ],
    },
    {
      sectionLabel: t('navSections.intelligence'),
      items: [
        { id: 'cyberguard', label: t('nav.cyberGuard'), Icon: Bot },
        { id: 'analytics', label: t('nav.threatAnalytics'), Icon: BarChart3 },
        { id: 'history', label: t('nav.history'), Icon: History },
      ],
    },
    {
      sectionLabel: t('navSections.resources'),
      items: [
        { id: 'learning', label: t('nav.learningCenter'), Icon: BookOpen },
        { id: 'india_reporting', label: t('nav.indiaReporting'), Icon: ShieldAlert },
        { id: 'about', label: t('nav.about'), Icon: Info },
      ],
    },
    {
      sectionLabel: t('navSections.system'),
      items: [
        {
          id: 'notifications',
          label: t('nav.notifications'),
          Icon: Bell,
          badge: unreadNotifications > 0 ? unreadNotifications : undefined,
        },
        { id: 'settings', label: t('nav.settings'), Icon: Settings },
        { id: 'help', label: t('nav.helpSupport'), Icon: LifeBuoy },
      ],
    },
  ];

  const flatNavItems = navSections.flatMap((s) => s.items);
  const activeNavLabel = flatNavItems.find((n) => n.id === activeTab)?.label || t('nav.dashboard');
  const activeLangMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === settings.language) || SUPPORTED_LANGUAGES[0];

  const handleGlobalSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHistorySearchQuery(globalSearch.trim());
    setActiveTab('history');
  };

  return (
    <div className="min-h-screen relative text-slate-900 dark:text-white">
      <BinaryRainCanvas
        speed={settings.binaryRainSpeed}
        intensity={settings.binaryRainIntensity}
        glow={settings.binaryRainGlow}
        theme={settings.theme}
      />

      <div className="relative z-10 min-h-screen flex">
        {/* Desktop Collapsible Sidebar */}
        <aside
          className={`hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#071B35]/70 backdrop-blur-md transition-all duration-200 z-20 ${
            sidebarCollapsed ? 'lg:w-20' : 'lg:w-68'
          }`}
        >
          <div
            className={`p-4 border-b border-slate-200 dark:border-[#164A70]/70 flex items-center ${
              sidebarCollapsed ? 'justify-center flex-col gap-2' : 'justify-between gap-2'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo className="w-9 h-9 shrink-0" />
              {!sidebarCollapsed && (
                <div className="min-w-0">
                  <div className="text-sm font-extrabold tracking-wider cyber-heading leading-tight truncate font-display">
                    {t('brand.appTitle')}
                  </div>
                  <div className="text-[10px] text-sky-700 dark:text-[#9CB8D0] truncate mt-0.5">
                    {t('brand.tagline')}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label={sidebarCollapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-[#164A70] text-slate-500 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors shrink-0"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3 space-y-4">
            {navSections.map((section) => (
              <div key={section.sectionLabel} className="space-y-1">
                {!sidebarCollapsed && (
                  <div className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-[#9CB8D0]/70">
                    {section.sectionLabel}
                  </div>
                )}
                {section.items.map(({ id, label, Icon, badge }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      title={sidebarCollapsed ? label : undefined}
                      onClick={() => setActiveTab(id)}
                      className={`w-full flex items-center ${
                        sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'
                      } py-2 rounded-lg text-xs font-medium transition-all text-left relative ${
                        active
                          ? 'bg-[#1677FF]/18 text-sky-700 dark:text-[#00E5FF] border border-sky-500/40 dark:border-[#00BFFF]/65 shadow-[0_0_12px_rgba(0,191,255,0.18)]'
                          : 'text-slate-600 dark:text-[#9CB8D0] hover:bg-slate-100/80 dark:hover:bg-[#0A1930]/75 hover:text-slate-900 dark:hover:text-white border border-transparent'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 shrink-0" />
                        {!sidebarCollapsed && <span className="truncate">{label}</span>}
                      </span>
                      {!sidebarCollapsed && badge !== undefined && (
                        <span className="px-1.5 py-0.5 rounded-full bg-[#1677FF] text-white text-[10px] font-mono tabular-nums">
                          {badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>

        {/* Mobile Slide-Over Sidebar */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-[#030914]/75 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-72 max-w-[85vw] h-full bg-white dark:bg-[#071B35]/95 border-r border-slate-200 dark:border-[#164A70] flex flex-col z-10">
              <div className="p-4 border-b border-slate-200 dark:border-[#164A70]/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <BrandLogo className="w-8 h-8 shrink-0" />
                  <span className="text-sm font-extrabold tracking-wider truncate font-display cyber-heading">
                    {t('brand.appTitle')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t('common.close')}
                  className="p-2 rounded-lg text-slate-500 dark:text-[#9CB8D0] hover:bg-slate-100 dark:hover:bg-[#0A1930]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto p-3 space-y-4">
                {navSections.map((section) => (
                  <div key={section.sectionLabel} className="space-y-1">
                    <div className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-[#9CB8D0]/70">
                      {section.sectionLabel}
                    </div>
                    {section.items.map(({ id, label, Icon, badge }) => {
                      const active = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            setActiveTab(id);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left ${
                            active
                              ? 'bg-[#1677FF]/18 text-sky-700 dark:text-[#00E5FF] border border-[#00BFFF]/55'
                              : 'text-slate-700 dark:text-[#9CB8D0]'
                          }`}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{label}</span>
                          </span>
                          {badge !== undefined && (
                            <span className="px-1.5 py-0.5 rounded-full bg-[#1677FF] text-white text-[10px] font-mono">
                              {badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </nav>
            </aside>
          </div>
        )}

        {/* Main Viewport */}
        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${
            sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-68'
          }`}
        >
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#071B35]/68 backdrop-blur-md px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label={t('nav.openNavigation')}
                className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-[#164A70] text-slate-700 dark:text-white"
              >
                <Menu className="w-4 h-4" />
              </button>
              <span className="text-sm font-semibold text-slate-900 dark:text-[#8BE8FF] truncate">
                {activeNavLabel}
              </span>

              <form onSubmit={handleGlobalSearchSubmit} className="hidden md:flex items-center relative ml-2">
                <Search className="w-3.5 h-3.5 text-slate-400 dark:text-[#9CB8D0] absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder={t('common.searchPlaceholder')}
                  className="pl-8 pr-3 py-1.5 w-60 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/80 dark:bg-[#030914]/75 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#9CB8D0]/65 focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
                />
              </form>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Language Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setLanguageMenuOpen((o) => !o);
                    setProfileMenuOpen(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/85 dark:bg-[#0A1930]/85 text-xs font-medium text-slate-800 dark:text-white hover:border-[#00BFFF] transition-colors whitespace-nowrap shrink-0"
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

              {/* Notifications Shortcut */}
              <button
                type="button"
                onClick={() => setActiveTab('notifications')}
                aria-label={t('nav.notifications')}
                className="relative p-2 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/85 dark:bg-[#0A1930]/85 text-slate-700 dark:text-[#8BE8FF] hover:border-[#00BFFF] transition-colors shrink-0"
              >
                <Bell className="w-3.5 h-3.5" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1677FF] text-white text-[10px] font-mono flex items-center justify-center">
                    {unreadNotifications > 9 ? '9+' : unreadNotifications}
                  </span>
                )}
              </button>

              {/* Settings Shortcut */}
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                aria-label={t('nav.settings')}
                className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/85 dark:bg-[#0A1930]/85 text-slate-700 dark:text-[#8BE8FF] hover:border-[#00BFFF] transition-colors shrink-0"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>

              {/* Analyst Workspace Profile Popover */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen((o) => !o);
                    setLanguageMenuOpen(false);
                  }}
                  aria-label={t('nav.analystProfileLabel')}
                  className="p-2 rounded-lg border border-slate-300 dark:border-[#164A70] bg-white/85 dark:bg-[#0A1930]/85 text-slate-700 dark:text-[#00E5FF] hover:border-[#00BFFF] transition-colors shrink-0"
                >
                  <User className="w-3.5 h-3.5" />
                </button>

                {profileMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setProfileMenuOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-60 rounded-xl border border-slate-200 dark:border-[#164A70] bg-white dark:bg-[#0A1930] shadow-xl p-3.5 z-50 space-y-3 text-xs">
                      <div className="border-b border-slate-200 dark:border-[#164A70]/60 pb-2.5">
                        <div className="font-bold text-slate-900 dark:text-white">
                          {t('nav.analystWorkspace')}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-[#9CB8D0] mt-0.5">
                          {t('nav.localSessionStatus', { count: history.length })}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          handleUpdateSettings({
                            ...settings,
                            theme: settings.theme === 'dark' ? 'light' : 'dark',
                          });
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 rounded-lg border border-slate-200 dark:border-[#164A70] hover:border-[#00BFFF] text-slate-700 dark:text-[#8BE8FF]"
                      >
                        <span>{t('settings.themeLabel')}</span>
                        {settings.theme === 'dark' ? (
                          <Moon className="w-3.5 h-3.5 text-[#00E5FF]" />
                        ) : (
                          <Sun className="w-3.5 h-3.5 text-amber-500" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          setActiveTab('help');
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#071B35] text-slate-700 dark:text-[#9CB8D0]"
                      >
                        {t('nav.helpSupport')}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </header>

          {/* Main Content Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {activeTab === 'dashboard' && (
              <DashboardView
                history={history}
                systemHealth={systemHealth}
                saveHistoryLocally={settings.saveHistoryLocally}
                onStartInvestigation={() => setActiveTab('message')}
                onViewThreatReports={() => setActiveTab('analytics')}
                onSelectReport={(report) => setModalReport(report)}
                onNavigateModule={(tab) => setActiveTab(tab)}
                onLaunchCyberGuardPrompt={(prompt) => {
                  setCyberGuardInitialPrompt(prompt);
                  setActiveTab('cyberguard');
                }}
                onLoadDemoCases={handleLoadDemoCases}
              />
            )}

            {activeTab === 'message' && (
              <MessageAnalyzer
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'url' && (
              <UrlInvestigator
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'email' && (
              <EmailDetector
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'phone' && (
              <PhoneInvestigator
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'qr' && (
              <QrInvestigatorView
                reportLanguage={effectiveReportLanguage}
                autoDetectInputLanguage={settings.autoDetectInputLanguage}
                onReportGenerated={handleReportGenerated}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'cyberguard' && (
              <CyberGuardChatView
                language={settings.language}
                initialPrompt={cyberGuardInitialPrompt}
                onConsumedInitialPrompt={() => setCyberGuardInitialPrompt(null)}
              />
            )}

            {activeTab === 'analytics' && (
              <ThreatAnalyticsView
                history={history}
                onStartInvestigation={() => setActiveTab('message')}
              />
            )}

            {activeTab === 'history' && (
              <HistoryView
                history={history}
                maskSensitivePreview={settings.maskSensitivePreview}
                initialSearch={historySearchQuery}
                onDeleteRecord={handleDeleteRecord}
                onClearAll={handleClearAllHistory}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'india_reporting' && <IndiaReportingView />}

            {activeTab === 'learning' && <LearningCenterView />}

            {activeTab === 'notifications' && (
              <NotificationsView
                notifications={notifications}
                history={history}
                onMarkAllRead={() =>
                  setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                }
                onDismiss={(id) =>
                  setNotifications((prev) => prev.filter((n) => n.id !== id))
                }
                onClearAll={() => setNotifications([])}
                onInspectReport={(report) => setModalReport(report)}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onNotify={showNotification}
              />
            )}

            {activeTab === 'about' && <AboutView />}

            {activeTab === 'help' && (
              <HelpSupportView
                systemHealth={systemHealth}
                onNavigateReporting={() => setActiveTab('india_reporting')}
              />
            )}
          </main>

          {/* Clean Footer */}
          <footer className="px-6 py-4 border-t border-slate-200 dark:border-[#164A70]/70 text-xs text-slate-500 dark:text-[#9CB8D0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <span>
              {t('brand.appTitle')} — {t('brand.tagline')}
            </span>
            <span>{t('nav.footerHelpline')}</span>
          </footer>
        </div>
      </div>

      {/* Report Inspection Modal from Dashboard / Notifications */}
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
                {t('common.close')}
              </button>
            </div>
            <InvestigationReportCard report={modalReport} onNotify={showNotification} />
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
