import React, { useLayoutEffect, useRef } from 'react';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import {
  translateByKey,
  translateEshetChayilVerse,
  translateShalomStanza,
} from '../../data/translations';
import {
  ESHET_CHAYIL_VERSES,
  getShabbatDayKiddush,
  getShabbatNightKiddush,
  getShalomAleichem,
  getSukkahBlessing,
  getYomTovDayKiddush,
  getYomTovNightKiddush,
  TABLE_BLESSINGS,
} from './liturgy';
import { KiddushCardConfig, KiddushParagraphFontKey, KiddushSectionPageKey } from './types';

interface KiddushCardSheetProps {
  config: KiddushCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<KiddushCardConfig['marginSize'], { top: number; sides: number; bottom: number }> = {
  narrow: { top: 44, sides: 44, bottom: 40 },
  standard: { top: 56, sides: 54, bottom: 48 },
  generous: { top: 68, sides: 68, bottom: 58 },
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

interface SectionZonePalette {
  title: string;
  bg: string;
  border: string;
  subBg: string;
  accent: string;
}

export const KiddushCardSheet: React.FC<KiddushCardSheetProps> = ({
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

  const shalomData = getShalomAleichem(config.nusach);
  const shabbatNightData = getShabbatNightKiddush(config.nusach);
  const shabbatDayData = getShabbatDayKiddush(config.nusach);
  const yomTovNightData = getYomTovNightKiddush(
    config.nusach,
    config.festival,
    config.yomTovOnShabbat
  );
  const yomTovDayData = getYomTovDayKiddush(
    config.nusach,
    config.festival,
    config.yomTovOnShabbat
  );
  const sukkahData = getSukkahBlessing(config.nusach);
  const nusachMeta = NUSACH_META[config.nusach];

  const isOnPage = (key: KiddushSectionPageKey) =>
    !pageFilter || (config.sectionPages?.[key] ?? 1) === pageFilter;

  const hasShalom = config.sections.shalomAleichem && isOnPage('shalomAleichem');
  const hasEshet = config.sections.eshetChayil && isOnPage('eshetChayil');
  const hasShabbatNight = config.sections.shabbatNightKiddush && isOnPage('shabbatNightKiddush');
  const hasShabbatDay = config.sections.shabbatDayKiddush && isOnPage('shabbatDayKiddush');
  const hasYomTovNight = config.sections.yomTovNightKiddush && isOnPage('yomTovNightKiddush');
  const hasYomTovDay = config.sections.yomTovDayKiddush && isOnPage('yomTovDayKiddush');
  const hasTableBlessings = config.sections.tableBlessings && isOnPage('tableBlessings');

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
  const showEnglishBody = activeTranslationLangs.length > 0;
  const showTranslit = Boolean(config.showTransliteration);
  const translitStyle = config.transliterationStyle ?? 'sephardi';
  const auxFontScale = config.auxFontScale ?? 0.78;
  const hasAnyAux = showTranslit || showEnglishBody;

  const hScale = config.headingScale ?? 1;
  const letterSpacingEm = config.letterSpacingEm ?? 0;
  const hebrewTracking = `${letterSpacingEm}em`;

  let paragraphIndex = 0;
  const resolveParagraphFont = (key: KiddushParagraphFontKey) => {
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

  const makePalette = (
    light: { title: string; bg: string; border: string; subBg: string; accent: string },
    dark: { title: string; bg: string; border: string; subBg: string; accent: string }
  ): SectionZonePalette => {
    if (!config.colorCodeSections) {
      return {
        title: config.colors.headingColor,
        bg: `${config.colors.accentColor}09`,
        border: `${config.colors.accentColor}3A`,
        subBg: `${config.colors.accentColor}12`,
        accent: config.colors.accentColor,
      };
    }
    return isDarkPaper ? dark : light;
  };

  const songsPalette = makePalette(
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
      border: 'rgba(232, 194, 114, 0.32)',
      subBg: 'rgba(232, 194, 114, 0.14)',
      accent: '#E8C272',
    }
  );

  const shabbatNightPalette = makePalette(
    {
      title: '#7A2034',
      bg: 'rgba(122, 32, 52, 0.05)',
      border: 'rgba(122, 32, 52, 0.28)',
      subBg: 'rgba(122, 32, 52, 0.09)',
      accent: '#8E2A40',
    },
    {
      title: '#F0A6B6',
      bg: 'rgba(240, 166, 182, 0.09)',
      border: 'rgba(240, 166, 182, 0.34)',
      subBg: 'rgba(240, 166, 182, 0.14)',
      accent: '#F0A6B6',
    }
  );

  const shabbatDayPalette = makePalette(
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
  );

  const yomTovPalette = makePalette(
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
  );

  const sukkahPalette = makePalette(
    {
      title: '#4A5D23',
      bg: 'rgba(74, 93, 35, 0.06)',
      border: 'rgba(74, 93, 35, 0.3)',
      subBg: 'rgba(74, 93, 35, 0.1)',
      accent: '#5C742C',
    },
    {
      title: '#B9D67A',
      bg: 'rgba(185, 214, 122, 0.1)',
      border: 'rgba(185, 214, 122, 0.34)',
      subBg: 'rgba(185, 214, 122, 0.15)',
      accent: '#B9D67A',
    }
  );

  const tablePalette = makePalette(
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
    const hasSongs = hasShalom || hasEshet;
    const hasShabbatK = hasShabbatNight || hasShabbatDay;
    const hasYomTovK = hasYomTovNight || hasYomTovDay;

    if (hasSongs && !hasShabbatK && !hasYomTovK) {
      return config.showNikud ? 'שָׁלוֹם עֲלֵיכֶם וְאֵשֶׁת חַיִל' : 'שלום עליכם ואשת חיל';
    }
    if (!hasSongs && hasShabbatK && hasYomTovK) {
      return config.showNikud ? 'סֵדֶר קִדּוּשׁ לְשַׁבָּת וְיוֹם טוֹב' : 'סדר קידוש לשבת ויום טוב';
    }
    if (!hasSongs && hasYomTovK && !hasShabbatK) {
      return config.showNikud ? 'סֵדֶר קִדּוּשׁ לְיוֹם טוֹב' : 'סדר קידוש ליום טוב';
    }
    if (hasSongs && hasShabbatK && !hasYomTovK) {
      return config.showNikud ? 'סֵדֶר לֵיל שַׁבָּת וְקִדּוּשׁ' : 'סדר ליל שבת וקידוש';
    }
    return config.showNikud ? 'קִדּוּשׁ לְשַׁבָּת וְיוֹם טוֹב' : 'קידוש לשבת ויום טוב';
  })();

  const mainTitle =
    (!pageFilter || pageFilter === 1) && config.customHeaderTitle.trim()
      ? config.customHeaderTitle.trim()
      : defaultMainTitle;

  const englishSubtitle = (() => {
    if (primaryTitleLang !== 'en') {
      return `${translateByKey('sub_kiddush', primaryTitleLang, 'Shabbat & Yom Tov Kiddush')} · ${nusachMeta.label}`;
    }
    const parts: string[] = [];
    if (hasShalom) parts.push('Shalom Aleichem');
    if (hasEshet) parts.push('Eshet Chayil');
    if (hasShabbatNight || hasShabbatDay) parts.push('Shabbat Kiddush');
    if (hasYomTovNight || hasYomTovDay) parts.push('Yom Tov Kiddush');
    const summary = parts.length > 0 ? parts.join(' · ') : 'Shabbat & Yom Tov Kiddush';
    return `${summary} · ${nusachMeta.label}`;
  })();

  const renderStyledHebrew = (rawText: string, accentColor?: string) => {
    const formatted = fmt(rawText);
    if (!config.emphasizeOpeningWords) return formatted;
    const { first, rest } = splitOpeningWord(formatted);
    return (
      <>
        <span
          className="font-bold"
          style={{
            color: accentColor ?? config.colors.headingColor,
            fontSize: '1.07em',
          }}
        >
          {first}
        </span>
        {rest}
      </>
    );
  };

  const renderZoneHeader = (
    hebrewTitle: string,
    englishTitle: string,
    palette: SectionZonePalette,
    kickerHebrew?: string
  ) => (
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
            fontSize: `${Math.round(config.fontSizePt * 1.16 * hScale * 10) / 10}pt`,
            lineHeight: 1.2,
          }}
        >
          {fmt(hebrewTitle)}
        </h2>
        {kickerHebrew && (
          <span
            style={{
              color: palette.accent,
              fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
              opacity: 0.88,
            }}
          >
            {fmt(kickerHebrew)}
          </span>
        )}
      </div>
      {showEnglishTitles && (
        <span
          dir="ltr"
          className="italic"
          style={{
            fontFamily: 'var(--font-latin-card)',
            color: palette.title,
            opacity: 0.82,
            fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
            letterSpacing: 'normal',
          }}
        >
          {englishTitle}
        </span>
      )}
    </div>
  );

