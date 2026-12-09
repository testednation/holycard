import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import {
  getKaddishLiturgy,
  KADDISH_TYPE_ORDER,
  KaddishBlockData,
  KaddishTypeMeta,
  StandaloneKaddishData,
} from './liturgy';
import {
  KaddishCardConfig,
  KaddishParagraphFontKey,
  KaddishSectionPageKey,
  KaddishTypeId,
} from './types';

interface KaddishCardSheetProps {
  config: KaddishCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  KaddishCardConfig['marginSize'],
  { top: number; sides: number; bottom: number }
> = {
  narrow: { top: 36, sides: 40, bottom: 32 },
  standard: { top: 46, sides: 50, bottom: 40 },
  generous: { top: 58, sides: 62, bottom: 50 },
};

function splitOpeningWord(text: string): { first: string; rest: string } {
  const trimmed = text.trimStart();
  const spaceIdx = trimmed.indexOf(' ');
  if (spaceIdx === -1) return { first: trimmed, rest: '' };
  return {
    first: trimmed.slice(0, spaceIdx),
    rest: trimmed.slice(spaceIdx),
  };
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

interface ZonePalette {
  title: string;
  bg: string;
  softWash: string;
  border: string;
  accent: string;
  codeBg: string;
  codeText: string;
}

export const KaddishCardSheet: React.FC<KaddishCardSheetProps> = ({
  config,
  pageFilter,
  previewMode = false,
  onOverflowChange,
}) => {
  const contentViewportRef = useRef<HTMLDivElement | null>(null);
  const contentInnerRef = useRef<HTMLDivElement | null>(null);

  const isPortrait = config.orientation === 'portrait';
  const sheetWidth = isPortrait ? 816 : 1056;
  const sheetHeight = isPortrait ? 1056 : 816;
  const margins = MARGIN_PX[config.marginSize];
  const isDarkPaper = isDarkHex(config.colors.paperBg);

  const bodyFont = getFontFamily(config.hebrewFont);
  const secondaryFont = getFontFamily(config.secondaryHebrewFont ?? config.hebrewFont);
  const headingFont = getFontFamily(config.headingFont);
  const alternateFonts = Boolean(config.alternateParagraphFonts);

  const fmt = (text: string) => {
    const withDivineName =
      config.divineName === 'heh'
        ? text.replace(/לַיְיָ/g, 'לַה׳').replace(/יְיָ/g, 'ה׳')
        : text;
    return config.showNikud ? withDivineName : stripNikud(withDivineName);
  };

  const liturgy = getKaddishLiturgy(config.nusach, config.aseretYemeiTeshuvah);
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: KaddishSectionPageKey) =>
    !pageFilter || (config.sectionPages?.[key] ?? 1) === pageFilter;

  const activeTranslationLangs: TranslationLanguage[] =
    config.translationLanguages && config.translationLanguages.length > 0
      ? config.translationLanguages
      : config.languageMode === 'hebrew_english'
      ? ['en']
      : [];
  const primaryTitleLang: TranslationLanguage = activeTranslationLangs[0] ?? 'en';
  const showEnglishTitles =
    config.languageMode === 'hebrew_titles' ||
    config.languageMode === 'hebrew_english' ||
    activeTranslationLangs.length > 0 ||
    Boolean(config.showTransliteration);
  const showTranslit = Boolean(config.showTransliteration);
  const translitStyle = config.transliterationStyle ?? 'sephardi';
  const auxFontScale = config.auxFontScale ?? 0.76;

  const hScale = config.headingScale ?? 1;
  const letterSpacingEm = config.letterSpacingEm ?? 0;
  const hebrewTracking = `${letterSpacingEm}em`;

  let paragraphIndex = 0;
  const resolveParagraphFont = (key: KaddishParagraphFontKey) => {
    const customId = config.paragraphFonts?.[key];
    if (customId) {
      paragraphIndex += 1;
      return getFontFamily(customId);
    }
    const idx = paragraphIndex;
    paragraphIndex += 1;
    if (!alternateFonts) return bodyFont;
    return idx % 2 === 0 ? bodyFont : secondaryFont;
  };

  useLayoutEffect(() => {
    const viewport = contentViewportRef.current;
    const inner = contentInnerRef.current;
    if (!viewport || !inner || !onOverflowChange) return;

    const measure = () => {
      const overflow = Math.max(0, Math.ceil(inner.scrollHeight - viewport.clientHeight));
      onOverflowChange(overflow);
    };

    measure();
    const timer = window.setTimeout(measure, 120);
    return () => window.clearTimeout(timer);
  });

  const makePalette = (light: ZonePalette, dark: ZonePalette): ZonePalette => {
    if (!config.colorCodeGuide) {
      return {
        title: config.colors.headingColor,
        bg: `${config.colors.accentColor}07`,
        softWash: `${config.colors.accentColor}0F`,
        border: `${config.colors.accentColor}34`,
        accent: config.colors.accentColor,
        codeBg: config.colors.headingColor,
        codeText: config.colors.paperBg,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const typePalettes: Record<KaddishTypeId, ZonePalette> = {
    chatziKaddish: makePalette(
      {
        title: '#1D3C6A',
        bg: 'rgba(29,60,106,0.042)',
        softWash: 'rgba(29,60,106,0.085)',
        border: 'rgba(29,60,106,0.26)',
        accent: '#28528F',
        codeBg: '#1D3C6A',
        codeText: '#FFFFFF',
      },
      {
        title: '#A3C4FA',
        bg: 'rgba(163,196,250,0.075)',
        softWash: 'rgba(163,196,250,0.14)',
        border: 'rgba(163,196,250,0.32)',
        accent: '#A3C4FA',
        codeBg: '#A3C4FA',
        codeText: '#141B29',
      }
    ),
    kaddishYatom: makePalette(
      {
        title: '#3B2D71',
        bg: 'rgba(59,45,113,0.045)',
        softWash: 'rgba(59,45,113,0.09)',
        border: 'rgba(59,45,113,0.28)',
        accent: '#524099',
        codeBg: '#3B2D71',
        codeText: '#FFFFFF',
      },
      {
        title: '#C7BBFA',
        bg: 'rgba(199,187,250,0.08)',
        softWash: 'rgba(199,187,250,0.15)',
        border: 'rgba(199,187,250,0.34)',
        accent: '#C7BBFA',
        codeBg: '#C7BBFA',
        codeText: '#141B29',
      }
    ),
    kaddishDrabanan: makePalette(
      {
        title: '#19543B',
        bg: 'rgba(25,84,59,0.048)',
        softWash: 'rgba(25,84,59,0.095)',
        border: 'rgba(25,84,59,0.28)',
        accent: '#237351',
        codeBg: '#19543B',
        codeText: '#FFFFFF',
      },
      {
        title: '#8CE0B8',
        bg: 'rgba(140,224,184,0.08)',
        softWash: 'rgba(140,224,184,0.15)',
        border: 'rgba(140,224,184,0.34)',
        accent: '#8CE0B8',
        codeBg: '#8CE0B8',
        codeText: '#141B29',
      }
    ),
    kaddishShalem: makePalette(
      {
        title: '#8C4B12',
        bg: 'rgba(140,75,18,0.05)',
        softWash: 'rgba(140,75,18,0.10)',
        border: 'rgba(140,75,18,0.30)',
        accent: '#B0611B',
        codeBg: '#8C4B12',
        codeText: '#FFFFFF',
      },
      {
        title: '#F5C77E',
        bg: 'rgba(245,199,126,0.085)',
        softWash: 'rgba(245,199,126,0.16)',
        border: 'rgba(245,199,126,0.36)',
        accent: '#F5C77E',
        codeBg: '#F5C77E',
        codeText: '#141B29',
      }
    ),
    kaddishHagadol: makePalette(
      {
        title: '#701F3B',
        bg: 'rgba(112,31,59,0.048)',
        softWash: 'rgba(112,31,59,0.095)',
        border: 'rgba(112,31,59,0.28)',
        accent: '#942B4F',
        codeBg: '#701F3B',
        codeText: '#FFFFFF',
      },
      {
        title: '#F0A3BE',
        bg: 'rgba(240,163,190,0.08)',
        softWash: 'rgba(240,163,190,0.15)',
        border: 'rgba(240,163,190,0.34)',
        accent: '#F0A3BE',
        codeBg: '#F0A3BE',
        codeText: '#141B29',
      }
    ),
  };

  const congPalette = makePalette(
    {
      title: '#8A2724',
      bg: 'rgba(138,39,36,0.055)',
      softWash: 'rgba(138,39,36,0.10)',
      border: 'rgba(138,39,36,0.32)',
      accent: '#A3302B',
      codeBg: '#8A2724',
      codeText: '#FFFFFF',
    },
    {
      title: '#F7ABA3',
      bg: 'rgba(247,171,163,0.09)',
      softWash: 'rgba(247,171,163,0.16)',
      border: 'rgba(247,171,163,0.36)',
      accent: '#F7ABA3',
      codeBg: '#F7ABA3',
      codeText: '#141B29',
    }
  );

  const renderStyledHebrew = (
    rawText: string,
    accentColor: string,
    emphasizeFirst = true
  ) => {
    const formatted = fmt(rawText);
    const parts = formatted.split(/(\[[^\]]+\])/g);
    let firstProcessed = !emphasizeFirst;

    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        const isCongCue =
          segment.includes('עוֹנִים') ||
          segment.includes('קָהָל') ||
          segment.includes('אָמֵן') ||
          segment.includes('בְּרִיךְ הוּא');
        const cueColor =
          config.highlightCongregation && isCongCue ? congPalette.title : accentColor;
        return (
          <span
            key={idx}
            style={{
              color: cueColor,
              fontWeight: 700,
              fontSize: '0.88em',
              backgroundColor:
                config.highlightCongregation && isCongCue
                  ? congPalette.softWash
                  : 'transparent',
              padding: config.highlightCongregation && isCongCue ? '0 3px' : undefined,
              borderRadius: '2px',
            }}
          >
            {segment}
          </span>
        );
      }
      if (!firstProcessed && config.emphasizeOpeningWords && segment.trim().length > 0) {
        firstProcessed = true;
        const { first, rest } = splitOpeningWord(segment);
        return (
          <React.Fragment key={idx}>
            <span style={{ fontWeight: 700, color: config.colors.headingColor }}>{first}</span>
            {rest}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{segment}</React.Fragment>;
    });
  };

  const grainClass =
    config.paperTexture === 'cotton'
      ? 'paper-grain-cotton'
      : config.paperTexture === 'laid'
      ? 'paper-grain-laid'
      : config.paperTexture === 'vellum'
      ? 'paper-grain-vellum'
      : config.paperTexture === 'parchment'
      ? 'paper-grain-parchment'
      : config.paperTexture === 'linen'
      ? 'paper-grain-linen'
      : '';

  const enabledTypes: KaddishTypeMeta[] = KADDISH_TYPE_ORDER.filter(
    (id) => config.sections[id]
  ).map((id) => liturgy.standalone[id].meta);

  const showFrontHeader = !pageFilter || pageFilter === 1;
  const defaultTitle =
    config.cardMode === 'unified_guide'
      ? 'סֵדֶר הַקַּדִּישִׁים הַשָּׁלֵם'
      : enabledTypes.length === 1
      ? enabledTypes[0].hebrewName
      : 'סֵדֶר הַקַּדִּישִׁים';
  const mainTitleHebrew = config.customHeaderTitle.trim() || defaultTitle;
  const subtitleBase = translateByKey(
    'sub_kaddish',
    primaryTitleLang,
    'Complete Color-Coded Kaddish Guide'
  );
  const subtitleText = `${subtitleBase} · ${nusachMeta.label}${
    config.aseretYemeiTeshuvah ? ' · Aseret Yemei Teshuvah' : ''
  }`;

  const renderLegendTable = () => {
    if (!config.sections.legend || !isOnPage('legend') || enabledTypes.length === 0) {
      return null;
    }

    return (
      <section
        className="rounded-md px-3 py-2"
        style={{
          backgroundColor: `${config.colors.accentColor}07`,
          border: `1px solid ${config.colors.accentColor}36`,
        }}
      >
        <div
          dir="rtl"
          className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${config.colors.accentColor}30` }}
        >
          <h2
            style={{
              fontFamily: headingFont,
              fontSize: `${Math.max(9.5, config.fontSizePt * 1.02 * hScale)}pt`,
              fontWeight: 700,
              color: config.colors.headingColor,
            }}
          >
            {fmt('מַפְתֵּחַ הַקַּדִּישִׁים — מָתַי אוֹמְרִים כָּל קַדִּישׁ')}
          </h2>
          {showEnglishTitles && (
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                fontSize: `${Math.max(6.8, config.fontSizePt * 0.64)}pt`,
                color: config.colors.mutedColor,
                fontStyle: 'italic',
              }}
            >
              {translateByKey(
                'kaddish_legend_sub',
                primaryTitleLang,
                'Color-Coded Key — When Each Kaddish Is Said'
              )}
            </span>
          )}
        </div>

        <div className="divide-y" style={{ borderColor: `${config.colors.accentColor}22` }}>
          {enabledTypes.map((t) => {
            const p = typePalettes[t.id];
            const localizedName = translateByKey(t.titleKey, primaryTitleLang, t.englishName);
            const localizedWhen = translateByKey(
              t.whenSaidKey,
              primaryTitleLang,
              t.whenSaidEnglish
            );
            return (
              <div
                key={t.id}
                className="flex flex-col gap-0.5 py-1.5 first:pt-0.5 last:pb-0.5"
                style={{ borderColor: `${config.colors.accentColor}20` }}
              >
                <div dir="rtl" className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] text-[9px] font-bold"
                      style={{
                        backgroundColor: p.codeBg,
                        color: p.codeText,
                        fontFamily: 'var(--font-latin-card)',
                      }}
                    >
                      {t.code}
                    </span>
                    <span
                      style={{
                        fontFamily: headingFont,
                        fontSize: `${Math.max(8.8, config.fontSizePt * 0.92)}pt`,
                        fontWeight: 700,
                        color: p.title,
                      }}
                    >
                      {fmt(t.hebrewName)}
                    </span>
                    <span
                      style={{
                        fontFamily: bodyFont,
                        fontSize: `${Math.max(7.2, config.fontSizePt * 0.72)}pt`,
                        color: config.colors.mutedColor,
                      }}
                    >
                      · {fmt(t.whoSaysHebrew)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {showEnglishTitles && (
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: 'var(--font-latin-card)',
                          fontSize: `${Math.max(6.8, config.fontSizePt * 0.64)}pt`,
                          fontWeight: 600,
                          color: p.title,
                        }}
                      >
                        {localizedName}
                      </span>
                    )}
                    {config.cardMode === 'unified_guide' && (
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: 'var(--font-latin-card)',
                          fontSize: `${Math.max(6.5, config.fontSizePt * 0.6)}pt`,
                          fontWeight: 700,
                          color: p.accent,
                          backgroundColor: p.softWash,
                          padding: '1px 5px',
                          borderRadius: '2px',
                        }}
                      >
                        {t.routeSteps}
                      </span>
                    )}
                  </div>
                </div>

                {config.showWhenSaid && (
                  <div className="space-y-0.5">
                    <p
                      dir="rtl"
                      style={{
                        fontFamily: bodyFont,
                        fontSize: `${Math.max(7.2, config.fontSizePt * 0.74)}pt`,
                        lineHeight: 1.32,
                        color: config.colors.inkColor,
                      }}
                    >
                      {fmt(t.whenSaidHebrew)}
                    </p>
                    {showEnglishTitles && (
                      <p
                        dir="ltr"
                        style={{
                          fontFamily: 'var(--font-latin-card)',
                          fontSize: `${Math.max(6.4, config.fontSizePt * 0.6)}pt`,
                          lineHeight: 1.32,
                          color: config.colors.mutedColor,
                        }}
                      >
                        {localizedWhen}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {config.showRubrics && (
          <div
            dir="rtl"
            className="mt-1.5 border-t pt-1 text-right"
            style={{
              borderColor: `${config.colors.accentColor}26`,
              fontFamily: bodyFont,
              fontSize: `${Math.max(7, config.fontSizePt * 0.7)}pt`,
              color: config.colors.mutedColor,
            }}
          >
            <span>{fmt(liturgy.standingNoteHebrew)}</span>
            {showEnglishTitles && (
              <span
                dir="ltr"
                className="mt-0.5 block text-left italic"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.3, config.fontSizePt * 0.58)}pt`,
                }}
              >
                {translateByKey(
                  'kaddish_standing_note',
                  primaryTitleLang,
                  liturgy.standingNoteEnglish
                )}
              </span>
            )}
          </div>
        )}
      </section>
    );
  };

  const getBlockPalette = (block: KaddishBlockData): ZonePalette => {
    switch (block.id) {
      case 'coreOpening':
      case 'yitbarach':
        return typePalettes.chatziKaddish;
      case 'burialOpening':
        return typePalettes.kaddishHagadol;
      case 'yeheiShmei':
        return congPalette;
      case 'titkabel':
        return typePalettes.kaddishShalem;
      case 'alYisrael':
        return typePalettes.kaddishDrabanan;
      case 'yeheiShlama':
      default:
        return typePalettes.kaddishYatom;
    }
  };

  const isUnifiedBlockVisible = (block: KaddishBlockData): boolean => {
    const enabledSet = new Set(enabledTypes.map((t) => t.id));
    if (enabledSet.size === 0) return false;
    const relevant = block.applicableTypes.some((id) => enabledSet.has(id));
    if (!relevant) return false;

    if (!pageFilter) return true;
    // In duplex Unified Guide mode: Side 1 = Legend + Opening (1, 1E) + Yehei Shmei (2) + Yitbarach (3); Side 2 = Titkabel (4) + Al Yisrael (5) + Closing (6)
    const blockPage: 1 | 2 =
      block.id === 'coreOpening' ||
      block.id === 'burialOpening' ||
      block.id === 'yeheiShmei' ||
      block.id === 'yitbarach'
        ? 1
        : 2;
    return blockPage === pageFilter;
  };

  const renderUnifiedBlock = (block: KaddishBlockData) => {
    const palette = getBlockPalette(block);
    const fontKey: KaddishParagraphFontKey =
      block.id === 'titkabel'
        ? 'kaddishShalem'
        : block.id === 'alYisrael'
        ? 'kaddishDrabanan'
        : block.id === 'burialOpening'
        ? 'kaddishHagadol'
        : block.id === 'yeheiShlama'
        ? 'kaddishYatom'
        : 'chatziKaddish';
    const pFont = resolveParagraphFont(fontKey);
    const localizedTitle = translateByKey(block.titleKey, primaryTitleLang, block.titleEnglish);
    const paragraphs = block.hebrew.split('\n').filter(Boolean);
    const activeApplicable = block.applicableTypes.filter((id) => config.sections[id]);

    return (
      <section
        key={block.id}
        className="rounded-md px-3.5 py-2"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        {/* Header Row with Step Number + Applicable Color-Coded Type Codes */}
        <div
          dir="rtl"
          className="mb-1 flex flex-wrap items-center justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className="inline-flex h-4.5 min-w-[20px] items-center justify-center rounded-[2px] px-1 text-[9.5px] font-bold"
              style={{
                backgroundColor: palette.codeBg,
                color: palette.codeText,
                fontFamily: 'var(--font-latin-card)',
              }}
            >
              {block.blockNumber}
            </span>
            <h2
              style={{
                fontFamily: headingFont,
                fontSize: `${Math.max(9.5, config.fontSizePt * 1.04 * hScale)}pt`,
                fontWeight: 700,
                color: palette.title,
                letterSpacing: hebrewTracking,
              }}
            >
              {fmt(block.titleHebrew)}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {showEnglishTitles && (
              <span
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.8, config.fontSizePt * 0.62)}pt`,
                  color: config.colors.mutedColor,
                  fontStyle: 'italic',
                }}
              >
                {localizedTitle}
              </span>
            )}
            <div className="flex items-center gap-0.5">
              {activeApplicable.map((tId) => {
                const tp = typePalettes[tId];
                const meta = liturgy.standalone[tId].meta;
                return (
                  <span
                    key={tId}
                    title={meta.englishName}
                    className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] text-[8.5px] font-bold"
                    style={{
                      backgroundColor: tp.codeBg,
                      color: tp.codeText,
                      fontFamily: 'var(--font-latin-card)',
                    }}
                  >
                    {meta.code}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Halachic Rubric */}
        {config.showRubrics && (block.rubricHebrew || block.rubricEnglish) && (
          <div className="mb-1 space-y-0.5">
            {block.rubricHebrew && (
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.2, config.fontSizePt * 0.74)}pt`,
                  color: palette.accent,
                  fontWeight: 600,
                }}
              >
                {fmt(block.rubricHebrew)}
              </p>
            )}
            {showEnglishTitles && block.rubricEnglish && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.5, config.fontSizePt * 0.6)}pt`,
                  color: config.colors.mutedColor,
                  fontStyle: 'italic',
                }}
              >
                {block.rubricEnglish}
              </p>
            )}
          </div>
        )}

        {/* Hebrew Text */}
        <div className="space-y-1">
          {paragraphs.map((para, pIdx) => (
            <p
              key={pIdx}
              dir="rtl"
              style={{
                fontFamily: pFont,
                fontSize: `${config.fontSizePt}pt`,
                lineHeight: config.lineHeight,
                letterSpacing: hebrewTracking,
                color: block.id === 'yeheiShmei' && config.highlightCongregation ? congPalette.title : config.colors.inkColor,
                fontWeight: block.id === 'yeheiShmei' ? 700 : 400,
                textAlign: config.textAlign,
              }}
            >
              {renderStyledHebrew(para, palette.accent, pIdx === 0)}
            </p>
          ))}

          <PrayerAuxLines
            hebrewSource={block.hebrew}
            customTransliteration={block.translit[translitStyle]}
            englishText={block.english}
            translationKey={block.translationKey}
            translationLanguages={activeTranslationLangs}
            showTransliteration={showTranslit}
            transliterationStyle={translitStyle}
            fontSizePt={config.fontSizePt}
            auxFontScale={auxFontScale}
            mutedColor={config.colors.mutedColor}
            accentColor={palette.accent}
            congregationColor={config.highlightCongregation ? congPalette.title : undefined}
          />
        </div>

        {/* Inline Color-Coded Routing / Stop Strip after Yitbarach */}
        {block.stopCueHebrew && (
          <div
            className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5 border-t pt-1"
            style={{ borderColor: palette.border }}
          >
            <span
              dir="rtl"
              style={{
                fontFamily: headingFont,
                fontSize: `${Math.max(7.4, config.fontSizePt * 0.74)}pt`,
                fontWeight: 700,
                color: palette.title,
              }}
            >
              {fmt(block.stopCueHebrew)}
            </span>
            {showEnglishTitles && block.stopCueEnglish && (
              <span
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.4, config.fontSizePt * 0.58)}pt`,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {block.stopCueEnglish}
              </span>
            )}
          </div>
        )}
      </section>
    );
  };

  const renderStandaloneSection = (data: StandaloneKaddishData) => {
    const palette = typePalettes[data.meta.id];
    const pFont = resolveParagraphFont(data.meta.id);
    const localizedTitle = translateByKey(
      data.meta.titleKey,
      primaryTitleLang,
      data.meta.englishName
    );
    const localizedWhen = translateByKey(
      data.meta.whenSaidKey,
      primaryTitleLang,
      data.meta.whenSaidEnglish
    );
    const localizedRubric = translateByKey(
      data.rubricKey,
      primaryTitleLang,
      data.rubricEnglish
    );

    return (
      <section
        key={data.meta.id}
        className="rounded-md px-3.5 py-2.5"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        {/* Header */}
        <div
          dir="rtl"
          className="mb-1 flex flex-wrap items-center justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] text-[10px] font-bold"
              style={{
                backgroundColor: palette.codeBg,
                color: palette.codeText,
                fontFamily: 'var(--font-latin-card)',
              }}
            >
              {data.meta.code}
            </span>
            <h2
              style={{
                fontFamily: headingFont,
                fontSize: `${Math.max(10, config.fontSizePt * 1.12 * hScale)}pt`,
                fontWeight: 700,
                color: palette.title,
                letterSpacing: hebrewTracking,
              }}
            >
              {fmt(data.meta.hebrewName)}
            </h2>
            <span
              style={{
                fontFamily: bodyFont,
                fontSize: `${Math.max(7.4, config.fontSizePt * 0.74)}pt`,
                color: palette.accent,
                fontWeight: 600,
              }}
            >
              · {fmt(data.meta.whoSaysHebrew)}
            </span>
          </div>

          {showEnglishTitles && (
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                fontSize: `${Math.max(7.2, config.fontSizePt * 0.68)}pt`,
                color: config.colors.mutedColor,
                fontStyle: 'italic',
              }}
            >
              {localizedTitle}
            </span>
          )}
        </div>

        {/* Prominent "When Said" Strip */}
        {config.showWhenSaid && (
          <div
            className="mb-1.5 rounded-[3px] px-2.5 py-1"
            style={{
              backgroundColor: palette.softWash,
              border: `1px solid ${palette.border}`,
            }}
          >
            <p
              dir="rtl"
              style={{
                fontFamily: bodyFont,
                fontSize: `${Math.max(7.3, config.fontSizePt * 0.75)}pt`,
                lineHeight: 1.34,
                color: palette.title,
                fontWeight: 600,
              }}
            >
              <span>{fmt('מָתַי נֶאֱמָר: ')}</span>
              <span style={{ fontWeight: 400, color: config.colors.inkColor }}>
                {fmt(data.meta.whenSaidHebrew)}
              </span>
            </p>
            {showEnglishTitles && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.5, config.fontSizePt * 0.6)}pt`,
                  lineHeight: 1.32,
                  color: config.colors.mutedColor,
                }}
              >
                <strong style={{ color: palette.title }}>When said: </strong>
                {localizedWhen}
              </p>
            )}
          </div>
        )}

        {/* Posture & Bowing Rubric */}
        {config.showRubrics && (
          <div className="mb-1.5 space-y-0.5">
            <p
              dir="rtl"
              style={{
                fontFamily: bodyFont,
                fontSize: `${Math.max(7.1, config.fontSizePt * 0.72)}pt`,
                color: palette.accent,
                fontWeight: 600,
              }}
            >
              {fmt(data.rubricHebrew)}
            </p>
            {showEnglishTitles && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.4, config.fontSizePt * 0.59)}pt`,
                  color: config.colors.mutedColor,
                  fontStyle: 'italic',
                }}
              >
                {localizedRubric}
              </p>
            )}
          </div>
        )}

        {/* Full Hebrew Paragraphs with Color-Coded Congregation & Unique Highlights */}
        <div className="space-y-1.5">
          {data.paragraphs.map((para, pIdx) => {
            const isCong = para.highlightRole === 'congregation' && config.highlightCongregation;
            const isUnique = para.highlightRole === 'unique' && config.colorCodeGuide;
            return (
              <div
                key={pIdx}
                className={isCong || isUnique ? 'rounded-[3px] px-2 py-1' : undefined}
                style={
                  isCong
                    ? {
                        backgroundColor: congPalette.softWash,
                        border: `1px solid ${congPalette.border}`,
                      }
                    : isUnique
                    ? {
                        backgroundColor: palette.softWash,
                        border: `1px solid ${palette.border}`,
                      }
                    : undefined
                }
              >
                <p
                  dir="rtl"
                  style={{
                    fontFamily: pFont,
                    fontSize: `${config.fontSizePt}pt`,
                    lineHeight: config.lineHeight,
                    letterSpacing: hebrewTracking,
                    color: isCong ? congPalette.title : config.colors.inkColor,
                    fontWeight: isCong ? 700 : 400,
                    textAlign: config.textAlign,
                  }}
                >
                  {renderStyledHebrew(para.hebrew, palette.accent, pIdx === 0 || isUnique)}
                </p>
                <PrayerAuxLines
                  hebrewSource={para.hebrew}
                  customTransliteration={para.translit[translitStyle]}
                  englishText={para.english}
                  translationKey={para.translationKey}
                  translationLanguages={activeTranslationLangs}
                  showTransliteration={showTranslit}
                  transliterationStyle={translitStyle}
                  fontSizePt={config.fontSizePt}
                  auxFontScale={auxFontScale}
                  mutedColor={config.colors.mutedColor}
                  accentColor={isCong ? congPalette.accent : palette.accent}
                  congregationColor={config.highlightCongregation ? congPalette.title : undefined}
                />
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const visibleUnifiedBlocks =
    config.cardMode === 'unified_guide'
      ? liturgy.blocks.filter(isUnifiedBlockVisible)
      : [];

  const visibleStandaloneEntries =
    config.cardMode === 'full_separate'
      ? KADDISH_TYPE_ORDER.filter((id) => config.sections[id] && isOnPage(id)).map(
          (id) => liturgy.standalone[id]
        )
      : [];

  const legendNode = renderLegendTable();
  const hasAnyContent =
    Boolean(legendNode) ||
    visibleUnifiedBlocks.length > 0 ||
    visibleStandaloneEntries.length > 0;

  const useTwoColUnified =
    config.cardMode === 'unified_guide' &&
    config.layoutMode === 'two_column' &&
    visibleUnifiedBlocks.length > 1;
  const unifiedSplitIdx = Math.ceil(visibleUnifiedBlocks.length / 2);

  const useTwoColStandalone =
    config.cardMode === 'full_separate' &&
    config.layoutMode === 'two_column' &&
    visibleStandaloneEntries.length > 1;
  const standaloneSplitIdx = Math.ceil(visibleStandaloneEntries.length / 2);

  return (
    <div
      className={`bracha-letter-sheet relative overflow-hidden select-text ${
        isPortrait ? 'is-portrait' : 'is-landscape'
      }`}
      style={{
        width: `${sheetWidth}px`,
        height: `${sheetHeight}px`,
        backgroundColor: config.colors.paperBg,
        color: config.colors.inkColor,
        boxShadow: previewMode
          ? '0 26px 70px rgba(28, 25, 23, 0.22)'
          : '0 14px 40px rgba(28, 25, 23, 0.14)',
      }}
    >
      {grainClass && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${grainClass}`}
          style={{ opacity: (config.paperTextureIntensity ?? 62) / 100 }}
        />
      )}

      {config.paperVignette && (
        <div
          aria-hidden="true"
          className="paper-vignette-soft pointer-events-none absolute inset-0"
        />
      )}

      <CardBorderFrame
        style={config.borderStyle}
        color={config.colors.accentColor}
        orientation={config.orientation}
        borderSize={config.borderSize}
        borderInset={config.borderInset}
        customBorderImage={config.customBorderImage}
      />

      {!previewMode && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute border border-dashed border-stone-400/25"
          style={{
            top: `${margins.top}px`,
            right: `${margins.sides}px`,
            bottom: `${margins.bottom}px`,
            left: `${margins.sides}px`,
          }}
        />
      )}

      <div
        ref={contentViewportRef}
        className="relative z-10 flex h-full w-full flex-col overflow-hidden"
        style={{
          paddingTop: `${margins.top}px`,
          paddingRight: `${margins.sides}px`,
          paddingBottom: `${margins.bottom}px`,
          paddingLeft: `${margins.sides}px`,
        }}
      >
        <div ref={contentInnerRef} className="flex flex-col">
          {config.showBsd && showFrontHeader && (
            <div
              dir="rtl"
              className="mb-0.5 text-right"
              style={{
                fontFamily: headingFont,
                fontSize: '9.5pt',
                color: config.colors.mutedColor,
              }}
            >
              בס״ד
            </div>
          )}

          {showFrontHeader ? (
            <header className="mb-2.5 text-center">
              {config.headerStyle !== 'minimal' && config.emblemStyle !== 'none' && (
                <div className="mb-1 flex justify-center">
                  <CardEmblem style={config.emblemStyle} color={config.colors.accentColor} />
                </div>
              )}

              <h1
                dir="rtl"
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(15.5, config.fontSizePt * 1.85 * hScale)}pt`,
                  lineHeight: 1.16,
                  fontWeight: 700,
                  color: config.colors.headingColor,
                  letterSpacing: hebrewTracking,
                }}
              >
                {fmt(mainTitleHebrew)}
              </h1>

              {showEnglishTitles && (
                <p
                  className="mt-0.5"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    fontSize: '8.4pt',
                    color: config.colors.mutedColor,
                    letterSpacing: '0.04em',
                  }}
                >
                  {subtitleText}
                </p>
              )}

              {config.dividerStyle !== 'none' && (
                <div className="mt-1.5">
                  <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
                </div>
              )}
            </header>
          ) : (
            <header
              className="mb-2.5 flex items-baseline justify-between border-b pb-1"
              style={{ borderColor: `${config.colors.accentColor}38` }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: '8pt',
                  color: config.colors.mutedColor,
                }}
              >
                {subtitleText} · Page 2
              </span>
              <span
                dir="rtl"
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(11, config.fontSizePt * 1.15 * hScale)}pt`,
                  fontWeight: 700,
                  color: config.colors.headingColor,
                }}
              >
                {fmt(mainTitleHebrew)} (הֶמְשֵׁךְ)
              </span>
            </header>
          )}

          {!hasAnyContent ? (
            <div className="py-16 text-center text-sm text-stone-400">
              No Kaddish sections assigned to this page. Toggle sections in the inspector.
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {legendNode}

              {config.cardMode === 'unified_guide' ? (
                useTwoColUnified ? (
                  <div dir="rtl" className="grid grid-cols-2 items-start gap-2.5">
                    <div className="flex flex-col gap-2">
                      {visibleUnifiedBlocks
                        .slice(0, unifiedSplitIdx)
                        .map((block) => renderUnifiedBlock(block))}
                    </div>
                    <div className="flex flex-col gap-2">
                      {visibleUnifiedBlocks
                        .slice(unifiedSplitIdx)
                        .map((block) => renderUnifiedBlock(block))}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {visibleUnifiedBlocks.map((block) => renderUnifiedBlock(block))}
                  </div>
                )
              ) : useTwoColStandalone ? (
                <div dir="rtl" className="grid grid-cols-2 items-start gap-2.5">
                  <div className="flex flex-col gap-2.5">
                    {visibleStandaloneEntries
                      .slice(0, standaloneSplitIdx)
                      .map((entry) => renderStandaloneSection(entry))}
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {visibleStandaloneEntries
                      .slice(standaloneSplitIdx)
                      .map((entry) => renderStandaloneSection(entry))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-2.5">
                  {visibleStandaloneEntries.map((entry) => renderStandaloneSection(entry))}
                </div>
              )}
            </div>
          )}

          {config.dedicationText.trim() &&
            (!pageFilter || pageFilter === 2 || config.printSides === 'single') && (
              <footer
                className="mt-2.5 border-t pt-1.5 text-center"
                style={{ borderColor: `${config.colors.accentColor}35` }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    fontSize: '8.2pt',
                    fontStyle: 'italic',
                    color: config.colors.mutedColor,
                  }}
                >
                  {config.dedicationText}
                </p>
              </footer>
            )}
        </div>
      </div>
    </div>
  );
};
