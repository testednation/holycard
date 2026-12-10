import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Eye,
  Maximize2,
  Moon,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  AppLanguage,
  TRANSLATION_LANGUAGES,
  TranslationLanguage,
  TransliterationStyle,
  UI_STRINGS,
} from '../../data/languages';
import { NUSACH_META, NUSACH_ORDER } from '../../data/liturgy';
import { DESIGN_PRESETS, HEBREW_FONTS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset, DivineNameFormat, Orientation, PrintSides } from '../../types/card';
import { LiturgicalModuleDefinition, UniversalCardConfig } from './types';
import { UniversalCardSheet } from './UniversalCardSheet';
import { UniversalInspectorPanel, UniversalInspectorTab } from './UniversalInspectorPanel';

interface BinaryBound {
  low: number;
  high: number;
  best: number;
  current: number;
}

interface UniversalCardStudioProps {
  moduleDef: LiturgicalModuleDefinition;
  resetSignal: number;
  onPrintSidesChange?: (isDouble: boolean) => void;
  uiLang?: AppLanguage;
  headerLangSync?: { lang: AppLanguage; tick: number } | null;
}

function buildDefaultConfig(
  moduleDef: LiturgicalModuleDefinition,
  uiLang: AppLanguage
): UniversalCardConfig {
  const preset =
    DESIGN_PRESETS.find((p) => p.id === moduleDef.defaultPresetId) ?? DESIGN_PRESETS[0];

  const defaultOptions: Record<string, string> = {};
  for (const opt of moduleDef.options) {
    defaultOptions[opt.key] = opt.defaultValue;
  }

  const defaultFields: Record<string, string> = {};
  for (const f of moduleDef.fields) {
    defaultFields[f.key] = f.defaultValue;
  }

  const initialResolved = moduleDef.buildContent('ashkenaz', defaultOptions, defaultFields);
  const sectionEnabled: Record<string, boolean> = {};
  const sectionPages: Record<string, 1 | 2> = {};
  for (const sec of initialResolved.sections) {
    sectionEnabled[sec.id] = sec.defaultEnabled;
    sectionPages[sec.id] = sec.defaultPage;
  }

  const initialLangs: TranslationLanguage[] =
    uiLang === 'he' ? [] : [uiLang as TranslationLanguage];

  return {
    nusach: 'ashkenaz',
    divineName: 'double_yud',
    languageMode: uiLang === 'he' ? 'hebrew_only' : 'hebrew_english',
    translationLanguages: initialLangs,
    showTransliteration: true,
    transliterationStyle: uiLang === 'ru' ? 'cyrillic' : 'sephardi',
    auxFontScale: 0.74,

    showRubrics: true,
    showWhenSaid: moduleDef.defaultShowWhenSaid,
    colorCodeGuide: moduleDef.defaultColorCoded,
    nightContrastMode: false,

    options: defaultOptions,
    fields: defaultFields,
    sectionEnabled,
    sectionPages,

    hebrewFont: preset.hebrewFont,
    headingFont: preset.headingFont,
    fontSizePt: moduleDef.defaultFontSizePt,
    backFontSizePt: moduleDef.defaultBackFontSizePt,
    headingScale: 1.0,
    lineHeight: moduleDef.defaultLineHeight,
    letterSpacingEm: 0,
    showNikud: true,
    emphasizeOpeningWords: true,
    textAlign: 'right',

    printSides: moduleDef.defaultPrintSides,
    orientation: moduleDef.defaultOrientation,
    layoutMode: moduleDef.defaultLayoutMode,
    marginSize: 'standard',
    dividerStyle: preset.dividerStyle,
    headerStyle: preset.headerStyle,

    presetId: preset.id,
    colors: { ...preset.colors },
    borderStyle: preset.borderStyle,
    borderSize: 1.0,
    borderInset: 18,
    emblemStyle: preset.emblemStyle,
    paperTexture: preset.paperTexture,
    paperTextureIntensity: 62,
    paperVignette: false,

    showBsd: true,
    customHeaderTitle: '',
    dedicationText: '',
  };
}

function sanitizeDivineName(value: unknown): DivineNameFormat {
  return value === 'heh' ? 'heh' : 'double_yud';
}

