import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { ModuleSelectionId } from '../components/ModuleSwitcherMenu';
import { DESIGN_PRESETS } from '../data/presets';
import {
  BorderStyle,
  CardColors,
  DividerStyle,
  EmblemStyle,
  HeaderStyle,
  HebrewFontId,
  PaperTexture,
} from '../types/card';
import { DedicationTemplateId } from '../utils/hebrewDate';
import {
  EXTRA_MODULE_MAP,
  EXTRA_MODULE_STORAGE_KEYS,
  isExtraModuleId,
} from '../modules/liturgy/registry';

export type MonogramMode = 'none' | 'text' | 'logo';

export interface InlineFillNames {
  // Mi Sheberach
  patientMan: string;
  patientWoman: string;
  patientMenPlural: string;
  patientWomenPlural: string;
  // Brit Milah
  babyName: string;
  fatherName: string;
  motherName: string;
  // Chuppah
  groomName: string;
  brideName: string;
  weddingDate: string;
}

export interface KeepsakeConfig {
  // Simcha & Event Dedication
  dedicationTemplate: DedicationTemplateId;
  honoreeHebrew: string;
  honoreeEnglish: string;
  customDedicationLine: string;
  gregorianDate: string; // YYYY-MM-DD
  includeHebrewDate: boolean;
  includeGregorianDate: boolean;
  showOnAllSides: boolean;

  // Monogram & Logo Crest
  monogramMode: MonogramMode;
  monogramText: string;
  monogramSubtext: string;
  logoDataUrl: string;
  logoHeightPx: number;

  // QR Code Footer
  qrEnabled: boolean;
  qrUrl: string;
  qrLabel: string;

  // Inline Name Fill-Ins
  inlineNames: InlineFillNames;
}

export interface SharedVisualTheme {
  id: string;
  name: string;
  description?: string;
  colors: CardColors;
  borderStyle: BorderStyle;
  emblemStyle: EmblemStyle;
  paperTexture: PaperTexture;
  hebrewFont: HebrewFontId;
  headingFont: HebrewFontId;
  headerStyle: HeaderStyle;
  dividerStyle: DividerStyle;
}

export interface SimchaPackDefinition {
  id: string;
  name: string;
  subtitle: string;
  occasionTag: string;
  modules: { id: ModuleSelectionId; label: string }[];
  defaultDedicationTemplate: DedicationTemplateId;
  theme: SharedVisualTheme;
}

export const DEFAULT_INLINE_NAMES: InlineFillNames = {
  patientMan: '',
  patientWoman: '',
  patientMenPlural: '',
  patientWomenPlural: '',
  babyName: '',
  fatherName: '',
  motherName: '',
  groomName: '',
  brideName: '',
  weddingDate: '',
};

export const DEFAULT_KEEPSAKE_CONFIG: KeepsakeConfig = {
  dedicationTemplate: 'none',
  honoreeHebrew: '',
  honoreeEnglish: '',
  customDedicationLine: '',
  gregorianDate: '',
  includeHebrewDate: true,
  includeGregorianDate: false,
  showOnAllSides: false,
  monogramMode: 'none',
  monogramText: 'ב״ה',
  monogramSubtext: '',
  logoDataUrl: '',
  logoHeightPx: 34,
  qrEnabled: false,
  qrUrl: '',
  qrLabel: 'Scan for shul schedule & audio guide',
  inlineNames: { ...DEFAULT_INLINE_NAMES },
};

export const ALL_MODULE_STORAGE_KEYS = [
  'siddur_press_bracha_card_v1',
  'siddur_press_kiddush_card_v2',
  'siddur_press_hadlakat_neirot_card_v1',
  'siddur_press_bencher_card_v1',
  'siddur_press_havdalah_card_v1',
  'siddur_press_kaddish_card_v1',
  'siddur_press_misheberach_card_v1',
  'siddur_press_brit_milah_card_v1',
  'siddur_press_chuppah_card_v1',
  ...EXTRA_MODULE_STORAGE_KEYS,
] as const;

