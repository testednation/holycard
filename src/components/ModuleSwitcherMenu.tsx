import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { AppLanguage, UI_STRINGS } from '../data/languages';
import { ExtraModuleCategory, ExtraModuleId } from '../modules/liturgy/types';
import { EXTRA_LITURGICAL_MODULES } from '../modules/liturgy/registry';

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
  | 'kid_friendly'
  | ExtraModuleId;

type MenuGroupId = 'home' | 'shul' | 'lifecycle' | 'holidays';

interface ModuleItem {
  id: ModuleSelectionId;
  label: string;
  hebrewLabel: string;
  description: string;
  group: MenuGroupId;
  searchText?: string;
}

const GROUP_LABELS: Record<MenuGroupId, Record<AppLanguage, string>> = {
  home: {
    en: 'Home & Everyday',
    es: 'Hogar y Diario',
    fr: 'Maison & Quotidien',
    ru: 'Дом и каждый день',
    de: 'Haus & Alltag',
    pt: 'Casa e Dia a Dia',
    he: 'בית ויומיום',
  },
  shul: {
    en: 'Shabbat, Shul Bimah & Amud',
    es: 'Shabat, Bimá y Sinagoga',
    fr: 'Chabbat, Bima & Synagogue',
    ru: 'Шаббат, Бима и Синагога',
    de: 'Schabbat, Bima & Synagoge',
    pt: 'Shabat, Bimá e Sinagoga',
    he: 'שבת, בימה ועמוד',
  },
  lifecycle: {
    en: 'Lifecycle & Milestones',
    es: 'Ciclo de Vida y Ceremonias',
    fr: 'Cycle de Vie & Cérémonies',
    ru: 'Жизненный цикл и обряды',
    de: 'Lebenszyklus & Zeremonien',
    pt: 'Ciclo de Vida e Cerimônias',
    he: 'מעגל החיים ושמחות',
  },
  holidays: {
    en: 'Holidays & Seasonal',
    es: 'Festividades y Temporada',
    fr: 'Fêtes & Saisons',
    ru: 'Праздники и сезоны',
    de: 'Feiertage & Jahreskreis',
    pt: 'Festas e Sazonais',
    he: 'חגים ומועדים',
  },
};

const SEARCH_PLACEHOLDER: Record<AppLanguage, string> = {
  en: 'Search 26 prayer cards…',
  es: 'Buscar entre 26 tarjetas…',
  fr: 'Rechercher parmi 26 cartes…',
  ru: 'Поиск среди 26 карточек…',
  de: '26 Gebetskarten durchsuchen…',
  pt: 'Buscar entre 26 cartões…',
  he: 'חיפוש בין 26 כרטיסים…',
};

