import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  KiddushCardConfig,
  KiddushParagraphFontKey,
  KiddushParagraphFontMap,
  KiddushSectionPageMap,
} from './types';

export const KIDDUSH_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'shabbat_wine_ivory',
    name: 'Shabbat Wine & Ivory',
    subtitle: 'Warm parchment · Kiddush burgundy · Burnished gold',
    colors: {
      paperBg: '#FBF7F0',
      inkColor: '#231917',
      headingColor: '#6E1F32',
      accentColor: '#9C7A46',
      mutedColor: '#6D5D56',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'goblet',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'silver_becher',
    name: 'Silver Kiddush Cup',
    subtitle: 'Crisp alabaster · Deep sapphire · Heirloom silver',
    colors: {
      paperBg: '#FCFDFE',
      inkColor: '#162030',
      headingColor: '#1B3B6B',
      accentColor: '#76869C',
      mutedColor: '#5B6B7F',
    },
    borderStyle: 'filigree',
    emblemStyle: 'candles',
    paperTexture: 'laid',
    hebrewFont: 'david_libre',
    headingFont: 'bellefair',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  ...DESIGN_PRESETS,
];

export const SONGS_FRONT_PAGES: KiddushSectionPageMap = {
  shalomAleichem: 1,
  eshetChayil: 1,
  shabbatNightKiddush: 2,
  shabbatDayKiddush: 2,
  yomTovNightKiddush: 2,
  yomTovDayKiddush: 2,
  tableBlessings: 2,
};

export const SHABBAT_VS_YOMTOV_PAGES: KiddushSectionPageMap = {
  shalomAleichem: 1,
  eshetChayil: 1,
  shabbatNightKiddush: 1,
  shabbatDayKiddush: 1,
  yomTovNightKiddush: 2,
  yomTovDayKiddush: 2,
  tableBlessings: 2,
};

export const FRIDAY_NIGHT_FRONT_PAGES: KiddushSectionPageMap = {
  shalomAleichem: 1,
  eshetChayil: 1,
  shabbatNightKiddush: 1,
  shabbatDayKiddush: 2,
  yomTovNightKiddush: 2,
  yomTovDayKiddush: 2,
  tableBlessings: 2,
};

const VALID_KIDDUSH_PARAGRAPH_KEYS: KiddushParagraphFontKey[] = [
  'shalom_aleichem',
  'eshet_chayil',
  'shabbat_night',
  'shabbat_day',
  'yom_tov_night',
  'yom_tov_day',
  'table_blessings',
];

export function sanitizeKiddushParagraphFonts(raw: unknown): KiddushParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: KiddushParagraphFontMap = {};
  const record = raw as Record<string, unknown>;
  for (const key of VALID_KIDDUSH_PARAGRAPH_KEYS) {
    const val = record[key];
    if (typeof val === 'string' && val.length > 0) {
      result[key] = sanitizeHebrewFontId(val);
    }
  }
  return result;
}

export const DEFAULT_KIDDUSH_CONFIG: KiddushCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  festival: 'all_festivals',
  yomTovOnShabbat: false,
  highlightAcrostic: true,
  colorCodeSections: true,
  sections: {
    shalomAleichem: true,
    eshetChayil: true,
    shabbatNightKiddush: true,
    shabbatDayKiddush: true,
    yomTovNightKiddush: true,
    yomTovDayKiddush: true,
    includeImTashiv: false,
    includeShehecheyanu: true,
    includeLeishevBaSukkah: true,
    tableBlessings: true,
  },
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'noto_serif_hebrew',
  alternateParagraphFonts: true,
  paragraphFonts: {},
  headingFont: 'frank_ruhl',
  fontSizePt: 10.8,
  backFontSizePt: 8.4,
  headingScale: 1.0,
  lineHeight: 1.34,
  letterSpacingEm: 0,
  auxFontScale: 0.78,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'justify',

  printSides: 'double',
  sectionPages: { ...SONGS_FRONT_PAGES },
  orientation: 'portrait',
  columnLayout: 'single',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'medallion',

  presetId: 'shabbat_wine_ivory',
  colors: { ...KIDDUSH_DESIGN_PRESETS[0].colors },
  borderStyle: 'pomegranate_vine',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'goblet',
  paperTexture: 'cotton',
  paperTextureIntensity: 70,
  paperVignette: false,
};
