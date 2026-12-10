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

export type ExtraModuleId =
  | 'asheryatzar'
  | 'tefilathaderech'
  | 'shema_hamitah'
  | 'kitchen_brachot'
  | 'yizkor'
  | 'birkat_kohanim'
  | 'kiddush_levana'
  | 'haftarah_ark'
  | 'tefillin_tallit'
  | 'simchat_bat'
  | 'pidyon_haben'
  | 'mezuzah_home'
  | 'chanukah'
  | 'sefirat_haomer'
  | 'sukkot_ushpizin';

export type ExtraModuleCategory = 'home' | 'shul' | 'lifecycle' | 'holiday';

export type LocalizedText = Record<TranslationLanguage, string>;

export type SpeakerRole =
  | 'default'
  | 'leader'
  | 'kohanim'
  | 'congregation'
  | 'father'
  | 'kohen'
  | 'blessing'
  | 'highlight';

export interface PrayerParagraphSpec {
  id: string;
  hebrew: string;
  nusachOverrides?: Partial<Record<Nusach, string>>;
  translations: LocalizedText;
  /** Optional hand-crafted transliterations (falls back to transliterateHebrew when omitted) */
  translit?: Partial<Record<TransliterationStyle, string>>;
  role?: SpeakerRole;
  roleLabelHebrew?: string;
  roleLabel?: LocalizedText;
  rubricHebrew?: string;
  rubric?: LocalizedText;
  compact?: boolean;
}

export interface PrayerSectionSpec {
  id: string;
  code?: string;
  titleHebrew: string;
  title: LocalizedText;
  subtitleHebrew?: string;
  subtitle?: LocalizedText;
  whenSaidHebrew?: string;
  whenSaid?: LocalizedText;
  role?: SpeakerRole;
  defaultEnabled: boolean;
  defaultPage: 1 | 2;
  paragraphs: PrayerParagraphSpec[];
}

export interface ModuleOptionChoice {
  value: string;
  label: string;
  hebrewLabel?: string;
}

export interface ModuleOptionSpec {
  key: string;
  label: string;
  kind: 'segmented' | 'select' | 'toggle' | 'number_stepper';
  defaultValue: string;
  choices?: ModuleOptionChoice[];
  min?: number;
  max?: number;
  unitLabel?: string;
  showInToolbar?: boolean;
}

export interface ModuleFieldSpec {
  key: string;
  label: string;
  placeholder: string;
  dir?: 'rtl' | 'ltr';
  defaultValue: string;
}

export interface ModuleSpecialWidgetData {
  kind: 'chanukah_menorah' | 'omer_chart' | 'ushpizin_grid';
  activeIndex: number;
  labelHebrew?: string;
  label?: LocalizedText;
}

export interface ResolvedModuleContent {
  titleHebrew: string;
  subtitle: LocalizedText;
  bannerNoteHebrew?: string;
  bannerNote?: LocalizedText;
  sections: PrayerSectionSpec[];
  widget?: ModuleSpecialWidgetData;
}

export interface LiturgicalModuleDefinition {
  id: ExtraModuleId;
  category: ExtraModuleCategory;
  storageKey: string;
  navName: Record<'en' | 'es' | 'fr' | 'ru' | 'de' | 'pt' | 'he', string>;
  hebrewName: string;
  menuDescription: string;
  defaultOrientation: Orientation;
  defaultPrintSides: PrintSides;
  defaultLayoutMode: 'single' | 'two_column';
  defaultFontSizePt: number;
  defaultBackFontSizePt: number;
  defaultLineHeight: number;
  defaultColorCoded: boolean;
  defaultShowWhenSaid: boolean;
  defaultPresetId?: string;
  supportsNightMode?: boolean;
  options: ModuleOptionSpec[];
  fields: ModuleFieldSpec[];
  roleLegend?: {
    role: SpeakerRole;
    labelHebrew: string;
    label: LocalizedText;
  }[];
  buildContent: (
    nusach: Nusach,
    options: Record<string, string>,
    fields: Record<string, string>
  ) => ResolvedModuleContent;
}

export interface UniversalCardConfig {
  nusach: Nusach;
  divineName: DivineNameFormat;
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  auxFontScale: number;

  showRubrics: boolean;
  showWhenSaid: boolean;
  colorCodeGuide: boolean;
  nightContrastMode: boolean;

  options: Record<string, string>;
  fields: Record<string, string>;
  sectionEnabled: Record<string, boolean>;
  sectionPages: Record<string, 1 | 2>;

  hebrewFont: HebrewFontId;
  headingFont: HebrewFontId;
  fontSizePt: number;
  backFontSizePt: number;
  headingScale: number;
  lineHeight: number;
  letterSpacingEm: number;
  showNikud: boolean;
  emphasizeOpeningWords: boolean;
  textAlign: TextAlignMode;

  printSides: PrintSides;
  orientation: Orientation;
  layoutMode: 'single' | 'two_column';
  marginSize: MarginSize;
  dividerStyle: DividerStyle;
  headerStyle: HeaderStyle;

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

  showBsd: boolean;
  customHeaderTitle: string;
  dedicationText: string;
}
