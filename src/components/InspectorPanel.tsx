import React, { useState } from 'react';
import {
  AlignCenter,
  AlignJustify,
  AlignRight,
  Bookmark,
  BookOpen,
  Check,
  Layers,
  LayoutTemplate,
  Maximize2,
  Minus,
  Palette,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { BorderCornerPreview } from './CardOrnaments';
import { NUSACH_META, NUSACH_ORDER } from '../data/liturgy';
import {
  DESIGN_PRESETS,
  FONT_PAIRING_PRESETS,
  getFontFamily,
  HEBREW_FONTS,
  PAPER_STOCKS,
} from '../data/presets';
import {
  BlessingMarker,
  BorderStyle,
  CardConfig,
  CardScope,
  ColumnLayout,
  DesignPreset,
  DividerStyle,
  DivineNameFormat,
  EmblemStyle,
  GenderForm,
  HeaderStyle,
  HebrewFontId,
  LanguageMode,
  MarginSize,
  Nusach,
  Orientation,
  PaperStockOption,
  PaperTexture,
  ParagraphFontKey,
  ParagraphFontMap,
  PrintSides,
  SavedPreset,
  SectionPageKey,
  SectionToggles,
  TextAlignMode,
} from '../types/card';

export type InspectorTab = 'liturgy' | 'typography' | 'layout' | 'paper' | 'design' | 'saved';

interface InspectorPanelProps {
  activeTab: InspectorTab;
  onTabChange: (tab: InspectorTab) => void;
  config: CardConfig;
  onUpdate: (patch: Partial<CardConfig>) => void;
  onSetPrintSides: (sides: PrintSides) => void;
  onMoveSectionPage: (key: SectionPageKey, page: 1 | 2) => void;
  onApplyDoubleSplit: (mode: 'balanced' | 'shema_only' | 'yehi_ratzon_back') => void;
  onToggleSection: (key: keyof SectionToggles) => void;
  onApplyPreset: (preset: DesignPreset) => void;
  onUpdateColor: (key: keyof CardConfig['colors'], value: string) => void;
  savedPresets: SavedPreset[];
  activeSavedPresetId: string | null;
  onSavePreset: (name: string, includeLiturgy: boolean) => void;
  onApplySavedPreset: (preset: SavedPreset) => void;
  onOverwriteSavedPreset: (id: string) => void;
  onRenameSavedPreset: (id: string, newName: string) => void;
  onDeleteSavedPreset: (id: string) => void;
  recentlyDeletedPreset: SavedPreset | null;
  onUndoDeletePreset: () => void;
  onAutoFit: () => void;
  isAutoFitting: boolean;
  previewMode: boolean;
  onTogglePreviewMode: () => void;
  onApplyKidFriendly: (level: 'early' | 'full') => void;
  onToggleKidFriendly: () => void;
}

const TABS: { id: InspectorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'liturgy', label: 'Liturgy', icon: BookOpen },
  { id: 'typography', label: 'Fonts', icon: Type },
  { id: 'layout', label: 'Layout', icon: LayoutTemplate },
  { id: 'paper', label: 'Paper', icon: Layers },
  { id: 'design', label: 'Design', icon: Palette },
  { id: 'saved', label: 'Saved', icon: Bookmark },
];

const TEXTURE_PATTERN_OPTIONS: { id: PaperTexture; label: string; className: string }[] = [
  { id: 'vellum', label: 'Creamy Vellum', className: 'paper-grain-vellum' },
  { id: 'laid', label: 'Laid Grain', className: 'paper-grain-laid' },
  { id: 'matte', label: 'Bright Matte', className: '' },
  { id: 'cotton', label: 'Cotton Rag', className: 'paper-grain-cotton' },
  { id: 'parchment', label: 'Parchment', className: 'paper-grain-parchment' },
  { id: 'linen', label: 'Woven Linen', className: 'paper-grain-linen' },
];

function isHexColorLight(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.65;
}

const COLUMN_LAYOUT_LABELS: Record<ColumnLayout, string> = {
  split_sections: 'Side-by-Side',
  two_column: '2 Columns',
  single: '1 Column',
};

const BORDER_OPTIONS: { id: BorderStyle; label: string; tag?: string }[] = [
  { id: 'filigree', label: 'Illuminated Filigree', tag: 'Floral' },
  { id: 'baroque_scroll', label: 'Baroque Ketubah', tag: 'Ornate' },
  { id: 'pomegranate_vine', label: 'Pomegranate Vine', tag: 'Judaica' },
  { id: 'jerusalem_arch', label: 'Jerusalem Arch', tag: 'Classic' },
  { id: 'sephardic_mosaic', label: 'Sephardic Mosaic', tag: 'Star' },
  { id: 'art_deco_gilded', label: 'Art Deco Sunburst', tag: 'Gilded' },
  { id: 'greek_meander', label: 'Classical Meander', tag: 'Fret' },
  { id: 'braided_rope', label: 'Braided Rope', tag: 'Pearl' },
  { id: 'vilna_double', label: 'Vilna Double Rule', tag: 'Press' },
  { id: 'geometric', label: 'Geometric Lattice', tag: 'Step' },
  { id: 'hairline', label: 'Minimal Hairline', tag: 'Clean' },
  { id: 'kids_stars', label: 'Starry Sky (Kids)', tag: 'Kids' },
  { id: 'custom_upload', label: 'Custom SVG / PNG', tag: 'Upload' },
  { id: 'none', label: 'Borderless' },
];

