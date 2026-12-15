import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import jsQR from 'jsqr';
import {
  AlertCircle,
  Camera,
  Check,
  Copy,
  ImageUp,
  Loader2,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
  VideoOff,
} from 'lucide-react';
import { translateQrContentType } from '../i18n';
import type { InvestigationReport, LanguageCode, QrContentType } from '../types/investigation';
import { InvestigationReportCard } from './InvestigationReportCard';

interface QrInvestigatorViewProps {
  reportLanguage: LanguageCode;
  autoDetectInputLanguage: boolean;
  onReportGenerated: (report: InvestigationReport) => void;
  onNotify: (msg: string) => void;
}

const SAMPLE_QR_PAYLOADS = {
  phishingUrl: 'https://sbi-kyc-verify-portal.xyz/login?ref=qr_alert',
  paymentUri:
    'upi://pay?pa=cashback-refund-desk@okaxis&pn=Instant%20Refund%20Support&am=9500&cu=INR&tn=Verify%20to%20receive%20cashback',
  openWifi: 'WIFI:T:nopass;S:Free_Bank_KYC_WiFi;;',
  officialUrl: 'https://cybercrime.gov.in/',
};

function previewClientQrType(raw: string): QrContentType {
  const val = raw.trim();
  if (/^upi:\/\/pay/i.test(val) || /^upi:\/\//i.test(val)) return 'UPI Payment URI';
  if (/^(https?:\/\/|www\.)/i.test(val)) {
    return /(\/pay\b|\/checkout|\/invoice|\/upi|payment|razorpay|cashfree|paytm|phonepe|gpay|paypal)/i.test(
      val
    )
      ? 'Payment Link'
      : 'URL';
  }
  if (/^(bitcoin:|ethereum:|solana:|litecoin:)/i.test(val)) return 'Payment Link';
  if (/^WIFI:/i.test(val)) return 'Wi-Fi Credentials';
  if (/^(BEGIN:VCARD|MECARD:)/i.test(val)) return 'Contact Details';
  if (/^(tel:|mailto:|sms:|smsto:|geo:)/i.test(val)) return 'Communication Action';
  return 'Plain Text';
}

function decodeQrFromImageElement(img: HTMLImageElement): string | null {
  const naturalW = img.naturalWidth || img.width;
  const naturalH = img.naturalHeight || img.height;
  if (!naturalW || !naturalH) return null;

  const targetSizes = [Math.min(1200, Math.max(naturalW, naturalH)), 800, 480];

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  for (const maxDim of targetSizes) {
    const scale = Math.min(1, maxDim / Math.max(naturalW, naturalH));
    const width = Math.max(64, Math.round(naturalW * scale));
    const height = Math.max(64, Math.round(naturalH * scale));
    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    const imageData = ctx.getImageData(0, 0, width, height);
    const decoded = jsQR(imageData.data, width, height, {
      inversionAttempts: 'attemptBoth',
    });
    if (decoded?.data) {
      return decoded.data;
    }
  }

  return null;
}

export function QrInvestigatorView({
  reportLanguage,
  autoDetectInputLanguage,
  onReportGenerated,
  onNotify,
}: QrInvestigatorViewProps) {
  const { t } = useTranslation();
  const [inputMode, setInputMode] = useState<'upload' | 'camera'>('upload');
  const [decodedContent, setDecodedContent] = useState('');
  const [sourceMethod, setSourceMethod] = useState<'upload' | 'camera' | 'sample'>('upload');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [decoding, setDecoding] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [copiedDecoded, setCopiedDecoded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<InvestigationReport | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const scanCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleImageFile = async (file: File) => {
    const validMime = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type);
    const validExt = /\.(png|jpe?g|webp)$/i.test(file.name);
    if (!validMime && !validExt) {
      setError(t('qrInvestigator.dropzoneHint'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError(t('qrInvestigator.imageSizeError'));
      return;
    }

    setDecoding(true);
    setError(null);
    setReport(null);

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    setFileName(file.name);

    try {
      const img = new Image();
      img.src = objectUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Image load error'));
      });

      const result = decodeQrFromImageElement(img);
      if (!result) {
        setDecodedContent('');
        setError(t('qrInvestigator.decodeFailed'));
      } else {
        setDecodedContent(result);
        setSourceMethod('upload');
      }
    } catch {
      setDecodedContent('');
      setError(t('qrInvestigator.decodeFailed'));
    } finally {
      setDecoding(false);
    }
  };

  const scanCameraFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video || !streamRef.current) return;

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && video.videoWidth > 0) {
      let canvas = scanCanvasRef.current;
      if (!canvas) {
        canvas = document.createElement('canvas');
        scanCanvasRef.current = canvas;
      }
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(frame.data, canvas.width, canvas.height, {
          inversionAttempts: 'dontInvert',
        });
        if (code?.data) {
          setDecodedContent(code.data);
          setSourceMethod('camera');
          setError(null);
          stopCamera();
          onNotify(
            `${t('qrInvestigator.detectedTypeLabel')}: ${translateQrContentType(t, previewClientQrType(code.data))}`
          );
          return;
        }
      }
    }
    rafRef.current = requestAnimationFrame(scanCameraFrame);
  }, [onNotify, stopCamera, t]);

  const startCamera = async () => {
    setError(null);
    setReport(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError(t('qrInvestigator.cameraUnavailable'));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play().catch(() => undefined);
        }
        rafRef.current = requestAnimationFrame(scanCameraFrame);
      });
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
        setError(t('qrInvestigator.cameraPermissionDenied'));
      } else {
        setError(t('qrInvestigator.cameraUnavailable'));
      }
      stopCamera();
    }
  };

  const handleCopyDecoded = async () => {
    if (!decodedContent) return;
    try {
      await navigator.clipboard.writeText(decodedContent);
      setCopiedDecoded(true);
      onNotify(t('qrInvestigator.copiedDecoded'));
      setTimeout(() => setCopiedDecoded(false), 2000);
    } catch {
      onNotify(t('common.errorGeneric'));
    }
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decodedContent.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/investigate/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          decodedContent,
          sourceMethod,
          reportLanguage,
          autoDetectInputLanguage,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || t('common.errorGeneric'));
      } else {
        setReport(data as InvestigationReport);
        onReportGenerated(data as InvestigationReport);
      }
    } catch {
      setError(t('common.errorGeneric'));
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    stopCamera();
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setFileName(null);
    setDecodedContent('');
    setError(null);
    setReport(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const loadSamplePayload = (payload: string) => {
    stopCamera();
    setDecodedContent(payload);
    setSourceMethod('sample');
    setError(null);
    setReport(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-white/88 dark:bg-[#0A1930]/65 backdrop-blur-md p-6 space-y-5 shadow-[0_0_24px_rgba(0,191,255,0.08)]">
        <div className="flex items-start gap-3">
          <QrCode className="w-6 h-6 text-sky-600 dark:text-[#00E5FF] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-xl font-bold cyber-heading">{t('qrInvestigator.title')}</h2>
            <p className="text-sm text-slate-600 dark:text-[#9CB8D0] mt-0.5">
              {t('qrInvestigator.subtitle')}
            </p>
          </div>
        </div>

        {/* Non-execution safety banner */}
        <div className="rounded-lg border border-[#00BFFF]/35 bg-[#00BFFF]/10 p-3.5 text-xs text-sky-900 dark:text-[#8BE8FF] flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#00E5FF] shrink-0 mt-0.5" />
          <span>{t('qrInvestigator.safetyNotice')}</span>
        </div>

        {/* Capture Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              stopCamera();
              setInputMode('upload');
              setError(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all border ${
              inputMode === 'upload'
                ? 'bg-[#1677FF] text-white border-[#00BFFF] shadow-[0_0_14px_rgba(0,191,255,0.28)]'
                : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF]'
            }`}
          >
            <ImageUp className="w-4 h-4" />
            {t('qrInvestigator.uploadTab')}
          </button>
          <button
            type="button"
            onClick={() => {
              setInputMode('camera');
              setError(null);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all border ${
              inputMode === 'camera'
                ? 'bg-[#1677FF] text-white border-[#00BFFF] shadow-[0_0_14px_rgba(0,191,255,0.28)]'
                : 'border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF]'
            }`}
          >
            <Camera className="w-4 h-4" />
            {t('qrInvestigator.cameraTab')}
          </button>
        </div>

        {/* Upload Dropzone or Camera Viewport */}
        {inputMode === 'upload' ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              const file = e.dataTransfer.files?.[0];
              if (file) void handleImageFile(file);
            }}
            className={`rounded-xl border-2 border-dashed p-6 transition-all flex flex-col sm:flex-row items-center justify-between gap-4 ${
              dragActive
                ? 'border-[#00E5FF] bg-[#00BFFF]/12'
                : 'border-slate-300 dark:border-[#164A70] bg-slate-50/70 dark:bg-[#030914]/60'
            }`}
          >
            <div className="flex items-center gap-4">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt={t('qrInvestigator.previewAlt')}
                  className="w-20 h-20 rounded-lg object-contain bg-white border border-slate-200 dark:border-[#164A70] p-1 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-xl bg-[#00BFFF]/12 border border-[#00BFFF]/35 flex items-center justify-center shrink-0">
                  <QrCode className="w-8 h-8 text-sky-600 dark:text-[#00E5FF]" />
                </div>
              )}
              <div className="space-y-1">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {fileName || t('qrInvestigator.dropzoneTitle')}
                </div>
                <p className="text-xs text-slate-500 dark:text-[#9CB8D0]">
                  {decoding ? t('qrInvestigator.decodingImage') : t('qrInvestigator.dropzoneHint')}
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleImageFile(file);
                }}
              />
              <button
                type="button"
                disabled={decoding}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#00BFFF]/60 bg-[#00BFFF]/15 hover:bg-[#00BFFF]/25 text-sky-800 dark:text-[#8BE8FF] text-xs font-semibold transition-colors"
              >
                {decoding ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <ImageUp className="w-4 h-4" />
                )}
                {t('qrInvestigator.selectFile')}
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-slate-200 dark:border-[#164A70] bg-slate-50/75 dark:bg-[#030914]/75 p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-slate-600 dark:text-[#9CB8D0]">
                {t('qrInvestigator.cameraHint')}
              </p>
              {!cameraActive ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] text-white text-xs font-semibold shadow-[0_0_14px_rgba(0,191,255,0.28)] shrink-0"
                >
                  <Camera className="w-4 h-4" />
                  {t('qrInvestigator.startCamera')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopCamera}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300 text-xs font-semibold shrink-0"
                >
                  <VideoOff className="w-4 h-4" />
                  {t('qrInvestigator.stopCamera')}
                </button>
              )}
            </div>

            {cameraActive && (
              <div className="relative mx-auto max-w-md rounded-xl overflow-hidden border border-[#00BFFF]/60 bg-black aspect-video flex items-center justify-center">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  autoPlay
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-6 border-2 border-[#00E5FF]/80 rounded-lg shadow-[0_0_18px_rgba(0,229,255,0.35)]" />
              </div>
            )}
          </div>
        )}

        {/* Safe Built-in Sample QR Payloads */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-slate-500 dark:text-[#9CB8D0]">
            {t('qrInvestigator.samplesLabel')}
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => loadSamplePayload(SAMPLE_QR_PAYLOADS.phishingUrl)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
            >
              {t('qrInvestigator.samplePhishingUrl')}
            </button>
            <button
              type="button"
              onClick={() => loadSamplePayload(SAMPLE_QR_PAYLOADS.paymentUri)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
            >
              {t('qrInvestigator.samplePaymentUri')}
            </button>
            <button
              type="button"
              onClick={() => loadSamplePayload(SAMPLE_QR_PAYLOADS.openWifi)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
            >
              {t('qrInvestigator.sampleWifi')}
            </button>
            <button
              type="button"
              onClick={() => loadSamplePayload(SAMPLE_QR_PAYLOADS.officialUrl)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:text-sky-700 dark:hover:text-[#00E5FF] transition-colors"
            >
              {t('qrInvestigator.sampleOfficialUrl')}
            </button>
          </div>
        </div>

        {/* Plain-Text Decoded Preview + Submit Form */}
        <form onSubmit={handleAnalyze} className="space-y-4">
          {decodedContent && (
            <div className="rounded-xl border border-[#164A70] bg-slate-50 dark:bg-[#030914]/90 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-[#8BE8FF]">
                    {t('qrInvestigator.decodedContentLabel')}
                  </span>
                  <span className="px-2 py-0.5 rounded border border-[#00BFFF]/45 bg-[#00BFFF]/12 font-mono text-[11px] text-sky-700 dark:text-[#00E5FF]">
                    {translateQrContentType(t, previewClientQrType(decodedContent))}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyDecoded}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#164A70] hover:border-[#00BFFF] text-xs font-medium text-slate-700 dark:text-white transition-colors"
                >
                  {copiedDecoded ? (
                    <Check className="w-3.5 h-3.5 text-[#00E5FF]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedDecoded
                    ? t('qrInvestigator.copiedDecoded')
                    : t('qrInvestigator.copyDecoded')}
                </button>
              </div>

              {/* Strictly plain text — never an active clickable link or payment URI */}
              <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-slate-900 dark:text-white bg-white dark:bg-[#071B35]/70 rounded-lg p-3 border border-slate-200 dark:border-[#164A70]/70 select-all">
                {decodedContent}
              </pre>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-700 dark:text-rose-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={loading || !decodedContent.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1677FF] hover:bg-[#0095E8] disabled:opacity-50 text-white text-sm font-semibold transition-all shadow-[0_0_16px_rgba(0,191,255,0.28)]"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              {loading ? t('common.analyzing') : t('qrInvestigator.analyzeQr')}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-[#164A70] text-slate-700 dark:text-[#9CB8D0] hover:border-[#00BFFF] hover:bg-slate-100 dark:hover:bg-[#071B35] text-sm font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              {t('common.clear')}
            </button>
          </div>
        </form>
      </div>

      {report && <InvestigationReportCard report={report} onNotify={onNotify} />}
    </div>
  );
}
