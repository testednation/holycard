import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  DEFAULT_PRINT_OPTIONS,
  getPrintFormatSpec,
  PRINT_FORMATS,
  PrintFormatId,
  PrintOptions,
} from '../data/printFormats';

const PRINT_OPTIONS_STORAGE_KEY = 'siddur_press_print_options_v1';

function loadSavedPrintOptions(): PrintOptions {
  try {
    const raw = localStorage.getItem(PRINT_OPTIONS_STORAGE_KEY);
    if (!raw) return DEFAULT_PRINT_OPTIONS;
    const parsed = JSON.parse(raw) as Partial<PrintOptions>;
    const validFormat = PRINT_FORMATS.some((f) => f.id === parsed.format)
      ? (parsed.format as PrintFormatId)
      : 'us_letter';
    return {
      format: validFormat,
      showCropMarks: Boolean(parsed.showCropMarks),
      grayscaleProof: Boolean(parsed.grayscaleProof),
      showLaminationSafeZone: Boolean(parsed.showLaminationSafeZone),
    };
  } catch {
    return DEFAULT_PRINT_OPTIONS;
  }
}

interface Pocket4UpState {
  active: boolean;
  pages: { label: string; dataUrl: string; isLandscape: boolean }[];
}

interface PrintFormatContextValue {
  options: PrintOptions;
  setFormat: (format: PrintFormatId) => void;
  toggleCropMarks: () => void;
  toggleGrayscaleProof: () => void;
  toggleLaminationSafeZone: () => void;
  isExportingPng: boolean;
  exportStatusMessage: string | null;
  triggerPrint: () => void;
  exportPng: (filePrefix?: string) => Promise<void>;
  pocket4UpPreview: Pocket4UpState;
  closePocket4UpPreview: () => void;
}

const PrintFormatContext = createContext<PrintFormatContextValue | null>(null);

async function captureSheetNodeToPng(node: HTMLElement, pixelRatio = 2.2): Promise<string> {
  const filter = (el: HTMLElement) => {
    if (el instanceof HTMLElement && el.classList.contains('no-print')) {
      return false;
    }
    return true;
  };
  try {
    return await toPng(node, {
      cacheBust: true,
      pixelRatio,
      filter,
      style: {
        transform: 'none',
        margin: '0',
      },
    });
  } catch {
    // Graceful fallback if external font CSS rejects cross-origin rules
    return await toPng(node, {
      cacheBust: true,
      pixelRatio,
      skipFonts: true,
      filter,
      style: {
        transform: 'none',
        margin: '0',
      },
    });
  }
}

