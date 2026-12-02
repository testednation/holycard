import {
  CardConfig,
  DesignPreset,
  HebrewFontId,
  HebrewFontOption,
  PaperStockOption,
  ParagraphFontKey,
  ParagraphFontMap,
  SectionPageMap,
} from '../types/card';

export const HEBREW_FONTS: HebrewFontOption[] = [
  {
    id: 'frank_ruhl',
    name: 'Frank Ruhl Libre',
    hebrewName: 'פְרַנְק רִיהְל',
    family: "'Frank Ruhl Libre', Georgia, serif",
    category: 'Traditional Siddur',
    description: 'The iconic Jerusalem Siddur typeface — balanced, reverent, and timeless.',
  },
  {
    id: 'david_libre',
    name: 'David Libre',
    hebrewName: 'דָּוִד',
    family: "'David Libre', Georgia, serif",
    category: 'Traditional Siddur',
    description: 'Classical scholarly Hebrew book face with crisp serifs and luminous vowel clarity.',
  },
  {
    id: 'noto_serif_hebrew',
    name: 'Noto Serif Hebrew',
    hebrewName: 'נוֹטוֹ סֶרִיף',
    family: "'Noto Serif Hebrew', Georgia, serif",
    category: 'Traditional Siddur',
    description: 'Fine-press editorial Hebrew serif with sculpted stroke modulation and sharp nikud.',
  },
  {
    id: 'bona_nova',
    name: 'Bona Nova',
    hebrewName: 'בּוֹנָה נוֹבָה',
    family: "'Bona Nova', Georgia, serif",
    category: 'Traditional Siddur',
    description: 'Sculpted ceremonial serif with refined literary contrast for fine print sheets.',
  },
  {
    id: 'cardo',
    name: 'Cardo',
    hebrewName: 'קַארְדוֹ',
    family: "'Cardo', Georgia, serif",
    category: 'Scholarly & Script',
    description: 'Renaissance scholarly book serif crafted specifically for classical Hebrew texts.',
  },
  {
    id: 'bellefair',
    name: 'Bellefair',
    hebrewName: 'בֶּלְפֵייר',
    family: "'Bellefair', Georgia, serif",
    category: 'Scholarly & Script',
    description: 'Graceful high-contrast calligraphic serif inspired by classic Jerusalem print.',
  },
  {
    id: 'tinos',
    name: 'Tinos',
    hebrewName: 'טִינוֹס',
    family: "'Tinos', Georgia, serif",
    category: 'Scholarly & Script',
    description: 'Crisp, balanced classic book serif built for clear traditional publishing.',
  },
  {
    id: 'noto_rashi_hebrew',
    name: 'Noto Rashi Hebrew',
    hebrewName: 'כְּתַב רַשִׁ״י',
    family: "'Noto Rashi Hebrew', Georgia, serif",
    category: 'Scholarly & Script',
    description: 'Authentic semi-cursive Rashi script for commentary, Mishnayot, or classical contrast.',
  },
  {
    id: 'alef',
    name: 'Alef',
    hebrewName: 'אָלֶף',
    family: "'Alef', sans-serif",
    category: 'Refined Editorial',
    description: 'Graceful Israeli editorial typeface designed for effortless, natural Hebrew flow.',
  },
  {
    id: 'ibm_plex_hebrew',
    name: 'IBM Plex Hebrew',
    hebrewName: 'פְּלֶקְס',
    family: "'IBM Plex Sans Hebrew', sans-serif",
    category: 'Refined Editorial',
    description: 'Swiss-precision humanist Hebrew with refined proportions and open counters.',
  },
  {
    id: 'heebo',
    name: 'Heebo',
    hebrewName: 'הִיבּוֹ',
    family: "'Heebo', sans-serif",
    category: 'Refined Editorial',
    description: 'Sleek contemporary Israeli book & editorial face with clean legibility.',
  },
  {
    id: 'assistant',
    name: 'Assistant',
    hebrewName: 'אַסִּיסְטַנְט',
    family: "'Assistant', sans-serif",
    category: 'Refined Editorial',
    description: 'Airy, gallery-clean contemporary editorial Hebrew with light, open rhythm.',
  },
];

