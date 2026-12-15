import { jsPDF } from 'jspdf';
import type { TranslationDictionary } from '../i18n/types';
import { translateCategory, translateRiskLevel } from '../i18n';
import type { InvestigationReport } from '../types/investigation';

export function formatReportAsText(report: InvestigationReport, t: TranslationDictionary): string {
  const lines: string[] = [
    `${t.brand.appTitle} — ${t.report.reportTitle}`,
    `${t.report.investigationId}: ${report.id}`,
    `${t.report.dateTime}: ${new Date(report.timestamp).toLocaleString()}`,
    `${t.common.riskScore}: ${report.riskScore}/100 (${translateRiskLevel(t, report.riskClassification)})`,
    `${t.common.scamCategory}: ${translateCategory(t, report.scamCategory)}`,
    `${t.common.confidence}: ${report.confidenceLevel}`,
    `${t.common.detectedLanguage}: ${report.detectedLanguage}`,
    '',
    `--- ${t.report.explanation} ---`,
    report.explanation,
    '',
    `--- ${t.report.warningSigns} ---`,
    ...report.warningSigns.map((w) => `• ${w}`),
    '',
    `--- ${t.report.recommendedActions} ---`,
    ...report.recommendedActions.map((a) => `• ${a}`),
    '',
    `--- ${t.report.limitationsTitle} ---`,
    report.limitations,
  ];
  return lines.join('\n');
}

export function downloadJson(data: unknown, filename: string): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Generates a PDF investigation report.
 * Uses an offscreen high-DPI HTML5 canvas page renderer so Unicode scripts
 * (Kannada, Hindi, Tamil, Telugu, Malayalam, Marathi, Bengali) render cleanly
 * inside the PDF alongside English/Spanish/French without font glyph loss.
 */
export function downloadPdfReport(report: InvestigationReport, t: TranslationDictionary): void {
  const canvas = document.createElement('canvas');
  const pageWidthPx = 1240;
  const pageHeightPx = 1754;
  canvas.width = pageWidthPx;
  canvas.height = pageHeightPx;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    // Minimal fallback if canvas unavailable
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    doc.text(formatReportAsText(report, t), 40, 40, { maxWidth: 515 });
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
  ctx.font = 'bold 34px "Plus Jakarta Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(t.brand.appTitle, 64, 70);

  ctx.fillStyle = '#9CB8D0';
  ctx.font = '500 22px "DM Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(`${t.report.reportTitle}  ·  ${report.id}  ·  ${new Date(report.timestamp).toLocaleString()}`, 64, 118);

  // Summary metrics bar
  let y = 225;
  ctx.fillStyle = '#030914';
  ctx.font = 'bold 28px "Plus Jakarta Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(
    `${t.common.riskScore}: ${report.riskScore}/100  —  ${translateRiskLevel(t, report.riskClassification)}`,
    64,
    y
  );
  y += 42;

  ctx.fillStyle = '#334155';
  ctx.font = '500 21px "DM Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
  ctx.fillText(
    `${t.common.scamCategory}: ${translateCategory(t, report.scamCategory)}   |   ${t.common.confidence}: ${report.confidenceLevel}   |   ${t.common.detectedLanguage}: ${report.detectedLanguage}`,
    64,
    y
  );
  y += 48;

  ctx.strokeStyle = '#164A70';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, y);
  ctx.lineTo(pageWidthPx - 64, y);
  ctx.stroke();
  y += 44;

  const drawSection = (heading: string, items: string[]) => {
    if (y > pageHeightPx - 140) return;
    ctx.fillStyle = '#1677FF';
    ctx.font = 'bold 24px "Plus Jakarta Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
    ctx.fillText(heading, 64, y);
    y += 34;

    ctx.fillStyle = '#1E293B';
    ctx.font = '400 20px "DM Sans", "Noto Sans Kannada", "Noto Sans Devanagari", sans-serif';
    for (const item of items) {
      if (y > pageHeightPx - 100) break;
      y = drawWrapped(item, 64, y, pageWidthPx - 128, 30);
      y += 8;
    }
    y += 22;
  };

  drawSection(t.report.explanation, [report.explanation]);
  if (report.warningSigns.length > 0) {
    drawSection(
      t.report.warningSigns,
      report.warningSigns.slice(0, 6).map((w) => `• ${w}`)
    );
  }
  if (report.suspiciousPhrases.length > 0) {
    drawSection(
      t.report.suspiciousPhrases,
      report.suspiciousPhrases.slice(0, 4).map((p) => `• "${p.phrase}" — ${p.explanation}`)
    );
  }
  if (report.recommendedActions.length > 0) {
    drawSection(
      t.report.recommendedActions,
      report.recommendedActions.slice(0, 6).map((a) => `• ${a}`)
    );
  }
  drawSection(t.report.limitationsTitle, [report.limitations]);

  // Footer
  ctx.fillStyle = '#64748B';
  ctx.font = '400 17px "DM Sans", sans-serif';
  ctx.fillText(t.common.heuristicDisclaimer, 64, pageHeightPx - 48);

  const imgData = canvas.toDataURL('image/png');
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
  const pdfW = doc.internal.pageSize.getWidth();
  const pdfH = doc.internal.pageSize.getHeight();
  doc.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
  doc.save(`${report.id}-investigation-report.pdf`);
}
