import type { TFunction } from 'i18next';
import { jsPDF } from 'jspdf';
import i18n, {
  SUPPORTED_LANGUAGES,
  formatLocalizedDate,
  normalizeLanguageCode,
  translateCategory,
  translateConfidence,
  translateQrContentType,
  translateRiskLevel,
} from '../i18n';
import type { InvestigationReport, LanguageCode } from '../types/investigation';

const FONT_DISPLAY =
  '"Plus Jakarta Sans", "Noto Sans Kannada", "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Bengali", sans-serif';
const FONT_BODY =
  '"DM Sans", "Noto Sans Kannada", "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Malayalam", "Noto Sans Bengali", sans-serif';

export function formatReportAsText(
  report: InvestigationReport,
  t: TFunction = i18n.t.bind(i18n),
  lang?: string
): string {
  const effectiveLang = lang || i18n.language;
  const lines: string[] = [
    `${t('brand.appTitle')} — ${t('report.reportTitle')}`,
    `${t('report.investigationId')}: ${report.id}`,
    `${t('report.dateTime')}: ${formatLocalizedDate(report.timestamp, effectiveLang)}`,
    `${t('common.riskScore')}: ${report.riskScore}/100 (${translateRiskLevel(t, report.riskClassification)})`,
    `${t('common.scamCategory')}: ${translateCategory(t, report.scamCategory)}`,
    `${t('common.confidence')}: ${translateConfidence(t, report.confidenceLevel)}`,
    `${t('common.detectedLanguage')}: ${report.detectedLanguage}`,
    ...(report.qrDetails
      ? [
          `${t('qrInvestigator.detectedTypeLabel')}: ${translateQrContentType(t, report.qrDetails.contentType)}`,
          `${t('qrInvestigator.decodedContentLabel')}: ${report.qrDetails.decodedContent}`,
        ]
      : []),
    '',
    `--- ${t('report.explanation')} ---`,
    report.explanation,
    '',
    `--- ${t('report.warningSigns')} ---`,
    ...report.warningSigns.map((w) => `• ${w}`),
    '',
    `--- ${t('report.recommendedActions')} ---`,
    ...report.recommendedActions.map((a) => `• ${a}`),
    '',
    `--- ${t('report.limitationsTitle')} ---`,
    report.limitations,
  ];
  return lines.join('\n');
}

