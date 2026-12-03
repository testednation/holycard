import React from 'react';
import {
  BookOpen,
  Layers,
  LayoutTemplate,
  Palette,
  RefreshCw,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { BorderCornerPreview } from '../../components/CardOrnaments';
import { ModuleLanguageControls } from '../../components/ModuleLanguageControls';
import { TypographyMetricsPanel } from '../../components/TypographyMetricsPanel';
import { AppLanguage, TranslationLanguage, UI_STRINGS } from '../../data/languages';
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
  MarginSize,
  Orientation,
  PaperStockOption,
  PaperTexture,
  PrintSides,
} from '../../types/card';
import { CHUPPAH_DESIGN_PRESETS } from './presets';
import {
  ChuppahCardConfig,
  ChuppahLayoutMode,
  ChuppahParagraphFontKey,
  ChuppahSectionPageKey,
  ChuppahSectionToggles,
} from './types';

export type ChuppahInspectorTab = 'liturgy' | 'typography' | 'layout' | 'paper' | 'design';

interface ChuppahInspectorPanelProps {
  activeTab: ChuppahInspectorTab;
  onTabChange: (tab: ChuppahInspectorTab) => void;
  config: ChuppahCardConfig;
  onUpdate: (patch: Partial<ChuppahCardConfig>) => void;
  onToggleSection: (key: keyof ChuppahSectionToggles) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (key: ChuppahSectionPageKey, page: 1 | 2) => void;
  onApplyDoubleSplit: (mode: 'erusin_vs_sheva' | 'ceremony_vs_closing') => void;
  onApplyPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof ChuppahCardConfig['colors'], value: string) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  uiLang?: AppLanguage;
}

const TABS: {
  id: ChuppahInspectorTab;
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
  { id: 'baroque_scroll', label: 'Baroque Ketubah' },
  { id: 'jerusalem_arch', label: 'Jerusalem Arch' },
  { id: 'pomegranate_vine', label: 'Pomegranate Vine' },
  { id: 'filigree', label: 'Illuminated Filigree' },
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
  { id: 'goblet', label: 'Kiddush Goblet' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'candles', label: 'Candles' },
  { id: 'none', label: 'None' },
];

const TEXTURE_OPTIONS: { id: PaperTexture; label: string }[] = [
  { id: 'cotton', label: 'Cotton Rag' },
  { id: 'laid', label: 'Laid Grain' },
  { id: 'vellum', label: 'Creamy Vellum' },
  { id: 'parchment', label: 'Parchment' },
  { id: 'linen', label: 'Woven Linen' },
  { id: 'matte', label: 'Bright Matte' },
];

