import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  BritMilahCardConfig,
  BritMilahParagraphFontKey,
  BritMilahParagraphFontMap,
  BritMilahSectionPageMap,
} from './types';

export const CEREMONY_VS_NAMING_PAGES: BritMilahSectionPageMap = {
  greetingAndKisei: 1,
  milahBlessings: 1,
  namingAndWine: 2,
  miSheberachBaby: 2,
  miSheberachMother: 2,
};

export const CEREMONY_VS_MISHEBERACH_PAGES: BritMilahSectionPageMap = {
  greetingAndKisei: 1,
  milahBlessings: 1,
  namingAndWine: 1,
  miSheberachBaby: 2,
  miSheberachMother: 2,
};

const VALID_PARAGRAPH_KEYS: BritMilahParagraphFontKey[] = [
  'greeting_kisei',
  'milah_blessings',
  'naming_wine',
  'misheberach_baby',
  'misheberach_mother',
];

export function sanitizeBritParagraphFonts(raw: unknown): BritMilahParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: BritMilahParagraphFontMap = {};
  for (const key of VALID_PARAGRAPH_KEYS) {
    const val = (raw as Record<string, unknown>)[key];
    if (typeof val === 'string') {
      result[key] = sanitizeHebrewFontId(val, 'frank_ruhl');
    }
  }
  return result;
}

export const BRIT_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'brit_techelet_gold',
    name: 'Royal Techelet & Gold',
    subtitle: 'Covenant blue & warm parchment for a Simchat Brit',
    colors: {
      paperBg: '#FCFBF7',
      inkColor: '#172338',
      headingColor: '#143A6B',
      accentColor: '#B58938',
      mutedColor: '#566478',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'keter',
    paperTexture: 'laid',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'brit_ivory_ketubah',
    name: 'Ivory Ketubah & Brass',
    subtitle: 'Illuminated filigree on warm ivory stock',
    colors: {
      paperBg: '#F9F5EB',
      inkColor: '#1E1A16',
      headingColor: '#6D242E',
      accentColor: '#A67C32',
      mutedColor: '#6E6356',
    },
    borderStyle: 'baroque_scroll',
    emblemStyle: 'pomegranate',
    paperTexture: 'cotton',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'brit_chabad_sapphire',
    name: 'Sapphire & Silver',
    subtitle: 'Crisp white archival sheet with deep navy headings',
    colors: {
      paperBg: '#FFFFFF',
      inkColor: '#152033',
      headingColor: '#102C57',
      accentColor: '#4E6B94',
      mutedColor: '#5B6779',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'olive',
    paperTexture: 'vellum',
    hebrewFont: 'noto_serif_hebrew',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  {
    id: 'brit_sephardic_emerald',
    name: 'Sephardic Emerald',
    subtitle: 'Botanical green & antique gold mosaic frame',
    colors: {
      paperBg: '#FAF7EF',
      inkColor: '#18261E',
      headingColor: '#15523A',
      accentColor: '#B08435',
      mutedColor: '#56695D',
    },
    borderStyle: 'sephardic_mosaic',
    emblemStyle: 'olive',
    paperTexture: 'parchment',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  ...DESIGN_PRESETS.filter((p) => !p.id.endsWith('_kids')).slice(0, 3),
];

export const DEFAULT_BRIT_CONFIG: BritMilahCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  nameStyle: 'ploni',
  customNames: {
    babyName: '',
    fatherName: '',
    motherName: '',
  },
  includeShehecheyanu: false,
  colorCodeSections: true,
  sections: {
    greetingAndKisei: true,
    milahBlessings: true,
    namingAndWine: true,
    miSheberachBaby: true,
    miSheberachMother: true,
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
  sectionPages: { ...CEREMONY_VS_NAMING_PAGES },
  orientation: 'portrait',
  layoutMode: 'single',
  marginSize: 'standard',
  dividerStyle: 'diamond',
  headerStyle: 'medallion',

  // Visual Design
  presetId: 'brit_techelet_gold',
  colors: {
    paperBg: '#FCFBF7',
    inkColor: '#172338',
    headingColor: '#143A6B',
    accentColor: '#B58938',
    mutedColor: '#566478',
  },
  borderStyle: 'jerusalem_arch',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'keter',
  paperTexture: 'laid',
  paperTextureIntensity: 70,
  paperVignette: false,
};
