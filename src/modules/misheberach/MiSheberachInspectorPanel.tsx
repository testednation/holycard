import React from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignRight,
  BookOpen,
  Layers,
  LayoutTemplate,
  Maximize2,
  Palette,
  RefreshCw,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { BorderCornerPreview } from '../../components/CardOrnaments';
import { NUSACH_META, NUSACH_ORDER } from '../../data/liturgy';
import {
  FONT_PAIRING_PRESETS,
  getFontFamily,
  HEBREW_FONTS,
  PAPER_STOCKS,
} from '../../data/presets';
import {
  BorderStyle,
  DesignPreset,
  DividerStyle,
  DivineNameFormat,
  EmblemStyle,
  HeaderStyle,
  HebrewFontId,
  LanguageMode,
  MarginSize,
  Orientation,
  PaperStockOption,
  PaperTexture,
  PrintSides,
  TextAlignMode,
} from '../../types/card';
import { MISHEBERACH_DESIGN_PRESETS } from './presets';
import {
  MiSheberachCardConfig,
  MiSheberachLayoutMode,
  MiSheberachOccasion,
  MiSheberachParagraphFontKey,
  MiSheberachSectionPageKey,
  MiSheberachSectionToggles,
  NamePlaceholderStyle,
} from './types';

export type MiSheberachInspectorTab = 'liturgy' | 'typography' | 'layout' | 'paper' | 'design';

interface MiSheberachInspectorPanelProps {
  activeTab: MiSheberachInspectorTab;
  onTabChange: (tab: MiSheberachInspectorTab) => void;
  config: MiSheberachCardConfig;
  onUpdate: (patch: Partial<MiSheberachCardConfig>) => void;
  onToggleSection: (key: keyof MiSheberachSectionToggles) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (key: MiSheberachSectionPageKey, page: 1 | 2) => void;
  onApplyDoubleSplit: (mode: 'singular_vs_plural' | 'men_vs_women') => void;
  onApplyPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof MiSheberachCardConfig['colors'], value: string) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
}

const TABS: {
  id: MiSheberachInspectorTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'liturgy', label: 'Liturgy', icon: BookOpen },
  { id: 'typography', label: 'Fonts', icon: Type },
  { id: 'layout', label: 'Layout', icon: LayoutTemplate },
  { id: 'paper', label: 'Paper', icon: Layers },
  { id: 'design', label: 'Design', icon: Palette },
];

const BORDER_OPTIONS: { id: BorderStyle; label: string }[] = [
  { id: 'jerusalem_arch', label: 'Jerusalem Arch' },
  { id: 'filigree', label: 'Illuminated Filigree' },
  { id: 'baroque_scroll', label: 'Baroque Ketubah' },
  { id: 'pomegranate_vine', label: 'Pomegranate Vine' },
  { id: 'sephardic_mosaic', label: 'Sephardic Mosaic' },
  { id: 'art_deco_gilded', label: 'Art Deco Sunburst' },
  { id: 'greek_meander', label: 'Classical Meander' },
  { id: 'braided_rope', label: 'Braided Rope' },
  { id: 'vilna_double', label: 'Vilna Double Rule' },
  { id: 'geometric', label: 'Geometric Lattice' },
  { id: 'hairline', label: 'Minimal Hairline' },
  { id: 'custom_upload', label: 'Custom SVG / PNG' },
  { id: 'none', label: 'Borderless' },
];

const EMBLEM_OPTIONS: { id: EmblemStyle; label: string }[] = [
  { id: 'keter', label: 'Keter Crown' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'goblet', label: 'Kiddush Goblet' },
  { id: 'candles', label: 'Shabbat Candles' },
  { id: 'none', label: 'None' },
];

const TEXTURE_OPTIONS: { id: PaperTexture; label: string }[] = [
  { id: 'laid', label: 'Laid Grain' },
  { id: 'cotton', label: 'Cotton Rag' },
  { id: 'vellum', label: 'Creamy Vellum' },
  { id: 'parchment', label: 'Parchment' },
  { id: 'linen', label: 'Woven Linen' },
  { id: 'matte', label: 'Bright Matte' },
];

