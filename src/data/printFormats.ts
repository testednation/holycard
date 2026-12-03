export type PrintFormatId =
  | 'us_letter'
  | 'a4'
  | 'half_letter'
  | 'a5'
  | 'pocket_4up';

export interface PrintFormatSpec {
  id: PrintFormatId;
  label: string;
  shortLabel: string;
  dimensionsLabel: string;
  description: string;
  /** CSS @page width & height for portrait orientation */
  pageWidthCss: string;
  pageHeightCss: string;
  /** Zoom factor applied when printing an 8.5×11" logical sheet onto this physical format */
  printScalePortrait: number;
  printScaleLandscape: number;
  isImposition4Up?: boolean;
}

export const PRINT_FORMATS: PrintFormatSpec[] = [
  {
    id: 'us_letter',
    label: 'US Letter',
    shortLabel: 'Letter',
    dimensionsLabel: '8.5" × 11"',
    description: 'Standard North American full sheet',
    pageWidthCss: '8.5in',
    pageHeightCss: '11in',
    printScalePortrait: 1,
    printScaleLandscape: 1,
  },
  {
    id: 'a4',
    label: 'A4 International',
    shortLabel: 'A4',
    dimensionsLabel: '210 × 297 mm',
    description: 'Standard international full sheet',
    pageWidthCss: '210mm',
    pageHeightCss: '297mm',
    printScalePortrait: 0.972,
    printScaleLandscape: 0.972,
  },
  {
    id: 'half_letter',
    label: 'Half-Letter Bencher',
    shortLabel: '5.5×8.5"',
    dimensionsLabel: '5.5" × 8.5"',
    description: 'Folded booklet & compact bencher size',
    pageWidthCss: '5.5in',
    pageHeightCss: '8.5in',
    printScalePortrait: 0.647,
    printScaleLandscape: 0.647,
  },
  {
    id: 'a5',
    label: 'A5 Booklet',
    shortLabel: 'A5',
    dimensionsLabel: '148 × 210 mm',
    description: 'International folded booklet & table card',
    pageWidthCss: '148mm',
    pageHeightCss: '210mm',
    printScalePortrait: 0.686,
    printScaleLandscape: 0.686,
  },
  {
    id: 'pocket_4up',
    label: '4-Up Pocket Cut Sheet',
    shortLabel: '4-Up Pocket',
    dimensionsLabel: '4 × 4.25"×5.5" on Letter',
    description: 'Four wallet/pocket cards per US Letter with cut lines',
    pageWidthCss: '8.5in',
    pageHeightCss: '11in',
    printScalePortrait: 0.48,
    printScaleLandscape: 0.48,
    isImposition4Up: true,
  },
];

export interface PrintOptions {
  format: PrintFormatId;
  showCropMarks: boolean;
  grayscaleProof: boolean;
  showLaminationSafeZone: boolean;
}

export const DEFAULT_PRINT_OPTIONS: PrintOptions = {
  format: 'us_letter',
  showCropMarks: false,
  grayscaleProof: false,
  showLaminationSafeZone: false,
};

export function getPrintFormatSpec(id: PrintFormatId): PrintFormatSpec {
  return PRINT_FORMATS.find((f) => f.id === id) ?? PRINT_FORMATS[0];
}