export interface FontPairingPreset {
  id: string;
  label: string;
  primary: HebrewFontId;
  secondary: HebrewFontId;
}

export const FONT_PAIRING_PRESETS: FontPairingPreset[] = [
  {
    id: 'fine_press',
    label: 'Fine Press Serifs',
    primary: 'frank_ruhl',
    secondary: 'noto_serif_hebrew',
  },
  {
    id: 'jerusalem_classic',
    label: 'Jerusalem Classic',
    primary: 'frank_ruhl',
    secondary: 'david_libre',
  },
  {
    id: 'calligraphic_book',
    label: 'Calligraphic & Book',
    primary: 'david_libre',
    secondary: 'bellefair',
  },
  {
    id: 'siddur_rashi',
    label: 'Siddur & Rashi Script',
    primary: 'frank_ruhl',
    secondary: 'noto_rashi_hebrew',
  },
  {
    id: 'scholarly_editorial',
    label: 'Scholarly Editorial',
    primary: 'noto_serif_hebrew',
    secondary: 'alef',
  },
  {
    id: 'renaissance_press',
    label: 'Renaissance Press',
    primary: 'cardo',
    secondary: 'bona_nova',
  },
];

const LEGACY_FONT_MAP: Record<string, HebrewFontId> = {
  miriam_libre: 'noto_serif_hebrew',
  suez_one: 'bellefair',
  secular_one: 'ibm_plex_hebrew',
  rubik: 'alef',
};

export function sanitizeHebrewFontId(
  id: unknown,
  fallback: HebrewFontId = 'frank_ruhl'
): HebrewFontId {
  if (typeof id !== 'string') return fallback;
  if (HEBREW_FONTS.some((f) => f.id === id)) {
    return id as HebrewFontId;
  }
  return LEGACY_FONT_MAP[id] ?? fallback;
}

export function getFontFamily(fontId: string): string {
  const safeId = sanitizeHebrewFontId(fontId);
  return HEBREW_FONTS.find((f) => f.id === safeId)?.family ?? "'Frank Ruhl Libre', serif";
}

const VALID_PARAGRAPH_FONT_KEYS: ParagraphFontKey[] = [
  'modeh_ani',
  'netilat_yadayim',
  'torah_tzivah',
  'asher_yatzar',
  'elohai_neshamah',
  'morning_blessings',
  'hamaavir',
  'yehi_ratzon',
  'birkot_hatorah',
  'aliyah_before',
  'aliyah_after',
  'birkat_hagomel',
  'birkat_kohanim',
  'mishnah_peah',
  'talmud_shabbat',
  'shema_opening',
  'veahavta',
  'vehaya',
  'vayomer',
];

export function sanitizeParagraphFonts(raw: unknown): ParagraphFontMap {
  if (!raw || typeof raw !== 'object') return {};
  const result: ParagraphFontMap = {};
  const record = raw as Record<string, unknown>;
  for (const key of VALID_PARAGRAPH_FONT_KEYS) {
    const value = record[key];
    if (typeof value === 'string' && value.length > 0) {
      result[key] = sanitizeHebrewFontId(value);
    }
  }
  return result;
}

