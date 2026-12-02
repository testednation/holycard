import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  MiSheberachCardConfig,
  MiSheberachParagraphFontKey,
  MiSheberachParagraphFontMap,
  MiSheberachSectionPageMap,
} from './types';

export const MISHEBERACH_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'bimah_tekhelet',
    name: 'Bimah Sanctuary Blue',
    subtitle: 'Crisp linen · Deep lapis · Burnished gold',
    colors: {
      paperBg: '#FCFDFE',
      inkColor: '#152030',
      headingColor: '#1B3B6B',
      accentColor: '#9C7A46',
      mutedColor: '#56677D',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'keter',
    paperTexture: 'laid',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'healing_olive',
    name: 'Refuah Olive & Parchment',
    subtitle: 'Warm ivory · Deep olive · Antique bronze',
    colors: {
      paperBg: '#FAF8F2',
      inkColor: '#1E241E',
      headingColor: '#2B4C3B',
      accentColor: '#9C7D44',
      mutedColor: '#5B665D',
    },
    borderStyle: 'filigree',
    emblemStyle: 'olive',
    paperTexture: 'cotton',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  ...DESIGN_PRESETS,
];

export const SINGULAR_VS_PLURAL_PAGES: MiSheberachSectionPageMap = {
  manSingular: 1,
  womanSingular: 1,
  menPlural: 2,
  womenPlural: 2,
  psalm121: 2,
};

export const MEN_VS_WOMEN_PAGES: MiSheberachSectionPageMap = {
  manSingular: 1,
  womanSingular: 2,
  menPlural: 1,
  womenPlural: 2,
  psalm121: 2,
};

const VALID_MISHEBERACH_FONT_KEYS: MiSheberachParagraphFontKey[] = [
  'man_singular',
  'woman_singular',
  'men_plural',
  'women_plural',
  'psalm_121',
];

export function sanitizeMiSheberachParagraphFonts(raw: unknown): MiSheberachParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: MiSheberachParagraphFontMap = {};
  const record = raw as Record<string, unknown>;
  for (const key of VALID_MISHEBERACH_FONT_KEYS) {
    const val = record[key];
    if (typeof val === 'string' && val.length > 0) {
      result[key] = sanitizeHebrewFontId(val);
    }
  }
  return result;
}

export const DEFAULT_MISHEBERACH_CONFIG: MiSheberachCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  occasion: 'all_occasions',
  nameStyle: 'ploni',
  customNames: {
    man: '',
    woman: '',
    menPlural: '',
    womenPlural: '',
  },
  includeMatriarchs: true,
  includeTzedakah: true,
  showGrammarGuide: true,
  colorCodeSections: true,
  sections: {
    manSingular: true,
    womanSingular: true,
    menPlural: true,
    womenPlural: true,
    psalm121: false,
  },
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'noto_serif_hebrew',
  alternateParagraphFonts: false,
  paragraphFonts: {},
  headingFont: 'frank_ruhl',
  fontSizePt: 10.6,
  backFontSizePt: 11.8,
  headingScale: 1.0,
  lineHeight: 1.4,
  letterSpacingEm: 0,
  auxFontScale: 0.78,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  printSides: 'single',
  sectionPages: { ...SINGULAR_VS_PLURAL_PAGES },
  orientation: 'landscape',
  layoutMode: 'grid_2x2',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'medallion',

  presetId: 'bimah_tekhelet',
  colors: { ...MISHEBERACH_DESIGN_PRESETS[0].colors },
  borderStyle: 'jerusalem_arch',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'keter',
  paperTexture: 'laid',
  paperTextureIntensity: 70,
  paperVignette: false,
};
