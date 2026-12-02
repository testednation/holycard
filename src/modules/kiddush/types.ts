import {
  BorderStyle,
  CardColors,
  ColumnLayout,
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

export type YomTovFestival =
  | 'all_festivals'
  | 'pesach'
  | 'shavuot'
  | 'sukkot'
  | 'shemini_atzeret'
  | 'rosh_hashanah';

export interface KiddushSectionToggles {
  shalomAleichem: boolean;
  eshetChayil: boolean;
  shabbatNightKiddush: boolean;
  shabbatDayKiddush: boolean;
  yomTovNightKiddush: boolean;
  yomTovDayKiddush: boolean;
  includeImTashiv: boolean;
  includeShehecheyanu: boolean;
  includeLeishevBaSukkah: boolean;
  tableBlessings: boolean;
}

export type KiddushSectionPageKey =
  | 'shalomAleichem'
  | 'eshetChayil'
  | 'shabbatNightKiddush'
  | 'shabbatDayKiddush'
  | 'yomTovNightKiddush'
  | 'yomTovDayKiddush'
  | 'tableBlessings';

export type KiddushSectionPageMap = Record<KiddushSectionPageKey, 1 | 2>;

export type KiddushParagraphFontKey =
  | 'shalom_aleichem'
  | 'eshet_chayil'
  | 'shabbat_night'
  | 'shabbat_day'
  | 'yom_tov_night'
  | 'yom_tov_day'
  | 'table_blessings';

export type KiddushParagraphFontMap = Partial<Record<KiddushParagraphFontKey, HebrewFontId>>;

export interface KiddushCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  festival: YomTovFestival;
  yomTovOnShabbat: boolean;
  highlightAcrostic: boolean;
  colorCodeSections: boolean;
  sections: KiddushSectionToggles;
  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;

  // Typography
  hebrewFont: HebrewFontId;
  secondaryHebrewFont: HebrewFontId;
  alternateParagraphFonts: boolean;
  paragraphFonts: KiddushParagraphFontMap;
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
  sectionPages: KiddushSectionPageMap;
  orientation: Orientation;
  columnLayout: ColumnLayout;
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