export const SIMCHA_PACKS: SimchaPackDefinition[] = [
  {
    id: 'shabbat_hosting_pack',
    name: 'Shabbat Hosting Pack',
    subtitle: 'Candle lighting, Kiddush, Bencher & Havdalah in warm Jerusalem stone & brass.',
    occasionTag: '4 Coordinated Cards',
    modules: [
      { id: 'hadlakatneirot', label: 'Candle Lighting' },
      { id: 'kiddush', label: 'Shabbat Kiddush' },
      { id: 'birkathamazon', label: 'Birkat HaMazon' },
      { id: 'havdalah', label: 'Havdalah' },
    ],
    defaultDedicationTemplate: 'shabbat_hosts',
    theme: {
      id: 'pack_shabbat_hosting',
      name: 'Jerusalem Parchment & Gold',
      colors: {
        paperBg: '#FBF7EE',
        inkColor: '#1E1A16',
        headingColor: '#2B2218',
        accentColor: '#9A6F2B',
        mutedColor: '#6E5F4E',
      },
      borderStyle: 'vilna_double',
      emblemStyle: 'star',
      paperTexture: 'cotton',
      hebrewFont: 'frank_ruhl',
      headingFont: 'frank_ruhl',
      headerStyle: 'medallion',
      dividerStyle: 'ornamental',
    },
  },
  {
    id: 'wedding_chuppah_pack',
    name: 'Wedding & Sheva Brachot Suite',
    subtitle: 'Ivory vellum with antique rose-gold filigree for Chuppah programs & benchers.',
    occasionTag: '3 Coordinated Cards',
    modules: [
      { id: 'chuppah', label: 'Chuppah Ceremony' },
      { id: 'birkathamazon', label: 'Sheva Brachot Bencher' },
      { id: 'kiddush', label: 'Aufruf / Shabbat Kiddush' },
    ],
    defaultDedicationTemplate: 'wedding',
    theme: {
      id: 'pack_wedding_suite',
      name: 'Ivory Vellum & Rose Gold',
      colors: {
        paperBg: '#FDFBF7',
        inkColor: '#231C1E',
        headingColor: '#5B2138',
        accentColor: '#A87C44',
        mutedColor: '#756368',
      },
      borderStyle: 'baroque_scroll',
      emblemStyle: 'pomegranate',
      paperTexture: 'vellum',
      hebrewFont: 'david_libre',
      headingFont: 'frank_ruhl',
      headerStyle: 'medallion',
      dividerStyle: 'diamond',
    },
  },
  {
    id: 'brit_milah_simcha_pack',
    name: 'Brit Milah & Shalom Zachor Pack',
    subtitle: 'Classic royal sapphire & warm cream linen for ceremony cards and seudah benchers.',
    occasionTag: '3 Coordinated Cards',
    modules: [
      { id: 'britmilah', label: 'Brit Milah & Mi Sheberach' },
      { id: 'birkathamazon', label: 'Seudah Bencher' },
      { id: 'kiddush', label: 'Shalom Zachor Kiddush' },
    ],
    defaultDedicationTemplate: 'brit_milah',
    theme: {
      id: 'pack_brit_milah',
      name: 'Royal Techelet & Cream',
      colors: {
        paperBg: '#FAF9F5',
        inkColor: '#162033',
        headingColor: '#163A6B',
        accentColor: '#2D5E9E',
        mutedColor: '#5B6A82',
      },
      borderStyle: 'filigree',
      emblemStyle: 'keter',
      paperTexture: 'linen',
      hebrewFont: 'frank_ruhl',
      headingFont: 'frank_ruhl',
      headerStyle: 'medallion',
      dividerStyle: 'ornamental',
    },
  },
  {
    id: 'shul_bimah_pack',
    name: 'Shul Bimah & Community Care Set',
    subtitle: 'High-contrast archival typesetting built for Kaddish, Torah Aliyot, Mi Sheberach & Kiddush.',
    occasionTag: '5 Coordinated Cards',
    modules: [
      { id: 'kaddish', label: 'Color-Coded Kaddish' },
      { id: 'aliyah', label: 'Torah Aliyah & Gomel' },
      { id: 'misheberach', label: 'Mi Sheberach LaCholim' },
      { id: 'kiddush', label: 'Shul Kiddush' },
      { id: 'bracha', label: 'Morning Brachot' },
    ],
    defaultDedicationTemplate: 'memorial',
    theme: {
      id: 'pack_shul_bimah',
      name: 'Archival Slate & Olive',
      colors: {
        paperBg: '#FCFBF8',
        inkColor: '#14171A',
        headingColor: '#1F3B36',
        accentColor: '#7A6136',
        mutedColor: '#56605D',
      },
      borderStyle: 'vilna_double',
      emblemStyle: 'menorah',
      paperTexture: 'laid',
      hebrewFont: 'noto_serif_hebrew',
      headingFont: 'frank_ruhl',
      headerStyle: 'archival',
      dividerStyle: 'hairline',
    },
  },
  {
    id: 'holidays_home_pack',
    name: 'Jewish Home & Holiday Collection',
    subtitle: 'Chanukah Menorah, Sefirat HaOmer chart, Sukkot Ushpizin, Asher Yatzar & Mezuzah cards.',
    occasionTag: '5 Coordinated Cards',
    modules: [
      { id: 'chanukah', label: 'Chanukah Candle Lighting' },
      { id: 'sefirat_haomer', label: 'Sefirat HaOmer Chart' },
      { id: 'sukkot_ushpizin', label: 'Sukkot & Ushpizin' },
      { id: 'asheryatzar', label: 'Asher Yatzar Plaque' },
      { id: 'mezuzah_home', label: 'Mezuzah & Home Blessing' },
    ],
    defaultDedicationTemplate: 'shabbat_hosts',
    theme: {
      id: 'pack_holidays_home',
      name: 'Jerusalem Stone & Royal Cobalt',
      colors: {
        paperBg: '#FBF8F1',
        inkColor: '#1A1F29',
        headingColor: '#1B3A63',
        accentColor: '#9E742E',
        mutedColor: '#5B6270',
      },
      borderStyle: 'vilna_double',
      emblemStyle: 'menorah',
      paperTexture: 'cotton',
      hebrewFont: 'frank_ruhl',
      headingFont: 'frank_ruhl',
      headerStyle: 'medallion',
      dividerStyle: 'ornamental',
    },
  },
];