function loadSavedModuleConfig(
  moduleDef: LiturgicalModuleDefinition,
  uiLang: AppLanguage
): UniversalCardConfig {
  const defaults = buildDefaultConfig(moduleDef, uiLang);
  try {
    const raw = localStorage.getItem(moduleDef.storageKey);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<UniversalCardConfig>;
    return {
      ...defaults,
      ...parsed,
      divineName: sanitizeDivineName(parsed.divineName),
      hebrewFont: sanitizeHebrewFontId(parsed.hebrewFont, defaults.hebrewFont),
      headingFont: sanitizeHebrewFontId(parsed.headingFont, defaults.headingFont),
      translationLanguages: Array.isArray(parsed.translationLanguages)
        ? parsed.translationLanguages
        : defaults.translationLanguages,
      showTransliteration:
        typeof parsed.showTransliteration === 'boolean'
          ? parsed.showTransliteration
          : defaults.showTransliteration,
      options: { ...defaults.options, ...(parsed.options ?? {}) },
      fields: { ...defaults.fields, ...(parsed.fields ?? {}) },
      sectionEnabled: { ...defaults.sectionEnabled, ...(parsed.sectionEnabled ?? {}) },
      sectionPages: { ...defaults.sectionPages, ...(parsed.sectionPages ?? {}) },
      colors: { ...defaults.colors, ...(parsed.colors ?? {}) },
    };
  } catch {
    return defaults;
  }
}

