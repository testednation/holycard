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
import { MiSheberachCardSheet } from './MiSheberachCardSheet';
import {
  MiSheberachInspectorPanel,
  MiSheberachInspectorTab,
} from './MiSheberachInspectorPanel';
import {
  DEFAULT_MISHEBERACH_CONFIG,
  MEN_VS_WOMEN_PAGES,
  sanitizeMiSheberachParagraphFonts,
  SINGULAR_VS_PLURAL_PAGES,
} from './presets';
import {
  MiSheberachCardConfig,
  MiSheberachOccasion,
  MiSheberachSectionPageKey,
  MiSheberachSectionToggles,
} from './types';

const MISHEBERACH_STORAGE_KEY = 'siddur_press_misheberach_card_v1';
let lastHandledMiSheberachLangTick = 0;

function sanitizeDivineName(value: unknown): DivineNameFormat {
  return value === 'heh' ? 'heh' : 'double_yud';
}

function loadSavedConfig(): MiSheberachCardConfig {
  try {
    const raw = localStorage.getItem(MISHEBERACH_STORAGE_KEY);
    if (!raw) return DEFAULT_MISHEBERACH_CONFIG;
    const parsed = JSON.parse(raw) as Partial<MiSheberachCardConfig>;
    const migratedLangs: TranslationLanguage[] = Array.isArray(parsed.translationLanguages)
      ? parsed.translationLanguages
      : parsed.languageMode === 'hebrew_english'
      ? ['en']
      : DEFAULT_MISHEBERACH_CONFIG.translationLanguages;
    return {
      ...DEFAULT_MISHEBERACH_CONFIG,
      ...parsed,
      translationLanguages: migratedLangs,
      showTransliteration: Boolean(parsed.showTransliteration),
      transliterationStyle:
        parsed.transliterationStyle ?? DEFAULT_MISHEBERACH_CONFIG.transliterationStyle,
      auxFontScale:
        typeof parsed.auxFontScale === 'number'
          ? parsed.auxFontScale
          : DEFAULT_MISHEBERACH_CONFIG.auxFontScale,
      divineName: sanitizeDivineName(parsed.divineName),
      hebrewFont: sanitizeHebrewFontId(parsed.hebrewFont, DEFAULT_MISHEBERACH_CONFIG.hebrewFont),
      secondaryHebrewFont: sanitizeHebrewFontId(
        parsed.secondaryHebrewFont,
        DEFAULT_MISHEBERACH_CONFIG.secondaryHebrewFont
      ),
      headingFont: sanitizeHebrewFontId(parsed.headingFont, DEFAULT_MISHEBERACH_CONFIG.headingFont),
      paragraphFonts: sanitizeMiSheberachParagraphFonts(parsed.paragraphFonts),
      printSides: parsed.printSides === 'double' ? 'double' : 'single',
      orientation: parsed.orientation === 'portrait' ? 'portrait' : 'landscape',
      sections: {
        ...DEFAULT_MISHEBERACH_CONFIG.sections,
        ...(parsed.sections ?? {}),
      },
      sectionPages: {
        ...SINGULAR_VS_PLURAL_PAGES,
        ...(parsed.sectionPages ?? {}),
      },
      customNames: {
        ...DEFAULT_MISHEBERACH_CONFIG.customNames,
        ...(parsed.customNames ?? {}),
      },
      colors: {
        ...DEFAULT_MISHEBERACH_CONFIG.colors,
        ...(parsed.colors ?? {}),
      },
    };
  } catch {
    return DEFAULT_MISHEBERACH_CONFIG;
  }
}

interface BinaryBound {
  low: number;
  high: number;
  best: number;
  current: number;
}

interface MiSheberachStudioProps {
  resetSignal: number;
  onPrintSidesChange?: (isDouble: boolean) => void;
  uiLang?: AppLanguage;
  headerLangSync?: { lang: AppLanguage; tick: number } | null;
}

