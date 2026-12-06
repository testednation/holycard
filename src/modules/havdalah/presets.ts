import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  HavdalahCardConfig,
  HavdalahParagraphFontKey,
  HavdalahParagraphFontMap,
  HavdalahSectionPageMap,
} from './types';

export const HAVDALAH_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'havdalah_twilight_gold',
    name: 'Twilight Indigo & Gold',
    subtitle: 'Evening indigo headings with warm candle amber accents on ivory',
    colors: {
      paperBg: '#FAF8F2',
      inkColor: '#1B2030',
      headingColor: '#1E2D58',
      accentColor: '#B57B27',
      mutedColor: '#60687C',
    },
    borderStyle: 'filigree',
    emblemStyle: 'goblet',
    paperTexture: 'vellum',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'archival',
    dividerStyle: 'ornamental',
  },
  {
    id: 'havdalah_midnight_velvet',
    name: 'Starlight Sapphire',
    subtitle: 'Deep blue archival card with gold and cream typography',
    colors: {
      paperBg: '#141B2D',
      inkColor: '#F5EFE2',
      headingColor: '#F2C97D',
      accentColor: '#D6A349',
      mutedColor: '#A9B4CC',
    },
    borderStyle: 'art_deco_gilded',
    emblemStyle: 'star',
    paperTexture: 'matte',
    hebrewFont: 'frank_ruhl',
    headingFont: 'bona_nova',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'havdalah_silver_besamim',
    name: 'Silver Besamim',
    subtitle: 'Crisp cotton paper with slate ink and fine double-line frame',
    colors: {
      paperBg: '#FDFCFA',
      inkColor: '#21252B',
      headingColor: '#2E3D4F',
      accentColor: '#6B7E94',
      mutedColor: '#6C737D',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'goblet',
    paperTexture: 'cotton',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  {
    id: 'havdalah_wine_parchment',
    name: 'Vineyard & Brass',
    subtitle: 'Burgundy ink and warm bronze ornament on parchment stock',
    colors: {
      paperBg: '#F6F0E4',
      inkColor: '#261C18',
      headingColor: '#692034',
      accentColor: '#A06D32',
      mutedColor: '#746357',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'candles',
    paperTexture: 'parchment',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'archival',
    dividerStyle: 'ornamental',
  },
  ...DESIGN_PRESETS.slice(0, 3),
];

export const BLESSINGS_VS_ZEMIROT_PAGES: HavdalahSectionPageMap = {
  opening: 1,
  wine: 1,
  besamim: 1,
  flame: 1,
  havdalahBlessing: 1,
  leishevBaSukkah: 1,
  alHagefen: 2,
  veyitenLecha: 2,
  eliyahu: 2,
  hamavdil: 2,
};

export const DEFAULT_HAVDALAH_CONFIG: HavdalahCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  auxFontScale: 0.78,
  sections: {
    opening: true,
    wine: true,
    besamim: true,
    flame: true,
    havdalahBlessing: true,
    leishevBaSukkah: true,
    alHagefen: true,
    eliyahu: true,
    hamavdil: true,
    veyitenLecha: true,
  },
  showRubrics: true,
  colorCodeElements: true,
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'david_libre',
  alternateParagraphFonts: false,
  paragraphFonts: {},
  headingFont: 'david_libre',
  fontSizePt: 12.0,
  backFontSizePt: 12.2,
  headingScale: 1.0,
  lineHeight: 1.46,
  letterSpacingEm: 0,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  printSides: 'single',
  sectionPages: { ...BLESSINGS_VS_ZEMIROT_PAGES },
  orientation: 'portrait',
  layoutMode: 'single',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'archival',

  presetId: HAVDALAH_DESIGN_PRESETS[0].id,
  colors: { ...HAVDALAH_DESIGN_PRESETS[0].colors },
  borderStyle: HAVDALAH_DESIGN_PRESETS[0].borderStyle,
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: HAVDALAH_DESIGN_PRESETS[0].emblemStyle,
  paperTexture: HAVDALAH_DESIGN_PRESETS[0].paperTexture,
  paperTextureIntensity: 66,
  paperVignette: true,
};

const VALID_KEYS: HavdalahParagraphFontKey[] = [
  'opening',
  'wine',
  'besamim',
  'flame',
  'havdalahBlessing',
  'leishevBaSukkah',
  'alHagefen',
  'eliyahu',
  'hamavdil',
  'veyitenLecha',
];

export function sanitizeHavdalahParagraphFonts(raw: unknown): HavdalahParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: HavdalahParagraphFontMap = {};
  const obj = raw as Record<string, unknown>;
  for (const key of VALID_KEYS) {
    if (typeof obj[key] === 'string') {
      result[key] = sanitizeHebrewFontId(obj[key], 'frank_ruhl');
    }
  }
  return result;
}
