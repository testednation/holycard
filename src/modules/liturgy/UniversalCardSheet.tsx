import React, { useLayoutEffect, useRef } from 'react';
import { CardKeepsakeLayer } from '../../components/CardKeepsakeLayer';
import { CardBorderFrame, CardEmblem, SectionDivider } from '../../components/CardOrnaments';
import { PrayerAuxLines } from '../../components/PrayerAuxLines';
import { TranslationLanguage } from '../../data/languages';
import { NUSACH_META, stripNikud } from '../../data/liturgy';
import { getFontFamily } from '../../data/presets';
import {
  LiturgicalModuleDefinition,
  LocalizedText,
  ModuleSpecialWidgetData,
  PrayerParagraphSpec,
  PrayerSectionSpec,
  SpeakerRole,
  UniversalCardConfig,
} from './types';

interface UniversalCardSheetProps {
  moduleDef: LiturgicalModuleDefinition;
  config: UniversalCardConfig;
  pageFilter?: 1 | 2;
  previewMode?: boolean;
  onOverflowChange?: (overflowPx: number) => void;
}

const MARGIN_PX: Record<
  UniversalCardConfig['marginSize'],
  { top: number; sides: number; bottom: number }
> = {
  narrow: { top: 34, sides: 38, bottom: 32 },
  standard: { top: 44, sides: 48, bottom: 40 },
  generous: { top: 56, sides: 60, bottom: 50 },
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

interface RolePalette {
  title: string;
  bg: string;
  softWash: string;
  border: string;
  accent: string;
  codeBg: string;
  codeText: string;
}

const SEFIROT_SHORT: { he: string; en: string }[] = [
  { he: 'חֶסֶד', en: 'Chesed' },
  { he: 'גְּבוּרָה', en: 'Gevurah' },
  { he: 'תִּפְאֶרֶת', en: 'Tiferet' },
  { he: 'נֶצַח', en: 'Netzach' },
  { he: 'הוֹד', en: 'Hod' },
  { he: 'יְסוֹד', en: 'Yesod' },
  { he: 'מַלְכוּת', en: 'Malchut' },
];

const USHPIZIN_STANDARD = [
  { night: 1, he: 'אַבְרָהָם', en: 'Avraham', sefirah: 'חֶסֶד · Chesed' },
  { night: 2, he: 'יִצְחָק', en: 'Yitzchak', sefirah: 'גְּבוּרָה · Gevurah' },
  { night: 3, he: 'יַעֲקֹב', en: 'Yaakov', sefirah: 'תִּפְאֶרֶת · Tiferet' },
  { night: 4, he: 'מֹשֶׁה', en: 'Moshe', sefirah: 'נֶצַח · Netzach' },
  { night: 5, he: 'אַהֲרֹן', en: 'Aharon', sefirah: 'הוֹד · Hod' },
  { night: 6, he: 'יוֹסֵף', en: 'Yosef', sefirah: 'יְסוֹד · Yesod' },
  { night: 7, he: 'דָּוִד', en: 'David', sefirah: 'מַלְכוּת · Malchut' },
];

const USHPIZIN_CHABAD = [
  { night: 1, he: 'אַבְרָהָם', en: 'Avraham', sefirah: 'חֶסֶד · Chesed' },
  { night: 2, he: 'יִצְחָק', en: 'Yitzchak', sefirah: 'גְּבוּרָה · Gevurah' },
  { night: 3, he: 'יַעֲקֹב', en: 'Yaakov', sefirah: 'תִּפְאֶרֶת · Tiferet' },
  { night: 4, he: 'יוֹסֵף', en: 'Yosef', sefirah: 'יְסוֹד · Yesod' },
  { night: 5, he: 'מֹשֶׁה', en: 'Moshe', sefirah: 'נֶצַח · Netzach' },
  { night: 6, he: 'אַהֲרֹן', en: 'Aharon', sefirah: 'הוֹד · Hod' },
  { night: 7, he: 'דָּוִד', en: 'David', sefirah: 'מַלְכוּת · Malchut' },
];

function loc(text: LocalizedText | undefined, lang: TranslationLanguage): string {
  if (!text) return '';
  return text[lang] || text.en;
}

export const UniversalCardSheet: React.FC<UniversalCardSheetProps> = ({
  moduleDef,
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

  const effectiveColors = config.nightContrastMode
    ? {
        paperBg: '#121722',
        inkColor: '#F7F3E8',
        headingColor: '#F5D68E',
        accentColor: '#D6A84E',
        mutedColor: '#B8C0D0',
      }
    : config.colors;

  const isDarkPaper = isDarkHex(effectiveColors.paperBg);
  const bodyFont = getFontFamily(config.hebrewFont);
  const headingFont = getFontFamily(config.headingFont);

  const fmt = (text: string) => {
    const withDivineName =
      config.divineName === 'heh'
        ? text.replace(/לַיְיָ/g, 'לַה׳').replace(/וַיְיָ/g, 'וַה׳').replace(/בַּיְיָ/g, 'בַּה׳').replace(/יְיָ/g, 'ה׳')
        : text;
    return config.showNikud ? withDivineName : stripNikud(withDivineName);
  };

  const resolved = moduleDef.buildContent(config.nusach, config.options, config.fields);
  const nusachMeta = NUSACH_META[config.nusach];

  const activeTranslationLangs: TranslationLanguage[] =
    config.translationLanguages && config.translationLanguages.length > 0
      ? config.translationLanguages
      : config.languageMode === 'hebrew_english'
      ? ['en']
      : [];
  const primaryLang: TranslationLanguage = activeTranslationLangs[0] ?? 'en';
  const showLatinTitles =
    config.languageMode !== 'hebrew_only' ||
    activeTranslationLangs.length > 0 ||
    Boolean(config.showTransliteration);
  const showTranslit = Boolean(config.showTransliteration);
  const translitStyle = config.transliterationStyle ?? 'sephardi';
  const auxFontScale = config.auxFontScale ?? 0.75;

  const hScale = config.headingScale ?? 1;
  const hebrewTracking = `${config.letterSpacingEm ?? 0}em`;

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

  const makeRolePalette = (role: SpeakerRole | undefined): RolePalette => {
    const neutral: RolePalette = {
      title: effectiveColors.headingColor,
      bg: isDarkPaper ? 'rgba(255,255,255,0.03)' : `${effectiveColors.accentColor}07`,
      softWash: isDarkPaper ? 'rgba(255,255,255,0.065)' : `${effectiveColors.accentColor}11`,
      border: `${effectiveColors.accentColor}34`,
      accent: effectiveColors.accentColor,
      codeBg: effectiveColors.headingColor,
      codeText: effectiveColors.paperBg,
    };
    if (!config.colorCodeGuide || !role || role === 'default') return neutral;

    const map: Record<Exclude<SpeakerRole, 'default'>, { light: RolePalette; dark: RolePalette }> = {
      leader: {
        light: {
          title: '#1D3C6A',
          bg: 'rgba(29,60,106,0.042)',
          softWash: 'rgba(29,60,106,0.085)',
          border: 'rgba(29,60,106,0.26)',
          accent: '#28528F',
          codeBg: '#1D3C6A',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#A3C4FA',
          bg: 'rgba(163,196,250,0.075)',
          softWash: 'rgba(163,196,250,0.14)',
          border: 'rgba(163,196,250,0.32)',
          accent: '#A3C4FA',
          codeBg: '#A3C4FA',
          codeText: '#121722',
        },
      },
      kohanim: {
        light: {
          title: '#8C4B12',
          bg: 'rgba(140,75,18,0.05)',
          softWash: 'rgba(140,75,18,0.10)',
          border: 'rgba(140,75,18,0.30)',
          accent: '#A85B18',
          codeBg: '#8C4B12',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#F5C77E',
          bg: 'rgba(245,199,126,0.085)',
          softWash: 'rgba(245,199,126,0.15)',
          border: 'rgba(245,199,126,0.34)',
          accent: '#F5C77E',
          codeBg: '#F5C77E',
          codeText: '#121722',
        },
      },
      kohen: {
        light: {
          title: '#8C4B12',
          bg: 'rgba(140,75,18,0.05)',
          softWash: 'rgba(140,75,18,0.10)',
          border: 'rgba(140,75,18,0.30)',
          accent: '#A85B18',
          codeBg: '#8C4B12',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#F5C77E',
          bg: 'rgba(245,199,126,0.085)',
          softWash: 'rgba(245,199,126,0.15)',
          border: 'rgba(245,199,126,0.34)',
          accent: '#F5C77E',
          codeBg: '#F5C77E',
          codeText: '#121722',
        },
      },
      congregation: {
        light: {
          title: '#8A2724',
          bg: 'rgba(138,39,36,0.052)',
          softWash: 'rgba(138,39,36,0.10)',
          border: 'rgba(138,39,36,0.30)',
          accent: '#A3302B',
          codeBg: '#8A2724',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#F7ABA3',
          bg: 'rgba(247,171,163,0.085)',
          softWash: 'rgba(247,171,163,0.15)',
          border: 'rgba(247,171,163,0.34)',
          accent: '#F7ABA3',
          codeBg: '#F7ABA3',
          codeText: '#121722',
        },
      },
      father: {
        light: {
          title: '#1D3C6A',
          bg: 'rgba(29,60,106,0.045)',
          softWash: 'rgba(29,60,106,0.09)',
          border: 'rgba(29,60,106,0.28)',
          accent: '#28528F',
          codeBg: '#1D3C6A',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#A3C4FA',
          bg: 'rgba(163,196,250,0.08)',
          softWash: 'rgba(163,196,250,0.14)',
          border: 'rgba(163,196,250,0.34)',
          accent: '#A3C4FA',
          codeBg: '#A3C4FA',
          codeText: '#121722',
        },
      },
      blessing: {
        light: {
          title: '#19543B',
          bg: 'rgba(25,84,59,0.046)',
          softWash: 'rgba(25,84,59,0.095)',
          border: 'rgba(25,84,59,0.28)',
          accent: '#237351',
          codeBg: '#19543B',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#8CE0B8',
          bg: 'rgba(140,224,184,0.08)',
          softWash: 'rgba(140,224,184,0.15)',
          border: 'rgba(140,224,184,0.34)',
          accent: '#8CE0B8',
          codeBg: '#8CE0B8',
          codeText: '#121722',
        },
      },
      highlight: {
        light: {
          title: '#3B2D71',
          bg: 'rgba(59,45,113,0.045)',
          softWash: 'rgba(59,45,113,0.09)',
          border: 'rgba(59,45,113,0.28)',
          accent: '#524099',
          codeBg: '#3B2D71',
          codeText: '#FFFFFF',
        },
        dark: {
          title: '#C7BBFA',
          bg: 'rgba(199,187,250,0.08)',
          softWash: 'rgba(199,187,250,0.15)',
          border: 'rgba(199,187,250,0.34)',
          accent: '#C7BBFA',
          codeBg: '#C7BBFA',
          codeText: '#121722',
        },
      },
    };
    return isDarkPaper ? map[role].dark : map[role].light;
  };

  const congPalette = makeRolePalette('congregation');

  const renderStyledHebrew = (rawText: string, accentColor: string, emphasizeFirst = true) => {
    const formatted = fmt(rawText);
    const parts = formatted.split(/(\[[^\]]+\])/g);
    let firstProcessed = !emphasizeFirst;

    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        const isCong =
          segment.includes('קָהָל') ||
          segment.includes('עוֹנִים') ||
          segment.includes('אָמֵן') ||
          segment.includes('כֵּן יְהִי רָצוֹן');
        const cueColor = isCong && config.colorCodeGuide ? congPalette.title : accentColor;
        return (
          <span
            key={idx}
            style={{
              color: cueColor,
              fontWeight: 700,
              fontSize: '0.88em',
              backgroundColor:
                isCong && config.colorCodeGuide ? congPalette.softWash : 'transparent',
              padding: isCong && config.colorCodeGuide ? '0 3px' : undefined,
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
            <span style={{ fontWeight: 700, color: effectiveColors.headingColor }}>{first}</span>
            {rest}
          </React.Fragment>
        );
      }
      return <React.Fragment key={idx}>{segment}</React.Fragment>;
    });
  };

  const renderSpecialWidget = (widget: ModuleSpecialWidgetData) => {
    if (widget.kind === 'chanukah_menorah') {
      const night = Math.max(1, Math.min(8, widget.activeIndex));
      // Right-to-left placement: slots 1..8 from right to left (x positions descending)
      const candleXs = [308, 276, 244, 212, 138, 106, 74, 42];
      const shamashX = 175;
      return (
        <div
          className="mb-2 flex flex-col items-center rounded-md px-3 py-2"
          style={{
            backgroundColor: `${effectiveColors.accentColor}09`,
            border: `1px solid ${effectiveColors.accentColor}34`,
          }}
        >
          <div className="mb-1 flex w-full items-center justify-between text-[7.5pt]">
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                color: effectiveColors.mutedColor,
                fontWeight: 600,
              }}
            >
              Night {night} of 8 · Place Right → Left · Light Left → Right
            </span>
            <span
              dir="rtl"
              style={{
                fontFamily: headingFont,
                color: effectiveColors.headingColor,
                fontWeight: 700,
              }}
            >
              {fmt(`לֵיל ${night} שֶׁל חֲנֻכָּה — מַדְלִיקִין מִשְּׂמֹאל לְיָמִין`)}
            </span>
          </div>
          <svg viewBox="0 0 350 76" className="h-[58px] w-full max-w-[340px]" aria-hidden="true">
            {/* Base & stem */}
            <line x1="175" y1="68" x2="175" y2="26" stroke={effectiveColors.accentColor} strokeWidth="2.4" />
            <path d="M135 69 Q175 62 215 69" fill="none" stroke={effectiveColors.accentColor} strokeWidth="2.4" />
            <line x1="36" y1="54" x2="314" y2="54" stroke={effectiveColors.accentColor} strokeWidth="1.8" />
            {/* Shamash */}
            <rect x={shamashX - 4} y="24" width="8" height="24" rx="1.5" fill={effectiveColors.headingColor} />
            <path
              d={`M${shamashX} 8 C${shamashX + 5} 14 ${shamashX + 4} 21 ${shamashX} 22 C${shamashX - 4} 21 ${shamashX - 5} 14 ${shamashX} 8 Z`}
              fill="#D97706"
            />
            <text
              x={shamashX}
              y="64"
              textAnchor="middle"
              fontSize="7"
              fill={effectiveColors.mutedColor}
              fontFamily="var(--font-latin-card)"
            >
              Sh
            </text>
            {/* 8 candles (index 0 = night 1 rightmost) */}
            {candleXs.map((cx, i) => {
              const candleNum = i + 1;
              const isLit = candleNum <= night;
              return (
                <g key={candleNum}>
                  <rect
                    x={cx - 3.5}
                    y="33"
                    width="7"
                    height="20"
                    rx="1.2"
                    fill={isLit ? effectiveColors.headingColor : 'transparent'}
                    stroke={effectiveColors.accentColor}
                    strokeWidth="1.1"
                    opacity={isLit ? 1 : 0.35}
                  />
                  {isLit && (
                    <path
                      d={`M${cx} 17 C${cx + 4.5} 23 ${cx + 3.5} 30 ${cx} 31 C${cx - 3.5} 30 ${cx - 4.5} 23 ${cx} 17 Z`}
                      fill="#EA580C"
                    />
                  )}
                  <text
                    x={cx}
                    y="66"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight={isLit ? '700' : '400'}
                    fill={isLit ? effectiveColors.headingColor : effectiveColors.mutedColor}
                    fontFamily="var(--font-latin-card)"
                  >
                    {candleNum}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    if (widget.kind === 'omer_chart') {
      const activeDay = Math.max(1, Math.min(49, widget.activeIndex));
      return (
        <div
          className="mt-1 rounded-md p-2"
          style={{
            backgroundColor: `${effectiveColors.accentColor}06`,
            border: `1px solid ${effectiveColors.accentColor}30`,
          }}
        >
          <div className="mb-1.5 flex items-baseline justify-between">
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                fontSize: '7.5pt',
                fontWeight: 700,
                color: effectiveColors.headingColor,
              }}
            >
              49-Day Sefirat HaOmer Tracker (Active: Day {activeDay})
            </span>
            <span
              dir="rtl"
              style={{
                fontFamily: headingFont,
                fontSize: '8.5pt',
                fontWeight: 700,
                color: effectiveColors.headingColor,
              }}
            >
              {fmt('לוּחַ מ״ט יְמֵי סְפִירַת הָעֹמֶר')}
            </span>
          </div>
          <div className="grid grid-cols-8 gap-1 text-center" style={{ fontSize: '6.8pt' }}>
            <div
              className="font-semibold"
              style={{ color: effectiveColors.mutedColor, fontFamily: 'var(--font-latin-card)' }}
            >
              Week
            </div>
            {SEFIROT_SHORT.map((s, idx) => (
              <div
                key={idx}
                className="truncate font-semibold"
                style={{ color: effectiveColors.accentColor, fontFamily: headingFont }}
              >
                {fmt(s.he)}
              </div>
            ))}
            {SEFIROT_SHORT.map((weekSefirah, weekIdx) => (
              <React.Fragment key={weekIdx}>
                <div
                  className="flex items-center justify-center rounded-[2px] px-1 py-0.5 font-semibold"
                  style={{
                    backgroundColor: `${effectiveColors.accentColor}12`,
                    color: effectiveColors.headingColor,
                    fontFamily: headingFont,
                  }}
                >
                  {fmt(weekSefirah.he)}
                </div>
                {SEFIROT_SHORT.map((_, dayIdx) => {
                  const dayNum = weekIdx * 7 + dayIdx + 1;
                  const isCurrent = dayNum === activeDay;
                  const isPast = dayNum < activeDay;
                  return (
                    <div
                      key={dayNum}
                      className="rounded-[2px] py-0.5 font-mono-tabular"
                      style={{
                        border: `1px solid ${
                          isCurrent ? effectiveColors.headingColor : `${effectiveColors.accentColor}30`
                        }`,
                        backgroundColor: isCurrent
                          ? effectiveColors.headingColor
                          : isPast
                          ? `${effectiveColors.accentColor}16`
                          : 'transparent',
                        color: isCurrent
                          ? effectiveColors.paperBg
                          : effectiveColors.inkColor,
                        fontWeight: isCurrent ? 700 : 500,
                      }}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }

    if (widget.kind === 'ushpizin_grid') {
      const list = config.nusach === 'chabad_ari' ? USHPIZIN_CHABAD : USHPIZIN_STANDARD;
      const activeNight = widget.activeIndex;
      return (
        <div
          className="mb-1.5 rounded-md p-2"
          style={{
            backgroundColor: `${effectiveColors.accentColor}07`,
            border: `1px solid ${effectiveColors.accentColor}32`,
          }}
        >
          <div className="mb-1 flex items-baseline justify-between">
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                fontSize: '7.2pt',
                fontWeight: 700,
                color: effectiveColors.mutedColor,
              }}
            >
              7 Nightly Ushpizin Guests ({config.nusach === 'chabad_ari' ? 'Arizal / Chabad Order' : 'Standard Order'})
            </span>
            <span
              dir="rtl"
              style={{
                fontFamily: headingFont,
                fontSize: '8.5pt',
                fontWeight: 700,
                color: effectiveColors.headingColor,
              }}
            >
              {fmt('סֵדֶר שִׁבְעַת הָאֻשְׁפִּיזִין')}
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {list.map((g) => {
              const isCurrent = g.night === activeNight;
              return (
                <div
                  key={g.night}
                  className="rounded-[3px] px-1 py-1"
                  style={{
                    backgroundColor: isCurrent
                      ? effectiveColors.headingColor
                      : `${effectiveColors.accentColor}0C`,
                    color: isCurrent ? effectiveColors.paperBg : effectiveColors.inkColor,
                    border: `1px solid ${
                      isCurrent ? effectiveColors.headingColor : `${effectiveColors.accentColor}30`
                    }`,
                  }}
                >
                  <div
                    className="font-mono-tabular text-[6.5pt] opacity-80"
                    style={{ fontFamily: 'var(--font-latin-card)' }}
                  >
                    Night {g.night}
                  </div>
                  <div
                    dir="rtl"
                    className="font-bold"
                    style={{ fontFamily: headingFont, fontSize: '8.8pt' }}
                  >
                    {fmt(g.he)}
                  </div>
                  <div
                    className="text-[6.5pt]"
                    style={{ fontFamily: 'var(--font-latin-card)', opacity: 0.9 }}
                  >
                    {g.en}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );
    }
    return null;
  };

  const renderParagraph = (para: PrayerParagraphSpec, sectionPalette: RolePalette, idx: number) => {
    const pPalette = para.role ? makeRolePalette(para.role) : sectionPalette;
    const rawHebrew = para.nusachOverrides?.[config.nusach] ?? para.hebrew;
    const isRoleBox = Boolean(para.role && para.role !== 'default' && config.colorCodeGuide);
    const isCong = para.role === 'congregation';

    return (
      <div
        key={para.id}
        className={isRoleBox ? 'rounded-[3px] px-2.5 py-1.5' : undefined}
        style={
          isRoleBox
            ? {
                backgroundColor: pPalette.softWash,
                border: `1px solid ${pPalette.border}`,
              }
            : undefined
        }
      >
        {(para.roleLabelHebrew || para.roleLabel) && (
          <div
            dir="rtl"
            className="mb-0.5 flex flex-wrap items-baseline justify-between gap-2"
          >
            {para.roleLabelHebrew && (
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(7.2, config.fontSizePt * 0.74)}pt`,
                  fontWeight: 700,
                  color: pPalette.title,
                }}
              >
                {fmt(para.roleLabelHebrew)}
              </span>
            )}
            {showLatinTitles && para.roleLabel && (
              <span
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.4, config.fontSizePt * 0.6)}pt`,
                  fontWeight: 700,
                  color: pPalette.accent,
                  letterSpacing: '0.02em',
                }}
              >
                {loc(para.roleLabel, primaryLang)}
              </span>
            )}
          </div>
        )}

        {config.showRubrics && (para.rubricHebrew || para.rubric) && (
          <div className="mb-0.5 space-y-0.5">
            {para.rubricHebrew && (
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7, config.fontSizePt * 0.72)}pt`,
                  color: pPalette.accent,
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {fmt(para.rubricHebrew)}
              </p>
            )}
            {showLatinTitles && para.rubric && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.4, config.fontSizePt * 0.6)}pt`,
                  color: effectiveColors.mutedColor,
                  fontStyle: 'italic',
                  margin: 0,
                }}
              >
                {loc(para.rubric, primaryLang)}
              </p>
            )}
          </div>
        )}

        <p
          dir="rtl"
          style={{
            fontFamily: bodyFont,
            fontSize: `${config.fontSizePt}pt`,
            lineHeight: config.lineHeight,
            letterSpacing: hebrewTracking,
            color: isCong && config.colorCodeGuide ? pPalette.title : effectiveColors.inkColor,
            fontWeight: isCong ? 700 : 400,
            textAlign: config.textAlign,
            margin: 0,
          }}
        >
          {renderStyledHebrew(rawHebrew, pPalette.accent, idx === 0 || isRoleBox)}
        </p>

        <PrayerAuxLines
          hebrewSource={rawHebrew}
          customTransliteration={para.translit?.[translitStyle]}
          customTranslator={(lang) => loc(para.translations, lang)}
          translationLanguages={activeTranslationLangs}
          showTransliteration={showTranslit}
          transliterationStyle={translitStyle}
          fontSizePt={config.fontSizePt}
          auxFontScale={auxFontScale}
          mutedColor={effectiveColors.mutedColor}
          accentColor={pPalette.accent}
          congregationColor={config.colorCodeGuide ? congPalette.title : undefined}
          compact={para.compact}
        />
      </div>
    );
  };

  const renderSection = (section: PrayerSectionSpec) => {
    const palette = makeRolePalette(section.role);
    return (
      <section
        key={section.id}
        className="rounded-md px-3.5 py-2"
        style={{
          backgroundColor: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        <div
          dir="rtl"
          className="mb-1 flex flex-wrap items-baseline justify-between gap-2 pb-1"
          style={{ borderBottom: `1px solid ${palette.border}` }}
        >
          <div className="flex items-center gap-1.5">
            {section.code && (
              <span
                className="inline-flex h-4.5 min-w-[18px] items-center justify-center rounded-[2px] px-1 text-[8.5px] font-bold"
                style={{
                  backgroundColor: palette.codeBg,
                  color: palette.codeText,
                  fontFamily: 'var(--font-latin-card)',
                }}
              >
                {section.code}
              </span>
            )}
            <h2
              style={{
                fontFamily: headingFont,
                fontSize: `${Math.max(9.5, config.fontSizePt * 1.06 * hScale)}pt`,
                fontWeight: 700,
                color: palette.title,
                letterSpacing: hebrewTracking,
                margin: 0,
              }}
            >
              {fmt(section.titleHebrew)}
            </h2>
            {section.subtitleHebrew && (
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.2, config.fontSizePt * 0.72)}pt`,
                  color: effectiveColors.mutedColor,
                }}
              >
                · {fmt(section.subtitleHebrew)}
              </span>
            )}
          </div>

          {showLatinTitles && (
            <span
              dir="ltr"
              style={{
                fontFamily: 'var(--font-latin-card)',
                fontSize: `${Math.max(6.8, config.fontSizePt * 0.65)}pt`,
                color: effectiveColors.mutedColor,
                fontStyle: 'italic',
              }}
            >
              {loc(section.title, primaryLang)}
            </span>
          )}
        </div>

        {config.showWhenSaid && (section.whenSaidHebrew || section.whenSaid) && (
          <div
            className="mb-1.5 rounded-[3px] px-2 py-1"
            style={{
              backgroundColor: palette.softWash,
              border: `1px solid ${palette.border}`,
            }}
          >
            {section.whenSaidHebrew && (
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.1, config.fontSizePt * 0.73)}pt`,
                  lineHeight: 1.32,
                  color: palette.title,
                  margin: 0,
                }}
              >
                {fmt(section.whenSaidHebrew)}
              </p>
            )}
            {showLatinTitles && section.whenSaid && (
              <p
                dir="ltr"
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: `${Math.max(6.3, config.fontSizePt * 0.59)}pt`,
                  lineHeight: 1.3,
                  color: effectiveColors.mutedColor,
                  margin: 0,
                }}
              >
                {loc(section.whenSaid, primaryLang)}
              </p>
            )}
          </div>
        )}

        <div className="space-y-1.5">
          {section.paragraphs.map((p, idx) => renderParagraph(p, palette, idx))}
        </div>
      </section>
    );
  };

  const visibleSections = resolved.sections.filter((sec) => {
    const enabled = config.sectionEnabled[sec.id] ?? sec.defaultEnabled;
    if (!enabled) return false;
    if (!pageFilter) return true;
    const assigned = config.sectionPages[sec.id] ?? sec.defaultPage;
    return assigned === pageFilter;
  });

  const grainClass = config.nightContrastMode
    ? ''
    : config.paperTexture === 'cotton'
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
  const mainTitleHebrew = config.customHeaderTitle.trim() || resolved.titleHebrew;
  const subtitleText = `${loc(resolved.subtitle, primaryLang)} · ${nusachMeta.label}`;

  const useTwoCol = config.layoutMode === 'two_column' && visibleSections.length > 1;
  const splitIdx = Math.ceil(visibleSections.length / 2);

  return (
    <div
      className={`bracha-letter-sheet relative overflow-hidden select-text ${
        isPortrait ? 'is-portrait' : 'is-landscape'
      }`}
      style={{
        width: `${sheetWidth}px`,
        height: `${sheetHeight}px`,
        backgroundColor: effectiveColors.paperBg,
        color: effectiveColors.inkColor,
        boxShadow: previewMode
          ? '0 26px 70px rgba(28, 25, 23, 0.24)'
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

      {config.paperVignette && !config.nightContrastMode && (
        <div
          aria-hidden="true"
          className="paper-vignette-soft pointer-events-none absolute inset-0"
        />
      )}

      <CardBorderFrame
        style={config.borderStyle}
        color={effectiveColors.accentColor}
        orientation={config.orientation}
        borderSize={config.borderSize}
        borderInset={config.borderInset}
        customBorderImage={config.customBorderImage}
      />

      <CardKeepsakeLayer
        accentColor={effectiveColors.accentColor}
        orientation={config.orientation}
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
                color: effectiveColors.mutedColor,
              }}
            >
              בס״ד
            </div>
          )}

          {showFrontHeader ? (
            <header className="mb-2 text-center">
              {config.headerStyle !== 'minimal' && config.emblemStyle !== 'none' && (
                <div className="mb-1 flex justify-center">
                  <CardEmblem style={config.emblemStyle} color={effectiveColors.accentColor} />
                </div>
              )}

              <h1
                dir="rtl"
                style={{
                  fontFamily: headingFont,
                  fontSize: `${Math.max(15, config.fontSizePt * 1.75 * hScale)}pt`,
                  lineHeight: 1.15,
                  fontWeight: 700,
                  color: effectiveColors.headingColor,
                  letterSpacing: hebrewTracking,
                }}
              >
                {fmt(mainTitleHebrew)}
              </h1>

              {showLatinTitles && (
                <p
                  className="mt-0.5"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    fontSize: '8.3pt',
                    color: effectiveColors.mutedColor,
                    letterSpacing: '0.03em',
                  }}
                >
                  {subtitleText}
                </p>
              )}

              {config.colorCodeGuide && moduleDef.roleLegend && moduleDef.roleLegend.length > 0 && (
                <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[7.2pt]">
                  {moduleDef.roleLegend.map((item) => {
                    const p = makeRolePalette(item.role);
                    return (
                      <span
                        key={item.role}
                        className="inline-flex items-center gap-1"
                        style={{ color: p.title, fontFamily: 'var(--font-latin-card)', fontWeight: 700 }}
                      >
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-[2px]"
                          style={{ backgroundColor: p.codeBg }}
                        />
                        <span dir="rtl" style={{ fontFamily: headingFont, fontSize: '8pt' }}>
                          {fmt(item.labelHebrew)}
                        </span>
                        {showLatinTitles && <span>· {loc(item.label, primaryLang)}</span>}
                      </span>
                    );
                  })}
                </div>
              )}

              {config.dividerStyle !== 'none' && (
                <div className="mt-1.5">
                  <SectionDivider style={config.dividerStyle} color={effectiveColors.accentColor} />
                </div>
              )}
            </header>
          ) : (
            <header
              className="mb-2 flex items-baseline justify-between border-b pb-1"
              style={{ borderColor: `${effectiveColors.accentColor}38` }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-latin-card)',
                  fontSize: '8pt',
                  color: effectiveColors.mutedColor,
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
                  color: effectiveColors.headingColor,
                }}
              >
                {fmt(mainTitleHebrew)} (הֶמְשֵׁךְ)
              </span>
            </header>
          )}

          {showFrontHeader && resolved.bannerNoteHebrew && config.showRubrics && (
            <div
              className="mb-2 rounded-[3px] px-3 py-1 text-center"
              style={{
                backgroundColor: `${effectiveColors.accentColor}0E`,
                border: `1px solid ${effectiveColors.accentColor}30`,
              }}
            >
              <p
                dir="rtl"
                style={{
                  fontFamily: bodyFont,
                  fontSize: `${Math.max(7.2, config.fontSizePt * 0.75)}pt`,
                  color: effectiveColors.headingColor,
                  fontWeight: 600,
                  margin: 0,
                }}
              >
                {fmt(resolved.bannerNoteHebrew)}
              </p>
              {showLatinTitles && resolved.bannerNote && (
                <p
                  dir="ltr"
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    fontSize: `${Math.max(6.4, config.fontSizePt * 0.6)}pt`,
                    color: effectiveColors.mutedColor,
                    margin: 0,
                  }}
                >
                  {loc(resolved.bannerNote, primaryLang)}
                </p>
              )}
            </div>
          )}

          {showFrontHeader && resolved.widget && resolved.widget.kind !== 'omer_chart' && (
            renderSpecialWidget(resolved.widget)
          )}

          {visibleSections.length === 0 ? (
            <div className="py-16 text-center text-sm opacity-60">
              No sections assigned to this page. Enable sections in the inspector.
            </div>
          ) : useTwoCol ? (
            <div dir="rtl" className="grid grid-cols-2 items-start gap-2.5">
              <div className="flex flex-col gap-2">
                {visibleSections.slice(0, splitIdx).map(renderSection)}
              </div>
              <div className="flex flex-col gap-2">
                {visibleSections.slice(splitIdx).map(renderSection)}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {visibleSections.map(renderSection)}
            </div>
          )}

          {resolved.widget &&
            resolved.widget.kind === 'omer_chart' &&
            (!pageFilter || pageFilter === 2 || config.printSides === 'single') && (
              <div className="mt-2">{renderSpecialWidget(resolved.widget)}</div>
            )}

          {config.dedicationText.trim() &&
            (!pageFilter || pageFilter === 2 || config.printSides === 'single') && (
              <footer
                className="mt-2.5 border-t pt-1.5 text-center"
                style={{ borderColor: `${effectiveColors.accentColor}35` }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-latin-card)',
                    fontSize: '8.2pt',
                    fontStyle: 'italic',
                    color: effectiveColors.mutedColor,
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
