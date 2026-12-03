import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Crop, Download, Eye, Loader2, Printer, ShieldCheck } from 'lucide-react';
import { getPrintFormatSpec, PRINT_FORMATS } from '../data/printFormats';
import { usePrintFormat } from '../context/PrintFormatContext';

interface PrintExportMenuProps {
  printLabel: string;
  filePrefix: string;
}

export const PrintExportMenu: React.FC<PrintExportMenuProps> = ({
  printLabel,
  filePrefix,
}) => {
  const {
    options,
    setFormat,
    toggleCropMarks,
    toggleGrayscaleProof,
    toggleLaminationSafeZone,
    isExportingPng,
    exportStatusMessage,
    triggerPrint,
    exportPng,
  } = usePrintFormat();

  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeSpec = getPrintFormatSpec(options.format);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const hasNonDefaultPrintSettings =
    options.format !== 'us_letter' ||
    options.showCropMarks ||
    options.grayscaleProof ||
    options.showLaminationSafeZone;

  return (
    <div ref={containerRef} className="relative flex items-center">
      {/* Split Primary Print CTA + Format/Export Dropdown */}
      <div className="inline-flex items-stretch rounded-md shadow-xs">
        <button
          type="button"
          onClick={triggerPrint}
          disabled={isExportingPng}
          className="inline-flex items-center gap-2 rounded-l-md bg-stone-900 px-3 sm:px-3.5 py-2 text-xs font-semibold text-stone-50 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-stone-800 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
          title={`Print or Save PDF (${activeSpec.label})`}
        >
          {isExportingPng ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Printer className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">
            {options.format === 'pocket_4up' ? 'Print 4-Up Sheet' : printLabel}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label="Print size, crop marks, and PNG export"
          className={`inline-flex items-center gap-1 rounded-r-md border-l border-stone-700/80 px-2 py-2 text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
            open
              ? 'bg-stone-800 text-amber-200'
              : hasNonDefaultPrintSettings
              ? 'bg-stone-800 text-amber-200 hover:bg-stone-700'
              : 'bg-stone-900 text-stone-200 hover:bg-stone-800'
          }`}
        >
          <span className="hidden md:inline font-mono-tabular">{activeSpec.shortLabel}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform duration-150 ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-[310px] rounded-xl border border-stone-200/95 bg-[#FBF9F5] p-2 shadow-xl ring-1 ring-black/5"
        >
          {/* Section 1: Physical Paper Size & Imposition */}
          <div className="px-2 pt-1 pb-1.5 text-[10.5px] font-semibold tracking-wider text-stone-400 uppercase">
            Paper Format &amp; Imposition
          </div>
          <div className="space-y-0.5">
            {PRINT_FORMATS.map((spec) => {
              const selected = options.format === spec.id;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => setFormat(spec.id)}
                  className={`flex w-full items-start justify-between gap-2 rounded-md px-2.5 py-2 text-left transition-colors ${
                    selected
                      ? 'bg-stone-900 text-stone-50'
                      : 'text-stone-800 hover:bg-stone-100 hover:text-stone-950'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold">{spec.label}</span>
                      <span
                        className={`font-mono-tabular text-[10.5px] ${
                          selected ? 'text-stone-300' : 'text-stone-500'
                        }`}
                      >
                        {spec.dimensionsLabel}
                      </span>
                    </div>
                    <div
                      className={`mt-0.5 text-[11px] ${
                        selected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {spec.description}
                    </div>
                  </div>
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                    {selected && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="my-2 border-t border-stone-200/80" />

          {/* Section 2: Print-Shop Marks & Proofing */}
          <div className="px-2 pb-1 text-[10.5px] font-semibold tracking-wider text-stone-400 uppercase">
            Prepress &amp; Proofing
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={toggleCropMarks}
              className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                options.showCropMarks
                  ? 'bg-amber-50 text-stone-950 ring-1 ring-amber-300/80'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2 font-medium">
                <Crop className="h-3.5 w-3.5 text-stone-500" />
                <span>Bleed &amp; Corner Crop Marks</span>
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  options.showCropMarks ? 'text-amber-800' : 'text-stone-400'
                }`}
              >
                {options.showCropMarks ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleGrayscaleProof}
              className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                options.grayscaleProof
                  ? 'bg-stone-200/80 text-stone-950 ring-1 ring-stone-300'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2 font-medium">
                <Eye className="h-3.5 w-3.5 text-stone-500" />
                <span>B&amp;W / Grayscale Print Proof</span>
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  options.grayscaleProof ? 'text-stone-900' : 'text-stone-400'
                }`}
              >
                {options.grayscaleProof ? 'On' : 'Off'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleLaminationSafeZone}
              className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                options.showLaminationSafeZone
                  ? 'bg-teal-50 text-stone-950 ring-1 ring-teal-300/80'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              <span className="flex items-center gap-2 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-stone-500" />
                <span>Lamination Safe Zone (0.25&quot;)</span>
              </span>
              <span
                className={`text-[11px] font-semibold ${
                  options.showLaminationSafeZone ? 'text-teal-800' : 'text-stone-400'
                }`}
              >
                {options.showLaminationSafeZone ? 'On' : 'Off'}
              </span>
            </button>
          </div>

          <div className="my-2 border-t border-stone-200/80" />

          {/* Section 3: Direct Image Export */}
          <div className="space-y-1">
            <button
              type="button"
              disabled={isExportingPng}
              onClick={async () => {
                await exportPng(filePrefix);
              }}
              className="flex w-full items-center justify-between rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-50 disabled:opacity-60"
            >
              <span className="flex items-center gap-2">
                {isExportingPng ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-stone-500" />
                ) : (
                  <Download className="h-3.5 w-3.5 text-stone-500" />
                )}
                <span>Download High-Res PNG</span>
              </span>
              <span className="font-mono-tabular text-[10.5px] font-normal text-stone-500">
                2.5×
              </span>
            </button>
            {exportStatusMessage && (
              <div className="px-2 pt-1 text-[11px] font-medium text-emerald-700">
                {exportStatusMessage}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
