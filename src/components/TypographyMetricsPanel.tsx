import React, { useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignRight,
  Maximize2,
  Minus,
  Plus,
} from 'lucide-react';
import { HEBREW_FONTS } from '../data/presets';
import { HebrewFontId, TextAlignMode } from '../types/card';

const MIN_FONT_PT = 5.5;
const MAX_FONT_PT = 28;
const MIN_LEADING = 1.05;
const MAX_LEADING = 2.2;
const MIN_TRACKING_EM = -0.05;
const MAX_TRACKING_EM = 0.2;

function clampFontSize(val: number): number {
  return Math.max(MIN_FONT_PT, Math.min(MAX_FONT_PT, Number(val.toFixed(1))));
}

function clampLeading(val: number): number {
  return Math.max(MIN_LEADING, Math.min(MAX_LEADING, Number(val.toFixed(2))));
}

function clampTracking(val: number): number {
  return Math.max(MIN_TRACKING_EM, Math.min(MAX_TRACKING_EM, Number(val.toFixed(3))));
}

export interface TypographyMetricsValues {
  hebrewFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt: number;
  headingScale: number;
  lineHeight: number;
  letterSpacingEm: number;
  auxFontScale?: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  textAlign: TextAlignMode;
}

interface TypographyMetricsPanelProps {
  values: TypographyMetricsValues;
  isDoubleSided: boolean;
  onUpdate: (patch: Partial<TypographyMetricsValues>) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  specimenHebrew?: string;
  showAuxScale?: boolean;
  extraToggles?: React.ReactNode;
}

