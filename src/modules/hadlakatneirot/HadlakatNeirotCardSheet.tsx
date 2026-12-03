import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import { getHadlakatNeirotLiturgy, HadlakatSectionData } from './liturgy';
import {
  HadlakatNeirotCardConfig,
  HadlakatParagraphFontKey,
  HadlakatSectionPageKey,
} from './types';

interface HadlakatNeirotCardSheetProps {
  config: HadlakatNeirotCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  HadlakatNeirotCardConfig['marginSize'],
  { top: number; sides: number; bottom: number }
> = {
  narrow: { top: 40, sides: 44, bottom: 36 },
  standard: { top: 52, sides: 54, bottom: 44 },
  generous: { top: 64, sides: 66, bottom: 54 },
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
  border: string;
  accent: string;
}

export const HadlakatNeirotCardSheet: React.FC<HadlakatNeirotCardSheetProps> = ({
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

  const liturgy = getHadlakatNeirotLiturgy(config.nusach);
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: HadlakatSectionPageKey) =>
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
  const auxFontScale = config.auxFontScale ?? 0.78;

  const hScale = config.headingScale ?? 1;
  const letterSpacingEm = config.letterSpacingEm ?? 0;
  const hebrewTracking = `${letterSpacingEm}em`;

  let paragraphIndex = 0;
  const resolveParagraphFont = (key: HadlakatParagraphFontKey) => {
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
    if (!config.colorCodeOccasions) {
      return {
        title: config.colors.headingColor,
        bg: `${config.colors.accentColor}08`,
        border: `${config.colors.accentColor}38`,
        accent: config.colors.accentColor,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const palettes: Record<HadlakatSectionPageKey, ZonePalette> = {
    tzedakahCue: makePalette(
      {
        title: '#5E4E3D',
        bg: 'rgba(94, 78, 61, 0.04)',
        border: 'rgba(94, 78, 61, 0.24)',
        accent: '#7D6852',
      },
      {
        title: '#DFC9B4',
        bg: 'rgba(223, 201, 180, 0.075)',
        border: 'rgba(223, 201, 180, 0.28)',
        accent: '#DFC9B4',
      }
    ),
    shabbatBlessing: makePalette(
      {
        title: '#754C16',
        bg: 'rgba(189, 142, 59, 0.06)',
        border: 'rgba(189, 142, 59, 0.34)',
        accent: '#9A6920',
      },
      {
        title: '#F0CE86',
        bg: 'rgba(240, 206, 134, 0.09)',
        border: 'rgba(240, 206, 134, 0.36)',
        accent: '#F0CE86',
      }
    ),
    yomTovBlessing: makePalette(
      {
        title: '#173B6E',
        bg: 'rgba(23, 59, 110, 0.048)',
        border: 'rgba(23, 59, 110, 0.28)',
        accent: '#235394',
      },
      {
        title: '#94C4F8',
        bg: 'rgba(148, 196, 248, 0.08)',
        border: 'rgba(148, 196, 248, 0.32)',
        accent: '#94C4F8',
      }
    ),
    roshHashanahBlessing: makePalette(
      {
        title: '#6D223B',
        bg: 'rgba(109, 34, 59, 0.045)',
        border: 'rgba(109, 34, 59, 0.26)',
        accent: '#8E3050',
      },
      {
        title: '#F2A7C0',
        bg: 'rgba(242, 167, 192, 0.08)',
        border: 'rgba(242, 167, 192, 0.32)',
        accent: '#F2A7C0',
      }
    ),
    yomKippurBlessing: makePalette(
      {
        title: '#3E336B',
        bg: 'rgba(62, 51, 107, 0.045)',
        border: 'rgba(62, 51, 107, 0.26)',
        accent: '#574891',
      },
      {
        title: '#C7B8F5',
        bg: 'rgba(199, 184, 245, 0.08)',
        border: 'rgba(199, 184, 245, 0.32)',
        accent: '#C7B8F5',
      }
    ),
    shehecheyanu: makePalette(
      {
        title: '#1A573E',
        bg: 'rgba(26, 87, 62, 0.048)',
        border: 'rgba(26, 87, 62, 0.28)',
        accent: '#257353',
      },
      {
        title: '#86DFB8',
        bg: 'rgba(134, 223, 184, 0.08)',
        border: 'rgba(134, 223, 184, 0.32)',
        accent: '#86DFB8',
      }
    ),
    yehiRatzon: makePalette(
      {
        title: '#5E3859',
        bg: 'rgba(94, 56, 89, 0.042)',
        border: 'rgba(94, 56, 89, 0.25)',
        accent: '#7D4C77',
      },
      {
        title: '#E3B6DE',
        bg: 'rgba(227, 182, 222, 0.08)',
        border: 'rgba(227, 182, 222, 0.32)',
        accent: '#E3B6DE',
      }
    ),
  };

  const textureClass =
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
  const textureOpacity = Math.max(0, Math.min(1, (config.paperTextureIntensity ?? 70) / 100));

  const visibleSections: {
    pageKey: HadlakatSectionPageKey;
    fontKey: HadlakatParagraphFontKey;
    data: HadlakatSectionData;
  }[] = [];

  if (config.sections.tzedakahCue && isOnPage('tzedakahCue')) {
    visibleSections.push({ pageKey: 'tzedakahCue', fontKey: 'tzedakah_cue', data: liturgy.tzedakahCue });
  }
  if (config.sections.shabbatBlessing && isOnPage('shabbatBlessing')) {
    visibleSections.push({
      pageKey: 'shabbatBlessing',
      fontKey: 'shabbat_blessing',
      data: liturgy.shabbatBlessing,
    });
  }
  if (config.sections.yomTovBlessing && isOnPage('yomTovBlessing')) {
    visibleSections.push({
      pageKey: 'yomTovBlessing',
      fontKey: 'yomtov_blessing',
      data: liturgy.yomTovBlessing,
    });
  }
  if (config.sections.roshHashanahBlessing && isOnPage('roshHashanahBlessing')) {
    visibleSections.push({
      pageKey: 'roshHashanahBlessing',
      fontKey: 'rosh_hashanah_blessing',
      data: liturgy.roshHashanahBlessing,
    });
  }
  if (config.sections.yomKippurBlessing && isOnPage('yomKippurBlessing')) {
    visibleSections.push({
      pageKey: 'yomKippurBlessing',
      fontKey: 'yom_kippur_blessing',
      data: liturgy.yomKippurBlessing,
    });
  }
  if (config.sections.shehecheyanu && isOnPage('shehecheyanu')) {
    visibleSections.push({
      pageKey: 'shehecheyanu',
      fontKey: 'shehecheyanu',
      data: liturgy.shehecheyanu,
    });
  }
  if (config.sections.yehiRatzon && isOnPage('yehiRatzon')) {
    visibleSections.push({
      pageKey: 'yehiRatzon',
      fontKey: 'yehi_ratzon',
      data: liturgy.yehiRatzon,
    });
  }

  const defaultHebrewTitle = (() => {
    const onlyTefillah =
      visibleSections.length === 1 && visibleSections[0].pageKey === 'yehiRatzon';
    if (onlyTefillah && pageFilter === 2) {
      return config.showNikud
        ? 'תְּפִלָּה לְאַחַר הַדְלָקַת הַנֵּרוֹת'
        : 'תפילה לאחר הדלקת הנרות';
    }
    return config.showNikud ? 'סֵדֶר הַדְלָקַת נֵרוֹת' : 'סדר הדלקת נרות';
  })();

  const mainTitle =
    (!pageFilter || pageFilter === 1) && config.customHeaderTitle.trim()
      ? config.customHeaderTitle.trim()
      : defaultHebrewTitle;

  const subtitleText = `${translateByKey(
    'sub_hadlakat',
    primaryTitleLang,
    'Candle Lighting for Shabbat & Yom Tov'
  )} · ${nusachMeta.label}`;

  const renderStyledHebrew = (raw: string, accentColor: string) => {
    const formatted = fmt(raw);
    const parts = formatted.split(/(\[[^\]]+\])/g);

    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        return (
          <span
            key={idx}
            className="font-semibold"
            style={{ color: accentColor }}
          >
            {segment}
          </span>
        );
      }
      if (idx === 0 && config.emphasizeOpeningWords) {
        const { first, rest } = splitOpeningWord(segment);
        return (
          <React.Fragment key={idx}>
            <span
              className="font-bold"
              style={{
                color: config.colors.headingColor,
                fontSize: '1.05em',
              }}
            >
              {first}
            </span>
            {rest}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{segment}</React.Fragment>;
    });
  };

  const renderSection = (item: {
    pageKey: HadlakatSectionPageKey;
    fontKey: HadlakatParagraphFontKey;
    data: HadlakatSectionData;
  }) => {
    const palette = palettes[item.pageKey];
    const paraFont = resolveParagraphFont(item.fontKey);
    const localizedTitle = translateByKey(
      item.data.titleKey,
      primaryTitleLang,
      item.data.englishTitle
    );
    const isPrep = item.pageKey === 'tzedakahCue';

    return (
      <section
        key={item.pageKey}
        className="break-inside-avoid rounded-xl px-3.5 py-2.5"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        <div
          className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-baseline gap-2">
            <h2
              className="font-bold"
              style={{
                fontFamily: headingFont,
                color: palette.title,
                fontSize: `${Math.round(config.fontSizePt * 1.12 * hScale * 10) / 10}pt`,
                lineHeight: 1.2,
                letterSpacing: hebrewTracking,
              }}
            >
              {fmt(item.data.hebrewTitle)}
            </h2>
            <span
              className="text-[0.72em] font-medium"
              style={{ color: palette.accent, fontFamily: headingFont }}
            >
              · {fmt(item.data.badgeHebrew)}
            </span>
          </div>
          {showEnglishTitles && (
            <span
              dir="ltr"
              className="italic"
              style={{
                fontFamily: 'var(--font-latin-card)',
                color: palette.title,
                opacity: 0.88,
                fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
                letterSpacing: 'normal',
              }}
            >
              {localizedTitle}
            </span>
          )}
        </div>

        {config.showCustomRubrics && item.data.rubricHebrew && (
          <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <span
              className="font-medium"
              style={{
                fontFamily: headingFont,
                color: palette.accent,
                fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
              }}
            >
              {fmt(item.data.rubricHebrew)}
            </span>
            {showEnglishTitles && item.data.rubricEnglish && (
              <span
                dir="ltr"
                className="italic"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  color: config.colors.mutedColor,
                  fontSize: `${Math.max(6.6, Math.round(config.fontSizePt * 0.68 * 10) / 10)}pt`,
                  letterSpacing: 'normal',
                }}
              >
                {item.data.rubricKey
                  ? translateByKey(item.data.rubricKey, primaryTitleLang, item.data.rubricEnglish)
                  : item.data.rubricEnglish}
              </span>
            )}
          </div>
        )}

        <p
          className={isPrep ? 'italic' : undefined}
          style={{
            fontFamily: paraFont,
            color: isPrep ? config.colors.mutedColor : undefined,
            textAlign: config.textAlign,
            overflowWrap: 'break-word',
            wordBreak: 'normal',
          }}
        >
          {renderStyledHebrew(item.data.hebrew, palette.accent)}
        </p>

        <PrayerAuxLines
          hebrewSource={item.data.hebrew}
          englishText={item.data.english}
          translationKey={item.data.translationKey}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={palette.accent}
          compact
        />
      </section>
    );
  };

