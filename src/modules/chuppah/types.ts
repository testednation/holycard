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

export type ChuppahLayoutMode = 'single' | 'two_column';

export interface ChuppahSectionToggles {
  welcomeHymn: boolean;
  erusin: boolean;
  ketubahCue: boolean;
  shevaBrachot: boolean;
  breakingGlass: boolean;
  closingBlessing: boolean;
}

export type ChuppahSectionPageKey =
  | 'welcomeHymn'
  | 'erusin'
  | 'ketubahCue'
  | 'shevaBrachot'
  | 'breakingGlass'
  | 'closingBlessing';

export type ChuppahSectionPageMap = Record<ChuppahSectionPageKey, 1 | 2>;

export type ChuppahParagraphFontKey =
  | 'welcome_hymn'
  | 'erusin'
  | 'ketubah_cue'
  | 'sheva_brachot'
  | 'breaking_glass'
  | 'closing_blessing';

export type ChuppahParagraphFontMap = Partial<Record<ChuppahParagraphFontKey, HebrewFontId>>;

export interface ChuppahCoupleDetails {
  groomName: string;
  brideName: string;
  weddingDate: string;
}

export interface ChuppahCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  couple: ChuppahCoupleDetails;
  numberShevaBrachot: boolean;
  colorCodeSections: boolean;
  sections: ChuppahSectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: ChuppahParagraphFontMap;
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
  sectionPages: ChuppahSectionPageMap;
  orientation: Orientation;
  layoutMode: ChuppahLayoutMode;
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