const PARAGRAPH_FONT_ROWS: { key: MiSheberachParagraphFontKey; label: string }[] = [
  { key: 'man_singular', label: 'Man (Singular)' },
  { key: 'woman_singular', label: 'Woman (Singular)' },
  { key: 'men_plural', label: 'Men / Mixed (Plural)' },
  { key: 'women_plural', label: 'Women (Plural)' },
  { key: 'psalm_121', label: 'Psalm 121 (Refuah)' },
];

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <h3 className="text-xs font-semibold tracking-wider text-stone-800 uppercase">{title}</h3>
      {subtitle && <p className="mt-0.5 text-xs text-stone-500">{subtitle}</p>}
    </div>
  );
}

function ToggleRow({
  label,
  hebrewHint,
  checked,
  onChange,
  pageAssignment,
  onPageChange,
}: {
  label: string;
  hebrewHint?: string;
  checked: boolean;
  onChange: () => void;
  pageAssignment?: 1 | 2;
  onPageChange?: (page: 1 | 2) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2 py-1.5 text-sm text-stone-700 hover:text-stone-950">
      <button
        type="button"
        onClick={onChange}
        className="flex min-w-0 flex-1 items-baseline gap-2 truncate text-left"
      >
        <span className="truncate font-medium">{label}</span>
        {hebrewHint && (
          <span
            dir="rtl"
            className="shrink-0 text-xs text-stone-400"
            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
          >
            {hebrewHint}
          </span>
        )}
      </button>
      <div className="flex shrink-0 items-center gap-2">
        {pageAssignment && onPageChange && checked && (
          <div className="inline-flex items-center rounded bg-stone-200/75 p-0.5" role="group">
            <button
              type="button"
              onClick={() => onPageChange(1)}
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                pageAssignment === 1
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              Pg 1
            </button>
            <button
              type="button"
              onClick={() => onPageChange(2)}
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                pageAssignment === 2
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              Pg 2
            </button>
          </div>
        )}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={label}
          onClick={onChange}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-150 ${
            checked ? 'bg-stone-900' : 'bg-stone-300'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform duration-150 ${
              checked ? 'translate-x-4.5' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export const MiSheberachInspectorPanel: React.FC<MiSheberachInspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  onUpdate,
  onToggleSection,
  onSetPrintSides,
  onMoveSectionPage,
  onApplyDoubleSplit,
  onApplyPreset,
  onUpdateColor,
  onAutoFit,
  isAutoFitting,
}) => {
  const isDouble = config.printSides === 'double';

  const handleSetParagraphFont = (key: MiSheberachParagraphFontKey, value: string) => {
    const next = { ...(config.paragraphFonts ?? {}) };
    if (!value) {
      delete next[key];
    } else {
      next[key] = value as HebrewFontId;
    }
    onUpdate({ paragraphFonts: next });
  };

  const handleApplyEditorialMix = () => {
    onUpdate({
      alternateParagraphFonts: false,
      paragraphFonts: {
        man_singular: 'frank_ruhl',
        woman_singular: 'david_libre',
        men_plural: 'noto_serif_hebrew',
        women_plural: 'bona_nova',
        psalm_121: 'cardo',
      },
    });
  };

  const handleCustomBorderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdate({
          borderStyle: 'custom_upload',
          customBorderImage: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleApplyPaperStock = (stock: PaperStockOption) => {
    onUpdate({
      paperTexture: stock.texture,
      paperTextureIntensity: stock.intensity,
      paperVignette: stock.vignette,
      colors: {
        ...config.colors,
        paperBg: stock.paperBg,
      },
    });
  };

  return (
    <aside className="no-print flex h-full w-full flex-col border-r border-stone-200/90 bg-[#FBF9F5] lg:w-[356px] xl:w-[376px]">
      <div className="grid grid-cols-5 border-b border-stone-200/90 bg-[#F5F2EB] px-1 pt-1">
        {TABS.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center gap-1 rounded-t-md px-1 py-2 text-[11px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#FBF9F5] text-stone-950 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="studio-scroll flex-1 space-y-6 overflow-y-auto px-4 py-5">
        {activeTab === 'liturgy' && (
          <>
            {/* Nusach */}
            <div>
              <SectionHeading
                title="Nusach / Tradition"
                subtitle="Authentic Ashkenaz, Chabad, Sephardi, Sefard, or Yemenite wording"
              />
              <div className="grid grid-cols-2 gap-1.5">
                {NUSACH_ORDER.map((n) => {
                  const meta = NUSACH_META[n];
                  const active = config.nusach === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => onUpdate({ nusach: n })}
                      className={`flex flex-col rounded-md border px-2.5 py-2 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-stone-50'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                      }`}
                    >
                      <span className="text-xs font-semibold">{meta.shortLabel}</span>
                      <span
                        dir="rtl"
                        className={`text-[11px] ${active ? 'text-stone-300' : 'text-stone-400'}`}
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {meta.hebrewLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Occasion */}
            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading
                title="Shabbat / Yom Tov Addition"
                subtitle="Controls the Shabbat & Yom Tov healing insertion phrase"
              />
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['all_occasions', 'All Occasions (Cues)'],
                    ['shabbat', 'Shabbat Only'],
                    ['yom_tov', 'Yom Tov Only'],
                    ['weekday', 'Weekday (Mon/Thu)'],
                  ] as [MiSheberachOccasion, string][]
                ).map(([occ, label]) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => onUpdate({ occasion: occ })}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      config.occasion === occ
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Included Grammatical Forms */}
            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading
                title="Included Forms (Men / Women / Plural)"
                subtitle="Toggle each grammatical version and assign to Page 1 or Page 2"
              />
              <div className="divide-y divide-stone-200/60">
                <ToggleRow
                  label="Man (Singular)"
                  hebrewHint="לחולה"
                  checked={config.sections.manSingular}
                  onChange={() => onToggleSection('manSingular')}
                  pageAssignment={config.sectionPages.manSingular}
                  onPageChange={(p) => onMoveSectionPage('manSingular', p)}
                />
                <ToggleRow
                  label="Woman (Singular)"
                  hebrewHint="לחולה (אשה)"
                  checked={config.sections.womanSingular}
                  onChange={() => onToggleSection('womanSingular')}
                  pageAssignment={config.sectionPages.womanSingular}
                  onPageChange={(p) => onMoveSectionPage('womanSingular', p)}
                />
                <ToggleRow
                  label="Men / Mixed Group (Plural)"
                  hebrewHint="לחולים"
                  checked={config.sections.menPlural}
                  onChange={() => onToggleSection('menPlural')}
                  pageAssignment={config.sectionPages.menPlural}
                  onPageChange={(p) => onMoveSectionPage('menPlural', p)}
                />
                <ToggleRow
                  label="Women (Plural)"
                  hebrewHint="לחולות"
                  checked={config.sections.womenPlural}
                  onChange={() => onToggleSection('womenPlural')}
                  pageAssignment={config.sectionPages.womenPlural}
                  onPageChange={(p) => onMoveSectionPage('womenPlural', p)}
                />
                <ToggleRow
                  label="Psalm 121 (Refuah)"
                  hebrewHint="שיר למעלות"
                  checked={config.sections.psalm121}
                  onChange={() => onToggleSection('psalm121')}
                  pageAssignment={config.sectionPages.psalm121}
                  onPageChange={(p) => onMoveSectionPage('psalm121', p)}
                />
              </div>
            </div>

            {/* Name Slot Format */}
            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading
                title="Name Slot Format"
                subtitle="Reusable Bimah card placeholders or custom Hebrew names"
              />
              <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                {(
                  [
                    ['ploni', 'Ploni'],
                    ['blanks', 'Write-In'],
                    ['custom', 'Custom'],
                  ] as [NamePlaceholderStyle, string][]
                ).map(([st, label]) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onUpdate({ nameStyle: st })}
                    className={`rounded py-1.5 text-xs font-medium transition-colors ${
                      config.nameStyle === st
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {config.nameStyle === 'custom' && (
                <div className="mt-3 space-y-2">
                  <input
                    type="text"
                    dir="rtl"
                    value={config.customNames.man}
                    onChange={(e) =>
                      onUpdate({
                        customNames: { ...config.customNames, man: e.target.value },
                      })
                    }
                    placeholder="שם החולה (איש) — לדוגמה: דוד בן שרה"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={config.customNames.woman}
                    onChange={(e) =>
                      onUpdate({
                        customNames: { ...config.customNames, woman: e.target.value },
                      })
                    }
                    placeholder="שם החולה (אישה) — לדוגמה: רחל בת לאה"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={config.customNames.menPlural}
                    onChange={(e) =>
                      onUpdate({
                        customNames: { ...config.customNames, menPlural: e.target.value },
                      })
                    }
                    placeholder="שמות החולים (רבים)"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={config.customNames.womenPlural}
                    onChange={(e) =>
                      onUpdate({
                        customNames: { ...config.customNames, womenPlural: e.target.value },
                      })
                    }
                    placeholder="שמות החולות (רבות)"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Options */}
            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading title="Liturgical Options & Visual Aids" />
              <div className="divide-y divide-stone-200/60">
                <ToggleRow
                  label="Color-Coded Sections"
                  hebrewHint="הפרדת צבע"
                  checked={config.colorCodeSections}
                  onChange={() => onUpdate({ colorCodeSections: !config.colorCodeSections })}
                />
                <ToggleRow
                  label="Grammar Quick-Guide Strip"
                  hebrewHint="סימני דקדוק"
                  checked={config.showGrammarGuide}
                  onChange={() => onUpdate({ showGrammarGuide: !config.showGrammarGuide })}
                />
                <ToggleRow
                  label="Include Matriarchs (Sarah…)"
                  hebrewHint="ואמותינו"
                  checked={config.includeMatriarchs}
                  onChange={() => onUpdate({ includeMatriarchs: !config.includeMatriarchs })}
                />
                <ToggleRow
                  label="Include Tzedakah Pledge"
                  hebrewHint="בעבור שיתנו צדקה"
                  checked={config.includeTzedakah}
                  onChange={() => onUpdate({ includeTzedakah: !config.includeTzedakah })}
                />
                <ToggleRow
                  label="Top Corner B”H / BS”D"
                  hebrewHint={config.nusach === 'chabad_ari' ? 'ב״ה' : 'בס״ד'}
                  checked={config.showBsd}
                  onChange={() => onUpdate({ showBsd: !config.showBsd })}
                />
              </div>
            </div>

            {/* Language & Divine Name */}
            <div className="border-t border-stone-200/80 pt-5 space-y-4">
              <div>
                <SectionHeading title="Language Display" />
                <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['hebrew_only', 'Hebrew'],
                      ['hebrew_titles', '+ Titles'],
                      ['hebrew_english', '+ English'],
                    ] as [LanguageMode, string][]
                  ).map(([mode, label]) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => onUpdate({ languageMode: mode })}
                      className={`rounded py-1.5 text-xs font-medium transition-colors ${
                        config.languageMode === mode
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading title="Divine Name Print Format" />
                <div className="grid grid-cols-2 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['double_yud', 'Double Yud (יְיָ)'],
                      ['heh', 'Abbreviated (ה׳)'],
                    ] as [DivineNameFormat, string][]
                  ).map(([fmtKey, label]) => (
                    <button
                      key={fmtKey}
                      type="button"
                      onClick={() => onUpdate({ divineName: fmtKey })}
                      className={`rounded py-1.5 text-xs font-medium transition-colors ${
                        config.divineName === fmtKey
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">
                    Custom Header Title (optional)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={config.customHeaderTitle}
                    onChange={(e) => onUpdate({ customHeaderTitle: e.target.value })}
                    placeholder="e.g., מִי שֶׁבֵּרַךְ לַחוֹלִים · בֵּית הַכְּנֶסֶת"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">
                    Dedication / Synagogue Footer (optional)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={config.dedicationText}
                    onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                    placeholder="e.g., לרפואה שלמה לכל חולי עמך ישראל"
                    className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'typography' && (
          <>
            <div>
              <SectionHeading title="Curated Font Pairings" />
              <div className="grid grid-cols-2 gap-1.5">
                {FONT_PAIRING_PRESETS.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        hebrewFont: pair.primary,
                        secondaryHebrewFont: pair.secondary,
                        alternateParagraphFonts: true,
                      })
                    }
                    className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                  >
                    {pair.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200/80 pt-5 space-y-3">
              <SectionHeading title="Primary & Heading Typefaces" />
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Primary Hebrew Font
                </label>
                <select
                  value={config.hebrewFont}
                  onChange={(e) => onUpdate({ hebrewFont: e.target.value as HebrewFontId })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800 focus:border-stone-900 focus:outline-none"
                >
                  {HEBREW_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.hebrewName}) · {f.category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Heading Font
                </label>
                <select
                  value={config.headingFont}
                  onChange={(e) => onUpdate({ headingFont: e.target.value as HebrewFontId })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-800 focus:border-stone-900 focus:outline-none"
                >
                  {HEBREW_FONTS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.hebrewName})
                    </option>
                  ))}
                </select>
              </div>
              <ToggleRow
                label="Alternate Section Fonts"
                checked={config.alternateParagraphFonts}
                onChange={() =>
                  onUpdate({ alternateParagraphFonts: !config.alternateParagraphFonts })
                }
              />
            </div>

            <div className="border-t border-stone-200/80 pt-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <SectionHeading title="Per-Section Fonts" />
                <div className="mb-3 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handleApplyEditorialMix}
                    className="rounded border border-stone-300 bg-white px-2 py-0.5 text-[10px] font-semibold text-stone-700 hover:border-stone-500"
                  >
                    Editorial Mix
                  </button>
                  {Object.keys(config.paragraphFonts ?? {}).length > 0 && (
                    <button
                      type="button"
                      onClick={() => onUpdate({ paragraphFonts: {} })}
                      className="rounded border border-stone-200 px-1.5 py-0.5 text-[10px] text-stone-500 hover:text-stone-900"
                      title="Clear per-section fonts"
                    >
                      <RefreshCw className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                {PARAGRAPH_FONT_ROWS.map((row) => (
                  <div key={row.key} className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-stone-700">{row.label}</span>
                    <select
                      value={config.paragraphFonts?.[row.key] ?? ''}
                      onChange={(e) => handleSetParagraphFont(row.key, e.target.value)}
                      className="w-36 shrink-0 rounded border border-stone-300 bg-white px-2 py-1 text-[11px] text-stone-800"
                      style={
                        config.paragraphFonts?.[row.key]
                          ? { fontFamily: getFontFamily(config.paragraphFonts[row.key]!) }
                          : undefined
                      }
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
            </div>

            <div className="border-t border-stone-200/80 pt-5 space-y-4">
              <SectionHeading title="Size, Leading & Tracking" />
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">
                    {isDouble ? 'Front Side Font Size' : 'Body Font Size'}
                  </span>
                  <span className="font-mono-tabular text-stone-500">
                    {config.fontSizePt.toFixed(1)} pt
                  </span>
                </div>
                <input
                  type="range"
                  min={7.0}
                  max={20}
                  step={0.2}
                  value={config.fontSizePt}
                  onChange={(e) => onUpdate({ fontSizePt: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              {isDouble && (
                <div>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-medium text-stone-700">Back Side Font Size</span>
                    <span className="font-mono-tabular text-stone-500">
                      {config.backFontSizePt.toFixed(1)} pt
                    </span>
                  </div>
                  <input
                    type="range"
                    min={7.0}
                    max={20}
                    step={0.2}
                    value={config.backFontSizePt}
                    onChange={(e) => onUpdate({ backFontSizePt: Number(e.target.value) })}
                    className="w-full accent-stone-900"
                  />
                </div>
              )}

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Heading Scale</span>
                  <span className="font-mono-tabular text-stone-500">
                    {Math.round(config.headingScale * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.8}
                  max={1.4}
                  step={0.05}
                  value={config.headingScale}
                  onChange={(e) => onUpdate({ headingScale: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Line Leading</span>
                  <span className="font-mono-tabular text-stone-500">
                    {config.lineHeight.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1.15}
                  max={1.85}
                  step={0.02}
                  value={config.lineHeight}
                  onChange={(e) => onUpdate({ lineHeight: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Letter Tracking</span>
                  <span className="font-mono-tabular text-stone-500">
                    {config.letterSpacingEm >= 0 ? '+' : ''}
                    {config.letterSpacingEm.toFixed(3)} em
                  </span>
                </div>
                <input
                  type="range"
                  min={-0.02}
                  max={0.08}
                  step={0.005}
                  value={config.letterSpacingEm}
                  onChange={(e) => onUpdate({ letterSpacingEm: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              <div className="divide-y divide-stone-200/60">
                <ToggleRow
                  label="Show Vowel Marks (Nikud)"
                  hebrewHint="נִקּוּד"
                  checked={config.showNikud}
                  onChange={() => onUpdate({ showNikud: !config.showNikud })}
                />
                <ToggleRow
                  label="Emphasize Opening Words"
                  checked={config.emphasizeOpeningWords}
                  onChange={() =>
                    onUpdate({ emphasizeOpeningWords: !config.emphasizeOpeningWords })
                  }
                />
              </div>

              <div>
                <span className="mb-1.5 block text-xs font-medium text-stone-600">
                  Text Alignment
                </span>
                <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['right', 'Right', AlignRight],
                      ['justify', 'Justify', AlignJustify],
                      ['center', 'Center', AlignCenter],
                    ] as [TextAlignMode, string, React.ComponentType<{ className?: string }>][]
                  ).map(([align, label, Icon]) => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => onUpdate({ textAlign: align })}
                      className={`flex items-center justify-center gap-1 rounded py-1.5 text-xs font-medium ${
                        config.textAlign === align
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'layout' && (
          <>
            <div>
              <SectionHeading
                title="Pages & Duplex Layout"
                subtitle="Fit all 4 forms on 1 sheet or split across a 2-sided Bimah card"
              />
              <div className="grid grid-cols-2 gap-1 rounded-md bg-stone-200/70 p-0.5">
                <button
                  type="button"
                  onClick={() => onSetPrintSides('single')}
                  className={`rounded py-1.5 text-xs font-medium ${
                    !isDouble ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-600'
                  }`}
                >
                  1 Page (Single)
                </button>
                <button
                  type="button"
                  onClick={() => onSetPrintSides('double')}
                  className={`rounded py-1.5 text-xs font-medium ${
                    isDouble ? 'bg-white text-stone-950 shadow-xs' : 'text-stone-600'
                  }`}
                >
                  2 Pages (Duplex)
                </button>
              </div>

              <div className="mt-3 space-y-1.5">
                <span className="block text-[11px] font-medium text-stone-500">
                  Quick 2-Page Bimah Splits
                </span>
                <button
                  type="button"
                  onClick={() => onApplyDoubleSplit('singular_vs_plural')}
                  className="w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-left text-xs transition-colors hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">Singular Front · Plural Back</div>
                  <div className="text-[11px] text-stone-500">
                    Pg 1: Man &amp; Woman · Pg 2: Men/Mixed Plural &amp; Women Plural
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onApplyDoubleSplit('men_vs_women')}
                  className="w-full rounded-md border border-stone-200 bg-white px-3 py-2 text-left text-xs transition-colors hover:border-stone-400"
                >
                  <div className="font-semibold text-stone-900">Men Front · Women Back</div>
                  <div className="text-[11px] text-stone-500">
                    Pg 1: Man &amp; Men/Mixed Plural · Pg 2: Woman &amp; Women Plural
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={onAutoFit}
                disabled={isAutoFitting}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-md bg-stone-900 px-3 py-2 text-xs font-semibold text-stone-50 transition-colors hover:bg-stone-800 disabled:opacity-60"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>
                  {isAutoFitting
                    ? 'Auto-Fitting Sheet…'
                    : isDouble
                    ? 'Auto-Fit Both Sides'
                    : 'Auto-Fit to 1 Letter Sheet'}
                </span>
              </button>
            </div>

            <div className="border-t border-stone-200/80 pt-5 space-y-4">
              <div>
                <SectionHeading title="Orientation" />
                <div className="grid grid-cols-2 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['portrait', 'Portrait (8.5 × 11")'],
                      ['landscape', 'Landscape (11 × 8.5")'],
                    ] as [Orientation, string][]
                  ).map(([ori, label]) => (
                    <button
                      key={ori}
                      type="button"
                      onClick={() => onUpdate({ orientation: ori })}
                      className={`rounded py-1.5 text-xs font-medium ${
                        config.orientation === ori
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading title="Panel Arrangement" />
                <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['grid_2x2', '2×2 Grid'],
                      ['single', 'Stacked'],
                      ['two_column', '2 Columns'],
                    ] as [MiSheberachLayoutMode, string][]
                  ).map(([lm, label]) => (
                    <button
                      key={lm}
                      type="button"
                      onClick={() => onUpdate({ layoutMode: lm })}
                      className={`rounded py-1.5 text-xs font-medium ${
                        config.layoutMode === lm
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading title="Page Margins" />
                <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                  {(
                    [
                      ['narrow', 'Narrow'],
                      ['standard', 'Standard'],
                      ['generous', 'Generous'],
                    ] as [MarginSize, string][]
                  ).map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onUpdate({ marginSize: m })}
                      className={`rounded py-1.5 text-xs font-medium ${
                        config.marginSize === m
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading title="Header & Divider Style" />
                <div className="space-y-2">
                  <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
                    {(
                      [
                        ['medallion', 'Medallion'],
                        ['archival', 'Archival'],
                        ['minimal', 'Minimal'],
                      ] as [HeaderStyle, string][]
                    ).map(([hs, label]) => (
                      <button
                        key={hs}
                        type="button"
                        onClick={() => onUpdate({ headerStyle: hs })}
                        className={`rounded py-1.5 text-xs font-medium ${
                          config.headerStyle === hs
                            ? 'bg-white text-stone-950 shadow-xs'
                            : 'text-stone-600'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-1 rounded-md bg-stone-200/70 p-0.5">
                    {(
                      [
                        ['ornamental', 'Floral'],
                        ['diamond', 'Diamond'],
                        ['hairline', 'Rule'],
                        ['none', 'None'],
                      ] as [DividerStyle, string][]
                    ).map(([ds, label]) => (
                      <button
                        key={ds}
                        type="button"
                        onClick={() => onUpdate({ dividerStyle: ds })}
                        className={`rounded py-1.5 text-[11px] font-medium ${
                          config.dividerStyle === ds
                            ? 'bg-white text-stone-950 shadow-xs'
                            : 'text-stone-600'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'paper' && (
          <>
            <div>
              <SectionHeading title="Fine-Press Paper Stocks" />
              <div className="grid grid-cols-2 gap-2">
                {PAPER_STOCKS.map((stock) => {
                  const active =
                    config.paperTexture === stock.texture &&
                    config.colors.paperBg.toLowerCase() === stock.paperBg.toLowerCase();
                  return (
                    <button
                      key={stock.id}
                      type="button"
                      onClick={() => handleApplyPaperStock(stock)}
                      className={`flex flex-col rounded-md border p-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white ring-1 ring-stone-900'
                          : 'border-stone-200 bg-white hover:border-stone-400'
                      }`}
                    >
                      <div
                        className="mb-2 h-8 w-full rounded border border-stone-200/80"
                        style={{ backgroundColor: stock.paperBg }}
                      />
                      <span className="text-xs font-semibold text-stone-900">{stock.name}</span>
                      <span className="text-[10px] text-stone-500">{stock.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-stone-200/80 pt-5 space-y-4">
              <SectionHeading title="Surface Texture & Vignette" />
              <div className="grid grid-cols-2 gap-1.5">
                {TEXTURE_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onUpdate({ paperTexture: t.id })}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium ${
                      config.paperTexture === t.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Grain Intensity</span>
                  <span className="font-mono-tabular text-stone-500">
                    {config.paperTextureIntensity}%
                  </span>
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
              <ToggleRow
                label="Soft Archival Edge Vignette"
                checked={config.paperVignette}
                onChange={() => onUpdate({ paperVignette: !config.paperVignette })}
              />
            </div>
          </>
        )}

        {activeTab === 'design' && (
          <>
            <div>
              <SectionHeading title="Bimah & Sanctuary Themes" />
              <div className="grid grid-cols-2 gap-2">
                {MISHEBERACH_DESIGN_PRESETS.map((preset) => {
                  const active = config.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className={`flex flex-col rounded-md border p-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white ring-1 ring-stone-900'
                          : 'border-stone-200 bg-white hover:border-stone-400'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center gap-1">
                        {[
                          preset.colors.paperBg,
                          preset.colors.headingColor,
                          preset.colors.accentColor,
                        ].map((c, idx) => (
                          <span
                            key={idx}
                            className="h-3.5 w-3.5 rounded-full border border-stone-300"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-stone-900">{preset.name}</span>
                      <span className="text-[10px] leading-snug text-stone-500">
                        {preset.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-stone-200/80 pt-5 space-y-3">
              <SectionHeading title="Decorative Border Frame" />
              <div className="grid grid-cols-2 gap-1.5">
                {BORDER_OPTIONS.map((opt) => {
                  const active = config.borderStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onUpdate({ borderStyle: opt.id })}
                      className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left text-xs transition-colors ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-stone-50'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <BorderCornerPreview
                        style={opt.id}
                        color={active ? '#F5EFE2' : config.colors.accentColor}
                      />
                      <span className="truncate font-medium">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {config.borderStyle === 'custom_upload' && (
                <div className="rounded-md border border-stone-200 bg-white p-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-stone-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-stone-800">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Upload SVG / PNG Frame</span>
                      <input
                        type="file"
                        accept="image/svg+xml,image/png,image/webp"
                        onChange={handleCustomBorderUpload}
                        className="hidden"
                      />
                    </label>
                    {config.customBorderImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({ customBorderImage: undefined, borderStyle: 'jerusalem_arch' })
                        }
                        className="rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                        title="Remove uploaded frame"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Border Weight</span>
                  <span className="font-mono-tabular text-stone-500">
                    {config.borderSize.toFixed(2)}×
                  </span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={2.0}
                  step={0.05}
                  value={config.borderSize}
                  onChange={(e) => onUpdate({ borderSize: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium text-stone-700">Border Margin Inset</span>
                  <span className="font-mono-tabular text-stone-500">{config.borderInset} px</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={40}
                  step={2}
                  value={config.borderInset}
                  onChange={(e) => onUpdate({ borderInset: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>
            </div>

            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading title="Header Emblem" />
              <div className="grid grid-cols-2 gap-1.5">
                {EMBLEM_OPTIONS.map((emb) => (
                  <button
                    key={emb.id}
                    type="button"
                    onClick={() => onUpdate({ emblemStyle: emb.id })}
                    className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      config.emblemStyle === emb.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    {emb.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200/80 pt-5">
              <SectionHeading title="Custom Palette" />
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ['paperBg', 'Paper'],
                    ['inkColor', 'Body Ink'],
                    ['headingColor', 'Headings'],
                    ['accentColor', 'Border / Accent'],
                    ['mutedColor', 'Subtitles'],
                  ] as [keyof MiSheberachCardConfig['colors'], string][]
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                  >
                    <span>{label}</span>
                    <input
                      type="color"
                      value={config.colors[key]}
                      onChange={(e) => onUpdateColor(key, e.target.value)}
                      className="h-5 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
