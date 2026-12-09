import React from 'react';
import { TranslationLanguage, TransliterationStyle } from '../data/languages';
import { translateByKey } from '../data/translations';
import { transliterateHebrew } from '../utils/transliterate';

interface PrayerAuxLinesProps {
  hebrewSource?: string;
  customTransliteration?: string;
  englishText?: string;
  translationKey?: string;
  customTranslator?: (lang: TranslationLanguage) => string;
  showTransliteration?: boolean;
  transliterationStyle?: TransliterationStyle;
  translationLanguages?: TranslationLanguage[];
  fontSizePt: number;
  auxFontScale?: number;
  mutedColor: string;
  accentColor?: string;
  congregationColor?: string;
  align?: 'left' | 'center' | 'right';
  compact?: boolean;
}

export const PrayerAuxLines: React.FC<PrayerAuxLinesProps> = ({
  hebrewSource,
  customTransliteration,
  englishText,
  translationKey,
  customTranslator,
  showTransliteration = false,
  transliterationStyle = 'sephardi',
  translationLanguages = [],
  fontSizePt,
  auxFontScale = 0.78,
  mutedColor,
  accentColor,
  congregationColor,
  align = 'left',
  compact = false,
}) => {
  const hasTranslit = Boolean(
    showTransliteration &&
      ((customTransliteration && customTransliteration.trim()) ||
        (hebrewSource && hebrewSource.trim()))
  );
  const hasTranslations = translationLanguages.length > 0 && Boolean(englishText || customTranslator);

  if (!hasTranslit && !hasTranslations) return null;

  const auxPt = Math.max(6.2, fontSizePt * auxFontScale);
  const showLangBadges = translationLanguages.length > 1;
  const translitText = hasTranslit
    ? customTransliteration?.trim() || transliterateHebrew(hebrewSource!, transliterationStyle)
    : '';

  const renderTranslitSegments = (text: string) => {
    const parts = text.split(/(\[[^\]]+\])/g);
    return parts.map((segment, idx) => {
      if (segment.startsWith('[') && segment.endsWith(']')) {
        return (
          <span
            key={idx}
            style={{
              fontStyle: 'normal',
              fontWeight: 700,
              color: congregationColor ?? accentColor ?? mutedColor,
            }}
          >
            {segment}
          </span>
        );
      }
      return <React.Fragment key={idx}>{segment}</React.Fragment>;
    });
  };

  return (
    <div
      dir="ltr"
      style={{
        marginTop: compact ? '2px' : '4px',
        textAlign: align,
        fontSize: `${auxPt}pt`,
        lineHeight: 1.32,
        color: mutedColor,
        fontFamily: "'Inter', system-ui, sans-serif",
        overflowWrap: 'break-word',
        wordBreak: 'normal',
      }}
      className={compact ? 'space-y-0.5' : 'space-y-1'}
    >
      {hasTranslit && (
        <p
          style={{
            fontStyle: 'italic',
            color: accentColor ?? mutedColor,
            opacity: 0.94,
            margin: 0,
          }}
        >
          {showLangBadges && (
            <span
              style={{
                fontStyle: 'normal',
                fontWeight: 600,
                fontSize: '0.82em',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginRight: '4px',
                opacity: 0.72,
              }}
            >
              TR
            </span>
          )}
          {renderTranslitSegments(translitText)}
        </p>
      )}

      {hasTranslations &&
        translationLanguages.map((lang) => {
          const translated = customTranslator
            ? customTranslator(lang)
            : translationKey
            ? translateByKey(translationKey, lang, englishText ?? '')
            : englishText ?? '';

          if (!translated) return null;

          return (
            <p key={lang} style={{ margin: 0 }}>
              {showLangBadges && (
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: '0.8em',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginRight: '4px',
                    opacity: 0.7,
                  }}
                >
                  {lang.toUpperCase()}
                </span>
              )}
              {translated}
            </p>
          );
        })}
    </div>
  );
};