const EMBLEM_OPTIONS: { id: EmblemStyle; label: string }[] = [
  { id: 'keter', label: 'Keter Crown' },
  { id: 'goblet', label: 'Kiddush Goblet' },
  { id: 'candles', label: 'Shabbat Candles' },
  { id: 'menorah', label: 'Menorah' },
  { id: 'pomegranate', label: 'Pomegranate' },
  { id: 'olive', label: 'Olive Branch' },
  { id: 'sun', label: 'Rising Sun (Kids)' },
  { id: 'star', label: 'Sparkling Star (Kids)' },
  { id: 'none', label: 'None' },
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
          <div
            className="inline-flex items-center rounded bg-stone-200/75 p-0.5"
            role="group"
            aria-label={`Page assignment for ${label}`}
          >
            <button
              type="button"
              onClick={() => onPageChange(1)}
              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                pageAssignment === 1
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-500 hover:text-stone-900'
              }`}
              title={`Place ${label} on Page 1 (Front)`}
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
              title={`Move ${label} to Page 2 (Back)`}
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
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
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

export const InspectorPanel: React.FC<InspectorPanelProps> = ({
  activeTab,
  onTabChange,
  config,
  onUpdate,
  onSetPrintSides,
  onMoveSectionPage,
  onApplyDoubleSplit,
  onToggleSection,
  onApplyPreset,
  onUpdateColor,
  savedPresets,
  activeSavedPresetId,
  onSavePreset,
  onApplySavedPreset,
  onOverwriteSavedPreset,
  onRenameSavedPreset,
  onDeleteSavedPreset,
  recentlyDeletedPreset,
  onUndoDeletePreset,
  onAutoFit,
  isAutoFitting,
  previewMode,
  onTogglePreviewMode,
  onApplyKidFriendly,
  onToggleKidFriendly,
}) => {
  const MIN_FONT_PT = 5.5;
  const MAX_FONT_PT = 28;
  const MIN_LEADING = 1.05;
  const MAX_LEADING = 2.2;
  const MIN_TRACKING_EM = -0.05;
  const MAX_TRACKING_EM = 0.2;
  const MIN_BORDER_SIZE = 0.5;
  const MAX_BORDER_SIZE = 2.5;
  const MIN_BORDER_INSET = 8;
  const MAX_BORDER_INSET = 44;

  const clampFontSize = (pt: number) =>
    Math.min(MAX_FONT_PT, Math.max(MIN_FONT_PT, Math.round(pt * 10) / 10));
  const clampLeading = (val: number) =>
    Math.min(MAX_LEADING, Math.max(MIN_LEADING, Math.round(val * 100) / 100));
  const clampTracking = (em: number) =>
    Math.min(MAX_TRACKING_EM, Math.max(MIN_TRACKING_EM, Math.round(em * 1000) / 1000));
  const clampBorderSize = (val: number) =>
    Math.min(MAX_BORDER_SIZE, Math.max(MIN_BORDER_SIZE, Math.round(val * 10) / 10));
  const clampBorderInset = (px: number) =>
    Math.min(MAX_BORDER_INSET, Math.max(MIN_BORDER_INSET, Math.round(px)));

  const [fontTargetSide, setFontTargetSide] = useState<'front' | 'back'>('front');
  const [fontCategoryFilter, setFontCategoryFilter] = useState<
    'all' | 'Traditional Siddur' | 'Scholarly & Script' | 'Refined Editorial'
  >('all');
  const [presetName, setPresetName] = useState('');
  const [includeLiturgy, setIncludeLiturgy] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [justUpdatedId, setJustUpdatedId] = useState<string | null>(null);

  const filteredFonts =
    fontCategoryFilter === 'all'
      ? HEBREW_FONTS
      : HEBREW_FONTS.filter((f) => f.category === fontCategoryFilter);

  const isDoubleSided = config.printSides === 'double';
  const activeFontPt =
    isDoubleSided && fontTargetSide === 'back' ? config.backFontSizePt : config.fontSizePt;
  const setActiveFontPt = (pt: number) => {
    const next = clampFontSize(pt);
    if (isDoubleSided && fontTargetSide === 'back') {
      onUpdate({ backFontSizePt: next });
    } else {
      onUpdate({ fontSizePt: next });
    }
  };

  const showTorahOnlyOptions = config.scope === 'birkot_hatorah';
  const showBirkotOptions =
    !showTorahOnlyOptions &&
    (isDoubleSided || config.scope === 'both' || config.scope === 'birkot_hashachar');
  const showShemaOptions =
    !showTorahOnlyOptions &&
    (isDoubleSided || config.scope === 'both' || config.scope === 'shema');

  const currentFontName =
    HEBREW_FONTS.find((f) => f.id === config.hebrewFont)?.name ?? 'Frank Ruhl Libre';

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = presetName.trim();
    if (!trimmed) return;
    onSavePreset(trimmed, includeLiturgy);
    setPresetName('');
  };

  const startEditing = (preset: SavedPreset) => {
    setEditingId(preset.id);
    setEditingName(preset.name);
  };

  const commitRename = (id: string) => {
    const trimmed = editingName.trim();
    if (trimmed) {
      onRenameSavedPreset(id, trimmed);
    }
    setEditingId(null);
    setEditingName('');
  };

  const handleOverwrite = (id: string) => {
    onOverwriteSavedPreset(id);
    setJustUpdatedId(id);
    window.setTimeout(() => {
      setJustUpdatedId((prev) => (prev === id ? null : prev));
    }, 1600);
  };

  const handleApplyPaperStock = (stock: PaperStockOption) => {
    const inkIsLight = isHexColorLight(config.colors.inkColor);
    onUpdate({
      presetId: 'custom',
      paperTexture: stock.texture,
      paperTextureIntensity: stock.intensity,
      paperVignette: stock.vignette,
      colors: {
        ...config.colors,
        paperBg: stock.paperBg,
        ...(inkIsLight
          ? {
              inkColor: '#211B16',
              headingColor: '#6D4C23',
              mutedColor: '#6B6053',
            }
          : {}),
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

  const handleSetParagraphFont = (key: ParagraphFontKey, fontValue: string) => {
    const next: ParagraphFontMap = { ...(config.paragraphFonts ?? {}) };
    if (!fontValue) {
      delete next[key];
    } else {
      next[key] = fontValue as HebrewFontId;
    }
    onUpdate({ paragraphFonts: next });
  };

  const handleApplyEditorialMix = () => {
    onUpdate({
      paragraphFonts: {
        modeh_ani: 'bellefair',
        netilat_yadayim: 'frank_ruhl',
        torah_tzivah: 'bellefair',
        asher_yatzar: 'david_libre',
        elohai_neshamah: 'noto_serif_hebrew',
        morning_blessings: 'frank_ruhl',
        hamaavir: 'bona_nova',
        yehi_ratzon: 'cardo',
        birkot_hatorah: 'david_libre',
        aliyah_before: 'frank_ruhl',
        aliyah_after: 'david_libre',
        birkat_hagomel: 'noto_serif_hebrew',
        birkat_kohanim: 'bellefair',
        mishnah_peah: 'noto_rashi_hebrew',
        talmud_shabbat: 'noto_serif_hebrew',
        shema_opening: 'bellefair',
        veahavta: 'frank_ruhl',
        vehaya: 'david_libre',
        vayomer: 'noto_serif_hebrew',
      },
    });
  };

  const visibleParagraphFontItems: {
    key: ParagraphFontKey;
    label: string;
    hebrew: string;
  }[] = (() => {
    const items: { key: ParagraphFontKey; label: string; hebrew: string }[] = [];
    const torahItems: { key: ParagraphFontKey; label: string; hebrew: string }[] = [];

    if (showTorahOnlyOptions) {
      if (config.sections.torahTzivah) {
        items.push({
          key: 'torah_tzivah',
          label: 'Torah Tzivah Lanu Moshe',
          hebrew: 'תּוֹרָה צִוָּה לָנוּ מֹשֶׁה',
        });
      }
      if (config.sections.birkotHaTorah) {
        items.push(
          {
            key: 'aliyah_before',
            label: 'Before Aliyah · Barchu & Asher Bachar',
            hebrew: 'לִפְנֵי קְרִיאַת הַתּוֹרָה',
          },
          {
            key: 'aliyah_after',
            label: 'After Aliyah · Asher Natan Lanu',
            hebrew: 'לְאַחַר קְרִיאַת הַתּוֹרָה',
          }
        );
      }
      if (config.sections.birkatHaGomel ?? true) {
        items.push({
          key: 'birkat_hagomel',
          label: 'Birkat HaGomel',
          hebrew: 'בִּרְכַּת הַגּוֹמֵל',
        });
      }
    }

    if (showBirkotOptions) {
      if (config.sections.birkotHaTorah) {
        torahItems.push({
          key: 'birkot_hatorah',
          label: 'Birkot HaTorah',
          hebrew: 'בִּרְכוֹת הַתּוֹרָה',
        });
      }
      if (config.sections.torahMishnayot) {
        torahItems.push(
          { key: 'birkat_kohanim', label: 'Birkat Kohanim', hebrew: 'יְבָרֶכְךָ יְיָ' },
          { key: 'mishnah_peah', label: 'Mishnah Peah 1:1', hebrew: 'אֵלּוּ דְבָרִים (פאה)' },
          { key: 'talmud_shabbat', label: 'Talmud Shabbat 127a', hebrew: 'אֵלּוּ דְבָרִים (שבת)' }
        );
      }

      if (config.sections.modehAni) {
        items.push({ key: 'modeh_ani', label: 'Modeh Ani', hebrew: 'מוֹדֶה אֲנִי' });
      }
      if (config.sections.netilatYadayim) {
        items.push({
          key: 'netilat_yadayim',
          label: 'Al Netilat Yadayim',
          hebrew: 'עַל נְטִילַת יָדַיִם',
        });
      }
      if (config.sections.torahTzivah) {
        items.push({
          key: 'torah_tzivah',
          label: 'Torah Tzivah Lanu Moshe',
          hebrew: 'תּוֹרָה צִוָּה לָנוּ מֹשֶׁה',
        });
      }
      if (config.sections.asherYatzar) {
        items.push({ key: 'asher_yatzar', label: 'Asher Yatzar', hebrew: 'אֲשֶׁר יָצַר' });
      }
      if (config.sections.elohaiNeshamah) {
        items.push({
          key: 'elohai_neshamah',
          label: 'Elohai Neshamah',
          hebrew: 'אֱלֹהַי נְשָׁמָה',
        });
      }

      if (config.nusach !== 'chabad_ari') {
        items.push(...torahItems);
      }

      if (config.sections.morningBlessings) {
        items.push(
          {
            key: 'morning_blessings',
            label: 'Morning Blessings',
            hebrew: 'בִּרְכוֹת הַשַּׁחַר',
          },
          {
            key: 'hamaavir',
            label: 'HaMa’avir Shenah',
            hebrew: 'הַמַּעֲבִיר שֵׁנָה',
          }
        );
      }
      if (config.sections.yehiRatzon) {
        items.push({ key: 'yehi_ratzon', label: 'Yehi Ratzon', hebrew: 'יְהִי רָצוֹן' });
      }

      if (config.nusach === 'chabad_ari') {
        items.push(...torahItems);
      }
    }

    if (showShemaOptions) {
      items.push({
        key: 'shema_opening',
        label: 'Shema & Baruch Shem',
        hebrew: 'שְׁמַע יִשְׂרָאֵל',
      });
      if (config.sections.shemaParagraphs) {
        items.push(
          { key: 'veahavta', label: 'Shema 1 · V’ahavta', hebrew: 'וְאָהַבְתָּ' },
          { key: 'vehaya', label: 'Shema 2 · V’haya', hebrew: 'וְהָיָה אִם שָׁמֹעַ' },
          { key: 'vayomer', label: 'Shema 3 · Vayomer', hebrew: 'וַיֹּאמֶר' }
        );
      }
    }

    return items;
  })();

  const customParagraphFontCount = Object.keys(config.paragraphFonts ?? {}).length;

  return (
    <aside className="no-print flex h-full w-full flex-col border-r border-stone-200 bg-[#FBF9F5] lg:w-[392px] lg:shrink-0">
      {/* 6-Tab Inspector Navigation */}
      <div className="grid grid-cols-6 border-b border-stone-200 bg-[#F6F3EC] p-1">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-md px-0.5 py-1.5 text-[10.5px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-stone-900 ${
                active
                  ? 'bg-white text-stone-950 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>
                {tab.label}
                {tab.id === 'saved' && savedPresets.length > 0 ? `·${savedPresets.length}` : ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* Scrollable Inspector Controls */}
      <div className="studio-scroll flex-1 space-y-6 overflow-y-auto px-5 py-5">
        {activeTab === 'liturgy' && (
          <>
            {/* Kid-Friendly Edition Card */}
            <div
              className={`rounded-xl border p-3.5 transition-colors ${
                config.kidFriendly
                  ? 'border-amber-300 bg-amber-50/70'
                  : 'border-stone-200 bg-white/80'
              }`}
            >
              <div className="mb-1">
                <ToggleRow
                  label="Kid-Friendly Edition"
                  hebrewHint="סִדּוּר יְלָדִים"
                  checked={Boolean(config.kidFriendly)}
                  onChange={onToggleKidFriendly}
                />
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-stone-500">
                  Large print, numbered prayer steps, charming vector icons, and cheerful colors for children.
                </p>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => onApplyKidFriendly('early')}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                    config.kidFriendly && !config.sections.morningBlessings
                      ? 'border-amber-600 bg-white text-stone-950 shadow-xs'
                      : 'border-stone-200 bg-white/80 text-stone-700 hover:border-amber-400 hover:bg-white'
                  }`}
                >
                  <span className="block text-xs font-semibold text-stone-900">
                    Early Reader
                  </span>
                  <span className="block text-[10.5px] text-stone-500">
                    Ages 3–6 · Giant print
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onApplyKidFriendly('full')}
                  className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                    config.kidFriendly && config.sections.morningBlessings
                      ? 'border-amber-600 bg-white text-stone-950 shadow-xs'
                      : 'border-stone-200 bg-white/80 text-stone-700 hover:border-amber-400 hover:bg-white'
                  }`}
                >
                  <span className="block text-xs font-semibold text-stone-900">
                    Young Reader
                  </span>
                  <span className="block text-[10.5px] text-stone-500">
                    Ages 6–10 · Full morning
                  </span>
                </button>
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Nusach Selector */}
            <div>
              <SectionHeading
                title="Nusach Tradition"
                subtitle="Select liturgical wording and blessing order"
              />
              <div className="space-y-2">
                {NUSACH_ORDER.map((n) => {
                  const meta = NUSACH_META[n];
                  const active = config.nusach === n;
                  return (
                    <button
                      key={n}
                      type="button"
                      onClick={() => onUpdate({ nusach: n })}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-semibold text-stone-900">{meta.label}</span>
                        <span
                          dir="rtl"
                          className="text-sm font-semibold text-stone-700"
                          style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                        >
                          {meta.hebrewLabel}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-stone-500">{meta.note}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Card Content & Print Sides */}
            <div className="space-y-3">
              <div>
                <SectionHeading title="Print Format" />
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/60 p-1">
                  <button
                    type="button"
                    onClick={() => onSetPrintSides('single')}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      !isDoubleSided
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Single-Sided (1 Pg)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetPrintSides('double')}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      isDoubleSided
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Double-Sided (2 Pg)
                  </button>
                </div>
                {isDoubleSided ? (
                  showTorahOnlyOptions ? (
                    <p className="mt-2 text-[11px] text-stone-500">
                      Side 1: Before &amp; After Aliyah · Side 2: Birkat HaGomel. Click Pg 1 / Pg 2 below to customize either side.
                    </p>
                  ) : (
                    <div className="mt-2 space-y-1.5">
                      <div className="grid grid-cols-3 gap-1">
                        <button
                          type="button"
                          onClick={() => onApplyDoubleSplit('balanced')}
                          className={`rounded-md border px-2 py-1.5 text-left text-[10.5px] transition-colors ${
                            config.sectionPages.birkotHaTorah === 2 &&
                            config.sectionPages.yehiRatzon === 1
                              ? 'border-stone-900 bg-white font-semibold text-stone-950 shadow-xs'
                              : 'border-stone-200 bg-white/60 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                          }`}
                        >
                          Balanced
                          <span className="block text-[9.5px] font-normal text-stone-500">
                            Torah + Shema Pg 2
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onApplyDoubleSplit('yehi_ratzon_back')}
                          className={`rounded-md border px-2 py-1.5 text-left text-[10.5px] transition-colors ${
                            config.sectionPages.yehiRatzon === 2 &&
                            config.sectionPages.birkotHaTorah === 2
                              ? 'border-stone-900 bg-white font-semibold text-stone-950 shadow-xs'
                              : 'border-stone-200 bg-white/60 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                          }`}
                        >
                          Roomier Pg 1
                          <span className="block text-[9.5px] font-normal text-stone-500">
                            Yehi + Torah Pg 2
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onApplyDoubleSplit('shema_only')}
                          className={`rounded-md border px-2 py-1.5 text-left text-[10.5px] transition-colors ${
                            config.sectionPages.birkotHaTorah === 1 && config.sectionPages.shema === 2
                              ? 'border-stone-900 bg-white font-semibold text-stone-950 shadow-xs'
                              : 'border-stone-200 bg-white/60 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                          }`}
                        >
                          Shema Back
                          <span className="block text-[9.5px] font-normal text-stone-500">
                            Shema Only Pg 2
                          </span>
                        </button>
                      </div>
                      <p className="text-[11px] text-stone-500">
                        Click Pg 1 / Pg 2 on any section below to place it on either side.
                      </p>
                    </div>
                  )
                ) : (
                  <p className="mt-1.5 text-[11px] text-stone-500">
                    Click Double-Sided above or click Pg 2 on any section below to move it onto Page 2.
                  </p>
                )}
              </div>

              <div>
                <SectionHeading title="Card Content" />
                <div className="grid grid-cols-4 gap-1 rounded-lg bg-stone-200/60 p-1">
                  {(
                    [
                      { id: 'both', label: 'Full' },
                      { id: 'birkot_hashachar', label: 'Birkot' },
                      { id: 'birkot_hatorah', label: 'Torah' },
                      { id: 'shema', label: 'Shema' },
                    ] as { id: CardScope; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onUpdate(
                          item.id === 'birkot_hatorah'
                            ? {
                                scope: 'birkot_hatorah',
                                columnLayout: 'single',
                                colorCodeAliyah: config.colorCodeAliyah ?? true,
                                sections: {
                                  ...config.sections,
                                  birkotHaTorah: true,
                                  birkatHaGomel: true,
                                },
                                sectionPages: {
                                  ...config.sectionPages,
                                  torahTzivah: 1,
                                  birkotHaTorah: 1,
                                  birkatHaGomel: 2,
                                },
                              }
                            : { scope: item.id }
                        )
                      }
                      className={`rounded-md px-1.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        config.scope === item.id
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Gender Form & Divine Name Notation */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <SectionHeading title="Grammar Form" />
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/60 p-1">
                  {(
                    [
                      { id: 'masculine', label: config.kidFriendly ? 'Boy’s' : 'Men’s' },
                      { id: 'feminine', label: config.kidFriendly ? 'Girl’s' : 'Women’s' },
                    ] as { id: GenderForm; label: string }[]
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => onUpdate({ gender: g.id })}
                      className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        config.gender === g.id
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <SectionHeading title="Divine Name" />
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/60 p-1">
                  {(
                    [
                      { id: 'double_yud', label: 'יְיָ' },
                      { id: 'heh', label: 'ה׳' },
                    ] as { id: DivineNameFormat; label: string }[]
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => onUpdate({ divineName: d.id })}
                      className={`rounded-md px-1.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                        config.divineName === d.id
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Language Mode */}
            <div>
              <SectionHeading title="Language & Translation" />
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/60 p-1">
                {(
                  [
                    { id: 'hebrew_only', label: 'Hebrew Only' },
                    { id: 'hebrew_titles', label: '+ Titles' },
                    { id: 'hebrew_english', label: '+ English' },
                  ] as { id: LanguageMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onUpdate({ languageMode: m.id })}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      config.languageMode === m.id
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Included Prayers */}
            <div>
              <SectionHeading
                title="Included Sections"
                subtitle="Toggle prayers or assign any section to Page 1 (Front) or Page 2 (Back)"
              />
              <div className="divide-y divide-stone-200/60">
                {showTorahOnlyOptions && (
                  <>
                    <ToggleRow
                      label="Aliyah Blessings (Before & After)"
                      hebrewHint="ברכות העלייה"
                      checked={config.sections.birkotHaTorah}
                      onChange={() => onToggleSection('birkotHaTorah')}
                      pageAssignment={isDoubleSided ? config.sectionPages.birkotHaTorah : 1}
                      onPageChange={(p) => onMoveSectionPage('birkotHaTorah', p)}
                    />
                    <ToggleRow
                      label="Birkat HaGomel"
                      hebrewHint="ברכת הגומל"
                      checked={config.sections.birkatHaGomel ?? true}
                      onChange={() => onToggleSection('birkatHaGomel')}
                      pageAssignment={isDoubleSided ? config.sectionPages.birkatHaGomel : 1}
                      onPageChange={(p) => onMoveSectionPage('birkatHaGomel', p)}
                    />
                    <ToggleRow
                      label="Color-Coded Sections"
                      hebrewHint="הפרדה בצבעים"
                      checked={config.colorCodeAliyah !== false}
                      onChange={() =>
                        onUpdate({ colorCodeAliyah: !(config.colorCodeAliyah !== false) })
                      }
                    />
                    <ToggleRow
                      label="Torah Tzivah Lanu Moshe"
                      hebrewHint="תורה צוה"
                      checked={Boolean(config.sections.torahTzivah)}
                      onChange={() => onToggleSection('torahTzivah')}
                      pageAssignment={isDoubleSided ? config.sectionPages.torahTzivah : 1}
                      onPageChange={(p) => onMoveSectionPage('torahTzivah', p)}
                    />
                  </>
                )}
                {showBirkotOptions && (
                  <>
                    <ToggleRow
                      label="Modeh Ani"
                      hebrewHint="מודה אני"
                      checked={config.sections.modehAni}
                      onChange={() => onToggleSection('modehAni')}
                      pageAssignment={isDoubleSided ? config.sectionPages.modehAni : 1}
                      onPageChange={(p) => onMoveSectionPage('modehAni', p)}
                    />
                    <ToggleRow
                      label="Al Netilat Yadayim"
                      hebrewHint="נטילת ידים"
                      checked={config.sections.netilatYadayim}
                      onChange={() => onToggleSection('netilatYadayim')}
                      pageAssignment={isDoubleSided ? config.sectionPages.netilatYadayim : 1}
                      onPageChange={(p) => onMoveSectionPage('netilatYadayim', p)}
                    />
                    <ToggleRow
                      label="Torah Tzivah Lanu Moshe"
                      hebrewHint="תורה צוה"
                      checked={Boolean(config.sections.torahTzivah)}
                      onChange={() => onToggleSection('torahTzivah')}
                      pageAssignment={isDoubleSided ? config.sectionPages.torahTzivah : 1}
                      onPageChange={(p) => onMoveSectionPage('torahTzivah', p)}
                    />
                    <ToggleRow
                      label="Asher Yatzar"
                      hebrewHint="אשר יצר"
                      checked={config.sections.asherYatzar}
                      onChange={() => onToggleSection('asherYatzar')}
                      pageAssignment={isDoubleSided ? config.sectionPages.asherYatzar : 1}
                      onPageChange={(p) => onMoveSectionPage('asherYatzar', p)}
                    />
                    <ToggleRow
                      label="Elohai Neshamah"
                      hebrewHint="אלהי נשמה"
                      checked={config.sections.elohaiNeshamah}
                      onChange={() => onToggleSection('elohaiNeshamah')}
                      pageAssignment={isDoubleSided ? config.sectionPages.elohaiNeshamah : 1}
                      onPageChange={(p) => onMoveSectionPage('elohaiNeshamah', p)}
                    />
                    {config.nusach !== 'chabad_ari' && (
                      <>
                        <ToggleRow
                          label="Birkot HaTorah"
                          hebrewHint="ברכות התורה"
                          checked={config.sections.birkotHaTorah}
                          onChange={() => onToggleSection('birkotHaTorah')}
                          pageAssignment={isDoubleSided ? config.sectionPages.birkotHaTorah : 1}
                          onPageChange={(p) => onMoveSectionPage('birkotHaTorah', p)}
                        />
                        <ToggleRow
                          label="Birkat Kohanim & Mishnayot"
                          hebrewHint="יברכך · אלו דברים"
                          checked={config.sections.torahMishnayot}
                          onChange={() => onToggleSection('torahMishnayot')}
                          pageAssignment={isDoubleSided ? config.sectionPages.torahMishnayot : 1}
                          onPageChange={(p) => onMoveSectionPage('torahMishnayot', p)}
                        />
                      </>
                    )}
                    <ToggleRow
                      label="Morning Blessings"
                      hebrewHint="ברכות השחר"
                      checked={config.sections.morningBlessings}
                      onChange={() => onToggleSection('morningBlessings')}
                      pageAssignment={isDoubleSided ? config.sectionPages.morningBlessings : 1}
                      onPageChange={(p) => onMoveSectionPage('morningBlessings', p)}
                    />
                    <ToggleRow
                      label="Yehi Ratzon"
                      hebrewHint="יהי רצון"
                      checked={config.sections.yehiRatzon}
                      onChange={() => onToggleSection('yehiRatzon')}
                      pageAssignment={isDoubleSided ? config.sectionPages.yehiRatzon : 1}
                      onPageChange={(p) => onMoveSectionPage('yehiRatzon', p)}
                    />
                    {config.nusach === 'chabad_ari' && (
                      <>
                        <ToggleRow
                          label="Birkot HaTorah"
                          hebrewHint="ברכות התורה"
                          checked={config.sections.birkotHaTorah}
                          onChange={() => onToggleSection('birkotHaTorah')}
                          pageAssignment={isDoubleSided ? config.sectionPages.birkotHaTorah : 1}
                          onPageChange={(p) => onMoveSectionPage('birkotHaTorah', p)}
                        />
                        <ToggleRow
                          label="Birkat Kohanim & Mishnayot"
                          hebrewHint="יברכך · אלו דברים"
                          checked={config.sections.torahMishnayot}
                          onChange={() => onToggleSection('torahMishnayot')}
                          pageAssignment={isDoubleSided ? config.sectionPages.torahMishnayot : 1}
                          onPageChange={(p) => onMoveSectionPage('torahMishnayot', p)}
                        />
                      </>
                    )}
                  </>
                )}
                {showShemaOptions && (
                  <>
                    <ToggleRow
                      label="El Melech Ne’eman"
                      hebrewHint="אל מלך נאמן"
                      checked={config.sections.elMelechNeeman}
                      onChange={() => onToggleSection('elMelechNeeman')}
                    />
                    <ToggleRow
                      label="Three Shema Paragraphs"
                      hebrewHint="ג׳ פרשיות"
                      checked={config.sections.shemaParagraphs}
                      onChange={() => onToggleSection('shemaParagraphs')}
                      pageAssignment={isDoubleSided ? config.sectionPages.shema : 1}
                      onPageChange={(p) => onMoveSectionPage('shema', p)}
                    />
                  </>
                )}
                <ToggleRow
                  label="Show BS”D / B”H in Corner"
                  hebrewHint={config.nusach === 'chabad_ari' ? 'ב״ה' : 'בס״ד'}
                  checked={config.showBsd}
                  onChange={() => onUpdate({ showBsd: !config.showBsd })}
                />
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Custom Title & Dedication */}
            <div className="space-y-3">
              <SectionHeading title="Custom Title & Dedication" />
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Header Override (optional)
                </label>
                <input
                  type="text"
                  dir="auto"
                  value={config.customHeaderTitle}
                  onChange={(e) => onUpdate({ customHeaderTitle: e.target.value })}
                  placeholder={
                    config.kidFriendly
                      ? 'e.g. סִדּוּר הַבֹּקֶר שֶׁל דָּוִד'
                      : 'Default Hebrew title'
                  }
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Footer Dedication (Hebrew or English)
                </label>
                <input
                  type="text"
                  dir="auto"
                  value={config.dedicationText}
                  onChange={(e) => onUpdate({ dedicationText: e.target.value })}
                  placeholder={
                    config.kidFriendly
                      ? 'e.g. Rivka’s Morning Bracha Card · Grade 1'
                      : 'e.g. לעילוי נשמת... / In honor of...'
                  }
                  className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                />
              </div>
            </div>
          </>
        )}

        {activeTab === 'typography' && (
          <>
            {/* Size, Leading & Tracking Sliders (Front & Center) */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <SectionHeading
                  title="Size, Leading & Tracking"
                  subtitle={
                    isDoubleSided
                      ? 'Fine-tune text size, line spacing, and letter spacing'
                      : 'Fine-tune print size, leading, and letter tracking'
                  }
                />
                <button
                  type="button"
                  onClick={onAutoFit}
                  disabled={isAutoFitting}
                  className="inline-flex shrink-0 items-center gap-1 rounded border border-stone-300 bg-white px-2 py-1 text-[11px] font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 whitespace-nowrap"
                  title={
                    isDoubleSided
                      ? 'Automatically fit both Front and Back US Letter pages'
                      : 'Automatically fit text to fill one US Letter sheet'
                  }
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>
                    {isAutoFitting
                      ? 'Fitting…'
                      : isDoubleSided
                      ? 'Auto-Fit Both'
                      : 'Auto-Fit'}
                  </span>
                </button>
              </div>

              {isDoubleSided && (
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-stone-200/60 p-1">
                  <button
                    type="button"
                    onClick={() => setFontTargetSide('front')}
                    className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      fontTargetSide === 'front'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Front · {config.fontSizePt.toFixed(1)} pt
                  </button>
                  <button
                    type="button"
                    onClick={() => setFontTargetSide('back')}
                    className={`rounded-md px-2 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                      fontTargetSide === 'back'
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    Back · {config.backFontSizePt.toFixed(1)} pt
                  </button>
                </div>
              )}

              {/* 1. Font Size Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-stone-600">
                    {isDoubleSided
                      ? fontTargetSide === 'front'
                        ? 'Font Size (Side 1)'
                        : 'Font Size (Side 2)'
                      : 'Font Size'}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActiveFontPt(activeFontPt - 0.2)}
                      aria-label="Decrease font size"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                      <input
                        type="number"
                        min={MIN_FONT_PT}
                        max={MAX_FONT_PT}
                        step={0.1}
                        value={Number(activeFontPt.toFixed(1))}
                        onChange={(e) => {
                          const parsed = parseFloat(e.target.value);
                          if (!Number.isNaN(parsed)) {
                            setActiveFontPt(parsed);
                          }
                        }}
                        aria-label="Manual font size in points"
                        className="font-mono-tabular w-11 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                      />
                      <span className="ml-0.5 text-[11px] text-stone-400">pt</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setActiveFontPt(activeFontPt + 0.2)}
                      aria-label="Increase font size"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={MIN_FONT_PT}
                  max={MAX_FONT_PT}
                  step={0.1}
                  value={activeFontPt}
                  onChange={(e) => setActiveFontPt(parseFloat(e.target.value))}
                  aria-label="Font size slider"
                  className="w-full accent-stone-900"
                />
                <div className="mt-1 flex justify-between text-[11px] text-stone-400">
                  <span>5.5 pt</span>
                  <span>12 pt</span>
                  <span>20 pt</span>
                  <span>28 pt</span>
                </div>
              </div>

              {/* 2. Leading (Line Height) Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xs font-medium text-stone-600">Leading</span>
                    <span className="font-mono-tabular text-[11px] text-stone-400">
                      ({(activeFontPt * config.lineHeight).toFixed(1)} pt)
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onUpdate({ lineHeight: clampLeading(config.lineHeight - 0.04) })}
                      aria-label="Decrease leading"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                      <input
                        type="number"
                        min={MIN_LEADING}
                        max={MAX_LEADING}
                        step={0.02}
                        value={Number(config.lineHeight.toFixed(2))}
                        onChange={(e) => {
                          const parsed = parseFloat(e.target.value);
                          if (!Number.isNaN(parsed)) {
                            onUpdate({ lineHeight: clampLeading(parsed) });
                          }
                        }}
                        aria-label="Leading multiplier"
                        className="font-mono-tabular w-11 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                      />
                      <span className="ml-0.5 text-[11px] text-stone-400">×</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => onUpdate({ lineHeight: clampLeading(config.lineHeight + 0.04) })}
                      aria-label="Increase leading"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={MIN_LEADING}
                  max={MAX_LEADING}
                  step={0.02}
                  value={config.lineHeight}
                  onChange={(e) => onUpdate({ lineHeight: clampLeading(parseFloat(e.target.value)) })}
                  aria-label="Leading slider"
                  className="w-full accent-stone-900"
                />
                <div className="mt-1 flex justify-between text-[11px] text-stone-400">
                  <span>Tight 1.05×</span>
                  <span>1.38×</span>
                  <span>1.75×</span>
                  <span>Airy 2.20×</span>
                </div>
              </div>

              {/* 3. Tracking (Letter Spacing) Slider */}
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-stone-600">Tracking</span>
                    {(config.letterSpacingEm ?? 0) !== 0 && (
                      <button
                        type="button"
                        onClick={() => onUpdate({ letterSpacingEm: 0 })}
                        className="rounded border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900"
                        title="Reset tracking to 0"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          letterSpacingEm: clampTracking((config.letterSpacingEm ?? 0) - 0.005),
                        })
                      }
                      aria-label="Decrease tracking"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <label className="flex items-center rounded border border-stone-300 bg-white px-1.5 py-0.5 focus-within:border-stone-900">
                      <input
                        type="number"
                        min={MIN_TRACKING_EM}
                        max={MAX_TRACKING_EM}
                        step={0.005}
                        value={Number((config.letterSpacingEm ?? 0).toFixed(3))}
                        onChange={(e) => {
                          const parsed = parseFloat(e.target.value);
                          if (!Number.isNaN(parsed)) {
                            onUpdate({ letterSpacingEm: clampTracking(parsed) });
                          }
                        }}
                        aria-label="Tracking in em"
                        className="font-mono-tabular w-12 bg-transparent text-right text-xs font-semibold text-stone-900 focus:outline-none"
                      />
                      <span className="ml-0.5 text-[11px] text-stone-400">em</span>
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          letterSpacingEm: clampTracking((config.letterSpacingEm ?? 0) + 0.005),
                        })
                      }
                      aria-label="Increase tracking"
                      className="flex h-7 w-7 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={MIN_TRACKING_EM}
                  max={MAX_TRACKING_EM}
                  step={0.005}
                  value={config.letterSpacingEm ?? 0}
                  onChange={(e) =>
                    onUpdate({ letterSpacingEm: clampTracking(parseFloat(e.target.value)) })
                  }
                  aria-label="Tracking slider"
                  className="w-full accent-stone-900"
                />
                <div className="mt-1 flex justify-between text-[11px] text-stone-400">
                  <span>-0.05</span>
                  <span>0 em</span>
                  <span>+0.10</span>
                  <span>+0.20 em</span>
                </div>
              </div>

              {/* 4. Heading & Title Scale Slider */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-600">Heading & Title Scale</span>
                  <span className="font-mono-tabular font-medium text-stone-900">
                    {Math.round((config.headingScale ?? 1) * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.75}
                  max={1.45}
                  step={0.05}
                  value={config.headingScale ?? 1}
                  onChange={(e) => onUpdate({ headingScale: parseFloat(e.target.value) })}
                  aria-label="Heading scale slider"
                  className="w-full accent-stone-900"
                />
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Body Hebrew Font Family */}
            <div>
              <SectionHeading
                title="Body Hebrew Typeface"
                subtitle="12 curated book, siddur, calligraphic, Rashi, and editorial faces"
              />
              <div className="mb-2.5 grid grid-cols-4 gap-1 rounded-lg bg-stone-200/60 p-1">
                {(
                  [
                    { id: 'all', label: 'All (12)' },
                    { id: 'Traditional Siddur', label: 'Siddur' },
                    { id: 'Scholarly & Script', label: 'Scholarly' },
                    { id: 'Refined Editorial', label: 'Editorial' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFontCategoryFilter(cat.id)}
                    className={`rounded-md px-1.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors ${
                      fontCategoryFilter === cat.id
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {filteredFonts.map((font) => {
                  const active = config.hebrewFont === font.id;
                  return (
                    <button
                      key={font.id}
                      type="button"
                      onClick={() => onUpdate({ hebrewFont: font.id as HebrewFontId })}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-stone-900">{font.name}</div>
                          <div className="text-xs text-stone-500">{font.category}</div>
                        </div>
                        <div
                          dir="rtl"
                          className="shrink-0 text-lg text-stone-900"
                          style={{ fontFamily: font.family }}
                        >
                          שְׁמַע יִשְׂרָאֵל
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Alternating Paragraph Fonts for Easy Tracking */}
            <div className="space-y-3">
              <SectionHeading
                title="Paragraph Font Alternation"
                subtitle="Alternate between two refined Hebrew fonts across consecutive paragraphs"
              />
              <ToggleRow
                label="Alternate Fonts Between Paragraphs"
                hebrewHint="גיוון בין פסקאות"
                checked={config.alternateParagraphFonts}
                onChange={() =>
                  onUpdate({ alternateParagraphFonts: !config.alternateParagraphFonts })
                }
              />
              {config.alternateParagraphFonts && (
                <div className="space-y-3 rounded-lg border border-stone-200 bg-white/75 p-3">
                  <div>
                    <span className="mb-1.5 block text-[11px] font-semibold tracking-wider text-stone-500 uppercase">
                      Curated Professional Pairings
                    </span>
                    <div className="grid grid-cols-2 gap-1.5">
                      {FONT_PAIRING_PRESETS.map((pair) => {
                        const isPairActive =
                          config.hebrewFont === pair.primary &&
                          config.secondaryHebrewFont === pair.secondary;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            onClick={() =>
                              onUpdate({
                                hebrewFont: pair.primary,
                                secondaryHebrewFont: pair.secondary,
                              })
                            }
                            className={`rounded-md border px-2 py-1.5 text-left text-[11px] transition-colors ${
                              isPairActive
                                ? 'border-stone-900 bg-white font-semibold text-stone-950 shadow-xs'
                                : 'border-stone-200 bg-white/60 text-stone-700 hover:border-stone-300 hover:bg-white'
                            }`}
                          >
                            {pair.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-stone-600">
                      Secondary Paragraph Typeface
                    </label>
                    <select
                      value={config.secondaryHebrewFont}
                      onChange={(e) =>
                        onUpdate({ secondaryHebrewFont: e.target.value as HebrewFontId })
                      }
                      className="w-full rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                    >
                      {HEBREW_FONTS.map((font) => (
                        <option key={font.id} value={font.id}>
                          {font.name} ({font.category})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div
                    dir="rtl"
                    className="space-y-1.5 rounded border border-stone-200/80 bg-[#FAF6EE] px-2.5 py-2 text-xs text-stone-800"
                    style={{
                      lineHeight: config.lineHeight,
                      letterSpacing: `${config.letterSpacingEm ?? 0}em`,
                    }}
                  >
                    <p style={{ fontFamily: getFontFamily(config.hebrewFont) }}>
                      <span className="font-bold text-stone-950">מוֹדֶה</span> אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם
                    </p>
                    <p
                      style={{
                        fontFamily: getFontFamily(
                          config.secondaryHebrewFont !== config.hebrewFont
                            ? config.secondaryHebrewFont
                            : config.hebrewFont === 'noto_serif_hebrew'
                            ? 'david_libre'
                            : 'noto_serif_hebrew'
                        ),
                      }}
                    >
                      <span className="font-bold text-stone-950">בָּרוּךְ</span> אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Individual Per-Paragraph Font Overrides */}
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <SectionHeading
                  title="Per-Paragraph Fonts"
                  subtitle="Set a different Hebrew typeface for any individual prayer or paragraph"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleApplyEditorialMix}
                  className="rounded-md border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                  title="Assign a curated multi-font hierarchy across each paragraph"
                >
                  Apply Multi-Font Mix
                </button>
                {customParagraphFontCount > 0 && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ paragraphFonts: {} })}
                    className="text-[11px] font-medium text-stone-500 underline underline-offset-2 hover:text-stone-900"
                  >
                    Reset All ({customParagraphFontCount})
                  </button>
                )}
              </div>

              <div className="space-y-1.5">
                {visibleParagraphFontItems.map((item) => {
                  const assignedId = config.paragraphFonts?.[item.key] ?? '';
                  const previewFamily = getFontFamily(assignedId || config.hebrewFont);
                  const isCustom = Boolean(assignedId);
                  return (
                    <div
                      key={item.key}
                      className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 transition-colors ${
                        isCustom
                          ? 'border-stone-400 bg-white shadow-2xs'
                          : 'border-stone-200/90 bg-white/55'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[11.5px] font-semibold text-stone-800">
                          {item.label}
                        </div>
                        <div
                          dir="rtl"
                          className="truncate text-right text-xs text-stone-600"
                          style={{ fontFamily: previewFamily }}
                        >
                          {item.hebrew}
                        </div>
                      </div>
                      <select
                        value={assignedId}
                        onChange={(e) => handleSetParagraphFont(item.key, e.target.value)}
                        aria-label={`Font for ${item.label}`}
                        className={`w-[138px] shrink-0 rounded border px-2 py-1 text-[11px] focus:border-stone-900 focus:outline-none ${
                          isCustom
                            ? 'border-stone-800 bg-white font-semibold text-stone-950'
                            : 'border-stone-300 bg-white text-stone-600'
                        }`}
                      >
                        <option value="">Auto (Default)</option>
                        {HEBREW_FONTS.map((font) => (
                          <option key={font.id} value={font.id}>
                            {font.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Display Heading Font */}
            <div>
              <SectionHeading title="Heading & Title Typeface" />
              <select
                value={config.headingFont}
                onChange={(e) => onUpdate({ headingFont: e.target.value as HebrewFontId })}
                className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
              >
                {HEBREW_FONTS.map((font) => (
                  <option key={font.id} value={font.id}>
                    {font.name} ({font.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Text Alignment & Traditional Typography Options */}
            <div>
              <SectionHeading title="Text Alignment" />
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/60 p-1">
                {(
                  [
                    { id: 'right', label: 'Right', icon: AlignRight },
                    { id: 'justify', label: 'Justify', icon: AlignJustify },
                    { id: 'center', label: 'Center', icon: AlignCenter },
                  ] as {
                    id: TextAlignMode;
                    label: string;
                    icon: React.ComponentType<{ className?: string }>;
                  }[]
                ).map((a) => {
                  const Icon = a.icon;
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => onUpdate({ textAlign: a.id })}
                      className={`flex items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${
                        config.textAlign === a.id
                          ? 'bg-white text-stone-950 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{a.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-stone-200/60">
              <ToggleRow
                label="Show Nikud (Vowels)"
                hebrewHint="נִקּוּד"
                checked={config.showNikud}
                onChange={() => onUpdate({ showNikud: !config.showNikud })}
              />
              <ToggleRow
                label="Emphasize Opening Words"
                hebrewHint="מילת פתיחה"
                checked={config.emphasizeOpeningWords}
                onChange={() =>
                  onUpdate({ emphasizeOpeningWords: !config.emphasizeOpeningWords })
                }
              />
              <ToggleRow
                label="Enlarge Shema Ayin & Dalet"
                hebrewHint="ע׳ ד׳ רבתי"
                checked={config.enlargeShemaLetters}
                onChange={() =>
                  onUpdate({ enlargeShemaLetters: !config.enlargeShemaLetters })
                }
              />
            </div>
          </>
        )}

        {activeTab === 'layout' && (
          <>
            {/* Single-Sided vs Double-Sided Duplex */}
            <div>
              <SectionHeading
                title="Duplex / Print Sides"
                subtitle="Print both prayers on 1 sheet, or Front & Back large print"
              />
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'single', label: 'Single-Sided', sub: '1 US Letter Page' },
                    { id: 'double', label: 'Double-Sided', sub: 'Front Birkot · Back Shema' },
                  ] as { id: PrintSides; label: string; sub: string }[]
                ).map((s) => {
                  const active = config.printSides === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => onSetPrintSides(s.id)}
                      className={`rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      <div className="text-xs font-semibold text-stone-900">{s.label}</div>
                      <div className="mt-0.5 text-[11px] text-stone-500">{s.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Orientation */}
            <div>
              <SectionHeading
                title="US Letter Orientation"
                subtitle="Exact 8.5 × 11 in print dimensions"
              />
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'portrait', label: 'Portrait', dims: '8.5 × 11 in' },
                    { id: 'landscape', label: 'Landscape', dims: '11 × 8.5 in' },
                  ] as { id: Orientation; label: string; dims: string }[]
                ).map((o) => {
                  const active = config.orientation === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => onUpdate({ orientation: o.id })}
                      className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      <span
                        className={`shrink-0 rounded-[2px] border ${
                          active
                            ? 'border-stone-900 bg-stone-900/10'
                            : 'border-stone-400 bg-stone-100'
                        }`}
                        style={{
                          width: o.id === 'portrait' ? '16px' : '22px',
                          height: o.id === 'portrait' ? '22px' : '16px',
                        }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-stone-900">{o.label}</div>
                        <div className="font-mono-tabular text-[11px] text-stone-500">
                          {o.dims}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Column Layout */}
            <div>
              <SectionHeading
                title="Column Architecture"
                subtitle="In RTL Hebrew, reading begins on the right column"
              />
              <div className="space-y-2">
                {(
                  [
                    {
                      id: 'split_sections',
                      label: 'Side-by-Side Sections',
                      desc: 'Birkot HaShachar on right, Kriat Shema on left',
                    },
                    {
                      id: 'two_column',
                      label: 'Two Flowing Columns',
                      desc: 'Balanced newspaper-style continuous flow',
                    },
                    {
                      id: 'single',
                      label: 'Single Full Column',
                      desc: 'Classic broadsheet ideal for large-print cards',
                    },
                  ] as { id: ColumnLayout; label: string; desc: string }[]
                ).map((col) => {
                  const active = config.columnLayout === col.id;
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => onUpdate({ columnLayout: col.id })}
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      <div className="text-sm font-semibold text-stone-900">{col.label}</div>
                      <div className="text-xs text-stone-500">{col.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Page Margins */}
            <div>
              <SectionHeading title="Page Margins" />
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/60 p-1">
                {(
                  [
                    { id: 'narrow', label: 'Narrow' },
                    { id: 'standard', label: 'Standard' },
                    { id: 'generous', label: 'Generous' },
                  ] as { id: MarginSize; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onUpdate({ marginSize: m.id })}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      config.marginSize === m.id
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Header Style */}
            <div>
              <SectionHeading title="Header Composition" />
              <div className="grid grid-cols-3 gap-1 rounded-lg bg-stone-200/60 p-1">
                {(
                  [
                    { id: 'medallion', label: 'Centered' },
                    { id: 'archival', label: 'Archival' },
                    { id: 'minimal', label: 'Minimal' },
                  ] as { id: HeaderStyle; label: string }[]
                ).map((h) => (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => onUpdate({ headerStyle: h.id })}
                    className={`rounded-md px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      config.headerStyle === h.id
                        ? 'bg-white text-stone-950 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {h.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Section Dividers & Blessing Markers */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <SectionHeading title="Section Divider" />
                <select
                  value={config.dividerStyle}
                  onChange={(e) => onUpdate({ dividerStyle: e.target.value as DividerStyle })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  <option value="ornamental">Ornamental</option>
                  <option value="diamond">Diamond Rule</option>
                  <option value="hairline">Hairline</option>
                  <option value="none">None</option>
                </select>
              </div>
              <div>
                <SectionHeading title="Blessing Marker" />
                <select
                  value={config.blessingMarker}
                  onChange={(e) => onUpdate({ blessingMarker: e.target.value as BlessingMarker })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  <option value="diamond">Diamond ◆</option>
                  <option value="hebrew_numerals">Hebrew א׳ ב׳</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>

            <div className="divide-y divide-stone-200/60 pt-1">
              <ToggleRow
                label="Flow Morning Blessings Inline"
                checked={config.compactBlessings}
                onChange={() => onUpdate({ compactBlessings: !config.compactBlessings })}
              />
              <ToggleRow
                label="Show Margins & Column Guides"
                checked={!previewMode}
                onChange={onTogglePreviewMode}
              />
            </div>
          </>
        )}

        {activeTab === 'paper' && (
          <>
            {/* Curated Paper Stock Swatches */}
            <div>
              <SectionHeading
                title="Paper Appearance"
                subtitle="Select an archival paper stock and surface finish for your US Letter card"
              />
              <div className="grid grid-cols-2 gap-2.5">
                {PAPER_STOCKS.map((stock) => {
                  const isSelected =
                    config.colors.paperBg.toLowerCase() === stock.paperBg.toLowerCase() &&
                    config.paperTexture === stock.texture;
                  const swatchGrainClass =
                    TEXTURE_PATTERN_OPTIONS.find((t) => t.id === stock.texture)?.className ?? '';

                  return (
                    <button
                      key={stock.id}
                      type="button"
                      onClick={() => handleApplyPaperStock(stock)}
                      className={`group rounded-lg border p-2.5 text-left transition-colors ${
                        isSelected
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      {/* Live Tactile Paper Swatch */}
                      <div
                        className="relative mb-2 h-12 w-full overflow-hidden rounded-sm border border-stone-300/80"
                        style={{ backgroundColor: stock.paperBg }}
                      >
                        {swatchGrainClass && (
                          <div
                            aria-hidden="true"
                            className={`absolute inset-0 ${swatchGrainClass}`}
                            style={{ opacity: Math.max(0.55, stock.intensity / 100) }}
                          />
                        )}
                        {stock.vignette && (
                          <div
                            aria-hidden="true"
                            className="paper-vignette-soft absolute inset-0"
                          />
                        )}
                        <div className="relative z-10 flex h-full items-center justify-center">
                          <span
                            dir="rtl"
                            className="text-xs font-semibold text-stone-700/80"
                            style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                          >
                            שְׁמַע
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate text-xs font-semibold text-stone-900">
                          {stock.name}
                        </span>
                        {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-stone-900" />}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-stone-500">
                        {stock.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Independent Surface Grain Selector */}
            <div>
              <SectionHeading
                title="Surface Texture Pattern"
                subtitle="Combine any paper texture with your chosen sheet color"
              />
              <div className="grid grid-cols-2 gap-1.5">
                {TEXTURE_PATTERN_OPTIONS.map((t) => {
                  const active = config.paperTexture === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() =>
                        onUpdate({
                          paperTexture: t.id,
                          paperTextureIntensity:
                            t.id === 'matte'
                              ? 0
                              : config.paperTextureIntensity === 0
                              ? 70
                              : config.paperTextureIntensity,
                        })
                      }
                      className={`rounded-md border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-stone-900 bg-white text-stone-950 shadow-xs'
                          : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:text-stone-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grain Intensity Slider & Soft Edge Vignette */}
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-wider text-stone-700 uppercase">
                    Texture Intensity
                  </span>
                  <span className="font-mono-tabular font-medium text-stone-900">
                    {config.paperTexture === 'matte' ? 0 : config.paperTextureIntensity ?? 70}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  disabled={config.paperTexture === 'matte'}
                  value={config.paperTexture === 'matte' ? 0 : config.paperTextureIntensity ?? 70}
                  onChange={(e) =>
                    onUpdate({ paperTextureIntensity: parseInt(e.target.value, 10) })
                  }
                  aria-label="Paper texture grain intensity"
                  className="w-full accent-stone-900 disabled:opacity-40"
                />
                <div className="mt-1 flex justify-between text-[11px] text-stone-400">
                  <span>Smooth</span>
                  <span>Subtle</span>
                  <span>Rich Grain</span>
                </div>
              </div>

              <ToggleRow
                label="Soft Archival Edge Vignette"
                checked={config.paperVignette}
                onChange={() => onUpdate({ paperVignette: !config.paperVignette })}
              />
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Custom Paper Stock Tint */}
            <div>
              <SectionHeading title="Custom Paper Tint" />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-stone-700">Sheet Background Color</span>
                <label className="flex cursor-pointer items-center gap-2 rounded-md border border-stone-200 bg-white px-2.5 py-1.5">
                  <input
                    type="color"
                    value={config.colors.paperBg}
                    onChange={(e) => onUpdateColor('paperBg', e.target.value)}
                    className="h-4 w-5 cursor-pointer border-0 bg-transparent p-0"
                  />
                  <span className="font-mono-tabular text-[11px] uppercase text-stone-600">
                    {config.colors.paperBg}
                  </span>
                </label>
              </div>
            </div>
          </>
        )}

        {activeTab === 'design' && (
          <>
            {/* Curated Visual Themes */}
            <div>
              <SectionHeading
                title="Curated Press Editions"
                subtitle="One-click combinations of paper, ink, frame, and type"
              />
              <div className="grid grid-cols-2 gap-2.5">
                {DESIGN_PRESETS.map((preset) => {
                  const active = config.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className={`group rounded-lg border p-2.5 text-left transition-colors ${
                        active
                          ? 'border-stone-900 bg-white shadow-xs'
                          : 'border-stone-200 bg-transparent hover:border-stone-300 hover:bg-white/60'
                      }`}
                    >
                      {/* Mini Swatch Preview */}
                      <div
                        className="mb-2 flex h-11 items-center justify-center rounded-sm border"
                        style={{
                          backgroundColor: preset.colors.paperBg,
                          borderColor: `${preset.colors.accentColor}88`,
                        }}
                      >
                        <div
                          className="flex h-8 w-[84%] items-center justify-center border"
                          style={{ borderColor: `${preset.colors.accentColor}66` }}
                        >
                          <span
                            dir="rtl"
                            className="text-sm font-bold"
                            style={{
                              color: preset.colors.headingColor,
                              fontFamily: "'Frank Ruhl Libre', serif",
                            }}
                          >
                            בָּרוּךְ אַתָּה
                          </span>
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-stone-900">{preset.name}</div>
                      <div className="mt-0.5 truncate text-[11px] text-stone-500">
                        {preset.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Decorative Border Frame & Size Controls */}
            <div className="space-y-4">
              <div>
                <SectionHeading
                  title="Decorative Border Frame"
                  subtitle="Choose a fine-press Judaica frame or upload your own SVG / PNG border"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  {BORDER_OPTIONS.map((b) => {
                    const active = config.borderStyle === b.id;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => onUpdate({ borderStyle: b.id })}
                        className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left transition-colors ${
                          active
                            ? 'border-stone-900 bg-white text-stone-950 shadow-xs'
                            : 'border-stone-200 text-stone-700 hover:border-stone-300 hover:bg-white/60 hover:text-stone-950'
                        }`}
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-stone-200/90"
                          style={{ backgroundColor: config.colors.paperBg }}
                        >
                          <BorderCornerPreview style={b.id} color={config.colors.accentColor} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[11.5px] font-semibold leading-tight">
                            {b.label}
                          </span>
                          {b.tag && (
                            <span className="block text-[10px] font-normal text-stone-400">
                              {b.tag}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Border Image Uploader */}
              {config.borderStyle === 'custom_upload' && (
                <div className="rounded-lg border border-stone-200 bg-white/80 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-stone-800">
                      Custom Border Artwork
                    </span>
                    {config.customBorderImage && (
                      <button
                        type="button"
                        onClick={() => onUpdate({ customBorderImage: undefined })}
                        className="text-[11px] font-medium text-stone-500 underline underline-offset-2 hover:text-stone-900"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <label className="flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-stone-300 bg-[#FBF9F5] px-3 py-2.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:bg-white hover:text-stone-950">
                    <Upload className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {config.customBorderImage
                        ? 'Replace Custom Border (SVG / PNG)'
                        : 'Upload Border Frame (SVG / PNG)'}
                    </span>
                    <input
                      type="file"
                      accept="image/svg+xml,image/png,image/webp"
                      onChange={handleCustomBorderUpload}
                      className="sr-only"
                    />
                  </label>
                  <p className="mt-1.5 text-[11px] text-stone-500">
                    Use a transparent PNG or vector SVG border frame; it stretches cleanly to your US Letter sheet inset.
                  </p>
                </div>
              )}

              {/* Border Size & Edge Inset Sliders */}
              {config.borderStyle !== 'none' && (
                <div className="space-y-3.5 rounded-lg border border-stone-200/90 bg-white/75 p-3">
                  {/* Border Size / Weight Slider */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-stone-700">
                          {config.borderStyle === 'custom_upload'
                            ? 'Border Opacity'
                            : 'Border Size & Weight'}
                        </span>
                        {(config.borderSize ?? 1) !== 1 && (
                          <button
                            type="button"
                            onClick={() => onUpdate({ borderSize: 1 })}
                            className="rounded border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate({
                              borderSize: clampBorderSize((config.borderSize ?? 1) - 0.1),
                            })
                          }
                          aria-label="Decrease border size"
                          className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono-tabular min-w-[42px] text-center text-xs font-semibold text-stone-900">
                          {(config.borderSize ?? 1).toFixed(1)}×
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate({
                              borderSize: clampBorderSize((config.borderSize ?? 1) + 0.1),
                            })
                          }
                          aria-label="Increase border size"
                          className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={MIN_BORDER_SIZE}
                      max={MAX_BORDER_SIZE}
                      step={0.1}
                      value={config.borderSize ?? 1}
                      onChange={(e) =>
                        onUpdate({ borderSize: clampBorderSize(parseFloat(e.target.value)) })
                      }
                      aria-label="Border size slider"
                      className="w-full accent-stone-900"
                    />
                    <div className="mt-0.5 flex justify-between text-[10.5px] text-stone-400">
                      <span>Fine 0.5×</span>
                      <span>1.0×</span>
                      <span>Bold 1.8×</span>
                      <span>2.5×</span>
                    </div>
                  </div>

                  {/* Border Edge Inset Slider */}
                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-medium text-stone-700">Edge Inset</span>
                        {(config.borderInset ?? 20) !== 20 && (
                          <button
                            type="button"
                            onClick={() => onUpdate({ borderInset: 20 })}
                            className="rounded border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-stone-500 transition-colors hover:border-stone-300 hover:text-stone-900"
                          >
                            Reset
                          </button>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate({
                              borderInset: clampBorderInset((config.borderInset ?? 20) - 2),
                            })
                          }
                          aria-label="Decrease border edge inset"
                          className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="font-mono-tabular min-w-[42px] text-center text-xs font-semibold text-stone-900">
                          {config.borderInset ?? 20}px
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate({
                              borderInset: clampBorderInset((config.borderInset ?? 20) + 2),
                            })
                          }
                          aria-label="Increase border edge inset"
                          className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={MIN_BORDER_INSET}
                      max={MAX_BORDER_INSET}
                      step={2}
                      value={config.borderInset ?? 20}
                      onChange={(e) =>
                        onUpdate({ borderInset: clampBorderInset(parseInt(e.target.value, 10)) })
                      }
                      aria-label="Border edge inset slider"
                      className="w-full accent-stone-900"
                    />
                    <div className="mt-0.5 flex justify-between text-[10.5px] text-stone-400">
                      <span>Close 8px</span>
                      <span>20px</span>
                      <span>Inset 44px</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Top Emblem & Paper Texture */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <SectionHeading title="Header Emblem" />
                <select
                  value={config.emblemStyle}
                  onChange={(e) => onUpdate({ emblemStyle: e.target.value as EmblemStyle })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  {EMBLEM_OPTIONS.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <SectionHeading title="Paper Finish" />
                <select
                  value={config.paperTexture}
                  onChange={(e) => onUpdate({ paperTexture: e.target.value as PaperTexture })}
                  className="w-full rounded-md border border-stone-300 bg-white px-2.5 py-2 text-xs text-stone-900 focus:border-stone-900 focus:outline-none"
                >
                  {TEXTURE_PATTERN_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="h-px bg-stone-200/80" />

            {/* Custom Color Palette */}
            <div>
              <SectionHeading title="Custom Ink & Paper Colors" />
              <div className="space-y-2.5">
                {(
                  [
                    { key: 'paperBg', label: 'Paper Stock' },
                    { key: 'inkColor', label: 'Body Ink' },
                    { key: 'headingColor', label: 'Titles & Openings' },
                    { key: 'accentColor', label: 'Frame & Ornaments' },
                    { key: 'mutedColor', label: 'Notes & Translations' },
                  ] as { key: keyof CardConfig['colors']; label: string }[]
                ).map(({ key, label }) => (
                  <div key={key} className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-stone-700">{label}</span>
                    <label className="flex cursor-pointer items-center gap-2 rounded-md border border-stone-200 bg-white px-2 py-1">
                      <input
                        type="color"
                        value={config.colors[key]}
                        onChange={(e) => onUpdateColor(key, e.target.value)}
                        className="h-4 w-5 cursor-pointer border-0 bg-transparent p-0"
                      />
                      <span className="font-mono-tabular text-[11px] uppercase text-stone-600">
                        {config.colors[key]}
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'saved' && (
          <>
            {/* Save Current Configuration Form */}
            <form onSubmit={handleSaveSubmit} className="space-y-3">
              <SectionHeading
                title="Save Current Configuration"
                subtitle="Store your current typography, layout, and visual styling for one-click reuse"
              />

              <div>
                <label
                  htmlFor="saved-preset-name"
                  className="mb-1 block text-xs font-medium text-stone-600"
                >
                  Preset Name
                </label>
                <div className="flex gap-2">
                  <input
                    id="saved-preset-name"
                    type="text"
                    value={presetName}
                    onChange={(e) => setPresetName(e.target.value)}
                    placeholder="e.g. Shabbos Large Print"
                    maxLength={48}
                    className="min-w-0 flex-1 rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!presetName.trim()}
                    className="shrink-0 rounded-md bg-stone-900 px-3.5 py-2 text-xs font-semibold text-stone-50 whitespace-nowrap transition-colors hover:bg-stone-800 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
                  >
                    Save Preset
                  </button>
                </div>
              </div>

              <div className="text-xs text-stone-500">
                <span>{currentFontName}</span>
                <span aria-hidden="true"> · </span>
                <span className="font-mono-tabular">{config.fontSizePt.toFixed(1)} pt</span>
                <span aria-hidden="true"> · </span>
                <span>{config.orientation === 'portrait' ? 'Portrait' : 'Landscape'}</span>
                <span aria-hidden="true"> · </span>
                <span>{COLUMN_LAYOUT_LABELS[config.columnLayout]}</span>
              </div>

              <ToggleRow
                label="Also save Nusach & prayer sections"
                checked={includeLiturgy}
                onChange={() => setIncludeLiturgy((prev) => !prev)}
              />
            </form>

            <div className="h-px bg-stone-200/80" />

            {/* Undo Deletion Strip */}
            {recentlyDeletedPreset && (
              <div className="flex items-center justify-between gap-2 rounded-md border border-stone-300 bg-white px-3 py-2 text-xs text-stone-700">
                <span className="truncate">
                  Removed <strong className="font-semibold text-stone-900">{recentlyDeletedPreset.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={onUndoDeletePreset}
                  className="shrink-0 font-semibold text-stone-950 underline underline-offset-2 hover:text-stone-700"
                >
                  Undo
                </button>
              </div>
            )}

            {/* Saved Presets Library */}
            <div>
              <SectionHeading
                title="Saved Presets"
                subtitle={
                  savedPresets.length === 0
                    ? 'No saved presets yet'
                    : `${savedPresets.length} stored ${savedPresets.length === 1 ? 'configuration' : 'configurations'}`
                }
              />

              {savedPresets.length === 0 ? (
                <div className="rounded-lg border border-dashed border-stone-300 bg-white/50 px-4 py-6 text-center">
                  <Bookmark className="mx-auto mb-2 h-5 w-5 text-stone-400" />
                  <p className="text-xs font-medium text-stone-700">
                    Your personal preset shelf is empty
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-500">
                    Name your favorite combination of Hebrew typeface, print scale, columns, and frame above to switch layouts in one click.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {savedPresets.map((preset) => {
                    const isActive = activeSavedPresetId === preset.id;
                    const isEditing = editingId === preset.id;
                    const isJustUpdated = justUpdatedId === preset.id;
                    const fontInfo = HEBREW_FONTS.find((f) => f.id === preset.style.hebrewFont);
                    const fontFamily = getFontFamily(preset.style.hebrewFont);

                    return (
                      <div
                        key={preset.id}
                        className={`rounded-lg border p-3 transition-colors ${
                          isActive
                            ? 'border-stone-900 bg-white shadow-xs'
                            : 'border-stone-200 bg-white/60 hover:border-stone-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Mini Specimen Preview */}
                          <button
                            type="button"
                            onClick={() => onApplySavedPreset(preset)}
                            className="flex h-12 w-16 shrink-0 items-center justify-center rounded-sm border transition-opacity hover:opacity-90"
                            style={{
                              backgroundColor: preset.style.colors.paperBg,
                              borderColor: `${preset.style.colors.accentColor}88`,
                            }}
                            title={`Apply "${preset.name}"`}
                          >
                            <span
                              dir="rtl"
                              className="text-xs font-bold"
                              style={{
                                color: preset.style.colors.headingColor,
                                fontFamily,
                              }}
                            >
                              שְׁמַע
                            </span>
                          </button>

                          {/* Title & Quiet Metadata */}
                          <div className="min-w-0 flex-1">
                            {isEditing ? (
                              <div className="flex items-center gap-1">
                                <input
                                  type="text"
                                  value={editingName}
                                  onChange={(e) => setEditingName(e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      commitRename(preset.id);
                                    } else if (e.key === 'Escape') {
                                      setEditingId(null);
                                      setEditingName('');
                                    }
                                  }}
                                  autoFocus
                                  maxLength={48}
                                  className="min-w-0 flex-1 rounded border border-stone-400 bg-white px-2 py-0.5 text-xs font-medium text-stone-900 focus:border-stone-900 focus:outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => commitRename(preset.id)}
                                  aria-label="Save new preset name"
                                  className="rounded p-1 text-stone-700 hover:bg-stone-100 hover:text-stone-950"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingId(null);
                                    setEditingName('');
                                  }}
                                  aria-label="Cancel rename"
                                  className="rounded p-1 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-baseline justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => onApplySavedPreset(preset)}
                                  className="truncate text-left text-sm font-semibold text-stone-900 hover:underline"
                                >
                                  {preset.name}
                                </button>
                                {isActive && (
                                  <span className="shrink-0 text-[11px] font-semibold text-stone-600">
                                    Active
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-stone-500">
                              <span>{fontInfo?.name ?? preset.style.hebrewFont}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono-tabular">
                                {preset.style.fontSizePt.toFixed(1)} pt
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {preset.style.orientation === 'portrait' ? 'Portrait' : 'Landscape'}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{COLUMN_LAYOUT_LABELS[preset.style.columnLayout]}</span>
                              {preset.liturgy && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{NUSACH_META[preset.liturgy.nusach].shortLabel}</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Preset Actions */}
                        <div className="mt-2.5 flex items-center justify-between border-t border-stone-200/70 pt-2">
                          <button
                            type="button"
                            onClick={() => onApplySavedPreset(preset)}
                            className="text-xs font-semibold text-stone-900 hover:underline"
                          >
                            Apply Layout
                          </button>

                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleOverwrite(preset.id)}
                              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-stone-950"
                              title="Update this preset with your current canvas settings"
                            >
                              {isJustUpdated ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-700" />
                                  <span className="text-emerald-800">Updated</span>
                                </>
                              ) : (
                                <>
                                  <RefreshCw className="h-3 w-3" />
                                  <span>Update</span>
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => startEditing(preset)}
                              aria-label={`Rename ${preset.name}`}
                              title="Rename preset"
                              className="rounded p-1 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-950"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteSavedPreset(preset.id)}
                              aria-label={`Delete ${preset.name}`}
                              title="Delete preset"
                              className="rounded p-1 text-stone-500 transition-colors hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Persistent Manual Font Size Quick-Adjust Footer */}
      <div className="shrink-0 border-t border-stone-200 bg-[#F6F3EC] px-5 py-3">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold tracking-wider text-stone-700 uppercase">
              Font Size
            </span>
            {isDoubleSided && (
              <div className="flex items-center gap-0.5 rounded bg-stone-200/80 p-0.5">
                <button
                  type="button"
                  onClick={() => setFontTargetSide('front')}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                    fontTargetSide === 'front'
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Front
                </button>
                <button
                  type="button"
                  onClick={() => setFontTargetSide('back')}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold transition-colors ${
                    fontTargetSide === 'back'
                      ? 'bg-white text-stone-950 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Back
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveFontPt(activeFontPt - 0.2)}
              aria-label="Decrease font size"
              className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="font-mono-tabular min-w-[46px] text-center text-xs font-semibold text-stone-900">
              {activeFontPt.toFixed(1)} pt
            </span>
            <button
              type="button"
              onClick={() => setActiveFontPt(activeFontPt + 0.2)}
              aria-label="Increase font size"
              className="flex h-6 w-6 items-center justify-center rounded border border-stone-300 bg-white text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        </div>
        <input
          type="range"
          min={MIN_FONT_PT}
          max={MAX_FONT_PT}
          step={0.1}
          value={activeFontPt}
          onChange={(e) => setActiveFontPt(parseFloat(e.target.value))}
          aria-label="Quick manual font size adjustment slider"
          className="w-full accent-stone-900"
        />
      </div>
    </aside>
  );
};