export const UniversalCardStudio: React.FC<UniversalCardStudioProps> = ({
  moduleDef,
  resetSignal,
  onPrintSidesChange,
  uiLang = 'en',
  headerLangSync = null,
}) => {
  const ui = UI_STRINGS[uiLang];
  const [config, setConfig] = useState<UniversalCardConfig>(() =>
    loadSavedModuleConfig(moduleDef, uiLang)
  );
  const [activeTab, setActiveTab] = useState<UniversalInspectorTab>('liturgy');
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
  const lastLangTickRef = useRef<number>(headerLangSync?.tick ?? 0);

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
    front: { low: 6, high: 22, best: 6, current: 12 },
    back: { low: 6, high: 22, best: 6, current: 12 },
  });

  // Reload saved config cleanly if moduleDef changes
  useEffect(() => {
    setConfig(loadSavedModuleConfig(moduleDef, uiLang));
    frontOverflowRef.current = 0;
    backOverflowRef.current = 0;
    setFrontOverflowPx(0);
    setBackOverflowPx(0);
    setZoomMode('fit');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moduleDef.id]);

  const isDoubleSided = config.printSides === 'double';

  useEffect(() => {
    onPrintSidesChange?.(isDoubleSided);
  }, [isDoubleSided, onPrintSidesChange]);

  useEffect(() => {
    try {
      localStorage.setItem(moduleDef.storageKey, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [moduleDef.storageKey, config]);

  useEffect(() => {
    if (resetSignal !== lastResetSignalRef.current) {
      lastResetSignalRef.current = resetSignal;
      setConfig(buildDefaultConfig(moduleDef, uiLang));
      setZoomMode('fit');
    }
  }, [resetSignal, moduleDef, uiLang]);

  useEffect(() => {
    if (!headerLangSync || headerLangSync.tick === lastLangTickRef.current) return;
    lastLangTickRef.current = headerLangSync.tick;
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

  const handleUpdate = useCallback((patch: Partial<UniversalCardConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleUpdateOption = useCallback((key: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      options: { ...prev.options, [key]: value },
    }));
  }, []);

  const handleUpdateField = useCallback((key: string, value: string) => {
    setConfig((prev) => ({
      ...prev,
      fields: { ...prev.fields, [key]: value },
    }));
  }, []);

  const handleToggleSection = useCallback((sectionId: string) => {
    setConfig((prev) => {
      const curr = prev.sectionEnabled[sectionId] ?? true;
      return {
        ...prev,
        sectionEnabled: { ...prev.sectionEnabled, [sectionId]: !curr },
      };
    });
  }, []);

  const triggerAutoFit = useCallback((forDouble: boolean) => {
    const mid = 13;
    autoFitStateRef.current = {
      active: true,
      isDouble: forDouble,
      step: 0,
      front: { low: 6, high: 22, best: 6, current: mid },
      back: { low: 6, high: 22, best: 6, current: mid },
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
      const finalFront = Math.max(6, Math.floor((state.front.best - 0.15) * 10) / 10);
      const finalBack = Math.max(6, Math.floor((state.back.best - 0.15) * 10) / 10);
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
    (sectionId: string, page: 1 | 2) => {
      let promoted = false;
      setConfig((prev) => {
        if (prev.printSides === 'single' && page === 2) {
          promoted = true;
          return {
            ...prev,
            printSides: 'double',
            sectionPages: { ...prev.sectionPages, [sectionId]: 2 },
          };
        }
        return {
          ...prev,
          sectionPages: { ...prev.sectionPages, [sectionId]: page },
        };
      });
      if (promoted) {
        requestAnimationFrame(() => triggerAutoFit(true));
      }
    },
    [triggerAutoFit]
  );

  const handleApplyDesignPreset = useCallback((preset: DesignPreset) => {
    setConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      nightContrastMode: false,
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
    (key: keyof UniversalCardConfig['colors'], value: string) => {
      setConfig((prev) => ({
        ...prev,
        presetId: 'custom',
        nightContrastMode: false,
        colors: { ...prev.colors, [key]: value },
      }));
    },
    []
  );

  const handleToggleQuickLang = useCallback((lang: TranslationLanguage) => {
    setConfig((prev) => {
      const curr = prev.translationLanguages ?? [];
      const next = curr.includes(lang) ? curr.filter((l) => l !== lang) : [...curr, lang];
      return {
        ...prev,
        translationLanguages: next,
        languageMode: next.length > 0 ? 'hebrew_english' : 'hebrew_titles',
        ...(lang === 'ru' && !curr.includes('ru') && prev.showTransliteration
          ? { transliterationStyle: 'cyrillic' as const }
          : {}),
      };
    });
  }, []);

  const backSheetConfig = useMemo<UniversalCardConfig>(
    () => ({ ...config, fontSizePt: config.backFontSizePt }),
    [config]
  );

  const toolbarOption = moduleDef.options.find((o) => o.showInToolbar);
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
        <UniversalInspectorPanel
          moduleDef={moduleDef}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          config={config}
          onUpdate={handleUpdate}
          onUpdateOption={handleUpdateOption}
          onUpdateField={handleUpdateField}
          onToggleSection={handleToggleSection}
          onSetPrintSides={handleSetPrintSides}
          onMoveSectionPage={handleMoveSectionPage}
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
              <UniversalInspectorPanel
                moduleDef={moduleDef}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                config={config}
                onUpdate={handleUpdate}
                onUpdateOption={handleUpdateOption}
                onUpdateField={handleUpdateField}
                onToggleSection={handleToggleSection}
                onSetPrintSides={handleSetPrintSides}
                onMoveSectionPage={handleMoveSectionPage}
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
        <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-stone-200/90 bg-[#F6F3EC] px-4 py-2 lg:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobilePanelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 hover:bg-stone-50 lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{ui.customize}</span>
            </button>

            {/* Nusach */}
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

            {/* Module Primary Option in Toolbar (Night / Day / Mode / Occasion) */}
            {toolbarOption && toolbarOption.kind === 'number_stepper' && (
              <div className="flex items-center gap-1 rounded-md bg-stone-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    const curr = Number(config.options[toolbarOption.key] ?? toolbarOption.defaultValue);
                    handleUpdateOption(
                      toolbarOption.key,
                      String(Math.max(toolbarOption.min ?? 1, curr - 1))
                    );
                  }}
                  className="rounded px-2 py-1 text-xs font-bold text-stone-700 hover:bg-white"
                  aria-label="Previous"
                >
                  −
                </button>
                <span className="px-1.5 font-mono-tabular text-xs font-semibold text-stone-900 whitespace-nowrap">
                  {toolbarOption.unitLabel ?? ''} {config.options[toolbarOption.key] ?? toolbarOption.defaultValue}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const curr = Number(config.options[toolbarOption.key] ?? toolbarOption.defaultValue);
                    handleUpdateOption(
                      toolbarOption.key,
                      String(Math.min(toolbarOption.max ?? 49, curr + 1))
                    );
                  }}
                  className="rounded px-2 py-1 text-xs font-bold text-stone-700 hover:bg-white"
                  aria-label="Next"
                >
                  +
                </button>
              </div>
            )}

            {toolbarOption && toolbarOption.kind === 'segmented' && toolbarOption.choices && (
              <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
                {toolbarOption.choices.map((ch) => (
                  <button
                    key={ch.value}
                    type="button"
                    onClick={() => handleUpdateOption(toolbarOption.key, ch.value)}
                    className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap ${
                      (config.options[toolbarOption.key] ?? toolbarOption.defaultValue) === ch.value
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            )}

            {moduleDef.supportsNightMode && (
              <button
                type="button"
                onClick={() => handleUpdate({ nightContrastMode: !config.nightContrastMode })}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium whitespace-nowrap ${
                  config.nightContrastMode
                    ? 'border-slate-900 bg-slate-900 text-amber-200'
                    : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-50'
                }`}
              >
                <Moon className="h-3 w-3" />
                <span>Night Mode</span>
              </button>
            )}

            {/* Quick Transliteration Toggle + Style */}
            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              <button
                type="button"
                onClick={() => handleUpdate({ showTransliteration: !config.showTransliteration })}
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  config.showTransliteration
                    ? 'bg-stone-900 text-stone-50 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.transliteration}
              </button>
              {config.showTransliteration &&
                (
                  [
                    ['sephardi', 'Seph'],
                    ['ashkenazi', 'Ashk'],
                    ['cyrillic', 'Кир'],
                  ] as [TransliterationStyle, string][]
                ).map(([style, label]) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => handleUpdate({ transliterationStyle: style })}
                    className={`rounded px-1.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                      config.transliterationStyle === style
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
            </div>

            {/* Quick Multi-Language Translation Chips */}
            <div className="hidden xl:flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              {TRANSLATION_LANGUAGES.map((l) => {
                const code = l.code as TranslationLanguage;
                const active = config.translationLanguages.includes(code);
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleToggleQuickLang(code)}
                    title={`Toggle ${l.name} translation`}
                    className={`rounded px-1.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    {l.shortCode}
                  </button>
                );
              })}
            </div>

            {/* 1 / 2 Pages */}
            <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
              <button
                type="button"
                onClick={() => handleSetPrintSides('single')}
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap ${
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
                className={`rounded px-2 py-1 text-xs font-medium whitespace-nowrap ${
                  isDoubleSided
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {ui.twoPages}
              </button>
            </div>

            {/* Orientation */}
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

          {/* Right Status + Auto-Fit + Preview + Zoom */}
          <div className="flex items-center gap-2">
            {totalOverflow > 0 ? (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-800">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>{isDoubleSided ? ui.overflowsSide : ui.overflowsOne}</span>
              </span>
            ) : (
              <span className="hidden 2xl:inline-flex items-center gap-1 text-xs text-stone-500">
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                <span>{isDoubleSided ? ui.fitsTwoPages : ui.fitsOnePage}</span>
              </span>
            )}

            <button
              type="button"
              onClick={startAutoFit}
              disabled={isAutoFitting}
              className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-800 whitespace-nowrap hover:bg-stone-50 disabled:opacity-60"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{isAutoFitting ? ui.fitting : isDoubleSided ? ui.autoFitBoth : ui.autoFit}</span>
            </button>

            <button
              type="button"
              onClick={() => setPreviewMode((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap ${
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
                className="px-1 font-mono-tabular text-[11px] font-medium text-stone-700 hover:text-stone-950"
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

        {/* Printable Canvas Viewport */}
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
                  <span className="font-semibold">Side 1 — Front</span>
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
                  <UniversalCardSheet
                    moduleDef={moduleDef}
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
                    <span className="font-semibold">Side 2 — Back</span>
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
                    <UniversalCardSheet
                      moduleDef={moduleDef}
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

        {/* Quiet Archival Bottom Metadata Bar */}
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
            onClick={() => setConfig(buildDefaultConfig(moduleDef, uiLang))}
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