const KEEPSAKE_STORAGE_KEY = 'siddur_press_keepsake_v1';
const GLOBAL_THEMES_STORAGE_KEY = 'siddur_press_global_themes_v1';

function loadKeepsakeConfig(): KeepsakeConfig {
  try {
    const raw = localStorage.getItem(KEEPSAKE_STORAGE_KEY);
    if (!raw) return DEFAULT_KEEPSAKE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<KeepsakeConfig>;
    return {
      ...DEFAULT_KEEPSAKE_CONFIG,
      ...parsed,
      inlineNames: {
        ...DEFAULT_INLINE_NAMES,
        ...(parsed.inlineNames ?? {}),
      },
    };
  } catch {
    return DEFAULT_KEEPSAKE_CONFIG;
  }
}

function loadGlobalThemes(): SharedVisualTheme[] {
  try {
    const raw = localStorage.getItem(GLOBAL_THEMES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SharedVisualTheme[]) : [];
  } catch {
    return [];
  }
}

/** UTF-8 safe base64url helpers for shareable URL links */
function encodeBase64Url(jsonStr: string): string {
  const bytes = new TextEncoder().encode(jsonStr);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export interface SuiteBundlePayload {
  version: 1;
  exportedAt: string;
  activeModule?: ModuleSelectionId;
  keepsake: KeepsakeConfig;
  theme?: SharedVisualTheme | null;
}

export interface SuiteThemeSyncSignal {
  theme: SharedVisualTheme;
  tick: number;
}

interface StudioSuiteContextValue {
  keepsake: KeepsakeConfig;
  updateKeepsake: (patch: Partial<KeepsakeConfig>) => void;
  updateInlineNames: (patch: Partial<InlineFillNames>) => void;
  resetKeepsake: () => void;
  qrSvgDataUrl: string | null;

  // Cross-module themes & Simcha Packs
  savedGlobalThemes: SharedVisualTheme[];
  lastAppliedTheme: SharedVisualTheme | null;
  themeSyncSignal: SuiteThemeSyncSignal | null;
  applyThemeToAllModules: (theme: SharedVisualTheme) => void;
  applySimchaPack: (pack: SimchaPackDefinition) => void;
  saveCurrentAsGlobalTheme: (name: string) => SharedVisualTheme | null;
  deleteGlobalTheme: (id: string) => void;

  // Shareable links & JSON import/export
  buildShareableUrl: (activeModule: ModuleSelectionId) => string;
  exportSuiteJson: (activeModule: ModuleSelectionId) => void;
  importSuiteJson: (rawJson: string) => { ok: boolean; message: string; activeModule?: ModuleSelectionId };
  importedNotice: string | null;
  dismissImportedNotice: () => void;
}

const StudioSuiteContext = createContext<StudioSuiteContextValue | null>(null);

/** Broadcasts a visual theme patch to every module's localStorage config */
function writeThemeToAllModuleStorages(theme: SharedVisualTheme): void {
  for (const storageKey of ALL_MODULE_STORAGE_KEYS) {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
      const next = {
        ...parsed,
        presetId: theme.id,
        colors: { ...theme.colors },
        borderStyle: theme.borderStyle,
        emblemStyle: theme.emblemStyle,
        paperTexture: theme.paperTexture,
        hebrewFont: theme.hebrewFont,
        headingFont: theme.headingFont,
        headerStyle: theme.headerStyle,
        dividerStyle: theme.dividerStyle,
      };
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage quota / parse errors
    }
  }
}

