import { useState } from 'react';
import { Globe, Loader2, Mail, MessageSquareWarning, Phone, RotateCcw, Search } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/types';
import type { InvestigationReport, LanguageCode } from '../types/investigation';
import { InvestigationReportCard } from './InvestigationReportCard';

interface AnalyzerSharedProps {
  t: TranslationDictionary;
  reportLanguage: LanguageCode;
  autoDetectInputLanguage: boolean;
  onReportGenerated: (report: InvestigationReport) => void;
  onNotify: (msg: string) => void;
}

const MESSAGE_SAMPLES = {
  englishScam:
    'URGENT: Your SBI YONO account KYC is expired and will be blocked in 2 hours. Update PAN immediately at http://sbi-kyc-update-alert.xyz/verify or call 9876500112.',
  kannadaScam:
    'ಅಭಿನಂದನೆಗಳು! ನೀವು ₹25,00,000 ಲಾಟರಿ ಗೆದ್ದಿದ್ದೀರಿ. ಹಣ ಪಡೆಯಲು ತಕ್ಷಣ ಈ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ UPI ಪಿನ್ ನಮೂದಿಸಿ: http://bit.ly/win-prize-kn',
  hindiScam:
    'प्रिय ग्राहक, आपका बिजली बिल अपडेट न होने के कारण आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत हेल्पलाइन 9811002233 पर कॉल करें और AnyDesk इंस्टॉल करें।',
  tamilScam:
    'வீட்டிலிருந்தே வேலை! தினமும் ₹3,000 முதல் ₹8,000 வரை சம்பாதிக்கலாம். உடனே Telegram-ல் சேர ₹500 பதிவு கட்டணம் செலுத்துங்கள்.',
  teluguScam:
    'మీ పార్సెల్ కస్టమ్స్ వద్ద నిలిపివేయబడింది. డెలివరీ కోసం వెంటనే ₹199 రుసుము చెల్లించండి: http://indiapost-track-fee.top/pay',
  safeNotice:
    'Your bank statement for A/C XX4821 for November has been sent to your registered email. For help, visit the official mobile app.',
};

export function MessageAnalyzer({
  t,
  reportLanguage,
  autoDetectInputLanguage,
  onReportGenerated,
  onNotify,
}: AnalyzerSharedProps) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InvestigationReport | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/investigate/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content,
          reportLanguage,
          autoDetectInputLanguage,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || t.common.errorGeneric);
      } else {
        setReport(data as InvestigationReport);
        onReportGenerated(data as InvestigationReport);
      }
    } catch {
      setError(t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <MessageSquareWarning className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t.messageAnalyzer.title}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t.messageAnalyzer.subtitle}
            </p>
          </div>
        </div>

        {/* Sample Cases */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t.messageAnalyzer.samplesLabel}
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['englishScam', t.messageAnalyzer.sampleLabels.englishScam],
                ['kannadaScam', t.messageAnalyzer.sampleLabels.kannadaScam],
                ['hindiScam', t.messageAnalyzer.sampleLabels.hindiScam],
                ['tamilScam', t.messageAnalyzer.sampleLabels.tamilScam],
                ['teluguScam', t.messageAnalyzer.sampleLabels.teluguScam],
                ['safeNotice', t.messageAnalyzer.sampleLabels.safeNotice],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  setContent(MESSAGE_SAMPLES[key]);
                  setError(null);
                }}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.messageAnalyzer.inputLabel}
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t.messageAnalyzer.inputPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#9CB8D0]/60 focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || content.trim().length < 4}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              {loading ? t.common.analyzing : t.common.analyze}
            </button>
            <button
              type="button"
              onClick={() => {
                setContent('');
                setReport(null);
                setError(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t.common.clear}
            </button>
          </div>
        </form>
      </div>

      {report && <InvestigationReportCard report={report} t={t} onNotify={onNotify} />}
    </div>
  );
}

