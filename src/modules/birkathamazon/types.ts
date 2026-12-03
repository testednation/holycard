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

export interface BencherSectionToggles {
  shirHaMaalot: boolean;
  zimun: boolean;
  hazan: boolean;
  nodeh: boolean;
  boneh: boolean;
  hatov: boolean;
  shevaBrachot: boolean;
  alHaMichyah: boolean;
  boreiNefashot: boolean;
}

export type BencherSectionPageKey = keyof BencherSectionToggles;

export type BencherSectionPageMap = Record<BencherSectionPageKey, 1 | 2>;

export type BencherParagraphFontKey = BencherSectionPageKey;

export type BencherParagraphFontMap = Partial<Record<BencherParagraphFontKey, HebrewFontId>>;

export type BencherLayoutMode = 'single' | 'two_column';

export interface BencherCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  auxFontScale: number;
  sections: BencherSectionToggles;
  includeRetzeh: boolean;
  includeYaalehVeYavo: boolean;
  includeAlHaNissim: boolean;
  showRubrics: boolean;
  colorCodeSections: boolean;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: BencherParagraphFontMap;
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
  sectionPages: BencherSectionPageMap;
  orientation: Orientation;
  layoutMode: BencherLayoutMode;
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
