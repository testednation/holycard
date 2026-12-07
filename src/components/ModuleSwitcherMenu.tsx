import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AppLanguage, UI_STRINGS } from '../data/languages';

export type ModuleSelectionId =
  | 'bracha'
  | 'aliyah'
  | 'kiddush'
  | 'hadlakatneirot'
  | 'birkathamazon'
  | 'havdalah'
  | 'kaddish'
  | 'misheberach'
  | 'britmilah'
  | 'chuppah'
  | 'kid_friendly';

interface ModuleItem {
  id: ModuleSelectionId;
  label: string;
  hebrewLabel: string;
  description: string;
  group: 'daily' | 'lifecycle';
}

interface ModuleSwitcherMenuProps {
  activeId: ModuleSelectionId;
  onSelect: (id: ModuleSelectionId) => void;
  uiLang: AppLanguage;
}

export const ModuleSwitcherMenu: React.FC<ModuleSwitcherMenuProps> = ({
  activeId,
  onSelect,
  uiLang,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const ui = UI_STRINGS[uiLang];

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const items: ModuleItem[] = [
    {
      id: 'bracha',
      label: ui.navBracha,
      hebrewLabel: 'בִּרְכוֹת הַשַּׁחַר וּשְׁמַע',
      description: 'Morning blessings, Birkot HaTorah & Kriat Shema',
      group: 'daily',
    },
    {
      id: 'aliyah',
      label: ui.navAliyah,
      hebrewLabel: 'עֲלִיָּה לַתּוֹרָה וְהַגּוֹמֵל',
      description: 'Torah Aliyah blessings & Birkat HaGomel',
      group: 'daily',
    },
    {
      id: 'kiddush',
      label: ui.navKiddush,
      hebrewLabel: 'קִדּוּשׁ שַׁבָּת וְיוֹם טוֹב',
      description: 'Shalom Aleichem, Eshet Chayil, Evening & Day Kiddush',
      group: 'daily',
    },
    {
      id: 'hadlakatneirot',
      label: ui.navHadlakatNeirot,
      hebrewLabel: 'הַדְלָקַת נֵרוֹת',
      description: 'Shabbat, Yom Tov, High Holidays & Yehi Ratzon',
      group: 'daily',
    },
    {
      id: 'birkathamazon',
      label: ui.navBencher,
      hebrewLabel: 'בִּרְכַּת הַמָּזוֹן וְעַל הַמִּחְיָה',
      description: 'Full Bencher, Zimun, Retzeh, Ya’aleh V’Yavo & Al HaMichyah',
      group: 'daily',
    },
    {
      id: 'havdalah',
      label: ui.navHavdalah,
      hebrewLabel: 'סֵדֶר הַבְדָּלָה',
      description: 'Wine, Besamim, Flame, Havdalah, Eliyahu & HaMavdil',
      group: 'daily',
    },
    {
      id: 'kaddish',
      label: ui.navKaddish,
      hebrewLabel: 'סֵדֶר הַקַּדִּישִׁים',
      description: 'Color-coded Chatzi, Yatom, D’Rabanan, Shalem & Burial/Siyum',
      group: 'daily',
    },
    {
      id: 'misheberach',
      label: ui.navMiSheberach,
      hebrewLabel: 'מִי שֶׁבֵּרַךְ לַחוֹלִים',
      description: 'Healing prayers for men, women & plural groups',
      group: 'lifecycle',
    },
    {
      id: 'britmilah',
      label: ui.navBritMilah,
      hebrewLabel: 'סֵדֶר בְּרִית מִילָה',
      description: 'Circumcision ceremony, baby naming & Mi Sheberach',
      group: 'lifecycle',
    },
    {
      id: 'chuppah',
      label: ui.navChuppah,
      hebrewLabel: 'סֵדֶר חֻפָּה וְקִדּוּשִׁין',
      description: 'Mi Adir, Erusin, Sheva Brachot & Breaking the Glass',
      group: 'lifecycle',
    },
    {
      id: 'kid_friendly',
      label: ui.navKidFriendly,
      hebrewLabel: 'כַּרְטִיס לִילָדִים',
      description: 'Early reader morning blessings & Shema card',
      group: 'daily',
    },
  ];

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];
  const dailyItems = items.filter((i) => i.group === 'daily');
  const lifecycleItems = items.filter((i) => i.group === 'lifecycle');

  const renderGroup = (title: string, groupItems: ModuleItem[]) => (
    <div className="py-1.5">
      <div className="px-3.5 pb-1 text-[10.5px] font-semibold tracking-wider text-stone-400 uppercase">
        {title}
      </div>
      <div className="space-y-0.5 px-1.5">
        {groupItems.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => {
                onSelect(item.id);
                setOpen(false);
              }}
              className={`flex w-full items-start justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${
                isSelected
                  ? 'bg-stone-900 text-stone-50'
                  : 'text-stone-800 hover:bg-stone-100 hover:text-stone-950'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-xs font-semibold">{item.label}</span>
                  <span
                    dir="rtl"
                    className={`shrink-0 text-xs ${
                      isSelected ? 'text-stone-300' : 'text-stone-500'
                    }`}
                    style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                  >
                    {item.hebrewLabel}
                  </span>
                </div>
                <div
                  className={`mt-0.5 truncate text-[11px] ${
                    isSelected ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  {item.description}
                </div>
              </div>
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                {isSelected && <Check className="h-3.5 w-3.5" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
          open
            ? 'border-stone-900 bg-stone-900 text-stone-50'
            : 'border-stone-300/90 bg-white text-stone-900 hover:border-stone-400 hover:bg-stone-50'
        }`}
      >
        <span className="text-xs font-normal opacity-70 hidden sm:inline">{ui.navModules}:</span>
        <span className="max-w-[160px] truncate font-semibold">{activeItem.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 z-50 mt-2 w-[320px] sm:w-[360px] rounded-xl border border-stone-200/95 bg-[#FBF9F5] shadow-xl ring-1 ring-black/5 divide-y divide-stone-200/80"
        >
          {renderGroup('Daily, Torah & Shabbat', dailyItems)}
          {renderGroup('Lifecycle & Ceremonies', lifecycleItems)}
        </div>
      )}
    </div>
  );
};