/** Reads the active theme snapshot from the currently active module's localStorage */
function readThemeFromStorage(activeKey: string, name: string): SharedVisualTheme {
  const fallback = DESIGN_PRESETS[0];
  try {
    const raw = localStorage.getItem(activeKey);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SharedVisualTheme>;
      if (parsed.colors) {
        return {
          id: `custom_${Date.now()}`,
          name: name.trim() || 'Saved Studio Theme',
          colors: { ...fallback.colors, ...parsed.colors },
          borderStyle: parsed.borderStyle ?? fallback.borderStyle,
          emblemStyle: parsed.emblemStyle ?? fallback.emblemStyle,
          paperTexture: parsed.paperTexture ?? fallback.paperTexture,
          hebrewFont: parsed.hebrewFont ?? fallback.hebrewFont,
          headingFont: parsed.headingFont ?? fallback.headingFont,
          headerStyle: parsed.headerStyle ?? fallback.headerStyle,
          dividerStyle: parsed.dividerStyle ?? fallback.dividerStyle,
        };
      }
    }
  } catch {
    // Fallback below
  }
  return {
    id: `custom_${Date.now()}`,
    name: name.trim() || 'Saved Studio Theme',
    colors: { ...fallback.colors },
    borderStyle: fallback.borderStyle,
    emblemStyle: fallback.emblemStyle,
    paperTexture: fallback.paperTexture,
    hebrewFont: fallback.hebrewFont,
    headingFont: fallback.headingFont,
    headerStyle: fallback.headerStyle,
    dividerStyle: fallback.dividerStyle,
  };
}

