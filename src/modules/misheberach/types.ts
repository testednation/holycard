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

export type MiSheberachOccasion = 'all_occasions' | 'shabbat' | 'yom_tov' | 'weekday';

export type NamePlaceholderStyle = 'ploni' | 'blanks' | 'custom';

export type MiSheberachLayoutMode = 'grid_2x2' | 'single' | 'two_column';

export interface MiSheberachSectionToggles {
  manSingular: boolean;
  womanSingular: boolean;
  menPlural: boolean;
  womenPlural: boolean;
  psalm121: boolean;
}

export type MiSheberachSectionPageKey =
  | 'manSingular'
  | 'womanSingular'
  | 'menPlural'
  | 'womenPlural'
  | 'psalm121';

export type MiSheberachSectionPageMap = Record<MiSheberachSectionPageKey, 1 | 2>;

export type MiSheberachParagraphFontKey =
  | 'man_singular'
  | 'woman_singular'
  | 'men_plural'
  | 'women_plural'
  | 'psalm_121';

export type MiSheberachParagraphFontMap = Partial<Record<MiSheberachParagraphFontKey, HebrewFontId>>;

export interface MiSheberachCustomNames {
  man: string;
  woman: string;
  menPlural: string;
  womenPlural: string;
}

export interface MiSheberachCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  occasion: MiSheberachOccasion;
  nameStyle: NamePlaceholderStyle;
  customNames: MiSheberachCustomNames;
  includeMatriarchs: boolean;
  includeTzedakah: boolean;
  showGrammarGuide: boolean;
  colorCodeSections: boolean;
  sections: MiSheberachSectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: MiSheberachParagraphFontMap;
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
  sectionPages: MiSheberachSectionPageMap;
  orientation: Orientation;
  layoutMode: MiSheberachLayoutMode;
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
