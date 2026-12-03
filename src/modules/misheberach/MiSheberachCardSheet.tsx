import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { useOptionalStudioSuite } from '../../context/StudioSuiteContext';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import {
  getMiSheberachEntries,
  GRAMMAR_QUICK_GUIDE,
  MiSheberachEntry,
  MiSheberachFormKey,
  PSALM_121_DATA,
} from './liturgy';
import {
  MiSheberachCardConfig,
  MiSheberachParagraphFontKey,
  MiSheberachSectionPageKey,
} from './types';

interface MiSheberachCardSheetProps {
  config: MiSheberachCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  MiSheberachCardConfig['marginSize'],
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
  subBg: string;
  accent: string;
}

export const MiSheberachCardSheet: React.FC<MiSheberachCardSheetProps> = ({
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

  const suite = useOptionalStudioSuite();
  const suiteNames = suite?.keepsake.inlineNames;
  const mergedCustomNames = {
    man: suiteNames?.patientMan.trim() || config.customNames.man,
    woman: suiteNames?.patientWoman.trim() || config.customNames.woman,
    menPlural: suiteNames?.patientMenPlural.trim() || config.customNames.menPlural,
    womenPlural: suiteNames?.patientWomenPlural.trim() || config.customNames.womenPlural,
  };
  const hasSuiteNames = Boolean(
    suiteNames?.patientMan.trim() ||
      suiteNames?.patientWoman.trim() ||
      suiteNames?.patientMenPlural.trim() ||
      suiteNames?.patientWomenPlural.trim()
  );

  const entries = getMiSheberachEntries(
    config.nusach,
    config.occasion,
    hasSuiteNames ? 'custom' : config.nameStyle,
    mergedCustomNames,
    config.includeMatriarchs,
    config.includeTzedakah
  );
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: MiSheberachSectionPageKey) =>
    !pageFilter || (config.sectionPages?.[key] ?? 1) === pageFilter;

  const hasMan = config.sections.manSingular && isOnPage('manSingular');
  const hasWoman = config.sections.womanSingular && isOnPage('womanSingular');
  const hasMenPlural = config.sections.menPlural && isOnPage('menPlural');
  const hasWomenPlural = config.sections.womenPlural && isOnPage('womenPlural');
  const hasPsalm121 = config.sections.psalm121 && isOnPage('psalm121');

  const activeTranslationLangs: TranslationLanguage[] =
    (config.translationLanguages && config.translationLanguages.length > 0)
      ? config.translationLanguages
      : config.languageMode === 'hebrew_english'
      ? ['en']
      : [];
  const primaryTitleLang: TranslationLanguage = activeTranslationLangs[0] ?? 'en';
  const showEnglishTitles =
    config.languageMode === 'hebrew_titles' ||
    config.languageMode === 'hebrew_english' ||
    activeTranslationLangs.length > 0;
  const showTranslit = Boolean(config.showTransliteration);
  const translitStyle = config.transliterationStyle ?? 'sephardi';
  const auxFontScale = config.auxFontScale ?? 0.78;

  const hScale = config.headingScale ?? 1;
  const letterSpacingEm = config.letterSpacingEm ?? 0;
  const hebrewTracking = `${letterSpacingEm}em`;

  let paragraphIndex = 0;
  const resolveParagraphFont = (key: MiSheberachParagraphFontKey) => {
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
    if (!config.colorCodeSections) {
      return {
        title: config.colors.headingColor,
        bg: `${config.colors.accentColor}09`,
        border: `${config.colors.accentColor}38`,
        subBg: `${config.colors.accentColor}12`,
        accent: config.colors.accentColor,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const palettes: Record<MiSheberachFormKey, ZonePalette> = {
    man: makePalette(
      {
        title: '#1A4982',
        bg: 'rgba(26, 73, 130, 0.05)',
        border: 'rgba(26, 73, 130, 0.28)',
        subBg: 'rgba(26, 73, 130, 0.09)',
        accent: '#235B9E',
      },
      {
        title: '#82B9F5',
        bg: 'rgba(130, 185, 245, 0.09)',
        border: 'rgba(130, 185, 245, 0.34)',
        subBg: 'rgba(130, 185, 245, 0.14)',
        accent: '#82B9F5',
      }
    ),
    woman: makePalette(
      {
        title: '#7A254B',
        bg: 'rgba(122, 37, 75, 0.05)',
        border: 'rgba(122, 37, 75, 0.28)',
        subBg: 'rgba(122, 37, 75, 0.09)',
        accent: '#91325C',
      },
      {
        title: '#F0A4C4',
        bg: 'rgba(240, 164, 196, 0.09)',
        border: 'rgba(240, 164, 196, 0.34)',
        subBg: 'rgba(240, 164, 196, 0.14)',
        accent: '#F0A4C4',
      }
    ),
    men_plural: makePalette(
      {
        title: '#186344',
        bg: 'rgba(24, 99, 68, 0.05)',
        border: 'rgba(24, 99, 68, 0.28)',
        subBg: 'rgba(24, 99, 68, 0.09)',
        accent: '#207A55',
      },
      {
        title: '#74D9AC',
        bg: 'rgba(116, 217, 172, 0.09)',
        border: 'rgba(116, 217, 172, 0.34)',
        subBg: 'rgba(116, 217, 172, 0.14)',
        accent: '#74D9AC',
      }
    ),
    women_plural: makePalette(
      {
        title: '#845210',
        bg: 'rgba(180, 122, 26, 0.055)',
        border: 'rgba(180, 122, 26, 0.28)',
        subBg: 'rgba(180, 122, 26, 0.09)',
        accent: '#9E6218',
      },
      {
        title: '#E8C272',
        bg: 'rgba(232, 194, 114, 0.09)',
        border: 'rgba(232, 194, 114, 0.34)',
        subBg: 'rgba(232, 194, 114, 0.14)',
        accent: '#E8C272',
      }
    ),
  };

  const psalmPalette = makePalette(
    {
      title: config.colors.headingColor,
      bg: `${config.colors.accentColor}09`,
      border: `${config.colors.accentColor}34`,
      subBg: `${config.colors.accentColor}12`,
      accent: config.colors.accentColor,
    },
    {
      title: config.colors.headingColor,
      bg: `${config.colors.accentColor}14`,
      border: `${config.colors.accentColor}38`,
      subBg: `${config.colors.accentColor}1C`,
      accent: config.colors.accentColor,
    }
  );

  const defaultMainTitle = (() => {
    const hasSingular = hasMan || hasWoman;
    const hasPlural = hasMenPlural || hasWomenPlural;
    if (hasSingular && !hasPlural) {
      return config.showNikud ? 'מִי שֶׁבֵּרַךְ לְחוֹלֶה וּלְחוֹלָה' : 'מי שברך לחולה ולחולה';
    }
    if (!hasSingular && hasPlural) {
      return config.showNikud ? 'מִי שֶׁבֵּרַךְ לַחוֹלִים וְלַחוֹלוֹת' : 'מי שברך לחולים ולחולות';
    }
    return config.showNikud ? 'מִי שֶׁבֵּרַךְ לַחוֹלִים' : 'מי שברך לחולים';
  })();

  const mainTitle =
    (!pageFilter || pageFilter === 1) && config.customHeaderTitle.trim()
      ? config.customHeaderTitle.trim()
      : defaultMainTitle;

  const englishSubtitle = (() => {
    if (primaryTitleLang !== 'en') {
      return `${translateByKey('sub_misheberach', primaryTitleLang, 'Mi Sheberach LaCholim')} · ${nusachMeta.label}`;
    }
    const parts: string[] = [];
    if (hasMan) parts.push('Man');
    if (hasWoman) parts.push('Woman');
    if (hasMenPlural) parts.push('Men / Mixed Plural');
    if (hasWomenPlural) parts.push('Women Plural');
    if (hasPsalm121) parts.push('Psalm 121');
    const summary = parts.length > 0 ? parts.join(' · ') : 'Prayer for Healing';
    return `Mi Sheberach LaCholim · ${summary} · ${nusachMeta.label}`;
  })();

  const renderStyledOpening = (rawText: string, accentColor: string) => {
    const formatted = fmt(rawText);
    if (!config.emphasizeOpeningWords) return formatted;
    const { first, rest } = splitOpeningWord(formatted);
    return (
      <>
        <span className="font-bold" style={{ color: accentColor, fontSize: '1.08em' }}>
          {first}
        </span>
        {rest}
      </>
    );
  };

  const renderMiSheberachCard = (
    entry: MiSheberachEntry,
    fontKey: MiSheberachParagraphFontKey
  ) => {
    const palette = palettes[entry.key];
    const paraFont = resolveParagraphFont(fontKey);

    return (
      <section
        key={entry.key}
        dir="rtl"
        className="flex min-w-0 flex-col break-inside-avoid rounded-lg px-3.5 py-2.5"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        <div
          className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <h2
              className="font-bold"
              style={{
                fontFamily: headingFont,
                color: palette.title,
                fontSize: `${Math.round(config.fontSizePt * 1.12 * hScale * 10) / 10}pt`,
                lineHeight: 1.2,
              }}
            >
              {fmt(entry.hebrewTitle)}
            </h2>
            <span
              style={{
                color: palette.accent,
                fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
                opacity: 0.85,
              }}
            >
              {fmt(entry.grammarHintHebrew)}
            </span>
          </div>
          {showEnglishTitles && (
            <span
              dir="ltr"
              className="italic"
              style={{
                fontFamily: 'var(--font-latin-card)',
                color: palette.title,
                opacity: 0.84,
                fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
                letterSpacing: 'normal',
              }}
            >
              {translateByKey(`title_ms_${entry.key}`, primaryTitleLang, entry.englishTitle)}
            </span>
          )}
        </div>

        <p
          className="leading-relaxed"
          style={{
            fontFamily: paraFont,
            textAlign: config.textAlign,
            lineHeight: config.lineHeight,
          }}
        >
          {renderStyledOpening(entry.openingHebrew, palette.title)}{' '}
          <span
            className="rounded px-1 py-0.5 font-bold"
            style={{
              backgroundColor: palette.subBg,
              color: palette.title,
            }}
          >
            {fmt(entry.nameSlotHebrew)}
          </span>
          {fmt(entry.bodyBeforeOccasionHebrew)}{' '}
          {entry.occasionCueHebrew && (
            <span
              className="font-semibold"
              style={{
                color: palette.title,
                fontSize: config.occasion === 'all_occasions' ? '0.9em' : '1em',
              }}
            >
              {fmt(entry.occasionCueHebrew)}{' '}
            </span>
          )}
          <span className="font-semibold">{fmt(entry.closingHebrew)}</span>
        </p>

        <PrayerAuxLines
          hebrewSource={`${entry.openingHebrew} ${entry.nameSlotHebrew}${entry.bodyBeforeOccasionHebrew} ${entry.occasionCueHebrew} ${entry.closingHebrew}`}
          englishText={entry.englishText}
          translationKey={`ms_${entry.key}`}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={palette.title}
        />
      </section>
    );
  };

  const miSheberachCards = [
    hasMan ? renderMiSheberachCard(entries.man, 'man_singular') : null,
    hasWoman ? renderMiSheberachCard(entries.woman, 'woman_singular') : null,
    hasMenPlural ? renderMiSheberachCard(entries.men_plural, 'men_plural') : null,
    hasWomenPlural ? renderMiSheberachCard(entries.women_plural, 'women_plural') : null,
  ].filter(Boolean);

  const psalmFont = hasPsalm121 ? resolveParagraphFont('psalm_121') : bodyFont;
  const psalmEl = hasPsalm121 ? (
    <section
      key="psalm_121"
      dir="rtl"
      className="min-w-0 break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: psalmPalette.bg,
        border: `1px solid ${psalmPalette.border}`,
      }}
    >
      <div
        className="mb-1 flex flex-wrap items-baseline justify-between gap-2 pb-1"
        style={{ borderBottom: `1px solid ${psalmPalette.border}` }}
      >
        <h2
          className="font-bold"
          style={{
            fontFamily: headingFont,
            color: psalmPalette.title,
            fontSize: `${Math.round(config.fontSizePt * 1.08 * hScale * 10) / 10}pt`,
          }}
        >
          {fmt(PSALM_121_DATA.hebrewTitle)}
        </h2>
          {showEnglishTitles && (
          <span
            dir="ltr"
            className="italic"
            style={{
              fontFamily: 'var(--font-latin-card)',
              color: psalmPalette.title,
              opacity: 0.82,
              fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
              letterSpacing: 'normal',
            }}
          >
            {translateByKey('title_psalm_121', primaryTitleLang, PSALM_121_DATA.englishTitle)}
          </span>
        )}
      </div>
      <p style={{ fontFamily: psalmFont, textAlign: config.textAlign }}>
        {renderStyledOpening(PSALM_121_DATA.hebrewText, psalmPalette.title)}
      </p>
      <PrayerAuxLines
        hebrewSource={PSALM_121_DATA.hebrewText}
        englishText={PSALM_121_DATA.englishText}
        translationKey="psalm_121"
        showTransliteration={showTranslit}
        transliterationStyle={translitStyle}
        translationLanguages={activeTranslationLangs}
        fontSizePt={config.fontSizePt}
        auxFontScale={auxFontScale}
        mutedColor={config.colors.mutedColor}
        accentColor={psalmPalette.title}
      />
    </section>
  ) : null;

  const grammarGuideEl =
    config.showGrammarGuide && miSheberachCards.length > 0 ? (
      <div
        dir="rtl"
        className="rounded-lg px-3 py-1.5"
        style={{
          backgroundColor: `${config.colors.accentColor}0C`,
          border: `1px solid ${config.colors.accentColor}30`,
        }}
      >
        <div
          className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-right"
          style={{
            fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.74 * 10) / 10)}pt`,
            lineHeight: 1.35,
          }}
        >
          {GRAMMAR_QUICK_GUIDE.map((item) => (
            <p key={item.label} className="min-w-0">
              <span className="ml-1.5 font-bold" style={{ color: config.colors.headingColor }}>
                {fmt(item.label)}:
              </span>
              <span style={{ color: config.colors.mutedColor }}>{fmt(item.forms)}</span>
            </p>
          ))}
        </div>
      </div>
    ) : null;

  const textureClass =
    config.paperTexture === 'vellum'
      ? 'paper-grain-vellum'
      : config.paperTexture === 'laid'
      ? 'paper-grain-laid'
      : config.paperTexture === 'cotton'
      ? 'paper-grain-cotton'
      : config.paperTexture === 'parchment'
      ? 'paper-grain-parchment'
      : config.paperTexture === 'linen'
      ? 'paper-grain-linen'
      : '';

  const textureOpacity =
    config.paperTexture === 'matte'
      ? 0
      : Math.max(0, Math.min(1, (config.paperTextureIntensity ?? 70) / 100));

  const useGrid2x2 = config.layoutMode === 'grid_2x2' && miSheberachCards.length >= 2;
  const useTwoCol = config.layoutMode === 'two_column' && miSheberachCards.length >= 2;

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
              top: `${Math.max(24, margins.top - 22)}px`,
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
            config.headerStyle === 'minimal' ? 'mb-2 pb-1.5' : 'mb-2.5 pb-2'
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
                  fontSize: `${Math.round(Math.max(18, config.fontSizePt * 1.85) * hScale)}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              {showEnglishTitles && (
                <p
                  dir="ltr"
                  className="mt-0.5 italic"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: config.colors.mutedColor,
                    fontSize: '8.5pt',
                  }}
                >
                  {englishSubtitle}
                </p>
              )}
              <div className="mt-1.5 w-full">
                <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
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
                    fontSize: `${Math.round(Math.max(17, config.fontSizePt * 1.75) * hScale)}pt`,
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
                      fontSize: '8pt',
                    }}
                  >
                    {englishSubtitle}
                  </p>
                )}
              </div>
              {config.emblemStyle !== 'none' && (
                <CardEmblem style={config.emblemStyle} color={config.colors.accentColor} />
              )}
            </div>
          ) : (
            <div className="flex items-baseline justify-between gap-4" dir="rtl">
              <h1
                className="font-bold"
                style={{
                  fontFamily: headingFont,
                  color: config.colors.headingColor,
                  fontSize: `${Math.round(Math.max(16, config.fontSizePt * 1.6) * hScale)}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              {showEnglishTitles && (
                <span
                  dir="ltr"
                  className="italic"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: config.colors.mutedColor,
                    fontSize: '8pt',
                  }}
                >
                  {englishSubtitle}
                </span>
              )}
            </div>
          )}
        </header>

        {/* Main Measured Content Body */}
        <div ref={contentViewportRef} className="min-h-0 flex-1 overflow-hidden">
          <div
            ref={contentInnerRef}
            className="space-y-2.5"
            style={{
              fontSize: `${config.fontSizePt}pt`,
              lineHeight: config.lineHeight,
              letterSpacing: hebrewTracking,
            }}
          >
            {miSheberachCards.length === 0 && !psalmEl ? (
              <div
                dir="ltr"
                className="flex h-48 items-center justify-center rounded border border-dashed text-center text-xs"
                style={{
                  borderColor: `${config.colors.accentColor}44`,
                  color: config.colors.mutedColor,
                }}
              >
                No sections assigned to Side {pageFilter ?? 1}. Assign sections in the Liturgy tab.
              </div>
            ) : (
              <>
                {miSheberachCards.length > 0 && (
                  <div
                    dir="rtl"
                    className={
                      useGrid2x2 || useTwoCol
                        ? 'grid grid-cols-2 items-stretch gap-3'
                        : 'space-y-2.5'
                    }
                  >
                    {miSheberachCards}
                  </div>
                )}
                {psalmEl}
                {grammarGuideEl}
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        {(config.dedicationText.trim() || pageFilter) && (
          <footer
            className="mt-2 shrink-0 pt-1.5 text-center"
            style={{ borderTop: `1px solid ${config.colors.accentColor}33` }}
          >
            {config.dedicationText.trim() ? (
              <p
                style={{
                  fontFamily: headingFont,
                  color: config.colors.mutedColor,
                  fontSize: '8.5pt',
                  lineHeight: 1.3,
                }}
              >
                {config.dedicationText.trim()}
              </p>
            ) : (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  color: config.colors.mutedColor,
                  fontSize: '7.5pt',
                  opacity: 0.72,
                }}
              >
                Side {pageFilter} of 2 · {nusachMeta.label}
              </p>
            )}
          </footer>
        )}
      </div>

      {/* Non-printing Printable Margin Guide */}
      {!previewMode && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute z-20 border border-dashed"
          style={{
            top: `${margins.top}px`,
            right: `${margins.sides}px`,
            bottom: `${margins.bottom}px`,
            left: `${margins.sides}px`,
            borderColor: isDarkPaper ? 'rgba(255,255,255,0.16)' : 'rgba(120,105,85,0.22)',
          }}
        />
      )}
    </div>
  );
};
