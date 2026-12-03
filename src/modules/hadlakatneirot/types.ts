import { TranslationLanguage, TransliterationStyle } from '../../data/languages';
import {
  BorderStyle,
  CardColors,
  DividerStyle,
  DivineNameFormat,
  EmblemStyle,
  HeaderStyle,
  HebrewFontId,
  LanguageMode,
  MarginSize,
  Nusach,
  Orientation,
  PaperTexture,
  PrintSides,
  TextAlignMode,
} from '../../types/card';

export type HadlakatLayoutMode = 'single' | 'two_column';

export interface HadlakatSectionToggles {
  tzedakahCue: boolean;
  shabbatBlessing: boolean;
  yomTovBlessing: boolean;
  roshHashanahBlessing: boolean;
  yomKippurBlessing: boolean;
  shehecheyanu: boolean;
  yehiRatzon: boolean;
}

export type HadlakatSectionPageKey =
  | 'tzedakahCue'
  | 'shabbatBlessing'
  | 'yomTovBlessing'
  | 'roshHashanahBlessing'
  | 'yomKippurBlessing'
  | 'shehecheyanu'
  | 'yehiRatzon';

export type HadlakatSectionPageMap = Record<HadlakatSectionPageKey, 1 | 2>;

export type HadlakatParagraphFontKey =
  | 'tzedakah_cue'
  | 'shabbat_blessing'
  | 'yomtov_blessing'
  | 'rosh_hashanah_blessing'
  | 'yom_kippur_blessing'
  | 'shehecheyanu'
  | 'yehi_ratzon';

export type HadlakatParagraphFontMap = Partial<Record<HadlakatParagraphFontKey, HebrewFontId>>;

export interface HadlakatNeirotCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  showCustomRubrics: boolean;
  colorCodeOccasions: boolean;
  sections: HadlakatSectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: HadlakatParagraphFontMap;
  headingFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt: number;
  headingScale: number;
  lineHeight: number;
  letterSpacingEm: number;
  auxFontScale: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  textAlign: TextAlignMode;

  // Layout
  printSides: PrintSides;
  sectionPages: HadlakatSectionPageMap;
  orientation: Orientation;
  layoutMode: HadlakatLayoutMode;
  marginSize: MarginSize;
  dividerStyle: DividerStyle;
  headerStyle: HeaderStyle;

  // Visual Design
  presetId: string;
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
