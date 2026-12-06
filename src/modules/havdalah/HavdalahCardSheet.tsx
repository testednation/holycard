import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import { translateByKey } from '../../data/translations';
import { getHavdalahLiturgy, HavdalahSectionData } from './liturgy';
import {
  HavdalahCardConfig,
  HavdalahParagraphFontKey,
  HavdalahSectionPageKey,
} from './types';

interface HavdalahCardSheetProps {
  config: HavdalahCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  HavdalahCardConfig['marginSize'],
  { top: number; sides: number; bottom: number }
> = {
  narrow: { top: 38, sides: 42, bottom: 34 },
  standard: { top: 48, sides: 52, bottom: 42 },
  generous: { top: 60, sides: 64, bottom: 52 },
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

export const HavdalahCardSheet: React.FC<HavdalahCardSheetProps> = ({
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

  const liturgy = getHavdalahLiturgy(config.nusach);
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: HavdalahSectionPageKey) =>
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
  const resolveParagraphFont = (key: HavdalahParagraphFontKey) => {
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
    if (!config.colorCodeElements) {
      return {
        title: config.colors.headingColor,
        bg: `${config.colors.accentColor}08`,
        border: `${config.colors.accentColor}34`,
        accent: config.colors.accentColor,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const palettes: Record<HavdalahSectionPageKey, ZonePalette> = {
    opening: makePalette(
      { title: '#1E315E', bg: 'rgba(30,49,94,0.04)', border: 'rgba(30,49,94,0.24)', accent: '#2D4A8C' },
      { title: '#A7C5F7', bg: 'rgba(167,197,247,0.075)', border: 'rgba(167,197,247,0.3)', accent: '#A7C5F7' }
    ),
    wine: makePalette(
      { title: '#6E1E38', bg: 'rgba(110,30,56,0.048)', border: 'rgba(110,30,56,0.28)', accent: '#94294C' },
      { title: '#F2A3BE', bg: 'rgba(242,163,190,0.085)', border: 'rgba(242,163,190,0.32)', accent: '#F2A3BE' }
    ),
    besamim: makePalette(
      { title: '#1F563D', bg: 'rgba(31,86,61,0.048)', border: 'rgba(31,86,61,0.28)', accent: '#2E7857' },
      { title: '#8CE0B8', bg: 'rgba(140,224,184,0.085)', border: 'rgba(140,224,184,0.32)', accent: '#8CE0B8' }
    ),
    flame: makePalette(
      { title: '#8C4E12', bg: 'rgba(181,123,39,0.06)', border: 'rgba(181,123,39,0.34)', accent: '#B57B27' },
      { title: '#F5CE7E', bg: 'rgba(245,206,126,0.09)', border: 'rgba(245,206,126,0.36)', accent: '#F5CE7E' }
    ),
    havdalahBlessing: makePalette(
      { title: '#2C265E', bg: 'rgba(44,38,94,0.048)', border: 'rgba(44,38,94,0.28)', accent: '#483F91' },
      { title: '#C2B7F7', bg: 'rgba(194,183,247,0.085)', border: 'rgba(194,183,247,0.32)', accent: '#C2B7F7' }
    ),
    leishevBaSukkah: makePalette(
      { title: '#2C5E2E', bg: 'rgba(44,94,46,0.055)', border: 'rgba(44,94,46,0.30)', accent: '#3D7D40' },
      { title: '#9CE3A0', bg: 'rgba(156,227,160,0.09)', border: 'rgba(156,227,160,0.34)', accent: '#9CE3A0' }
    ),
    alHagefen: makePalette(
      { title: '#5E1B3E', bg: 'rgba(94,27,62,0.048)', border: 'rgba(94,27,62,0.28)', accent: '#822957' },
      { title: '#EEA4CB', bg: 'rgba(238,164,203,0.085)', border: 'rgba(238,164,203,0.32)', accent: '#EEA4CB' }
    ),
    eliyahu: makePalette(
      { title: '#1A4E61', bg: 'rgba(26,78,97,0.042)', border: 'rgba(26,78,97,0.25)', accent: '#276D87' },
      { title: '#94D7ED', bg: 'rgba(148,215,237,0.08)', border: 'rgba(148,215,237,0.3)', accent: '#94D7ED' }
    ),
    hamavdil: makePalette(
      { title: '#5A3A20', bg: 'rgba(90,58,32,0.042)', border: 'rgba(90,58,32,0.25)', accent: '#855732' },
      { title: '#EBC9A2', bg: 'rgba(235,201,162,0.08)', border: 'rgba(235,201,162,0.3)', accent: '#EBC9A2' }
    ),
    veyitenLecha: makePalette(
      { title: '#354F2D', bg: 'rgba(53,79,45,0.04)', border: 'rgba(53,79,45,0.24)', accent: '#4C7041' },
      { title: '#B5E0A6', bg: 'rgba(181,224,166,0.075)', border: 'rgba(181,224,166,0.3)', accent: '#B5E0A6' }
    ),
  };

  const renderStyledHebrew = (rawText: string, accentColor: string, emphasizeFirst = true) => {
    const formatted = fmt(rawText);
    const parts = formatted.split(/(\[[^\]]+\])/g);
    let firstProcessed = !emphasizeFirst;

    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        return (
          <span key={idx} style={{ color: accentColor, fontWeight: 600 }}>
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
  const mainTitleHebrew = config.customHeaderTitle.trim() || 'סֵדֶר הַבְדָּלָה לְמוֹצָאֵי שַׁבָּת';
  const subtitleText = `${translateByKey(
    'sub_havdalah',
    primaryTitleLang,
    'Havdalah & Motza’ei Shabbat Hymns'
  )} · ${nusachMeta.label}`;

  const renderSection = (key: HavdalahSectionPageKey, data: HavdalahSectionData) => {
    const palette = palettes[key];
    const pFont = resolveParagraphFont(key);
    const localizedTitle = translateByKey(data.titleKey, primaryTitleLang, data.titleEnglish);
    const paragraphs = data.hebrew.split('\n').filter(Boolean);

    return (
      <section
        key={key}
        className="rounded-md px-3.5 py-2.5"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        {/* Title Row */}
        <div
          dir="rtl"
          className="mb-1 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-baseline gap-2">
            {data.stepNumber && (
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(9.5, config.fontSizePt * 0.95 * hScale)}pt`,
                  fontWeight: 700,
                  color: palette.accent,
                }}
              >
                {data.stepNumber}.
              </span>
            )}
            <h2
              style={{
                fontFamily: headingFont,
                fontSize: `${Math.max(10, config.fontSizePt * 1.12 * hScale)}pt`,
                fontWeight: 700,
                color: palette.title,
                letterSpacing: hebrewTracking,
              }}
            >
              {fmt(data.titleHebrew)}
            </h2>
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

        {/* Halachic Rubric */}
        {config.showRubrics && (data.rubricHebrew || data.rubricEnglish) && (
          <div className="mb-1.5 space-y-0.5">
            {data.rubricHebrew && (
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.4, config.fontSizePt * 0.78)}pt`,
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
                  fontSize: `${Math.max(7, config.fontSizePt * 0.64)}pt`,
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

        {/* Hebrew Body + Bolded Congregational Response */}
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
                color: config.colors.inkColor,
                textAlign: config.textAlign,
              }}
            >
              {renderStyledHebrew(para, palette.accent, pIdx === 0)}
              {pIdx === paragraphs.length - 1 && data.congregationCueHebrew && (
                <span
                  style={{
                    fontWeight: 800,
                    color: palette.title,
                    marginRight: '8px',
                  }}
                >
                  {' '}
                  ({fmt(data.congregationCueHebrew)})
                </span>
              )}
            </p>
          ))}

          <PrayerAuxLines
            hebrewSource={data.hebrew}
            englishText={
              data.congregationCueEnglish
                ? `${data.english} [${data.congregationCueEnglish}]`
                : data.english
            }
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
      </section>
    );
  };

  const orderedEntries: { key: HavdalahSectionPageKey; data: HavdalahSectionData }[] = [
    { key: 'opening', data: liturgy.opening },
    { key: 'wine', data: liturgy.wine },
    { key: 'besamim', data: liturgy.besamim },
    { key: 'flame', data: liturgy.flame },
    { key: 'havdalahBlessing', data: liturgy.havdalahBlessing },
    { key: 'leishevBaSukkah', data: liturgy.leishevBaSukkah },
    { key: 'alHagefen', data: liturgy.alHagefen },
    { key: 'veyitenLecha', data: liturgy.veyitenLecha },
    { key: 'eliyahu', data: liturgy.eliyahu },
    { key: 'hamavdil', data: liturgy.hamavdil },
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
      {grainClass && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${grainClass}`}
          style={{ opacity: (config.paperTextureIntensity ?? 66) / 100 }}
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
            <header className="mb-3 text-center">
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
                  fontSize: `${Math.max(16, config.fontSizePt * 1.9 * hScale)}pt`,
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
                    fontSize: '8.6pt',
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
                {fmt(mainTitleHebrew)} (זְמִירוֹת וּבְרָכוֹת)
              </span>
            </header>
          )}

          {visibleEntries.length === 0 ? (
            <div className="py-16 text-center text-sm text-stone-400">
              No sections assigned to this page. Toggle sections in the inspector.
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

          {config.dedicationText.trim() && (!pageFilter || pageFilter === 2 || config.printSides === 'single') && (
            <footer
              className="mt-3 border-t pt-1.5 text-center"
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
