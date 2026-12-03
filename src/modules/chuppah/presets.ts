import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  ChuppahCardConfig,
  ChuppahParagraphFontKey,
  ChuppahParagraphFontMap,
  ChuppahSectionPageMap,
} from './types';

export const ERUSIN_VS_SHEVA_PAGES: ChuppahSectionPageMap = {
  welcomeHymn: 1,
  erusin: 1,
  ketubahCue: 1,
  shevaBrachot: 2,
  breakingGlass: 2,
  closingBlessing: 2,
};

export const CEREMONY_VS_CLOSING_PAGES: ChuppahSectionPageMap = {
  welcomeHymn: 1,
  erusin: 1,
  ketubahCue: 1,
  shevaBrachot: 1,
  breakingGlass: 2,
  closingBlessing: 2,
};

const VALID_PARAGRAPH_KEYS: ChuppahParagraphFontKey[] = [
  'welcome_hymn',
  'erusin',
  'ketubah_cue',
  'sheva_brachot',
  'breaking_glass',
  'closing_blessing',
];

export function sanitizeChuppahParagraphFonts(raw: unknown): ChuppahParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: ChuppahParagraphFontMap = {};
  for (const key of VALID_PARAGRAPH_KEYS) {
    const val = (raw as Record<string, unknown>)[key];
    if (typeof val === 'string') {
      result[key] = sanitizeHebrewFontId(val, 'frank_ruhl');
    }
  }
  return result;
}

export const CHUPPAH_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'chuppah_champagne_gold',
    name: 'Champagne & Gold Leaf',
    subtitle: 'Warm ivory ketubah palette with antique gold accents',
    colors: {
      paperBg: '#FDFBF6',
      inkColor: '#231D16',
      headingColor: '#6D4C1D',
      accentColor: '#B58B3D',
      mutedColor: '#6F6353',
    },
    borderStyle: 'baroque_scroll',
    emblemStyle: 'keter',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'chuppah_jerusalem_navy',
    name: 'Jerusalem Evening Navy',
    subtitle: 'Deep twilight navy & gilded brass on fine laid paper',
    colors: {
      paperBg: '#FAF8F3',
      inkColor: '#162033',
      headingColor: '#17325C',
      accentColor: '#A9833C',
      mutedColor: '#596578',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'goblet',
    paperTexture: 'laid',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'chuppah_rose_parchment',
    name: 'Pomegranate & Rose',
    subtitle: 'Romantic burgundy headings on soft wedding vellum',
    colors: {
      paperBg: '#FCF9F6',
      inkColor: '#24181C',
      headingColor: '#6B2139',
      accentColor: '#AC7D42',
      mutedColor: '#6E5B61',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'pomegranate',
    paperTexture: 'vellum',
    hebrewFont: 'noto_serif_hebrew',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'chuppah_olive_garden',
    name: 'Olive & Alabaster',
    subtitle: 'Botanical olive green with crisp alabaster serenity',
    colors: {
      paperBg: '#FAF9F4',
      inkColor: '#1B251D',
      headingColor: '#244C34',
      accentColor: '#9E8245',
      mutedColor: '#5B685E',
    },
    borderStyle: 'filigree',
    emblemStyle: 'olive',
    paperTexture: 'linen',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  ...DESIGN_PRESETS.filter((p) => !p.id.endsWith('_kids')).slice(0, 3),
];

export const DEFAULT_CHUPPAH_CONFIG: ChuppahCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  couple: {
    groomName: '',
    brideName: '',
    weddingDate: '',
  },
  numberShevaBrachot: true,
  colorCodeSections: true,
  sections: {
    welcomeHymn: true,
    erusin: true,
    ketubahCue: true,
    shevaBrachot: true,
    breakingGlass: true,
    closingBlessing: true,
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
  fontSizePt: 11.2,
  backFontSizePt: 10.6,
  headingScale: 1.0,
  lineHeight: 1.44,
  letterSpacingEm: 0,
  auxFontScale: 0.78,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  // Layout
  printSides: 'double',
  sectionPages: { ...ERUSIN_VS_SHEVA_PAGES },
  orientation: 'portrait',
  layoutMode: 'single',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'medallion',

  // Visual Design
  presetId: 'chuppah_champagne_gold',
  colors: {
    paperBg: '#FDFBF6',
    inkColor: '#231D16',
    headingColor: '#6D4C1D',
    accentColor: '#B58B3D',
    mutedColor: '#6F6353',
  },
  borderStyle: 'baroque_scroll',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'keter',
  paperTexture: 'cotton',
  paperTextureIntensity: 70,
  paperVignette: false,
};
