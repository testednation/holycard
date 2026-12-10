import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Eye,
  Maximize2,
  Printer,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BrachaCardSheet } from './components/BrachaCardSheet';
import { InspectorPanel, InspectorTab } from './components/InspectorPanel';
import { LanguageFlagMenu } from './components/LanguageFlagMenu';
import { ModuleSelectionId, ModuleSwitcherMenu } from './components/ModuleSwitcherMenu';
import { PrintExportMenu } from './components/PrintExportMenu';
import { StudioSuiteDrawer } from './components/StudioSuiteDrawer';
import { PrintFormatProvider } from './context/PrintFormatContext';
import {
  SharedVisualTheme,
  StudioSuiteProvider,
  useStudioSuite,
} from './context/StudioSuiteContext';
import { KiddushStudio } from './modules/kiddush/KiddushStudio';
import { MiSheberachStudio } from './modules/misheberach/MiSheberachStudio';
import { BritMilahStudio } from './modules/britmilah/BritMilahStudio';
import { ChuppahStudio } from './modules/chuppah/ChuppahStudio';
import { HadlakatNeirotStudio } from './modules/hadlakatneirot/HadlakatNeirotStudio';
import { BirkatHaMazonStudio } from './modules/birkathamazon/BirkatHaMazonStudio';
import { HavdalahStudio } from './modules/havdalah/HavdalahStudio';
import { KaddishStudio } from './modules/kaddish/KaddishStudio';
import { UniversalCardStudio } from './modules/liturgy/UniversalCardStudio';
import { EXTRA_MODULE_MAP, isExtraModuleId } from './modules/liturgy/registry';
import { ExtraModuleId } from './modules/liturgy/types';
import { AppLanguage, TranslationLanguage, UI_STRINGS } from './data/languages';
import { NUSACH_META, NUSACH_ORDER } from './data/liturgy';
import {
  DEFAULT_CARD_CONFIG,
  DEFAULT_SECTION_PAGES,
  DESIGN_PRESETS,
  HEBREW_FONTS,
  sanitizeHebrewFontId,
  sanitizeParagraphFonts,
  SHEMA_ONLY_BACK_PAGES,
} from './data/presets';
import {
  CardConfig,
  CardScope,
  DesignPreset,
  DivineNameFormat,
  Nusach,
  PrintSides,
  SavedPreset,
  SavedPresetStyleSnapshot,
  SectionPageKey,
  SectionToggles,
} from './types/card';

const STORAGE_KEY = 'siddur_press_bracha_card_v1';
const SAVED_PRESETS_KEY = 'siddur_press_saved_presets_v1';
const UI_LANG_STORAGE_KEY = 'siddur_press_ui_lang_v1';

const VALID_APP_LANGS: AppLanguage[] = ['en', 'es', 'fr', 'ru', 'de', 'pt', 'he'];

function loadSavedUiLang(): AppLanguage {
  try {
    const saved = localStorage.getItem(UI_LANG_STORAGE_KEY);
    if (saved && VALID_APP_LANGS.includes(saved as AppLanguage)) {
      return saved as AppLanguage;
    }
    return 'en';
  } catch {
    return 'en';
  }
}

function sanitizeDivineName(value: unknown): DivineNameFormat {
  return value === 'heh' ? 'heh' : 'double_yud';
}

function extractStyleSnapshot(config: CardConfig): SavedPresetStyleSnapshot {
  return {
    hebrewFont: config.hebrewFont,
    secondaryHebrewFont: config.secondaryHebrewFont,
    alternateParagraphFonts: config.alternateParagraphFonts,
    paragraphFonts: { ...config.paragraphFonts },
    headingFont: config.headingFont,
    fontSizePt: config.fontSizePt,
    backFontSizePt: config.backFontSizePt,
    headingScale: config.headingScale,
    lineHeight: config.lineHeight,
    letterSpacingEm: config.letterSpacingEm,
    showNikud: config.showNikud,
    emphasizeOpeningWords: config.emphasizeOpeningWords,
    enlargeShemaLetters: config.enlargeShemaLetters,
    textAlign: config.textAlign,
    printSides: config.printSides,
    orientation: config.orientation,
    columnLayout: config.columnLayout,
    marginSize: config.marginSize,
    dividerStyle: config.dividerStyle,
    blessingMarker: config.blessingMarker,
    headerStyle: config.headerStyle,
    compactBlessings: config.compactBlessings,
    presetId: config.presetId,
    kidFriendly: config.kidFriendly,
    colorCodeAliyah: config.colorCodeAliyah,
    colors: { ...config.colors },
    borderStyle: config.borderStyle,
    borderSize: config.borderSize,
    borderInset: config.borderInset,
    ...(config.customBorderImage ? { customBorderImage: config.customBorderImage } : {}),
    emblemStyle: config.emblemStyle,
    paperTexture: config.paperTexture,
    paperTextureIntensity: config.paperTextureIntensity,
    paperVignette: config.paperVignette,
  };
}

function loadSavedPresets(): SavedPreset[] {
  try {
    const raw = localStorage.getItem(SAVED_PRESETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as SavedPreset[]).map((preset) => ({
      ...preset,
      ...(preset.liturgy
        ? {
            liturgy: {
              ...preset.liturgy,
              divineName: sanitizeDivineName(preset.liturgy.divineName),
            },
          }
        : {}),
    }));
  } catch {
    return [];
  }
}

