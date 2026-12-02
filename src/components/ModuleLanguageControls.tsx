import React from 'react';
import {
  FlagIcon,
  TRANSLATION_LANGUAGES,
  TranslationLanguage,
  TransliterationStyle,
} from '../data/languages';
import { LanguageMode } from '../types/card';

interface ModuleLanguageControlsProps {
  languageMode: LanguageMode;
  translationLanguages: TranslationLanguage[];
  showTransliteration: boolean;
  transliterationStyle: TransliterationStyle;
  onChangeLanguageMode: (mode: LanguageMode) => void;
  onToggleTranslationLanguage: (lang: TranslationLanguage) => void;
  onToggleTransliteration: () => void;
  onChangeTransliterationStyle: (style: TransliterationStyle) => void;
}

export const ModuleLanguageControls: React.FC<ModuleLanguageControlsProps> = ({
  languageMode,
  translationLanguages,
  showTransliteration,
  transliterationStyle,
  onChangeLanguageMode,
  onToggleTranslationLanguage,
  onToggleTransliteration,
  onChangeTransliterationStyle,
}) => {
  const showTitles = languageMode !== 'hebrew_only' || translationLanguages.length > 0;

  return (
    <div className="space-y-3.5">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-[0.08em] text-stone-800">
          Languages &amp; Transliteration
        </h3>
        <p className="mt-0.5 text-[11.5px] leading-relaxed text-stone-500">
          Add one or multiple translation languages and phonetic Hebrew reading to this card
        </p>
      </div>

      {/* Transliteration Toggle + Pronunciation Style */}
      <div className="rounded-lg border border-stone-200 bg-white/80 p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold text-stone-900">
              Phonetic Transliteration{' '}
              <span
                dir="rtl"
                className="ml-1 font-normal text-stone-400"
                style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
              >
                תַּעְתִּיק
              </span>
            </div>
            <div className="text-[11px] text-stone-500">
              Adds phonetic Hebrew reading beneath each prayer
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={showTransliteration}
            onClick={onToggleTransliteration}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              showTransliteration ? 'bg-stone-900' : 'bg-stone-300'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                showTransliteration ? 'translate-x-4.5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {showTransliteration && (
          <div className="grid grid-cols-3 gap-1 rounded-md bg-stone-200/70 p-0.5">
            {(
              [
                ['sephardi', 'Sephardi'],
                ['ashkenazi', 'Ashkenazi'],
                ['cyrillic', 'Кириллица'],
              ] as [TransliterationStyle, string][]
            ).map(([style, label]) => (
              <button
                key={style}
                type="button"
                onClick={() => onChangeTransliterationStyle(style)}
                className={`rounded py-1 text-[11px] font-medium transition-colors ${
                  transliterationStyle === style
                    ? 'bg-white text-stone-950 shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Multi-Language Translation Flag Toggles */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-stone-700">
            Card Translations ({translationLanguages.length === 0 ? 'Off' : translationLanguages.map((l) => l.toUpperCase()).join(' + ')})
          </span>
          <button
            type="button"
            onClick={() =>
              onChangeLanguageMode(
                showTitles && translationLanguages.length === 0 ? 'hebrew_only' : 'hebrew_titles'
              )
            }
            className="text-[11px] font-medium text-stone-500 underline-offset-2 hover:text-stone-900 hover:underline"
          >
            {languageMode === 'hebrew_only' && translationLanguages.length === 0
              ? '+ Show Titles'
              : translationLanguages.length === 0
              ? 'Hebrew Only'
              : 'Titles Shown'}
          </button>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {TRANSLATION_LANGUAGES.map((opt) => {
            const langCode = opt.code as TranslationLanguage;
            const active = translationLanguages.includes(langCode);
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onToggleTranslationLanguage(langCode)}
                className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-left text-xs font-medium transition-colors ${
                  active
                    ? 'border-stone-900 bg-stone-900 text-stone-50'
                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400 hover:text-stone-950'
                }`}
              >
                <FlagIcon
                  lang={opt.code}
                  className="h-3 w-4.5 rounded-[2px] border border-stone-300/60 shrink-0"
                />
                <span className="truncate">{opt.nativeName}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
