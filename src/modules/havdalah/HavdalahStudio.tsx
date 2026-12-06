import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Eye,
  Maximize2,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AppLanguage, TranslationLanguage, UI_STRINGS } from '../../data/languages';
import { NUSACH_META, NUSACH_ORDER } from '../../data/liturgy';
import { HEBREW_FONTS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset, DivineNameFormat, Orientation, PrintSides } from '../../types/card';
import { HavdalahCardSheet } from './HavdalahCardSheet';
import { HavdalahInspectorPanel, HavdalahInspectorTab } from './HavdalahInspectorPanel';
import {
  BLESSINGS_VS_ZEMIROT_PAGES,
  DEFAULT_HAVDALAH_CONFIG,
  sanitizeHavdalahParagraphFonts,
} from './presets';
import {
  HavdalahCardConfig,
  HavdalahSectionPageKey,
  HavdalahSectionToggles,
} from './types';

const HAVDALAH_STORAGE_KEY = 'siddur_press_havdalah_card_v1';
let lastHandledHavdalahLangTick = 0;

function sanitizeDivineName(value: unknown): DivineNameFormat {
  return value === 'heh' ? 'heh' : 'double_yud';
}

function loadSavedHavdalahConfig(): HavdalahCardConfig {
  try {
    const raw = localStorage.getItem(HAVDALAH_STORAGE_KEY);
    if (!raw) return DEFAULT_HAVDALAH_CONFIG;
    const parsed = JSON.parse(raw) as Partial<HavdalahCardConfig>;
    const migratedLangs: TranslationLanguage[] = Array.isArray(parsed.translationLanguages)
      ? parsed.translationLanguages
      : parsed.languageMode === 'hebrew_english'
      ? ['en']
      : DEFAULT_HAVDALAH_CONFIG.translationLanguages;
    return {
      ...DEFAULT_HAVDALAH_CONFIG,
      ...parsed,
      translationLanguages: migratedLangs,
      showTransliteration: Boolean(parsed.showTransliteration),
      transliterationStyle:
        parsed.transliterationStyle ?? DEFAULT_HAVDALAH_CONFIG.transliterationStyle,
      auxFontScale:
        typeof parsed.auxFontScale === 'number'
          ? parsed.auxFontScale
          : DEFAULT_HAVDALAH_CONFIG.auxFontScale,
      divineName: sanitizeDivineName(parsed.divineName),
      hebrewFont: sanitizeHebrewFontId(parsed.hebrewFont, DEFAULT_HAVDALAH_CONFIG.hebrewFont),
      secondaryHebrewFont: sanitizeHebrewFontId(
        parsed.secondaryHebrewFont,
        DEFAULT_HAVDALAH_CONFIG.secondaryHebrewFont
      ),
      headingFont: sanitizeHebrewFontId(parsed.headingFont, DEFAULT_HAVDALAH_CONFIG.headingFont),
      paragraphFonts: sanitizeHavdalahParagraphFonts(parsed.paragraphFonts),
      printSides: parsed.printSides === 'double' ? 'double' : 'single',
      orientation: parsed.orientation === 'landscape' ? 'landscape' : 'portrait',
      sections: {
        ...DEFAULT_HAVDALAH_CONFIG.sections,
        ...(parsed.sections ?? {}),
      },
      sectionPages: {
        ...BLESSINGS_VS_ZEMIROT_PAGES,
        ...(parsed.sectionPages ?? {}),
      },
      colors: {
        ...DEFAULT_HAVDALAH_CONFIG.colors,
        ...(parsed.colors ?? {}),
      },
    };
  } catch {
    return DEFAULT_HAVDALAH_CONFIG;
  }
}

interface BinaryBound {
  low: number;
  high: number;
  best: number;
  current: number;
}

interface HavdalahStudioProps {
  resetSignal: number;
  onPrintSidesChange?: (isDouble: boolean) => void;
  uiLang?: AppLanguage;
  headerLangSync?: { lang: AppLanguage; tick: number } | null;
}

