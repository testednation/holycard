import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  HadlakatNeirotCardConfig,
  HadlakatParagraphFontKey,
  HadlakatParagraphFontMap,
  HadlakatSectionPageMap,
} from './types';

export const BLESSINGS_VS_TEFILLAH_PAGES: HadlakatSectionPageMap = {
  tzedakahCue: 1,
  shabbatBlessing: 1,
  yomTovBlessing: 1,
  roshHashanahBlessing: 1,
  yomKippurBlessing: 1,
  shehecheyanu: 1,
  yehiRatzon: 2,
};

export const SHABBAT_VS_HOLIDAYS_PAGES: HadlakatSectionPageMap = {
  tzedakahCue: 1,
  shabbatBlessing: 1,
  yehiRatzon: 1,
  yomTovBlessing: 2,
  roshHashanahBlessing: 2,
  yomKippurBlessing: 2,
  shehecheyanu: 2,
};

const VALID_PARAGRAPH_KEYS: HadlakatParagraphFontKey[] = [
  'tzedakah_cue',
  'shabbat_blessing',
  'yomtov_blessing',
  'rosh_hashanah_blessing',
  'yom_kippur_blessing',
  'shehecheyanu',
  'yehi_ratzon',
];

export function sanitizeHadlakatParagraphFonts(raw: unknown): HadlakatParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: HadlakatParagraphFontMap = {};
  for (const key of VALID_PARAGRAPH_KEYS) {
    const val = (raw as Record<string, unknown>)[key];
    if (typeof val === 'string') {
      result[key] = sanitizeHebrewFontId(val, 'frank_ruhl');
    }
  }
  return result;
}

export const HADLAKAT_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'hadlakat_candlelight_gold',
    name: 'Candlelight Gold & Cream',
    subtitle: 'Warm gilded parchment suited for the Shabbat table',
    colors: {
      paperBg: '#FDFBF5',
      inkColor: '#211B14',
      headingColor: '#754C16',
      accentColor: '#BD8E3B',
      mutedColor: '#6D6050',
    },
    borderStyle: 'filigree',
    emblemStyle: 'candles',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'hadlakat_twilight_navy',
    name: 'Erev Shabbat Twilight',
    subtitle: 'Deep evening sapphire headings with brass ornaments',
    colors: {
      paperBg: '#FAF8F3',
      inkColor: '#162033',
      headingColor: '#193560',
      accentColor: '#A9833C',
      mutedColor: '#5B6678',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'candles',
    paperTexture: 'laid',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'hadlakat_silver_candelabra',
    name: 'Silver Candelabra',
    subtitle: 'Crisp bright ivory with charcoal & sterling silver rules',
    colors: {
      paperBg: '#FFFFFF',
      inkColor: '#1B1F24',
      headingColor: '#2F3A47',
      accentColor: '#7B8794',
      mutedColor: '#606B77',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'candles',
    paperTexture: 'vellum',
    hebrewFont: 'noto_serif_hebrew',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  {
    id: 'hadlakat_rose_pomegranate',
    name: 'Shabbat Rose & Brass',
    subtitle: 'Heirloom burgundy accents with delicate botanical border',
    colors: {
      paperBg: '#FCF9F6',
      inkColor: '#24181C',
      headingColor: '#6C223B',
      accentColor: '#AD7F3E',
      mutedColor: '#6F5B62',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'candles',
    paperTexture: 'parchment',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  ...DESIGN_PRESETS.filter((p) => !p.id.endsWith('_kids')).slice(0, 3),
];

export const DEFAULT_HADLAKAT_CONFIG: HadlakatNeirotCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  showCustomRubrics: true,
  colorCodeOccasions: true,
  sections: {
    tzedakahCue: true,
    shabbatBlessing: true,
    yomTovBlessing: true,
    roshHashanahBlessing: true,
    yomKippurBlessing: true,
    shehecheyanu: true,
    yehiRatzon: true,
  },
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  // Typography
  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'david_libre',
  alternateParagraphFonts: false,
  paragraphFonts: {},
  headingFont: 'frank_ruhl',
  fontSizePt: 10.6,
  backFontSizePt: 11.4,
  headingScale: 1.0,
  lineHeight: 1.44,
  letterSpacingEm: 0,
  auxFontScale: 0.78,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  // Layout (Default to 1 Page so it prints as an instant tabletop candle-lighting card!)
  printSides: 'single',
  sectionPages: { ...BLESSINGS_VS_TEFILLAH_PAGES },
  orientation: 'portrait',
  layoutMode: 'single',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'medallion',

  // Visual Design
  presetId: 'hadlakat_candlelight_gold',
  colors: {
    paperBg: '#FDFBF5',
    inkColor: '#211B14',
    headingColor: '#754C16',
    accentColor: '#BD8E3B',
    mutedColor: '#6D6050',
  },
  borderStyle: 'filigree',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'candles',
  paperTexture: 'cotton',
  paperTextureIntensity: 70,
  paperVignette: false,
};
