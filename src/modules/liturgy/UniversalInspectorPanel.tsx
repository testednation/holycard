import React from 'react';
import { Eye, Maximize2, Moon } from 'lucide-react';
import { ModuleLanguageControls } from '../../components/ModuleLanguageControls';
import { AppLanguage, TranslationLanguage, UI_STRINGS } from '../../data/languages';
import { NUSACH_META, NUSACH_ORDER } from '../../data/liturgy';
import { DESIGN_PRESETS, HEBREW_FONTS } from '../../data/presets';
import {
  BorderStyle,
  DesignPreset,
  DividerStyle,
  EmblemStyle,
  HeaderStyle,
  MarginSize,
  PaperTexture,
  PrintSides,
  TextAlignMode,
} from '../../types/card';
import { LiturgicalModuleDefinition, UniversalCardConfig } from './types';

export type UniversalInspectorTab = 'liturgy' | 'fonts' | 'layout' | 'paper' | 'design';

interface UniversalInspectorPanelProps {
  moduleDef: LiturgicalModuleDefinition;
  activeTab: UniversalInspectorTab;
  onTabChange: (tab: UniversalInspectorTab) => void;
  config: UniversalCardConfig;
  onUpdate: (patch: Partial<UniversalCardConfig>) => void;
  onUpdateOption: (key: string, value: string) => void;
  onUpdateField: (key: string, value: string) => void;
  onToggleSection: (sectionId: string) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (sectionId: string, page: 1 | 2) => void;
  onApplyDesignPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof UniversalCardConfig['colors'], value: string) => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  previewMode: boolean;
  onTogglePreviewMode: () => void;
  uiLang: AppLanguage;
}

const BORDER_OPTIONS: { id: BorderStyle; label: string }[] = [
  { id: 'vilna_double', label: 'Vilna Double' },
  { id: 'filigree', label: 'Filigree' },
  { id: 'jerusalem_arch', label: 'Jerusalem' },
  { id: 'baroque_scroll', label: 'Baroque' },
  { id: 'hairline', label: 'Hairline' },
  { id: 'none', label: 'None' },
];

const EMBLEM_OPTIONS: { id: EmblemStyle; label: string }[] = [
  { id: 'keter', label: 'Crown' },
  { id: 'star', label: 'Star' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'none', label: 'None' },
];

const PAPER_TEXTURES: { id: PaperTexture; label: string }[] = [
  { id: 'cotton', label: 'Cotton' },
  { id: 'laid', label: 'Laid' },
  { id: 'vellum', label: 'Vellum' },
  { id: 'parchment', label: 'Parchment' },
  { id: 'linen', label: 'Linen' },
  { id: 'matte', label: 'Matte' },
];

