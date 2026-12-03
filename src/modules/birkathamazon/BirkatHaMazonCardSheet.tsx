import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import { BencherSectionBlock, getBencherLiturgy } from './liturgy';
import {
  BencherCardConfig,
  BencherParagraphFontKey,
  BencherSectionPageKey,
} from './types';

interface BirkatHaMazonCardSheetProps {
  config: BencherCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  BencherCardConfig['marginSize'],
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
  border: string;
  accent: string;
}

export const BirkatHaMazonCardSheet: React.FC<BirkatHaMazonCardSheetProps> = ({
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

  const liturgy = getBencherLiturgy(config.nusach);
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: BencherSectionPageKey) =>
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
  const resolveParagraphFont = (key: BencherParagraphFontKey) => {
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
        bg: `${config.colors.accentColor}07`,
        border: `${config.colors.accentColor}30`,
        accent: config.colors.accentColor,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const palettes: Record<BencherSectionPageKey, ZonePalette> = {
    shirHaMaalot: makePalette(
      { title: '#5B3D1A', bg: 'rgba(166,117,50,0.045)', border: 'rgba(166,117,50,0.28)', accent: '#8E6224' },
      { title: '#EED296', bg: 'rgba(238,210,150,0.08)', border: 'rgba(238,210,150,0.32)', accent: '#EED296' }
    ),
    zimun: makePalette(
      { title: '#1A3B6E', bg: 'rgba(26,59,110,0.048)', border: 'rgba(26,59,110,0.28)', accent: '#235296' },
      { title: '#9AC6F8', bg: 'rgba(154,198,248,0.08)', border: 'rgba(154,198,248,0.32)', accent: '#9AC6F8' }
    ),
    hazan: makePalette(
      { title: '#4F341A', bg: 'rgba(79,52,26,0.035)', border: 'rgba(79,52,26,0.22)', accent: '#7D542B' },
      { title: '#E7C8A6', bg: 'rgba(231,200,166,0.07)', border: 'rgba(231,200,166,0.28)', accent: '#E7C8A6' }
    ),
    nodeh: makePalette(
      { title: '#264A35', bg: 'rgba(38,74,53,0.038)', border: 'rgba(38,74,53,0.24)', accent: '#36684B' },
      { title: '#9CE0B8', bg: 'rgba(156,224,184,0.07)', border: 'rgba(156,224,184,0.28)', accent: '#9CE0B8' }
    ),
    boneh: makePalette(
      { title: '#5B293C', bg: 'rgba(91,41,60,0.038)', border: 'rgba(91,41,60,0.24)', accent: '#7E3953' },
      { title: '#EEB0C8', bg: 'rgba(238,176,200,0.07)', border: 'rgba(238,176,200,0.28)', accent: '#EEB0C8' }
    ),
    hatov: makePalette(
      { title: '#3C3366', bg: 'rgba(60,51,102,0.04)', border: 'rgba(60,51,102,0.25)', accent: '#54488D' },
      { title: '#C7BCF2', bg: 'rgba(199,188,242,0.075)', border: 'rgba(199,188,242,0.3)', accent: '#C7BCF2' }
    ),
    shevaBrachot: makePalette(
      { title: '#6E263E', bg: 'rgba(110,38,62,0.045)', border: 'rgba(110,38,62,0.28)', accent: '#963455' },
      { title: '#F2ABC2', bg: 'rgba(242,171,194,0.08)', border: 'rgba(242,171,194,0.32)', accent: '#F2ABC2' }
    ),
    alHaMichyah: makePalette(
      { title: '#684514', bg: 'rgba(166,117,50,0.055)', border: 'rgba(166,117,50,0.32)', accent: '#966520' },
      { title: '#F2D28E', bg: 'rgba(242,210,142,0.085)', border: 'rgba(242,210,142,0.34)', accent: '#F2D28E' }
    ),
    boreiNefashot: makePalette(
      { title: '#1F5347', bg: 'rgba(31,83,71,0.045)', border: 'rgba(31,83,71,0.28)', accent: '#2E7565' },
      { title: '#92DFCE', bg: 'rgba(146,223,206,0.08)', border: 'rgba(146,223,206,0.32)', accent: '#92DFCE' }
    ),
  };

  const renderStyledHebrew = (rawText: string, accentColor: string, emphasizeFirst = true) => {
    const formatted = fmt(rawText);
    const parts = formatted.split(/(\[[^\]]+\])/g);
    let firstProcessed = !emphasizeFirst;

    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        return (
          <span
            key={idx}
            style={{
              color: accentColor,
              fontWeight: 600,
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

  const showFrontHeader = !pageFilter || pageFilter === 1;
  const isAlHaMichyahOnly =
    !config.sections.hazan &&
    !config.sections.nodeh &&
    !config.sections.boneh &&
    (config.sections.alHaMichyah || config.sections.boreiNefashot);

  const mainTitleHebrew =
    config.customHeaderTitle.trim() ||
    (isAlHaMichyahOnly
      ? 'בְּרָכָה מֵעֵין שָׁלוֹשׁ וּבוֹרֵא נְפָשׁוֹת'
      : 'סֵדֶר בִּרְכַּת הַמָּזוֹן');

  const subtitleText = `${translateByKey(
    isAlHaMichyahOnly ? 'sub_almichyah' : 'sub_bencher',
    primaryTitleLang,
    isAlHaMichyahOnly ? 'Al HaMichyah & Borei Nefashot' : 'Grace After Meals (Bencher)'
  )} · ${nusachMeta.label}`;

  const renderSeasonalBox = (
    titleHebrew: string,
    titleEnglish: string,
    titleKey: string,
    hebrew: string,
    english: string,
    translationKey: string,
    palette: ZonePalette,
    fontFam: string
  ) => {
    const localizedTitle = translateByKey(titleKey, primaryTitleLang, titleEnglish);
    return (
      <div
        className="mt-2 rounded px-2.5 py-1.5"
        style={{
          backgroundColor: isDarkPaper ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.65)',
          border: `1px dashed ${palette.border}`,
        }}
      >
        <div
          dir="rtl"
          className="mb-0.5 flex flex-wrap items-baseline justify-between gap-2"
        >
          <span
            style={{
              fontFamily: headingFont,
              fontSize: `${Math.max(8.2, config.fontSizePt * 0.9 * hScale)}pt`,
              fontWeight: 700,
              color: palette.accent,
            }}
          >
            {fmt(titleHebrew)}
          </span>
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
              {localizedTitle}
            </span>
          )}
        </div>
        <p
          dir="rtl"
          style={{
            fontFamily: fontFam,
            fontSize: `${Math.max(7.5, config.fontSizePt * 0.92)}pt`,
            lineHeight: config.lineHeight,
            letterSpacing: hebrewTracking,
            color: config.colors.inkColor,
            textAlign: config.textAlign,
          }}
        >
          {renderStyledHebrew(hebrew, palette.accent, true)}
        </p>
        <PrayerAuxLines
          hebrewSource={hebrew}
          englishText={english}
          translationKey={translationKey}
          translationLanguages={activeTranslationLangs}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          fontSizePt={config.fontSizePt * 0.92}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={palette.accent}
        />
      </div>
    );
  };

  const renderSection = (key: BencherSectionPageKey, data: BencherSectionBlock) => {
    const palette = palettes[key];
    const pFont = resolveParagraphFont(key);
    const localizedTitle = translateByKey(data.titleKey, primaryTitleLang, data.titleEnglish);
    const paragraphs = data.hebrew ? data.hebrew.split('\n').filter(Boolean) : [];

    return (
      <section
        key={key}
        className="rounded-md px-3 py-2"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        {/* Header */}
        <div
          dir="rtl"
          className="mb-1 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <h2
            style={{
              fontFamily: headingFont,
              fontSize: `${Math.max(9.5, config.fontSizePt * 1.08 * hScale)}pt`,
              fontWeight: 700,
              color: palette.title,
              letterSpacing: hebrewTracking,
            }}
          >
            {fmt(data.titleHebrew)}
          </h2>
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

        {/* Optional Rubric */}
        {config.showRubrics && (data.rubricHebrew || data.rubricEnglish) && (
          <div className="mb-1.5 space-y-0.5">
            {data.rubricHebrew && (
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.2, config.fontSizePt * 0.78)}pt`,
                  color: palette.accent,
                  fontWeight: 600,
                }}
              >
                {fmt(data.rubricHebrew)}
              </p>
            )}
            {showEnglishTitles && data.rubricEnglish && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.8, config.fontSizePt * 0.64)}pt`,
                  color: config.colors.mutedColor,
                  fontStyle: 'italic',
                }}
              >
                {data.rubricKey
                  ? translateByKey(data.rubricKey, primaryTitleLang, data.rubricEnglish)
                  : data.rubricEnglish}
              </p>
            )}
          </div>
        )}

        {/* Zimun Call & Response with Bolded Congregational Lines */}
        {data.callResponse && (
          <div className="space-y-1">
            {data.callResponse.map((line, lineIdx) => {
              const isCongregation = line.role === 'congregation';
              return (
                <div
                  key={lineIdx}
                  className={isCongregation ? 'rounded px-2 py-0.5' : ''}
                  style={
                    isCongregation
                      ? {
                          backgroundColor: isDarkPaper
                            ? 'rgba(255,255,255,0.07)'
                            : `${palette.accent}12`,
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
                      color: isCongregation ? palette.title : config.colors.inkColor,
                      fontWeight: isCongregation ? 700 : 400,
                      textAlign: config.textAlign,
                    }}
                  >
                    {line.roleLabelHebrew && (
                      <span
                        style={{
                          fontWeight: 700,
                          color: palette.accent,
                          marginLeft: '6px',
                          fontSize: `${Math.max(7.5, config.fontSizePt * 0.85)}pt`,
                        }}
                      >
                        {fmt(line.roleLabelHebrew)}
                      </span>
                    )}
                    {renderStyledHebrew(line.hebrew, palette.accent, false)}
                  </p>
                  {(activeTranslationLangs.length > 0 || showTranslit) && (
                    <PrayerAuxLines
                      hebrewSource={line.hebrew}
                      englishText={
                        line.roleLabelEnglish
                          ? `${line.roleLabelEnglish} ${line.english}`
                          : line.english
                      }
                      translationLanguages={activeTranslationLangs}
                      showTransliteration={showTranslit}
                      transliterationStyle={translitStyle}
                      fontSizePt={config.fontSizePt}
                      auxFontScale={auxFontScale}
                      mutedColor={config.colors.mutedColor}
                      accentColor={palette.accent}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Regular Paragraphs */}
        {paragraphs.length > 0 && (
          <div className="space-y-1.5">
            {paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                dir="rtl"
                style={{
                  fontFamily: pFont,
                  fontSize: `${config.fontSizePt}pt`,
                  lineHeight: config.lineHeight,
                  letterSpacing: hebrewTracking,
                  color: config.colors.inkColor,
                  textAlign: config.textAlign,
                }}
              >
                {renderStyledHebrew(para, palette.accent, pIdx === 0)}
              </p>
            ))}

            <PrayerAuxLines
              hebrewSource={data.hebrew}
              englishText={data.english}
              translationKey={data.translationKey}
              translationLanguages={activeTranslationLangs}
              showTransliteration={showTranslit}
              transliterationStyle={translitStyle}
              fontSizePt={config.fontSizePt}
              auxFontScale={auxFontScale}
              mutedColor={config.colors.mutedColor}
              accentColor={palette.accent}
            />
          </div>
        )}

        {/* Optional Al HaNissim inside Nodeh (2nd Blessing) */}
        {key === 'nodeh' &&
          config.includeAlHaNissim &&
          renderSeasonalBox(
            liturgy.alHaNissim.titleHebrew,
            liturgy.alHaNissim.titleEnglish,
            liturgy.alHaNissim.titleKey,
            liturgy.alHaNissim.hebrew,
            liturgy.alHaNissim.english,
            liturgy.alHaNissim.translationKey,
            palette,
            pFont
          )}

        {/* Optional Retzeh & Ya'aleh V'Yavo inside Boneh (3rd Blessing) */}
        {key === 'boneh' &&
          config.includeRetzeh &&
          renderSeasonalBox(
            liturgy.retzeh.titleHebrew,
            liturgy.retzeh.titleEnglish,
            liturgy.retzeh.titleKey,
            liturgy.retzeh.hebrew,
            liturgy.retzeh.english,
            liturgy.retzeh.translationKey,
            palette,
            pFont
          )}
        {key === 'boneh' &&
          config.includeYaalehVeYavo &&
          renderSeasonalBox(
            liturgy.yaalehVeYavo.titleHebrew,
            liturgy.yaalehVeYavo.titleEnglish,
            liturgy.yaalehVeYavo.titleKey,
            liturgy.yaalehVeYavo.hebrew,
            liturgy.yaalehVeYavo.english,
            liturgy.yaalehVeYavo.translationKey,
            palette,
            pFont
          )}
      </section>
    );
  };

  const orderedEntries: { key: BencherSectionPageKey; data: BencherSectionBlock }[] = [
    { key: 'shirHaMaalot', data: liturgy.shirHaMaalot },
    { key: 'zimun', data: liturgy.zimun },
    { key: 'hazan', data: liturgy.hazan },
    { key: 'nodeh', data: liturgy.nodeh },
    { key: 'boneh', data: liturgy.boneh },
    { key: 'hatov', data: liturgy.hatov },
    { key: 'shevaBrachot', data: liturgy.shevaBrachot },
    { key: 'alHaMichyah', data: liturgy.alHaMichyah },
    { key: 'boreiNefashot', data: liturgy.boreiNefashot },
  ];

  const visibleEntries = orderedEntries.filter(
    (entry) => config.sections[entry.key] && isOnPage(entry.key)
  );

  const useTwoCol = config.layoutMode === 'two_column' && visibleEntries.length > 1;
  const splitIdx = Math.ceil(visibleEntries.length / 2);
  const rightCol = useTwoCol ? visibleEntries.slice(0, splitIdx) : visibleEntries;
  const leftCol = useTwoCol ? visibleEntries.slice(splitIdx) : [];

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
      {/* Paper Grain Overlay */}
      {grainClass && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${grainClass}`}
          style={{ opacity: (config.paperTextureIntensity ?? 68) / 100 }}
        />
      )}

      {/* Soft Archival Vignette */}
      {config.paperVignette && (
        <div
          aria-hidden="true"
          className="paper-vignette-soft pointer-events-none absolute inset-0"
        />
      )}

      {/* Decorative Archival Border Frame */}
      <CardBorderFrame
        style={config.borderStyle}
        color={config.colors.accentColor}
        orientation={config.orientation}
        borderSize={config.borderSize}
        borderInset={config.borderInset}
        customBorderImage={config.customBorderImage}
      />

      {/* Non-Printing Margin Guides */}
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

      {/* Printable Safe Area */}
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
          {/* B"SD Corner Mark */}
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

          {/* Sheet Header */}
          {showFrontHeader ? (
            <header className="mb-2.5 text-center">
              {config.headerStyle !== 'minimal' && config.emblemStyle !== 'none' && (
                <div className="mb-1 flex justify-center">
                  <CardEmblem
                    style={config.emblemStyle}
                    color={config.colors.accentColor}
                  />
                </div>
              )}

              <h1
                dir="rtl"
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(15, config.fontSizePt * 1.95 * hScale)}pt`,
                  lineHeight: 1.15,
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
                    fontSize: '8.5pt',
                    color: config.colors.mutedColor,
                    letterSpacing: '0.04em',
                  }}
                >
                  {subtitleText}
                </p>
              )}

              {config.dividerStyle !== 'none' && (
                <div className="mt-1.5">
                  <SectionDivider
                    style={config.dividerStyle}
                    color={config.colors.accentColor}
                  />
                </div>
              )}
            </header>
          ) : (
            <header className="mb-2 flex items-baseline justify-between border-b pb-1" style={{ borderColor: `${config.colors.accentColor}38` }}>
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

          {/* Sections Grid */}
          {visibleEntries.length === 0 ? (
            <div className="py-16 text-center text-sm text-stone-400">
              No sections assigned to this page. Toggle sections or route pages in the inspector.
            </div>
          ) : useTwoCol ? (
            <div dir="rtl" className="grid grid-cols-2 items-start gap-3">
              <div className="flex flex-col gap-2.5">
                {rightCol.map((entry) => renderSection(entry.key, entry.data))}
              </div>
              <div className="flex flex-col gap-2.5">
                {leftCol.map((entry) => renderSection(entry.key, entry.data))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              {visibleEntries.map((entry) => renderSection(entry.key, entry.data))}
            </div>
          )}

          {/* Optional Dedication Footer */}
          {config.dedicationText.trim() && (!pageFilter || pageFilter === 2 || config.printSides === 'single') && (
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