function mapExtraCategory(cat: ExtraModuleCategory): MenuGroupId {
  return cat === 'holiday' ? 'holidays' : cat;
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
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const ui = UI_STRINGS[uiLang];

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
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

  const items: ModuleItem[] = useMemo(() => {
    const coreItems: ModuleItem[] = [
      {
        id: 'bracha',
        label: ui.navBracha,
        hebrewLabel: 'בִּרְכוֹת הַשַּׁחַר וּשְׁמַע',
        description: 'Morning blessings, Birkot HaTorah & Kriat Shema',
        group: 'home',
      },
      {
        id: 'birkathamazon',
        label: ui.navBencher,
        hebrewLabel: 'בִּרְכַּת הַמָּזוֹן וְעַל הַמִּחְיָה',
        description: 'Full Bencher, Zimun, Retzeh, Ya’aleh V’Yavo & Al HaMichyah',
        group: 'home',
      },
      {
        id: 'kid_friendly',
        label: ui.navKidFriendly,
        hebrewLabel: 'כַּרְטִיס לִילָדִים',
        description: 'Early reader morning blessings & Shema card',
        group: 'home',
      },
      {
        id: 'kiddush',
        label: ui.navKiddush,
        hebrewLabel: 'קִדּוּשׁ שַׁבָּת וְיוֹם טוֹב',
        description: 'Shalom Aleichem, Eshet Chayil, Evening & Day Kiddush',
        group: 'shul',
      },
      {
        id: 'hadlakatneirot',
        label: ui.navHadlakatNeirot,
        hebrewLabel: 'הַדְלָקַת נֵרוֹת',
        description: 'Shabbat, Yom Tov, High Holidays & Yehi Ratzon',
        group: 'shul',
      },
      {
        id: 'havdalah',
        label: ui.navHavdalah,
        hebrewLabel: 'סֵדֶר הַבְדָּלָה',
        description: 'Wine, Besamim, Flame, Havdalah, Eliyahu & HaMavdil',
        group: 'shul',
      },
      {
        id: 'aliyah',
        label: ui.navAliyah,
        hebrewLabel: 'עֲלִיָּה לַתּוֹרָה וְהַגּוֹמֵל',
        description: 'Torah Aliyah blessings & Birkat HaGomel',
        group: 'shul',
      },
      {
        id: 'kaddish',
        label: ui.navKaddish,
        hebrewLabel: 'סֵדֶר הַקַּדִּישִׁים',
        description: 'Color-coded Chatzi, Yatom, D’Rabanan, Shalem & Burial/Siyum',
        group: 'shul',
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
    ];

    const extraItems: ModuleItem[] = EXTRA_LITURGICAL_MODULES.map((mod) => ({
      id: mod.id,
      label: mod.navName[uiLang] || mod.navName.en,
      hebrewLabel: mod.hebrewName,
      description: mod.menuDescription,
      group: mapExtraCategory(mod.category),
      searchText: [
        mod.id,
        mod.navName.en,
        mod.navName.es,
        mod.navName.fr,
        mod.navName.ru,
        mod.navName.de,
        mod.navName.pt,
        mod.navName.he,
        mod.hebrewName,
        mod.menuDescription,
      ]
        .join(' ')
        .toLowerCase(),
    }));

    return [...coreItems, ...extraItems];
  }, [ui, uiLang]);

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.hebrewLabel.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        (i.searchText && i.searchText.includes(q))
    );
  }, [items, query]);

  const groupOrder: MenuGroupId[] = ['home', 'shul', 'lifecycle', 'holidays'];

  const renderGroup = (groupId: MenuGroupId, groupItems: ModuleItem[]) => {
    if (groupItems.length === 0) return null;
    return (
      <div key={groupId} className="py-1.5">
        <div className="flex items-center justify-between px-3.5 pb-1">
          <span className="text-[10.5px] font-semibold tracking-wider text-stone-400 uppercase">
            {GROUP_LABELS[groupId][uiLang]}
          </span>
          <span className="text-[10px] font-medium text-stone-400">{groupItems.length}</span>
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
                className={`flex w-full items-start justify-between gap-2.5 rounded-md px-2.5 py-1.5 text-left transition-colors ${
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
                      className={`shrink-0 text-[11.5px] ${
                        isSelected ? 'text-stone-300' : 'text-stone-500'
                      }`}
                      style={{ fontFamily: "'Frank Ruhl Libre', serif" }}
                    >
                      {item.hebrewLabel}
                    </span>
                  </div>
                  <div
                    className={`mt-0.5 truncate text-[10.5px] ${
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
  };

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
        <span className="max-w-[175px] truncate font-semibold">{activeItem.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 z-50 mt-2 w-[340px] sm:w-[420px] rounded-xl border border-stone-200/95 bg-[#FBF9F5] shadow-xl ring-1 ring-black/5 overflow-hidden"
        >
          {/* Compact search input */}
          <div className="border-b border-stone-200/80 bg-white/80 p-2">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-stone-400" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={SEARCH_PLACEHOLDER[uiLang]}
                className="w-full rounded-md border border-stone-200 bg-white py-1.5 pl-8 pr-3 text-xs text-stone-800 placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="studio-scroll max-h-[72vh] overflow-y-auto divide-y divide-stone-200/80">
            {filteredItems.length > 0 ? (
              groupOrder.map((g) =>
                renderGroup(
                  g,
                  filteredItems.filter((i) => i.group === g)
                )
              )
            ) : (
              <div className="px-4 py-6 text-center text-xs text-stone-500">
                No matching prayer cards found.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