  const renderAux = (
    hebrewSource: string | undefined,
    englishText: string | undefined,
    opts?: {
      translationKey?: string;
      customTranslator?: (lang: TranslationLanguage) => string;
      accentColor?: string;
      compact?: boolean;
    }
  ) => (
    <PrayerAuxLines
      hebrewSource={hebrewSource}
      englishText={englishText}
      translationKey={opts?.translationKey}
      customTranslator={opts?.customTranslator}
      showTransliteration={showTranslit}
      transliterationStyle={translitStyle}
      translationLanguages={activeTranslationLangs}
      fontSizePt={config.fontSizePt}
      auxFontScale={auxFontScale}
      mutedColor={config.colors.mutedColor}
      accentColor={opts?.accentColor}
      compact={opts?.compact ?? true}
    />
  );

  const renderEnglishLine = (text: string, className = 'mt-0.5') =>
    showEnglishBody ? (
      <div className={className}>
        {renderAux(undefined, text, { compact: true })}
      </div>
    ) : null;

  const shalomFont = hasShalom ? resolveParagraphFont('shalom_aleichem') : bodyFont;
  const eshetFont = hasEshet ? resolveParagraphFont('eshet_chayil') : bodyFont;
  const shabbatNightFont = hasShabbatNight ? resolveParagraphFont('shabbat_night') : bodyFont;
  const shabbatDayFont = hasShabbatDay ? resolveParagraphFont('shabbat_day') : bodyFont;
  const yomTovNightFont = hasYomTovNight ? resolveParagraphFont('yom_tov_night') : bodyFont;
  const yomTovDayFont = hasYomTovDay ? resolveParagraphFont('yom_tov_day') : bodyFont;
  const tableFont = hasTableBlessings ? resolveParagraphFont('table_blessings') : bodyFont;

