import React from 'react';
import {
  BookOpen,
  Eye,
  Layout,
  Palette,
  ScrollText,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react';
import { ModuleLanguageControls } from '../../components/ModuleLanguageControls';
import { TypographyMetricsPanel } from '../../components/TypographyMetricsPanel';
import { AppLanguage, TranslationLanguage, UI_STRINGS } from '../../data/languages';
import { NUSACH_META, NUSACH_ORDER } from '../../data/liturgy';
import { FONT_PAIRING_PRESETS, HEBREW_FONTS, PAPER_STOCKS } from '../../data/presets';
import {
  BorderStyle,
  DesignPreset,
  EmblemStyle,
  HebrewFontId,
  PrintSides,
} from '../../types/card';
import { KADDISH_DESIGN_PRESETS } from './presets';
import {
  KaddishCardConfig,
  KaddishParagraphFontKey,
  KaddishSectionPageKey,
  KaddishSectionToggles,
} from './types';

export type KaddishInspectorTab = 'liturgy' | 'fonts' | 'layout' | 'paper' | 'design';

export type KaddishQuickEdition =
  | 'unified_one_page'
  | 'mourner_yatom_drabanan'
  | 'all_five_duplex'
  | 'yatom_large_print';

interface KaddishInspectorPanelProps {
  activeTab: KaddishInspectorTab;
  onTabChange: (tab: KaddishInspectorTab) => void;
  config: KaddishCardConfig;
  onUpdate: (patch: Partial<KaddishCardConfig>) => void;
  onToggleSection: (key: keyof KaddishSectionToggles) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (key: KaddishSectionPageKey, page: 1 | 2) => void;
  onApplyQuickEdition: (edition: KaddishQuickEdition) => void;
  onApplyDesignPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof KaddishCardConfig['colors'], value: string) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  previewMode: boolean;
  onTogglePreviewMode: () => void;
  uiLang?: AppLanguage;
}

const BORDER_OPTIONS: { id: BorderStyle; label: string }[] = [
  { id: 'vilna_double', label: 'Vilna Double Rule' },
  { id: 'filigree', label: 'Illuminated Filigree' },
  { id: 'jerusalem_arch', label: 'Jerusalem Arch' },
  { id: 'art_deco_gilded', label: 'Art Deco Sunburst' },
  { id: 'baroque_scroll', label: 'Baroque Ketubah' },
  { id: 'sephardic_mosaic', label: 'Sephardic Mosaic' },
  { id: 'pomegranate_vine', label: 'Pomegranate Vine' },
  { id: 'greek_meander', label: 'Classical Meander' },
  { id: 'braided_rope', label: 'Braided Rope' },
  { id: 'geometric', label: 'Geometric Lattice' },
  { id: 'hairline', label: 'Minimal Hairline' },
  { id: 'custom_upload', label: 'Custom SVG / PNG' },
  { id: 'none', label: 'Borderless' },
];

const EMBLEM_OPTIONS: { id: EmblemStyle; label: string }[] = [
  { id: 'keter', label: 'Keter (Crown)' },
  { id: 'star', label: 'Star of David' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'candles', label: 'Memorial Candle' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'none', label: 'No Emblem' },
];

