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
import {
  FONT_PAIRING_PRESETS,
  HEBREW_FONTS,
  PAPER_STOCKS,
} from '../../data/presets';
import { BorderStyle, DesignPreset, EmblemStyle, HebrewFontId, PrintSides } from '../../types/card';
import { HAVDALAH_DESIGN_PRESETS } from './presets';
import {
  HavdalahCardConfig,
  HavdalahParagraphFontKey,
  HavdalahSectionPageKey,
  HavdalahSectionToggles,
} from './types';

export type HavdalahInspectorTab = 'liturgy' | 'fonts' | 'layout' | 'paper' | 'design';

interface HavdalahInspectorPanelProps {
  activeTab: HavdalahInspectorTab;
  onTabChange: (tab: HavdalahInspectorTab) => void;
  config: HavdalahCardConfig;
  onUpdate: (patch: Partial<HavdalahCardConfig>) => void;
  onToggleSection: (key: keyof HavdalahSectionToggles) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (key: HavdalahSectionPageKey, page: 1 | 2) => void;
  onApplySplitPreset: (mode: 'one_page_classic' | 'duplex_with_songs') => void;
  onApplyDesignPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof HavdalahCardConfig['colors'], value: string) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  previewMode: boolean;
  onTogglePreviewMode: () => void;
  uiLang?: AppLanguage;
}

const BORDER_OPTIONS: { id: BorderStyle; label: string }[] = [
  { id: 'filigree', label: 'Illuminated Filigree' },
  { id: 'art_deco_gilded', label: 'Art Deco Sunburst' },
  { id: 'vilna_double', label: 'Vilna Double Rule' },
  { id: 'pomegranate_vine', label: 'Pomegranate Vine' },
  { id: 'jerusalem_arch', label: 'Jerusalem Arch' },
  { id: 'baroque_scroll', label: 'Baroque Ketubah' },
  { id: 'sephardic_mosaic', label: 'Sephardic Mosaic' },
  { id: 'greek_meander', label: 'Classical Meander' },
  { id: 'braided_rope', label: 'Braided Rope' },
  { id: 'geometric', label: 'Geometric Lattice' },
  { id: 'hairline', label: 'Minimal Hairline' },
  { id: 'custom_upload', label: 'Custom SVG / PNG' },
  { id: 'none', label: 'Borderless' },
];

const EMBLEM_OPTIONS: { id: EmblemStyle; label: string }[] = [
  { id: 'goblet', label: 'Havdalah Goblet' },
  { id: 'star', label: 'Star of David' },
  { id: 'candles', label: 'Candle Flame' },
  { id: 'keter', label: 'Keter (Crown)' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'none', label: 'No Emblem' },
];

const SECTION_ITEMS: {
  key: keyof HavdalahSectionToggles;
  label: string;
  hebrew: string;
  desc: string;
}[] = [
  { key: 'opening', label: 'Opening Verses', hebrew: 'הִנֵּה אֵל יְשׁוּעָתִי', desc: 'Hinei Kel Yeshuati / Savri Maranan' },
  { key: 'wine', label: '1. Wine Blessing', hebrew: 'בּוֹרֵא פְּרִי הַגָּפֶן', desc: 'Over full cup + bold Amen' },
  { key: 'besamim', label: '2. Spices (Besamim)', hebrew: 'בּוֹרֵא מִינֵי בְשָׂמִים', desc: 'Fragrant spices + bold Amen' },
  { key: 'flame', label: '3. Braided Flame', hebrew: 'בּוֹרֵא מְאוֹרֵי הָאֵשׁ', desc: 'Candlelight blessing + rubric' },
  { key: 'havdalahBlessing', label: '4. Havdalah Blessing', hebrew: 'בִּרְכַּת הַהַבְדָּלָה', desc: 'Sacred & ordinary + Shavua Tov' },
  { key: 'leishevBaSukkah', label: 'Sukkah (Leishev BaSukkah)', hebrew: 'לֵישֵׁב בַּסֻּכָּה', desc: 'Sukkot — recited in the Sukkah before drinking' },
  { key: 'alHagefen', label: 'Al HaGefen (After Wine)', hebrew: 'עַל הַגֶּפֶן', desc: 'After-blessing for wine — tailored per nusach' },
  { key: 'veyitenLecha', label: 'Veyiten Lecha', hebrew: 'וְיִתֶּן לְךָ', desc: 'Chabad / Ashkenaz / Sefard / Edot / Yemenite custom' },
  { key: 'eliyahu', label: 'Eliyahu HaNavi', hebrew: 'אֵלִיָּהוּ הַנָּבִיא', desc: 'Traditional Motza’ei Shabbat song' },
  { key: 'hamavdil', label: 'HaMavdil Hymn', hebrew: 'הַמַּבְדִּיל בֵּין קֹדֶשׁ', desc: 'Closing piyut & Shavua Tov' },
];