  const shalomEl = hasShalom ? (
    <section
      key="shalom"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: songsPalette.bg,
        border: `1px solid ${songsPalette.border}`,
      }}
    >
      {renderZoneHeader(
        shalomData.hebrewTitle,
        translateByKey('title_shalom_aleichem', primaryTitleLang, shalomData.englishTitle),
        songsPalette,
        shalomData.repeatNoteHebrew
      )}
      <div className="space-y-1">
        {shalomData.stanzas.map((stanza, idx) => (
          <div key={stanza.id}>
            <p style={{ fontFamily: shalomFont, textAlign: config.textAlign }}>
              {renderStyledHebrew(stanza.hebrew, songsPalette.title)}
            </p>
            {renderAux(stanza.hebrew, stanza.english, {
              customTranslator: (lang) => translateShalomStanza(idx, lang, stanza.english),
              accentColor: songsPalette.title,
            })}
          </div>
        ))}
        <div
          className="mt-1.5 pt-1.5"
          style={{ borderTop: `1px dashed ${songsPalette.border}` }}
        >
          <p
            style={{
              fontFamily: shalomFont,
              textAlign: config.textAlign,
              fontSize: '0.94em',
            }}
          >
            {fmt(shalomData.closingVersesHebrew)}
          </p>
          {renderAux(shalomData.closingVersesHebrew, shalomData.closingVersesEnglish, {
            accentColor: songsPalette.title,
          })}
        </div>
      </div>
    </section>
  ) : null;

  const eshetEl = hasEshet ? (
    <section
      key="eshet"
      dir="rtl"
      className="break-inside-auto rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: songsPalette.bg,
        border: `1px solid ${songsPalette.border}`,
      }}
    >
      {renderZoneHeader(
        'אֵשֶׁת חַיִל',
        translateByKey('title_eshet_chayil', primaryTitleLang, 'Eshet Chayil · Proverbs 31:10–31'),
        songsPalette
      )}
      <div
        className={
          config.columnLayout === 'single' && !hasAnyAux
            ? 'grid grid-cols-2 gap-x-5 gap-y-0.5'
            : 'space-y-0.5'
        }
      >
        {ESHET_CHAYIL_VERSES.map((v, idx) => {
          const formatted = fmt(v.hebrew);
          const firstLetter = formatted.slice(0, 1);
          const remainder = formatted.slice(1);
          return (
            <div key={v.letter}>
              <p
                style={{
                  fontFamily: eshetFont,
                  textAlign: config.textAlign === 'center' ? 'center' : 'right',
                }}
              >
                {config.highlightAcrostic ? (
                  <>
                    <span
                      className="font-bold"
                      style={{ color: songsPalette.title, fontSize: '1.12em' }}
                    >
                      {firstLetter}
                    </span>
                    {remainder}
                  </>
                ) : (
                  formatted
                )}
              </p>
              {renderAux(v.hebrew, v.english, {
                customTranslator: (lang) => translateEshetChayilVerse(idx, lang, v.english),
                accentColor: songsPalette.title,
              })}
            </div>
          );
        })}
      </div>
    </section>
  ) : null;

  const shabbatNightEl = hasShabbatNight ? (
    <section
      key="shabbat_night"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: shabbatNightPalette.bg,
        border: `1px solid ${shabbatNightPalette.border}`,
      }}
    >
      {renderZoneHeader(
        shabbatNightData.hebrewTitle,
        translateByKey('title_shabbat_night', primaryTitleLang, shabbatNightData.englishTitle),
        shabbatNightPalette
      )}
      <div className="space-y-1.5">
        <p style={{ fontFamily: shabbatNightFont, textAlign: config.textAlign }}>
          {shabbatNightData.silentIntroHebrew && (
            <span
              className="ml-1"
              style={{
                color: config.colors.mutedColor,
                fontSize: '0.88em',
              }}
            >
              {fmt(shabbatNightData.silentIntroNoteHebrew ?? '')}{' '}
              {fmt(shabbatNightData.silentIntroHebrew)}:{' '}
            </span>
          )}
          {renderStyledHebrew(shabbatNightData.vayechuluHebrew, shabbatNightPalette.title)}
        </p>
        {renderAux(shabbatNightData.vayechuluHebrew, shabbatNightData.vayechuluEnglish, {
          accentColor: shabbatNightPalette.title,
        })}

        <div
          className="rounded px-2.5 py-1.5"
          style={{
            backgroundColor: shabbatNightPalette.subBg,
            border: `1px solid ${shabbatNightPalette.border}`,
          }}
        >
          <p style={{ fontFamily: shabbatNightFont, textAlign: config.textAlign }}>
            <span
              className="ml-1.5 font-semibold"
              style={{ color: shabbatNightPalette.title, fontSize: '0.88em' }}
            >
              {fmt(shabbatNightData.savriHebrew)}{' '}
              <span style={{ opacity: 0.78 }}>{fmt(shabbatNightData.savriResponseHebrew)}</span>
            </span>
            <span className="font-semibold">{fmt(shabbatNightData.hagafenHebrew)}</span>
          </p>
          {renderAux(shabbatNightData.hagafenHebrew, shabbatNightData.hagafenEnglish, {
            accentColor: shabbatNightPalette.title,
          })}
        </div>

        <p style={{ fontFamily: shabbatNightFont, textAlign: config.textAlign }}>
          {renderStyledHebrew(shabbatNightData.sanctificationHebrew, shabbatNightPalette.title)}
        </p>
        {renderAux(shabbatNightData.sanctificationHebrew, shabbatNightData.sanctificationEnglish, {
          translationKey: 'shabbat_night_kiddush',
          accentColor: shabbatNightPalette.title,
        })}
      </div>
    </section>
  ) : null;

  const shabbatDayEl = hasShabbatDay ? (
    <section
      key="shabbat_day"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: shabbatDayPalette.bg,
        border: `1px solid ${shabbatDayPalette.border}`,
      }}
    >
      {renderZoneHeader(
        shabbatDayData.hebrewTitle,
        translateByKey('title_shabbat_day', primaryTitleLang, shabbatDayData.englishTitle),
        shabbatDayPalette
      )}
      <div className="space-y-1.5">
        {config.sections.includeImTashiv && (
          <div>
            <p style={{ fontFamily: shabbatDayFont, textAlign: config.textAlign }}>
              {renderStyledHebrew(shabbatDayData.imTashivHebrew, shabbatDayPalette.title)}
            </p>
            {renderAux(shabbatDayData.imTashivHebrew, shabbatDayData.imTashivEnglish, {
              accentColor: shabbatDayPalette.title,
            })}
          </div>
        )}
        <div>
          <p style={{ fontFamily: shabbatDayFont, textAlign: config.textAlign }}>
            {renderStyledHebrew(shabbatDayData.veshamruHebrew, shabbatDayPalette.title)}
          </p>
          {renderAux(shabbatDayData.veshamruHebrew, shabbatDayData.veshamruEnglish, {
            accentColor: shabbatDayPalette.title,
          })}
        </div>
        <div>
          <p style={{ fontFamily: shabbatDayFont, textAlign: config.textAlign }}>
            {renderStyledHebrew(shabbatDayData.zachorHebrew, shabbatDayPalette.title)}
          </p>
          {renderAux(shabbatDayData.zachorHebrew, shabbatDayData.zachorEnglish, {
            translationKey: 'shabbat_day_kiddush',
            accentColor: shabbatDayPalette.title,
          })}
        </div>
        <div
          className="rounded px-2.5 py-1.5"
          style={{
            backgroundColor: shabbatDayPalette.subBg,
            border: `1px solid ${shabbatDayPalette.border}`,
          }}
        >
          <p style={{ fontFamily: shabbatDayFont, textAlign: config.textAlign }}>
            <span
              className="ml-1.5 font-semibold"
              style={{ color: shabbatDayPalette.title, fontSize: '0.88em' }}
            >
              {fmt(shabbatDayData.savriHebrew)}{' '}
              <span style={{ opacity: 0.78 }}>{fmt(shabbatDayData.savriResponseHebrew)}</span>
            </span>
            <span className="font-semibold">{fmt(shabbatDayData.hagafenHebrew)}</span>
          </p>
          {renderAux(shabbatDayData.hagafenHebrew, shabbatDayData.hagafenEnglish, {
            accentColor: shabbatDayPalette.title,
          })}
        </div>
      </div>
    </section>
  ) : null;

  const yomTovNightEl = hasYomTovNight ? (
    <section
      key="yom_tov_night"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: yomTovPalette.bg,
        border: `1px solid ${yomTovPalette.border}`,
      }}
    >
      {renderZoneHeader(
        yomTovNightData.hebrewTitle,
        translateByKey('title_yomtov_night', primaryTitleLang, yomTovNightData.englishTitle),
        yomTovPalette
      )}
      <div className="space-y-1.5">
        <p
          style={{
            color: yomTovPalette.title,
            opacity: 0.85,
            fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.76 * 10) / 10)}pt`,
          }}
        >
          {fmt(yomTovNightData.shabbatNoteHebrew)}
        </p>

        <div
          className="rounded px-2.5 py-1.5"
          style={{
            backgroundColor: yomTovPalette.subBg,
            border: `1px solid ${yomTovPalette.border}`,
          }}
        >
          <p style={{ fontFamily: yomTovNightFont, textAlign: config.textAlign }}>
            <span
              className="ml-1.5 font-semibold"
              style={{ color: yomTovPalette.title, fontSize: '0.88em' }}
            >
              {fmt(yomTovNightData.savriHebrew)}{' '}
              <span style={{ opacity: 0.78 }}>{fmt(yomTovNightData.savriResponseHebrew)}</span>
            </span>
            <span className="font-semibold">{fmt(yomTovNightData.hagafenHebrew)}</span>
          </p>
          {renderAux(yomTovNightData.hagafenHebrew, yomTovNightData.hagafenEnglish, {
            accentColor: yomTovPalette.title,
          })}
        </div>

        <p style={{ fontFamily: yomTovNightFont, textAlign: config.textAlign }}>
          {renderStyledHebrew(yomTovNightData.openingHebrew, yomTovPalette.title)}
          {yomTovNightData.selectedFestivalHebrew && (
            <>
              {' '}
              <span className="font-bold" style={{ color: yomTovPalette.title }}>
                {fmt(yomTovNightData.selectedFestivalHebrew)}
              </span>{' '}
              {fmt(yomTovNightData.closingHebrew)}
            </>
          )}
        </p>

        {yomTovNightData.festivalCues && (
          <div className="grid grid-cols-2 gap-1.5 py-0.5">
            {yomTovNightData.festivalCues.map((cue) => (
              <div
                key={cue.labelEnglish}
                className="rounded px-2 py-1"
                style={{
                  backgroundColor: yomTovPalette.subBg,
                  border: `1px solid ${yomTovPalette.border}`,
                }}
              >
                <p
                  style={{
                    fontFamily: yomTovNightFont,
                    fontSize: '0.92em',
                    lineHeight: 1.3,
                  }}
                >
                  <span className="ml-1 font-bold" style={{ color: yomTovPalette.title }}>
                    {fmt(cue.labelHebrew)}
                  </span>
                  <span>{fmt(cue.textHebrew)}</span>
                </p>
                {renderAux(cue.textHebrew, `${cue.labelEnglish} ${cue.textEnglish}`, {
                  accentColor: yomTovPalette.title,
                })}
              </div>
            ))}
          </div>
        )}

        {yomTovNightData.festivalCues && (
          <p style={{ fontFamily: yomTovNightFont, textAlign: config.textAlign }}>
            {fmt(yomTovNightData.closingHebrew)}
          </p>
        )}

        {renderAux(
          `${yomTovNightData.openingHebrew} ${yomTovNightData.selectedFestivalHebrew ?? ''} ${yomTovNightData.closingHebrew}`,
          `${yomTovNightData.openingEnglish} ${
            yomTovNightData.selectedFestivalEnglish ?? ''
          } ${yomTovNightData.closingEnglish}`,
          {
            translationKey: 'yomtov_night_kiddush',
            accentColor: yomTovPalette.title,
          }
        )}

        {config.sections.includeShehecheyanu && (
          <div
            className="pt-1"
            style={{ borderTop: `1px dashed ${yomTovPalette.border}` }}
          >
            <p style={{ fontFamily: yomTovNightFont, textAlign: config.textAlign }}>
              <span
                className="ml-1.5 font-bold"
                style={{ color: yomTovPalette.title, fontSize: '0.86em' }}
              >
                {fmt('שֶׁהֶחֱיָנוּ:')}
              </span>
              {fmt(yomTovNightData.shehecheyanuHebrew)}
            </p>
            {renderAux(yomTovNightData.shehecheyanuHebrew, yomTovNightData.shehecheyanuEnglish, {
              translationKey: 'shehecheyanu',
              accentColor: yomTovPalette.title,
            })}
          </div>
        )}
      </div>
    </section>
  ) : null;

  const yomTovDayEl = hasYomTovDay ? (
    <section
      key="yom_tov_day"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2.5"
      style={{
        backgroundColor: yomTovPalette.bg,
        border: `1px solid ${yomTovPalette.border}`,
      }}
    >
      {renderZoneHeader(
        yomTovDayData.hebrewTitle,
        translateByKey('title_yomtov_day', primaryTitleLang, yomTovDayData.englishTitle),
        yomTovPalette
      )}
      <div className="space-y-1.5">
        <p
          style={{
            color: yomTovPalette.title,
            opacity: 0.88,
            fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
            lineHeight: 1.28,
          }}
        >
          {fmt(yomTovDayData.shabbatNoteHebrew)}
        </p>
        {yomTovDayData.shabbatInlinePrefixHebrew && !hasShabbatDay && (
          <div>
            <p style={{ fontFamily: yomTovDayFont, textAlign: config.textAlign }}>
              {renderStyledHebrew(yomTovDayData.shabbatInlinePrefixHebrew, yomTovPalette.title)}
            </p>
            {renderAux(
              yomTovDayData.shabbatInlinePrefixHebrew,
              yomTovDayData.shabbatInlinePrefixEnglish,
              { accentColor: yomTovPalette.title }
            )}
          </div>
        )}
        <div>
          <p style={{ fontFamily: yomTovDayFont, textAlign: config.textAlign }}>
            {renderStyledHebrew(yomTovDayData.versesHebrew, yomTovPalette.title)}
          </p>
          {renderAux(yomTovDayData.versesHebrew, yomTovDayData.versesEnglish, {
            translationKey: 'yomtov_day_kiddush',
            accentColor: yomTovPalette.title,
          })}
        </div>
        {yomTovDayData.roshHashanahCueHebrew && (
          <div
            className="rounded px-2 py-1"
            style={{
              backgroundColor: yomTovPalette.subBg,
              border: `1px solid ${yomTovPalette.border}`,
            }}
          >
            <p
              style={{
                fontFamily: yomTovDayFont,
                textAlign: config.textAlign,
                fontSize: '0.92em',
              }}
            >
              {renderStyledHebrew(yomTovDayData.roshHashanahCueHebrew, yomTovPalette.title)}
            </p>
            {renderAux(
              yomTovDayData.roshHashanahCueHebrew,
              yomTovDayData.roshHashanahCueEnglish,
              { accentColor: yomTovPalette.title }
            )}
          </div>
        )}
        <div
          className="rounded px-2.5 py-1"
          style={{
            backgroundColor: yomTovPalette.subBg,
            border: `1px solid ${yomTovPalette.border}`,
          }}
        >
          <p style={{ fontFamily: yomTovDayFont, textAlign: config.textAlign }}>
            <span
              className="ml-1.5 font-semibold"
              style={{ color: yomTovPalette.title, fontSize: '0.88em' }}
            >
              {fmt(yomTovDayData.savriHebrew)}{' '}
              <span style={{ opacity: 0.78 }}>{fmt(yomTovDayData.savriResponseHebrew)}</span>
            </span>
            <span className="font-semibold">{fmt(yomTovDayData.hagafenHebrew)}</span>
          </p>
          {renderAux(yomTovDayData.hagafenHebrew, yomTovDayData.hagafenEnglish, {
            accentColor: yomTovPalette.title,
          })}
        </div>
      </div>
    </section>
  ) : null;

  const hasAnyKiddushOnPage =
    hasShabbatNight || hasShabbatDay || hasYomTovNight || hasYomTovDay;

  const sukkahEl =
    config.sections.includeLeishevBaSukkah && hasAnyKiddushOnPage ? (
      <section
        key="sukkah_blessing"
        dir="rtl"
        className="break-inside-avoid rounded-lg px-3.5 py-2"
        style={{
          backgroundColor: sukkahPalette.bg,
          border: `1px solid ${sukkahPalette.border}`,
        }}
      >
        {renderZoneHeader(
          sukkahData.hebrewTitle,
          translateByKey('title_sukkah', primaryTitleLang, sukkahData.englishTitle),
          sukkahPalette
        )}
        <p
          className="font-semibold"
          style={{ fontFamily: yomTovNightFont, textAlign: config.textAlign }}
        >
          {renderStyledHebrew(sukkahData.hebrewText, sukkahPalette.title)}
        </p>
        {renderAux(sukkahData.hebrewText, sukkahData.englishText, {
          translationKey: 'bracha_sukkah',
          accentColor: sukkahPalette.title,
        })}
        <p
          className="mt-1"
          style={{
            color: sukkahPalette.title,
            opacity: 0.88,
            fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.76 * 10) / 10)}pt`,
            lineHeight: 1.28,
          }}
        >
          {fmt(sukkahData.orderNoteHebrew)}
        </p>
        {showEnglishBody && renderEnglishLine(sukkahData.orderNoteEnglish, 'mt-0.5')}
      </section>
    ) : null;

  const tableBlessingsEl = hasTableBlessings ? (
    <section
      key="table_blessings"
      dir="rtl"
      className="break-inside-avoid rounded-lg px-3.5 py-2"
      style={{
        backgroundColor: tablePalette.bg,
        border: `1px solid ${tablePalette.border}`,
      }}
    >
      {renderZoneHeader(
        TABLE_BLESSINGS.hebrewTitle,
        translateByKey('title_table_blessings', primaryTitleLang, TABLE_BLESSINGS.englishTitle),
        tablePalette
      )}
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        <div>
          <p style={{ fontFamily: tableFont, textAlign: 'right' }}>
            <span
              className="ml-1 font-bold"
              style={{ color: tablePalette.title, fontSize: '0.88em' }}
            >
              {fmt(TABLE_BLESSINGS.netilatLabelHebrew)}
            </span>
            {fmt(TABLE_BLESSINGS.netilatHebrew)}
          </p>
          {renderAux(TABLE_BLESSINGS.netilatHebrew, TABLE_BLESSINGS.netilatEnglish, {
            translationKey: 'netilat_yadayim',
            accentColor: tablePalette.title,
          })}
        </div>
        <div>
          <p style={{ fontFamily: tableFont, textAlign: 'right' }}>
            <span
              className="ml-1 font-bold"
              style={{ color: tablePalette.title, fontSize: '0.88em' }}
            >
              {fmt(TABLE_BLESSINGS.hamotziLabelHebrew)}
            </span>
            {fmt(TABLE_BLESSINGS.hamotziHebrew)}
          </p>
          {renderAux(TABLE_BLESSINGS.hamotziHebrew, TABLE_BLESSINGS.hamotziEnglish, {
            translationKey: 'hamotzi',
            accentColor: tablePalette.title,
          })}
        </div>
      </div>
    </section>
  ) : null;

  const pairDayKiddushRow =
    config.columnLayout === 'single' && Boolean(shabbatDayEl && yomTovDayEl);

  const dayKiddushRowEl = pairDayKiddushRow ? (
    <div key="day_kiddush_pair" className="grid grid-cols-2 items-stretch gap-2.5" dir="rtl">
      {shabbatDayEl}
      {yomTovDayEl}
    </div>
  ) : null;

  const activeSections = [
    shalomEl,
    eshetEl,
    shabbatNightEl,
    yomTovNightEl,
    ...(pairDayKiddushRow ? [dayKiddushRowEl] : [shabbatDayEl, yomTovDayEl]),
    sukkahEl,
    tableBlessingsEl,
  ].filter(Boolean);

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

  const useSideBySide =
    config.columnLayout === 'split_sections' &&
    (hasShalom || hasEshet) &&
    (hasShabbatNight || hasShabbatDay || hasYomTovNight || hasYomTovDay);

  const useTwoColFlow = config.columnLayout === 'two_column';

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
              top: `${Math.max(28, margins.top - 22)}px`,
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
            config.headerStyle === 'minimal' ? 'mb-2.5 pb-2' : 'mb-3 pb-2'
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
                  fontSize: `${Math.round(Math.max(18, config.fontSizePt * 1.9) * hScale)}pt`,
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
                    fontSize: `${Math.round(Math.max(17, config.fontSizePt * 1.8) * hScale)}pt`,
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
                  fontSize: `${Math.round(Math.max(16, config.fontSizePt * 1.65) * hScale)}pt`,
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
            style={{
              fontSize: `${config.fontSizePt}pt`,
              lineHeight: config.lineHeight,
              letterSpacing: hebrewTracking,
            }}
          >
            {activeSections.length === 0 ? (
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
            ) : useSideBySide ? (
              <div className="grid grid-cols-2 gap-4" dir="rtl">
                <div className="space-y-2.5">
                  {shalomEl}
                  {eshetEl}
                </div>
                <div className="space-y-2.5">
                  {shabbatNightEl}
                  {shabbatDayEl}
                  {yomTovNightEl}
                  {yomTovDayEl}
                  {sukkahEl}
                  {tableBlessingsEl}
                </div>
              </div>
            ) : useTwoColFlow ? (
              <div
                dir="rtl"
                style={{
                  columnCount: 2,
                  columnGap: '20px',
                  columnRule: `1px solid ${config.colors.accentColor}26`,
                }}
              >
                <div className="space-y-2.5">{activeSections}</div>
              </div>
            ) : (
              <div className="space-y-2.5" dir="rtl">
                {activeSections}
              </div>
            )}
          </div>
        </div>

        {/* Optional Dedication / Colophon Footer */}
        {(config.dedicationText.trim() || pageFilter) && (
          <footer
            className="mt-2 shrink-0 pt-1.5 text-center"
            style={{ borderTop: `1px solid ${config.colors.accentColor}33` }}
          >
            {config.dedicationText.trim() && (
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
            )}
            {pageFilter && !config.dedicationText.trim() && (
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

      {/* Non-printing Printable Margin Guide (hidden in Preview Mode & Print) */}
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
