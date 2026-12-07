import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  KaddishCardConfig,
  KaddishParagraphFontKey,
  KaddishParagraphFontMap,
  KaddishSectionPageMap,
} from './types';

export const KADDISH_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'kaddish_archival_parchment',
    name: 'Shul Bimah Parchment',
    subtitle: 'Crisp warm cream stock with deep sapphire headings and warm brass rules',
    colors: {
      paperBg: '#FCFBF7',
      inkColor: '#191C22',
      headingColor: '#1B3154',
      accentColor: '#8B6A33',
      mutedColor: '#5B616E',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'keter',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'ornamental',
  },
  {
    id: 'kaddish_memorial_indigo',
    name: 'Memorial Indigo & Silver',
    subtitle: 'Dignified deep navy typography on soft alabaster for Yahrzeit & shiva cards',
    colors: {
      paperBg: '#FAF9F6',
      inkColor: '#1B202C',
      headingColor: '#272959',
      accentColor: '#5D6C8A',
      mutedColor: '#61697A',
    },
    borderStyle: 'filigree',
    emblemStyle: 'star',
    paperTexture: 'vellum',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  {
    id: 'kaddish_jerusalem_stone',
    name: 'Jerusalem Stone & Olive',
    subtitle: 'Warm limestone parchment with deep cedar ink and classic double rule',
    colors: {
      paperBg: '#F7F3E9',
      inkColor: '#23201B',
      headingColor: '#244235',
      accentColor: '#8A6736',
      mutedColor: '#6A6154',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'menorah',
    paperTexture: 'parchment',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'kaddish_midnight_gold',
    name: 'Nocturne Velvet & Gold',
    subtitle: 'Deep midnight indigo paper with luminous ivory and antique gold ink',
    colors: {
      paperBg: '#141B29',
      inkColor: '#F4EFE4',
      headingColor: '#F0C97E',
      accentColor: '#CFA049',
      mutedColor: '#A9B4C7',
    },
    borderStyle: 'art_deco_gilded',
    emblemStyle: 'star',
    paperTexture: 'matte',
    hebrewFont: 'frank_ruhl',
    headingFont: 'bona_nova',
    headerStyle: 'archival',
    dividerStyle: 'diamond',
  },
  ...DESIGN_PRESETS.slice(0, 3),
];

export const KADDISH_DUPLEX_PAGES: KaddishSectionPageMap = {
  legend: 1,
  chatziKaddish: 1,
  kaddishYatom: 1,
  kaddishDrabanan: 2,
  kaddishShalem: 2,
  kaddishHagadol: 2,
};

export const DEFAULT_KADDISH_CONFIG: KaddishCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  cardMode: 'unified_guide',
  aseretYemeiTeshuvah: false,
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  auxFontScale: 0.76,
  sections: {
    legend: true,
    chatziKaddish: true,
    kaddishYatom: true,
    kaddishDrabanan: true,
    kaddishShalem: true,
    kaddishHagadol: true,
  },
  showWhenSaid: true,
  showRubrics: true,
  colorCodeGuide: true,
  highlightCongregation: true,
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'david_libre',
  alternateParagraphFonts: false,
  paragraphFonts: {},
  headingFont: 'frank_ruhl',
  fontSizePt: 11.4,
  backFontSizePt: 11.4,
  headingScale: 1.0,
  lineHeight: 1.44,
  letterSpacingEm: 0,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  printSides: 'single',
  sectionPages: { ...KADDISH_DUPLEX_PAGES },
  orientation: 'portrait',
  layoutMode: 'single',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'archival',

  presetId: KADDISH_DESIGN_PRESETS[0].id,
  colors: { ...KADDISH_DESIGN_PRESETS[0].colors },
  borderStyle: KADDISH_DESIGN_PRESETS[0].borderStyle,
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: KADDISH_DESIGN_PRESETS[0].emblemStyle,
  paperTexture: KADDISH_DESIGN_PRESETS[0].paperTexture,
  paperTextureIntensity: 62,
  paperVignette: true,
};

const VALID_KEYS: KaddishParagraphFontKey[] = [
  'legend',
  'chatziKaddish',
  'kaddishYatom',
  'kaddishDrabanan',
  'kaddishShalem',
  'kaddishHagadol',
];

export function sanitizeKaddishParagraphFonts(raw: unknown): KaddishParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: KaddishParagraphFontMap = {};
  const obj = raw as Record<string, unknown>;
  for (const key of VALID_KEYS) {
    if (typeof obj[key] === 'string') {
      result[key] = sanitizeHebrewFontId(obj[key], 'frank_ruhl');
    }
  }
  return result;
}