export const MiSheberachStudio: React.FC<MiSheberachStudioProps> = ({
  resetSignal,
  onPrintSidesChange,
  uiLang = 'en',
  headerLangSync = null,
}) => {
  const ui = UI_STRINGS[uiLang];
  const [config, setConfig] = useState<MiSheberachCardConfig>(loadSavedConfig);
  const [activeTab, setActiveTab] = useState<MiSheberachInspectorTab>('liturgy');
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [fitScale, setFitScale] = useState<number>(0.72);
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
    front: { low: 6.5, high: 20, best: 6.5, current: 11 },
    back: { low: 6.5, high: 20, best: 6.5, current: 11 },
  });

  const isDoubleSided = config.printSides === 'double';

  useEffect(() => {
    onPrintSidesChange?.(isDoubleSided);
  }, [isDoubleSided, onPrintSidesChange]);

  useEffect(() => {
    try {
      localStorage.setItem(MISHEBERACH_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    if (resetSignal !== lastResetSignalRef.current) {
      lastResetSignalRef.current = resetSignal;
      setConfig(DEFAULT_MISHEBERACH_CONFIG);
      setZoomMode('fit');
    }
  }, [resetSignal]);

  // Sync card language when header flag is changed with "Show selected language on cards"
  useEffect(() => {
    if (!headerLangSync || headerLangSync.tick === lastHandledMiSheberachLangTick) return;
    lastHandledMiSheberachLangTick = headerLangSync.tick;
    const lang = headerLangSync.lang;
    setConfig((prev) => {
      if (lang === 'he') {
        return {
          ...prev,
          translationLanguages: [],
          languageMode: 'hebrew_only',
        };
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
    const container = canvasViewportRef.current;
    if (!container) return;

    const isPortrait = config.orientation === 'portrait';
    const sheetW = isPortrait ? 816 : 1056;
    const sheetH = isPortrait ? 1056 : 816;
    const isDouble = config.printSides === 'double';

    const recalc = () => {
      const availW = Math.max(320, container.clientWidth - 64);
      const availH = Math.max(320, container.clientHeight - 72);
      const sideBySide = isDouble && isPortrait && container.clientWidth >= 1040;
      const targetW = sideBySide ? sheetW * 2 + 32 : sheetW;
      const targetH = isDouble ? sheetH + 26 : sheetH;
      const scaleW = availW / targetW;
      const scaleH = availH / targetH;
      const next = Math.min(scaleW, scaleH, 1.05);
      setFitScale(Math.max(0.32, Math.round(next * 100) / 100));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(container);
    return () => ro.disconnect();
  }, [config.orientation, config.printSides]);

  const handleFrontOverflow = useCallback((px: number) => {
    frontOverflowRef.current = px;
    setFrontOverflowPx(px);
  }, []);

  const handleBackOverflow = useCallback((px: number) => {
    backOverflowRef.current = px;
    setBackOverflowPx(px);
  }, []);

  const triggerAutoFit = useCallback((forDouble: boolean) => {
    const front: BinaryBound = { low: 6.5, high: 20.0, best: 6.5, current: 11.5 };
    const back: BinaryBound = { low: 6.5, high: 20.0, best: 6.5, current: 11.5 };
    autoFitStateRef.current = {
      active: true,
      isDouble: forDouble,
      step: 0,
      front,
      back,
    };
    setIsAutoFitting(true);
    setConfig((prev) => ({
      ...prev,
      fontSizePt: front.current,
      ...(forDouble ? { backFontSizePt: back.current } : {}),
    }));
    setAutoFitTick((t) => t + 1);
  }, []);

  const startAutoFit = useCallback(() => {
    triggerAutoFit(config.printSides === 'double');
  }, [config.printSides, triggerAutoFit]);

  useEffect(() => {
    const state = autoFitStateRef.current;
    if (!state.active) return;

    const timer = window.setTimeout(() => {
      const updateBound = (b: BinaryBound, overflow: number) => {
        if (overflow <= 2) {
          b.best = Math.max(b.best, b.current);
          b.low = b.current;
        } else {
          b.high = b.current;
        }
        b.current = Math.round(((b.low + b.high) / 2) * 10) / 10;
      };

      updateBound(state.front, frontOverflowRef.current);
      if (state.isDouble) {
        updateBound(state.back, backOverflowRef.current);
      }

      state.step += 1;
      const frontDone = state.front.high - state.front.low < 0.2;
      const backDone = !state.isDouble || state.back.high - state.back.low < 0.2;

      if (state.step >= 10 || (frontDone && backDone)) {
        state.active = false;
        setIsAutoFitting(false);
        setConfig((prev) => ({
          ...prev,
          fontSizePt: state.front.best,
          ...(state.isDouble ? { backFontSizePt: state.back.best } : {}),
        }));
        return;
      }

      setConfig((prev) => ({
        ...prev,
        fontSizePt: state.front.current,
        ...(state.isDouble ? { backFontSizePt: state.back.current } : {}),
      }));
      setAutoFitTick((t) => t + 1);
    }, 55);

    return () => window.clearTimeout(timer);
  }, [autoFitTick]);

  const handleUpdate = useCallback((patch: Partial<MiSheberachCardConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSetOrientation = useCallback(
    (orientation: Orientation) => {
      setConfig((prev) => ({ ...prev, orientation }));
      requestAnimationFrame(() => triggerAutoFit(config.printSides === 'double'));
    },
    [config.printSides, triggerAutoFit]
  );

  const handleToggleSection = useCallback((key: keyof MiSheberachSectionToggles) => {
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [key]: !prev.sections[key],
      },
    }));
  }, []);

  const handleSetPrintSides = useCallback(
    (sides: PrintSides) => {
      if (sides === 'single') {
        backOverflowRef.current = 0;
        setBackOverflowPx(0);
      }
      setConfig((prev) => ({ ...prev, printSides: sides }));
      requestAnimationFrame(() => triggerAutoFit(sides === 'double'));
    },
    [triggerAutoFit]
  );

  const handleMoveSectionPage = useCallback(
    (key: MiSheberachSectionPageKey, page: 1 | 2) => {
      let promoted = false;
      setConfig((prev) => {
        if (prev.printSides === 'single' && page === 2) {
          promoted = true;
          return {
            ...prev,
            printSides: 'double',
            sectionPages: {
              manSingular: 1,
              womanSingular: 1,
              menPlural: 1,
              womenPlural: 1,
              psalm121: 1,
              [key]: 2,
            },
          };
        }
        return {
          ...prev,
          sectionPages: {
            ...prev.sectionPages,
            [key]: page,
          },
        };
      });
      if (promoted) {
        requestAnimationFrame(() => triggerAutoFit(true));
      }
    },
    [triggerAutoFit]
  );

  const handleApplyDoubleSplit = useCallback(
    (mode: 'singular_vs_plural' | 'men_vs_women') => {
      setConfig((prev) => ({
        ...prev,
        printSides: 'double',
        sectionPages:
          mode === 'singular_vs_plural'
            ? { ...SINGULAR_VS_PLURAL_PAGES }
            : { ...MEN_VS_WOMEN_PAGES },
      }));
      requestAnimationFrame(() => triggerAutoFit(true));
    },
    [triggerAutoFit]
  );

  const handleApplyPreset = useCallback((preset: DesignPreset) => {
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
    (key: keyof MiSheberachCardConfig['colors'], value: string) => {
      setConfig((prev) => ({
        ...prev,
        colors: {
          ...prev.colors,
          [key]: value,
        },
      }));
    },
    []
  );

  const backSheetConfig = useMemo<MiSheberachCardConfig>(
    () => ({
      ...config,
      fontSizePt: config.backFontSizePt,
    }),
    [config]
  );

  const summarizePage = useCallback(
    (page: 1 | 2): string => {
      const parts: string[] = [];
      if (config.sections.manSingular && config.sectionPages.manSingular === page) {
        parts.push('Man');
      }
      if (config.sections.womanSingular && config.sectionPages.womanSingular === page) {
        parts.push('Woman');
      }
      if (config.sections.menPlural && config.sectionPages.menPlural === page) {
        parts.push('Men Plural');
      }
      if (config.sections.womenPlural && config.sectionPages.womenPlural === page) {
        parts.push('Women Plural');
      }
      if (config.sections.psalm121 && config.sectionPages.psalm121 === page) {
        parts.push('Psalm 121');
      }
      return parts.length > 0 ? parts.join(' · ') : 'Empty Side';
    },
    [config.sections, config.sectionPages]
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
      {/* Desktop Inspector */}
      <div className="hidden h-full lg:block">
        <MiSheberachInspectorPanel
          activeTab={activeTab}
          onTabChange={setActiveTab}
          config={config}
          onUpdate={handleUpdate}
          onToggleSection={handleToggleSection}
          onSetPrintSides={handleSetPrintSides}
          onMoveSectionPage={handleMoveSectionPage}
          onApplyDoubleSplit={handleApplyDoubleSplit}
          onApplyPreset={handleApplyPreset}
          onUpdateColor={handleUpdateColor}
          onAutoFit={startAutoFit}
          isAutoFitting={isAutoFitting}
          uiLang={uiLang}
        />
      </div>

      {/* Mobile Inspector Drawer */}
      {mobilePanelOpen && (
        <div className="no-print fixed inset-0 z-40 flex lg:hidden">
          <div className="h-full w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200 bg-[#FBF9F5] px-4 py-3">
              <span className="text-sm font-semibold text-stone-900">{ui.customize}</span>
              <button
                type="button"
                onClick={() => setMobilePanelOpen(false)}
                className="rounded-md px-2.5 py-1 text-xs font-medium text-stone-600 hover:bg-stone-200/70 hover:text-stone-950"
              >
                {ui.done}
              </button>
            </div>
            <div className="h-[calc(100%-49px)]">
              <MiSheberachInspectorPanel
                activeTab={activeTab}
                onTabChange={setActiveTab}
                config={config}
                onUpdate={handleUpdate}
                onToggleSection={handleToggleSection}
                onSetPrintSides={handleSetPrintSides}
                onMoveSectionPage={handleMoveSectionPage}
                onApplyDoubleSplit={handleApplyDoubleSplit}
                onApplyPreset={handleApplyPreset}
                onUpdateColor={handleUpdateColor}
                onAutoFit={startAutoFit}
                isAutoFitting={isAutoFitting}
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

      {/* Main Drafting Desk */}
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 bg-[#F6F3EC] px-4 py-2.5 lg:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobilePanelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50 lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{ui.customize}</span>
            </button>

            {/* Quick Nusach Switcher */}
            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              {NUSACH_ORDER.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleUpdate({ nusach: n })}
                  className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    config.nusach === n
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {NUSACH_META[n].shortLabel}
                </button>
              ))}
            </div>

            {/* 1 Page / 2 Pages */}
            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              <button
                type="button"
                onClick={() => handleSetPrintSides('single')}
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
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
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  isDoubleSided
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.twoPages}
              </button>
            </div>

            {/* Portrait / Landscape Quick Toggle */}
            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              <button
                type="button"
                onClick={() => handleSetOrientation('portrait')}
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  config.orientation === 'portrait'
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.portrait}
              </button>
              <button
                type="button"
                onClick={() => handleSetOrientation('landscape')}
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  config.orientation === 'landscape'
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.landscape}
              </button>
            </div>

            {/* Quick Occasion */}
            <select
              aria-label="Occasion"
              value={config.occasion}
              onChange={(e) => handleUpdate({ occasion: e.target.value as MiSheberachOccasion })}
              className="rounded-md border border-stone-300 bg-white px-2 py-1 text-xs font-medium text-stone-700 focus:border-stone-900 focus:outline-none"
            >
              <option value="all_occasions">All Occasions</option>
              <option value="shabbat">Shabbat</option>
              <option value="yom_tov">Yom Tov</option>
              <option value="weekday">Weekday</option>
            </select>

            <div className="hidden items-center gap-2 text-xs text-stone-500 2xl:flex">
              <span>{activeFontName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {isDoubleSided
                  ? `${config.fontSizePt.toFixed(1)} / ${config.backFontSizePt.toFixed(1)} pt`
                  : `${config.fontSizePt.toFixed(1)} pt`}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {totalOverflow > 2 ? (
              <div className="flex items-center gap-2 text-xs font-medium text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">
                  {isDoubleSided ? ui.overflowsSide : ui.overflowsOne}
                </span>
                <button
                  type="button"
                  onClick={startAutoFit}
                  disabled={isAutoFitting}
                  className="rounded border border-amber-800/30 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 whitespace-nowrap"
                >
                  {isAutoFitting
                    ? ui.fitting
                    : isDoubleSided
                    ? ui.autoFitBoth
                    : ui.autoFit}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-stone-600">
                <span className="hidden items-center gap-1 xl:inline-flex">
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{isDoubleSided ? ui.fitsTwoPages : ui.fitsOnePage}</span>
                </span>
                <button
                  type="button"
                  onClick={startAutoFit}
                  disabled={isAutoFitting}
                  className="inline-flex items-center gap-1 rounded border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 whitespace-nowrap"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>
                    {isAutoFitting
                      ? ui.fitting
                      : isDoubleSided
                      ? ui.autoFitBoth
                      : ui.autoFit}
                  </span>
                </button>
              </div>
            )}

            <div className="h-4 w-px bg-stone-300" aria-hidden="true" />

            <button
              type="button"
              role="switch"
              aria-checked={previewMode}
              onClick={() => setPreviewMode((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                previewMode
                  ? 'border-stone-900 bg-stone-900 text-stone-50 hover:bg-stone-800'
                  : 'border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-950'
              }`}
            >
              {previewMode ? (
                <Eye className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <Ruler className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{previewMode ? ui.exitPreview : ui.preview}</span>
            </button>

            <div className="h-4 w-px bg-stone-300" aria-hidden="true" />

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() =>
                  setZoomMode(Math.max(0.35, Number((activeScale - 0.1).toFixed(2))))
                }
                aria-label="Zoom out"
                className="rounded p-1 text-stone-600 hover:bg-stone-200/70 hover:text-stone-950"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoomMode('fit')}
                className={`min-w-[44px] rounded px-1.5 py-0.5 text-center font-mono-tabular text-xs font-medium ${
                  zoomMode === 'fit'
                    ? 'bg-stone-200/80 text-stone-950'
                    : 'text-stone-600 hover:bg-stone-200/60'
                }`}
              >
                {zoomMode === 'fit' ? 'Fit' : `${Math.round(activeScale * 100)}%`}
              </button>
              <button
                type="button"
                onClick={() =>
                  setZoomMode(Math.min(1.5, Number((activeScale + 0.1).toFixed(2))))
                }
                aria-label="Zoom in"
                className="rounded p-1 text-stone-600 hover:bg-stone-200/70 hover:text-stone-950"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setConfig(DEFAULT_MISHEBERACH_CONFIG)}
                aria-label="Reset Mi Sheberach card"
                title="Reset Mi Sheberach card"
                className="ml-1 rounded p-1 text-stone-500 hover:bg-stone-200/70 hover:text-stone-950 md:hidden"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Printable Sheet Canvas */}
        <div
          ref={canvasViewportRef}
          className="print-canvas-wrapper studio-scroll flex flex-1 items-start justify-center overflow-auto bg-[#E6E2D9] p-6 sm:p-8"
        >
          <div
            className={`print-sheets-stack my-auto flex shrink-0 items-start justify-center gap-8 ${
              isDoubleSided && config.orientation === 'portrait'
                ? 'flex-col xl:flex-row'
                : 'flex-col'
            }`}
          >
            <div
              className={`print-sheet-wrapper flex flex-col items-center ${
                isDoubleSided ? 'print-page-break' : ''
              }`}
            >
              {isDoubleSided && (
                <div className="no-print mb-2 flex items-center gap-2 text-xs text-stone-600">
                  <span className="font-semibold text-stone-800">Side 1 · Front</span>
                  <span aria-hidden="true">·</span>
                  <span>{summarizePage(1)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{config.fontSizePt.toFixed(1)} pt</span>
                </div>
              )}
              <div
                className="print-sheet-scaler relative shrink-0 transition-transform duration-150 ease-out"
                style={{
                  width: `${sheetW * activeScale}px`,
                  height: `${sheetH * activeScale}px`,
                }}
              >
                <div
                  className="print-sheet-inner"
                  style={{
                    width: `${sheetW}px`,
                    height: `${sheetH}px`,
                    transform: `scale(${activeScale})`,
                    transformOrigin: 'top left',
                  }}
                >
                  <MiSheberachCardSheet
                    config={config}
                    pageFilter={isDoubleSided ? 1 : undefined}
                    previewMode={previewMode}
                    onOverflowChange={handleFrontOverflow}
                  />
                </div>
              </div>
            </div>

            {isDoubleSided && (
              <div className="print-sheet-wrapper flex flex-col items-center">
                <div className="no-print mb-2 flex items-center gap-2 text-xs text-stone-600">
                  <span className="font-semibold text-stone-800">Side 2 · Back</span>
                  <span aria-hidden="true">·</span>
                  <span>{summarizePage(2)}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{config.backFontSizePt.toFixed(1)} pt</span>
                </div>
                <div
                  className="print-sheet-scaler relative shrink-0 transition-transform duration-150 ease-out"
                  style={{
                    width: `${sheetW * activeScale}px`,
                    height: `${sheetH * activeScale}px`,
                  }}
                >
                  <div
                    className="print-sheet-inner"
                    style={{
                      width: `${sheetW}px`,
                      height: `${sheetH}px`,
                      transform: `scale(${activeScale})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <MiSheberachCardSheet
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
      </main>
    </div>
  );
};