  const useTwoColumns = config.layoutMode === 'two_column' && visibleSections.length > 1;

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
        fontFamily: bodyFont,
        boxShadow:
          '0 22px 60px -15px rgba(24, 20, 15, 0.24), 0 4px 16px -4px rgba(24, 20, 15, 0.1)',
      }}
    >
      {textureClass && textureOpacity > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${textureClass}`}
          style={{ opacity: textureOpacity }}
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
        borderSize={config.borderSize ?? 1}
        borderInset={config.borderInset ?? 20}
        customBorderImage={config.customBorderImage}
      />

      <div
        className="relative z-10 flex h-full w-full flex-col"
        style={{
          paddingTop: `${margins.top}px`,
          paddingBottom: `${margins.bottom}px`,
          paddingLeft: `${margins.sides}px`,
          paddingRight: `${margins.sides}px`,
        }}
      >
        {config.showBsd && (
          <div
            dir="rtl"
            className="absolute font-semibold"
            style={{
              top: `${Math.max(26, margins.top - 22)}px`,
              right: `${margins.sides}px`,
              fontFamily: headingFont,
              color: config.colors.mutedColor,
              fontSize: '8.5pt',
            }}
          >
            {config.nusach === 'chabad_ari' ? 'ב״ה' : 'בס״ד'}
          </div>
        )}

        {/* Header Banner */}
        <header
          className={`shrink-0 ${
            config.headerStyle === 'minimal' ? 'mb-2.5 pb-1.5' : 'mb-3 pb-2'
          }`}
          style={
            config.headerStyle === 'archival'
              ? { borderBottom: `1.5px double ${config.colors.accentColor}88` }
              : config.headerStyle === 'minimal'
              ? { borderBottom: `1px solid ${config.colors.accentColor}44` }
              : undefined
          }
        >
          {config.headerStyle === 'medallion' ? (
            <div className="flex flex-col items-center text-center">
              {config.emblemStyle !== 'none' && (
                <div className="mb-1">
                  <CardEmblem style={config.emblemStyle} color={config.colors.accentColor} />
                </div>
              )}
              <h1
                dir="rtl"
                className="font-bold"
                style={{
                  fontFamily: headingFont,
                  color: config.colors.headingColor,
                  fontSize: `${Math.round(Math.max(14, config.fontSizePt * 1.9 * hScale) * 10) / 10}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              <div className="mt-1 flex flex-wrap items-center justify-center gap-2">
                <span
                  className="h-px w-8 opacity-45"
                  style={{ backgroundColor: config.colors.accentColor }}
                />
                <span
                  dir="rtl"
                  className="font-medium"
                  style={{
                    fontFamily: headingFont,
                    color: config.colors.accentColor,
                    fontSize: '9pt',
                  }}
                >
                  {fmt(nusachMeta.hebrewLabel)}
                </span>
                {showEnglishTitles && (
                  <>
                    <span style={{ color: config.colors.accentColor, opacity: 0.6 }}>·</span>
                    <span
                      dir="ltr"
                      className="italic"
                      style={{
                        fontFamily: 'var(--font-latin-card)',
                        color: config.colors.mutedColor,
                        fontSize: '8.2pt',
                      }}
                    >
                      {subtitleText}
                    </span>
                  </>
                )}
                <span
                  className="h-px w-8 opacity-45"
                  style={{ backgroundColor: config.colors.accentColor }}
                />
              </div>
            </div>
          ) : config.headerStyle === 'archival' ? (
            <div className="flex items-end justify-between gap-4" dir="rtl">
              <div>
                <h1
                  className="font-bold"
                  style={{
                    fontFamily: headingFont,
                    color: config.colors.headingColor,
                    fontSize: `${Math.round(Math.max(13.5, config.fontSizePt * 1.8 * hScale) * 10) / 10}pt`,
                    lineHeight: 1.15,
                    letterSpacing: hebrewTracking,
                  }}
                >
                  {mainTitle}
                </h1>
                {showEnglishTitles && (
                  <p
                    dir="ltr"
                    className="mt-0.5 text-right italic"
                    style={{
                      fontFamily: 'var(--font-latin-card)',
                      color: config.colors.mutedColor,
                      fontSize: '8.2pt',
                    }}
                  >
                    {subtitleText}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2">
                {config.emblemStyle !== 'none' && (
                  <CardEmblem style={config.emblemStyle} color={config.colors.accentColor} />
                )}
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: headingFont,
                    color: config.colors.accentColor,
                    fontSize: '9.5pt',
                  }}
                >
                  {fmt(nusachMeta.hebrewLabel)}
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-4" dir="rtl">
              <h1
                className="font-bold"
                style={{
                  fontFamily: headingFont,
                  color: config.colors.headingColor,
                  fontSize: `${Math.round(Math.max(13, config.fontSizePt * 1.65 * hScale) * 10) / 10}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              <span style={{ color: config.colors.mutedColor, fontSize: '9pt' }}>
                {fmt(nusachMeta.hebrewLabel)}
              </span>
            </div>
          )}
        </header>

        {/* Body Content */}
        <div
          ref={contentViewportRef}
          className="min-h-0 flex-1 overflow-hidden"
          style={{
            fontSize: `${config.fontSizePt}pt`,
            lineHeight: config.lineHeight,
            letterSpacing: hebrewTracking,
          }}
        >
          <div ref={contentInnerRef} dir="rtl">
            {visibleSections.length === 0 ? (
              <div className="no-print flex h-40 items-center justify-center text-center">
                <p
                  className="max-w-xs text-sm"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: config.colors.mutedColor,
                  }}
                >
                  No sections assigned to Side {pageFilter ?? 1}. Assign sections in the Liturgy
                  panel.
                </p>
              </div>
            ) : useTwoColumns ? (
              <div className="grid grid-cols-2 gap-3.5" style={{ alignItems: 'start' }}>
                <div className="space-y-3">
                  {visibleSections
                    .filter((_, idx) => idx % 2 === 0)
                    .map((item) => renderSection(item))}
                </div>
                <div className="space-y-3">
                  {visibleSections
                    .filter((_, idx) => idx % 2 === 1)
                    .map((item) => renderSection(item))}
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {visibleSections.map((item, idx) => (
                  <React.Fragment key={item.pageKey}>
                    {idx > 0 && config.dividerStyle !== 'none' && (
                      <SectionDivider
                        style={config.dividerStyle}
                        color={config.colors.accentColor}
                      />
                    )}
                    {renderSection(item)}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Optional Dedication Footer */}
        {config.dedicationText.trim() && (
          <footer
            className="mt-2 shrink-0 pt-1.5 text-center"
            style={{
              borderTop: `1px solid ${config.colors.accentColor}38`,
            }}
          >
            <p
              dir="auto"
              className="font-medium"
              style={{
                fontFamily: headingFont,
                color: config.colors.headingColor,
                fontSize: `${Math.max(8.5, Math.min(11, config.fontSizePt * 0.9))}pt`,
              }}
            >
              {config.dedicationText}
            </p>
          </footer>
        )}
      </div>

      {/* Non-Printing Margin & Layout Guides */}
      {!previewMode && (() => {
        const innerW = sheetWidth - margins.sides * 2;
        const innerH = sheetHeight - margins.top - margins.bottom;
        const midX = sheetWidth / 2;
        const topIn = (margins.top / 96).toFixed(2);
        const sideIn = (margins.sides / 96).toFixed(2);
        const guideStroke = '#0284C7';

        return (
          <svg
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 z-30 h-full w-full"
            viewBox={`0 0 ${sheetWidth} ${sheetHeight}`}
            fill="none"
          >
            <rect
              x="20"
              y="20"
              width={sheetWidth - 40}
              height={sheetHeight - 40}
              stroke="#64748B"
              strokeWidth="0.75"
              strokeOpacity="0.32"
              strokeDasharray="2 4"
            />
            <rect
              x={margins.sides}
              y={margins.top}
              width={innerW}
              height={innerH}
              stroke={guideStroke}
              strokeWidth="0.9"
              strokeOpacity="0.52"
              strokeDasharray="5 3"
            />
            <line
              x1={midX}
              y1={margins.top}
              x2={midX}
              y2={sheetHeight - margins.bottom}
              stroke={guideStroke}
              strokeWidth="0.75"
              strokeOpacity="0.24"
              strokeDasharray="3 5"
            />
            <text
              x={margins.sides + 6}
              y={margins.top - 6}
              fill={guideStroke}
              fillOpacity="0.78"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              MARGIN {topIn}&quot; × {sideIn}&quot;
            </text>
            <text
              x={sheetWidth - margins.sides - 6}
              y={sheetHeight - margins.bottom + 14}
              textAnchor="end"
              fill="#64748B"
              fillOpacity="0.78"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
            >
              NON-PRINTING GUIDES · {isPortrait ? '8.5 × 11 IN' : '11 × 8.5 IN'}
            </text>
          </svg>
        );
      })()}
    </div>
  );
};
