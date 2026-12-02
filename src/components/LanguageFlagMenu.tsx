import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  APP_LANGUAGES,
  AppLanguage,
  FlagIcon,
  getLanguageOption,
  UI_STRINGS,
} from '../data/languages';

interface LanguageFlagMenuProps {
  activeLang: AppLanguage;
  onSelectLang: (lang: AppLanguage) => void;
  applyToCard: boolean;
  onToggleApplyToCard: () => void;
}

export const LanguageFlagMenu: React.FC<LanguageFlagMenuProps> = ({
  activeLang,
  onSelectLang,
  applyToCard,
  onToggleApplyToCard,
}) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const current = getLanguageOption(activeLang);
  const ui = UI_STRINGS[activeLang];

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        title={ui.headerLangMenuTitle}
        className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-800 whitespace-nowrap shrink-0 transition-colors hover:border-stone-400 hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
      >
        <FlagIcon lang={activeLang} className="h-3.5 w-5 rounded-[2px] border border-stone-300/80 shrink-0" />
        <span className="font-mono-tabular tracking-wide">{current.shortCode}</span>
        <ChevronDown className={`h-3 w-3 text-stone-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-1.5 w-60 rounded-lg border border-stone-200 bg-[#FBF9F5] p-1.5 shadow-lg"
        >
          <div className="px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-stone-500">
            {ui.headerLangMenuTitle}
          </div>

          <div className="space-y-0.5">
            {APP_LANGUAGES.map((opt) => {
              const selected = opt.code === activeLang;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onSelectLang(opt.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2.5 rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    selected
                      ? 'bg-stone-900 text-stone-50 font-semibold'
                      : 'text-stone-700 hover:bg-stone-200/60 hover:text-stone-950'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <FlagIcon
                      lang={opt.code}
                      className="h-3.5 w-5 rounded-[2px] border border-stone-300/60 shrink-0"
                    />
                    <span className="truncate">{opt.nativeName}</span>
                    {opt.nativeName !== opt.name && (
                      <span
                        className={`text-[10.5px] ${
                          selected ? 'text-stone-300' : 'text-stone-400'
                        }`}
                      >
                        {opt.name}
                      </span>
                    )}
                  </span>
                  {selected && <Check className="h-3.5 w-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="mt-1.5 border-t border-stone-200 pt-1.5 px-2 py-1">
            <label className="flex cursor-pointer items-center justify-between gap-2 text-[11px] text-stone-600 select-none">
              <span>{ui.headerApplyToCard}</span>
              <input
                type="checkbox"
                checked={applyToCard}
                onChange={onToggleApplyToCard}
                className="h-3.5 w-3.5 rounded accent-stone-900"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