export function downloadJson(
  data: unknown,
  filename: string,
  reportLanguage?: LanguageCode
): void {
  const appLanguage = normalizeLanguageCode(i18n.language);
  const langMeta =
    SUPPORTED_LANGUAGES.find((l) => l.code === appLanguage) || SUPPORTED_LANGUAGES[0];

  const inferredReportLang =
    reportLanguage ||
    (!Array.isArray(data) && data && typeof data === 'object' && 'reportLanguage' in data
      ? normalizeLanguageCode(String((data as { reportLanguage?: string }).reportLanguage))
      : appLanguage);

  const exportMetadata = {
    exportedAt: new Date().toISOString(),
    appLanguage,
    reportLanguage: inferredReportLang,
    languageName: `${langMeta.nativeName} (${langMeta.name})`,
  };

  const payload = Array.isArray(data)
    ? { exportMetadata, records: data }
    : data && typeof data === 'object'
      ? { exportMetadata, ...(data as Record<string, unknown>) }
      : data;

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Generates a PDF investigation report.
 * Uses an offscreen high-DPI HTML5 canvas page renderer with full 6-script Noto Sans
 * coverage so all 10 supported languages render cleanly without glyph clipping.
 */
export function downloadPdfReport(
  report: InvestigationReport,
  t: TFunction = i18n.t.bind(i18n),
  lang?: string
): void {
  const effectiveLang = lang || i18n.language;
  const formattedDate = formatLocalizedDate(report.timestamp, effectiveLang);
  const canvas = document.createElement('canvas');
  const pageWidthPx = 1240;
  const pageHeightPx = 1754;
  canvas.width = pageWidthPx;
  canvas.height = pageHeightPx;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    doc.text(formatReportAsText(report, t, effectiveLang), 40, 40, { maxWidth: 515 });
    doc.save(`${report.id}-report.pdf`);
    return;
  }

  const drawWrapped = (
    text: string,
    x: number,
    startY: number,
    maxWidth: number,
    lineHeight: number
  ): number => {
    const words = text.split(/\s+/);
    let line = '';
    let y = startY;
    for (const word of words) {
      const testLine = line ? `${line} ${word}` : word;
      if (ctx.measureText(testLine).width > maxWidth && line) {
        ctx.fillText(line, x, y);
        line = word;
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  };

  // White print-ready background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, pageWidthPx, pageHeightPx);

  // Header band
  ctx.fillStyle = '#030914';
  ctx.fillRect(0, 0, pageWidthPx, 170);

  ctx.fillStyle = '#00BFFF';
  ctx.font = `bold 34px ${FONT_DISPLAY}`;
  ctx.fillText(t('brand.appTitle'), 64, 70);

  ctx.fillStyle = '#9CB8D0';
  ctx.font = `500 22px ${FONT_BODY}`;
  ctx.fillText(
    `${t('report.reportTitle')}  ·  ${report.id}  ·  ${formattedDate}`,
    64,
    118
  );

  // Summary metrics bar
  let y = 225;
  ctx.fillStyle = '#030914';
  ctx.font = `bold 28px ${FONT_DISPLAY}`;
  ctx.fillText(
    `${t('common.riskScore')}: ${report.riskScore}/100  —  ${translateRiskLevel(t, report.riskClassification)}`,
    64,
    y
  );
  y += 42;

  ctx.fillStyle = '#334155';
  ctx.font = `500 21px ${FONT_BODY}`;
  y = drawWrapped(
    `${t('common.scamCategory')}: ${translateCategory(t, report.scamCategory)}   |   ${t('common.confidence')}: ${translateConfidence(t, report.confidenceLevel)}   |   ${t('common.detectedLanguage')}: ${report.detectedLanguage}`,
    64,
    y,
    pageWidthPx - 128,
    28
  );
  y += 20;

  ctx.strokeStyle = '#164A70';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, y);
  ctx.lineTo(pageWidthPx - 64, y);
  ctx.stroke();
  y += 44;

  const drawSection = (heading: string, items: string[]) => {
    if (y > pageHeightPx - 150) return;
    ctx.fillStyle = '#1677FF';
    ctx.font = `bold 24px ${FONT_DISPLAY}`;
    ctx.fillText(heading, 64, y);
    y += 34;

    ctx.fillStyle = '#1E293B';
    ctx.font = `400 20px ${FONT_BODY}`;
    for (const item of items) {
      if (y > pageHeightPx - 110) break;
      y = drawWrapped(item, 64, y, pageWidthPx - 128, 30);
      y += 8;
    }
    y += 22;
  };

  if (report.qrDetails) {
    drawSection(t('qrInvestigator.decodedContentLabel'), [
      `${t('qrInvestigator.detectedTypeLabel')}: ${translateQrContentType(t, report.qrDetails.contentType)}`,
      report.qrDetails.decodedContent,
    ]);
  }
  drawSection(t('report.explanation'), [report.explanation]);
  if (report.warningSigns.length > 0) {
    drawSection(
      t('report.warningSigns'),
      report.warningSigns.slice(0, 6).map((w) => `• ${w}`)
    );
  }
  if (report.suspiciousPhrases.length > 0) {
    drawSection(
      t('report.suspiciousPhrases'),
      report.suspiciousPhrases.slice(0, 4).map((p) => `• "${p.phrase}" — ${p.explanation}`)
    );
  }
  if (report.recommendedActions.length > 0) {
    drawSection(
      t('report.recommendedActions'),
      report.recommendedActions.slice(0, 6).map((a) => `• ${a}`)
    );
  }
  drawSection(t('report.limitationsTitle'), [report.limitations]);

  // Footer with full multi-script fallback font stack
  ctx.fillStyle = '#64748B';
  ctx.font = `400 16px ${FONT_BODY}`;
  drawWrapped(t('common.heuristicDisclaimer'), 64, pageHeightPx - 64, pageWidthPx - 128, 22);

  const imgData = canvas.toDataURL('image/png');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pdfW = doc.internal.pageSize.getWidth();
  const pdfH = doc.internal.pageSize.getHeight();
  doc.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
  doc.save(`${report.id}-investigation-report.pdf`);
}
