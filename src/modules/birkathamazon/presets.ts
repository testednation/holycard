import { DESIGN_PRESETS, sanitizeHebrewFontId } from '../../data/presets';
import { DesignPreset } from '../../types/card';
import {
  BencherCardConfig,
  BencherParagraphFontKey,
  BencherParagraphFontMap,
  BencherSectionPageMap,
} from './types';

export const BENCHER_DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'bencher_wheat_parchment',
    name: 'Golden Wheat & Parchment',
    subtitle: 'Heirloom Shabbat table bencher in warm espresso ink & harvest gold',
    colors: {
      paperBg: '#FAF6ED',
      inkColor: '#221C16',
      headingColor: '#5B3918',
      accentColor: '#A67532',
      mutedColor: '#736555',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'keter',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'david_libre',
    headerStyle: 'archival',
    dividerStyle: 'ornamental',
  },
  {
    id: 'bencher_vilna_classic',
    name: 'Classic Vilna Bencher',
    subtitle: 'Crisp scholarly double-rule frame for clean, high-legibility printing',
    colors: {
      paperBg: '#FCFAF6',
      inkColor: '#191715',
      headingColor: '#1E293B',
      accentColor: '#8A6A38',
      mutedColor: '#665E54',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'keter',
    paperTexture: 'laid',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'hairline',
  },
  {
    id: 'bencher_royal_shabbat',
    name: 'Royal Sapphire & Gold',
    subtitle: 'Deep indigo heading ink with burnished brass filigree for simchas',
    colors: {
      paperBg: '#F9F8F4',
      inkColor: '#182133',
      headingColor: '#1A3461',
      accentColor: '#A8823B',
      mutedColor: '#5F6978',
    },
    borderStyle: 'filigree',
    emblemStyle: 'goblet',
    paperTexture: 'vellum',
    hebrewFont: 'frank_ruhl',
    headingFont: 'bona_nova',
    headerStyle: 'archival',
    dividerStyle: 'diamond',
  },
  {
    id: 'bencher_olive_jerusalem',
    name: 'Jerusalem Stone & Olive',
    subtitle: 'Warm limestone paper with deep olive-forest accents & arched border',
    colors: {
      paperBg: '#F6F2E8',
      inkColor: '#23201A',
      headingColor: '#2B4A35',
      accentColor: '#8B703E',
      mutedColor: '#686256',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'olive',
    paperTexture: 'parchment',
    hebrewFont: 'noto_serif_hebrew',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'ornamental',
  },
  ...DESIGN_PRESETS.slice(0, 3),
];

export const FULL_BENCHER_DUPLEX_PAGES: BencherSectionPageMap = {
  shirHaMaalot: 1,
  zimun: 1,
  hazan: 1,
  nodeh: 1,
  boneh: 1,
  hatov: 2,
  shevaBrachot: 2,
  alHaMichyah: 2,
  boreiNefashot: 2,
};

export const BENCHER_VS_MEEIN_PAGES: BencherSectionPageMap = {
  shirHaMaalot: 1,
  zimun: 1,
  hazan: 1,
  nodeh: 1,
  boneh: 1,
  hatov: 1,
  shevaBrachot: 2,
  alHaMichyah: 2,
  boreiNefashot: 2,
};

export const DEFAULT_BENCHER_CONFIG: BencherCardConfig = {
  nusach: 'ashkenaz',
  divineName: 'double_yud',
  languageMode: 'hebrew_titles',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  auxFontScale: 0.78,
  sections: {
    shirHaMaalot: true,
    zimun: true,
    hazan: true,
    nodeh: true,
    boneh: true,
    hatov: true,
    shevaBrachot: false,
    alHaMichyah: true,
    boreiNefashot: true,
  },
  includeRetzeh: true,
  includeYaalehVeYavo: true,
  includeAlHaNissim: false,
  showRubrics: true,
  colorCodeSections: true,
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'david_libre',
  alternateParagraphFonts: false,
  paragraphFonts: {},
  headingFont: 'david_libre',
  fontSizePt: 10.6,
  backFontSizePt: 10.8,
  headingScale: 1.0,
  lineHeight: 1.42,
  letterSpacingEm: 0,
  showNikud: true,
  emphasizeOpeningWords: true,
  textAlign: 'right',

  printSides: 'double',
  sectionPages: { ...FULL_BENCHER_DUPLEX_PAGES },
  orientation: 'portrait',
  layoutMode: 'two_column',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  headerStyle: 'archival',

  presetId: BENCHER_DESIGN_PRESETS[0].id,
  colors: { ...BENCHER_DESIGN_PRESETS[0].colors },
  borderStyle: BENCHER_DESIGN_PRESETS[0].borderStyle,
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: BENCHER_DESIGN_PRESETS[0].emblemStyle,
  paperTexture: BENCHER_DESIGN_PRESETS[0].paperTexture,
  paperTextureIntensity: 68,
  paperVignette: true,
};

const VALID_KEYS: BencherParagraphFontKey[] = [
  'shirHaMaalot',
  'zimun',
  'hazan',
  'nodeh',
  'boneh',
  'hatov',
  'shevaBrachot',
  'alHaMichyah',
  'boreiNefashot',
];

export function sanitizeBencherParagraphFonts(raw: unknown): BencherParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: BencherParagraphFontMap = {};
  const obj = raw as Record<string, unknown>;
  for (const key of VALID_KEYS) {
    if (typeof obj[key] === 'string') {
      result[key] = sanitizeHebrewFontId(obj[key], 'frank_ruhl');
    }
  }
  return result;
}