export const TypographyMetricsPanel: React.FC<TypographyMetricsPanelProps> = ({
  values,
  isDoubleSided,
  onUpdate,
  onAutoFit,
  isAutoFitting,
  specimenHebrew = 'שְׁמַע יִשְׂרָאֵל',
  showAuxScale = true,
  extraToggles,
}) => {
  const [fontTargetSide, setFontTargetSide] = useState<'front' | 'back'>('front');
  const [fontCategoryFilter, setFontCategoryFilter] = useState<
    'all' | 'Traditional Siddur' | 'Scholarly & Script' | 'Refined Editorial'
  >('all');

  const activeFontPt =
    isDoubleSided && fontTargetSide === 'back' ? values.backFontSizePt : values.fontSizePt;

  const setActiveFontPt = (pt: number) => {
    const next = clampFontSize(pt);
    if (isDoubleSided && fontTargetSide === 'back') {
      onUpdate({ backFontSizePt: next });
    } else {
      onUpdate({ fontSizePt: next });
    }
  };

  const filteredFonts =
    fontCategoryFilter === 'all'
      ? HEBREW_FONTS
      : HEBREW_FONTS.filter((f) => f.category === fontCategoryFilter);

  const auxScale = values.auxFontScale ?? 0.78;

  return (
    <div className="space-y-5">
      {/* Size, Leading & Kerning / Tracking Sliders */}
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
              Size, Leading &amp; Kerning
            </h3>
            <p className="mt-0.5 text-[11.5px] leading-relaxed text-stone-500">
              {isDoubleSided
                ? 'Fine-tune text size, line spacing, and letter tracking per side'
                : 'Fine-tune print size, leading, and letter kerning'}
            </p>
          </div>
          <button
            type="button"
            onClick={onAutoFit}
            disabled={isAutoFitting}
            className="inline-flex shrink-0 items-center gap-1 rounded border border-stone-300 bg-white px-2 py-1 text-[11px] font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 whitespace-nowrap"
            title={
              isDoubleSided
                ? 'Automatically fit both Front and Back US Letter pages'
                : 'Automatically fit text to fill one US Letter sheet'
            }
          >
            <Maximize2 className="h-3 w-3" />
            <span>
              {isAutoFitting ? 'Fitting…' : isDoubleSided ? 'Auto-Fit Both' : 'Auto-Fit'}
            </span>
          </button>
        </div>

        {isDoubleSided && (
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/60 p-1">
            <button
              type="button"
              onClick={() => setFontTargetSide('front')}
              className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                fontTargetSide === 'front'
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Front · {values.fontSizePt.toFixed(1)} pt
            </button>
            <button
              type="button"
              onClick={() => setFontTargetSide('back')}
              className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                fontTargetSide === 'back'
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Back · {values.backFontSizePt.toFixed(1)} pt
            </button>
          </div>
        )}

        {/* 1. Font Size Slider */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-stone-600">
              {isDoubleSided
                ? fontTargetSide === 'front'
                  ? 'Font Size (Side 1)'
                  : 'Font Size (Side 2)'
                : 'Font Size'}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setActiveFontPt(activeFontPt - 0.2)}
                aria-label="Decrease font size"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                <input
                  type="number"
                  min={MIN_FONT_PT}
                  max={MAX_FONT_PT}
                  step={0.1}
                  value={Number(activeFontPt.toFixed(1))}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    if (!Number.isNaN(parsed)) setActiveFontPt(parsed);
                  }}
                  aria-label="Manual font size in points"
                  className="font-mono-tabular w-11 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                />
                <span className="ml-0.5 text-[11px] text-stone-400">pt</span>
              </label>
              <button
                type="button"
                onClick={() => setActiveFontPt(activeFontPt + 0.2)}
                aria-label="Increase font size"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={MIN_FONT_PT}
            max={MAX_FONT_PT}
            step={0.1}
            value={activeFontPt}
            onChange={(e) => setActiveFontPt(parseFloat(e.target.value))}
            aria-label="Font size slider"
            className="w-full accent-stone-900"
          />
          <div className="mt-1 flex justify-between text-[11px] text-stone-400">
            <span>5.5 pt</span>
            <span>12 pt</span>
            <span>20 pt</span>
            <span>28 pt</span>
          </div>
        </div>

        {/* 2. Leading (Line Height) Slider */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs font-medium text-stone-600">Leading</span>
              <span className="font-mono-tabular text-[11px] text-stone-400">
                ({(activeFontPt * values.lineHeight).toFixed(1)} pt)
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onUpdate({ lineHeight: clampLeading(values.lineHeight - 0.04) })}
                aria-label="Decrease leading"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                <input
                  type="number"
                  min={MIN_LEADING}
                  max={MAX_LEADING}
                  step={0.02}
                  value={Number(values.lineHeight.toFixed(2))}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    if (!Number.isNaN(parsed)) onUpdate({ lineHeight: clampLeading(parsed) });
                  }}
                  aria-label="Leading multiplier"
                  className="font-mono-tabular w-11 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                />
                <span className="ml-0.5 text-[11px] text-stone-400">×</span>
              </label>
              <button
                type="button"
                onClick={() => onUpdate({ lineHeight: clampLeading(values.lineHeight + 0.04) })}
                aria-label="Increase leading"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={MIN_LEADING}
            max={MAX_LEADING}
            step={0.02}
            value={values.lineHeight}
            onChange={(e) => onUpdate({ lineHeight: clampLeading(parseFloat(e.target.value)) })}
            aria-label="Leading slider"
            className="w-full accent-stone-900"
          />
          <div className="mt-1 flex justify-between text-[11px] text-stone-400">
            <span>Tight 1.05×</span>
            <span>1.38×</span>
            <span>1.75×</span>
            <span>Airy 2.20×</span>
          </div>
        </div>

        {/* 3. Kerning / Tracking (Letter Spacing) Slider */}
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-stone-600">Kerning / Tracking</span>
              {(values.letterSpacingEm ?? 0) !== 0 && (
                <button
                  type="button"
                  onClick={() => onUpdate({ letterSpacingEm: 0 })}
                  className="rounded border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900"
                  title="Reset tracking to 0"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    letterSpacingEm: clampTracking((values.letterSpacingEm ?? 0) - 0.005),
                  })
                }
                aria-label="Decrease tracking"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                <input
                  type="number"
                  min={MIN_TRACKING_EM}
                  max={MAX_TRACKING_EM}
                  step={0.005}
                  value={Number((values.letterSpacingEm ?? 0).toFixed(3))}
                  onChange={(e) => {
                    const parsed = parseFloat(e.target.value);
                    if (!Number.isNaN(parsed)) {
                      onUpdate({ letterSpacingEm: clampTracking(parsed) });
                    }
                  }}
                  aria-label="Tracking in em"
                  className="font-mono-tabular w-12 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                />
                <span className="ml-0.5 text-[11px] text-stone-400">em</span>
              </label>
              <button
                type="button"
                onClick={() =>
                  onUpdate({
                    letterSpacingEm: clampTracking((values.letterSpacingEm ?? 0) + 0.005),
                  })
                }
                aria-label="Increase tracking"
                className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <input
            type="range"
            min={MIN_TRACKING_EM}
            max={MAX_TRACKING_EM}
            step={0.005}
            value={values.letterSpacingEm ?? 0}
            onChange={(e) =>
              onUpdate({ letterSpacingEm: clampTracking(parseFloat(e.target.value)) })
            }
            aria-label="Tracking slider"
            className="w-full accent-stone-900"
          />
          <div className="mt-1 flex justify-between text-[11px] text-stone-400">
            <span>-0.05</span>
            <span>0 em</span>
            <span>+0.10</span>
            <span>+0.20 em</span>
          </div>
        </div>

        {/* 4. Heading & Title Scale */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-stone-600">Heading &amp; Title Scale</span>
            <span className="font-mono-tabular font-medium text-stone-900">
              {Math.round((values.headingScale ?? 1) * 100)}%
            </span>
          </div>
          <input
            type="range"
            min={0.75}
            max={1.45}
            step={0.05}
            value={values.headingScale ?? 1}
            onChange={(e) => onUpdate({ headingScale: parseFloat(e.target.value) })}
            aria-label="Heading scale slider"
            className="w-full accent-stone-900"
          />
        </div>

        {/* 5. Translation & Transliteration Size Scale */}
        {showAuxScale && (
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-stone-600">Translation &amp; Transliteration Size</span>
              <span className="font-mono-tabular font-medium text-stone-900">
                {Math.round(auxScale * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0.58}
              max={1.05}
              step={0.02}
              value={auxScale}
              onChange={(e) => onUpdate({ auxFontScale: parseFloat(e.target.value) })}
              aria-label="Translation and transliteration font size scale"
              className="w-full accent-stone-900"
            />
          </div>
        )}

        {/* 6. Typography Toggles & Text Alignment */}
        <div className="divide-y divide-stone-200/70 pt-1">
          <div className="flex items-center justify-between py-2">
            <span className="text-xs font-medium text-stone-800">
              Vowel Marks (Nikud){' '}
              <span
                dir="rtl"
                className="ml-1 text-[11px] text-stone-400"
                style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
              >
                נִקּוּד
              </span>
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={values.showNikud}
              onClick={() => onUpdate({ showNikud: !values.showNikud })}
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                values.showNikud ? 'bg-stone-900' : 'bg-stone-300'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                  values.showNikud ? 'translate-x-4.5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-xs font-medium text-stone-800">Emphasize Opening Words</span>
            <button
              type="button"
              role="switch"
              aria-checked={values.emphasizeOpeningWords}
              onClick={() =>
                onUpdate({ emphasizeOpeningWords: !values.emphasizeOpeningWords })
              }
              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                values.emphasizeOpeningWords ? 'bg-stone-900' : 'bg-stone-300'
              }`}
            >
              <span
                className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                  values.emphasizeOpeningWords ? 'translate-x-4.5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          {extraToggles}
        </div>

        <div>
          <span className="mb-1.5 block text-xs font-medium text-stone-600">Text Alignment</span>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
            {(
              [
                ['right', 'Right', AlignRight],
                ['justify', 'Justify', AlignJustify],
                ['center', 'Center', AlignCenter],
              ] as [TextAlignMode, string, React.ComponentType<{ className?: string }>][]
            ).map(([align, label, Icon]) => (
              <button
                key={align}
                type="button"
                onClick={() => onUpdate({ textAlign: align })}
                className={`flex items-center justify-center gap-1 rounded py-1.5 text-xs font-medium transition-colors ${
                  values.textAlign === align
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="h-px bg-stone-200/80" />

      {/* Visual Body Hebrew Typeface Picker with Category Filter */}
      <div>
        <div className="mb-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
            Body Hebrew Typeface
          </h3>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-stone-500">
            12 curated book, siddur, calligraphic, Rashi, and editorial faces
          </p>
        </div>
        <div className="mb-2.5 grid grid-cols-4 gap-1 rounded-lg bg-stone-200/60 p-1">
          {(
            [
              { id: 'all', label: 'All (12)' },
              { id: 'Traditional Siddur', label: 'Siddur' },
              { id: 'Scholarly & Script', label: 'Scholarly' },
              { id: 'Refined Editorial', label: 'Editorial' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFontCategoryFilter(cat.id)}
              className={`rounded-md px-1.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                fontCategoryFilter === cat.id
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <div className="space-y-1.5">
          {filteredFonts.map((font) => {
            const active = values.hebrewFont === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => onUpdate({ hebrewFont: font.id as HebrewFontId })}
                className={`w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                  active
                    ? 'border-stone-900 bg-white shadow-xs'
                    : 'border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-stone-900">{font.name}</div>
                    <div className="text-[11px] text-stone-500">{font.category}</div>
                  </div>
                  <div
                    dir="rtl"
                    className="shrink-0 text-base text-stone-900"
                    style={{ fontFamily: font.family }}
                  >
                    {specimenHebrew}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