export function UrlInvestigator({
  t,
  reportLanguage,
  autoDetectInputLanguage,
  onReportGenerated,
  onNotify,
}: AnalyzerSharedProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InvestigationReport | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/investigate/url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, reportLanguage, autoDetectInputLanguage }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || t.common.errorGeneric);
      } else {
        setReport(data as InvestigationReport);
        onReportGenerated(data as InvestigationReport);
      }
    } catch {
      setError(t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Globe className="w-6 h-6 text-sky-600 dark:text-[#00E5FF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t.urlInvestigator.title}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t.urlInvestigator.subtitle}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-[#00BFFF]/35 bg-[#00BFFF]/10 p-3.5 text-xs text-sky-900 dark:text-[#8BE8FF]">
          {t.urlInvestigator.httpsNotice}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUrl('https://sbi-kyc-verify-portal.xyz/login')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.urlInvestigator.samplePhishing}
          </button>
          <button
            type="button"
            onClick={() => setUrl('http://198.51.100.44/netbanking/auth')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.urlInvestigator.sampleIp}
          </button>
          <button
            type="button"
            onClick={() => setUrl('https://cybercrime.gov.in/')}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.urlInvestigator.sampleSafe}
          </button>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.urlInvestigator.urlLabel}
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={t.urlInvestigator.urlPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-3 text-sm font-mono text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#9CB8D0]/60 focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || url.trim().length < 4}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              {loading ? t.common.analyzing : t.common.analyze}
            </button>
            <button
              type="button"
              onClick={() => {
                setUrl('');
                setReport(null);
                setError(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t.common.clear}
            </button>
          </div>
        </form>
      </div>

      {report && <InvestigationReportCard report={report} t={t} onNotify={onNotify} />}
    </div>
  );
}

export function EmailDetector({
  t,
  reportLanguage,
  autoDetectInputLanguage,
  onReportGenerated,
  onNotify,
}: AnalyzerSharedProps) {
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [linksText, setLinksText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InvestigationReport | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderEmail.trim() && !subject.trim() && !body.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/investigate/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderEmail,
          subject,
          body,
          linksText,
          reportLanguage,
          autoDetectInputLanguage,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || t.common.errorGeneric);
      } else {
        setReport(data as InvestigationReport);
        onReportGenerated(data as InvestigationReport);
      }
    } catch {
      setError(t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Mail className="w-6 h-6 text-sky-600 dark:text-[#00BFFF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t.emailDetector.title}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t.emailDetector.subtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSenderEmail('hdfcbank-security-alert@gmail.com');
              setSubject('FINAL NOTICE: Your HDFC NetBanking Access Will Be Suspended Today');
              setBody(
                'Dear Customer, unusual activity was detected. Please reset your password and verify your OTP within 2 hours using the attached Verification_Form.html or link below to avoid permanent closure.'
              );
              setLinksText('http://hdfc-secure-login-check.top/reset');
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.emailDetector.samplePhishing}
          </button>
          <button
            type="button"
            onClick={() => {
              setSenderEmail('orders@amazon.in');
              setSubject('Your order #402-9918273 has shipped');
              setBody(
                'Your package is on its way and expected to arrive Thursday. You can view your order in the official Amazon app.'
              );
              setLinksText('');
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.emailDetector.sampleSafe}
          </button>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
                {t.emailDetector.senderLabel}
              </label>
              <input
                type="text"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder={t.emailDetector.senderPlaceholder}
                className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
                {t.emailDetector.subjectLabel}
              </label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.emailDetector.subjectPlaceholder}
                className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.emailDetector.bodyLabel}
            </label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder={t.emailDetector.bodyPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.emailDetector.linksLabel}
            </label>
            <input
              type="text"
              value={linksText}
              onChange={(e) => setLinksText(e.target.value)}
              placeholder={t.emailDetector.linksPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || (!senderEmail.trim() && !subject.trim() && !body.trim())}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              {loading ? t.common.analyzing : t.common.analyze}
            </button>
            <button
              type="button"
              onClick={() => {
                setSenderEmail('');
                setSubject('');
                setBody('');
                setLinksText('');
                setReport(null);
                setError(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t.common.clear}
            </button>
          </div>
        </form>
      </div>

      {report && <InvestigationReportCard report={report} t={t} onNotify={onNotify} />}
    </div>
  );
}

export function PhoneUpiInvestigator({
  t,
  reportLanguage,
  autoDetectInputLanguage,
  onReportGenerated,
  onNotify,
}: AnalyzerSharedProps) {
  const [input, setInput] = useState('');
  const [contextText, setContextText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InvestigationReport | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/investigate/phone-upi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input,
          contextText,
          reportLanguage,
          autoDetectInputLanguage,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || t.common.errorGeneric);
      } else {
        setReport(data as InvestigationReport);
        onReportGenerated(data as InvestigationReport);
      }
    } catch {
      setError(t.common.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/92 dark:bg-[#0A1930]/86 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <Phone className="w-6 h-6 text-sky-600 dark:text-[#00E5FF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t.phoneUpi.title}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t.phoneUpi.subtitle}
            </p>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-[#164A70] bg-slate-50 dark:bg-[#071B35]/70 p-3.5 text-xs text-slate-600 dark:text-[#9CB8D0]">
          {t.phoneUpi.patternNotice}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setInput('cashback-refund-helpdesk@okaxis');
              setContextText(
                'Buyer sent a ₹10,000 UPI collect request claiming I need to enter my UPI PIN to receive my OLX refund.'
              );
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.phoneUpi.sampleUpiScam}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('+91 9820011223');
              setContextText(
                'Caller said they are courier customer care and asked me to install AnyDesk and share bank OTP for redelivery.'
              );
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.phoneUpi.sampleFakeSupport}
          </button>
          <button
            type="button"
            onClick={() => {
              setInput('grocerymart@okicici');
              setContextText('Paid ₹420 at local grocery store checkout QR counter.');
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
          >
            {t.phoneUpi.sampleSafe}
          </button>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.phoneUpi.inputLabel}
            </label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.phoneUpi.inputPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-2.5 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700 dark:text-[#8BE8FF]">
              {t.phoneUpi.contextLabel}
            </label>
            <textarea
              rows={3}
              value={contextText}
              onChange={(e) => setContextText(e.target.value)}
              placeholder={t.phoneUpi.contextPlaceholder}
              className="w-full rounded-lg border border-slate-300 dark:border-[#164A70] bg-white dark:bg-[#030914]/90 px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00BFFF]"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || input.trim().length < 3}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              {loading ? t.common.analyzing : t.common.analyze}
            </button>
            <button
              type="button"
              onClick={() => {
                setInput('');
                setContextText('');
                setReport(null);
                setError(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t.common.clear}
            </button>
          </div>
        </form>
      </div>

      {report && <InvestigationReportCard report={report} t={t} onNotify={onNotify} />}
    </div>
  );
}
