import React, { useLayoutEffect, useRef } from 'react';
import { TranslationLanguage } from '../data/languages';
import {
  formatLiturgicalText,
  getAliyahBlessings,
  getBirkotHaShachar,
  getKriatShema,
  getOpeningPrayers,
  getTorahPassagesAndMishnayot,
  getTorahTzivah,
  getYehiRatzon,
  HEBREW_NUMERALS,
  NUSACH_META,
  PrayerItem,
} from '../data/liturgy';
import { DEFAULT_SECTION_PAGES, getFontFamily } from '../data/presets';
import {
  BLESSED_PREFIX,
  translateByKey,
  translateMorningBlessing,
} from '../data/translations';
import { CardConfig, ParagraphFontKey, SectionPageKey } from '../types/card';
import {
  CardBorderFrame,
  CardEmblem,
  KidPrayerIcon,
  KidPrayerIconType,
  SectionDivider,
} from './CardOrnaments';
import { PrayerAuxLines } from './PrayerAuxLines';

interface BrachaCardSheetProps {
  config: CardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_MAP = {
  narrow: { top: 44, bottom: 42, sides: 46 },
  standard: { top: 56, bottom: 52, sides: 58 },
  generous: { top: 70, bottom: 64, sides: 72 },
};

function splitOpeningWord(text: string): { first: string; rest: string } {
  const idx = text.indexOf(' ');
  if (idx === -1) return { first: text, rest: '' };
  return { first: text.slice(0, idx), rest: text.slice(idx) };
}

function isDarkHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
}

