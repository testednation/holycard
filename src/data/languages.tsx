import React from 'react';

export type AppLanguage = 'en' | 'es' | 'fr' | 'ru' | 'de' | 'pt' | 'he';
export type TranslationLanguage = 'en' | 'es' | 'fr' | 'ru' | 'de' | 'pt';
export type TransliterationStyle = 'sephardi' | 'ashkenazi' | 'cyrillic';

export interface LanguageOption {
  code: AppLanguage;
  shortCode: string;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
  isTranslationLang: boolean;
}

export const APP_LANGUAGES: LanguageOption[] = [
  { code: 'en', shortCode: 'EN', name: 'English', nativeName: 'English', dir: 'ltr', isTranslationLang: true },
  { code: 'es', shortCode: 'ES', name: 'Spanish', nativeName: 'Español', dir: 'ltr', isTranslationLang: true },
  { code: 'fr', shortCode: 'FR', name: 'French', nativeName: 'Français', dir: 'ltr', isTranslationLang: true },
  { code: 'ru', shortCode: 'RU', name: 'Russian', nativeName: 'Русский', dir: 'ltr', isTranslationLang: true },
  { code: 'de', shortCode: 'DE', name: 'German', nativeName: 'Deutsch', dir: 'ltr', isTranslationLang: true },
  { code: 'pt', shortCode: 'PT', name: 'Portuguese', nativeName: 'Português', dir: 'ltr', isTranslationLang: true },
  { code: 'he', shortCode: 'HE', name: 'Hebrew', nativeName: 'עברית', dir: 'rtl', isTranslationLang: false },
];

export const TRANSLATION_LANGUAGES: LanguageOption[] = APP_LANGUAGES.filter(
  (l) => l.isTranslationLang
);

export function getLanguageOption(code: AppLanguage): LanguageOption {
  return APP_LANGUAGES.find((l) => l.code === code) ?? APP_LANGUAGES[0];
}

export function FlagIcon({
  lang,
  className = 'h-3.5 w-5 rounded-[2px] border border-stone-300/70 shrink-0',
}: {
  lang: AppLanguage;
  className?: string;
}) {
  switch (lang) {
    case 'en':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="0" width="24" height="1.35" fill="#B22234" />
          <rect y="2.65" width="24" height="1.35" fill="#B22234" />
          <rect y="5.3" width="24" height="1.35" fill="#B22234" />
          <rect y="7.95" width="24" height="1.35" fill="#B22234" />
          <rect y="10.6" width="24" height="1.35" fill="#B22234" />
          <rect y="13.25" width="24" height="1.4" fill="#B22234" />
          <rect y="14.65" width="24" height="1.35" fill="#B22234" />
          <rect width="10.5" height="9.2" fill="#3C3B6E" />
          <circle cx="2.2" cy="2" r="0.6" fill="#FFF" />
          <circle cx="5.2" cy="2" r="0.6" fill="#FFF" />
          <circle cx="8.2" cy="2" r="0.6" fill="#FFF" />
          <circle cx="3.7" cy="4.4" r="0.6" fill="#FFF" />
          <circle cx="6.7" cy="4.4" r="0.6" fill="#FFF" />
          <circle cx="2.2" cy="6.8" r="0.6" fill="#FFF" />
          <circle cx="5.2" cy="6.8" r="0.6" fill="#FFF" />
          <circle cx="8.2" cy="6.8" r="0.6" fill="#FFF" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect x="5" y="6.2" width="2.4" height="3.4" rx="0.4" fill="#AA151B" opacity="0.85" />
        </svg>
      );
    case 'fr':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.33" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#0039A6" />
          <rect y="10.67" width="24" height="5.33" fill="#D52B1E" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.33" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case 'pt':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="9.5" height="16" fill="#006600" />
          <rect x="9.5" width="14.5" height="16" fill="#FF0000" />
          <circle cx="9.5" cy="8" r="3" fill="#FFCC00" />
          <circle cx="9.5" cy="8" r="1.8" fill="#003399" />
        </svg>
      );
    case 'he':
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect y="1.6" width="24" height="2.2" fill="#0038B8" />
          <rect y="12.2" width="24" height="2.2" fill="#0038B8" />
          <polygon
            points="12,5 14.5,9.5 9.5,9.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="0.85"
          />
          <polygon
            points="12,11 14.5,6.5 9.5,6.5"
            fill="none"
            stroke="#0038B8"
            strokeWidth="0.85"
          />
        </svg>
      );
  }
}