function loadSavedConfig(): CardConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CARD_CONFIG;
    const parsed = JSON.parse(raw) as Partial<CardConfig>;
    const migratedLangs: TranslationLanguage[] = Array.isArray(parsed.translationLanguages)
      ? parsed.translationLanguages
      : parsed.languageMode === 'hebrew_english'
      ? ['en']
      : DEFAULT_CARD_CONFIG.translationLanguages;
    return {
      ...DEFAULT_CARD_CONFIG,
      ...parsed,
      translationLanguages: migratedLangs,
      showTransliteration: Boolean(parsed.showTransliteration),
      transliterationStyle: parsed.transliterationStyle ?? DEFAULT_CARD_CONFIG.transliterationStyle,
      auxFontScale:
        typeof parsed.auxFontScale === 'number'
          ? parsed.auxFontScale
          : DEFAULT_CARD_CONFIG.auxFontScale,
      kidFriendly: Boolean(parsed.kidFriendly),
      colorCodeAliyah: parsed.colorCodeAliyah ?? true,
      divineName: sanitizeDivineName(parsed.divineName),
      hebrewFont: sanitizeHebrewFontId(parsed.hebrewFont, DEFAULT_CARD_CONFIG.hebrewFont),
      secondaryHebrewFont: sanitizeHebrewFontId(
        parsed.secondaryHebrewFont,
        DEFAULT_CARD_CONFIG.secondaryHebrewFont
      ),
      headingFont: sanitizeHebrewFontId(parsed.headingFont, DEFAULT_CARD_CONFIG.headingFont),
      alternateParagraphFonts:
        parsed.alternateParagraphFonts ?? DEFAULT_CARD_CONFIG.alternateParagraphFonts,
      paragraphFonts: sanitizeParagraphFonts(parsed.paragraphFonts),
      backFontSizePt: parsed.backFontSizePt ?? DEFAULT_CARD_CONFIG.backFontSizePt,
      letterSpacingEm:
        typeof parsed.letterSpacingEm === 'number'
          ? parsed.letterSpacingEm
          : DEFAULT_CARD_CONFIG.letterSpacingEm,
      borderSize:
        typeof parsed.borderSize === 'number' ? parsed.borderSize : DEFAULT_CARD_CONFIG.borderSize,
      borderInset:
        typeof parsed.borderInset === 'number'
          ? parsed.borderInset
          : DEFAULT_CARD_CONFIG.borderInset,
      printSides: parsed.printSides === 'double' ? 'double' : 'single',
      sections: {
        ...DEFAULT_CARD_CONFIG.sections,
        ...(parsed.sections ?? {}),
      },
      sectionPages: {
        ...DEFAULT_SECTION_PAGES,
        ...(parsed.sectionPages ?? {}),
      },
      colors: {
        ...DEFAULT_CARD_CONFIG.colors,
        ...(parsed.colors ?? {}),
      },
    };
  } catch {
    return DEFAULT_CARD_CONFIG;
  }
}

interface BinaryBound {
  low: number;
  high: number;
  best: number;
  current: number;
}

const SuiteSyncBridge: React.FC<{
  drawerOpen: boolean;
  onCloseDrawer: () => void;
  activeModule: ModuleSelectionId;
  onSelectModule: (id: ModuleSelectionId) => void;
  onThemeBroadcast: (theme: SharedVisualTheme, tick: number) => void;
}> = ({ drawerOpen, onCloseDrawer, activeModule, onSelectModule, onThemeBroadcast }) => {
  const { themeSyncSignal, importedNotice, dismissImportedNotice } = useStudioSuite();
  const lastTickRef = useRef<number>(0);

  useEffect(() => {
    if (!themeSyncSignal || themeSyncSignal.tick === lastTickRef.current) return;
    lastTickRef.current = themeSyncSignal.tick;
    onThemeBroadcast(themeSyncSignal.theme, themeSyncSignal.tick);
  }, [themeSyncSignal, onThemeBroadcast]);

  return (
    <>
      {importedNotice && (
        <div className="no-print fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-950 shadow-lg">
          <span>{importedNotice}</span>
          <button
            type="button"
            onClick={dismissImportedNotice}
            className="text-emerald-700 hover:text-emerald-950"
          >
            Dismiss
          </button>
        </div>
      )}
      <StudioSuiteDrawer
        open={drawerOpen}
        onClose={onCloseDrawer}
        activeModule={activeModule}
        onSelectModule={onSelectModule}
      />
    </>
  );
};