const SECTION_ITEMS: {
  key: keyof KaddishSectionToggles;
  code?: string;
  swatch?: string;
  label: string;
  hebrew: string;
  desc: string;
}[] = [
  {
    key: 'legend',
    label: 'Color-Coded “When Said” Key',
    hebrew: 'מַפְתֵּחַ הַקַּדִּישִׁים',
    desc: 'Quick-reference guide showing who says each Kaddish & when',
  },
  {
    key: 'chatziKaddish',
    code: 'A',
    swatch: '#1D3C6A',
    label: 'Chatzi Kaddish (Half)',
    hebrew: 'חֲצִי קַדִּישׁ',
    desc: 'Prayer leader · transitions (Yishtabach, Torah, Mussaf, Mincha)',
  },
  {
    key: 'kaddishYatom',
    code: 'B',
    swatch: '#3B2D71',
    label: 'Kaddish Yatom (Mourner’s)',
    hebrew: 'קַדִּישׁ יָתוֹם',
    desc: 'Mourners & Yahrzeit · after Aleinu, Shir Shel Yom, Psalms',
  },
  {
    key: 'kaddishDrabanan',
    code: 'C',
    swatch: '#19543B',
    label: 'Kaddish D’Rabanan (Scholars’)',
    hebrew: 'קַדִּישׁ דְּרַבָּנָן',
    desc: 'After Torah/Talmud study, Korbanot, Pitum HaKetoret, Bameh Madlikin',
  },
  {
    key: 'kaddishShalem',
    code: 'D',
    swatch: '#8C4B12',
    label: 'Kaddish Shalem (Titkabel)',
    hebrew: 'קַדִּישׁ שָׁלֵם',
    desc: 'Prayer leader · after Shacharit, Mussaf, Mincha & Maariv Amidah',
  },
  {
    key: 'kaddishHagadol',
    code: 'E',
    swatch: '#701F3B',
    label: 'Kaddish HaGadol (Burial / Siyum)',
    hebrew: 'קַדִּישׁ הַגָּדוֹל',
    desc: 'Cemetery after burial & Siyum upon completing a Talmud tractate',
  },
];