export const BrachaCardSheet: React.FC<BrachaCardSheetProps> = ({
  config,
  pageFilter,
  previewMode = false,
  onOverflowChange,
}) => {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const isPortrait = config.orientation === 'portrait';
  const sheetWidth = isPortrait ? 816 : 1056; // 8.5in / 11in at 96dpi
  const sheetHeight = isPortrait ? 1056 : 816; // 11in / 8.5in at 96dpi

  const margins = MARGIN_MAP[config.marginSize];
  const bodyFont = getFontFamily(config.hebrewFont);
  const fallbackSecondaryId =
    config.hebrewFont === 'noto_serif_hebrew' ? 'david_libre' : 'noto_serif_hebrew';
  const resolvedSecondaryFontId =
    config.secondaryHebrewFont && config.secondaryHebrewFont !== config.hebrewFont
      ? config.secondaryHebrewFont
      : fallbackSecondaryId;
  const secondaryBodyFont = getFontFamily(resolvedSecondaryFontId);
  const headingFont = getFontFamily(config.headingFont);

  const isOnThisPage = (key: SectionPageKey): boolean => {
    if (!pageFilter) return true;
    const assigned = config.sectionPages?.[key] ?? DEFAULT_SECTION_PAGES[key];
    return assigned === pageFilter;
  };

  let paragraphCounter = 0;
  const nextParagraphFont = (): string => {
    const idx = paragraphCounter;
    paragraphCounter += 1;
    if (!config.alternateParagraphFonts) return bodyFont;
    return idx % 2 === 0 ? bodyFont : secondaryBodyFont;
  };

  const resolveParagraphFont = (key: ParagraphFontKey): string => {
    const fallback = nextParagraphFont();
    const overrideId = config.paragraphFonts?.[key];
    return overrideId ? getFontFamily(overrideId) : fallback;
  };

  const openingPrayers = getOpeningPrayers(config.nusach, config.gender);
  const aliyahData = getAliyahBlessings(config.nusach, config.gender);
  const torahTzivahPrayer = getTorahTzivah();
  const morningBlessings = getBirkotHaShachar(config.nusach, config.gender);
  const yehiRatzonPrayer = getYehiRatzon(config.nusach);
  const torahPassages = getTorahPassagesAndMishnayot(config.nusach);
  const shemaData = getKriatShema(config.nusach);
  const nusachMeta = NUSACH_META[config.nusach];
  const isChabadOrder = config.nusach === 'chabad_ari';
  const isKidMode = Boolean(config.kidFriendly);
  const darkPaper = isDarkHex(config.colors.paperBg);

  const isBirkotHaTorahScope = config.scope === 'birkot_hatorah';
  const allowBirkotByScope = config.scope === 'both' || config.scope === 'birkot_hashachar';
  const allowShemaByScope = config.scope === 'both' || config.scope === 'shema';

  const hasModehOnPage = allowBirkotByScope && config.sections.modehAni && isOnThisPage('modehAni');
  const hasNetilatOnPage =
    allowBirkotByScope && config.sections.netilatYadayim && isOnThisPage('netilatYadayim');
  const hasTorahTzivahOnPage =
    (allowBirkotByScope || isBirkotHaTorahScope) &&
    Boolean(config.sections.torahTzivah) &&
    isOnThisPage('torahTzivah');
  const hasAsherOnPage =
    allowBirkotByScope && config.sections.asherYatzar && isOnThisPage('asherYatzar');
  const hasElohaiOnPage =
    allowBirkotByScope && config.sections.elohaiNeshamah && isOnThisPage('elohaiNeshamah');
  const hasMorningOnPage =
    allowBirkotByScope && config.sections.morningBlessings && isOnThisPage('morningBlessings');
  const hasYehiRatzonOnPage =
    allowBirkotByScope && config.sections.yehiRatzon && isOnThisPage('yehiRatzon');
  const hasBirkotTorahOnPage =
    (allowBirkotByScope || isBirkotHaTorahScope) &&
    config.sections.birkotHaTorah &&
    isOnThisPage('birkotHaTorah');
  const hasBirkatHaGomelOnPage =
    isBirkotHaTorahScope &&
    (config.sections.birkatHaGomel ?? true) &&
    isOnThisPage('birkatHaGomel');
  const hasTorahMishnayotOnPage =
    allowBirkotByScope &&
    config.sections.torahMishnayot &&
    isOnThisPage('torahMishnayot');

  const hasCoreBirkotOnPage =
    hasModehOnPage ||
    hasNetilatOnPage ||
    hasTorahTzivahOnPage ||
    hasAsherOnPage ||
    hasElohaiOnPage ||
    hasMorningOnPage ||
    hasYehiRatzonOnPage;
  const hasTorahBlockOnPage =
    hasBirkotTorahOnPage || hasTorahMishnayotOnPage || hasBirkatHaGomelOnPage;

  const showBirkotSection = hasCoreBirkotOnPage || hasTorahBlockOnPage;
  const showShemaSection = allowShemaByScope && isOnThisPage('shema');

  const fmt = (raw: string) =>
    formatLiturgicalText(raw, config.divineName, config.showNikud);

  const activeTranslationLangs: TranslationLanguage[] =
    config.translationLanguages && config.translationLanguages.length > 0
      ? config.translationLanguages
      : config.languageMode === 'hebrew_english'
      ? ['en']
      : [];
  const primaryTitleLang: TranslationLanguage = activeTranslationLangs[0] ?? 'en';
  const showTranslit = Boolean(config.showTransliteration);
  const translitStyle = config.transliterationStyle ?? 'sephardi';
  const auxFontScale = config.auxFontScale ?? 0.78;
  const showEnglishTitles =
    config.languageMode === 'hebrew_titles' ||
    config.languageMode === 'hebrew_english' ||
    activeTranslationLangs.length > 0 ||
    showTranslit;

  // Measure whether inner liturgical content overflows the printable box
  useLayoutEffect(() => {
    if (!contentRef.current || !onOverflowChange) return;
    const el = contentRef.current;
    const measure = () => {
      const overflow = Math.max(0, Math.ceil(el.scrollHeight - el.clientHeight));
      onOverflowChange(overflow);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [config, onOverflowChange]);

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

  const defaultMainTitle = (() => {
    if (isBirkotHaTorahScope) {
      if (!hasBirkotTorahOnPage && hasBirkatHaGomelOnPage) {
        return config.showNikud ? 'בִּרְכַּת הַגּוֹמֵל' : 'ברכת הגומל';
      }
      if (isKidMode && (!pageFilter || pageFilter === 1)) {
        return config.showNikud ? 'בִּרְכוֹת הָעֲלִיָּה לַתּוֹרָה' : 'ברכות העליה לתורה';
      }
      return config.showNikud ? 'בִּרְכוֹת הַתּוֹרָה' : 'ברכות התורה';
    }
    if (isKidMode && (!pageFilter || pageFilter === 1)) {
      return config.showNikud ? 'סִדּוּר הַבֹּקֶר שֶׁלִי' : 'סדור הבוקר שלי';
    }
    if (showBirkotSection && showShemaSection) {
      if (!hasCoreBirkotOnPage && hasTorahBlockOnPage) {
        return config.showNikud
          ? 'בִּרְכוֹת הַתּוֹרָה וּקְרִיאַת שְׁמַע'
          : 'ברכות התורה וקריאת שמע';
      }
      return config.showNikud
        ? 'בִּרְכוֹת הַשַּׁחַר וּקְרִיאַת שְׁמַע'
        : 'ברכות השחר וקריאת שמע';
    }
    if (showBirkotSection) {
      if (!hasCoreBirkotOnPage && hasTorahBlockOnPage) {
        return config.showNikud
          ? 'בִּרְכוֹת הַתּוֹרָה וּמִשְׁנָיוֹת'
          : 'ברכות התורה ומשניות';
      }
      return config.showNikud ? 'בִּרְכוֹת הַשַּׁחַר' : 'ברכות השחר';
    }
    if (showShemaSection) {
      return config.showNikud ? 'קְרִיאַת שְׁמַע' : 'קריאת שמע';
    }
    return config.showNikud ? 'בִּרְכוֹת הַשַּׁחַר' : 'ברכות השחר';
  })();

  const mainTitle = (!pageFilter || pageFilter === 1) && config.customHeaderTitle.trim()
    ? config.customHeaderTitle.trim()
    : defaultMainTitle;

  const englishSubtitle = (() => {
    if (isBirkotHaTorahScope) {
      if (!hasBirkotTorahOnPage && hasBirkatHaGomelOnPage) {
        return `${translateByKey('title_birkat_hagomel', primaryTitleLang, 'Birkat HaGomel')} · ${nusachMeta.label}`;
      }
      return `${translateByKey(
        'sub_aliyah_hagomel',
        primaryTitleLang,
        hasBirkatHaGomelOnPage
          ? 'Aliyah Blessings & Birkat HaGomel'
          : 'Aliyah LaTorah Blessings'
      )} · ${nusachMeta.label}`;
    }
    if (isKidMode && (!pageFilter || pageFilter === 1)) {
      return `${translateByKey('sub_bracha_both', primaryTitleLang, 'My Morning Bracha Card')} · ${nusachMeta.label}`;
    }
    if (showBirkotSection && showShemaSection) {
      if (!hasCoreBirkotOnPage && hasTorahBlockOnPage) {
        return `${translateByKey('sub_bracha_both', primaryTitleLang, 'Torah Blessings, Mishnayot & Shema')} · ${nusachMeta.label}`;
      }
      return `${translateByKey('sub_bracha_both', primaryTitleLang, 'Morning Blessings & Shema')} · ${nusachMeta.label}`;
    }
    if (showBirkotSection) {
      if (!hasCoreBirkotOnPage && hasTorahBlockOnPage) {
        return `${translateByKey('title_birkot_hatorah', primaryTitleLang, 'Birkot HaTorah & Mishnayot')} · ${nusachMeta.label}`;
      }
      return `${translateByKey('sub_birkot_only', primaryTitleLang, 'Morning Blessings')} · ${nusachMeta.label}`;
    }
    if (showShemaSection) {
      return `${translateByKey('sub_shema_only', primaryTitleLang, 'Kriat Shema')} · ${nusachMeta.label}`;
    }
    return nusachMeta.label;
  })();

  const renderStyledHebrewParagraph = (rawText: string) => {
    const formatted = fmt(rawText);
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
            fontSize: '1.08em',
          }}
        >
          {first}
        </span>
        {rest}
      </>
    );
  };

  const hScale = config.headingScale ?? 1;
  const letterSpacingEm = config.letterSpacingEm ?? 0;
  const hebrewTracking = `${letterSpacingEm}em`;

  const renderSectionHeader = (hebrewTitle: string, englishTitle: string) => (
    <div className="mb-1.5 flex items-baseline justify-between gap-3" dir="rtl">
      <h2
        className="font-bold"
        style={{
          fontFamily: headingFont,
          color: config.colors.headingColor,
          fontSize: `${Math.round(config.fontSizePt * 1.25 * hScale * 10) / 10}pt`,
          lineHeight: 1.2,
          letterSpacing: hebrewTracking,
        }}
      >
        {fmt(hebrewTitle)}
      </h2>
      {showEnglishTitles && (
        <span
          dir="ltr"
          className="shrink-0 italic"
          style={{
            fontFamily: 'var(--font-latin-card)',
            color: config.colors.mutedColor,
            fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
            letterSpacing: 'normal',
          }}
        >
          {englishTitle}
        </span>
      )}
    </div>
  );

  const selectedOpeningList = [
    hasModehOnPage ? openingPrayers.modehAni : null,
    hasNetilatOnPage ? openingPrayers.netilatYadayim : null,
    hasTorahTzivahOnPage ? torahTzivahPrayer : null,
    hasAsherOnPage ? openingPrayers.asherYatzar : null,
    hasElohaiOnPage ? openingPrayers.elohaiNeshamah : null,
  ].filter((x): x is PrayerItem => x !== null);

  let kidStepCounter = 0;

  const renderPrayerCard = (prayer: PrayerItem, className = 'mb-2') => {
    const paraFont = resolveParagraphFont(prayer.id as ParagraphFontKey);
    kidStepCounter += 1;
    const stepNum = kidStepCounter;
    const iconType = prayer.id as KidPrayerIconType;

    if (isKidMode) {
      return (
        <div
          key={prayer.id}
          className="mb-2.5 rounded-xl px-3.5 py-2.5"
          style={{
            border: `1.25px solid ${config.colors.accentColor}48`,
            backgroundColor: `${config.colors.accentColor}0E`,
          }}
        >
          <div className="mb-1 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${config.colors.accentColor}22`,
                  border: `1px solid ${config.colors.accentColor}55`,
                }}
              >
                <KidPrayerIcon type={iconType} color={config.colors.headingColor} />
              </span>
              <h3
                className="font-bold"
                style={{
                  fontFamily: headingFont,
                  color: config.colors.headingColor,
                  fontSize: `${Math.round(config.fontSizePt * 1.08 * 10) / 10}pt`,
                }}
              >
                {fmt(prayer.hebrewTitle)}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {showEnglishTitles && (
                <span
                  dir="ltr"
                  className="italic"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    color: config.colors.mutedColor,
                    fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.68 * 10) / 10)}pt`,
                    letterSpacing: 'normal',
                  }}
                >
                  {translateByKey(`title_${prayer.id}`, primaryTitleLang, prayer.englishTitle)}
                </span>
              )}
              <span
                dir="ltr"
                className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9pt] font-bold"
                style={{
                  backgroundColor: config.colors.headingColor,
                  color: config.colors.paperBg,
                  letterSpacing: 'normal',
                }}
              >
                {stepNum}
              </span>
            </div>
          </div>
          <p
            style={{
              fontFamily: paraFont,
              textAlign: config.textAlign,
            }}
          >
            {renderStyledHebrewParagraph(prayer.hebrewText)}
          </p>
          <PrayerAuxLines
            hebrewSource={prayer.hebrewText}
            englishText={prayer.englishText}
            translationKey={prayer.id}
            showTransliteration={showTranslit}
            transliterationStyle={translitStyle}
            translationLanguages={activeTranslationLangs}
            fontSizePt={config.fontSizePt}
            auxFontScale={auxFontScale}
            mutedColor={config.colors.mutedColor}
            accentColor={config.colors.accentColor}
          />
        </div>
      );
    }

    return (
      <div key={prayer.id} className={className}>
        <div className="mb-0.5 flex items-baseline justify-between gap-2">
          <h3
            className="font-bold"
            style={{
              fontFamily: headingFont,
              color: config.colors.headingColor,
              fontSize: `${Math.round(config.fontSizePt * 1.05 * 10) / 10}pt`,
            }}
          >
            {fmt(prayer.hebrewTitle)}
          </h3>
          {showEnglishTitles && (
            <span
              dir="ltr"
              className="italic"
              style={{
                fontFamily: 'var(--font-latin-card)',
                color: config.colors.mutedColor,
                fontSize: `${Math.max(6.8, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
                letterSpacing: 'normal',
              }}
            >
              {translateByKey(`title_${prayer.id}`, primaryTitleLang, prayer.englishTitle)}
            </span>
          )}
        </div>
        <p
          style={{
            fontFamily: paraFont,
            textAlign: config.textAlign,
          }}
        >
          {renderStyledHebrewParagraph(prayer.hebrewText)}
        </p>
        <PrayerAuxLines
          hebrewSource={prayer.hebrewText}
          englishText={prayer.englishText}
          translationKey={prayer.id}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={config.colors.accentColor}
        />
      </div>
    );
  };

  const renderAliyahCardBlock = () => {
    if (!hasBirkotTorahOnPage && !hasBirkatHaGomelOnPage) return null;

    const useColorCode = config.colorCodeAliyah !== false;

    const beforePalette = useColorCode
      ? darkPaper
        ? {
            bg: '#7BB3F018',
            subBg: '#7BB3F024',
            border: '#7BB3F055',
            bar: '#7BB3F0',
            title: '#A9D0FA',
            badgeBg: '#7BB3F0',
            badgeText: '#0E1B2E',
          }
        : {
            bg: '#1D4E890D',
            subBg: '#1D4E8916',
            border: '#1D4E894A',
            bar: '#1D4E89',
            title: '#163D6E',
            badgeBg: '#1D4E89',
            badgeText: '#FFFFFF',
          }
      : {
          bg: `${config.colors.accentColor}0C`,
          subBg: `${config.colors.accentColor}16`,
          border: `${config.colors.accentColor}48`,
          bar: config.colors.accentColor,
          title: config.colors.headingColor,
          badgeBg: config.colors.headingColor,
          badgeText: config.colors.paperBg,
        };

    const afterPalette = useColorCode
      ? darkPaper
        ? {
            bg: '#E5BC6E18',
            subBg: '#E5BC6E24',
            border: '#E5BC6E55',
            bar: '#E5BC6E',
            title: '#F3D598',
            badgeBg: '#E5BC6E',
            badgeText: '#1C1408',
          }
        : {
            bg: '#9E62180E',
            subBg: '#9E621818',
            border: '#9E62184E',
            bar: '#9E6218',
            title: '#7A470B',
            badgeBg: '#9E6218',
            badgeText: '#FFFFFF',
          }
      : {
          bg: `${config.colors.accentColor}0C`,
          subBg: `${config.colors.accentColor}16`,
          border: `${config.colors.accentColor}48`,
          bar: config.colors.accentColor,
          title: config.colors.headingColor,
          badgeBg: config.colors.headingColor,
          badgeText: config.colors.paperBg,
        };

    const gomelPalette = useColorCode
      ? darkPaper
        ? {
            bg: '#6DD3A418',
            subBg: '#6DD3A424',
            border: '#6DD3A455',
            bar: '#6DD3A4',
            title: '#9AE6C2',
            badgeBg: '#6DD3A4',
            badgeText: '#0B261A',
          }
        : {
            bg: '#1B6B4A0E',
            subBg: '#1B6B4A18',
            border: '#1B6B4A4D',
            bar: '#1B6B4A',
            title: '#135237',
            badgeBg: '#1B6B4A',
            badgeText: '#FFFFFF',
          }
      : {
          bg: `${config.colors.accentColor}0C`,
          subBg: `${config.colors.accentColor}16`,
          border: `${config.colors.accentColor}48`,
          bar: config.colors.accentColor,
          title: config.colors.headingColor,
          badgeBg: config.colors.headingColor,
          badgeText: config.colors.paperBg,
        };

    const beforeFont = resolveParagraphFont('aliyah_before');
    const afterFont = resolveParagraphFont('aliyah_after');
    const gomelFont = resolveParagraphFont('birkat_hagomel');

    const renderZoneHeader = (
      hebrewTitle: string,
      englishTitle: string,
      palette: typeof beforePalette,
      icon: KidPrayerIconType,
      badgeLabel: string
    ) => {
      kidStepCounter += 1;
      const stepNum = kidStepCounter;
      return (
        <div
          className="mb-2 flex flex-wrap items-center justify-between gap-2 pb-1.5"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-center gap-2">
            {isKidMode ? (
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: palette.subBg,
                  border: `1px solid ${palette.border}`,
                }}
              >
                <KidPrayerIcon type={icon} color={palette.title} />
              </span>
            ) : (
              <span
                className="inline-flex items-center rounded px-1.5 py-0.5 text-[0.68em] font-bold tracking-wide"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                  fontFamily: headingFont,
                }}
              >
                {fmt(badgeLabel)}
              </span>
            )}
            <h2
              className="font-bold"
              style={{
                fontFamily: headingFont,
                color: palette.title,
                fontSize: `${Math.round(config.fontSizePt * 1.12 * hScale * 10) / 10}pt`,
                lineHeight: 1.2,
              }}
            >
              {fmt(hebrewTitle)}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {showEnglishTitles && (
              <span
                dir="ltr"
                className="italic"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  color: palette.title,
                  opacity: 0.85,
                  fontSize: `${Math.max(7.4, Math.round(config.fontSizePt * 0.72 * 10) / 10)}pt`,
                  letterSpacing: 'normal',
                }}
              >
                {englishTitle}
              </span>
            )}
            {isKidMode && (
              <span
                dir="ltr"
                className="flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[9pt] font-bold"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                  letterSpacing: 'normal',
                }}
              >
                {stepNum}
              </span>
            )}
          </div>
        </div>
      );
    };

    return (
      <div className="space-y-3.5">
        {hasBirkotTorahOnPage && (
          <>
            {/* ZONE 1: BEFORE THE TORAH READING */}
            <div
              className="rounded-xl px-4 py-3"
              style={{
                backgroundColor: beforePalette.bg,
                border: `1.25px solid ${beforePalette.border}`,
                borderRight: `4.5px solid ${beforePalette.bar}`,
              }}
            >
              {renderZoneHeader(
                aliyahData.beforeReading.hebrewTitle,
                translateByKey(
                  'title_aliyah_before',
                  primaryTitleLang,
                  aliyahData.beforeReading.englishTitle
                ),
                beforePalette,
                'birkot_hatorah',
                'לִפְנֵי'
              )}

              {/* Sephardi Opening Greeting: Hashem Imachem / Yevarechecha Hashem */}
              {aliyahData.beforeReading.sephardiGreeting && (
                <div
                  className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 rounded-lg px-3 py-1.5"
                  style={{
                    backgroundColor: beforePalette.subBg,
                    fontFamily: beforeFont,
                  }}
                >
                  <div>
                    <span
                      className="ml-1.5 font-semibold"
                      style={{ color: beforePalette.title, fontSize: '0.8em' }}
                    >
                      {fmt('עוֹלֶה:')}
                    </span>
                    <span className="font-bold">
                      {fmt(aliyahData.beforeReading.sephardiGreeting.olehHebrew)}
                    </span>
                  </div>
                  <div>
                    <span
                      className="ml-1.5 font-semibold"
                      style={{ color: beforePalette.title, fontSize: '0.8em' }}
                    >
                      {fmt('קָהָל:')}
                    </span>
                    <span className="font-medium">
                      {fmt(aliyahData.beforeReading.sephardiGreeting.congHebrew)}
                    </span>
                  </div>
                </div>
              )}

              {/* Barchu Call & Congregation Response */}
              <div
                className="mb-2.5 rounded-lg px-3 py-2"
                style={{
                  backgroundColor: beforePalette.subBg,
                  border: `1px solid ${beforePalette.border}`,
                }}
              >
                <p
                  className="font-bold"
                  style={{
                    fontFamily: beforeFont,
                    fontSize: `${Math.round(config.fontSizePt * 1.06 * 10) / 10}pt`,
                    textAlign: config.textAlign,
                  }}
                >
                  <span
                    className="ml-1.5 font-semibold"
                    style={{ color: beforePalette.title, fontSize: '0.78em' }}
                  >
                    {fmt('עוֹלֶה:')}
                  </span>
                  {fmt(aliyahData.beforeReading.barchuOlehHebrew)}
                </p>
                <PrayerAuxLines
                  hebrewSource={aliyahData.beforeReading.barchuOlehHebrew}
                  englishText={
                    activeTranslationLangs.includes('en')
                      ? `Oleh: ${aliyahData.beforeReading.barchuOlehEnglish}`
                      : undefined
                  }
                  showTransliteration={showTranslit}
                  transliterationStyle={translitStyle}
                  translationLanguages={activeTranslationLangs.includes('en') ? ['en'] : []}
                  fontSizePt={config.fontSizePt}
                  auxFontScale={auxFontScale}
                  mutedColor={config.colors.mutedColor}
                  accentColor={beforePalette.title}
                  compact
                />

                <p
                  className="mt-1"
                  style={{
                    fontFamily: beforeFont,
                    textAlign: config.textAlign,
                  }}
                >
                  <span
                    className="ml-1.5 font-semibold"
                    style={{ color: beforePalette.title, fontSize: '0.78em' }}
                  >
                    {fmt(
                      aliyahData.beforeReading.olehRepeatsBarchu
                        ? 'קָהָל וְעוֹלֶה:'
                        : 'הַקָּהָל עוֹנֶה:'
                    )}
                  </span>
                  <span className="font-semibold">
                    {fmt(aliyahData.beforeReading.barchuCongHebrew)}
                  </span>
                </p>
                <PrayerAuxLines
                  hebrewSource={aliyahData.beforeReading.barchuCongHebrew}
                  englishText={
                    activeTranslationLangs.includes('en')
                      ? `${
                          aliyahData.beforeReading.olehRepeatsBarchu
                            ? 'Congregation (and Oleh repeats): '
                            : 'Congregation responds: '
                        }${aliyahData.beforeReading.barchuCongEnglish}`
                      : undefined
                  }
                  showTransliteration={showTranslit}
                  transliterationStyle={translitStyle}
                  translationLanguages={activeTranslationLangs.includes('en') ? ['en'] : []}
                  fontSizePt={config.fontSizePt}
                  auxFontScale={auxFontScale}
                  mutedColor={config.colors.mutedColor}
                  accentColor={beforePalette.title}
                  compact
                />
              </div>

              {/* Asher Bachar Banu Blessing */}
              <p style={{ fontFamily: beforeFont, textAlign: config.textAlign }}>
                {renderStyledHebrewParagraph(aliyahData.beforeReading.blessingHebrew)}
              </p>
              <PrayerAuxLines
                hebrewSource={aliyahData.beforeReading.blessingHebrew}
                englishText={aliyahData.beforeReading.blessingEnglish}
                translationKey="aliyah_before"
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={beforePalette.title}
              />

              {aliyahData.beforeReading.customNoteHebrew && (
                <p
                  className="mt-1.5 italic"
                  style={{
                    color: beforePalette.title,
                    opacity: 0.82,
                    fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.74 * 10) / 10)}pt`,
                  }}
                >
                  ({fmt(aliyahData.beforeReading.customNoteHebrew)})
                  {showEnglishTitles && aliyahData.beforeReading.customNoteEnglish && (
                    <span
                      dir="ltr"
                      className="mr-2 inline-block"
                      style={{ fontFamily: 'var(--font-latin-card)', letterSpacing: 'normal' }}
                    >
                      · {aliyahData.beforeReading.customNoteEnglish}
                    </span>
                  )}
                </p>
              )}
            </div>

            {/* ZONE 2: AFTER THE TORAH READING */}
            <div
              className="rounded-xl px-4 py-3"
              style={{
                backgroundColor: afterPalette.bg,
                border: `1.25px solid ${afterPalette.border}`,
                borderRight: `4.5px solid ${afterPalette.bar}`,
              }}
            >
              {renderZoneHeader(
                aliyahData.afterReading.hebrewTitle,
                translateByKey(
                  'title_aliyah_after',
                  primaryTitleLang,
                  aliyahData.afterReading.englishTitle
                ),
                afterPalette,
                'torah_tzivah',
                'לְאַחַר'
              )}

              <p style={{ fontFamily: afterFont, textAlign: config.textAlign }}>
                {renderStyledHebrewParagraph(aliyahData.afterReading.blessingHebrew)}
              </p>
              <PrayerAuxLines
                hebrewSource={aliyahData.afterReading.blessingHebrew}
                englishText={aliyahData.afterReading.blessingEnglish}
                translationKey="aliyah_after"
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={afterPalette.title}
              />
            </div>
          </>
        )}

        {/* ZONE 3: BIRKAT HAGOMEL (Color-Coded Separate Section) */}
        {hasBirkatHaGomelOnPage && (
          <div
            className="rounded-xl px-4 py-3"
            style={{
              backgroundColor: gomelPalette.bg,
              border: `1.25px solid ${gomelPalette.border}`,
              borderRight: `4.5px solid ${gomelPalette.bar}`,
            }}
          >
            {renderZoneHeader(
              aliyahData.birkatHaGomel.hebrewTitle,
              translateByKey(
                'title_birkat_hagomel',
                primaryTitleLang,
                aliyahData.birkatHaGomel.englishTitle
              ),
              gomelPalette,
              'shema',
              'הַגּוֹמֵל'
            )}

            <p style={{ fontFamily: gomelFont, textAlign: config.textAlign }}>
              {renderStyledHebrewParagraph(aliyahData.birkatHaGomel.blessingHebrew)}
            </p>
            <PrayerAuxLines
              hebrewSource={aliyahData.birkatHaGomel.blessingHebrew}
              englishText={aliyahData.birkatHaGomel.blessingEnglish}
              translationKey="birkat_hagomel"
              showTransliteration={showTranslit}
              transliterationStyle={translitStyle}
              translationLanguages={activeTranslationLangs}
              fontSizePt={config.fontSizePt}
              auxFontScale={auxFontScale}
              mutedColor={config.colors.mutedColor}
              accentColor={gomelPalette.title}
            />

            {/* Congregation Response Sub-Box */}
            <div
              className="mt-2 rounded-lg px-3 py-2"
              style={{
                backgroundColor: gomelPalette.subBg,
                border: `1px solid ${gomelPalette.border}`,
              }}
            >
              <p style={{ fontFamily: gomelFont, textAlign: config.textAlign }}>
                <span
                  className="ml-1.5 font-bold"
                  style={{ color: gomelPalette.title, fontSize: '0.82em' }}
                >
                  {fmt(aliyahData.birkatHaGomel.congResponseLabelHebrew)}
                </span>
                <span className="font-semibold">
                  {fmt(aliyahData.birkatHaGomel.congResponseHebrew)}
                </span>
              </p>
              <PrayerAuxLines
                hebrewSource={aliyahData.birkatHaGomel.congResponseHebrew}
                englishText={
                  activeTranslationLangs.includes('en')
                    ? `${aliyahData.birkatHaGomel.congResponseLabelEnglish} ${aliyahData.birkatHaGomel.congResponseEnglish}`
                    : undefined
                }
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs.includes('en') ? ['en'] : []}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={gomelPalette.title}
                compact
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderTorahStudyBlock = () => {
    if (isBirkotHaTorahScope) {
      return renderAliyahCardBlock();
    }

    if (!hasBirkotTorahOnPage && !hasTorahMishnayotOnPage) return null;

    const torahBlessingsEl = hasBirkotTorahOnPage
      ? renderPrayerCard(
          openingPrayers.birkotHaTorah,
          hasTorahMishnayotOnPage ? 'mb-1.5' : 'mb-1'
        )
      : null;

    const kohanimFont = hasTorahMishnayotOnPage
      ? resolveParagraphFont('birkat_kohanim')
      : bodyFont;
    const peahFont = hasTorahMishnayotOnPage ? resolveParagraphFont('mishnah_peah') : bodyFont;
    const shabbatFont = hasTorahMishnayotOnPage
      ? resolveParagraphFont('talmud_shabbat')
      : bodyFont;

    return (
      <div className="mb-2">
        {torahBlessingsEl}

        {hasTorahMishnayotOnPage && (
          <div className="space-y-1.5">
            {/* Written Torah: Birkat Kohanim */}
            <div>
              {showEnglishTitles && (
                <div className="mb-0.5 flex items-baseline justify-between gap-2">
                  <span
                    className="font-semibold"
                    style={{
                      fontFamily: headingFont,
                      color: config.colors.accentColor,
                      fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.86 * 10) / 10)}pt`,
                    }}
                  >
                    {fmt(torahPassages.birkatKohanim.hebrewTitle)}
                  </span>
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
                    {translateByKey(
                      'title_birkat_kohanim',
                      primaryTitleLang,
                      torahPassages.birkatKohanim.englishTitle
                    )}{' '}
                    · {torahPassages.birkatKohanim.source}
                  </span>
                </div>
              )}
              <p style={{ fontFamily: kohanimFont, textAlign: config.textAlign }}>
                {renderStyledHebrewParagraph(torahPassages.birkatKohanim.hebrewText)}
              </p>
              <PrayerAuxLines
                hebrewSource={torahPassages.birkatKohanim.hebrewText}
                englishText={torahPassages.birkatKohanim.englishText}
                translationKey="birkat_kohanim"
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={config.colors.accentColor}
              />
            </div>

            {/* Oral Torah Mishnayot: Peah 1:1 & Shabbat 127a (Eilu Devarim) */}
            <div>
              {showEnglishTitles && (
                <div className="mb-0.5 flex items-baseline justify-between gap-2">
                  <span
                    className="font-semibold"
                    style={{
                      fontFamily: headingFont,
                      color: config.colors.accentColor,
                      fontSize: `${Math.max(7.2, Math.round(config.fontSizePt * 0.86 * 10) / 10)}pt`,
                    }}
                  >
                    {fmt(torahPassages.mishnayot.hebrewTitle)}
                  </span>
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
                    {torahPassages.mishnayot.englishTitle}
                  </span>
                </div>
              )}
              <p style={{ fontFamily: peahFont, textAlign: config.textAlign }}>
                {renderStyledHebrewParagraph(torahPassages.mishnayot.peahHebrew)}
              </p>
              <PrayerAuxLines
                hebrewSource={torahPassages.mishnayot.peahHebrew}
                englishText={torahPassages.mishnayot.peahEnglish}
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={config.colors.accentColor}
              />
              <p className="mt-1" style={{ fontFamily: shabbatFont, textAlign: config.textAlign }}>
                {renderStyledHebrewParagraph(torahPassages.mishnayot.shabbatHebrew)}
              </p>
              <PrayerAuxLines
                hebrewSource={torahPassages.mishnayot.shabbatHebrew}
                englishText={torahPassages.mishnayot.shabbatEnglish}
                showTransliteration={showTranslit}
                transliterationStyle={translitStyle}
                translationLanguages={activeTranslationLangs}
                fontSizePt={config.fontSizePt}
                auxFontScale={auxFontScale}
                mutedColor={config.colors.mutedColor}
                accentColor={config.colors.accentColor}
              />
            </div>
          </div>
        )}
      </div>
    );
  };

  const hasOpeningBeforeMorning =
    selectedOpeningList.length > 0 || (!isChabadOrder && hasTorahBlockOnPage);

  const birkotBlock = showBirkotSection ? (
    <section className="break-inside-auto" dir="rtl">
      {showShemaSection &&
        renderSectionHeader(
          !hasCoreBirkotOnPage && hasTorahBlockOnPage
            ? 'בִּרְכוֹת הַתּוֹרָה וּמִשְׁנָיוֹת'
            : 'בִּרְכוֹת הַשַּׁחַר',
          !hasCoreBirkotOnPage && hasTorahBlockOnPage
            ? translateByKey('title_birkot_hatorah', primaryTitleLang, 'Birkot HaTorah & Mishnayot')
            : translateByKey('title_birkot_hashachar', primaryTitleLang, 'Birkot HaShachar')
        )}

      {selectedOpeningList.map((prayer) => renderPrayerCard(prayer))}

      {/* Non-Chabad nusachim place Birkot HaTorah & Mishnayot before Morning Blessings */}
      {!isChabadOrder && renderTorahStudyBlock()}

      {hasMorningOnPage && (
        <div className="mt-2">
          {hasOpeningBeforeMorning && (
            <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
          )}

          {config.compactBlessings && activeTranslationLangs.length === 0 && !showTranslit ? (
            <div style={{ textAlign: config.textAlign }}>
              {morningBlessings.map((blessing, idx) => {
                const isLast = blessing.isConcluding;
                const formatted = fmt(blessing.hebrewText);
                const blessingFont = resolveParagraphFont(
                  isLast ? 'hamaavir' : 'morning_blessings'
                );
                const marker =
                  config.blessingMarker === 'hebrew_numerals'
                    ? `${HEBREW_NUMERALS[idx] ?? `${idx + 1}.`} `
                    : config.blessingMarker === 'diamond'
                    ? '◆ '
                    : '';

                if (isLast) {
                  return (
                    <p
                      key={blessing.id}
                      className="mt-1.5"
                      style={{ fontFamily: blessingFont, textAlign: config.textAlign }}
                    >
                      {marker && (
                        <span
                          className="font-semibold"
                          style={{ color: config.colors.accentColor, fontSize: '0.82em' }}
                        >
                          {marker}
                        </span>
                      )}
                      {formatted}
                    </p>
                  );
                }

                return (
                  <span key={blessing.id} className="inline" style={{ fontFamily: blessingFont }}>
                    {idx > 0 && ' '}
                    {marker && (
                      <span
                        className="font-semibold"
                        style={{ color: config.colors.accentColor, fontSize: '0.78em' }}
                      >
                        {marker}
                      </span>
                    )}
                    {formatted}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="space-y-1">
              {morningBlessings.map((blessing, idx) => {
                const formatted = fmt(blessing.hebrewText);
                const blessingFont = resolveParagraphFont(
                  blessing.isConcluding ? 'hamaavir' : 'morning_blessings'
                );
                const marker =
                  config.blessingMarker === 'hebrew_numerals'
                    ? HEBREW_NUMERALS[idx] ?? `${idx + 1}.`
                    : config.blessingMarker === 'diamond'
                    ? '◆'
                    : null;

                return (
                  <div
                    key={blessing.id}
                    className={blessing.isConcluding ? 'pt-1' : ''}
                  >
                    <p style={{ fontFamily: blessingFont, textAlign: config.textAlign }}>
                      {marker && (
                        <span
                          className="ml-1.5 inline-block font-semibold"
                          style={{
                            color: config.colors.accentColor,
                            fontSize: config.blessingMarker === 'diamond' ? '0.68em' : '0.82em',
                            verticalAlign: 'middle',
                          }}
                        >
                          {marker}
                        </span>
                      )}
                      {blessing.isConcluding
                        ? renderStyledHebrewParagraph(blessing.hebrewText)
                        : formatted}
                    </p>
                    <PrayerAuxLines
                      hebrewSource={blessing.hebrewText}
                      englishText={`${BLESSED_PREFIX.en} ${blessing.englishText}`}
                      customTranslator={(lang) =>
                        `${BLESSED_PREFIX[lang]} ${translateMorningBlessing(
                          blessing.englishText,
                          lang
                        )}`
                      }
                      showTransliteration={showTranslit}
                      transliterationStyle={translitStyle}
                      translationLanguages={activeTranslationLangs}
                      fontSizePt={config.fontSizePt}
                      auxFontScale={auxFontScale}
                      mutedColor={config.colors.mutedColor}
                      accentColor={config.colors.accentColor}
                      compact
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Yehi Ratzon (Protection Prayer) after Birkot HaShachar */}
      {hasYehiRatzonOnPage && (
        <div className="mt-2">
          {renderPrayerCard(yehiRatzonPrayer, 'mb-2')}
        </div>
      )}

      {/* Chabad / Nusach HaAri places Birkot HaTorah & Mishnayot after Yehi Ratzon */}
      {isChabadOrder && hasTorahBlockOnPage && (
        <div className="mt-2">
          {(hasMorningOnPage || hasYehiRatzonOnPage || selectedOpeningList.length > 0) && (
            <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
          )}
          {renderTorahStudyBlock()}
        </div>
      )}
    </section>
  ) : null;

  const shemaBlock = showShemaSection ? (
    <section className="break-inside-auto" dir="rtl">
      {showBirkotSection &&
        renderSectionHeader(
          'קְרִיאַת שְׁמַע',
          translateByKey('title_shema', primaryTitleLang, 'Kriat Shema')
        )}

      {config.sections.elMelechNeeman && (
        <div className="mb-1.5 text-center">
          <span
            style={{
              color: config.colors.mutedColor,
              fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
            }}
          >
            {fmt(shemaData.elMelech.note)}{' '}
          </span>
          <span
            className="font-bold"
            style={{
              color: config.colors.headingColor,
              fontSize: `${Math.round(config.fontSizePt * 0.96 * 10) / 10}pt`,
            }}
          >
            {fmt(shemaData.elMelech.hebrew)}
          </span>
        </div>
      )}

      {/* Monumental Shema Yisrael Opening Verse */}
      <div
        className={isKidMode ? 'my-2.5 rounded-xl px-4 py-3 text-center' : 'my-2 rounded-sm px-3 py-2 text-center'}
        style={
          isKidMode
            ? {
                border: `1.5px solid ${config.colors.accentColor}66`,
                backgroundColor: `${config.colors.accentColor}16`,
              }
            : {
                borderTop: `1px solid ${config.colors.accentColor}55`,
                borderBottom: `1px solid ${config.colors.accentColor}55`,
                backgroundColor: `${config.colors.accentColor}0C`,
              }
        }
      >
        {isKidMode && (
          <div className="mb-1 flex items-center justify-center gap-1.5">
            <KidPrayerIcon type="shema" color={config.colors.headingColor} />
            <span
              className="text-xs font-bold"
              style={{
                fontFamily: headingFont,
                color: config.colors.headingColor,
                fontSize: `${Math.max(9, Math.round(config.fontSizePt * 0.85 * 10) / 10)}pt`,
              }}
            >
              {fmt('שְׁמַע יִשְׂרָאֵל')}
            </span>
          </div>
        )}
        <p
          className="font-bold"
          style={{
            fontFamily: config.paragraphFonts?.shema_opening
              ? getFontFamily(config.paragraphFonts.shema_opening)
              : headingFont,
            color: config.colors.headingColor,
            fontSize: `${Math.round(config.fontSizePt * 1.48 * hScale * 10) / 10}pt`,
            lineHeight: 1.32,
            letterSpacing: hebrewTracking,
          }}
        >
          {fmt(shemaData.openingVerse.beforeAyin)}
          <span
            style={
              config.enlargeShemaLetters
                ? { fontSize: '1.26em', color: config.colors.accentColor }
                : undefined
            }
          >
            {shemaData.openingVerse.ayin}
          </span>
          {fmt(shemaData.openingVerse.middle)}
          {fmt(shemaData.openingVerse.beforeDalet)}
          <span
            style={
              config.enlargeShemaLetters
                ? { fontSize: '1.26em', color: config.colors.accentColor }
                : undefined
            }
          >
            {shemaData.openingVerse.dalet}
          </span>
        </p>

        <PrayerAuxLines
          hebrewSource={`${shemaData.openingVerse.beforeAyin}${shemaData.openingVerse.ayin}${shemaData.openingVerse.middle}${shemaData.openingVerse.beforeDalet}${shemaData.openingVerse.dalet}`}
          englishText={shemaData.openingVerse.english}
          translationKey="shema_opening"
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={config.colors.accentColor}
          align="center"
        />

        <p
          className="mt-1 font-medium"
          style={{
            fontFamily: config.paragraphFonts?.shema_opening
              ? getFontFamily(config.paragraphFonts.shema_opening)
              : undefined,
            color: config.colors.inkColor,
            fontSize: `${Math.round(config.fontSizePt * 0.88 * 10) / 10}pt`,
            opacity: 0.9,
          }}
        >
          {fmt(shemaData.baruchShem.hebrew)}
        </p>
        <PrayerAuxLines
          hebrewSource={shemaData.baruchShem.hebrew}
          englishText={shemaData.baruchShem.english}
          translationKey="baruch_shem"
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          translationLanguages={activeTranslationLangs}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={config.colors.mutedColor}
          accentColor={config.colors.accentColor}
          align="center"
          compact
        />
      </div>

      {/* Three Paragraphs of Kriat Shema */}
      {config.sections.shemaParagraphs && (
        <div className="mt-2 space-y-2.5">
          {shemaData.paragraphs.map((para) => {
            const shemaParaFont = resolveParagraphFont(para.id as ParagraphFontKey);
            return (
              <div key={para.id}>
                {showEnglishTitles && (
                  <div className="mb-0.5 flex items-baseline justify-between">
                    <span
                      className="font-semibold"
                      style={{
                        color: config.colors.accentColor,
                        fontSize: `${Math.max(7, Math.round(config.fontSizePt * 0.78 * 10) / 10)}pt`,
                      }}
                    >
                      {fmt(para.label)}
                    </span>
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
                      {para.source}
                    </span>
                  </div>
                )}
                <p style={{ fontFamily: shemaParaFont, textAlign: config.textAlign }}>
                  {renderStyledHebrewParagraph(para.hebrew)}
                </p>
                <PrayerAuxLines
                  hebrewSource={para.hebrew}
                  englishText={para.english}
                  translationKey={para.id}
                  showTransliteration={showTranslit}
                  transliterationStyle={translitStyle}
                  translationLanguages={activeTranslationLangs}
                  fontSizePt={config.fontSizePt}
                  auxFontScale={auxFontScale}
                  mutedColor={config.colors.mutedColor}
                  accentColor={config.colors.accentColor}
                />
              </div>
            );
          })}

          {/* Closing Emet */}
          <div className="pt-1 text-center">
            <p
              className="font-bold"
              style={{
                fontFamily: headingFont,
                color: config.colors.headingColor,
                fontSize: `${Math.round(config.fontSizePt * 1.08 * 10) / 10}pt`,
              }}
            >
              {fmt(shemaData.closingEmet.hebrew)}
            </p>
            <PrayerAuxLines
              hebrewSource={shemaData.closingEmet.hebrew}
              englishText={shemaData.closingEmet.english}
              translationKey="closing_emet"
              showTransliteration={showTranslit}
              transliterationStyle={translitStyle}
              translationLanguages={activeTranslationLangs}
              fontSizePt={config.fontSizePt}
              auxFontScale={auxFontScale}
              mutedColor={config.colors.mutedColor}
              accentColor={config.colors.accentColor}
              align="center"
              compact
            />
          </div>
        </div>
      )}
    </section>
  ) : null;

  const effectiveSplitSections =
    config.columnLayout === 'split_sections' && showBirkotSection && showShemaSection;

  const effectiveTwoColumnFlow =
    config.columnLayout === 'two_column' ||
    (config.columnLayout === 'split_sections' && !(showBirkotSection && showShemaSection));

  return (
    <div
      ref={sheetRef}
      className={`bracha-letter-sheet relative overflow-hidden select-text ${
        isPortrait ? 'is-portrait' : 'is-landscape'
      }`}
      style={{
        width: `${sheetWidth}px`,
        height: `${sheetHeight}px`,
        backgroundColor: config.colors.paperBg,
        color: config.colors.inkColor,
        fontFamily: bodyFont,
        boxShadow: '0 22px 60px -15px rgba(24, 20, 15, 0.24), 0 4px 16px -4px rgba(24, 20, 15, 0.1)',
      }}
    >
      {/* Adjustable Archival Paper Texture Layer */}
      {textureClass && textureOpacity > 0 && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${textureClass}`}
          style={{ opacity: textureOpacity }}
        />
      )}

      {/* Optional Soft Archival Edge Vignette */}
      {config.paperVignette && (
        <div
          aria-hidden="true"
          className="paper-vignette-soft pointer-events-none absolute inset-0"
        />
      )}

      {/* Print-crisp Vector or Custom Decorative Frame */}
      <CardBorderFrame
        style={config.borderStyle}
        color={config.colors.accentColor}
        orientation={config.orientation}
        borderSize={config.borderSize ?? 1}
        borderInset={config.borderInset ?? 20}
        customBorderImage={config.customBorderImage}
      />

      {/* Inner Safe Printable Area */}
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

        {/* Card Header Banner */}
        <header
          className={`shrink-0 ${
            config.headerStyle === 'minimal' ? 'mb-3 pb-2' : 'mb-3.5 pb-2.5'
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
                  fontSize: `${Math.round(Math.max(14, config.fontSizePt * 1.95 * hScale) * 10) / 10}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              <div className="mt-1 flex items-center justify-center gap-2.5">
                <span
                  className="h-px w-10 opacity-45"
                  style={{ backgroundColor: config.colors.accentColor }}
                />
                <span
                  dir="rtl"
                  className="font-medium"
                  style={{
                    fontFamily: headingFont,
                    color: config.colors.accentColor,
                    fontSize: '9.5pt',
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
                        fontSize: '8.5pt',
                      }}
                    >
                      {englishSubtitle}
                    </span>
                  </>
                )}
                <span
                  className="h-px w-10 opacity-45"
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
                    fontSize: `${Math.round(Math.max(13.5, config.fontSizePt * 1.85 * hScale) * 10) / 10}pt`,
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
                      fontSize: '8.5pt',
                    }}
                  >
                    {englishSubtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2.5">
                {config.emblemStyle !== 'none' && (
                  <CardEmblem style={config.emblemStyle} color={config.colors.accentColor} />
                )}
                <span
                  className="font-semibold"
                  style={{
                    fontFamily: headingFont,
                    color: config.colors.accentColor,
                    fontSize: '10pt',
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
                  fontSize: `${Math.round(Math.max(13, config.fontSizePt * 1.7 * hScale) * 10) / 10}pt`,
                  lineHeight: 1.15,
                  letterSpacing: hebrewTracking,
                }}
              >
                {mainTitle}
              </h1>
              <span
                style={{
                  color: config.colors.mutedColor,
                  fontSize: '9pt',
                }}
              >
                {fmt(nusachMeta.hebrewLabel)}
              </span>
            </div>
          )}
        </header>

        {/* Liturgical Body Content */}
        <div
          ref={contentRef}
          className="min-h-0 flex-1 overflow-hidden"
          style={{
            fontSize: `${config.fontSizePt}pt`,
            lineHeight: config.lineHeight,
            letterSpacing: hebrewTracking,
          }}
        >
          {!showBirkotSection && !showShemaSection ? (
            <div className="no-print flex h-full items-center justify-center text-center">
              <p
                className="max-w-xs text-sm"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  color: config.colors.mutedColor,
                }}
              >
                No sections assigned to Side {pageFilter ?? 1}. Assign sections to Page{' '}
                {pageFilter ?? 1} in the Liturgy panel.
              </p>
            </div>
          ) : effectiveSplitSections ? (
            <div
              dir="rtl"
              className="grid h-full grid-cols-2 gap-6"
              style={{ alignItems: 'start' }}
            >
              {/* Right Column in RTL: Birkot HaShachar / Torah */}
              <div
                className="pl-3"
                style={{
                  borderLeft: `1px solid ${config.colors.accentColor}38`,
                }}
              >
                {birkotBlock}
              </div>
              {/* Left Column in RTL: Kriat Shema */}
              <div className="pr-1">{shemaBlock}</div>
            </div>
          ) : effectiveTwoColumnFlow ? (
            <div
              dir="rtl"
              style={{
                columnCount: 2,
                columnGap: '26px',
                columnRule: `1px solid ${config.colors.accentColor}38`,
              }}
            >
              {birkotBlock}
              {showBirkotSection && showShemaSection && (
                <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
              )}
              {shemaBlock}
            </div>
          ) : (
            <div dir="rtl" className="mx-auto max-w-full">
              {birkotBlock}
              {showBirkotSection && showShemaSection && (
                <SectionDivider style={config.dividerStyle} color={config.colors.accentColor} />
              )}
              {shemaBlock}
            </div>
          )}
        </div>

        {/* Optional Dedication / Colophon Footer */}
        {config.dedicationText.trim() && (
          <footer
            className="mt-2.5 shrink-0 pt-2 text-center"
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
                fontSize: `${Math.max(8.5, Math.min(11, config.fontSizePt * 0.92))}pt`,
              }}
            >
              {config.dedicationText}
            </p>
          </footer>
        )}
      </div>

      {/* Non-Printing Studio Margins & Layout Guides (Hidden in Preview Mode & Print) */}
      {!previewMode && (() => {
        const innerW = sheetWidth - margins.sides * 2;
        const innerH = sheetHeight - margins.top - margins.bottom;
        const midX = sheetWidth / 2;
        const gutterHalf = effectiveSplitSections ? 12 : effectiveTwoColumnFlow ? 13 : 0;
        const topIn = (margins.top / 96).toFixed(2);
        const sideIn = (margins.sides / 96).toFixed(2);
        const guideStroke = '#0284C7';
        const gutterStroke = '#DB2777';

        return (
          <svg
            aria-hidden="true"
            className="no-print pointer-events-none absolute inset-0 z-30 h-full w-full"
            viewBox={`0 0 ${sheetWidth} ${sheetHeight}`}
            fill="none"
          >
            {/* Outer 0.21in printer trim safe zone */}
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

            {/* Active Live Margin Box */}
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

            {/* Margin Corner Registration Ticks */}
            {[
              [margins.sides, margins.top, -1, -1],
              [sheetWidth - margins.sides, margins.top, 1, -1],
              [margins.sides, sheetHeight - margins.bottom, -1, 1],
              [sheetWidth - margins.sides, sheetHeight - margins.bottom, 1, 1],
            ].map(([x, y, dx, dy], idx) => (
              <g key={idx} stroke={guideStroke} strokeWidth="1" strokeOpacity="0.75">
                <line x1={x} y1={y} x2={x + dx * 10} y2={y} />
                <line x1={x} y1={y} x2={x} y2={y + dy * 10} />
              </g>
            ))}

            {/* Column Gutter Guides or Single-Column Symmetry Axis */}
            {gutterHalf > 0 ? (
              <>
                <rect
                  x={midX - gutterHalf}
                  y={margins.top}
                  width={gutterHalf * 2}
                  height={innerH}
                  fill={gutterStroke}
                  fillOpacity="0.045"
                />
                <line
                  x1={midX - gutterHalf}
                  y1={margins.top}
                  x2={midX - gutterHalf}
                  y2={sheetHeight - margins.bottom}
                  stroke={gutterStroke}
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                />
                <line
                  x1={midX + gutterHalf}
                  y1={margins.top}
                  x2={midX + gutterHalf}
                  y2={sheetHeight - margins.bottom}
                  stroke={gutterStroke}
                  strokeWidth="0.8"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                />
              </>
            ) : (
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
            )}

            {/* Subtle Margin Dimension Labels */}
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