export const DESIGN_PRESETS: DesignPreset[] = [
  {
    id: 'jerusalem_parchment',
    name: 'Jerusalem Parchment',
    subtitle: 'Warm ivory · Antique bronze · Filigree',
    colors: {
      paperBg: '#FAF6EE',
      inkColor: '#211B16',
      headingColor: '#6D4C23',
      accentColor: '#9C7A46',
      mutedColor: '#6B6053',
    },
    borderStyle: 'filigree',
    emblemStyle: 'keter',
    paperTexture: 'cotton',
    hebrewFont: 'frank_ruhl',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'royal_tekhelet',
    name: 'Royal Tekhelet',
    subtitle: 'Crisp linen · Deep lapis · Brushed gold',
    colors: {
      paperBg: '#FCFDFE',
      inkColor: '#132136',
      headingColor: '#1B3A6B',
      accentColor: '#A6864B',
      mutedColor: '#56677D',
    },
    borderStyle: 'jerusalem_arch',
    emblemStyle: 'menorah',
    paperTexture: 'laid',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'vilna_classic',
    name: 'Vilna Print',
    subtitle: 'Archival white · Rich press ink · Double rule',
    colors: {
      paperBg: '#FFFFFF',
      inkColor: '#111111',
      headingColor: '#1A1A1A',
      accentColor: '#3F3A34',
      mutedColor: '#57534E',
    },
    borderStyle: 'vilna_double',
    emblemStyle: 'none',
    paperTexture: 'matte',
    hebrewFont: 'david_libre',
    headingFont: 'frank_ruhl',
    headerStyle: 'archival',
    dividerStyle: 'hairline',
  },
  {
    id: 'olive_sanctuary',
    name: 'Galilee Olive',
    subtitle: 'Soft alabaster · Deep olive · Gold leaf',
    colors: {
      paperBg: '#F7F8F3',
      inkColor: '#1B241E',
      headingColor: '#2C4735',
      accentColor: '#9C7D44',
      mutedColor: '#56645A',
    },
    borderStyle: 'filigree',
    emblemStyle: 'olive',
    paperTexture: 'cotton',
    hebrewFont: 'bona_nova',
    headingFont: 'bona_nova',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
  {
    id: 'midnight_gold',
    name: 'Midnight Sanctuary',
    subtitle: 'Deep sapphire · Champagne gold · Ivory ink',
    colors: {
      paperBg: '#122036',
      inkColor: '#F5EFE2',
      headingColor: '#E4C788',
      accentColor: '#C9A763',
      mutedColor: '#A9B6C9',
    },
    borderStyle: 'geometric',
    emblemStyle: 'keter',
    paperTexture: 'matte',
    hebrewFont: 'frank_ruhl',
    headingFont: 'bellefair',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'modern_gallery',
    name: 'Modern Studio',
    subtitle: 'Pure white · Charcoal · Minimal rule',
    colors: {
      paperBg: '#FFFFFF',
      inkColor: '#1C1917',
      headingColor: '#1C1917',
      accentColor: '#A8A29E',
      mutedColor: '#78716C',
    },
    borderStyle: 'hairline',
    emblemStyle: 'none',
    paperTexture: 'matte',
    hebrewFont: 'alef',
    headingFont: 'ibm_plex_hebrew',
    headerStyle: 'minimal',
    dividerStyle: 'hairline',
  },
  {
    id: 'sunny_morning_kids',
    name: 'Sunny Morning (Kids)',
    subtitle: 'Warm cream · Sky blue · Golden stars',
    colors: {
      paperBg: '#FFFDF5',
      inkColor: '#1B2B4B',
      headingColor: '#1D5FA7',
      accentColor: '#E09F1F',
      mutedColor: '#5B6E8C',
    },
    borderStyle: 'kids_stars',
    emblemStyle: 'sun',
    paperTexture: 'vellum',
    hebrewFont: 'alef',
    headingFont: 'heebo',
    headerStyle: 'medallion',
    dividerStyle: 'diamond',
  },
  {
    id: 'garden_meadow_kids',
    name: 'Garden Meadow (Kids)',
    subtitle: 'Soft sage · Berry plum · Botanical stars',
    colors: {
      paperBg: '#F9FCF7',
      inkColor: '#1E3228',
      headingColor: '#7C3A72',
      accentColor: '#2E8B7A',
      mutedColor: '#557063',
    },
    borderStyle: 'pomegranate_vine',
    emblemStyle: 'star',
    paperTexture: 'cotton',
    hebrewFont: 'alef',
    headingFont: 'heebo',
    headerStyle: 'medallion',
    dividerStyle: 'ornamental',
  },
];

export const PAPER_STOCKS: PaperStockOption[] = [
  {
    id: 'creamy_vellum',
    name: 'Creamy Vellum',
    subtitle: 'Warm translucent vellum sheen',
    paperBg: '#F9F4E8',
    texture: 'vellum',
    intensity: 75,
    vignette: true,
  },
  {
    id: 'laid_grain',
    name: 'Laid Grain',
    subtitle: 'Traditional horizontal mill lines',
    paperBg: '#F6F2E9',
    texture: 'laid',
    intensity: 78,
    vignette: false,
  },
  {
    id: 'bright_white',
    name: 'Bright White',
    subtitle: 'Crisp smooth archival matte',
    paperBg: '#FFFFFF',
    texture: 'matte',
    intensity: 0,
    vignette: false,
  },
  {
    id: 'cotton_rag',
    name: 'Cotton Rag',
    subtitle: 'Cold-press speckled rag fiber',
    paperBg: '#FAF6EE',
    texture: 'cotton',
    intensity: 72,
    vignette: false,
  },
  {
    id: 'antique_parchment',
    name: 'Antique Parchment',
    subtitle: 'Aged parchment warmth & patina',
    paperBg: '#F1E6D2',
    texture: 'parchment',
    intensity: 85,
    vignette: true,
  },
  {
    id: 'woven_linen',
    name: 'Woven Linen',
    subtitle: 'Fine cross-hatched linen finish',
    paperBg: '#F8F9FA',
    texture: 'linen',
    intensity: 68,
    vignette: false,
  },
  {
    id: 'jerusalem_stone',
    name: 'Jerusalem Stone',
    subtitle: 'Soft limestone mineral grain',
    paperBg: '#F3EEE4',
    texture: 'cotton',
    intensity: 82,
    vignette: true,
  },
  {
    id: 'ivory_press',
    name: 'Ivory Press',
    subtitle: 'Delicate warm book stock',
    paperBg: '#FDFBF6',
    texture: 'vellum',
    intensity: 45,
    vignette: false,
  },
];

export const DEFAULT_SECTION_PAGES: SectionPageMap = {
  modehAni: 1,
  netilatYadayim: 1,
  torahTzivah: 1,
  asherYatzar: 1,
  elohaiNeshamah: 1,
  morningBlessings: 1,
  yehiRatzon: 1,
  birkotHaTorah: 2,
  birkatHaGomel: 2,
  torahMishnayot: 2,
  shema: 2,
};

export const SHEMA_ONLY_BACK_PAGES: SectionPageMap = {
  modehAni: 1,
  netilatYadayim: 1,
  torahTzivah: 1,
  asherYatzar: 1,
  elohaiNeshamah: 1,
  morningBlessings: 1,
  yehiRatzon: 1,
  birkotHaTorah: 1,
  birkatHaGomel: 2,
  torahMishnayot: 1,
  shema: 2,
};

export const DEFAULT_CARD_CONFIG: CardConfig = {
  nusach: 'ashkenaz',
  scope: 'both',
  kidFriendly: false,
  gender: 'masculine',
  divineName: 'double_yud',
  languageMode: 'hebrew_only',
  translationLanguages: [],
  showTransliteration: false,
  transliterationStyle: 'sephardi',
  sections: {
    modehAni: true,
    netilatYadayim: true,
    torahTzivah: false,
    asherYatzar: true,
    elohaiNeshamah: true,
    birkotHaTorah: true,
    birkatHaGomel: true,
    torahMishnayot: true,
    morningBlessings: true,
    yehiRatzon: true,
    elMelechNeeman: true,
    shemaParagraphs: true,
  },
  showBsd: true,
  customHeaderTitle: '',
  dedicationText: '',

  hebrewFont: 'frank_ruhl',
  secondaryHebrewFont: 'noto_serif_hebrew',
  alternateParagraphFonts: true,
  paragraphFonts: {},
  headingFont: 'frank_ruhl',
  fontSizePt: 8.6,
  backFontSizePt: 11.2,
  headingScale: 1.0,
  lineHeight: 1.38,
  letterSpacingEm: 0,
  auxFontScale: 0.78,
  showNikud: true,
  emphasizeOpeningWords: true,
  enlargeShemaLetters: true,
  textAlign: 'justify',

  printSides: 'single',
  sectionPages: { ...DEFAULT_SECTION_PAGES },
  orientation: 'portrait',
  columnLayout: 'split_sections',
  marginSize: 'standard',
  dividerStyle: 'ornamental',
  blessingMarker: 'diamond',
  headerStyle: 'medallion',
  compactBlessings: false,

  presetId: 'jerusalem_parchment',
  colorCodeAliyah: true,
  colors: { ...DESIGN_PRESETS[0].colors },
  borderStyle: 'filigree',
  borderSize: 1.0,
  borderInset: 20,
  emblemStyle: 'keter',
  paperTexture: 'cotton',
  paperTextureIntensity: 70,
  paperVignette: false,
};