export const HavdalahInspectorPanel: React.FC<HavdalahInspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  onUpdate,
  onToggleSection,
  onSetPrintSides,
  onMoveSectionPage,
  onApplySplitPreset,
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

  const tabs: { id: HavdalahInspectorTab; label: string; icon: React.ReactNode }[] = [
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
                  onClick={() => onApplySplitPreset('one_page_classic')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-center text-[11px] font-semibold text-stone-800 hover:border-stone-400"
                >
                  1-Page Havdalah Card
                </button>
                <button
                  type="button"
                  onClick={() => onApplySplitPreset('duplex_with_songs')}
                  className="rounded-md border border-stone-200 bg-white px-2.5 py-2 text-center text-[11px] font-semibold text-stone-800 hover:border-stone-400"
                >
                  2-Page + Zemirot
                </button>
              </div>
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
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Included Sections</h3>
              <div className="space-y-1.5">
                {SECTION_ITEMS.map((item) => (
                  <label
                    key={item.key}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-md border border-stone-200 bg-white px-3 py-2 text-xs hover:border-stone-300"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-stone-900">{item.label}</span>
                        <span
                          dir="rtl"
                          className="text-[11px] text-stone-500"
                          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                        >
                          {item.hebrew}
                        </span>
                      </div>
                      <div className="text-[11px] text-stone-500">{item.desc}</div>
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
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-stone-700">Divine Name</span>
                <div className="flex rounded-md bg-stone-200/70 p-0.5">
                  <button
                    type="button"
                    onClick={() => onUpdate({ divineName: 'double_yud' })}
                    className={`rounded px-2.5 py-1 text-xs font-medium ${
                      config.divineName === 'double_yud'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600'
                    }`}
                  >
                    יְיָ
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdate({ divineName: 'heh' })}
                    className={`rounded px-2.5 py-1 text-xs font-medium ${
                      config.divineName === 'heh'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600'
                    }`}
                  >
                    ה׳
                  </button>
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Show Step-by-Step Instructions</span>
                <input
                  type="checkbox"
                  checked={config.showRubrics}
                  onChange={(e) => onUpdate({ showRubrics: e.target.checked })}
                  className="h-4 w-4 accent-stone-900"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between text-xs text-stone-700">
                <span>Color-Code Wine, Spices &amp; Flame</span>
                <input
                  type="checkbox"
                  checked={config.colorCodeElements}
                  onChange={(e) => onUpdate({ colorCodeElements: e.target.checked })}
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
                  placeholder="סֵדֶר הַבְדָּלָה לְמוֹצָאֵי שַׁבָּת"
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-700">
                  Family / Keepsake Dedication Footer
                </label>
                <input
                  type="text"
                  value={config.dedicationText}
                  onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                  placeholder="Shavua Tov from the…"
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
              specimenHebrew="בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל"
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
              {SECTION_ITEMS.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate text-stone-600">{item.label}</span>
                  <select
                    value={config.paragraphFonts[item.key as HavdalahParagraphFontKey] ?? ''}
                    onChange={(e) => {
                      const next = { ...config.paragraphFonts };
                      if (!e.target.value) {
                        delete next[item.key as HavdalahParagraphFontKey];
                      } else {
                        next[item.key as HavdalahParagraphFontKey] = e.target.value as HebrewFontId;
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
              <h3 className="mb-2 text-xs font-semibold text-stone-700">Havdalah Themes</h3>
              <div className="space-y-1.5">
                {HAVDALAH_DESIGN_PRESETS.map((preset) => (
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
                    onUpdate({ borderStyle: e.target.value as HavdalahCardConfig['borderStyle'] })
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
                    onUpdate({ emblemStyle: e.target.value as HavdalahCardConfig['emblemStyle'] })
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