export default function App() {
  const [activeModule, setActiveModule] = useState<
    | 'bracha'
    | 'kiddush'
    | 'hadlakatneirot'
    | 'birkathamazon'
    | 'havdalah'
    | 'kaddish'
    | 'misheberach'
    | 'britmilah'
    | 'chuppah'
    | ExtraModuleId
  >(() => {
    try {
      const saved = localStorage.getItem('siddur_press_active_module_v1');
      if (
        saved === 'kiddush' ||
        saved === 'hadlakatneirot' ||
        saved === 'birkathamazon' ||
        saved === 'havdalah' ||
        saved === 'kaddish' ||
        saved === 'misheberach' ||
        saved === 'britmilah' ||
        saved === 'chuppah' ||
        (saved && isExtraModuleId(saved))
      ) {
        return saved;
      }
      return 'bracha';
    } catch {
      return 'bracha';
    }
  });
  const [kiddushIsDouble, setKiddushIsDouble] = useState<boolean>(true);
  const [kiddushResetSignal, setKiddushResetSignal] = useState<number>(0);
  const [hadlakatIsDouble, setHadlakatIsDouble] = useState<boolean>(false);
  const [hadlakatResetSignal, setHadlakatResetSignal] = useState<number>(0);
  const [bencherIsDouble, setBencherIsDouble] = useState<boolean>(true);
  const [bencherResetSignal, setBencherResetSignal] = useState<number>(0);
  const [havdalahIsDouble, setHavdalahIsDouble] = useState<boolean>(false);
  const [havdalahResetSignal, setHavdalahResetSignal] = useState<number>(0);
  const [kaddishIsDouble, setKaddishIsDouble] = useState<boolean>(false);
  const [kaddishResetSignal, setKaddishResetSignal] = useState<number>(0);
  const [miSheberachIsDouble, setMiSheberachIsDouble] = useState<boolean>(false);
  const [miSheberachResetSignal, setMiSheberachResetSignal] = useState<number>(0);
  const [britMilahIsDouble, setBritMilahIsDouble] = useState<boolean>(true);
  const [britMilahResetSignal, setBritMilahResetSignal] = useState<number>(0);
  const [chuppahIsDouble, setChuppahIsDouble] = useState<boolean>(true);
  const [chuppahResetSignal, setChuppahResetSignal] = useState<number>(0);
  const [extraIsDouble, setExtraIsDouble] = useState<boolean>(false);
  const [extraResetSignal, setExtraResetSignal] = useState<number>(0);

  const [config, setConfig] = useState<CardConfig>(loadSavedConfig);
  const [savedPresets, setSavedPresets] = useState<SavedPreset[]>(loadSavedPresets);
  const [activeSavedPresetId, setActiveSavedPresetId] = useState<string | null>(null);
  const [recentlyDeletedPreset, setRecentlyDeletedPreset] = useState<SavedPreset | null>(null);
  const [activeTab, setActiveTab] = useState<InspectorTab>('liturgy');
  const [zoomMode, setZoomMode] = useState<'fit' | number>('fit');
  const [fitScale, setFitScale] = useState<number>(0.72);
  const [frontOverflowPx, setFrontOverflowPx] = useState<number>(0);
  const [backOverflowPx, setBackOverflowPx] = useState<number>(0);
  const [isAutoFitting, setIsAutoFitting] = useState<boolean>(false);
  const [autoFitTick, setAutoFitTick] = useState<number>(0);
  const [mobilePanelOpen, setMobilePanelOpen] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<boolean>(false);
  const [uiLang, setUiLang] = useState<AppLanguage>(loadSavedUiLang);
  const [applyHeaderLangToCards, setApplyHeaderLangToCards] = useState<boolean>(true);
  const [headerLangSync, setHeaderLangSync] = useState<{ lang: AppLanguage; tick: number } | null>(
    null
  );
  const [suiteDrawerOpen, setSuiteDrawerOpen] = useState<boolean>(false);
  const [suiteThemeTick, setSuiteThemeTick] = useState<number>(0);

  const handleThemeBroadcast = useCallback((theme: SharedVisualTheme, tick: number) => {
    setConfig((prev) => ({
      ...prev,
      presetId: theme.id,
      colors: { ...theme.colors },
      borderStyle: theme.borderStyle,
      emblemStyle: theme.emblemStyle,
      paperTexture: theme.paperTexture,
      hebrewFont: theme.hebrewFont,
      headingFont: theme.headingFont,
      headerStyle: theme.headerStyle,
      dividerStyle: theme.dividerStyle,
    }));
    setSuiteThemeTick(tick);
  }, []);

  const ui = UI_STRINGS[uiLang];

  useEffect(() => {
    try {
      localStorage.setItem(UI_LANG_STORAGE_KEY, uiLang);
    } catch {
      // Ignore storage quota errors
    }
  }, [uiLang]);

  const handleSelectHeaderLang = useCallback(
    (lang: AppLanguage) => {
      setUiLang(lang);
      if (!applyHeaderLangToCards) return;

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

      setHeaderLangSync((prev) => ({ lang, tick: (prev?.tick ?? 0) + 1 }));
    },
    [applyHeaderLangToCards]
  );

  useEffect(() => {
    try {
      localStorage.setItem('siddur_press_active_module_v1', activeModule);
    } catch {
      // Ignore storage quota errors
    }
  }, [activeModule]);

  const canvasViewportRef = useRef<HTMLDivElement | null>(null);
  const frontOverflowRef = useRef<number>(0);
  const backOverflowRef = useRef<number>(0);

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
    front: { low: 5.5, high: 24, best: 5.5, current: 12 },
    back: { low: 5.5, high: 24, best: 5.5, current: 12 },
  });

  // Persist user configuration locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  // Persist user saved presets locally
  useEffect(() => {
    try {
      localStorage.setItem(SAVED_PRESETS_KEY, JSON.stringify(savedPresets));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedPresets]);

  // Keyboard shortcut: press 'W' outside text inputs to toggle Preview Mode
  useEffect(() => {
    if (activeModule !== 'bracha') return;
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
  }, [activeModule]);

  // Inject dynamic @page orientation so browser Print / Save PDF matches Portrait or Landscape Letter
  useEffect(() => {
    if (activeModule !== 'bracha') return;
    const styleId = 'dynamic-letter-page-orientation';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `@media print { @page { size: letter ${config.orientation}; margin: 0; } }`;
  }, [activeModule, config.orientation]);

  // Compute responsive fit-to-viewport scale (fits both sheets side-by-side on wide screens in double-sided portrait)
  useEffect(() => {
    const container = canvasViewportRef.current;
    if (!container) return;

    const isPortrait = config.orientation === 'portrait';
    const sheetW = isPortrait ? 816 : 1056;
    const sheetH = isPortrait ? 1056 : 816;
    const isDouble = config.printSides === 'double';

    const recalc = () => {
      const availW = Math.max(320, container.clientWidth - 64);
      const availH = Math.max(320, container.clientHeight - (isDouble ? 96 : 64));
      const sideBySide = isDouble && isPortrait && container.clientWidth >= 900;
      const targetW = sideBySide ? sheetW * 2 + 40 : sheetW;
      const next = Math.min(availW / targetW, availH / sheetH, 1.15);
      setFitScale(Math.max(0.28, Number(next.toFixed(3))));
    };

    recalc();
    const ro = new ResizeObserver(recalc);
    ro.observe(container);
    return () => ro.disconnect();
  }, [activeModule, config.orientation, config.printSides]);

  const handleUpdate = useCallback((patch: Partial<CardConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  }, []);

  // Deterministic dual binary-search Auto-Fit for Single-Sided (1 page) or Double-Sided (Front + Back)
  const triggerAutoFit = useCallback((forDoubleSided: boolean) => {
    const initialMid = Number(((5.5 + 24) / 2).toFixed(2));
    autoFitStateRef.current = {
      active: true,
      isDouble: forDoubleSided,
      step: 0,
      front: { low: 5.5, high: 24, best: 5.5, current: initialMid },
      back: { low: 5.5, high: 24, best: 5.5, current: initialMid },
    };
    setIsAutoFitting(true);
    setConfig((prev) => ({
      ...prev,
      fontSizePt: initialMid,
      ...(forDoubleSided ? { backFontSizePt: initialMid } : {}),
    }));
    setAutoFitTick((t) => t + 1);
  }, []);

  const startAutoFit = useCallback(() => {
    triggerAutoFit(config.printSides === 'double');
  }, [config.printSides, triggerAutoFit]);

  // Runs strictly after BrachaCardSheet's useLayoutEffect measurements update frontOverflowRef & backOverflowRef
  useEffect(() => {
    const state = autoFitStateRef.current;
    if (!state.active || autoFitTick === 0) return;

    const advanceBound = (b: BinaryBound, overflow: number): BinaryBound => {
      let low = b.low;
      let high = b.high;
      let best = b.best;
      if (overflow === 0) {
        best = Math.max(best, b.current);
        low = b.current;
      } else {
        high = b.current;
      }
      const nextMid = Number(((low + high) / 2).toFixed(2));
      return { low, high, best, current: nextMid };
    };

    state.front = advanceBound(state.front, frontOverflowRef.current);
    if (state.isDouble) {
      state.back = advanceBound(state.back, backOverflowRef.current);
    }
    state.step += 1;

    const frontDone = state.front.high - state.front.low < 0.16;
    const backDone = !state.isDouble || state.back.high - state.back.low < 0.16;

    if (state.step >= 9 || (frontDone && backDone)) {
      state.active = false;
      setIsAutoFitting(false);
      const finalFront = Math.max(5.5, Math.floor((state.front.best - 0.15) * 10) / 10);
      const finalBack = Math.max(5.5, Math.floor((state.back.best - 0.15) * 10) / 10);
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
      if (sides === 'double') {
        setConfig((prev) => {
          if (prev.scope === 'birkot_hatorah') {
            return {
              ...prev,
              printSides: 'double',
              scope: 'birkot_hatorah',
              columnLayout: 'single',
              sectionPages: {
                ...prev.sectionPages,
                torahTzivah: 1,
                birkotHaTorah: 1,
                birkatHaGomel: 2,
              },
            };
          }
          return {
            ...prev,
            printSides: 'double',
            scope: 'both',
          };
        });
        requestAnimationFrame(() => triggerAutoFit(true));
      } else {
        setConfig((prev) => {
          if (prev.scope === 'birkot_hatorah') {
            return {
              ...prev,
              printSides: 'single',
              scope: 'birkot_hatorah',
              columnLayout: 'single',
              fontSizePt: prev.languageMode === 'hebrew_english' ? 11.2 : 14.2,
            };
          }
          return {
            ...prev,
            printSides: 'single',
            scope: 'both',
            columnLayout: 'split_sections',
            fontSizePt: prev.languageMode === 'hebrew_english' ? 7.6 : 8.6,
          };
        });
        backOverflowRef.current = 0;
        setBackOverflowPx(0);
      }
    },
    [triggerAutoFit]
  );

  const handleMoveSectionPage = useCallback(
    (key: SectionPageKey, page: 1 | 2) => {
      let promotedToDouble = false;
      setConfig((prev) => {
        if (prev.printSides === 'single' && page === 2) {
          promotedToDouble = true;
          return {
            ...prev,
            printSides: 'double',
            scope: prev.scope === 'birkot_hatorah' ? 'birkot_hatorah' : 'both',
            sectionPages: {
              modehAni: 1,
              netilatYadayim: 1,
              torahTzivah: 1,
              asherYatzar: 1,
              elohaiNeshamah: 1,
              morningBlessings: 1,
              yehiRatzon: 1,
              birkotHaTorah: 1,
              birkatHaGomel: 1,
              torahMishnayot: 1,
              shema: 1,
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
      if (promotedToDouble) {
        requestAnimationFrame(() => triggerAutoFit(true));
      }
    },
    [triggerAutoFit]
  );

  const handleApplyDoubleSplit = useCallback(
    (mode: 'balanced' | 'shema_only' | 'yehi_ratzon_back') => {
      setConfig((prev) => ({
        ...prev,
        printSides: 'double',
        scope: 'both',
        sectionPages:
          mode === 'balanced'
            ? { ...DEFAULT_SECTION_PAGES }
            : mode === 'yehi_ratzon_back'
            ? { ...DEFAULT_SECTION_PAGES, yehiRatzon: 2 }
            : { ...SHEMA_ONLY_BACK_PAGES },
      }));
      requestAnimationFrame(() => triggerAutoFit(true));
    },
    [triggerAutoFit]
  );

  const handleApplyKidFriendly = useCallback(
    (level: 'early' | 'full') => {
      const kidTheme =
        DESIGN_PRESETS.find((p) => p.id === 'sunny_morning_kids') ?? DESIGN_PRESETS[0];
      backOverflowRef.current = 0;
      setBackOverflowPx(0);
      setConfig((prev) => ({
        ...prev,
        kidFriendly: true,
        printSides: 'single',
        scope: 'both',
        orientation: 'portrait',
        columnLayout: level === 'early' ? 'single' : 'split_sections',
        languageMode: 'hebrew_titles',
        showNikud: true,
        emphasizeOpeningWords: true,
        enlargeShemaLetters: true,
        hebrewFont: kidTheme.hebrewFont,
        headingFont: kidTheme.headingFont,
        alternateParagraphFonts: false,
        paragraphFonts: {},
        lineHeight: level === 'early' ? 1.56 : 1.44,
        letterSpacingEm: level === 'early' ? 0.01 : 0,
        presetId: kidTheme.id,
        colors: { ...kidTheme.colors },
        borderStyle: kidTheme.borderStyle,
        borderSize: 1.0,
        borderInset: 20,
        emblemStyle: kidTheme.emblemStyle,
        paperTexture: kidTheme.paperTexture,
        headerStyle: kidTheme.headerStyle,
        dividerStyle: kidTheme.dividerStyle,
        sections:
          level === 'early'
            ? {
                modehAni: true,
                netilatYadayim: true,
                torahTzivah: true,
                asherYatzar: true,
                elohaiNeshamah: false,
                birkotHaTorah: false,
                birkatHaGomel: false,
                torahMishnayot: false,
                morningBlessings: false,
                yehiRatzon: false,
                elMelechNeeman: false,
                shemaParagraphs: false,
              }
            : {
                modehAni: true,
                netilatYadayim: true,
                torahTzivah: true,
                asherYatzar: true,
                elohaiNeshamah: true,
                birkotHaTorah: true,
                birkatHaGomel: false,
                torahMishnayot: false,
                morningBlessings: true,
                yehiRatzon: false,
                elMelechNeeman: false,
                shemaParagraphs: true,
              },
      }));
      requestAnimationFrame(() => triggerAutoFit(false));
    },
    [triggerAutoFit]
  );

  const handleToggleKidFriendly = useCallback(() => {
    setConfig((prev) => {
      const nextKid = !prev.kidFriendly;
      if (nextKid) {
        const kidTheme =
          DESIGN_PRESETS.find((p) => p.id === 'sunny_morning_kids') ?? DESIGN_PRESETS[0];
        return {
          ...prev,
          kidFriendly: true,
          presetId: kidTheme.id,
          colors: { ...kidTheme.colors },
          borderStyle: kidTheme.borderStyle,
          emblemStyle: kidTheme.emblemStyle,
          hebrewFont: kidTheme.hebrewFont,
          headingFont: kidTheme.headingFont,
          sections: {
            ...prev.sections,
            torahTzivah: true,
          },
        };
      }
      const adultTheme = DESIGN_PRESETS[0];
      return {
        ...prev,
        kidFriendly: false,
        presetId: adultTheme.id,
        colors: { ...adultTheme.colors },
        borderStyle: adultTheme.borderStyle,
        emblemStyle: adultTheme.emblemStyle,
        hebrewFont: adultTheme.hebrewFont,
        headingFont: adultTheme.headingFont,
      };
    });
  }, []);

  const handleScopeChange = useCallback(
    (scope: CardScope) => {
      backOverflowRef.current = 0;
      setBackOverflowPx(0);
      setConfig((prev) => {
        if (scope === 'birkot_hatorah') {
          return {
            ...prev,
            kidFriendly: false,
            printSides: 'single',
            scope,
            columnLayout: 'single',
            colorCodeAliyah: prev.colorCodeAliyah ?? true,
            fontSizePt: prev.languageMode === 'hebrew_english' ? 11.2 : 14.2,
            sections: {
              ...prev.sections,
              birkotHaTorah: true,
              birkatHaGomel: true,
            },
            sectionPages: {
              ...prev.sectionPages,
              torahTzivah: 1,
              birkotHaTorah: 1,
              birkatHaGomel: 2,
            },
          };
        }
        if (scope === 'shema') {
          return {
            ...prev,
            kidFriendly: false,
            printSides: 'single',
            scope,
            columnLayout: 'single',
            fontSizePt: prev.languageMode === 'hebrew_english' ? 10.6 : 13.4,
          };
        }
        if (scope === 'birkot_hashachar') {
          return {
            ...prev,
            kidFriendly: false,
            printSides: 'single',
            scope,
            columnLayout: 'two_column',
            fontSizePt: prev.languageMode === 'hebrew_english' ? 8.8 : 11.4,
          };
        }
        return {
          ...prev,
          kidFriendly: false,
          printSides: 'single',
          scope,
          columnLayout: 'split_sections',
          fontSizePt: prev.languageMode === 'hebrew_english' ? 7.6 : 8.6,
        };
      });
      if (scope === 'birkot_hatorah') {
        requestAnimationFrame(() => triggerAutoFit(false));
      }
    },
    [triggerAutoFit]
  );

  const handleToggleSection = useCallback((key: keyof SectionToggles) => {
    setConfig((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [key]: !prev.sections[key],
      },
    }));
  }, []);

  const handleApplyPreset = useCallback((preset: DesignPreset) => {
    setConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      kidFriendly: preset.id.endsWith('_kids') ? true : prev.kidFriendly,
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
    (key: keyof CardConfig['colors'], value: string) => {
      setConfig((prev) => ({
        ...prev,
        presetId: 'custom',
        colors: {
          ...prev.colors,
          [key]: value,
        },
      }));
    },
    []
  );

  const handleReset = useCallback(() => {
    setConfig(DEFAULT_CARD_CONFIG);
    setActiveSavedPresetId(null);
    backOverflowRef.current = 0;
    setBackOverflowPx(0);
  }, []);

  const handleSavePreset = useCallback(
    (name: string, includeLiturgy: boolean) => {
      const now = Date.now();
      const newPreset: SavedPreset = {
        id:
          typeof crypto !== 'undefined' && 'randomUUID' in crypto
            ? crypto.randomUUID()
            : `preset_${now}_${Math.random().toString(36).slice(2, 7)}`,
        name,
        createdAt: now,
        updatedAt: now,
        style: extractStyleSnapshot(config),
        ...(includeLiturgy
          ? {
              liturgy: {
                nusach: config.nusach,
                scope: config.scope,
                kidFriendly: config.kidFriendly,
                gender: config.gender,
                divineName: config.divineName,
                languageMode: config.languageMode,
                sections: { ...config.sections },
                sectionPages: { ...config.sectionPages },
                showBsd: config.showBsd,
              },
            }
          : {}),
      };
      setSavedPresets((prev) => [newPreset, ...prev]);
      setActiveSavedPresetId(newPreset.id);
      setRecentlyDeletedPreset(null);
    },
    [config]
  );

  const handleApplySavedPreset = useCallback((preset: SavedPreset) => {
    setConfig((prev) => ({
      ...prev,
      ...preset.style,
      kidFriendly: preset.liturgy?.kidFriendly ?? preset.style.kidFriendly ?? prev.kidFriendly,
      colorCodeAliyah: preset.style.colorCodeAliyah ?? prev.colorCodeAliyah,
      hebrewFont: sanitizeHebrewFontId(preset.style.hebrewFont, prev.hebrewFont),
      secondaryHebrewFont: sanitizeHebrewFontId(
        preset.style.secondaryHebrewFont,
        prev.secondaryHebrewFont
      ),
      headingFont: sanitizeHebrewFontId(preset.style.headingFont, prev.headingFont),
      alternateParagraphFonts:
        preset.style.alternateParagraphFonts ?? prev.alternateParagraphFonts,
      paragraphFonts: sanitizeParagraphFonts(preset.style.paragraphFonts),
      backFontSizePt: preset.style.backFontSizePt ?? prev.backFontSizePt,
      printSides: preset.style.printSides ?? prev.printSides,
      headingScale: preset.style.headingScale ?? 1.0,
      letterSpacingEm: preset.style.letterSpacingEm ?? 0,
      borderSize: preset.style.borderSize ?? 1.0,
      borderInset: preset.style.borderInset ?? 20,
      customBorderImage: preset.style.customBorderImage,
      paperTextureIntensity: preset.style.paperTextureIntensity ?? 70,
      paperVignette: preset.style.paperVignette ?? false,
      colors: { ...preset.style.colors },
      ...(preset.liturgy
        ? {
            nusach: preset.liturgy.nusach,
            scope: preset.liturgy.scope,
            gender: preset.liturgy.gender,
            divineName: sanitizeDivineName(preset.liturgy.divineName),
            languageMode: preset.liturgy.languageMode,
            sections: {
              ...DEFAULT_CARD_CONFIG.sections,
              ...preset.liturgy.sections,
            },
            sectionPages: {
              ...DEFAULT_SECTION_PAGES,
              ...(preset.liturgy.sectionPages ?? {}),
            },
            showBsd: preset.liturgy.showBsd,
          }
        : {}),
    }));
    setActiveSavedPresetId(preset.id);
  }, []);

  const handleOverwriteSavedPreset = useCallback(
    (id: string) => {
      setSavedPresets((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          return {
            ...item,
            updatedAt: Date.now(),
            style: extractStyleSnapshot(config),
            ...(item.liturgy
              ? {
                  liturgy: {
                    nusach: config.nusach,
                    scope: config.scope,
                    kidFriendly: config.kidFriendly,
                    gender: config.gender,
                    divineName: config.divineName,
                    languageMode: config.languageMode,
                    sections: { ...config.sections },
                    sectionPages: { ...config.sectionPages },
                    showBsd: config.showBsd,
                  },
                }
              : {}),
          };
        })
      );
      setActiveSavedPresetId(id);
    },
    [config]
  );

  const handleRenameSavedPreset = useCallback((id: string, newName: string) => {
    setSavedPresets((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, name: newName, updatedAt: Date.now() } : item
      )
    );
  }, []);

  const handleDeleteSavedPreset = useCallback((id: string) => {
    setSavedPresets((prev) => {
      const target = prev.find((item) => item.id === id) ?? null;
      if (target) {
        setRecentlyDeletedPreset(target);
      }
      return prev.filter((item) => item.id !== id);
    });
    setActiveSavedPresetId((prev) => (prev === id ? null : prev));
  }, []);

  const handleUndoDeletePreset = useCallback(() => {
    if (!recentlyDeletedPreset) return;
    setSavedPresets((prev) => [recentlyDeletedPreset, ...prev]);
    setRecentlyDeletedPreset(null);
  }, [recentlyDeletedPreset]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const isDoubleSided = config.printSides === 'double';

  const frontSheetConfig = useMemo<CardConfig>(() => {
    if (!isDoubleSided) return config;
    if (config.scope === 'birkot_hatorah') {
      return {
        ...config,
        scope: 'birkot_hatorah',
      };
    }
    const frontHasShema = config.sectionPages.shema === 1;
    return {
      ...config,
      scope: 'both',
      columnLayout:
        config.columnLayout === 'split_sections' && !frontHasShema
          ? 'two_column'
          : config.columnLayout,
    };
  }, [config, isDoubleSided]);

  const backSheetConfig = useMemo<CardConfig>(() => {
    if (config.scope === 'birkot_hatorah') {
      return {
        ...config,
        scope: 'birkot_hatorah',
        fontSizePt: config.backFontSizePt,
      };
    }
    const backHasTorahOrBirkot =
      (config.sections.birkotHaTorah && config.sectionPages.birkotHaTorah === 2) ||
      (config.sections.torahMishnayot && config.sectionPages.torahMishnayot === 2) ||
      (config.sections.morningBlessings && config.sectionPages.morningBlessings === 2) ||
      (config.sections.yehiRatzon && config.sectionPages.yehiRatzon === 2);
    return {
      ...config,
      scope: 'both',
      fontSizePt: config.backFontSizePt,
      columnLayout:
        config.columnLayout === 'split_sections'
          ? backHasTorahOrBirkot
            ? 'two_column'
            : 'single'
          : config.columnLayout,
    };
  }, [config]);

  const summarizePage = useCallback(
    (page: 1 | 2): string => {
      const parts: string[] = [];
      if (config.scope === 'birkot_hatorah') {
        if (config.sections.torahTzivah && config.sectionPages.torahTzivah === page) {
          parts.push('Torah Tzivah');
        }
        if (config.sections.birkotHaTorah && config.sectionPages.birkotHaTorah === page) {
          parts.push('Aliyah Blessings');
        }
        if ((config.sections.birkatHaGomel ?? true) && config.sectionPages.birkatHaGomel === page) {
          parts.push('Birkat HaGomel');
        }
        return parts.length > 0 ? parts.join(' · ') : 'Empty Side';
      }
      const hasBirkot =
        (config.sections.modehAni && config.sectionPages.modehAni === page) ||
        (config.sections.morningBlessings && config.sectionPages.morningBlessings === page) ||
        (config.sections.yehiRatzon && config.sectionPages.yehiRatzon === page);
      const hasTorah =
        (config.sections.birkotHaTorah && config.sectionPages.birkotHaTorah === page) ||
        (config.sections.torahMishnayot && config.sectionPages.torahMishnayot === page);
      const hasShema = config.sectionPages.shema === page;
      if (hasBirkot) parts.push('Birkot HaShachar');
      if (hasTorah) parts.push('Torah & Mishnayot');
      if (hasShema) parts.push('Kriat Shema');
      return parts.length > 0 ? parts.join(' · ') : 'Empty Side';
    },
    [config.scope, config.sections, config.sectionPages]
  );

  const totalOverflow = isDoubleSided
    ? Math.max(frontOverflowPx, backOverflowPx)
    : frontOverflowPx;

  const activeScale = zoomMode === 'fit' ? fitScale : zoomMode;
  const sheetW = config.orientation === 'portrait' ? 816 : 1056;
  const sheetH = config.orientation === 'portrait' ? 1056 : 816;
  const activeFontName =
    HEBREW_FONTS.find((f) => f.id === config.hebrewFont)?.name ?? 'Frank Ruhl Libre';

  const activeSelectionId: ModuleSelectionId = isExtraModuleId(activeModule)
    ? activeModule
    : activeModule === 'kiddush'
    ? 'kiddush'
    : activeModule === 'hadlakatneirot'
    ? 'hadlakatneirot'
    : activeModule === 'birkathamazon'
    ? 'birkathamazon'
    : activeModule === 'havdalah'
    ? 'havdalah'
    : activeModule === 'kaddish'
    ? 'kaddish'
    : activeModule === 'misheberach'
    ? 'misheberach'
    : activeModule === 'britmilah'
    ? 'britmilah'
    : activeModule === 'chuppah'
    ? 'chuppah'
    : config.kidFriendly
    ? 'kid_friendly'
    : config.scope === 'birkot_hatorah'
    ? 'aliyah'
    : 'bracha';

  const handleSelectModule = useCallback(
    (id: ModuleSelectionId) => {
      if (id === 'bracha') {
        setActiveModule('bracha');
        handleScopeChange('both');
      } else if (id === 'aliyah') {
        setActiveModule('bracha');
        handleScopeChange('birkot_hatorah');
      } else if (id === 'kid_friendly') {
        setActiveModule('bracha');
        handleApplyKidFriendly('early');
      } else {
        setActiveModule(id);
      }
    },
    [handleScopeChange, handleApplyKidFriendly]
  );

  const handleResetActiveModule = useCallback(() => {
    if (isExtraModuleId(activeModule)) {
      setExtraResetSignal((s) => s + 1);
    } else if (activeModule === 'kiddush') {
      setKiddushResetSignal((s) => s + 1);
    } else if (activeModule === 'hadlakatneirot') {
      setHadlakatResetSignal((s) => s + 1);
    } else if (activeModule === 'birkathamazon') {
      setBencherResetSignal((s) => s + 1);
    } else if (activeModule === 'havdalah') {
      setHavdalahResetSignal((s) => s + 1);
    } else if (activeModule === 'kaddish') {
      setKaddishResetSignal((s) => s + 1);
    } else if (activeModule === 'misheberach') {
      setMiSheberachResetSignal((s) => s + 1);
    } else if (activeModule === 'britmilah') {
      setBritMilahResetSignal((s) => s + 1);
    } else if (activeModule === 'chuppah') {
      setChuppahResetSignal((s) => s + 1);
    } else {
      handleReset();
    }
  }, [activeModule, handleReset]);

  const activeIsDouble = isExtraModuleId(activeModule)
    ? extraIsDouble
    : activeModule === 'kiddush'
    ? kiddushIsDouble
    : activeModule === 'hadlakatneirot'
    ? hadlakatIsDouble
    : activeModule === 'birkathamazon'
    ? bencherIsDouble
    : activeModule === 'havdalah'
    ? havdalahIsDouble
    : activeModule === 'kaddish'
    ? kaddishIsDouble
    : activeModule === 'misheberach'
    ? miSheberachIsDouble
    : activeModule === 'britmilah'
    ? britMilahIsDouble
    : activeModule === 'chuppah'
    ? chuppahIsDouble
    : isDoubleSided;

  return (
    <PrintFormatProvider>
    <StudioSuiteProvider activeModule={activeSelectionId} onJumpModule={handleSelectModule}>
    <div className="print-app-root flex h-screen flex-col overflow-hidden bg-[#EFECE5] text-stone-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="no-print flex h-15 shrink-0 items-center justify-between gap-4 sm:gap-8 border-b border-stone-200/90 bg-[#FBF9F5] px-4 sm:px-6">
        {/* Zone 1: Single-line Display Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => e.preventDefault()}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-stone-950 whitespace-nowrap shrink-0"
        >
          Siddur Press
        </a>

        {/* Zone 2: Unified Module Dropdown + Keepsake & Suite + Reset Action */}
        <nav className="flex items-center gap-4 sm:gap-5 text-sm font-medium text-stone-600">
          <ModuleSwitcherMenu
            activeId={activeSelectionId}
            onSelect={handleSelectModule}
            uiLang={uiLang}
          />
          <button
            type="button"
            onClick={() => setSuiteDrawerOpen(true)}
            className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-stone-700 transition-colors hover:border-amber-700 hover:text-stone-950"
          >
            Keepsake &amp; Suite
          </button>
          <button
            type="button"
            onClick={handleResetActiveModule}
            className="hidden md:inline-block whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 text-stone-500 transition-colors hover:text-stone-900"
          >
            {ui.navReset}
          </button>
        </nav>

        {/* Zone 3: Language Flag Switcher + Single Primary Print & Format Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <LanguageFlagMenu
            activeLang={uiLang}
            onSelectLang={handleSelectHeaderLang}
            applyToCard={applyHeaderLangToCards}
            onToggleApplyToCard={() => setApplyHeaderLangToCards((v) => !v)}
          />
          <PrintExportMenu
            printLabel={activeIsDouble ? ui.printDouble : ui.printSingle}
            filePrefix={`siddur-press-${activeSelectionId}`}
          />
        </div>
      </header>

      {/* Main Studio Workspace */}
      {activeModule === 'kiddush' ? (
        <KiddushStudio
          key={`kiddush-${suiteThemeTick}`}
          resetSignal={kiddushResetSignal}
          onPrintSidesChange={setKiddushIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'hadlakatneirot' ? (
        <HadlakatNeirotStudio
          key={`hadlakat-${suiteThemeTick}`}
          resetSignal={hadlakatResetSignal}
          onPrintSidesChange={setHadlakatIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'birkathamazon' ? (
        <BirkatHaMazonStudio
          key={`bencher-${suiteThemeTick}`}
          resetSignal={bencherResetSignal}
          onPrintSidesChange={setBencherIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'havdalah' ? (
        <HavdalahStudio
          key={`havdalah-${suiteThemeTick}`}
          resetSignal={havdalahResetSignal}
          onPrintSidesChange={setHavdalahIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'kaddish' ? (
        <KaddishStudio
          key={`kaddish-${suiteThemeTick}`}
          resetSignal={kaddishResetSignal}
          onPrintSidesChange={setKaddishIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'misheberach' ? (
        <MiSheberachStudio
          key={`misheberach-${suiteThemeTick}`}
          resetSignal={miSheberachResetSignal}
          onPrintSidesChange={setMiSheberachIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'britmilah' ? (
        <BritMilahStudio
          key={`britmilah-${suiteThemeTick}`}
          resetSignal={britMilahResetSignal}
          onPrintSidesChange={setBritMilahIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : activeModule === 'chuppah' ? (
        <ChuppahStudio
          key={`chuppah-${suiteThemeTick}`}
          resetSignal={chuppahResetSignal}
          onPrintSidesChange={setChuppahIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : isExtraModuleId(activeModule) ? (
        <UniversalCardStudio
          key={`${activeModule}-${suiteThemeTick}`}
          moduleDef={EXTRA_MODULE_MAP[activeModule]}
          resetSignal={extraResetSignal}
          onPrintSidesChange={setExtraIsDouble}
          uiLang={uiLang}
          headerLangSync={headerLangSync}
        />
      ) : (
      <div className="print-workspace-main flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Desktop Inspector Sidebar */}
        <div className="hidden h-full lg:block">
          <InspectorPanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
            config={config}
            onUpdate={handleUpdate}
            onSetPrintSides={handleSetPrintSides}
            onMoveSectionPage={handleMoveSectionPage}
            onApplyDoubleSplit={handleApplyDoubleSplit}
            onApplyKidFriendly={handleApplyKidFriendly}
            onToggleKidFriendly={handleToggleKidFriendly}
            onToggleSection={handleToggleSection}
            onApplyPreset={handleApplyPreset}
            onUpdateColor={handleUpdateColor}
            savedPresets={savedPresets}
            activeSavedPresetId={activeSavedPresetId}
            onSavePreset={handleSavePreset}
            onApplySavedPreset={handleApplySavedPreset}
            onOverwriteSavedPreset={handleOverwriteSavedPreset}
            onRenameSavedPreset={handleRenameSavedPreset}
            onDeleteSavedPreset={handleDeleteSavedPreset}
            recentlyDeletedPreset={recentlyDeletedPreset}
            onUndoDeletePreset={handleUndoDeletePreset}
            onAutoFit={startAutoFit}
            isAutoFitting={isAutoFitting}
            previewMode={previewMode}
            onTogglePreviewMode={() => setPreviewMode((prev) => !prev)}
            uiLang={uiLang}
          />
        </div>

        {/* Mobile Inspector Drawer Toggle & Overlay */}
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
                <InspectorPanel
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                  config={config}
                  onUpdate={handleUpdate}
                  onSetPrintSides={handleSetPrintSides}
                  onMoveSectionPage={handleMoveSectionPage}
                  onApplyDoubleSplit={handleApplyDoubleSplit}
                  onApplyKidFriendly={handleApplyKidFriendly}
                  onToggleKidFriendly={handleToggleKidFriendly}
                  onToggleSection={handleToggleSection}
                  onApplyPreset={handleApplyPreset}
                  onUpdateColor={handleUpdateColor}
                  savedPresets={savedPresets}
                  activeSavedPresetId={activeSavedPresetId}
                  onSavePreset={handleSavePreset}
                  onApplySavedPreset={handleApplySavedPreset}
                  onOverwriteSavedPreset={handleOverwriteSavedPreset}
                  onRenameSavedPreset={handleRenameSavedPreset}
                  onDeleteSavedPreset={handleDeleteSavedPreset}
                  recentlyDeletedPreset={recentlyDeletedPreset}
                  onUndoDeletePreset={handleUndoDeletePreset}
                  onAutoFit={startAutoFit}
                  isAutoFitting={isAutoFitting}
                  previewMode={previewMode}
                  onTogglePreviewMode={() => setPreviewMode((prev) => !prev)}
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

        {/* Right Canvas Area: Toolbar + Archival Drafting Desk */}
        <main className="flex min-w-0 flex-1 flex-col">
          {/* Operational Canvas Utility Strip */}
          <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/90 bg-[#F6F3EC] px-4 py-2.5 lg:px-6">
            {/* Left: Quick Nusach Switcher + Mobile Inspector Button */}
            <div className="flex items-center gap-3">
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

              {/* Quick 1-Page / 2-Page Double-Sided Toggle */}
              <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => handleSetPrintSides('single')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    !isDoubleSided
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Fit everything on 1 US Letter page"
                >
                  {ui.onePage}
                </button>
                <button
                  type="button"
                  onClick={() => handleSetPrintSides('double')}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    isDoubleSided
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Move onto 2 pages (Double-Sided US Letter)"
                >
                  {ui.twoPages}
                </button>
              </div>

              {/* Quick Portrait / Landscape Orientation Toggle */}
              <div className="flex items-center gap-0.5 rounded-md bg-stone-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    handleUpdate({ orientation: 'portrait' });
                    requestAnimationFrame(() => triggerAutoFit(isDoubleSided));
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    config.orientation === 'portrait'
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Portrait US Letter (8.5 × 11 in)"
                >
                  {ui.portrait}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleUpdate({ orientation: 'landscape' });
                    requestAnimationFrame(() => triggerAutoFit(isDoubleSided));
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    config.orientation === 'landscape'
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                  title="Landscape US Letter (11 × 8.5 in)"
                >
                  {ui.landscape}
                </button>
              </div>

              <div className="hidden items-center gap-2 text-xs text-stone-500 2xl:flex">
                <span className="font-mono-tabular">
                  {isDoubleSided ? '2-Sided Letter' : 'US Letter'}{' '}
                  {config.orientation === 'portrait' ? '8.5 × 11 in' : '11 × 8.5 in'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeFontName}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {isDoubleSided
                    ? `${config.fontSizePt.toFixed(1)} / ${config.backFontSizePt.toFixed(1)} pt`
                    : `${config.fontSizePt.toFixed(1)} pt`}
                </span>
              </div>
            </div>

            {/* Right: Fit Check, Auto-Fit Action, Preview Mode, and Zoom Controls */}
            <div className="flex items-center gap-3">
              {totalOverflow > 2 ? (
                <div className="flex items-center gap-2 text-xs font-medium text-amber-800">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">
                    {isDoubleSided ? ui.overflowsSide : ui.overflowsOne}
                  </span>
                  {!isDoubleSided && (
                    <button
                      type="button"
                      onClick={() => handleSetPrintSides('double')}
                      className="rounded border border-stone-900 bg-stone-900 px-2.5 py-1 text-xs font-semibold text-stone-50 transition-colors hover:bg-stone-800 whitespace-nowrap"
                    >
                      {ui.twoPages}
                    </button>
                  )}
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
                    title={
                      isDoubleSided
                        ? 'Automatically maximize font size on both Front and Back US Letter pages'
                        : 'Automatically maximize font size to fill one US Letter sheet'
                    }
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

              {/* Preview Mode Toggle (Hide/Show Non-Printing Margins & Guides) */}
              <button
                type="button"
                role="switch"
                aria-checked={previewMode}
                onClick={() => setPreviewMode((prev) => !prev)}
                title={
                  previewMode
                    ? 'Exit Preview Mode to show margins and guides (W)'
                    : 'Enter Preview Mode to hide non-printing margins and guides (W)'
                }
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-stone-900 ${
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

              {/* Zoom Stepper */}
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
                  className={`min-w-[44px] rounded px-1.5 py-0.5 text-center font-mono-tabular text-xs font-medium transition-colors ${
                    zoomMode === 'fit'
                      ? 'bg-stone-200/80 text-stone-950'
                      : 'text-stone-600 hover:bg-stone-200/60'
                  }`}
                  title="Reset zoom to fit viewport"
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
                  onClick={handleReset}
                  aria-label="Reset card to defaults"
                  title="Reset card to defaults"
                  className="ml-1 rounded p-1 text-stone-500 hover:bg-stone-200/70 hover:text-stone-950 md:hidden"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Archival Drafting Desk Canvas */}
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
              {/* Side 1 (Single Sheet or Front Side of Double-Sided Card) */}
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
                    <BrachaCardSheet
                      config={frontSheetConfig}
                      pageFilter={isDoubleSided ? 1 : undefined}
                      previewMode={previewMode}
                      onOverflowChange={handleFrontOverflow}
                    />
                  </div>
                </div>
              </div>

              {/* Side 2 (Back Side of Double-Sided Card) */}
              {isDoubleSided && (
                <div className="print-sheet-wrapper flex flex-col items-center">
                  <div className="no-print mb-2 flex items-center gap-2 text-xs text-stone-600">
                    <span className="font-semibold text-stone-800">Side 2 · Back</span>
                    <span aria-hidden="true">·</span>
                    <span>{summarizePage(2)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">
                      {config.backFontSizePt.toFixed(1)} pt
                    </span>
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
                      <BrachaCardSheet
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
      )}
      <SuiteSyncBridge
        drawerOpen={suiteDrawerOpen}
        onCloseDrawer={() => setSuiteDrawerOpen(false)}
        activeModule={activeSelectionId}
        onSelectModule={handleSelectModule}
        onThemeBroadcast={handleThemeBroadcast}
      />
    </div>
    </StudioSuiteProvider>
    </PrintFormatProvider>
  );
}
