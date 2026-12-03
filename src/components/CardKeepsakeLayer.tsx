import React from 'react';
import { useOptionalStudioSuite } from '../context/StudioSuiteContext';
import { Orientation } from '../types/card';
import { formatDedicationLines } from '../utils/hebrewDate';

interface CardKeepsakeLayerProps {
  accentColor: string;
  orientation: Orientation;
}

/**
 * Renders cross-module Keepsake elements directly inside every `.bracha-letter-sheet`:
 *  1. Optional Top-Left Monogram Crest or Shul/Family Logo (mirrors top-right BS"D)
 *  2. Optional Bottom Simcha/Memorial Dedication + Hebrew Date plaque
 *  3. Optional Bottom-Left Vector QR Code + caption
 *  4. Non-printing 0.25" Lamination Safe Zone guide (screen-only, excluded from print/PNG)
 */
export const CardKeepsakeLayer: React.FC<CardKeepsakeLayerProps> = ({
  accentColor,
  orientation,
}) => {
  const suite = useOptionalStudioSuite();
  const keepsake = suite?.keepsake;
  const qrSvgDataUrl = suite?.qrSvgDataUrl ?? null;

  const dedication = keepsake
    ? formatDedicationLines({
        template: keepsake.dedicationTemplate,
        honoreeHebrew: keepsake.honoreeHebrew,
        honoreeEnglish: keepsake.honoreeEnglish,
        customLine: keepsake.customDedicationLine,
        gregorianDate: keepsake.gregorianDate,
        includeHebrewDate: keepsake.includeHebrewDate,
        includeGregorianDate: keepsake.includeGregorianDate,
      })
    : { hebrewLine: '', englishLine: '', dateLine: '' };

  const hasMonogram =
    Boolean(keepsake) &&
    ((keepsake!.monogramMode === 'text' && keepsake!.monogramText.trim().length > 0) ||
      (keepsake!.monogramMode === 'logo' && keepsake!.logoDataUrl.length > 0));

  const hasDedication = Boolean(
    dedication.hebrewLine || dedication.englishLine || dedication.dateLine
  );

  const hasQr = Boolean(keepsake?.qrEnabled && qrSvgDataUrl);

  const w = orientation === 'portrait' ? 816 : 1056;
  const h = orientation === 'portrait' ? 1056 : 816;

  return (
    <>
      {/* 1. Top-Left Monogram Badge or Uploaded Shul/Family Logo */}
      {hasMonogram && keepsake && (
        <div
          className="pointer-events-none absolute z-20 flex items-center gap-2"
          style={{
            top: '28px',
            left: '44px',
          }}
        >
          {keepsake.monogramMode === 'logo' && keepsake.logoDataUrl ? (
            <img
              src={keepsake.logoDataUrl}
              alt="Custom emblem"
              className="object-contain"
              style={{
                height: `${Math.max(20, Math.min(54, keepsake.logoHeightPx || 34))}px`,
                maxWidth: '120px',
              }}
            />
          ) : (
            <div
              className="flex flex-col items-center justify-center rounded-full px-2.5 py-1 text-center"
              style={{
                border: `1.25px solid ${accentColor}`,
                backgroundColor: 'rgba(255, 255, 255, 0.72)',
                minWidth: '38px',
                minHeight: '38px',
              }}
            >
              <span
                dir="auto"
                className="font-display font-bold leading-none tracking-wider"
                style={{
                  color: accentColor,
                  fontSize: '10.5pt',
                }}
              >
                {keepsake.monogramText.trim()}
              </span>
              {keepsake.monogramSubtext.trim() && (
                <span
                  dir="auto"
                  className="mt-0.5 leading-none"
                  style={{
                    color: accentColor,
                    opacity: 0.85,
                    fontSize: '6pt',
                  }}
                >
                  {keepsake.monogramSubtext.trim()}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* 2. Bottom Dedication Plaque & Optional Vector QR Code */}
      {(hasDedication || hasQr) && (
        <div
          className="pointer-events-none absolute z-20 flex items-end justify-between gap-4"
          style={{
            bottom: '22px',
            left: '44px',
            right: '44px',
          }}
        >
          {/* Left: Vector QR Code */}
          {hasQr && qrSvgDataUrl ? (
            <div
              className="flex items-center gap-2 rounded-md px-2 py-1"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                border: `1px solid ${accentColor}55`,
              }}
            >
              <img
                src={qrSvgDataUrl}
                alt="QR Code"
                className="h-10 w-10 shrink-0"
              />
              {keepsake?.qrLabel.trim() && (
                <span
                  dir="ltr"
                  className="max-w-[130px] text-left leading-tight"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: '#292524',
                    fontSize: '6.8pt',
                  }}
                >
                  {keepsake.qrLabel.trim()}
                </span>
              )}
            </div>
          ) : (
            <div />
          )}

          {/* Center/Right: Simcha & Event Dedication with Hebrew Date */}
          {hasDedication && (
            <div
              className={`rounded-md px-3 py-1 ${
                hasQr ? 'text-right' : 'mx-auto text-center'
              }`}
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.82)',
                borderTop: `1px solid ${accentColor}66`,
                borderBottom: `1px solid ${accentColor}44`,
              }}
            >
              {dedication.hebrewLine && (
                <div
                  dir="rtl"
                  className="font-semibold leading-snug"
                  style={{
                    color: '#1C1917',
                    fontSize: '8.5pt',
                  }}
                >
                  {dedication.hebrewLine}
                </div>
              )}
              {(dedication.englishLine || dedication.dateLine) && (
                <div
                  dir="auto"
                  className="leading-snug"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: '#44403C',
                    fontSize: '7.5pt',
                  }}
                >
                  {[dedication.englishLine, dedication.dateLine].filter(Boolean).join(' · ')}
                </div>
              )}
            </div>
          )}

          {!hasQr && hasDedication && <div />}
        </div>
      )}

      {/* 3. Non-Printing Lamination & Trim Safe Zone Guide (0.25in = 24px inset) */}
      <svg
        aria-hidden="true"
        className="lamination-safe-overlay no-print pointer-events-none absolute inset-0 z-30 h-full w-full"
        viewBox={`0 0 ${w} ${h}`}
        fill="none"
      >
        <rect
          x="24"
          y="24"
          width={w - 48}
          height={h - 48}
          stroke="#0D9488"
          strokeWidth="1.25"
          strokeDasharray="6 4"
          strokeOpacity="0.85"
        />
        <text
          x="30"
          y="18"
          fill="#0F766E"
          fontSize="9"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          LAMINATION &amp; TRIM SAFE ZONE (0.25&quot; / 6.35 MM)
        </text>
      </svg>
    </>
  );
};