export const PrintFormatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [options, setOptions] = useState<PrintOptions>(loadSavedPrintOptions);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [exportStatusMessage, setExportStatusMessage] = useState<string | null>(null);
  const [pocket4UpPreview, setPocket4UpPreview] = useState<Pocket4UpState>({
    active: false,
    pages: [],
  });

  useEffect(() => {
    try {
      localStorage.setItem(PRINT_OPTIONS_STORAGE_KEY, JSON.stringify(options));
    } catch {
      // Ignore storage quota errors
    }
  }, [options]);

  // Sync HTML data attributes & dynamic @media print rules
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.printFormat = options.format;
    root.dataset.cropMarks = options.showCropMarks ? 'true' : 'false';
    root.dataset.grayscaleProof = options.grayscaleProof ? 'true' : 'false';
    root.dataset.laminationSafe = options.showLaminationSafeZone ? 'true' : 'false';

    const spec = getPrintFormatSpec(options.format);
    const styleId = 'siddur-print-format-override';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    if (options.format === 'us_letter') {
      styleEl.textContent = '';
    } else if (options.format === 'pocket_4up') {
      styleEl.textContent = `
        @media print {
          @page {
            size: letter portrait;
            margin: 0;
          }
        }
      `;
    } else {
      styleEl.textContent = `
        @media print {
          @page {
            size: ${spec.pageWidthCss} ${spec.pageHeightCss} !important;
            margin: 0 !important;
          }
          @page landscape-letter {
            size: ${spec.pageHeightCss} ${spec.pageWidthCss} !important;
            margin: 0 !important;
          }
          .bracha-letter-sheet.is-portrait {
            width: 8.5in !important;
            height: 11in !important;
            zoom: ${spec.printScalePortrait} !important;
            margin: 0 auto !important;
          }
          .bracha-letter-sheet.is-landscape {
            width: 11in !important;
            height: 8.5in !important;
            zoom: ${spec.printScaleLandscape} !important;
            margin: 0 auto !important;
          }
        }
      `;
    }
  }, [options]);

  const setFormat = useCallback((format: PrintFormatId) => {
    setOptions((prev) => ({ ...prev, format }));
  }, []);

  const toggleCropMarks = useCallback(() => {
    setOptions((prev) => ({ ...prev, showCropMarks: !prev.showCropMarks }));
  }, []);

  const toggleGrayscaleProof = useCallback(() => {
    setOptions((prev) => ({ ...prev, grayscaleProof: !prev.grayscaleProof }));
  }, []);

  const toggleLaminationSafeZone = useCallback(() => {
    setOptions((prev) => ({
      ...prev,
      showLaminationSafeZone: !prev.showLaminationSafeZone,
    }));
  }, []);

  const exportPng = useCallback(async (filePrefix = 'siddur-press-card') => {
    const sheets = Array.from(
      document.querySelectorAll<HTMLElement>('.bracha-letter-sheet')
    );
    if (sheets.length === 0) return;

    setIsExportingPng(true);
    setExportStatusMessage(null);
    try {
      for (let i = 0; i < sheets.length; i += 1) {
        const sheet = sheets[i];
        const dataUrl = await captureSheetNodeToPng(sheet, 2.5);
        const link = document.createElement('a');
        const sideSuffix =
          sheets.length > 1 ? (i === 0 ? '-front' : `-page-${i + 1}`) : '';
        link.download = `${filePrefix}${sideSuffix}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
      setExportStatusMessage(
        sheets.length > 1 ? `Saved ${sheets.length} PNG pages` : 'Saved high-res PNG'
      );
      window.setTimeout(() => setExportStatusMessage(null), 2600);
    } catch {
      setExportStatusMessage('PNG export failed — use Print / Save PDF');
      window.setTimeout(() => setExportStatusMessage(null), 3200);
    } finally {
      setIsExportingPng(false);
    }
  }, []);

  const triggerPrint = useCallback(async () => {
    if (options.format === 'pocket_4up') {
      const sheets = Array.from(
        document.querySelectorAll<HTMLElement>('.bracha-letter-sheet')
      );
      if (sheets.length === 0) {
        window.print();
        return;
      }
      setIsExportingPng(true);
      try {
        const captured: { label: string; dataUrl: string; isLandscape: boolean }[] = [];
        for (let i = 0; i < sheets.length; i += 1) {
          const sheet = sheets[i];
          const isLandscape = sheet.classList.contains('is-landscape');
          const dataUrl = await captureSheetNodeToPng(sheet, 2.0);
          captured.push({
            label:
              sheets.length > 1
                ? i === 0
                  ? 'Side 1 (Front) — 4-Up Cut Sheet'
                  : `Side ${i + 1} (Back) — 4-Up Cut Sheet`
                : '4-Up Pocket Cut Sheet (US Letter)',
            dataUrl,
            isLandscape,
          });
        }
        setPocket4UpPreview({ active: true, pages: captured });
      } finally {
        setIsExportingPng(false);
      }
      return;
    }

    window.print();
  }, [options.format]);

  const closePocket4UpPreview = useCallback(() => {
    setPocket4UpPreview({ active: false, pages: [] });
  }, []);

  const value = useMemo<PrintFormatContextValue>(
    () => ({
      options,
      setFormat,
      toggleCropMarks,
      toggleGrayscaleProof,
      toggleLaminationSafeZone,
      isExportingPng,
      exportStatusMessage,
      triggerPrint,
      exportPng,
      pocket4UpPreview,
      closePocket4UpPreview,
    }),
    [
      options,
      setFormat,
      toggleCropMarks,
      toggleGrayscaleProof,
      toggleLaminationSafeZone,
      isExportingPng,
      exportStatusMessage,
      triggerPrint,
      exportPng,
      pocket4UpPreview,
      closePocket4UpPreview,
    ]
  );

  return (
    <PrintFormatContext.Provider value={value}>
      {children}

      {/* 4-Up Pocket Cut Sheet Imposition Print Modal */}
      {pocket4UpPreview.active && (
        <div className="pocket-4up-modal fixed inset-0 z-50 flex flex-col bg-stone-950/75 backdrop-blur-[2px]">
          <div className="no-print flex items-center justify-between border-b border-stone-700 bg-stone-900 px-5 py-3 text-stone-100">
            <div>
              <div className="text-sm font-semibold">
                4-Up Pocket Cut Sheet Ready (4 × 4.25" × 5.5" on US Letter)
              </div>
              <div className="text-xs text-stone-400">
                Print at 100% scale on US Letter cardstock and trim along the center scissor guides.
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={closePocket4UpPreview}
                className="rounded-md border border-stone-600 px-3 py-1.5 text-xs font-medium text-stone-200 hover:bg-stone-800"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-md bg-amber-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-amber-500"
              >
                Print 4-Up Sheet / Save PDF
              </button>
            </div>
          </div>

          <div className="pocket-4up-scroll studio-scroll flex-1 overflow-auto p-6">
            <div className="mx-auto flex flex-col items-center gap-8">
              {pocket4UpPreview.pages.map((page, pageIdx) => (
                <div
                  key={pageIdx}
                  className={`pocket-4up-page-wrap ${
                    pageIdx < pocket4UpPreview.pages.length - 1 ? 'print-page-break' : ''
                  }`}
                >
                  <div className="no-print mb-2 text-center text-xs font-medium text-stone-300">
                    {page.label}
                  </div>
                  <div
                    className="pocket-4up-letter-sheet relative bg-white shadow-2xl"
                    style={{
                      width: '8.5in',
                      height: '11in',
                    }}
                  >
                    {/* Center Horizontal & Vertical Cut Guides */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-20 border-l border-dashed border-stone-400/80"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-1/2 z-20 border-t border-dashed border-stone-400/80"
                    />
                    {/* 2x2 Grid of Pocket Cards */}
                    <div className="grid h-full w-full grid-cols-2 grid-rows-2">
                      {[0, 1, 2, 3].map((slot) => (
                        <div
                          key={slot}
                          className="relative flex items-center justify-center overflow-hidden p-2.5"
                        >
                          <img
                            src={page.dataUrl}
                            alt={`Pocket card copy ${slot + 1}`}
                            className="max-h-full max-w-full object-contain"
                          />
                          {options.showCropMarks && (
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-2 border border-stone-400/50"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </PrintFormatContext.Provider>
  );
};

export function usePrintFormat(): PrintFormatContextValue {
  const ctx = useContext(PrintFormatContext);
  if (!ctx) {
    throw new Error('usePrintFormat must be used inside PrintFormatProvider');
  }
  return ctx;
}
