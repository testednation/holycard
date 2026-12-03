/**
 * Print & Nikud Readability Audit Utility.
 * Inspects the active printable `.bracha-letter-sheet` DOM node for WCAG ink-vs-paper
 * contrast ratio, font size comfort (standard / large-print / seniors), line-height,
 * and nikud vocalization presence.
 */

export type AuditStatus = 'pass' | 'warn' | 'fail';

export interface ReadabilityCheckItem {
  id: string;
  label: string;
  value: string;
  status: AuditStatus;
  guidance: string;
}

export interface ReadabilityAuditReport {
  overallScore: 'Print Ready' | 'Review Suggested' | 'Needs Attention';
  contrastRatio: number;
  detectedFontPt: number;
  detectedLineHeight: number;
  hasNikud: boolean;
  checks: ReadabilityCheckItem[];
}

function parseRgbString(color: string): [number, number, number] | null {
  const match = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (!match) return null;
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const srgb = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * srgb[0] + 0.7152 * srgb[1] + 0.0722 * srgb[2];
}

export function computeContrastRatio(
  fgRgb: [number, number, number],
  bgRgb: [number, number, number]
): number {
  const l1 = relativeLuminance(fgRgb);
  const l2 = relativeLuminance(bgRgb);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function runActiveSheetReadabilityAudit(): ReadabilityAuditReport | null {
  const sheet = document.querySelector<HTMLElement>('.bracha-letter-sheet');
  if (!sheet) return null;

  const sheetStyle = window.getComputedStyle(sheet);
  const bgRgb = parseRgbString(sheetStyle.backgroundColor) ?? [255, 255, 255];
  const fgRgb = parseRgbString(sheetStyle.color) ?? [28, 25, 23];
  const contrastRatio = computeContrastRatio(fgRgb, bgRgb);

  // Sample primary Hebrew body paragraphs inside the sheet
  const paragraphs = Array.from(sheet.querySelectorAll<HTMLElement>('p')).filter((p) => {
    const text = p.textContent?.trim() ?? '';
    return text.length > 18 && /[\u0590-\u05FF]/.test(text);
  });

  let fontPx = 14;
  let lineHeightRatio = 1.45;
  let nikudCount = 0;
  let hebrewLetterCount = 0;

  if (paragraphs.length > 0) {
    const sampleP = paragraphs[Math.min(1, paragraphs.length - 1)];
    const pStyle = window.getComputedStyle(sampleP);
    const parsedPx = parseFloat(pStyle.fontSize);
    if (!Number.isNaN(parsedPx) && parsedPx > 0) {
      fontPx = parsedPx;
    }
    const parsedLh = parseFloat(pStyle.lineHeight);
    if (!Number.isNaN(parsedLh) && parsedLh > 0 && fontPx > 0) {
      lineHeightRatio = Number((parsedLh / fontPx).toFixed(2));
    }

    for (const p of paragraphs.slice(0, 10)) {
      const txt = p.textContent ?? '';
      const nikudMatches = txt.match(/[\u0591-\u05C7]/g);
      const letterMatches = txt.match(/[\u05D0-\u05EA]/g);
      nikudCount += nikudMatches?.length ?? 0;
      hebrewLetterCount += letterMatches?.length ?? 0;
    }
  }

  // Convert CSS px (96 dpi) to print pt (72 pt/in)
  const detectedFontPt = Number(((fontPx * 72) / 96).toFixed(1));
  const hasNikud = hebrewLetterCount > 0 && nikudCount / hebrewLetterCount > 0.15;

  const checks: ReadabilityCheckItem[] = [];

  // 1. Contrast check (WCAG AAA is 7:1, AA is 4.5:1)
  checks.push({
    id: 'contrast',
    label: 'Ink-to-Paper Contrast',
    value: `${contrastRatio}:1`,
    status: contrastRatio >= 7 ? 'pass' : contrastRatio >= 4.5 ? 'warn' : 'fail',
    guidance:
      contrastRatio >= 7
        ? 'Archival AAA contrast — crisp on laser, inkjet, and dim candlelight.'
        : contrastRatio >= 4.5
        ? 'Passes standard AA, though darker ink improves Shabbat candlelit reading.'
        : 'Low contrast — darken Ink color or lighten Paper stock before printing.',
  });

  // 2. Hebrew Body Size check
  checks.push({
    id: 'font_size',
    label: 'Hebrew Print Size',
    value: `${detectedFontPt} pt`,
    status: detectedFontPt >= 10.5 ? 'pass' : detectedFontPt >= 8.5 ? 'warn' : 'fail',
    guidance:
      detectedFontPt >= 12.5
        ? 'Large-print friendly for seniors, young readers, and dimly lit rooms.'
        : detectedFontPt >= 10.5
        ? 'Comfortable standard siddur size for US Letter and A4.'
        : detectedFontPt >= 8.5
        ? 'Compact print — readable on Letter, consider 2-sided layout for half-letter.'
        : 'Very small for nikud clarity — switch to Double-Sided or fewer sections.',
  });

  // 3. Line Leading / Nikud Clearance
  checks.push({
    id: 'leading',
    label: 'Nikud Vertical Clearance',
    value: `${lineHeightRatio}×`,
    status: lineHeightRatio >= 1.38 ? 'pass' : lineHeightRatio >= 1.24 ? 'warn' : 'fail',
    guidance:
      lineHeightRatio >= 1.38
        ? 'Generous line spacing keeps vowels (kamatz, kubutz, shva) cleanly separated.'
        : lineHeightRatio >= 1.24
        ? 'Tight leading — increase Line Height slightly if vowels look crowded.'
        : 'Crowded lines — vowels may touch ascenders on adjacent rows.',
  });

  // 4. Nikud Vocalization Status
  checks.push({
    id: 'nikud',
    label: 'Nikud Vocalization',
    value: hasNikud ? 'Full Nikud' : 'Unvocalized',
    status: hasNikud ? 'pass' : 'warn',
    guidance: hasNikud
      ? 'Full Hebrew vowel points active for congregation & student accessibility.'
      : 'Nikud is currently hidden — enable Nikud for guests, schools, or children.',
  });

  const hasFail = checks.some((c) => c.status === 'fail');
  const warnCount = checks.filter((c) => c.status === 'warn').length;

  return {
    overallScore: hasFail
      ? 'Needs Attention'
      : warnCount >= 2
      ? 'Review Suggested'
      : 'Print Ready',
    contrastRatio,
    detectedFontPt,
    detectedLineHeight: lineHeightRatio,
    hasNikud,
    checks,
  };
}