export interface UiStrings {
  navBracha: string;
  navAliyah: string;
  navKiddush: string;
  navHadlakatNeirot: string;
  navBencher: string;
  navHavdalah: string;
  navKaddish: string;
  navMiSheberach: string;
  navBritMilah: string;
  navChuppah: string;
  navModules: string;
  navKidFriendly: string;
  navReset: string;
  printSingle: string;
  printDouble: string;
  onePage: string;
  twoPages: string;
  portrait: string;
  landscape: string;
  autoFit: string;
  autoFitBoth: string;
  fitting: string;
  preview: string;
  exitPreview: string;
  customize: string;
  done: string;
  tabLiturgy: string;
  tabFonts: string;
  tabLayout: string;
  tabPaper: string;
  tabDesign: string;
  tabSaved: string;
  fitsOnePage: string;
  fitsTwoPages: string;
  overflowsOne: string;
  overflowsSide: string;
  transliteration: string;
  translationsHeading: string;
  headerLangMenuTitle: string;
  headerApplyToCard: string;
}

export const UI_STRINGS: Record<AppLanguage, UiStrings> = {
  en: {
    navBracha: 'Bracha & Shema',
    navAliyah: 'Aliyah & HaGomel',
    navKiddush: 'Shabbat Kiddush',
    navHadlakatNeirot: 'Candle Lighting',
    navBencher: 'Birkat HaMazon',
    navHavdalah: 'Havdalah',
    navKaddish: 'Kaddish Guide',
    navMiSheberach: 'Mi Sheberach',
    navBritMilah: 'Brit Milah',
    navChuppah: 'Chuppah Wedding',
    navModules: 'Card Module',
    navKidFriendly: 'Kid-Friendly',
    navReset: 'Reset',
    printSingle: 'Print / Save PDF',
    printDouble: 'Print 2 Pages / PDF',
    onePage: '1 Page',
    twoPages: '2 Pages',
    portrait: 'Portrait',
    landscape: 'Landscape',
    autoFit: 'Auto-Fit',
    autoFitBoth: 'Auto-Fit Both',
    fitting: 'Fitting…',
    preview: 'Preview',
    exitPreview: 'Exit Preview',
    customize: 'Customize',
    done: 'Done',
    tabLiturgy: 'Liturgy',
    tabFonts: 'Fonts',
    tabLayout: 'Layout',
    tabPaper: 'Paper',
    tabDesign: 'Design',
    tabSaved: 'Saved',
    fitsOnePage: 'Fits 1 Letter Page',
    fitsTwoPages: 'Fits 2 Duplex Pages',
    overflowsOne: 'Text overflows 1 page',
    overflowsSide: 'Side overflows sheet',
    transliteration: 'Transliteration',
    translationsHeading: 'Languages & Transliteration',
    headerLangMenuTitle: 'Interface & Card Language',
    headerApplyToCard: 'Show selected language on cards',
  },
  es: {
    navBracha: 'Brajá y Shemá',
    navAliyah: 'Aliyá y HaGomel',
    navKiddush: 'Kidush de Shabat',
    navHadlakatNeirot: 'Encendido de Velas',
    navBencher: 'Birkat HaMazón',
    navHavdalah: 'Havdalá',
    navKaddish: 'Guía de Kadish',
    navMiSheberach: 'Mi Sheberaj',
    navBritMilah: 'Brit Milá',
    navChuppah: 'Boda / Jupá',
    navModules: 'Módulo',
    navKidFriendly: 'Niños',
    navReset: 'Restablecer',
    printSingle: 'Imprimir / PDF',
    printDouble: 'Imprimir 2 Págs / PDF',
    onePage: '1 Página',
    twoPages: '2 Páginas',
    portrait: 'Vertical',
    landscape: 'Horizontal',
    autoFit: 'Autoajustar',
    autoFitBoth: 'Ajustar Ambas',
    fitting: 'Ajustando…',
    preview: 'Vista Previa',
    exitPreview: 'Salir',
    customize: 'Personalizar',
    done: 'Listo',
    tabLiturgy: 'Liturgia',
    tabFonts: 'Fuentes',
    tabLayout: 'Diseño',
    tabPaper: 'Papel',
    tabDesign: 'Estilo',
    tabSaved: 'Guardados',
    fitsOnePage: 'Cabe en 1 Página',
    fitsTwoPages: 'Cabe en 2 Páginas',
    overflowsOne: 'El texto excede 1 pág.',
    overflowsSide: 'Un lado excede la hoja',
    transliteration: 'Transliteración',
    translationsHeading: 'Idiomas y Transliteración',
    headerLangMenuTitle: 'Idioma de la App y Tarjeta',
    headerApplyToCard: 'Mostrar idioma en las tarjetas',
  },
  fr: {
    navBracha: 'Brakha & Chéma',
    navAliyah: 'Aliya & HaGomel',
    navKiddush: 'Kiddouch Chabbat',
    navHadlakatNeirot: 'Allumage des Bougies',
    navBencher: 'Birkat HaMazon',
    navHavdalah: 'Havdala',
    navKaddish: 'Guide du Kaddich',
    navMiSheberach: 'Mi Chébérakh',
    navBritMilah: 'Brit Mila',
    navChuppah: 'Mariage / Houppa',
    navModules: 'Module',
    navKidFriendly: 'Enfants',
    navReset: 'Réinitialiser',
    printSingle: 'Imprimer / PDF',
    printDouble: 'Imprimer 2 Pages / PDF',
    onePage: '1 Page',
    twoPages: '2 Pages',
    portrait: 'Portrait',
    landscape: 'Paysage',
    autoFit: 'Ajuster',
    autoFitBoth: 'Ajuster les 2',
    fitting: 'Ajustement…',
    preview: 'Aperçu',
    exitPreview: 'Quitter',
    customize: 'Personnaliser',
    done: 'Terminé',
    tabLiturgy: 'Liturgie',
    tabFonts: 'Polices',
    tabLayout: 'Mise en page',
    tabPaper: 'Papier',
    tabDesign: 'Style',
    tabSaved: 'Favoris',
    fitsOnePage: 'Tient sur 1 page',
    fitsTwoPages: 'Tient sur 2 pages',
    overflowsOne: 'Le texte dépasse 1 page',
    overflowsSide: 'Une face dépasse',
    transliteration: 'Phonétique',
    translationsHeading: 'Langues & Phonétique',
    headerLangMenuTitle: 'Langue de l’interface et carte',
    headerApplyToCard: 'Afficher cette langue sur les cartes',
  },
  ru: {
    navBracha: 'Брахот и Шма',
    navAliyah: 'Алия и А-Гомель',
    navKiddush: 'Кидуш Шаббат',
    navHadlakatNeirot: 'Зажигание свечей',
    navBencher: 'Биркат а-Мазон',
    navHavdalah: 'Авдала',
    navKaddish: 'Кадиш (Гид)',
    navMiSheberach: 'Ми Шеберах',
    navBritMilah: 'Брит Мила',
    navChuppah: 'Хупа / Свадьба',
    navModules: 'Раздел',
    navKidFriendly: 'Детский',
    navReset: 'Сброс',
    printSingle: 'Печать / PDF',
    printDouble: 'Печать 2 стр. / PDF',
    onePage: '1 стр.',
    twoPages: '2 стр.',
    portrait: 'Книжная',
    landscape: 'Альбомная',
    autoFit: 'Автоподбор',
    autoFitBoth: 'Подобрать обе',
    fitting: 'Подбор…',
    preview: 'Просмотр',
    exitPreview: 'Выход',
    customize: 'Настройки',
    done: 'Готово',
    tabLiturgy: 'Тексты',
    tabFonts: 'Шрифты',
    tabLayout: 'Макет',
    tabPaper: 'Бумага',
    tabDesign: 'Стиль',
    tabSaved: 'Сохр.',
    fitsOnePage: 'Вмещается на 1 стр.',
    fitsTwoPages: 'Вмещается на 2 стр.',
    overflowsOne: 'Текст выходит за 1 стр.',
    overflowsSide: 'Сторона выходит за лист',
    transliteration: 'Транслитерация',
    translationsHeading: 'Языки и транслитерация',
    headerLangMenuTitle: 'Язык интерфейса и карт',
    headerApplyToCard: 'Показывать язык на картах',
  },
  de: {
    navBracha: 'Bracha & Schma',
    navAliyah: 'Alija & HaGomel',
    navKiddush: 'Schabbat Kiddusch',
    navHadlakatNeirot: 'Kerzenzünden',
    navBencher: 'Birkat HaMason',
    navHavdalah: 'Hawdala',
    navKaddish: 'Kaddisch-Führer',
    navMiSheberach: 'Mi Scheberach',
    navBritMilah: 'Brit Mila',
    navChuppah: 'Chuppa / Hochzeit',
    navModules: 'Modul',
    navKidFriendly: 'Kinder',
    navReset: 'Zurücksetzen',
    printSingle: 'Drucken / PDF',
    printDouble: '2 Seiten / PDF',
    onePage: '1 Seite',
    twoPages: '2 Seiten',
    portrait: 'Hochformat',
    landscape: 'Querformat',
    autoFit: 'Anpassen',
    autoFitBoth: 'Beide anpassen',
    fitting: 'Anpassen…',
    preview: 'Vorschau',
    exitPreview: 'Schließen',
    customize: 'Anpassen',
    done: 'Fertig',
    tabLiturgy: 'Liturgie',
    tabFonts: 'Schrift',
    tabLayout: 'Layout',
    tabPaper: 'Papier',
    tabDesign: 'Design',
    tabSaved: 'Gespeichert',
    fitsOnePage: 'Passt auf 1 Seite',
    fitsTwoPages: 'Passt auf 2 Seiten',
    overflowsOne: 'Text überschreitet 1 Seite',
    overflowsSide: 'Seite läuft über',
    transliteration: 'Transliteration',
    translationsHeading: 'Sprachen & Transliteration',
    headerLangMenuTitle: 'App- & Kartensprache',
    headerApplyToCard: 'Gewählte Sprache auf Karten zeigen',
  },
  pt: {
    navBracha: 'Berachá e Shemá',
    navAliyah: 'Aliyá e HaGomel',
    navKiddush: 'Kidush de Shabat',
    navHadlakatNeirot: 'Acendimento de Velas',
    navBencher: 'Birkat HaMazon',
    navHavdalah: 'Havdalá',
    navKaddish: 'Guia de Kadish',
    navMiSheberach: 'Mi Sheberach',
    navBritMilah: 'Brit Milá',
    navChuppah: 'Casamento / Chupá',
    navModules: 'Módulo',
    navKidFriendly: 'Infantil',
    navReset: 'Redefinir',
    printSingle: 'Imprimir / PDF',
    printDouble: 'Imprimir 2 Págs / PDF',
    onePage: '1 Página',
    twoPages: '2 Páginas',
    portrait: 'Retrato',
    landscape: 'Paisagem',
    autoFit: 'Autoajustar',
    autoFitBoth: 'Ajustar Ambas',
    fitting: 'Ajustando…',
    preview: 'Prévia',
    exitPreview: 'Sair',
    customize: 'Personalizar',
    done: 'Concluir',
    tabLiturgy: 'Liturgia',
    tabFonts: 'Fontes',
    tabLayout: 'Layout',
    tabPaper: 'Papel',
    tabDesign: 'Estilo',
    tabSaved: 'Salvos',
    fitsOnePage: 'Cabe em 1 Página',
    fitsTwoPages: 'Cabe em 2 Páginas',
    overflowsOne: 'Texto excede 1 página',
    overflowsSide: 'Um lado excede a folha',
    transliteration: 'Transliteração',
    translationsHeading: 'Idiomas e Transliteração',
    headerLangMenuTitle: 'Idioma do App e Cartão',
    headerApplyToCard: 'Exibir idioma nos cartões',
  },
  he: {
    navBracha: 'ברכות ושמע',
    navAliyah: 'עלייה והגומל',
    navKiddush: 'קידוש לשבת',
    navHadlakatNeirot: 'הדלקת נרות',
    navBencher: 'ברכת המזון',
    navHavdalah: 'הבדלה',
    navKaddish: 'סדר הקדישים',
    navMiSheberach: 'מי שברך',
    navBritMilah: 'ברית מילה',
    navChuppah: 'חופה וקידושין',
    navModules: 'כרטיס',
    navKidFriendly: 'לילדים',
    navReset: 'איפוס',
    printSingle: 'הדפסה / PDF',
    printDouble: 'הדפסה 2 עמ׳ / PDF',
    onePage: 'עמוד 1',
    twoPages: '2 עמודים',
    portrait: 'לאורך',
    landscape: 'לרוחב',
    autoFit: 'התאמה אוט׳',
    autoFitBoth: 'התאם 2 צדדים',
    fitting: 'מתאים…',
    preview: 'תצוגה',
    exitPreview: 'יציאה',
    customize: 'עיצוב',
    done: 'סיום',
    tabLiturgy: 'נוסח',
    tabFonts: 'גופנים',
    tabLayout: 'פריסה',
    tabPaper: 'נייר',
    tabDesign: 'עיצוב',
    tabSaved: 'שמורים',
    fitsOnePage: 'מתאים לעמוד 1',
    fitsTwoPages: 'מתאים ל-2 עמודים',
    overflowsOne: 'הטקסט חורג מעמוד 1',
    overflowsSide: 'צד אחד חורג מהדף',
    transliteration: 'תעתיק פונטי',
    translationsHeading: 'שפות ותעתיק',
    headerLangMenuTitle: 'שפת ממשק וכרטיס',
    headerApplyToCard: 'הצג שפה נבחרת בכרטיס',
  },
};