export const StudioSuiteProvider: React.FC<{
  activeModule: ModuleSelectionId;
  onJumpModule?: (id: ModuleSelectionId) => void;
  children: React.ReactNode;
}> = ({ activeModule, onJumpModule, children }) => {
  const [keepsake, setKeepsake] = useState<KeepsakeConfig>(loadKeepsakeConfig);
  const [savedGlobalThemes, setSavedGlobalThemes] = useState<SharedVisualTheme[]>(loadGlobalThemes);
  const [lastAppliedTheme, setLastAppliedTheme] = useState<SharedVisualTheme | null>(null);
  const [themeSyncSignal, setThemeSyncSignal] = useState<SuiteThemeSyncSignal | null>(null);
  const [qrSvgDataUrl, setQrSvgDataUrl] = useState<string | null>(null);
  const [importedNotice, setImportedNotice] = useState<string | null>(null);

  // Persist keepsake config
  useEffect(() => {
    try {
      localStorage.setItem(KEEPSAKE_STORAGE_KEY, JSON.stringify(keepsake));
    } catch {
      // Ignore storage quota errors
    }
  }, [keepsake]);

  // Persist saved global themes
  useEffect(() => {
    try {
      localStorage.setItem(GLOBAL_THEMES_STORAGE_KEY, JSON.stringify(savedGlobalThemes));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedGlobalThemes]);

  // Generate crisp client-side SVG QR Code data URL whenever qrEnabled or qrUrl changes
  useEffect(() => {
    const trimmed = keepsake.qrUrl.trim();
    if (!keepsake.qrEnabled || !trimmed) {
      setQrSvgDataUrl(null);
      return;
    }
    let cancelled = false;
    QRCode.toString(trimmed, {
      type: 'svg',
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1C1917',
        light: '#FFFFFF00',
      },
    })
      .then((svgString) => {
        if (cancelled) return;
        const encoded = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
        setQrSvgDataUrl(encoded);
      })
      .catch(() => {
        if (!cancelled) setQrSvgDataUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [keepsake.qrEnabled, keepsake.qrUrl]);

  const applyThemeToAllModules = useCallback((theme: SharedVisualTheme) => {
    writeThemeToAllModuleStorages(theme);
    setLastAppliedTheme(theme);
    setThemeSyncSignal((prev) => ({ theme, tick: (prev?.tick ?? 0) + 1 }));
  }, []);

  // Auto-import shared suite from URL hash or query param (`?suite=...` or `#suite=...`) on initial mount
  useEffect(() => {
    try {
      const searchParams = new URLSearchParams(window.location.search);
      let suiteParam = searchParams.get('suite');
      if (!suiteParam && window.location.hash.startsWith('#suite=')) {
        suiteParam = window.location.hash.slice('#suite='.length);
      }
      if (!suiteParam) return;

      const decodedStr = decodeBase64Url(suiteParam);
      const payload = JSON.parse(decodedStr) as Partial<SuiteBundlePayload>;
      if (payload.keepsake) {
        setKeepsake({
          ...DEFAULT_KEEPSAKE_CONFIG,
          ...payload.keepsake,
          inlineNames: {
            ...DEFAULT_INLINE_NAMES,
            ...(payload.keepsake.inlineNames ?? {}),
          },
        });
      }
      if (payload.theme) {
        applyThemeToAllModules(payload.theme);
      }
      if (payload.activeModule && onJumpModule) {
        onJumpModule(payload.activeModule);
      }
      setImportedNotice('Shared Siddur Press suite loaded from link.');
      // Clean URL without reload
      const cleanUrl = window.location.pathname;
      window.history.replaceState({}, '', cleanUrl);
    } catch {
      // Ignore malformed share link
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateKeepsake = useCallback((patch: Partial<KeepsakeConfig>) => {
    setKeepsake((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateInlineNames = useCallback((patch: Partial<InlineFillNames>) => {
    setKeepsake((prev) => ({
      ...prev,
      inlineNames: {
        ...prev.inlineNames,
        ...patch,
      },
    }));
  }, []);

  const resetKeepsake = useCallback(() => {
    setKeepsake(DEFAULT_KEEPSAKE_CONFIG);
  }, []);

  const applySimchaPack = useCallback(
    (pack: SimchaPackDefinition) => {
      applyThemeToAllModules(pack.theme);
      setKeepsake((prev) => ({
        ...prev,
        dedicationTemplate:
          prev.dedicationTemplate === 'none'
            ? pack.defaultDedicationTemplate
            : prev.dedicationTemplate,
      }));
    },
    [applyThemeToAllModules]
  );

  const getActiveStorageKey = useCallback((): string => {
    if (isExtraModuleId(activeModule)) {
      return EXTRA_MODULE_MAP[activeModule].storageKey;
    }
    switch (activeModule) {
      case 'kiddush':
        return 'siddur_press_kiddush_card_v2';
      case 'hadlakatneirot':
        return 'siddur_press_hadlakat_neirot_card_v1';
      case 'birkathamazon':
        return 'siddur_press_bencher_card_v1';
      case 'havdalah':
        return 'siddur_press_havdalah_card_v1';
      case 'kaddish':
        return 'siddur_press_kaddish_card_v1';
      case 'misheberach':
        return 'siddur_press_misheberach_card_v1';
      case 'britmilah':
        return 'siddur_press_brit_milah_card_v1';
      case 'chuppah':
        return 'siddur_press_chuppah_card_v1';
      default:
        return 'siddur_press_bracha_card_v1';
    }
  }, [activeModule]);

  const saveCurrentAsGlobalTheme = useCallback(
    (name: string): SharedVisualTheme | null => {
      const trimmed = name.trim();
      if (!trimmed) return null;
      const snapshot = readThemeFromStorage(getActiveStorageKey(), trimmed);
      setSavedGlobalThemes((prev) => [snapshot, ...prev]);
      return snapshot;
    },
    [getActiveStorageKey]
  );

  const deleteGlobalTheme = useCallback((id: string) => {
    setSavedGlobalThemes((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const buildShareableUrl = useCallback(
    (currentModule: ModuleSelectionId): string => {
      const currentTheme = lastAppliedTheme ?? readThemeFromStorage(getActiveStorageKey(), 'Shared Theme');
      // Omit large uploaded base64 logo from URL hash to stay well within URL limits
      const urlSafeKeepsake: KeepsakeConfig = {
        ...keepsake,
        logoDataUrl: keepsake.logoDataUrl.length > 2400 ? '' : keepsake.logoDataUrl,
        monogramMode:
          keepsake.monogramMode === 'logo' && keepsake.logoDataUrl.length > 2400
            ? 'none'
            : keepsake.monogramMode,
      };
      const payload: SuiteBundlePayload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        activeModule: currentModule,
        keepsake: urlSafeKeepsake,
        theme: currentTheme,
      };
      const encoded = encodeBase64Url(JSON.stringify(payload));
      const base = `${window.location.origin}${window.location.pathname}`;
      return `${base}#suite=${encoded}`;
    },
    [getActiveStorageKey, keepsake, lastAppliedTheme]
  );

  const exportSuiteJson = useCallback(
    (currentModule: ModuleSelectionId) => {
      const currentTheme = lastAppliedTheme ?? readThemeFromStorage(getActiveStorageKey(), 'Exported Theme');
      const payload: SuiteBundlePayload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        activeModule: currentModule,
        keepsake,
        theme: currentTheme,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `siddur-press-suite-${currentModule}.siddur.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
    [getActiveStorageKey, keepsake, lastAppliedTheme]
  );

  const importSuiteJson = useCallback(
    (rawJson: string): { ok: boolean; message: string; activeModule?: ModuleSelectionId } => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<SuiteBundlePayload>;
        if (!parsed || typeof parsed !== 'object' || (!parsed.keepsake && !parsed.theme)) {
          return { ok: false, message: 'Unrecognized file format. Choose a .siddur.json export.' };
        }
        if (parsed.keepsake) {
          setKeepsake({
            ...DEFAULT_KEEPSAKE_CONFIG,
            ...parsed.keepsake,
            inlineNames: {
              ...DEFAULT_INLINE_NAMES,
              ...(parsed.keepsake.inlineNames ?? {}),
            },
          });
        }
        if (parsed.theme) {
          applyThemeToAllModules(parsed.theme);
        }
        return {
          ok: true,
          message: 'Suite imported and applied across modules.',
          activeModule: parsed.activeModule,
        };
      } catch {
        return { ok: false, message: 'Could not parse JSON file.' };
      }
    },
    [applyThemeToAllModules]
  );

  const dismissImportedNotice = useCallback(() => setImportedNotice(null), []);

  const value = useMemo<StudioSuiteContextValue>(
    () => ({
      keepsake,
      updateKeepsake,
      updateInlineNames,
      resetKeepsake,
      qrSvgDataUrl,
      savedGlobalThemes,
      lastAppliedTheme,
      themeSyncSignal,
      applyThemeToAllModules,
      applySimchaPack,
      saveCurrentAsGlobalTheme,
      deleteGlobalTheme,
      buildShareableUrl,
      exportSuiteJson,
      importSuiteJson,
      importedNotice,
      dismissImportedNotice,
    }),
    [
      keepsake,
      updateKeepsake,
      updateInlineNames,
      resetKeepsake,
      qrSvgDataUrl,
      savedGlobalThemes,
      lastAppliedTheme,
      themeSyncSignal,
      applyThemeToAllModules,
      applySimchaPack,
      saveCurrentAsGlobalTheme,
      deleteGlobalTheme,
      buildShareableUrl,
      exportSuiteJson,
      importSuiteJson,
      importedNotice,
      dismissImportedNotice,
    ]
  );

  return <StudioSuiteContext.Provider value={value}>{children}</StudioSuiteContext.Provider>;
};

export function useStudioSuite(): StudioSuiteContextValue {
  const ctx = useContext(StudioSuiteContext);
  if (!ctx) {
    throw new Error('useStudioSuite must be used inside StudioSuiteProvider');
  }
  return ctx;
}

/** Optional hook for card sheets that may render outside the provider during unit/preview tests */
export function useOptionalStudioSuite(): StudioSuiteContextValue | null {
  return useContext(StudioSuiteContext);
}
