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

export interface HavdalahSectionToggles {
  opening: boolean;
  wine: boolean;
  besamim: boolean;
  flame: boolean;
  havdalahBlessing: boolean;
  leishevBaSukkah: boolean;
  alHagefen: boolean;
  eliyahu: boolean;
  hamavdil: boolean;
  veyitenLecha: boolean;
}

export type HavdalahSectionPageKey = keyof HavdalahSectionToggles;

export type HavdalahSectionPageMap = Record<HavdalahSectionPageKey, 1 | 2>;

export type HavdalahParagraphFontKey = HavdalahSectionPageKey;

export type HavdalahParagraphFontMap = Partial<Record<HavdalahParagraphFontKey, HebrewFontId>>;

export type HavdalahLayoutMode = 'single' | 'two_column';

export interface HavdalahCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  auxFontScale: number;
  sections: HavdalahSectionToggles;
  showRubrics: boolean;
  colorCodeElements: boolean;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: HavdalahParagraphFontMap;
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
  sectionPages: HavdalahSectionPageMap;
  orientation: Orientation;
  layoutMode: HavdalahLayoutMode;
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