export const HavdalahStudio: React.FC<HavdalahStudioProps> = ({
  resetSignal,
  onPrintSidesChange,
  uiLang = 'en',
  headerLangSync = null,
}) => {
  const ui = UI_STRINGS[uiLang];
  const [config, setConfig] = useState<HavdalahCardConfig>(loadSavedHavdalahConfig);
  const [activeTab, setActiveTab] = useState<HavdalahInspectorTab>('liturgy');
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [fitScale, setFitScale] = useState<number>(0.68);
  const [frontOverflowPx, setFrontOverflowPx] = useState<number>(0);
  const [backOverflowPx, setBackOverflowPx] = useState<number>(0);
  const [isAutoFitting, setIsAutoFitting] = useState<boolean>(false);
  const [autoFitTick, setAutoFitTick] = useState<number>(0);
  const [mobilePanelOpen, setMobilePanelOpen] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<boolean>(false);

  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const frontOverflowRef = useRef<number>(0);
  const backOverflowRef = useRef<number>(0);
  const lastResetSignalRef = useRef<number>(resetSignal);

  const autoFitStateRef = useRef<{
    active: boolean;
    isDouble: boolean;
    step: number;
    front: BinaryBound;
    back: BinaryBound;
  }>({
    active: false,
    isDouble: false,
    step: 0,
    front: { low: 6.0, high: 22, best: 6.0, current: 12 },
    back: { low: 6.0, high: 22, best: 6.0, current: 12 },
  });

  const isDoubleSided = config.printSides === 'double';

  useEffect(() => {
    onPrintSidesChange?.(isDoubleSided);
  }, [isDoubleSided, onPrintSidesChange]);

  useEffect(() => {
    try {
      localStorage.setItem(HAVDALAH_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    if (resetSignal !== lastResetSignalRef.current) {
      lastResetSignalRef.current = resetSignal;
      setConfig(DEFAULT_HAVDALAH_CONFIG);
      setZoomMode('fit');
    }
  }, [resetSignal]);

  useEffect(() => {
    if (!headerLangSync || headerLangSync.tick === lastHandledHavdalahLangTick) return;
    lastHandledHavdalahLangTick = headerLangSync.tick;
    const lang = headerLangSync.lang;
    setConfig((prev) => {
      if (lang === 'he') {
        return { ...prev, translationLanguages: [], languageMode: 'hebrew_only' };
      }
      return {
        ...prev,
        translationLanguages: [lang],
        languageMode: 'hebrew_english',
        ...(lang === 'ru' && prev.showTransliteration
          ? { transliterationStyle: 'cyrillic' as const }
          : {}),
      };
    });
  }, [headerLangSync]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setPreviewMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const styleId = 'dynamic-letter-page-orientation';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: letter ${config.orientation}; margin: 0; } }`;
  }, [config.orientation]);

  useEffect(() => {
    const container = canvasViewportRef.current;
    if (!container) return;
    const isPortrait = config.orientation === 'portrait';
    const sheetW = isPortrait ? 816 : 1056;
    const sheetH = isPortrait ? 1056 : 816;

    const recalc = () => {
      const availW = Math.max(320, container.clientWidth - 64);
      const availH = Math.max(320, container.clientHeight - (isDoubleSided ? 96 : 64));
      const sideBySide = isDoubleSided && isPortrait && container.clientWidth >= 900;
      const targetW = sideBySide ? sheetW * 2 + 40 : sheetW;
      const next = Math.min(availW / targetW, availH / sheetH, 1.15);
      setFitScale(Math.max(0.28, Number(next.toFixed(3))));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(container);
    return () => ro.disconnect();
  }, [config.orientation, isDoubleSided]);

  const handleUpdate = useCallback((patch: Partial<HavdalahCardConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const triggerAutoFit = useCallback((forDouble: boolean) => {
    const mid = 14.0;
    autoFitStateRef.current = {
      active: true,
      isDouble: forDouble,
      step: 0,
      front: { low: 6.0, high: 22, best: 6.0, current: mid },
      back: { low: 6.0, high: 22, best: 6.0, current: mid },
    };
    setIsAutoFitting(true);
    setConfig((prev) => ({
      ...prev,
      fontSizePt: mid,
      ...(forDouble ? { backFontSizePt: mid } : {}),
    }));
    setAutoFitTick((t) => t + 1);
  }, []);

  const startAutoFit = useCallback(() => {
    triggerAutoFit(config.printSides === 'double');
  }, [config.printSides, triggerAutoFit]);

  useEffect(() => {
    const state = autoFitStateRef.current;
    if (!state.active || autoFitTick === 0) return;

    const advance = (b: BinaryBound, overflow: number): BinaryBound => {
      let { low, high, best } = b;
      if (overflow === 0) {
        best = Math.max(best, b.current);
        low = b.current;
      } else {
        high = b.current;
      }
      return { low, high, best, current: Number(((low + high) / 2).toFixed(2)) };
    };

    state.front = advance(state.front, frontOverflowRef.current);
    if (state.isDouble) {
      state.back = advance(state.back, backOverflowRef.current);
    }
    state.step += 1;

    const frontDone = state.front.high - state.front.low < 0.16;
    const backDone = !state.isDouble || state.back.high - state.back.low < 0.16;

    if (state.step >= 9 || (frontDone && backDone)) {
      state.active = false;
      setIsAutoFitting(false);
      const finalFront = Math.max(6.0, Math.floor((state.front.best - 0.15) * 10) / 10);
      const finalBack = Math.max(6.0, Math.floor((state.back.best - 0.15) * 10) / 10);
      setConfig((prev) => ({
        ...prev,
        fontSizePt: finalFront,
        ...(state.isDouble ? { backFontSizePt: finalBack } : {}),
      }));
      return;
    }

    const nextFront = state.front.current;
    const nextBack = state.back.current;
    const frameId = requestAnimationFrame(() => {
      setConfig((prev) => ({
        ...prev,
        fontSizePt: nextFront,
        ...(state.isDouble ? { backFontSizePt: nextBack } : {}),
      }));
      setAutoFitTick((t) => t + 1);
    });
    return () => cancelAnimationFrame(frameId);
  }, [autoFitTick]);

  const handleFrontOverflow = useCallback((px: number) => {
    frontOverflowRef.current = px;
    setFrontOverflowPx(px);
  }, []);

  const handleBackOverflow = useCallback((px: number) => {
    backOverflowRef.current = px;
    setBackOverflowPx(px);
  }, []);

  const handleToggleSection = useCallback((key: keyof HavdalahSectionToggles) => {
    setConfig((prev) => ({
      ...prev,
      sections: { ...prev.sections, [key]: !prev.sections[key] },
    }));
  }, []);

  const handleSetPrintSides = useCallback(
    (sides: PrintSides) => {
      setConfig((prev) => ({ ...prev, printSides: sides }));
      if (sides === 'single') {
        backOverflowRef.current = 0;
        setBackOverflowPx(0);
      }
      requestAnimationFrame(() => triggerAutoFit(sides === 'double'));
    },
    [triggerAutoFit]
  );

  const handleMoveSectionPage = useCallback(
    (key: HavdalahSectionPageKey, page: 1 | 2) => {
      let promoted = false;
      setConfig((prev) => {
        if (prev.printSides === 'single' && page === 2) {
          promoted = true;
          return {
            ...prev,
            printSides: 'double',
            sectionPages: { ...prev.sectionPages, [key]: 2 },
          };
        }
        return {
          ...prev,
          sectionPages: { ...prev.sectionPages, [key]: page },
        };
      });
      if (promoted) {
        requestAnimationFrame(() => triggerAutoFit(true));
      }
    },
    [triggerAutoFit]
  );

  const handleApplySplitPreset = useCallback(
    (mode: 'one_page_classic' | 'duplex_with_songs') => {
      if (mode === 'one_page_classic') {
        setConfig((prev) => ({
          ...prev,
          printSides: 'single',
          layoutMode: 'single',
          sections: {
            opening: true,
            wine: true,
            besamim: true,
            flame: true,
            havdalahBlessing: true,
            leishevBaSukkah: prev.sections.leishevBaSukkah,
            alHagefen: true,
            eliyahu: false,
            hamavdil: false,
            veyitenLecha: true,
          },
        }));
        backOverflowRef.current = 0;
        setBackOverflowPx(0);
        requestAnimationFrame(() => triggerAutoFit(false));
      } else {
        setConfig((prev) => ({
          ...prev,
          printSides: 'double',
          layoutMode: 'single',
          sections: {
            opening: true,
            wine: true,
            besamim: true,
            flame: true,
            havdalahBlessing: true,
            leishevBaSukkah: prev.sections.leishevBaSukkah,
            alHagefen: true,
            eliyahu: true,
            hamavdil: true,
            veyitenLecha: true,
          },
          sectionPages: { ...BLESSINGS_VS_ZEMIROT_PAGES },
        }));
        requestAnimationFrame(() => triggerAutoFit(true));
      }
    },
    [triggerAutoFit]
  );

  const handleApplyDesignPreset = useCallback((preset: DesignPreset) => {
    setConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      colors: { ...preset.colors },
      borderStyle: preset.borderStyle,
      emblemStyle: preset.emblemStyle,
      paperTexture: preset.paperTexture,
      hebrewFont: preset.hebrewFont,
      headingFont: preset.headingFont,
      headerStyle: preset.headerStyle,
      dividerStyle: preset.dividerStyle,
    }));
  }, []);

  const handleUpdateColor = useCallback(
    (key: keyof HavdalahCardConfig['colors'], value: string) => {
      setConfig((prev) => ({
        ...prev,
        presetId: 'custom',
        colors: { ...prev.colors, [key]: value },
      }));
    },
    []
  );

  const backSheetConfig = useMemo<HavdalahCardConfig>(
    () => ({ ...config, fontSizePt: config.backFontSizePt }),
    [config]
  );

  const totalOverflow = isDoubleSided
    ? Math.max(frontOverflowPx, backOverflowPx)
    : frontOverflowPx;
  const activeScale = zoomMode === 'fit' ? fitScale : zoomMode;
  const sheetW = config.orientation === 'portrait' ? 816 : 1056;
  const sheetH = config.orientation === 'portrait' ? 1056 : 816;
  const activeFontName =
    HEBREW_FONTS.find((f) => f.id === config.hebrewFont)?.name ?? 'Frank Ruhl Libre';

  return (
    <div className="print-workspace-main flex min-h-0 flex-1 flex-col lg:flex-row">
      <div className="hidden h-full lg:block">
        <HavdalahInspectorPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          config={config}
          onUpdate={handleUpdate}
          onToggleSection={handleToggleSection}
          onSetPrintSides={handleSetPrintSides}
          onMoveSectionPage={handleMoveSectionPage}
          onApplySplitPreset={handleApplySplitPreset}
          onApplyDesignPreset={handleApplyDesignPreset}
          onUpdateColor={handleUpdateColor}
          onAutoFit={startAutoFit}
          isAutoFitting={isAutoFitting}
          previewMode={previewMode}
          onTogglePreviewMode={() => setPreviewMode((p) => !p)}
          uiLang={uiLang}
        />
      </div>

      {mobilePanelOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div className="h-full w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 bg-[#FBF9F5] px-4 py-3">
              <span className="text-sm font-semibold text-stone-900">{ui.customize}</span>
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                className="rounded-md px-2.5 py-1 text-xs font-medium text-stone-600 hover:bg-stone-200/70"
              >
                {ui.done}
              </button>
            </div>
            <div className="h-[calc(100%-49px)]">
              <HavdalahInspectorPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                config={config}
                onUpdate={handleUpdate}
                onToggleSection={handleToggleSection}
                onSetPrintSides={handleSetPrintSides}
                onMoveSectionPage={handleMoveSectionPage}
                onApplySplitPreset={handleApplySplitPreset}
                onApplyDesignPreset={handleApplyDesignPreset}
                onUpdateColor={handleUpdateColor}
                onAutoFit={startAutoFit}
                isAutoFitting={isAutoFitting}
                previewMode={previewMode}
                onTogglePreviewMode={() => setPreviewMode((p) => !p)}
                uiLang={uiLang}
              />
            </div>
          </div>
          <div
            className="flex-1 bg-stone-950/35"
            onClick={() => setMobilePanelOpen(false)}
            aria-hidden="true"
          />
        </div>
      )}

      <main className="flex min-w-0 flex-1 flex-col">
        <div className="no-print flex flex-wrap items-center justify-between gap-2.5 border-b border-stone-200/90 bg-[#F6F3EC] px-4 py-2.5 lg:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobilePanelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50 lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{ui.customize}</span>
            </button>

            <div className="flex items-center gap-1 rounded-md bg-stone-200/70 p-0.5">
              {NUSACH_ORDER.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleUpdate({ nusach: n })}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    config.nusach === n
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {NUSACH_META[n].shortLabel}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              <button
                type="button"
                onClick={() => handleSetPrintSides('single')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                  !isDoubleSided
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.onePage}
              </button>
              <button
                type="button"
                onClick={() => handleSetPrintSides('double')}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                  isDoubleSided
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.twoPages}
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              {(['portrait', 'landscape'] as Orientation[]).map((o) => (
                <button
                  key={o}
                  type="button"
                  onClick={() => handleUpdate({ orientation: o })}
                  className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap ${
                    config.orientation === o
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {o === 'portrait' ? ui.portrait : ui.landscape}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {totalOverflow > 0 ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{isDoubleSided ? ui.overflowsSide : ui.overflowsOne}</span>
              </span>
            ) : (
              <span className="hidden xl:inline-flex items-center gap-1 text-xs text-stone-500">
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                <span>{isDoubleSided ? ui.fitsTwoPages : ui.fitsOnePage}</span>
              </span>
            )}

            <button
              type="button"
              onClick={startAutoFit}
              disabled={isAutoFitting}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 whitespace-nowrap hover:bg-stone-50 disabled:opacity-60"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{isAutoFitting ? ui.fitting : isDoubleSided ? ui.autoFitBoth : ui.autoFit}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
                previewMode
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{previewMode ? ui.exitPreview : ui.preview}</span>
            </button>

            <div className="hidden md:flex items-center gap-1 rounded-md border border-stone-300 bg-white px-1.5 py-1">
              <button
                type="button"
                onClick={() => setZoomMode(Math.max(0.35, Number((activeScale - 0.1).toFixed(2))))}
                className="rounded p-0.5 text-stone-600 hover:bg-stone-100"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomMode('fit')}
                className="px-1.5 font-mono-tabular text-[11px] font-medium text-stone-700 hover:text-stone-950"
              >
                {Math.round(activeScale * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoomMode(Math.min(1.5, Number((activeScale + 0.1).toFixed(2))))}
                className="rounded p-0.5 text-stone-600 hover:bg-stone-100"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={canvasViewportRef}
          className="print-canvas-wrapper studio-scroll flex flex-1 items-start justify-center overflow-auto bg-[#E6E2D9] p-6 sm:p-8"
        >
          <div
            className={`print-sheets-stack flex ${
              isDoubleSided && config.orientation === 'portrait'
                ? 'flex-col xl:flex-row'
                : 'flex-col'
            } items-center gap-8`}
          >
            <div className={`print-sheet-wrapper ${isDoubleSided ? 'print-page-break' : ''}`}>
              {isDoubleSided && !previewMode && (
                <div className="no-print mb-2 flex items-center justify-between text-xs text-stone-600">
                  <span className="font-semibold">Side 1 — Havdalah Blessings</span>
                  <span className="font-mono-tabular text-[11px] text-stone-500">
                    {config.fontSizePt}pt · {activeFontName}
                  </span>
                </div>
              )}
              <div
                className="print-sheet-scaler"
                style={{
                  width: `${Math.round(sheetW * activeScale)}px`,
                  height: `${Math.round(sheetH * activeScale)}px`,
                }}
              >
                <div
                  className="print-sheet-inner origin-top-left"
                  style={{
                    width: `${sheetW}px`,
                    height: `${sheetH}px`,
                    transform: `scale(${activeScale})`,
                  }}
                >
                  <HavdalahCardSheet
                    config={config}
                    pageFilter={isDoubleSided ? 1 : undefined}
                    previewMode={previewMode}
                    onOverflowChange={handleFrontOverflow}
                  />
                </div>
              </div>
            </div>

            {isDoubleSided && (
              <div className="print-sheet-wrapper">
                {!previewMode && (
                  <div className="no-print mb-2 flex items-center justify-between text-xs text-stone-600">
                    <span className="font-semibold">Side 2 — Al HaGefen, Veyiten Lecha &amp; Hymns</span>
                    <span className="font-mono-tabular text-[11px] text-stone-500">
                      {config.backFontSizePt}pt · {activeFontName}
                    </span>
                  </div>
                )}
                <div
                  className="print-sheet-scaler"
                  style={{
                    width: `${Math.round(sheetW * activeScale)}px`,
                    height: `${Math.round(sheetH * activeScale)}px`,
                  }}
                >
                  <div
                    className="print-sheet-inner origin-top-left"
                    style={{
                      width: `${sheetW}px`,
                      height: `${sheetH}px`,
                      transform: `scale(${activeScale})`,
                    }}
                  >
                    <HavdalahCardSheet
                      config={backSheetConfig}
                      pageFilter={2}
                      previewMode={previewMode}
                      onOverflowChange={handleBackOverflow}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="no-print hidden sm:flex items-center justify-between border-t border-stone-200/90 bg-[#FBF9F5] px-5 py-1.5 text-[11px] text-stone-500">
          <div className="flex items-center gap-2">
            <Ruler className="h-3 w-3" />
            <span className="font-mono-tabular">
              {config.orientation === 'portrait' ? '8.5" × 11"' : '11" × 8.5"'}
            </span>
            <span>·</span>
            <span>{NUSACH_META[config.nusach].label}</span>
            <span>·</span>
            <span>{activeFontName}</span>
          </div>
          <button
            type="button"
            onClick={() => setConfig(DEFAULT_HAVDALAH_CONFIG)}
            className="inline-flex items-center gap-1 text-stone-500 hover:text-stone-900"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{ui.navReset}</span>
          </button>
        </div>
      </main>
    </div>
  );
};