const PARAGRAPH_FONT_ROWS: { key: ChuppahParagraphFontKey; label: string }[] = [
  { key: 'welcome_hymn', label: 'Mi Adir & Welcome' },
  { key: 'erusin', label: 'Erusin & Ring Formula' },
  { key: 'ketubah_cue', label: 'Ketubah Reading Cue' },
  { key: 'sheva_brachot', label: 'Sheva Brachot' },
  { key: 'breaking_glass', label: 'Im Eshkachech & Glass' },
  { key: 'closing_blessing', label: 'Closing Blessing' },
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

export const ChuppahInspectorPanel: React.FC<ChuppahInspectorPanelProps> = ({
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
  uiLang = 'en',
}) => {
  const ui = UI_STRINGS[uiLang];
  const isDouble = config.printSides === 'double';

  const handleToggleTranslationLang = (lang: TranslationLanguage) => {
    const current = config.translationLanguages ?? [];
    const exists = current.includes(lang);
    const next = exists ? current.filter((l) => l !== lang) : [...current, lang];
    onUpdate({
      translationLanguages: next,
      languageMode: next.length > 0 ? 'hebrew_english' : 'hebrew_titles',
    });
  };

  const tabLabels: Record<ChuppahInspectorTab, string> = {
    liturgy: ui.tabLiturgy,
    typography: ui.tabFonts,
    layout: ui.tabLayout,
    paper: ui.tabPaper,
    design: ui.tabDesign,
  };

  const handleBorderUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const applyPaperStock = (stock: PaperStockOption) => {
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
    <aside className="no-print flex h-full w-full flex-col border-r border-stone-200/90 bg-[#FBF9F5] lg:w-[368px] lg:shrink-0">
      {/* 5-Tab Bar */}
      <div className="grid grid-cols-5 border-b border-stone-200 bg-[#F5F1E9] px-1.5 pt-2">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-t-md border-b-2 py-2 text-[11px] font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-stone-900 bg-[#FBF9F5] text-stone-950'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{tabLabels[tab.id]}</span>
            </button>
          );
        })}
      </div>

      {/* Panel Body */}
      <div className="studio-scroll flex-1 overflow-y-auto px-5 py-5">
        {activeTab === 'liturgy' && (
          <div className="space-y-6">
            {/* Nusach */}
            <div>
              <SectionHeading
                title="Nusach & Tradition"
                subtitle="Authentically adapts Chuppah blessings and wording"
              />
              <div className="grid grid-cols-2 gap-2">
                {NUSACH_ORDER.map((n) => {
                  const meta = NUSACH_META[n];
                  const selected = config.nusach === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => onUpdate({ nusach: n })}
                      className={`rounded-lg border px-3 py-2 text-left transition-all ${
                        selected
                          ? 'border-stone-900 bg-stone-900 text-stone-50 shadow-xs'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                      }`}
                    >
                      <div className="text-xs font-semibold">{meta.shortLabel}</div>
                      <div
                        dir="rtl"
                        className={`mt-0.5 text-xs ${
                          selected ? 'text-stone-300' : 'text-stone-500'
                        }`}
                        style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                      >
                        {meta.hebrewLabel}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chatan & Kallah Personalization */}
            <div className="border-t border-stone-200 pt-5">
              <SectionHeading
                title="Chatan & Kallah Details"
                subtitle="Optional couple names & date printed on the ceremony card"
              />
              <div className="space-y-2 rounded-lg border border-stone-200 bg-white p-3">
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-stone-600">
                    Groom (Chatan)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={config.couple.groomName}
                    onChange={(e) =>
                      onUpdate({ couple: { ...config.couple, groomName: e.target.value } })
                    }
                    placeholder="דָּוִד בֶּן אַבְרָהָם / David"
                    className="w-full rounded border border-stone-300 bg-stone-50/50 px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-stone-600">
                    Bride (Kallah)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={config.couple.brideName}
                    onChange={(e) =>
                      onUpdate({ couple: { ...config.couple, brideName: e.target.value } })
                    }
                    placeholder="רָחֵל בַּת יַעֲקֹב / Rachel"
                    className="w-full rounded border border-stone-300 bg-stone-50/50 px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-medium text-stone-600">
                    Wedding Date / Venue (Optional)
                  </label>
                  <input
                    type="text"
                    dir="auto"
                    value={config.couple.weddingDate}
                    onChange={(e) =>
                      onUpdate({ couple: { ...config.couple, weddingDate: e.target.value } })
                    }
                    placeholder="כ״ב כִּסְלֵו תשפ״ז · December 2, 2026"
                    className="w-full rounded border border-stone-300 bg-stone-50/50 px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Languages & Transliteration */}
            <div className="border-t border-stone-200 pt-5">
              <ModuleLanguageControls
                languageMode={config.languageMode}
                translationLanguages={config.translationLanguages ?? []}
                showTransliteration={Boolean(config.showTransliteration)}
                transliterationStyle={config.transliterationStyle ?? 'sephardi'}
                onChangeLanguageMode={(mode) => onUpdate({ languageMode: mode })}
                onToggleTranslationLanguage={handleToggleTranslationLang}
                onToggleTransliteration={() =>
                  onUpdate({ showTransliteration: !config.showTransliteration })
                }
                onChangeTransliterationStyle={(style) =>
                  onUpdate({ transliterationStyle: style })
                }
              />
            </div>

            {/* Ceremony Sections */}
            <div className="border-t border-stone-200 pt-5">
              <SectionHeading
                title="Chuppah Ceremony Sections"
                subtitle="Toggle parts & assign Front/Back in 2-Page mode"
              />
              <div className="divide-y divide-stone-100 rounded-lg border border-stone-200 bg-white px-3 py-1">
                <ToggleRow
                  label="Welcome & Mi Adir"
                  hebrewHint="מִי אַדִּיר"
                  checked={config.sections.welcomeHymn}
                  onChange={() => onToggleSection('welcomeHymn')}
                  pageAssignment={isDouble ? config.sectionPages.welcomeHymn : undefined}
                  onPageChange={(pg) => onMoveSectionPage('welcomeHymn', pg)}
                />
                <ToggleRow
                  label="Erusin & Ring Formula"
                  hebrewHint="אֵרוּסִין וְקִדּוּשִׁין"
                  checked={config.sections.erusin}
                  onChange={() => onToggleSection('erusin')}
                  pageAssignment={isDouble ? config.sectionPages.erusin : undefined}
                  onPageChange={(pg) => onMoveSectionPage('erusin', pg)}
                />
                <ToggleRow
                  label="Ketubah Reading Cue"
                  hebrewHint="קְרִיאַת הַכְּתֻבָּה"
                  checked={config.sections.ketubahCue}
                  onChange={() => onToggleSection('ketubahCue')}
                  pageAssignment={isDouble ? config.sectionPages.ketubahCue : undefined}
                  onPageChange={(pg) => onMoveSectionPage('ketubahCue', pg)}
                />
                <ToggleRow
                  label="Sheva Brachot (7 Blessings)"
                  hebrewHint="שֶׁבַע בְּרָכוֹת"
                  checked={config.sections.shevaBrachot}
                  onChange={() => onToggleSection('shevaBrachot')}
                  pageAssignment={isDouble ? config.sectionPages.shevaBrachot : undefined}
                  onPageChange={(pg) => onMoveSectionPage('shevaBrachot', pg)}
                />
                <ToggleRow
                  label="Jerusalem & Breaking Glass"
                  hebrewHint="אִם אֶשְׁכָּחֵךְ"
                  checked={config.sections.breakingGlass}
                  onChange={() => onToggleSection('breakingGlass')}
                  pageAssignment={isDouble ? config.sectionPages.breakingGlass : undefined}
                  onPageChange={(pg) => onMoveSectionPage('breakingGlass', pg)}
                />
                <ToggleRow
                  label="Closing Guest Blessing"
                  hebrewHint="מַזָּל טוֹב"
                  checked={config.sections.closingBlessing}
                  onChange={() => onToggleSection('closingBlessing')}
                  pageAssignment={isDouble ? config.sectionPages.closingBlessing : undefined}
                  onPageChange={(pg) => onMoveSectionPage('closingBlessing', pg)}
                />
              </div>

              <div className="mt-3 space-y-1 rounded-lg border border-stone-200 bg-white px-3 py-1.5">
                <ToggleRow
                  label="Number Sheva Brachot (א׳–ז׳)"
                  checked={config.numberShevaBrachot}
                  onChange={() => onUpdate({ numberShevaBrachot: !config.numberShevaBrachot })}
                />
                <ToggleRow
                  label="Color-Code Ceremony Zones"
                  checked={config.colorCodeSections}
                  onChange={() => onUpdate({ colorCodeSections: !config.colorCodeSections })}
                />
                <ToggleRow
                  label="Show BS״D / B״H Corner"
                  hebrewHint={config.nusach === 'chabad_ari' ? 'ב״ה' : 'בס״ד'}
                  checked={config.showBsd}
                  onChange={() => onUpdate({ showBsd: !config.showBsd })}
                />
              </div>
            </div>

            {/* Divine Name */}
            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Divine Name Display" />
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'double_yud', label: 'Double Yud', sample: 'יְיָ' },
                    { id: 'heh', label: 'Heh Abbreviation', sample: 'ה׳' },
                  ] as { id: DivineNameFormat; label: string; sample: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ divineName: opt.id })}
                    className={`flex items-center justify-between rounded-md border px-3 py-2 text-xs font-medium ${
                      config.divineName === opt.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      dir="rtl"
                      className="text-sm font-bold"
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    >
                      {opt.sample}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Header & Dedication */}
            <div className="space-y-3 border-t border-stone-200 pt-5">
              <SectionHeading title="Header & Dedication" />
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700">
                  Custom Card Title (Optional)
                </label>
                <input
                  type="text"
                  dir="auto"
                  value={config.customHeaderTitle}
                  onChange={(e) => onUpdate({ customHeaderTitle: e.target.value })}
                  placeholder="סֵדֶר חֻפָּה וְקִדּוּשִׁין"
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700">
                  Footer Dedication / Mazal Tov Line
                </label>
                <input
                  type="text"
                  dir="auto"
                  value={config.dedicationText}
                  onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                  placeholder="עוֹד יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלָיִם"
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'typography' && (
          <div className="space-y-6">
            <TypographyMetricsPanel
              values={{
                hebrewFont: config.hebrewFont,
                fontSizePt: config.fontSizePt,
                backFontSizePt: config.backFontSizePt,
                headingScale: config.headingScale,
                lineHeight: config.lineHeight,
                letterSpacingEm: config.letterSpacingEm,
                auxFontScale: config.auxFontScale ?? 0.78,
                showNikud: config.showNikud,
                emphasizeOpeningWords: config.emphasizeOpeningWords,
                textAlign: config.textAlign,
              }}
              isDoubleSided={isDouble}
              onUpdate={(patch) => onUpdate(patch)}
              onAutoFit={onAutoFit}
              isAutoFitting={isAutoFitting}
              specimenHebrew="קול ששון וקול שמחה"
              showAuxScale={
                (config.translationLanguages?.length ?? 0) > 0 ||
                Boolean(config.showTransliteration)
              }
            />

            {/* Font Pairings */}
            <div className="border-t border-stone-200 pt-5">
              <SectionHeading
                title="Curated Font Pairings"
                subtitle="Heading + body harmony"
              />
              <div className="grid grid-cols-2 gap-1.5">
                {FONT_PAIRING_PRESETS.slice(0, 6).map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() =>
                      onUpdate({
                        headingFont: pair.primary,
                        hebrewFont: pair.primary,
                        secondaryHebrewFont: pair.secondary,
                      })
                    }
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-2 text-left transition-colors hover:border-stone-400"
                  >
                    <div className="text-[11px] font-semibold text-stone-900">{pair.label}</div>
                    <div
                      dir="rtl"
                      className="mt-0.5 text-xs text-stone-500"
                      style={{ fontFamily: getFontFamily(pair.primary) }}
                    >
                      מַזָּל טוֹב
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Per-Section Font Overrides */}
            <div className="border-t border-stone-200 pt-5">
              <div className="mb-2 flex items-center justify-between">
                <SectionHeading title="Per-Section Fonts" />
                {Object.keys(config.paragraphFonts ?? {}).length > 0 && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ paragraphFonts: {} })}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 hover:text-stone-900"
                  >
                    <RefreshCw className="h-3 w-3" />
                    Reset
                  </button>
                )}
              </div>
              <div className="space-y-2">
                {PARAGRAPH_FONT_ROWS.map((row) => (
                  <div key={row.key} className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-stone-700">{row.label}</span>
                    <select
                      value={config.paragraphFonts?.[row.key] ?? ''}
                      onChange={(e) => {
                        const val = e.target.value as HebrewFontId | '';
                        const next = { ...(config.paragraphFonts ?? {}) };
                        if (!val) {
                          delete next[row.key];
                        } else {
                          next[row.key] = val;
                        }
                        onUpdate({ paragraphFonts: next });
                      }}
                      className="w-36 rounded border border-stone-300 bg-white px-2 py-1 text-xs text-stone-800 focus:border-stone-900 focus:outline-none"
                    >
                      <option value="">Default Font</option>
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
          </div>
        )}

        {activeTab === 'layout' && (
          <div className="space-y-6">
            <div>
              <SectionHeading
                title="Sheet Format"
                subtitle="US Letter (8.5 × 11 in) printable layout"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSetPrintSides('single')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                    !isDouble
                      ? 'border-stone-900 bg-stone-900 text-stone-50'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                  }`}
                >
                  Single Page (1 Side)
                </button>
                <button
                  type="button"
                  onClick={() => onSetPrintSides('double')}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                    isDouble
                      ? 'border-stone-900 bg-stone-900 text-stone-50'
                      : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                  }`}
                >
                  Double-Sided (2 Pages)
                </button>
              </div>

              {isDouble && (
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onApplyDoubleSplit('erusin_vs_sheva')}
                    className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] text-stone-700 hover:border-stone-400"
                  >
                    <div className="font-semibold text-stone-900">Erusin / Sheva Brachot</div>
                    <div className="text-stone-500">Pg 1 Betrothal · Pg 2 Sheva</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onApplyDoubleSplit('ceremony_vs_closing')}
                    className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-left text-[11px] text-stone-700 hover:border-stone-400"
                  >
                    <div className="font-semibold text-stone-900">Full Chuppah / Closing</div>
                    <div className="text-stone-500">Pg 1 All · Pg 2 Glass &amp; Wishes</div>
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Orientation & Columns" />
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'portrait', label: 'Portrait (8.5 × 11)' },
                    { id: 'landscape', label: 'Landscape (11 × 8.5)' },
                  ] as { id: Orientation; label: string }[]
                ).map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => onUpdate({ orientation: o.id })}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium ${
                      config.orientation === o.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'single', label: 'Single Column' },
                    { id: 'two_column', label: 'Two Columns' },
                  ] as { id: ChuppahLayoutMode; label: string }[]
                ).map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onUpdate({ layoutMode: l.id })}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium ${
                      config.layoutMode === l.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Margins, Header & Dividers" />
              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">
                    Page Margins
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['narrow', 'standard', 'generous'] as MarginSize[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onUpdate({ marginSize: m })}
                        className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                          config.marginSize === m
                            ? 'border-stone-900 bg-stone-900 text-stone-50'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">
                    Header Style
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['medallion', 'archival', 'minimal'] as HeaderStyle[]).map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => onUpdate({ headerStyle: h })}
                        className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                          config.headerStyle === h
                            ? 'border-stone-900 bg-stone-900 text-stone-50'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-stone-600">
                    Section Dividers
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['ornamental', 'diamond', 'hairline', 'none'] as DividerStyle[]).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onUpdate({ dividerStyle: d })}
                        className={`rounded-md border py-1.5 text-[11px] font-medium capitalize ${
                          config.dividerStyle === d
                            ? 'border-stone-900 bg-stone-900 text-stone-50'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'paper' && (
          <div className="space-y-6">
            <div>
              <SectionHeading
                title="Fine Paper Stocks"
                subtitle="Archival card finishes for print & PDF"
              />
              <div className="grid grid-cols-2 gap-2">
                {PAPER_STOCKS.map((stock) => (
                  <button
                    key={stock.id}
                    type="button"
                    onClick={() => applyPaperStock(stock)}
                    className="flex items-center gap-2 rounded-lg border border-stone-200 bg-white p-2 text-left transition-colors hover:border-stone-400"
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded border border-stone-300"
                      style={{ backgroundColor: stock.paperBg }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[11px] font-semibold text-stone-900">
                        {stock.name}
                      </div>
                      <div className="truncate text-[10px] text-stone-500">{stock.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Paper Grain & Texture" />
              <div className="grid grid-cols-3 gap-1.5">
                {TEXTURE_OPTIONS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onUpdate({ paperTexture: t.id })}
                    className={`rounded-md border py-1.5 text-[11px] font-medium ${
                      config.paperTexture === t.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between text-xs text-stone-600">
                  <span>Texture Strength</span>
                  <span className="font-mono-tabular">{config.paperTextureIntensity}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={config.paperTextureIntensity}
                  onChange={(e) => onUpdate({ paperTextureIntensity: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
                <ToggleRow
                  label="Soft Archival Vignette"
                  checked={config.paperVignette}
                  onChange={() => onUpdate({ paperVignette: !config.paperVignette })}
                />
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Decorative Border" />
              <div className="grid grid-cols-2 gap-1.5">
                {BORDER_OPTIONS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onUpdate({ borderStyle: b.id })}
                    className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left text-[11px] font-medium ${
                      config.borderStyle === b.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    <BorderCornerPreview
                      style={b.id}
                      color={config.borderStyle === b.id ? '#F5F0E4' : config.colors.accentColor}
                    />
                    <span className="truncate">{b.label}</span>
                  </button>
                ))}
              </div>

              {config.borderStyle === 'custom_upload' && (
                <div className="mt-2.5 flex items-center gap-2">
                  <label className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-dashed border-stone-400 bg-white px-3 py-2 text-xs font-medium text-stone-700 hover:border-stone-700">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Border SVG / PNG</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleBorderUpload}
                      className="hidden"
                    />
                  </label>
                  {config.customBorderImage && (
                    <button
                      type="button"
                      onClick={() => onUpdate({ customBorderImage: undefined })}
                      className="rounded-md border border-stone-200 bg-white p-2 text-stone-500 hover:text-stone-900"
                      aria-label="Remove custom border"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              <div className="mt-3 space-y-2.5">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-600">
                    <span>Border Weight</span>
                    <span className="font-mono-tabular">{(config.borderSize ?? 1).toFixed(2)}×</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2.2}
                    step={0.05}
                    value={config.borderSize ?? 1}
                    onChange={(e) => onUpdate({ borderSize: Number(e.target.value) })}
                    className="w-full accent-stone-900"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-600">
                    <span>Border Inset</span>
                    <span className="font-mono-tabular">{config.borderInset ?? 20}px</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={44}
                    step={2}
                    value={config.borderInset ?? 20}
                    onChange={(e) => onUpdate({ borderInset: Number(e.target.value) })}
                    className="w-full accent-stone-900"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="space-y-6">
            <div>
              <SectionHeading title="Wedding & Ketubah Themes" />
              <div className="space-y-2">
                {CHUPPAH_DESIGN_PRESETS.map((preset) => {
                  const selected = config.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border p-2.5 text-left transition-all ${
                        selected
                          ? 'border-stone-900 bg-stone-900 text-stone-50'
                          : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold">{preset.name}</div>
                        <div
                          className={`truncate text-[11px] ${
                            selected ? 'text-stone-300' : 'text-stone-500'
                          }`}
                        >
                          {preset.subtitle}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        {[
                          preset.colors.paperBg,
                          preset.colors.headingColor,
                          preset.colors.accentColor,
                        ].map((hex, i) => (
                          <span
                            key={i}
                            className="h-4 w-4 rounded-full border border-black/15"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Header Emblem" />
              <div className="grid grid-cols-3 gap-1.5">
                {EMBLEM_OPTIONS.map((em) => (
                  <button
                    key={em.id}
                    type="button"
                    onClick={() => onUpdate({ emblemStyle: em.id })}
                    className={`rounded-md border py-1.5 text-[11px] font-medium ${
                      config.emblemStyle === em.id
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                    }`}
                  >
                    {em.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-5">
              <SectionHeading title="Custom Ink & Paper Colors" />
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    { key: 'paperBg', label: 'Paper' },
                    { key: 'inkColor', label: 'Body Ink' },
                    { key: 'headingColor', label: 'Headings' },
                    { key: 'accentColor', label: 'Ornaments' },
                  ] as { key: keyof ChuppahCardConfig['colors']; label: string }[]
                ).map((c) => (
                  <label
                    key={c.key}
                    className="flex items-center justify-between rounded-md border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                  >
                    <span>{c.label}</span>
                    <input
                      type="color"
                      value={config.colors[c.key]}
                      onChange={(e) => onUpdateColor(c.key, e.target.value)}
                      className="h-5 w-7 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
