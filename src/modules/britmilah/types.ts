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
import { TranslationLanguage, TransliterationStyle } from '../../data/languages';

export type BritNameStyle = 'ploni' | 'blanks' | 'custom';

export type BritLayoutMode = 'single' | 'two_column';

export interface BritMilahSectionToggles {
  greetingAndKisei: boolean;
  milahBlessings: boolean;
  namingAndWine: boolean;
  miSheberachBaby: boolean;
  miSheberachMother: boolean;
}

export type BritMilahSectionPageKey =
  | 'greetingAndKisei'
  | 'milahBlessings'
  | 'namingAndWine'
  | 'miSheberachBaby'
  | 'miSheberachMother';

export type BritMilahSectionPageMap = Record<BritMilahSectionPageKey, 1 | 2>;

export type BritMilahParagraphFontKey =
  | 'greeting_kisei'
  | 'milah_blessings'
  | 'naming_wine'
  | 'misheberach_baby'
  | 'misheberach_mother';

export type BritMilahParagraphFontMap = Partial<Record<BritMilahParagraphFontKey, HebrewFontId>>;

export interface BritMilahCustomNames {
  babyName: string;
  fatherName: string;
  motherName: string;
}

export interface BritMilahCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  nameStyle: BritNameStyle;
  customNames: BritMilahCustomNames;
  includeShehecheyanu: boolean;
  colorCodeSections: boolean;
  sections: BritMilahSectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: BritMilahParagraphFontMap;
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
  sectionPages: BritMilahSectionPageMap;
  orientation: Orientation;
  layoutMode: BritLayoutMode;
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