export const UniversalInspectorPanel: React.FC<UniversalInspectorPanelProps> = ({
  moduleDef,
  activeTab,
  onTabChange,
  config,
  onUpdate,
  onUpdateOption,
  onUpdateField,
  onToggleSection,
  onSetPrintSides,
  onMoveSectionPage,
  onApplyDesignPreset,
  onUpdateColor,
  onAutoFit,
  isAutoFitting,
  previewMode,
  onTogglePreviewMode,
  uiLang,
}) => {
  const ui = UI_STRINGS[uiLang];
  const resolved = moduleDef.buildContent(config.nusach, config.options, config.fields);

  const tabs: { id: UniversalInspectorTab; label: string }[] = [
    { id: 'liturgy', label: ui.tabLiturgy },
    { id: 'fonts', label: ui.tabFonts },
    { id: 'layout', label: ui.tabLayout },
    { id: 'paper', label: ui.tabPaper },
    { id: 'design', label: ui.tabDesign },
  ];

  const handleToggleTranslationLanguage = (lang: TranslationLanguage) => {
    const current = config.translationLanguages ?? [];
    const exists = current.includes(lang);
    const next = exists ? current.filter((l) => l !== lang) : [...current, lang];
    onUpdate({
      translationLanguages: next,
      languageMode: next.length > 0 ? 'hebrew_english' : 'hebrew_titles',
    });
  };

  return (
    <aside className="no-print flex h-full w-full flex-col border-r border-stone-200/90 bg-[#FBF9F5] lg:w-[348px] xl:w-[372px]">
      {/* Tab Strip */}
      <div className="grid grid-cols-5 border-b border-stone-200 bg-[#F5F1E9] p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`rounded-md py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-stone-950 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="studio-scroll flex-1 space-y-5 overflow-y-auto p-4">
        {activeTab === 'liturgy' && (
          <>
            {/* Nusach */}
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Nusach / Tradition
              </h3>
              <div className="grid grid-cols-2 gap-1.5">
                {NUSACH_ORDER.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onUpdate({ nusach: n })}
                    className={`rounded-md border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                      config.nusach === n
                        ? 'border-stone-900 bg-stone-900 text-stone-50'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                    }`}
                  >
                    <div className="truncate">{NUSACH_META[n].label}</div>
                    <div
                      dir="rtl"
                      className="text-[10.5px] opacity-75"
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    >
                      {NUSACH_META[n].hebrewLabel}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Module-specific Options (Day/Night/Occasion/Mode) */}
            {moduleDef.options.length > 0 && (
              <div className="space-y-3 border-t border-stone-200/80 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                  Card Options
                </h3>
                {moduleDef.options.map((opt) => {
                  const val = config.options[opt.key] ?? opt.defaultValue;
                  if (opt.kind === 'number_stepper') {
                    const num = Number(val) || opt.min || 1;
                    const min = opt.min ?? 1;
                    const max = opt.max ?? 49;
                    return (
                      <div key={opt.key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-stone-800">{opt.label}</span>
                          <span className="font-mono-tabular font-semibold text-stone-950">
                            {opt.unitLabel ? `${opt.unitLabel} ${num}` : num} / {max}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateOption(opt.key, String(Math.max(min, num - 1)))}
                            className="rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                          >
                            −
                          </button>
                          <input
                            type="range"
                            min={min}
                            max={max}
                            value={num}
                            onChange={(e) => onUpdateOption(opt.key, e.target.value)}
                            className="flex-1 accent-stone-900"
                          />
                          <button
                            type="button"
                            onClick={() => onUpdateOption(opt.key, String(Math.min(max, num + 1)))}
                            className="rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  }

                  if (opt.kind === 'toggle') {
                    const checked = val === 'true';
                    return (
                      <label
                        key={opt.key}
                        className="flex cursor-pointer items-center justify-between gap-2 rounded-md border border-stone-200 bg-white px-3 py-2 text-xs"
                      >
                        <span className="font-medium text-stone-800">{opt.label}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onUpdateOption(opt.key, checked ? 'false' : 'true')}
                          className="h-4 w-4 accent-stone-900"
                        />
                      </label>
                    );
                  }

                  return (
                    <div key={opt.key} className="space-y-1.5">
                      <span className="block text-xs font-medium text-stone-700">{opt.label}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {(opt.choices ?? []).map((choice) => (
                          <button
                            key={choice.value}
                            type="button"
                            onClick={() => onUpdateOption(opt.key, choice.value)}
                            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                              val === choice.value
                                ? 'border-stone-900 bg-stone-900 text-stone-50'
                                : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                            }`}
                          >
                            {choice.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Inline Custom Name Fields */}
            {moduleDef.fields.length > 0 && (
              <div className="space-y-2.5 border-t border-stone-200/80 pt-4">
                <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                  Personalization &amp; Names
                </h3>
                {moduleDef.fields.map((field) => (
                  <div key={field.key} className="space-y-1">
                    <label className="block text-[11.5px] font-medium text-stone-700">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      dir={field.dir ?? 'rtl'}
                      value={config.fields[field.key] ?? ''}
                      onChange={(e) => onUpdateField(field.key, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Languages & Transliteration */}
            <div className="border-t border-stone-200/80 pt-4">
              <ModuleLanguageControls
                languageMode={config.languageMode}
                translationLanguages={config.translationLanguages}
                showTransliteration={config.showTransliteration}
                transliterationStyle={config.transliterationStyle}
                onChangeLanguageMode={(mode) => onUpdate({ languageMode: mode })}
                onToggleTranslationLanguage={handleToggleTranslationLanguage}
                onToggleTransliteration={() =>
                  onUpdate({ showTransliteration: !config.showTransliteration })
                }
                onChangeTransliterationStyle={(style) => onUpdate({ transliterationStyle: style })}
              />
            </div>

            {/* Sections & Page Assignment */}
            <div className="space-y-2 border-t border-stone-200/80 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Included Sections
              </h3>
              <div className="space-y-1.5">
                {resolved.sections.map((sec) => {
                  const enabled = config.sectionEnabled[sec.id] ?? sec.defaultEnabled;
                  const page = config.sectionPages[sec.id] ?? sec.defaultPage;
                  return (
                    <div
                      key={sec.id}
                      className="flex items-center justify-between gap-2 rounded-md border border-stone-200 bg-white px-2.5 py-1.5"
                    >
                      <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={() => onToggleSection(sec.id)}
                          className="h-3.5 w-3.5 accent-stone-900"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-medium text-stone-900">
                            {sec.title.en}
                          </div>
                          <div
                            dir="rtl"
                            className="truncate text-[11px] text-stone-500"
                            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                          >
                            {sec.titleHebrew}
                          </div>
                        </div>
                      </label>
                      {enabled && (
                        <div className="flex shrink-0 items-center gap-0.5 rounded bg-stone-100 p-0.5 text-[10px]">
                          {([1, 2] as (1 | 2)[]).map((p) => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => onMoveSectionPage(sec.id, p)}
                              className={`rounded px-1.5 py-0.5 font-semibold ${
                                page === p && (config.printSides === 'double' || p === 1)
                                  ? 'bg-stone-900 text-white'
                                  : 'text-stone-600 hover:text-stone-950'
                              }`}
                            >
                              P{p}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Study & Contrast Toggles */}
            <div className="space-y-2 border-t border-stone-200/80 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Guide &amp; Printing Options
              </h3>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdate({ divineName: 'double_yud' })}
                  className={`rounded-md border py-1.5 text-xs font-medium ${
                    config.divineName === 'double_yud'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  יְיָ (Double Yud)
                </button>
                <button
                  type="button"
                  onClick={() => onUpdate({ divineName: 'heh' })}
                  className={`rounded-md border py-1.5 text-xs font-medium ${
                    config.divineName === 'heh'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-700'
                  }`}
                >
                  ה׳ (Hashem)
                </button>
              </div>

              {(
                [
                  ['colorCodeGuide', 'Color-coded speaker & section zones'],
                  ['showRubrics', 'Show halachic & posture rubrics'],
                  ['showWhenSaid', 'Show "When Said" guidance notes'],
                  ['showNikud', 'Show Hebrew vowel points (Nikud)'],
                  ['showBsd', 'Show BS"D (בס״ד) top-right'],
                ] as [keyof UniversalCardConfig, string][]
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center justify-between gap-2 text-xs text-stone-700"
                >
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(config[key])}
                    onChange={() => onUpdate({ [key]: !config[key] } as Partial<UniversalCardConfig>)}
                    className="h-3.5 w-3.5 accent-stone-900"
                  />
                </label>
              ))}

              {moduleDef.supportsNightMode && (
                <button
                  type="button"
                  onClick={() => onUpdate({ nightContrastMode: !config.nightContrastMode })}
                  className={`mt-1 flex w-full items-center justify-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                    config.nightContrastMode
                      ? 'border-amber-600 bg-slate-900 text-amber-200'
                      : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                  <span>
                    {config.nightContrastMode
                      ? 'Outdoor Night-Reading Mode: ON'
                      : 'Enable Outdoor Night-Reading Mode'}
                  </span>
                </button>
              )}
            </div>
          </>
        )}

        {activeTab === 'fonts' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Hebrew Body Font
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {HEBREW_FONTS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onUpdate({ hebrewFont: f.id })}
                    className={`flex items-center justify-between rounded-md border px-3 py-1.5 text-left text-xs ${
                      config.hebrewFont === f.id
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                    }`}
                  >
                    <span className="font-medium">{f.name}</span>
                    <span dir="rtl" style={{ fontFamily: f.family }} className="text-sm">
                      בָּרוּךְ אַתָּה
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-stone-200/80 pt-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Front Size</span>
                  <span className="font-mono-tabular">{config.fontSizePt.toFixed(1)} pt</span>
                </div>
                <input
                  type="range"
                  min={6.2}
                  max={22}
                  step={0.2}
                  value={config.fontSizePt}
                  onChange={(e) => onUpdate({ fontSizePt: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              {config.printSides === 'double' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>Back Size (Page 2)</span>
                    <span className="font-mono-tabular">{config.backFontSizePt.toFixed(1)} pt</span>
                  </div>
                  <input
                    type="range"
                    min={6.2}
                    max={22}
                    step={0.2}
                    value={config.backFontSizePt}
                    onChange={(e) => onUpdate({ backFontSizePt: Number(e.target.value) })}
                    className="w-full accent-stone-900"
                  />
                </div>
              )}

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Transliteration &amp; Translation Scale</span>
                  <span className="font-mono-tabular">{Math.round(config.auxFontScale * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.58}
                  max={0.96}
                  step={0.02}
                  value={config.auxFontScale}
                  onChange={(e) => onUpdate({ auxFontScale: Number(e.target.value) })}
                  className="w-full accent-stone-900"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Line Height</span>
                  <span className="font-mono-tabular">{config.lineHeight.toFixed(2)}</span>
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
            </div>
          </div>
        )}

        {activeTab === 'layout' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Print Sides
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onSetPrintSides('single')}
                  className={`rounded-md border py-2 text-xs font-medium ${
                    config.printSides === 'single'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-800'
                  }`}
                >
                  Single-Sided (1 Page)
                </button>
                <button
                  type="button"
                  onClick={() => onSetPrintSides('double')}
                  className={`rounded-md border py-2 text-xs font-medium ${
                    config.printSides === 'double'
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-800'
                  }`}
                >
                  Double-Sided (2 Pages)
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Columns
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {(['single', 'two_column'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onUpdate({ layoutMode: mode })}
                    className={`rounded-md border py-1.5 text-xs font-medium ${
                      config.layoutMode === mode
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {mode === 'single' ? 'Single Column' : 'Two Columns'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Margins
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['narrow', 'standard', 'generous'] as MarginSize[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => onUpdate({ marginSize: m })}
                    className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                      config.marginSize === m
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Alignment
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['right', 'justify', 'center'] as TextAlignMode[]).map((align) => (
                  <button
                    key={align}
                    type="button"
                    onClick={() => onUpdate({ textAlign: align })}
                    className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                      config.textAlign === align
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {align}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-200/80 pt-4">
              <label className="block text-xs font-medium text-stone-700">
                Custom Hebrew Title (optional)
              </label>
              <input
                type="text"
                dir="rtl"
                value={config.customHeaderTitle}
                onChange={(e) => onUpdate({ customHeaderTitle: e.target.value })}
                placeholder={resolved.titleHebrew}
                className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
              />
              <label className="block text-xs font-medium text-stone-700">
                Footer Dedication Line (optional)
              </label>
              <input
                type="text"
                value={config.dedicationText}
                onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                placeholder="L'ilui Nishmat / In Honor Of…"
                className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={onAutoFit}
                disabled={isAutoFitting}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-stone-300 bg-white py-2 text-xs font-semibold text-stone-900 hover:bg-stone-50"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{isAutoFitting ? ui.fitting : ui.autoFit}</span>
              </button>
              <button
                type="button"
                onClick={onTogglePreviewMode}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-stone-300 bg-white py-2 text-xs font-semibold text-stone-900 hover:bg-stone-50"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{previewMode ? ui.exitPreview : ui.preview}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === 'paper' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Paper Stock Texture
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {PAPER_TEXTURES.map((tex) => (
                  <button
                    key={tex.id}
                    type="button"
                    onClick={() => onUpdate({ paperTexture: tex.id })}
                    className={`rounded-md border py-1.5 text-xs font-medium ${
                      config.paperTexture === tex.id
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {tex.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Frame &amp; Border
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {BORDER_OPTIONS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onUpdate({ borderStyle: b.id })}
                    className={`rounded-md border py-1.5 text-xs font-medium ${
                      config.borderStyle === b.id
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Header Emblem
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {EMBLEM_OPTIONS.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => onUpdate({ emblemStyle: e.id })}
                    className={`rounded-md border py-1.5 text-xs font-medium ${
                      config.emblemStyle === e.id
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Divider &amp; Header Style
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['ornamental', 'hairline', 'none'] as DividerStyle[]).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => onUpdate({ dividerStyle: d })}
                    className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                      config.dividerStyle === d
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {(['medallion', 'archival', 'minimal'] as HeaderStyle[]).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => onUpdate({ headerStyle: h })}
                    className={`rounded-md border py-1.5 text-xs font-medium capitalize ${
                      config.headerStyle === h
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'design' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Curated Archival Themes
              </label>
              <div className="space-y-1.5">
                {DESIGN_PRESETS.slice(0, 8).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onApplyDesignPreset(preset)}
                    className={`flex w-full items-center justify-between rounded-md border px-2.5 py-2 text-left text-xs ${
                      config.presetId === preset.id
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-200 bg-white text-stone-800 hover:border-stone-400'
                    }`}
                  >
                    <span className="font-medium">{preset.name}</span>
                    <span className="flex items-center gap-1">
                      {[preset.colors.paperBg, preset.colors.headingColor, preset.colors.accentColor].map(
                        (hex, i) => (
                          <span
                            key={i}
                            className="h-3.5 w-3.5 rounded-full border border-stone-400/50"
                            style={{ backgroundColor: hex }}
                          />
                        )
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 border-t border-stone-200/80 pt-4">
              <label className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
                Custom Ink &amp; Paper Colors
              </label>
              {(
                [
                  ['paperBg', 'Paper Background'],
                  ['inkColor', 'Body Ink'],
                  ['headingColor', 'Headings'],
                  ['accentColor', 'Borders & Accents'],
                  ['mutedColor', 'Subtitles & Notes'],
                ] as [keyof UniversalCardConfig['colors'], string][]
              ).map(([key, label]) => (
                <label key={key} className="flex items-center justify-between text-xs text-stone-700">
                  <span>{label}</span>
                  <input
                    type="color"
                    value={config.colors[key]}
                    onChange={(e) => onUpdateColor(key, e.target.value)}
                    className="h-6 w-10 cursor-pointer rounded border border-stone-300 bg-white"
                  />
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
