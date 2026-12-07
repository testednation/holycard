import { TranslationLanguage, TransliterationStyle } from '../../data/languages';
import {
  BorderStyle,
  CardColors,
  DivineNameFormat,
  DividerStyle,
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

export type KaddishCardMode = 'unified_guide' | 'full_separate';

export type KaddishTypeId =
  | 'chatziKaddish'
  | 'kaddishYatom'
  | 'kaddishDrabanan'
  | 'kaddishShalem'
  | 'kaddishHagadol';

export interface KaddishSectionToggles {
  legend: boolean;
  chatziKaddish: boolean;
  kaddishYatom: boolean;
  kaddishDrabanan: boolean;
  kaddishShalem: boolean;
  kaddishHagadol: boolean;
}

export type KaddishSectionPageKey = keyof KaddishSectionToggles;

export type KaddishSectionPageMap = Record<KaddishSectionPageKey, 1 | 2>;

export type KaddishParagraphFontKey = KaddishSectionPageKey;

export type KaddishParagraphFontMap = Partial<Record<KaddishParagraphFontKey, HebrewFontId>>;

export type KaddishLayoutMode = 'single' | 'two_column';

export interface KaddishCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  cardMode: KaddishCardMode;
  aseretYemeiTeshuvah: boolean;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  auxFontScale: number;
  sections: KaddishSectionToggles;
  showWhenSaid: boolean;
  showRubrics: boolean;
  colorCodeGuide: boolean;
  highlightCongregation: boolean;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: KaddishParagraphFontMap;
  headingFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt: number;
  headingScale: number;
  lineHeight: number;
  letterSpacingEm: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  textAlign: TextAlignMode;

  // Layout
  printSides: PrintSides;
  sectionPages: KaddishSectionPageMap;
  orientation: Orientation;
  layoutMode: KaddishLayoutMode;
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
