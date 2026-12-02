import { TranslationLanguage, TransliterationStyle } from '../data/languages';

export type Nusach = 'ashkenaz' | 'sefard' | 'chabad_ari' | 'edot_hamizrach' | 'yemenite';

export type CardScope = 'both' | 'birkot_hashachar' | 'birkot_hatorah' | 'shema';

export type GenderForm = 'masculine' | 'feminine';

export type DivineNameFormat = 'double_yud' | 'heh';

export type PrintSides = 'single' | 'double';

export type LanguageMode = 'hebrew_only' | 'hebrew_titles' | 'hebrew_english';

export type Orientation = 'portrait' | 'landscape';

export type ColumnLayout = 'single' | 'two_column' | 'split_sections';

export type MarginSize = 'narrow' | 'standard' | 'generous';

export type TextAlignMode = 'right' | 'justify' | 'center';

export type DividerStyle = 'ornamental' | 'hairline' | 'diamond' | 'none';

export type BlessingMarker = 'hebrew_numerals' | 'diamond' | 'none';

export type HeaderStyle = 'medallion' | 'archival' | 'minimal';

export type BorderStyle =
  | 'filigree'
  | 'baroque_scroll'
  | 'pomegranate_vine'
  | 'jerusalem_arch'
  | 'sephardic_mosaic'
  | 'art_deco_gilded'
  | 'greek_meander'
  | 'braided_rope'
  | 'vilna_double'
  | 'geometric'
  | 'hairline'
  | 'kids_stars'
  | 'custom_upload'
  | 'none';

export type EmblemStyle =
  | 'keter'
  | 'goblet'
  | 'candles'
  | 'menorah'
  | 'pomegranate'
  | 'olive'
  | 'sun'
  | 'star'
  | 'none';

export type PaperTexture = 'matte' | 'vellum' | 'laid' | 'cotton' | 'parchment' | 'linen';

export type HebrewFontId =
  | 'frank_ruhl'
  | 'david_libre'
  | 'noto_serif_hebrew'
  | 'bona_nova'
  | 'cardo'
  | 'bellefair'
  | 'tinos'
  | 'noto_rashi_hebrew'
  | 'alef'
  | 'ibm_plex_hebrew'
  | 'heebo'
  | 'assistant';

export interface SectionToggles {
  modehAni: boolean;
  netilatYadayim: boolean;
  torahTzivah: boolean;
  asherYatzar: boolean;
  elohaiNeshamah: boolean;
  birkotHaTorah: boolean;
  birkatHaGomel: boolean;
  torahMishnayot: boolean;
  morningBlessings: boolean;
  yehiRatzon: boolean;
  elMelechNeeman: boolean;
  shemaParagraphs: boolean;
}

export type SectionPageKey =
  | 'modehAni'
  | 'netilatYadayim'
  | 'torahTzivah'
  | 'asherYatzar'
  | 'elohaiNeshamah'
  | 'morningBlessings'
  | 'yehiRatzon'
  | 'birkotHaTorah'
  | 'birkatHaGomel'
  | 'torahMishnayot'
  | 'shema';

export type SectionPageMap = Record<SectionPageKey, 1 | 2>;

export type ParagraphFontKey =
  | 'modeh_ani'
  | 'netilat_yadayim'
  | 'torah_tzivah'
  | 'asher_yatzar'
  | 'elohai_neshamah'
  | 'morning_blessings'
  | 'hamaavir'
  | 'yehi_ratzon'
  | 'birkot_hatorah'
  | 'aliyah_before'
  | 'aliyah_after'
  | 'birkat_hagomel'
  | 'birkat_kohanim'
  | 'mishnah_peah'
  | 'talmud_shabbat'
  | 'shema_opening'
  | 'veahavta'
  | 'vehaya'
  | 'vayomer';

export type ParagraphFontMap = Partial<Record<ParagraphFontKey, HebrewFontId>>;

export interface CardColors {
  paperBg: string;
  inkColor: string;
  headingColor: string;
  accentColor: string;
  mutedColor: string;
}

export interface CardConfig {
  nusach: Nusach;
  scope: CardScope;
  kidFriendly: boolean;
  gender: GenderForm;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  sections: SectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: ParagraphFontMap;
  headingFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt: number;
  headingScale: number;
  lineHeight: number;
  letterSpacingEm: number;
  auxFontScale: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  enlargeShemaLetters: boolean;
  textAlign: TextAlignMode;

  // Layout
  printSides: PrintSides;
  sectionPages: SectionPageMap;
  orientation: Orientation;
  columnLayout: ColumnLayout;
  marginSize: MarginSize;
  dividerStyle: DividerStyle;
  blessingMarker: BlessingMarker;
  headerStyle: HeaderStyle;
  compactBlessings: boolean;

  // Visual Design
  presetId: string;
  colorCodeAliyah: boolean;
  colors: CardColors;
  borderStyle: BorderStyle;
  borderSize: number;
  borderInset: number;
  customBorderImage?: string;
  emblemStyle: EmblemStyle;
  paperTexture: PaperTexture;
  paperTextureIntensity: number;
  paperVignette: boolean;
}

export interface HebrewFontOption {
  id: HebrewFontId;
  name: string;
  hebrewName: string;
  family: string;
  category: 'Traditional Siddur' | 'Scholarly & Script' | 'Refined Editorial';
  description: string;
}

export interface DesignPreset {
  id: string;
  name: string;
  subtitle: string;
  colors: CardColors;
  borderStyle: BorderStyle;
  emblemStyle: EmblemStyle;
  paperTexture: PaperTexture;
  hebrewFont: HebrewFontId;
  headingFont: HebrewFontId;
  headerStyle: HeaderStyle;
  dividerStyle: DividerStyle;
}

export interface SavedPresetStyleSnapshot {
  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont?: HebrewFontId;
  alternateParagraphFonts?: boolean;
  paragraphFonts?: ParagraphFontMap;
  headingFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt?: number;
  headingScale?: number;
  lineHeight: number;
  letterSpacingEm?: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  enlargeShemaLetters: boolean;
  textAlign: TextAlignMode;

  // Layout
  printSides?: PrintSides;
  orientation: Orientation;
  columnLayout: ColumnLayout;
  marginSize: MarginSize;
  dividerStyle: DividerStyle;
  blessingMarker: BlessingMarker;
  headerStyle: HeaderStyle;
  compactBlessings: boolean;

  // Visual Design
  presetId: string;
  kidFriendly?: boolean;
  colorCodeAliyah?: boolean;
  colors: CardColors;
  borderStyle: BorderStyle;
  borderSize?: number;
  borderInset?: number;
  customBorderImage?: string;
  emblemStyle: EmblemStyle;
  paperTexture: PaperTexture;
  paperTextureIntensity?: number;
  paperVignette?: boolean;
}

export interface PaperStockOption {
  id: string;
  name: string;
  subtitle: string;
  paperBg: string;
  texture: PaperTexture;
  intensity: number;
  vignette: boolean;
}

export interface SavedPresetLiturgySnapshot {
  nusach: Nusach;
  scope: CardScope;
  kidFriendly?: boolean;
  gender: GenderForm;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  sections: SectionToggles;
  sectionPages?: SectionPageMap;
  showBsd: boolean;
}

export interface SavedPreset {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  style: SavedPresetStyleSnapshot;
  liturgy?: SavedPresetLiturgySnapshot;
}
