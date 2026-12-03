import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { useOptionalStudioSuite } from '../../context/StudioSuiteContext';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import { BritLiturgicalLine, BritSectionData, getBritMilahLiturgy } from './liturgy';
import {
  BritMilahCardConfig,
  BritMilahParagraphFontKey,
  BritMilahSectionPageKey,
} from './types';

interface BritMilahCardSheetProps {
  config: BritMilahCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  BritMilahCardConfig['marginSize'],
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
  congBg: string;
  congBorder: string;
}

export const BritMilahCardSheet: React.FC<BritMilahCardSheetProps> = ({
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
  const mergedBritNames = {
    babyName: suiteNames?.babyName.trim() || config.customNames.babyName,
    fatherName: suiteNames?.fatherName.trim() || config.customNames.fatherName,
    motherName: suiteNames?.motherName.trim() || config.customNames.motherName,
  };
  const hasSuiteBritNames = Boolean(
    suiteNames?.babyName.trim() ||
      suiteNames?.fatherName.trim() ||
      suiteNames?.motherName.trim()
  );

  const liturgy = getBritMilahLiturgy(
    config.nusach,
    hasSuiteBritNames ? 'custom' : config.nameStyle,
    mergedBritNames,
    config.includeShehecheyanu
  );
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: BritMilahSectionPageKey) =>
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
  const resolveParagraphFont = (key: BritMilahParagraphFontKey) => {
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
        subBg: `${config.colors.accentColor}14`,
        accent: config.colors.accentColor,
        congBg: `${config.colors.headingColor}12`,
        congBorder: `${config.colors.headingColor}38`,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const palettes: Record<BritMilahSectionPageKey, ZonePalette> = {
    greetingAndKisei: makePalette(
      {
        title: '#143A6B',
        bg: 'rgba(20, 58, 107, 0.045)',
        border: 'rgba(20, 58, 107, 0.26)',
        subBg: 'rgba(20, 58, 107, 0.09)',
        accent: '#1E508F',
        congBg: 'rgba(20, 58, 107, 0.11)',
        congBorder: 'rgba(20, 58, 107, 0.36)',
      },
      {
        title: '#8CC0F8',
        bg: 'rgba(140, 192, 248, 0.08)',
        border: 'rgba(140, 192, 248, 0.32)',
        subBg: 'rgba(140, 192, 248, 0.14)',
        accent: '#8CC0F8',
        congBg: 'rgba(140, 192, 248, 0.16)',
        congBorder: 'rgba(140, 192, 248, 0.44)',
      }
    ),
    milahBlessings: makePalette(
      {
        title: '#7D4F12',
        bg: 'rgba(166, 120, 42, 0.055)',
        border: 'rgba(166, 120, 42, 0.28)',
        subBg: 'rgba(166, 120, 42, 0.10)',
        accent: '#9C681B',
        congBg: 'rgba(166, 120, 42, 0.13)',
        congBorder: 'rgba(166, 120, 42, 0.38)',
      },
      {
        title: '#EBC87E',
        bg: 'rgba(235, 200, 126, 0.08)',
        border: 'rgba(235, 200, 126, 0.32)',
        subBg: 'rgba(235, 200, 126, 0.14)',
        accent: '#EBC87E',
        congBg: 'rgba(235, 200, 126, 0.16)',
        congBorder: 'rgba(235, 200, 126, 0.44)',
      }
    ),
    namingAndWine: makePalette(
      {
        title: '#6D213C',
        bg: 'rgba(109, 33, 60, 0.048)',
        border: 'rgba(109, 33, 60, 0.26)',
        subBg: 'rgba(109, 33, 60, 0.09)',
        accent: '#892D4E',
        congBg: 'rgba(109, 33, 60, 0.11)',
        congBorder: 'rgba(109, 33, 60, 0.36)',
      },
      {
        title: '#F0A2BF',
        bg: 'rgba(240, 162, 191, 0.08)',
        border: 'rgba(240, 162, 191, 0.32)',
        subBg: 'rgba(240, 162, 191, 0.14)',
        accent: '#F0A2BF',
        congBg: 'rgba(240, 162, 191, 0.16)',
        congBorder: 'rgba(240, 162, 191, 0.44)',
      }
    ),
    miSheberachBaby: makePalette(
      {
        title: '#145A41',
        bg: 'rgba(20, 90, 65, 0.05)',
        border: 'rgba(20, 90, 65, 0.28)',
        subBg: 'rgba(20, 90, 65, 0.095)',
        accent: '#1C7354',
        congBg: 'rgba(20, 90, 65, 0.12)',
        congBorder: 'rgba(20, 90, 65, 0.38)',
      },
      {
        title: '#7AE0B5',
        bg: 'rgba(122, 224, 181, 0.085)',
        border: 'rgba(122, 224, 181, 0.34)',
        subBg: 'rgba(122, 224, 181, 0.14)',
        accent: '#7AE0B5',
        congBg: 'rgba(122, 224, 181, 0.16)',
        congBorder: 'rgba(122, 224, 181, 0.44)',
      }
    ),
    miSheberachMother: makePalette(
      {
        title: '#51346E',
        bg: 'rgba(81, 52, 110, 0.048)',
        border: 'rgba(81, 52, 110, 0.26)',
        subBg: 'rgba(81, 52, 110, 0.09)',
        accent: '#68458C',
        congBg: 'rgba(81, 52, 110, 0.11)',
        congBorder: 'rgba(81, 52, 110, 0.36)',
      },
      {
        title: '#CFAFF0',
        bg: 'rgba(207, 175, 240, 0.085)',
        border: 'rgba(207, 175, 240, 0.34)',
        subBg: 'rgba(207, 175, 240, 0.14)',
        accent: '#CFAFF0',
        congBg: 'rgba(207, 175, 240, 0.16)',
        congBorder: 'rgba(207, 175, 240, 0.44)',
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
    pageKey: BritMilahSectionPageKey;
    fontKey: BritMilahParagraphFontKey;
    data: BritSectionData;
  }[] = [];

  if (config.sections.greetingAndKisei && isOnPage('greetingAndKisei')) {
    visibleSections.push({
      pageKey: 'greetingAndKisei',
      fontKey: 'greeting_kisei',
      data: liturgy.greetingAndKisei,
    });
  }
  if (config.sections.milahBlessings && isOnPage('milahBlessings')) {
    visibleSections.push({
      pageKey: 'milahBlessings',
      fontKey: 'milah_blessings',
      data: liturgy.milahBlessings,
    });
  }
  if (config.sections.namingAndWine && isOnPage('namingAndWine')) {
    visibleSections.push({
      pageKey: 'namingAndWine',
      fontKey: 'naming_wine',
      data: liturgy.namingAndWine,
    });
  }
  if (config.sections.miSheberachBaby && isOnPage('miSheberachBaby')) {
    visibleSections.push({
      pageKey: 'miSheberachBaby',
      fontKey: 'misheberach_baby',
      data: liturgy.miSheberachBaby,
    });
  }
  if (config.sections.miSheberachMother && isOnPage('miSheberachMother')) {
    visibleSections.push({
      pageKey: 'miSheberachMother',
      fontKey: 'misheberach_mother',
      data: liturgy.miSheberachMother,
    });
  }

  const defaultHebrewTitle = (() => {
    const onlyBlessingsSide =
      visibleSections.length > 0 &&
      visibleSections.every(
        (s) => s.pageKey === 'miSheberachBaby' || s.pageKey === 'miSheberachMother'
      );
    if (onlyBlessingsSide) {
      return config.showNikud
        ? 'מִי שֶׁבֵּרַךְ לַתִּינוֹק וְלַיּוֹלֶדֶת'
        : 'מי שברך לתינוק וליולדת';
    }
    return config.showNikud ? 'סֵדֶר בְּרִית מִילָה' : 'סדר ברית מילה';
  })();

  const mainTitle =
    (!pageFilter || pageFilter === 1) && config.customHeaderTitle.trim()
      ? config.customHeaderTitle.trim()
      : defaultHebrewTitle;

  const subtitleText = `${translateByKey(
    'sub_brit_milah',
    primaryTitleLang,
    'Seder Brit Milah & Mi Sheberach for the Baby'
  )} · ${nusachMeta.label}`;

  const renderStyledHebrew = (raw: string, isBoldAll = false) => {
    const formatted = fmt(raw);
    if (isBoldAll) {
      return <strong className="font-extrabold">{formatted}</strong>;
    }
    if (!config.emphasizeOpeningWords) {
      return formatted;
    }
    const { first, rest } = splitOpeningWord(formatted);
    return (
      <>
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
      </>
    );
  };

  const renderLine = (line: BritLiturgicalLine, paraFont: string, palette: ZonePalette) => {
    const isCongregationLine = line.role === 'congregation';

    if (isCongregationLine) {
      return (
        <div
          key={line.id}
          className="rounded-lg px-3 py-1.5"
          style={{
            backgroundColor: palette.congBg,
            border: `1.25px solid ${palette.congBorder}`,
            borderRight: `3.5px solid ${palette.title}`,
          }}
        >
          {line.speakerHebrew && (
            <div className="mb-0.5 flex flex-wrap items-baseline justify-between gap-2">
              <span
                className="font-bold"
                style={{
                  fontFamily: headingFont,
                  color: palette.title,
                  fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
                }}
              >
                {fmt(line.speakerHebrew)}
              </span>
              {showEnglishTitles && line.speakerEnglish && (
                <span
                  dir="ltr"
                  className="font-semibold italic"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: palette.title,
                    fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.7 * 10) / 10)}pt`,
                    letterSpacing: 'normal',
                  }}
                >
                  {line.speakerEnglish}
                </span>
              )}
            </div>
          )}
          <p
            className="font-extrabold"
            style={{
              fontFamily: paraFont,
              color: palette.title,
              textAlign: config.textAlign,
              overflowWrap: 'break-word',
              wordBreak: 'normal',
              fontSize: `${Math.round(config.fontSizePt * 1.04 * 10) / 10}pt`,
            }}
          >
            {renderStyledHebrew(line.hebrew, true)}
          </p>
          <div className="font-bold">
            <PrayerAuxLines
              hebrewSource={line.hebrew}
              englishText={line.english}
              translationKey={line.translationKey}
              showTransliteration={showTranslit}
              transliterationStyle={translitStyle}
              translationLanguages={activeTranslationLangs}
              fontSizePt={config.fontSizePt}
              auxFontScale={auxFontScale}
              mutedColor={palette.title}
              accentColor={palette.title}
              compact
            />
          </div>
        </div>
      );
    }

    return (
      <div key={line.id} className="space-y-1">
        {line.speakerHebrew && (
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span
              className="font-semibold"
              style={{
                fontFamily: headingFont,
                color: palette.accent,
                fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.8 * 10) / 10)}pt`,
              }}
            >
              {fmt(line.speakerHebrew)}
            </span>
            {showEnglishTitles && line.speakerEnglish && (
              <span
                dir="ltr"
                className="italic"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  color: config.colors.mutedColor,
                  fontSize: `${Math.max(6.6, Math.round(config.fontSizePt * 0.7 * 10) / 10)}pt`,
                  letterSpacing: 'normal',
                }}
              >
                {line.speakerEnglish}
              </span>
            )}
          </div>
        )}

        <p
          style={{
            fontFamily: paraFont,
            textAlign: config.textAlign,
            overflowWrap: 'break-word',
            wordBreak: 'normal',
          }}
        >
          {renderStyledHebrew(line.hebrew, false)}
        </p>

        <PrayerAuxLines
          hebrewSource={line.hebrew}
          englishText={line.english}
          translationKey={line.translationKey}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={palette.accent}
          compact
        />

        {/* Bolded Congregational Response Callout */}
        {line.congResponseHebrew && (
          <div
            className="mt-1 rounded-md px-2.5 py-1"
            style={{
              backgroundColor: palette.congBg,
              border: `1px solid ${palette.congBorder}`,
              borderRight: `3px solid ${palette.title}`,
            }}
          >
            <p
              className="font-extrabold"
              style={{
                fontFamily: paraFont,
                color: palette.title,
                textAlign: config.textAlign,
                overflowWrap: 'break-word',
                wordBreak: 'normal',
              }}
            >
              <span
                className="ml-1.5 inline-block rounded px-1 py-0.5 text-[0.72em] font-bold"
                style={{
                  backgroundColor: palette.title,
                  color: config.colors.paperBg,
                  fontFamily: headingFont,
                }}
              >
                {fmt('קָהָל:')}
              </span>
              <strong>{fmt(line.congResponseHebrew)}</strong>
            </p>
            {line.congResponseEnglish && (
              <div className="font-bold">
                <PrayerAuxLines
                  hebrewSource={line.congResponseHebrew}
                  englishText={line.congResponseEnglish}
                  translationKey={line.congResponseKey}
                  showTransliteration={showTranslit}
                  transliterationStyle={translitStyle}
                  translationLanguages={activeTranslationLangs}
                  fontSizePt={config.fontSizePt}
                  auxFontScale={auxFontScale}
                  mutedColor={palette.title}
                  accentColor={palette.title}
                  compact
                />
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderSection = (item: {
    pageKey: BritMilahSectionPageKey;
    fontKey: BritMilahParagraphFontKey;
    data: BritSectionData;
  }) => {
    const palette = palettes[item.pageKey];
    const paraFont = resolveParagraphFont(item.fontKey);
    const localizedTitle = translateByKey(
      item.data.titleKey,
      primaryTitleLang,
      item.data.englishTitle
    );

    return (
      <section
        key={item.pageKey}
        className="break-inside-avoid rounded-xl px-3.5 py-2.5"
        style={{
          backgroundColor: palette.bg,
          border: `1.25px solid ${palette.border}`,
          borderRight: `4px solid ${palette.title}`,
        }}
      >
        <div
          className="mb-2 flex flex-wrap items-center justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center rounded px-1.5 py-0.5 text-[0.68em] font-bold"
              style={{
                backgroundColor: palette.title,
                color: config.colors.paperBg,
                fontFamily: headingFont,
              }}
            >
              {fmt(item.data.badgeHebrew)}
            </span>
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

        <div className="space-y-2">
          {item.data.lines.map((line) => renderLine(line, paraFont, palette))}
        </div>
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
      {/* Archival Paper Grain */}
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
        {/* Top Corner B"H / BS"D */}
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
              <p
                dir="rtl"
                className="mt-1 text-[7.6pt] font-bold"
                style={{ color: config.colors.mutedColor }}
              >
                {fmt('הערה: תשובות הקהל מודגשות')}
                {showEnglishTitles && (
                  <span
                    dir="ltr"
                    className="mr-1.5 inline-block italic"
                    style={{ fontFamily: 'var(--font-latin-card)' }}
                  >
                    · Congregational responses in <strong>bold</strong>
                  </span>
                )}
              </p>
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