export const KaddishInspectorPanel: React.FC<KaddishInspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  onUpdate,
  onToggleSection,
  onSetPrintSides,
  onMoveSectionPage,
  onApplyQuickEdition,
  onApplyDesignPreset,
  onUpdateColor,
  onAutoFit,
  isAutoFitting,
  previewMode,
  onTogglePreviewMode,
  uiLang = 'en',
}) => {
  const ui = UI_STRINGS[uiLang];
  const isDoubleSided = config.printSides === 'double';

  const tabs: { id: KaddishInspectorTab; label: string; icon: React.ReactNode }[] = [
    { id: 'liturgy', label: ui.tabLiturgy, icon: <BookOpen className="h-3.5 w-3.5" /> },
    { id: 'fonts', label: ui.tabFonts, icon: <Type className="h-3.5 w-3.5" /> },
    { id: 'layout', label: ui.tabLayout, icon: <Layout className="h-3.5 w-3.5" /> },
    { id: 'paper', label: ui.tabPaper, icon: <ScrollText className="h-3.5 w-3.5" /> },
    { id: 'design', label: ui.tabDesign, icon: <Palette className="h-3.5 w-3.5" /> },
  ];

  const handleToggleTranslationLang = (lang: TranslationLanguage) => {
    const current = config.translationLanguages ?? [];
    const exists = current.includes(lang);
    const next = exists ? current.filter((l) => l !== lang) : [...current, lang];
    onUpdate({
      translationLanguages: next,
      languageMode:
        next.length > 0
          ? 'hebrew_english'
          : config.languageMode === 'hebrew_english'
          ? 'hebrew_titles'
          : config.languageMode,
    });
  };

  const handleCustomBorderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdate({ borderStyle: 'custom_upload', customBorderImage: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <aside className="no-print flex h-full w-full flex-col border-r border-stone-200/90 bg-[#FBF9F5] lg:w-[348px] xl:w-[368px] shrink-0">
      <div className="grid grid-cols-5 border-b border-stone-200/90 bg-[#F6F3EC] p-1">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-md py-2 text-[11px] font-medium transition-colors ${
                active
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              {tab.icon}
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="studio-scroll flex-1 space-y-5 overflow-y-auto p-4">
        {activeTab === 'liturgy' && (
          <>
            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Quick Card Editions</h3>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onApplyQuickEdition('unified_one_page')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">All-in-One Guide</div>
                  <div className="text-[10px] text-stone-500">1-page color-coded flow</div>
                </button>
                <button
                  type="button"
                  onClick={() => onApplyQuickEdition('mourner_yatom_drabanan')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">Yatom + D’Rabanan</div>
                  <div className="text-[10px] text-stone-500">1-page full mourner card</div>
                </button>
                <button
                  type="button"
                  onClick={() => onApplyQuickEdition('all_five_duplex')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">All 5 Full Texts</div>
                  <div className="text-[10px] text-stone-500">2-page shul bimah card</div>
                </button>
                <button
                  type="button"
                  onClick={() => onApplyQuickEdition('yatom_large_print')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">Yatom Large Print</div>
                  <div className="text-[10px] text-stone-500">1-page shiva / yahrzeit</div>
                </button>
              </div>
            </div>

            <div>
              <h3 className="mb-1.5 text-xs font-semibold text-stone-700">Reading Format</h3>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdate({ cardMode: 'unified_guide' })}
                  className={`rounded-md border px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                    config.cardMode === 'unified_guide'
                      ? 'border-stone-900 bg-stone-900 text-stone-50'
                      : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300'
                  }`}
                >
                  Unified Flow Guide
                </button>
                <button
                  type="button"
                  onClick={() => onUpdate({ cardMode: 'full_separate' })}
                  className={`rounded-md border px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                    config.cardMode === 'full_separate'
                      ? 'border-stone-900 bg-stone-900 text-stone-50'
                      : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300'
                  }`}
                >
                  Full Separate Texts
                </button>
              </div>
              <p className="mt-1 text-[11px] text-stone-500">
                {config.cardMode === 'unified_guide'
                  ? 'Shared core paragraphs with color-coded STOP / JUMP cues for all 5 Kaddishim.'
                  : 'Writes out each selected Kaddish from start to finish with zero jumping.'}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Nusach Tradition</h3>
              <div className="grid grid-cols-2 gap-1.5">
                {NUSACH_ORDER.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onUpdate({ nusach: n })}
                    className={`rounded-md border px-2.5 py-2 text-left text-xs transition-colors ${
                      config.nusach === n
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300'
                    }`}
                  >
                    <div className="font-semibold">{NUSACH_META[n].shortLabel}</div>
                    <div
                      className={`text-[10.5px] ${
                        config.nusach === n ? 'text-stone-300' : 'text-stone-500'
                      }`}
                    >
                      {NUSACH_META[n].hebrewLabel}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Included Kaddishim</h3>
              <div className="space-y-1.5">
                {SECTION_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-md border border-stone-200 bg-white px-3 py-2 text-xs hover:border-stone-300"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        {item.code && item.swatch && (
                          <span
                            className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] text-[9px] font-bold text-white"
                            style={{ backgroundColor: item.swatch }}
                          >
                            {item.code}
                          </span>
                        )}
                        <span className="font-semibold text-stone-900">{item.label}</span>
                        <span
                          dir="rtl"
                          className="text-[11px] text-stone-500"
                          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                        >
                          {item.hebrew}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-stone-500">{item.desc}</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={config.sections[item.key]}
                      onChange={() => onToggleSection(item.key)}
                      className="h-4 w-4 shrink-0 accent-stone-900"
                    />
                  </label>
                ))}
              </div>
            </div>

            <ModuleLanguageControls
              languageMode={config.languageMode}
              translationLanguages={config.translationLanguages}
              showTransliteration={config.showTransliteration}
              transliterationStyle={config.transliterationStyle}
              onChangeLanguageMode={(mode) =>
                onUpdate({
                  languageMode: mode,
                  translationLanguages:
                    mode === 'hebrew_english' && config.translationLanguages.length === 0
                      ? ['en']
                      : mode !== 'hebrew_english'
                      ? []
                      : config.translationLanguages,
                })
              }
              onToggleTranslationLanguage={handleToggleTranslationLang}
              onToggleTransliteration={() =>
                onUpdate({ showTransliteration: !config.showTransliteration })
              }
              onChangeTransliterationStyle={(style) => onUpdate({ transliterationStyle: style })}
            />

            <div className="space-y-2 border-t border-stone-200 pt-3">
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>
                  Aseret Yemei Teshuvah{' '}
                  <span className="text-stone-500">(לְעֵלָּא לְעֵלָּא · הַשָּׁלוֹם)</span>
                </span>
                <input
                  type="checkbox"
                  checked={config.aseretYemeiTeshuvah}
                  onChange={(e) => onUpdate({ aseretYemeiTeshuvah: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Show “When Each Is Said” Notes</span>
                <input
                  type="checkbox"
                  checked={config.showWhenSaid}
                  onChange={(e) => onUpdate({ showWhenSaid: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Color-Code Kaddish Types (A–E)</span>
                <input
                  type="checkbox"
                  checked={config.colorCodeGuide}
                  onChange={(e) => onUpdate({ colorCodeGuide: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Highlight Congregational Responses</span>
                <input
                  type="checkbox"
                  checked={config.highlightCongregation}
                  onChange={(e) => onUpdate({ highlightCongregation: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Show Standing &amp; Bowing Rubrics</span>
                <input
                  type="checkbox"
                  checked={config.showRubrics}
                  onChange={(e) => onUpdate({ showRubrics: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Show בס״ד in Top Corner</span>
                <input
                  type="checkbox"
                  checked={config.showBsd}
                  onChange={(e) => onUpdate({ showBsd: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
            </div>

            <div className="space-y-2.5 border-t border-stone-200 pt-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700">
                  Custom Hebrew Title
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={config.customHeaderTitle}
                  onChange={(e) => onUpdate({ customHeaderTitle: e.target.value })}
                  placeholder="סֵדֶר הַקַּדִּישִׁים הַשָּׁלֵם"
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700">
                  L’Ilui Nishmat / Memorial Footer
                </label>
                <input
                  type="text"
                  value={config.dedicationText}
                  onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                  placeholder="L’Ilui Nishmat…"
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-900"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'fonts' && (
          <>
            <TypographyMetricsPanel
              values={{
                hebrewFont: config.hebrewFont,
                fontSizePt: config.fontSizePt,
                backFontSizePt: config.backFontSizePt,
                headingScale: config.headingScale,
                lineHeight: config.lineHeight,
                letterSpacingEm: config.letterSpacingEm,
                auxFontScale: config.auxFontScale,
                textAlign: config.textAlign,
                showNikud: config.showNikud,
                emphasizeOpeningWords: config.emphasizeOpeningWords,
              }}
              isDoubleSided={isDoubleSided}
              onUpdate={(patch) => onUpdate(patch)}
              onAutoFit={onAutoFit}
              isAutoFitting={isAutoFitting}
              specimenHebrew="יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא · יְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ"
              showAuxScale={
                config.translationLanguages.length > 0 || config.showTransliteration
              }
            />

            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Curated Font Pairings</h3>
              <div className="grid grid-cols-1 gap-1.5">
                {FONT_PAIRING_PRESETS.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        hebrewFont: pair.primary,
                        secondaryHebrewFont: pair.secondary,
                        headingFont: pair.secondary,
                      })
                    }
                    className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-3 py-2 text-left text-xs hover:border-stone-400"
                  >
                    <span className="font-medium text-stone-900">{pair.label}</span>
                    <Sparkles className="h-3.5 w-3.5 text-stone-400" />
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">
                  Primary Hebrew Font
                </label>
                <select
                  value={config.hebrewFont}
                  onChange={(e) => onUpdate({ hebrewFont: e.target.value as HebrewFontId })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900"
                >
                  {HEBREW_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.hebrewName})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">
                  Heading Hebrew Font
                </label>
                <select
                  value={config.headingFont}
                  onChange={(e) => onUpdate({ headingFont: e.target.value as HebrewFontId })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900"
                >
                  {HEBREW_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.hebrewName})
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Alternate Paragraph Fonts</span>
                <input
                  type="checkbox"
                  checked={config.alternateParagraphFonts}
                  onChange={(e) => onUpdate({ alternateParagraphFonts: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
            </div>

            <div className="space-y-2 border-t border-stone-200 pt-3">
              <h3 className="text-xs font-semibold text-stone-700">Per-Section Font Overrides</h3>
              {SECTION_ITEMS.filter((s) => s.key !== 'legend').map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-stone-600">{item.label}</span>
                  <select
                    value={config.paragraphFonts[item.key as KaddishParagraphFontKey] ?? ''}
                    onChange={(e) => {
                      const next = { ...config.paragraphFonts };
                      if (!e.target.value) {
                        delete next[item.key as KaddishParagraphFontKey];
                      } else {
                        next[item.key as KaddishParagraphFontKey] = e.target.value as HebrewFontId;
                      }
                      onUpdate({ paragraphFonts: next });
                    }}
                    className="w-36 rounded border border-stone-300 bg-white px-2 py-1 text-[11px]"
                  >
                    <option value="">Default</option>
                    {HEBREW_FONTS.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'layout' && (
          <>
            <div className="space-y-3">
              <div>
                <h3 className="mb-1.5 text-xs font-semibold text-stone-700">Print Sides</h3>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSetPrintSides('single')}
                    className={`rounded-md border py-2 text-xs font-semibold ${
                      !isDoubleSided
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    1 Page (Single)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetPrintSides('double')}
                    className={`rounded-md border py-2 text-xs font-semibold ${
                      isDoubleSided
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    2 Pages (Duplex)
                  </button>
                </div>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-semibold text-stone-700">Columns</h3>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => onUpdate({ layoutMode: 'single' })}
                    className={`rounded-md border py-2 text-xs font-semibold ${
                      config.layoutMode === 'single'
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    Single Column
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate({ layoutMode: 'two_column' })}
                    className={`rounded-md border py-2 text-xs font-semibold ${
                      config.layoutMode === 'two_column'
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-700'
                    }`}
                  >
                    Two Columns
                  </button>
                </div>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-semibold text-stone-700">Sheet Orientation</h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['portrait', 'landscape'] as const).map((orient) => (
                    <button
                      key={orient}
                      type="button"
                      onClick={() => onUpdate({ orientation: orient })}
                      className={`rounded-md border py-2 text-xs font-semibold capitalize ${
                        config.orientation === orient
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700'
                      }`}
                    >
                      {orient}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-1.5 text-xs font-semibold text-stone-700">Page Margins</h3>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['narrow', 'standard', 'generous'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onUpdate({ marginSize: m })}
                      className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                        config.marginSize === m
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-white text-stone-700'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {config.cardMode === 'full_separate' && (
              <div className="space-y-2 border-t border-stone-200 pt-3">
                <h3 className="text-xs font-semibold text-stone-700">Front / Back Page Routing</h3>
                {SECTION_ITEMS.filter((s) => config.sections[s.key]).map((item) => {
                  const page = config.sectionPages[item.key];
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <span className="truncate font-medium text-stone-800">{item.label}</span>
                      <div className="flex rounded bg-stone-100 p-0.5">
                        <button
                          type="button"
                          onClick={() => onMoveSectionPage(item.key, 1)}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            page === 1 ? 'bg-stone-900 text-white' : 'text-stone-600'
                          }`}
                        >
                          Front
                        </button>
                        <button
                          type="button"
                          onClick={() => onMoveSectionPage(item.key, 2)}
                          className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                            page === 2 ? 'bg-stone-900 text-white' : 'text-stone-600'
                          }`}
                        >
                          Back
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              onClick={onTogglePreviewMode}
              className="flex w-full items-center justify-center gap-2 rounded-md border border-stone-300 bg-white py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{previewMode ? 'Exit Clean Preview (W)' : 'Clean Print Preview (W)'}</span>
            </button>
          </>
        )}

        {activeTab === 'paper' && (
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Archival Paper Stocks</h3>
              <div className="grid grid-cols-1 gap-2">
                {PAPER_STOCKS.map((stock) => (
                  <button
                    key={stock.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        colors: { ...config.colors, paperBg: stock.paperBg },
                        paperTexture: stock.texture,
                        paperTextureIntensity: stock.intensity,
                        paperVignette: stock.vignette,
                      })
                    }
                    className="flex items-center gap-3 rounded-md border border-stone-200 bg-white p-2.5 text-left hover:border-stone-400"
                  >
                    <span
                      className="h-8 w-8 shrink-0 rounded border border-stone-300"
                      style={{ backgroundColor: stock.paperBg }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-stone-900">{stock.name}</div>
                      <div className="truncate text-[11px] text-stone-500">{stock.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs text-stone-700">
                <span>Grain Intensity</span>
                <span className="font-mono-tabular">{config.paperTextureIntensity}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={config.paperTextureIntensity}
                onChange={(e) => onUpdate({ paperTextureIntensity: Number(e.target.value) })}
                className="w-full accent-stone-900"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
              <span>Soft Edge Vignette</span>
              <input
                type="checkbox"
                checked={config.paperVignette}
                onChange={(e) => onUpdate({ paperVignette: e.target.checked })}
                className="h-4 w-4 accent-stone-900"
              />
            </label>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="space-y-4">
            <div>
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Kaddish Themes</h3>
              <div className="space-y-1.5">
                {KADDISH_DESIGN_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyDesignPreset(preset)}
                    className={`flex w-full items-center gap-3 rounded-md border p-2.5 text-left transition-colors ${
                      config.presetId === preset.id
                        ? 'border-stone-900 bg-stone-100'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <div className="flex shrink-0 -space-x-1">
                      <span
                        className="h-5 w-5 rounded-full border border-stone-300"
                        style={{ backgroundColor: preset.colors.paperBg }}
                      />
                      <span
                        className="h-5 w-5 rounded-full border border-stone-300"
                        style={{ backgroundColor: preset.colors.headingColor }}
                      />
                      <span
                        className="h-5 w-5 rounded-full border border-stone-300"
                        style={{ backgroundColor: preset.colors.accentColor }}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-stone-900">{preset.name}</div>
                      <div className="truncate text-[11px] text-stone-500">{preset.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 border-t border-stone-200 pt-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">
                  Border Frame
                </label>
                <select
                  value={config.borderStyle}
                  onChange={(e) =>
                    onUpdate({ borderStyle: e.target.value as KaddishCardConfig['borderStyle'] })
                  }
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                >
                  {BORDER_OPTIONS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-stone-300 bg-white py-2 text-xs font-medium text-stone-700 hover:bg-stone-50">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Custom Border Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomBorderUpload}
                  className="hidden"
                />
              </label>

              <div>
                <label className="mb-1 block text-xs font-semibold text-stone-700">
                  Header Emblem
                </label>
                <select
                  value={config.emblemStyle}
                  onChange={(e) =>
                    onUpdate({ emblemStyle: e.target.value as KaddishCardConfig['emblemStyle'] })
                  }
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs"
                >
                  {EMBLEM_OPTIONS.map((em) => (
                    <option key={em.id} value={em.id}>
                      {em.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-200 pt-3">
              <h3 className="text-xs font-semibold text-stone-700">Ink &amp; Paper Colors</h3>
              {(
                [
                  ['paperBg', 'Paper Background'],
                  ['inkColor', 'Body Ink'],
                  ['headingColor', 'Headings Ink'],
                  ['accentColor', 'Border & Accents'],
                  ['mutedColor', 'Captions & Subtitles'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between text-xs">
                  <span className="text-stone-700">{label}</span>
                  <input
                    type="color"
                    value={config.colors[key]}
                    onChange={(e) => onUpdateColor(key, e.target.value)}
                    className="h-6 w-10 cursor-pointer rounded border border-stone-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
