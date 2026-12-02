import { DivineNameFormat, GenderForm, Nusach } from '../types/card';

const NAME_TOKEN = '{NAME}';

export const NUSACH_ORDER: Nusach[] = [
  'ashkenaz',
  'chabad_ari',
  'edot_hamizrach',
  'yemenite',
  'sefard',
];

export const NUSACH_META: Record<
  Nusach,
  { label: string; shortLabel: string; hebrewLabel: string; subtitle: string; note: string }
> = {
  ashkenaz: {
    label: 'Ashkenaz',
    shortLabel: 'Ashkenaz',
    hebrewLabel: 'נֻסַּח אַשְׁכְּנַז',
    subtitle: 'Classic Ashkenazi Rite',
    note: 'La’asok B’divrei Torah, V’ha’arev Na (U’vfi Amcha), HaNoten LaYaef Koach, and Ashkenazi order.',
  },
  sefard: {
    label: 'Sefard',
    shortLabel: 'Sefard',
    hebrewLabel: 'נֻסַּח סְפָרַד',
    subtitle: 'Hasidic / Polish Sefard Rite',
    note: 'La’asok B’divrei Torah, V’tze’etza’ei Tze’etza’einu, HaMechin before SheAsah Li Kol Tzorki, and Sefard Yehi Ratzon.',
  },
  chabad_ari: {
    label: 'Chabad / Nusach Ari',
    shortLabel: 'Chabad',
    hebrewLabel: 'נֻסַּח הָאֲרִיזַ״ל',
    subtitle: 'Tehillat Hashem · Alter Rebbe',
    note: 'Al Divrei Torah, U’vfifiyot Amcha, full Yehi Ratzon, and Tehillat Hashem blessing order.',
  },
  edot_hamizrach: {
    label: 'Sephardi (Edot HaMizrach)',
    shortLabel: 'Sephardi',
    hebrewLabel: 'עֵדוֹת הַמִּזְרָח',
    subtitle: 'Sephardic & Mizrahi Rite',
    note: 'Al Divrei Torah, U’vfifiyot Amcha, Asher Hechin Mitz’adei Gaver, HaMa’avir Chevlei Shenah, omits HaNoten LaYaef Koach.',
  },
  yemenite: {
    label: 'Yemenite (Baladi)',
    shortLabel: 'Yemenite',
    hebrewLabel: 'נֻסַּח תֵּימָן (בַּלָדִי)',
    subtitle: 'Tiklal Baladi · Rambam Rite',
    note: 'Al Divrei Torah, Ha’arev Na (without vav), Kol Beit Yisrael, and authentic Rambam / Tiklal morning order.',
  },
};

export const HEBREW_NUMERALS = [
  'א׳',
  'ב׳',
  'ג׳',
  'ד׳',
  'ה׳',
  'ו׳',
  'ז׳',
  'ח׳',
  'ט׳',
  'י׳',
  'י״א',
  'י״ב',
  'י״ג',
  'י״ד',
  'ט״ו',
  'ט״ז',
];

export function stripNikud(text: string): string {
  return text.replace(/[\u0591-\u05C7]/g, '');
}

export function formatLiturgicalText(
  raw: string,
  divineName: DivineNameFormat,
  showNikud: boolean
): string {
  const nameReplacement =
    divineName === 'heh' ? 'ה׳' : showNikud ? 'יְיָ' : 'יי';

  const withName = raw.split(NAME_TOKEN).join(nameReplacement);
  return showNikud ? withName : stripNikud(withName);
}

export interface PrayerItem {
  id: string;
  hebrewTitle: string;
  englishTitle: string;
  hebrewText: string;
  englishText: string;
  isSmallNote?: boolean;
}

export function getOpeningPrayers(
  nusach: Nusach,
  gender: GenderForm
): Record<'modehAni' | 'netilatYadayim' | 'asherYatzar' | 'elohaiNeshamah' | 'birkotHaTorah', PrayerItem> {
  const modehWord = gender === 'feminine' ? 'מוֹדָה' : 'מוֹדֶה';

  const modehAni: PrayerItem = {
    id: 'modeh_ani',
    hebrewTitle: gender === 'feminine' ? 'מוֹדָה אֲנִי' : 'מוֹדֶה אֲנִי',
    englishTitle: gender === 'feminine' ? 'Modah Ani' : 'Modeh Ani',
    hebrewText:
      nusach === 'edot_hamizrach'
        ? `${modehWord} אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה, רַבָּה אֱמוּנָתֶךָ.`
        : `${modehWord} אֲנִי לְפָנֶיךָ מֶלֶךְ חַי וְקַיָּם, שֶׁהֶחֱזַרְתָּ בִּי נִשְׁמָתִי בְּחֶמְלָה, רַבָּה אֱמוּנָתֶךָ.`,
    englishText:
      'I offer thanks before You, living and eternal King, for You have mercifully restored my soul within me; great is Your faithfulness.',
  };

  const netilatYadayim: PrayerItem = {
    id: 'netilat_yadayim',
    hebrewTitle: 'עַל נְטִילַת יָדַיִם',
    englishTitle: 'Washing of the Hands',
    hebrewText: `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם.`,
    englishText:
      'Blessed are You, Lord our God, King of the universe, who has sanctified us with His commandments and commanded us concerning the washing of the hands.',
  };

  const asherYatzarText =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה ${NAME_TOKEN}, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.`
      : nusach === 'sefard' || nusach === 'chabad_ari'
      ? `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִפָּתֵחַ אֶחָד מֵהֶם אוֹ יִסָּתֵם אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם וְלַעֲמוֹד לְפָנֶיךָ אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה ${NAME_TOKEN}, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.`
      : `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִפָּתֵחַ אֶחָד מֵהֶם אוֹ יִסָּתֵם אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם וְלַעֲמוֹד לְפָנֶיךָ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.`;

  const asherYatzar: PrayerItem = {
    id: 'asher_yatzar',
    hebrewTitle: 'אֲשֶׁר יָצַר',
    englishTitle: 'Asher Yatzar',
    hebrewText: asherYatzarText,
    englishText:
      'Blessed are You, Lord our God, King of the universe, who formed man with wisdom and created within him many openings and cavities. It is revealed and known before the Throne of Your Glory that if one of them were to open or become blocked, it would be impossible to exist and stand before You. Blessed are You, Lord, who heals all flesh and performs wonders.',
  };

  const elohaiNeshamahText =
    nusach === 'yemenite'
      ? `אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה הִיא. אַתָּה בְרָאתָהּ, אַתָּה יְצַרְתָּהּ, אַתָּה נְפַחְתָּהּ בִּי, וְאַתָּה מְשַׁמְּרָהּ בְּקִרְבִּי, וְאַתָּה עָתִיד לִטְּלָהּ מִמֶּנִּי וּלְהַחֲזִירָהּ בִּי לֶעָתִיד לָבוֹא. כָּל זְמַן שֶׁהַנְּשָׁמָה בְּקִרְבִּי, ${modehWord} אֲנִי לְפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁאַתָּה הוּא רִבּוֹן כָּל הַמַּעֲשִׂים, אֲדוֹן כָּל הַנְּשָׁמוֹת. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמַּחֲזִיר נְשָׁמוֹת לִפְגָרִים מֵתִים.`
      : nusach === 'edot_hamizrach'
      ? `אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה, אַתָּה בְרָאתָהּ, אַתָּה יְצַרְתָּהּ, אַתָּה נְפַחְתָּהּ בִּי, וְאַתָּה מְשַׁמְּרָהּ בְּקִרְבִּי, וְאַתָּה עָתִיד לִטְּלָהּ מִמֶּנִּי וּלְהַחֲזִירָהּ בִּי לֶעָתִיד לָבוֹא. כָּל זְמַן שֶׁהַנְּשָׁמָה בְּקִרְבִּי, ${modehWord} אֲנִי לְפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁאַתָּה הוּא רִבּוֹן כָּל הַמַּעֲשִׂים, מוֹשֵׁל בְּכָל הַבְּרִיּוֹת, אֲדוֹן כָּל הַנְּשָׁמוֹת. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמַּחֲזִיר נְשָׁמוֹת לִפְגָרִים מֵתִים.`
      : `אֱלֹהַי, נְשָׁמָה שֶׁנָּתַתָּ בִּי טְהוֹרָה הִיא. אַתָּה בְרָאתָהּ, אַתָּה יְצַרְתָּהּ, אַתָּה נְפַחְתָּהּ בִּי, וְאַתָּה מְשַׁמְּרָהּ בְּקִרְבִּי, וְאַתָּה עָתִיד לִטְּלָהּ מִמֶּנִּי וּלְהַחֲזִירָהּ בִּי לֶעָתִיד לָבוֹא. כָּל זְמַן שֶׁהַנְּשָׁמָה בְּקִרְבִּי, ${modehWord} אֲנִי לְפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, רִבּוֹן כָּל הַמַּעֲשִׂים, אֲדוֹן כָּל הַנְּשָׁמוֹת. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמַּחֲזִיר נְשָׁמוֹת לִפְגָרִים מֵתִים.`;

  const elohaiNeshamah: PrayerItem = {
    id: 'elohai_neshamah',
    hebrewTitle: 'אֱלֹהַי נְשָׁמָה',
    englishTitle: 'Elohai Neshamah',
    hebrewText: elohaiNeshamahText,
    englishText:
      'My God, the soul You placed within me is pure. You created it, You fashioned it, You breathed it into me, and You safeguard it within me. As long as the soul is within me, I give thanks before You, Lord my God and God of my ancestors, Master of all works, Lord of all souls. Blessed are You, Lord, who restores souls to lifeless bodies.',
  };

  const torahBlessingsList = getBirkotHaTorahBlessings(nusach);
  const birkotHaTorah: PrayerItem = {
    id: 'birkot_hatorah',
    hebrewTitle: 'בִּרְכוֹת הַתּוֹרָה',
    englishTitle: 'Blessings of the Torah',
    hebrewText: torahBlessingsList.map((b) => b.hebrewText).join(' '),
    englishText: torahBlessingsList.map((b) => b.englishText).join(' '),
  };

  return {
    modehAni,
    netilatYadayim,
    asherYatzar,
    elohaiNeshamah,
    birkotHaTorah,
  };
}

export interface BirkotHaTorahBlessing {
  id: 'first_mitzvah' | 'second_haarev' | 'third_asher_bachar';
  hebrewTitle: string;
  englishTitle: string;
  hebrewText: string;
  englishText: string;
}

export function getBirkotHaTorahBlessings(nusach: Nusach): BirkotHaTorahBlessing[] {
  const firstBlessing: BirkotHaTorahBlessing =
    nusach === 'ashkenaz' || nusach === 'sefard'
      ? {
          id: 'first_mitzvah',
          hebrewTitle: 'בְּרָכָה רִאשׁוֹנָה · לַעֲסֹק בְּדִבְרֵי תוֹרָה',
          englishTitle: 'First Blessing · Engrossing in Torah',
          hebrewText: `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לַעֲסֹק בְּדִבְרֵי תוֹרָה.`,
          englishText:
            'Blessed are You, Lord our God, King of the universe, who has sanctified us with His commandments and commanded us to engross ourselves in the words of Torah.',
        }
      : {
          id: 'first_mitzvah',
          hebrewTitle: 'בְּרָכָה רִאשׁוֹנָה · עַל דִּבְרֵי תוֹרָה',
          englishTitle: 'First Blessing · Words of Torah',
          hebrewText: `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל דִּבְרֵי תוֹרָה.`,
          englishText:
            'Blessed are You, Lord our God, King of the universe, who has sanctified us with His commandments and commanded us concerning the words of Torah.',
        };

  const secondBlessing: BirkotHaTorahBlessing =
    nusach === 'yemenite'
      ? {
          id: 'second_haarev',
          hebrewTitle: 'בְּרָכָה שְׁנִיָּה · הַעֲרֵב נָא',
          englishTitle: 'Second Blessing · Sweeten the Torah',
          hebrewText: `הַעֲרֵב נָא ${NAME_TOKEN} אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִי עַמְּךָ כָּל בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי עַמְּךָ כָּל בֵּית יִשְׂרָאֵל כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתְךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'Please make pleasant, Lord our God, the words of Your Torah in our mouths and in the mouths of Your people, all the House of Israel; may we, our descendants, and the descendants of Your people, all the House of Israel, all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.',
        }
      : nusach === 'chabad_ari'
      ? {
          id: 'second_haarev',
          hebrewTitle: 'בְּרָכָה שְׁנִיָּה · וְהַעֲרֶב נָא',
          englishTitle: 'Second Blessing · Sweeten the Torah',
          hebrewText: `וְהַעֲרֶב נָא ${NAME_TOKEN} אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִיפִיּוֹת עַמְּךָ בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי צֶאֱצָאֵינוּ וְצֶאֱצָאֵי עַמְּךָ בֵּית יִשְׂרָאֵל כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתְךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'Please make pleasant, Lord our God, the words of Your Torah in our mouths and in the mouths of Your people the House of Israel; may we, our descendants, the descendants of our descendants, and the descendants of Your people the House of Israel all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.',
        }
      : nusach === 'edot_hamizrach'
      ? {
          id: 'second_haarev',
          hebrewTitle: 'בְּרָכָה שְׁנִיָּה · וְהַעֲרֶב נָא',
          englishTitle: 'Second Blessing · Sweeten the Torah',
          hebrewText: `וְהַעֲרֶב נָא ${NAME_TOKEN} אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִיפִיּוֹת עַמְּךָ בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי צֶאֱצָאֵינוּ כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתְךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'Please make pleasant, Lord our God, the words of Your Torah in our mouths and in the mouths of Your people the House of Israel; may we, our descendants, and the descendants of our descendants all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.',
        }
      : nusach === 'sefard'
      ? {
          id: 'second_haarev',
          hebrewTitle: 'בְּרָכָה שְׁנִיָּה · וְהַעֲרֶב נָא',
          englishTitle: 'Second Blessing · Sweeten the Torah',
          hebrewText: `וְהַעֲרֶב נָא ${NAME_TOKEN} אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִי עַמְּךָ בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי צֶאֱצָאֵינוּ וְצֶאֱצָאֵי עַמְּךָ בֵּית יִשְׂרָאֵל כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתֶךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'Please make pleasant, Lord our God, the words of Your Torah in our mouths and in the mouths of Your people the House of Israel; may we, our descendants, the descendants of our descendants, and the descendants of Your people Israel all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.',
        }
      : {
          id: 'second_haarev',
          hebrewTitle: 'בְּרָכָה שְׁנִיָּה · וְהַעֲרֶב נָא',
          englishTitle: 'Second Blessing · Sweeten the Torah',
          hebrewText: `וְהַעֲרֶב נָא ${NAME_TOKEN} אֱלֹהֵינוּ אֶת דִּבְרֵי תוֹרָתְךָ בְּפִינוּ וּבְפִי עַמְּךָ בֵּית יִשְׂרָאֵל, וְנִהְיֶה אֲנַחְנוּ וְצֶאֱצָאֵינוּ וְצֶאֱצָאֵי עַמְּךָ בֵּית יִשְׂרָאֵל כֻּלָּנוּ יוֹדְעֵי שְׁמֶךָ וְלוֹמְדֵי תוֹרָתְךָ לִשְׁמָהּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַמְלַמֵּד תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'Please make pleasant, Lord our God, the words of Your Torah in our mouths and in the mouths of Your people the House of Israel; may we, our descendants, and the descendants of Your people the House of Israel all know Your Name and study Your Torah for its own sake. Blessed are You, Lord, who teaches Torah to His people Israel.',
        };

  const thirdBlessing: BirkotHaTorahBlessing = {
    id: 'third_asher_bachar',
    hebrewTitle: 'בְּרָכָה שְׁלִישִׁית · אֲשֶׁר בָּחַר בָּנוּ',
    englishTitle: 'Third Blessing · Giver of the Torah',
    hebrewText: `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, נוֹתֵן הַתּוֹרָה.`,
    englishText:
      'Blessed are You, Lord our God, King of the universe, who chose us from all nations and gave us His Torah. Blessed are You, Lord, Giver of the Torah.',
  };

  return [firstBlessing, secondBlessing, thirdBlessing];
}

export interface AliyahCardData {
  beforeReading: {
    hebrewTitle: string;
    englishTitle: string;
    sephardiGreeting?: {
      olehHebrew: string;
      olehEnglish: string;
      congHebrew: string;
      congEnglish: string;
    };
    barchuOlehHebrew: string;
    barchuOlehEnglish: string;
    barchuCongHebrew: string;
    barchuCongEnglish: string;
    olehRepeatsBarchu: boolean;
    blessingHebrew: string;
    blessingEnglish: string;
    customNoteHebrew?: string;
    customNoteEnglish?: string;
  };
  afterReading: {
    hebrewTitle: string;
    englishTitle: string;
    blessingHebrew: string;
    blessingEnglish: string;
  };
  birkatHaGomel: {
    hebrewTitle: string;
    englishTitle: string;
    blessingHebrew: string;
    blessingEnglish: string;
    congResponseLabelHebrew: string;
    congResponseLabelEnglish: string;
    congResponseHebrew: string;
    congResponseEnglish: string;
  };
}

export function getAliyahBlessings(nusach: Nusach, gender: GenderForm): AliyahCardData {
  const isFem = gender === 'feminine';

  const sephardiGreeting =
    nusach === 'edot_hamizrach'
      ? {
          olehHebrew: `${NAME_TOKEN} עִמָּכֶם.`,
          olehEnglish: 'The Lord be with you.',
          congHebrew: `יְבָרֶכְךָ ${NAME_TOKEN}.`,
          congEnglish: 'May the Lord bless you.',
        }
      : undefined;

  const customNoteHebrew =
    nusach === 'chabad_ari'
      ? 'סוֹגְרִים אֶת סֵפֶר הַתּוֹרָה בִּשְׁעַת הַבְּרָכָה וְאוֹחֲזִים בַּעֲצֵי הַחַיִּים'
      : undefined;
  const customNoteEnglish =
    nusach === 'chabad_ari'
      ? 'Close the Sefer Torah while holding the handles (Atzei Chaim) during the blessing'
      : undefined;

  const afterBlessingHebrew =
    nusach === 'yemenite'
      ? `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר נָתַן לָנוּ תּוֹרָתוֹ תּוֹרַת אֶמֶת, וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, נוֹתֵן הַתּוֹרָה.`
      : `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר נָתַן לָנוּ תּוֹרַת אֶמֶת, וְחַיֵּי עוֹלָם נָטַע בְּתוֹכֵנוּ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, נוֹתֵן הַתּוֹרָה.`;

  const afterBlessingEnglish =
    nusach === 'yemenite'
      ? 'Blessed are You, Lord our God, King of the universe, who has given us His Torah, a Torah of truth, and has planted eternal life within us. Blessed are You, Lord, Giver of the Torah.'
      : 'Blessed are You, Lord our God, King of the universe, who has given us the Torah of truth and has planted eternal life within us. Blessed are You, Lord, Giver of the Torah.';

  const gomelBlessingHebrew =
    nusach === 'chabad_ari' || nusach === 'yemenite'
      ? `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת, שֶׁגְּמָלַנִי טוֹב.`
      : `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַגּוֹמֵל לְחַיָּבִים טוֹבוֹת, שֶׁגְּמָלַנִי כָּל טוֹב.`;

  const gomelBlessingEnglish =
    nusach === 'chabad_ari' || nusach === 'yemenite'
      ? 'Blessed are You, Lord our God, King of the universe, who bestows good things upon the undeserving, and who has bestowed goodness upon me.'
      : 'Blessed are You, Lord our God, King of the universe, who bestows good things upon the undeserving, and who has bestowed every goodness upon me.';

  const gomelCongHebrew =
    nusach === 'yemenite'
      ? isFem
        ? 'אָמֵן. שֶׁגְּמָלֵךְ טוֹב, הוּא יִגְמְלֵךְ טוֹב סֶלָה.'
        : 'אָמֵן. שֶׁגְּמָלְךָ טוֹב, הוּא יִגְמָלְךָ טוֹב סֶלָה.'
      : nusach === 'edot_hamizrach' || nusach === 'sefard'
      ? isFem
        ? 'אָמֵן. הָאֵל שֶׁגְּמָלֵךְ כָּל טוֹב, הוּא יִגְמְלֵךְ כָּל טוֹב סֶלָה.'
        : 'אָמֵן. הָאֵל שֶׁגְּמָלְךָ כָּל טוֹב, הוּא יִגְמָלְךָ כָּל טוֹב סֶלָה.'
      : nusach === 'chabad_ari'
      ? isFem
        ? 'אָמֵן. מִי שֶׁגְּמָלֵךְ טוֹב, הוּא יִגְמְלֵךְ כָּל טוֹב סֶלָה.'
        : 'אָמֵן. מִי שֶׁגְּמָלְךָ טוֹב, הוּא יִגְמָלְךָ כָּל טוֹב סֶלָה.'
      : isFem
      ? 'אָמֵן. מִי שֶׁגְּמָלֵךְ כָּל טוֹב, הוּא יִגְמְלֵךְ כָּל טוֹב סֶלָה.'
      : 'אָמֵן. מִי שֶׁגְּמָלְךָ כָּל טוֹב, הוּא יִגְמָלְךָ כָּל טוֹב סֶלָה.';

  const gomelCongEnglish =
    nusach === 'edot_hamizrach' || nusach === 'sefard'
      ? 'Amen. May the God who has bestowed every goodness upon you continue to bestow every goodness upon you forever.'
      : 'Amen. May He who has bestowed goodness upon you continue to bestow every goodness upon you forever.';

  return {
    beforeReading: {
      hebrewTitle: 'בְּרָכָה לִפְנֵי קְרִיאַת הַתּוֹרָה',
      englishTitle: 'Before the Torah Reading',
      sephardiGreeting,
      barchuOlehHebrew: `בָּרְכוּ אֶת ${NAME_TOKEN} הַמְבֹרָךְ.`,
      barchuOlehEnglish: 'Bless the Lord, who is blessed.',
      barchuCongHebrew: `בָּרוּךְ ${NAME_TOKEN} הַמְבֹרָךְ לְעוֹלָם וָעֶד.`,
      barchuCongEnglish: 'Blessed is the Lord, who is blessed forever and ever.',
      olehRepeatsBarchu: nusach !== 'yemenite',
      blessingHebrew: `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל הָעַמִּים וְנָתַן לָנוּ אֶת תּוֹרָתוֹ. בָּרוּךְ אַתָּה ${NAME_TOKEN}, נוֹתֵן הַתּוֹרָה.`,
      blessingEnglish:
        'Blessed are You, Lord our God, King of the universe, who chose us from all nations and gave us His Torah. Blessed are You, Lord, Giver of the Torah.',
      customNoteHebrew,
      customNoteEnglish,
    },
    afterReading: {
      hebrewTitle: 'בְּרָכָה לְאַחַר קְרִיאַת הַתּוֹרָה',
      englishTitle: 'After the Torah Reading',
      blessingHebrew: afterBlessingHebrew,
      blessingEnglish: afterBlessingEnglish,
    },
    birkatHaGomel: {
      hebrewTitle: 'בִּרְכַּת הַגּוֹמֵל',
      englishTitle: 'Birkat HaGomel · Blessing of Thanksgiving',
      blessingHebrew: gomelBlessingHebrew,
      blessingEnglish: gomelBlessingEnglish,
      congResponseLabelHebrew: 'הַקָּהָל עוֹנֶה:',
      congResponseLabelEnglish: 'Congregation responds:',
      congResponseHebrew: gomelCongHebrew,
      congResponseEnglish: gomelCongEnglish,
    },
  };
}

export function getTorahTzivah(): PrayerItem {
  return {
    id: 'torah_tzivah',
    hebrewTitle: 'תּוֹרָה צִוָּה',
    englishTitle: 'Torah Tzivah Lanu Moshe',
    hebrewText: 'תּוֹרָה צִוָּה לָנוּ מֹשֶׁה, מוֹרָשָׁה קְהִלַּת יַעֲקֹב.',
    englishText:
      'The Torah that Moses commanded us is the heritage of the congregation of Jacob.',
  };
}

export interface TorahStudyPassages {
  birkatKohanim: {
    hebrewTitle: string;
    englishTitle: string;
    source: string;
    hebrewText: string;
    englishText: string;
  };
  mishnayot: {
    hebrewTitle: string;
    englishTitle: string;
    source: string;
    peahHebrew: string;
    peahEnglish: string;
    shabbatHebrew: string;
    shabbatEnglish: string;
  };
}

export function getTorahPassagesAndMishnayot(nusach: Nusach): TorahStudyPassages {
  // Written Torah passage recited immediately after Birkot HaTorah (Sefaria Siddur Ashkenaz/Sefard/Edot HaMizrach & Tehillat Hashem)
  const birkatKohanim =
    nusach === 'ashkenaz'
      ? {
          hebrewTitle: 'בִּרְכַּת כֹּהֲנִים',
          englishTitle: 'Priestly Blessing',
          source: 'Bamidbar 6:24–26',
          hebrewText: `יְבָרֶכְךָ ${NAME_TOKEN} וְיִשְׁמְרֶךָ. יָאֵר ${NAME_TOKEN} פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ. יִשָּׂא ${NAME_TOKEN} פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.`,
          englishText:
            'May the Lord bless you and guard you. May the Lord shine His countenance upon you and be gracious unto you. May the Lord turn His countenance toward you and grant you peace.',
        }
      : {
          hebrewTitle: 'פָּרָשַׁת בִּרְכַּת כֹּהֲנִים',
          englishTitle: 'Priestly Blessing',
          source: 'Bamidbar 6:22–27',
          hebrewText: `וַיְדַבֵּר ${NAME_TOKEN} אֶל מֹשֶׁה לֵּאמֹר: דַּבֵּר אֶל אַהֲרֹן וְאֶל בָּנָיו לֵאמֹר, כֹּה תְבָרְכוּ אֶת בְּנֵי יִשְׂרָאֵל אָמוֹר לָהֶם. יְבָרֶכְךָ ${NAME_TOKEN} וְיִשְׁמְרֶךָ. יָאֵר ${NAME_TOKEN} פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ. יִשָּׂא ${NAME_TOKEN} פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם. וְשָׂמוּ אֶת שְׁמִי עַל בְּנֵי יִשְׂרָאֵל וַאֲנִי אֲבָרְכֵם.`,
          englishText:
            'And the Lord spoke to Moses, saying: Speak to Aaron and to his sons, saying, thus shall you bless the Children of Israel, say to them: May the Lord bless you and guard you. May the Lord shine His countenance upon you and be gracious unto you. May the Lord turn His countenance toward you and grant you peace. And they shall set My Name upon the Children of Israel, and I shall bless them.',
        };

  // Oral Torah Mishnayot: Mishnah Peah 1:1 & Talmud Shabbat 127a (Sefaria & Siddur Tehillat Hashem)
  const peahHebrew =
    'אֵלּוּ דְבָרִים שֶׁאֵין לָהֶם שִׁעוּר: הַפֵּאָה, וְהַבִּכּוּרִים, וְהָרְאָיוֹן, וּגְמִילוּת חֲסָדִים, וְתַלְמוּד תּוֹרָה.';
  const peahEnglish =
    'These are the precepts for which no fixed measure is prescribed: leaving the corner of a field for the poor, the offering of first fruits, the pilgrimage appearance-offering, acts of lovingkindness, and the study of Torah.';

  const shabbatHebrew =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'אֵלּוּ דְבָרִים שֶׁאָדָם אוֹכֵל פֵּרוֹתֵיהֶם בָּעוֹלָם הַזֶּה וְהַקֶּרֶן קַיֶּמֶת לוֹ לָעוֹלָם הַבָּא, וְאֵלּוּ הֵן: כִּבּוּד אָב וָאֵם, וּגְמִילוּת חֲסָדִים, וּבִקּוּר חוֹלִים, וְהַכְנָסַת אוֹרְחִים, וְהַשְׁכָּמַת בֵּית הַמִּדְרָשׁ שַׁחֲרִית וְעַרְבִית, וְהַכְנָסַת כַּלָּה, וּלְוָיַת הַמֵּת, וְעִיּוּן תְּפִלָּה, וַהֲבָאַת שָׁלוֹם בֵּין אָדָם לַחֲבֵרוֹ וּבֵין אִישׁ לְאִשְׁתּוֹ, וְתַלְמוּד תּוֹרָה כְּנֶגֶד כֻּלָּם.'
      : 'אֵלּוּ דְבָרִים שֶׁאָדָם אוֹכֵל פֵּרוֹתֵיהֶם בָּעוֹלָם הַזֶּה וְהַקֶּרֶן קַיֶּמֶת לוֹ לָעוֹלָם הַבָּא, וְאֵלּוּ הֵן: כִּבּוּד אָב וָאֵם, וּגְמִילוּת חֲסָדִים, וְהַשְׁכָּמַת בֵּית הַמִּדְרָשׁ שַׁחֲרִית וְעַרְבִית, וְהַכְנָסַת אוֹרְחִים, וּבִקּוּר חוֹלִים, וְהַכְנָסַת כַּלָּה, וּלְוָיַת הַמֵּת, וְעִיּוּן תְּפִלָּה, וַהֲבָאַת שָׁלוֹם בֵּין אָדָם לַחֲבֵרוֹ וּבֵין אִישׁ לְאִשְׁתּוֹ, וְתַלְמוּד תּוֹרָה כְּנֶגֶד כֻּלָּם.';

  const shabbatEnglish =
    'These are the precepts whose fruits a person enjoys in this world while the principal remains for him in the World to Come: honoring father and mother, acts of lovingkindness, early attendance at the House of Study morning and evening, hospitality to guests, visiting the sick, dowering a bride, accompanying the dead, devotion in prayer, and making peace between one person and another and between husband and wife — and the study of Torah is equal to them all.';

  return {
    birkatKohanim,
    mishnayot: {
      hebrewTitle: 'אֵלּוּ דְבָרִים',
      englishTitle: 'Mishnayot (Peah 1:1 · Shabbat 127a)',
      source: 'Peah 1:1 · Shabbat 127a',
      peahHebrew,
      peahEnglish,
      shabbatHebrew,
      shabbatEnglish,
    },
  };
}

export function getYehiRatzon(nusach: Nusach): PrayerItem {
  const hebrewText =
    nusach === 'chabad_ari'
      ? `יְהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּצִּילֵנִי הַיּוֹם וּבְכָל יוֹם מֵעַזֵּי פָנִים וּמֵעַזּוּת פָּנִים, מֵאָדָם רָע, מִיֵּצֶר רָע, מֵחָבֵר רָע, מִשָּׁכֵן רָע, מִפֶּגַע רָע, מֵעַיִן הָרָע, וּמִלָּשׁוֹן הָרָע, מִמַּלְשִׁינוּת, מֵעֵדוּת שֶׁקֶר, מִשִּׂנְאַת הַבְּרִיּוֹת, מֵעֲלִילָה, מִמִּיתָה מְשֻׁנָּה, מֵחֳלָאִים רָעִים, מִמִּקְרִים רָעִים, וּמִשָּׂטָן הַמַּשְׁחִית, מִדִּין קָשֶׁה וּמִבַּעַל דִּין קָשֶׁה, בֵּין שֶׁהוּא בֶן בְּרִית וּבֵין שֶׁאֵינוֹ בֶן בְּרִית, וּמִדִּינָהּ שֶׁל גֵּיהִנֹּם.`
      : nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? `יְהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּצִּילֵנִי הַיּוֹם וּבְכָל יוֹם וָיוֹם מֵעַזֵּי פָנִים וּמֵעַזּוּת פָּנִים, מֵאָדָם רָע, מִיֵּצֶר רָע, מֵחָבֵר רָע, מִשָּׁכֵן רָע, מִפֶּגַע רָע, מֵעַיִן הָרָע, וּמִלָּשׁוֹן הָרָע, מִמַּלְשִׁינוּת, מֵעֵדוּת שֶׁקֶר, מִשִּׂנְאַת הַבְּרִיּוֹת, מֵעֲלִילָה, מִמִּיתָה מְשֻׁנָּה, מֵחֳלָאִים רָעִים, מִמִּקְרִים רָעִים, וּמִשָּׂטָן הַמַּשְׁחִית, מִדִּין קָשֶׁה וּמִבַּעַל דִּין קָשֶׁה, בֵּין שֶׁהוּא בֶן בְּרִית וּבֵין שֶׁאֵינוֹ בֶן בְּרִית, וּמִדִּינָהּ שֶׁל גֵּיהִנֹּם.`
      : nusach === 'sefard'
      ? `יְהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּצִּילֵנִי הַיּוֹם וּבְכָל יוֹם מֵעַזֵּי פָנִים וּמֵעַזּוּת פָּנִים, מֵאָדָם רָע, מִיֵּצֶר רָע, מֵחָבֵר רָע, מִשָּׁכֵן רָע, מִפֶּגַע רָע, מֵעַיִן הָרָע, מִלָּשׁוֹן הָרָע, מִדִּין קָשֶׁה וּמִבַּעַל דִּין קָשֶׁה, בֵּין שֶׁהוּא בֶן בְּרִית וּבֵין שֶׁאֵינוֹ בֶן בְּרִית.`
      : `יְהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּצִּילֵנִי הַיּוֹם וּבְכָל יוֹם מֵעַזֵּי פָנִים וּמֵעַזּוּת פָּנִים, מֵאָדָם רָע, וּמֵחָבֵר רָע, וּמִשָּׁכֵן רָע, וּמִפֶּגַע רָע, וּמִשָּׂטָן הַמַּשְׁחִית, מִדִּין קָשֶׁה וּמִבַּעַל דִּין קָשֶׁה, בֵּין שֶׁהוּא בֶן בְּרִית וּבֵין שֶׁאֵינוֹ בֶן בְּרִית.`;

  const englishText =
    nusach === 'chabad_ari' || nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'May it be Your will, Lord my God and God of my ancestors, to rescue me today and every day from insolent people and insolence, from an evil person, an evil inclination, an evil companion, an evil neighbor, an evil mishap, an evil eye, evil speech, slander, false testimony, hatred of people, false accusation, unnatural death, severe illness, evil occurrences, the destructive adversary, harsh judgment, and a harsh opponent, whether a member of the covenant or not, and from the judgment of Gehinnom.'
      : 'May it be Your will, Lord my God and God of my ancestors, to rescue me today and every day from insolent people and insolence, from an evil person, an evil companion, an evil neighbor, an evil mishap, the destructive adversary, harsh judgment, and a harsh opponent, whether a member of the covenant or not.';

  return {
    id: 'yehi_ratzon',
    hebrewTitle: 'יְהִי רָצוֹן',
    englishTitle: 'Yehi Ratzon',
    hebrewText,
    englishText,
  };
}

export interface MorningBlessing {
  id: string;
  hebrewText: string;
  englishText: string;
  isConcluding?: boolean;
}

export function getBirkotHaShachar(nusach: Nusach, gender: GenderForm): MorningBlessing[] {
  const prefix = `בָּרוּךְ אַתָּה ${NAME_TOKEN} אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם,`;

  const sechvi: MorningBlessing = {
    id: 'sechvi',
    hebrewText: `${prefix} אֲשֶׁר נָתַן לַשֶּׂכְוִי בִּינָה לְהַבְחִין בֵּין יוֹם וּבֵין לָיְלָה.`,
    englishText: 'who gave the rooster understanding to distinguish between day and night.',
  };

  const goy: MorningBlessing = {
    id: 'goy',
    hebrewText:
      gender === 'feminine'
        ? `${prefix} שֶׁלֹּא עָשַׂנִי גּוֹיָה.`
        : `${prefix} שֶׁלֹּא עָשַׂנִי גּוֹי.`,
    englishText: 'who has not made me a non-Jew.',
  };

  const aved: MorningBlessing = {
    id: 'aved',
    hebrewText:
      gender === 'feminine'
        ? `${prefix} שֶׁלֹּא עָשַׂנִי שִׁפְחָה.`
        : `${prefix} שֶׁלֹּא עָשַׂנִי עָבֶד.`,
    englishText: 'who has not made me a slave.',
  };

  const genderBlessing: MorningBlessing =
    gender === 'feminine'
      ? {
          id: 'gender_blessing',
          hebrewText: `${prefix} שֶׁעָשַׂנִי כִּרְצוֹנוֹ.`,
          englishText: 'who has made me according to His will.',
        }
      : {
          id: 'gender_blessing',
          hebrewText: `${prefix} שֶׁלֹּא עָשַׂנִי אִשָּׁה.`,
          englishText: 'who has not made me a woman.',
        };

  const pokeach: MorningBlessing = {
    id: 'pokeach',
    hebrewText: `${prefix} פּוֹקֵחַ עִוְרִים.`,
    englishText: 'who gives sight to the blind.',
  };

  const malbish: MorningBlessing = {
    id: 'malbish',
    hebrewText: `${prefix} מַלְבִּישׁ עֲרֻמִּים.`,
    englishText: 'who clothes the naked.',
  };

  const matir: MorningBlessing = {
    id: 'matir',
    hebrewText: `${prefix} מַתִּיר אֲסוּרִים.`,
    englishText: 'who releases the bound.',
  };

  const zokef: MorningBlessing = {
    id: 'zokef',
    hebrewText: `${prefix} זוֹקֵף כְּפוּפִים.`,
    englishText: 'who straightens the bent.',
  };

  const roka: MorningBlessing = {
    id: 'roka',
    hebrewText: `${prefix} רוֹקַע הָאָרֶץ עַל הַמָּיִם.`,
    englishText: 'who spreads out the earth upon the waters.',
  };

  const kolTzorki: MorningBlessing = {
    id: 'kol_tzorki',
    hebrewText: `${prefix} שֶׁעָשָׂה לִי כָּל צָרְכִּי.`,
    englishText: 'who has provided for all my needs.',
  };

  const hamechin: MorningBlessing = {
    id: 'hamechin',
    hebrewText:
      nusach === 'edot_hamizrach' || nusach === 'yemenite'
        ? `${prefix} אֲשֶׁר הֵכִין מִצְעֲדֵי גָבֶר.`
        : `${prefix} הַמֵּכִין מִצְעֲדֵי גָבֶר.`,
    englishText: 'who guides the footsteps of man.',
  };

  const ozer: MorningBlessing = {
    id: 'ozer',
    hebrewText: `${prefix} אוֹזֵר יִשְׂרָאֵל בִּגְבוּרָה.`,
    englishText: 'who girds Israel with strength.',
  };

  const oter: MorningBlessing = {
    id: 'oter',
    hebrewText: `${prefix} עוֹטֵר יִשְׂרָאֵל בְּתִפְאָרָה.`,
    englishText: 'who crowns Israel with splendor.',
  };

  const layaef: MorningBlessing = {
    id: 'layaef',
    hebrewText: `${prefix} הַנּוֹתֵן לַיָּעֵף כֹּחַ.`,
    englishText: 'who gives strength to the weary.',
  };

  const hamaavir: MorningBlessing =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? {
          id: 'hamaavir',
          isConcluding: true,
          hebrewText: `${prefix} הַמַּעֲבִיר חֶבְלֵי שֵׁנָה מֵעֵינַי וּתְנוּמָה מֵעַפְעַפָּי. וִיהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּרְגִּילֵנִי בְּתוֹרָתֶךָ וְתַדְבִּיקֵנִי בְּמִצְוֹתֶיךָ, וְאַל תְּבִיאֵנִי לֹא לִידֵי חֵטְא וְלֹא לִידֵי עָוֹן וְלֹא לִידֵי נִסָּיוֹן וְלֹא לִידֵי בִזָּיוֹן, וְתַרְחִיקֵנִי מִיֵּצֶר הָרָע וְתַדְבִּיקֵנִי בְּיֵּצֶר הַטּוֹב, וְכֹף אֶת יִצְרִי לְהִשְׁתַּעְבֶּד לָךְ, וּתְנֵנִי הַיּוֹם וּבְכָל יוֹם לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאַי, וְגָמְלֵנִי חֲסָדִים טוֹבִים. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַגּוֹמֵל חֲסָדִים טוֹבִים לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'who removes the bonds of sleep from my eyes and slumber from my eyelids. May it be Your will, Lord my God, to accustom me to Your Torah and bind me to Your commandments, and bestow lovingkindness upon me. Blessed are You, Lord, who bestows abundant kindness upon His people Israel.',
        }
      : nusach === 'chabad_ari'
      ? {
          id: 'hamaavir',
          isConcluding: true,
          hebrewText: `${prefix} הַמַּעֲבִיר שֵׁנָה מֵעֵינָי וּתְנוּמָה מֵעַפְעַפָּי. וִיהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתַּרְגִּילֵנוּ בְּתוֹרָתֶךָ וְתַדְבִּיקֵנוּ בְּמִצְוֹתֶיךָ, וְאַל תְּבִיאֵנוּ לֹא לִידֵי חֵטְא וְלֹא לִידֵי עֲבֵרָה וְעָוֹן וְלֹא לִידֵי נִסָּיוֹן וְלֹא לִידֵי בִזָּיוֹן, וְאַל יִשְׁלוֹט בָּנוּ יֵצֶר הָרָע, וְהַרְחִיקֵנוּ מֵאָדָם רָע וּמֵחָבֵר רָע, וְדַבְּקֵנוּ בְּיֵּצֶר הַטּוֹב וּבְמַעֲשִׂים טוֹבִים, וְכֹף אֶת יִצְרֵנוּ לְהִשְׁתַּעְבֶּד לָךְ, וּתְנֵנוּ הַיּוֹם וּבְכָל יוֹם לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִגְמְלֵנוּ חֲסָדִים טוֹבִים. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַגּוֹמֵל חֲסָדִים טוֹבִים לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'who removes sleep from my eyes and slumber from my eyelids. May it be Your will, Lord our God and God of our fathers, to accustom us to Your Torah and bind us to Your commandments; let not the evil inclination rule over us, and grant us grace, kindness, and mercy. Blessed are You, Lord, who bestows abundant kindness upon His people Israel.',
        }
      : nusach === 'sefard'
      ? {
          id: 'hamaavir',
          isConcluding: true,
          hebrewText: `${prefix} הַמַּעֲבִיר שֵׁנָה מֵעֵינַי וּתְנוּמָה מֵעַפְעַפָּי. וִיהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתַּרְגִּילֵנוּ בְּתוֹרָתֶךָ וְדַבְּקֵנוּ בְּמִצְוֹתֶיךָ, וְאַל תְּבִיאֵנוּ לֹא לִידֵי חֵטְא וְלֹא לִידֵי עֲבֵרָה וְעָוֹן וְלֹא לִידֵי נִסָּיוֹן וְלֹא לִידֵי בִזָּיוֹן, וְאַל יִשְׁלוֹט בָּנוּ יֵצֶר הָרָע, וְהַרְחִיקֵנוּ מֵאָדָם רָע וּמֵחָבֵר רָע, וְדַבְּקֵנוּ בְּיֵּצֶר הַטּוֹב וּבְמַעֲשִׂים טוֹבִים, וְכֹף אֶת יִצְרֵנוּ לְהִשְׁתַּעְבֶּד לָךְ, וּתְנֵנוּ הַיּוֹם וּבְכָל יוֹם לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִגְמְלֵנוּ חֲסָדִים טוֹבִים. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַגּוֹמֵל חֲסָדִים טוֹבִים לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'who removes sleep from my eyes and slumber from my eyelids. May it be Your will, Lord our God, to accustom us to Your Torah and attach us to Your commandments; bring us not into sin, temptation, or disgrace, and grant us grace, kindness, and mercy. Blessed are You, Lord, who bestows abundant kindness upon His people Israel.',
        }
      : {
          id: 'hamaavir',
          isConcluding: true,
          hebrewText: `${prefix} הַמַּעֲבִיר שֵׁנָה מֵעֵינָי וּתְנוּמָה מֵעַפְעַפָּי. וִיהִי רָצוֹן מִלְּפָנֶיךָ ${NAME_TOKEN} אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתַּרְגִּילֵנוּ בְּתוֹרָתֶךָ וְדַבְּקֵנוּ בְּמִצְוֹתֶיךָ, וְאַל תְּבִיאֵנוּ לֹא לִידֵי חֵטְא וְלֹא לִידֵי עֲבֵרָה וְעָוֹן וְלֹא לִידֵי נִסָּיוֹן וְלֹא לִידֵי בִזָּיוֹן, וְאַל תַּשְׁלֵט בָּנוּ יֵצֶר הָרָע, וְהַרְחִיקֵנוּ מֵאָדָם רָע וּמֵחָבֵר רָע, וְדַבְּקֵנוּ בְּיֵּצֶר הַטּוֹב וּבְמַעֲשִׂים טוֹבִים, וְכֹף אֶת יִצְרֵנוּ לְהִשְׁתַּעְבֶּד לָךְ, וּתְנֵנוּ הַיּוֹם וּבְכָל יוֹם לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִגְמְלֵנוּ חֲסָדִים טוֹבִים. בָּרוּךְ אַתָּה ${NAME_TOKEN}, הַגּוֹמֵל חֲסָדִים טוֹבִים לְעַמּוֹ יִשְׂרָאֵל.`,
          englishText:
            'who removes sleep from my eyes and slumber from my eyelids. May it be Your will, Lord our God, to accustom us to Your Torah and attach us to Your commandments; keep us from sin, temptation, and disgrace, and grant us grace, kindness, and mercy. Blessed are You, Lord, who bestows abundant kindness upon His people Israel.',
        };

  if (nusach === 'ashkenaz') {
    return [
      sechvi,
      goy,
      aved,
      genderBlessing,
      pokeach,
      malbish,
      matir,
      zokef,
      roka,
      kolTzorki,
      hamechin,
      ozer,
      oter,
      layaef,
      hamaavir,
    ];
  }

  if (nusach === 'sefard') {
    return [
      sechvi,
      goy,
      aved,
      genderBlessing,
      pokeach,
      malbish,
      matir,
      zokef,
      roka,
      hamechin,
      kolTzorki,
      ozer,
      oter,
      layaef,
      hamaavir,
    ];
  }

  if (nusach === 'chabad_ari') {
    // Siddur Tehillat Hashem (Alter Rebbe / Nusach HaAri) exact Kabbalistic order
    return [
      sechvi,
      pokeach,
      matir,
      zokef,
      malbish,
      layaef,
      roka,
      hamechin,
      kolTzorki,
      ozer,
      oter,
      goy,
      aved,
      genderBlessing,
      hamaavir,
    ];
  }

  // Edot HaMizrach (Sephardic) traditional order & omits HaNoten LaYaef Koach
  return [
    sechvi,
    pokeach,
    matir,
    zokef,
    malbish,
    roka,
    hamechin,
    kolTzorki,
    ozer,
    oter,
    goy,
    aved,
    genderBlessing,
    hamaavir,
  ];
}

export interface ShemaSectionData {
  elMelech: { hebrew: string; english: string; note: string };
  openingVerse: {
    beforeAyin: string;
    ayin: string;
    middle: string;
    beforeDalet: string;
    dalet: string;
    english: string;
  };
  baruchShem: { hebrew: string; english: string };
  paragraphs: {
    id: string;
    label: string;
    source: string;
    hebrew: string;
    english: string;
  }[];
  closingEmet: { hebrew: string; english: string };
}

export function getKriatShema(nusach: Nusach): ShemaSectionData {
  const closingText =
    nusach === 'edot_hamizrach'
      ? `${NAME_TOKEN} אֱלֹהֵיכֶם אֱמֶת.`
      : `${NAME_TOKEN} אֱלֹהֵיכֶם אֱמֶת.`;

  return {
    elMelech: {
      hebrew: 'אֵל מֶלֶךְ נֶאֱמָן',
      english: 'God, faithful King (recited when praying without a minyan)',
      note: 'בִּיחִידוּת אוֹמְרִים:',
    },
    openingVerse: {
      beforeAyin: 'שְׁמַ',
      ayin: 'ע',
      middle: ` יִשְׂרָאֵל ${NAME_TOKEN} אֱלֹהֵינוּ ${NAME_TOKEN} `,
      beforeDalet: 'אֶחָ',
      dalet: 'ד',
      english: 'Hear, O Israel: The Lord is our God, the Lord is One.',
    },
    baruchShem: {
      hebrew: 'בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.',
      english: 'Blessed be the Name of His glorious kingdom forever and ever.',
    },
    paragraphs: [
      {
        id: 'veahavta',
        label: 'פָּרָשָׁה רִאשׁוֹנָה',
        source: 'Devarim 6:5–9',
        hebrew: `וְאָהַבְתָּ אֵת ${NAME_TOKEN} אֱלֹהֶיךָ, בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ. וְהָיוּ הַדְּבָרִים הָאֵלֶּה אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם עַל לְבָבֶךָ. וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם, בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ וּבְשָׁכְבְּךָ וּבְקוּמֶךָ. וּקְשַׁרְתָּם לְאוֹת עַל יָדֶךָ, וְהָיוּ לְטֹטָפֹת בֵּין עֵינֶיךָ. וּכְתַבְתָּם עַל מְזֻזוֹת בֵּיתֶךָ וּבִשְׁעָרֶיךָ.`,
        english:
          'You shall love the Lord your God with all your heart, with all your soul, and with all your might. Take to heart these words which I command you this day. Teach them diligently to your children, and speak of them when you sit in your house, when you walk on the way, when you lie down, and when you rise up. Bind them as a sign upon your hand, and let them be tefillin between your eyes. Inscribe them upon the doorposts of your house and upon your gates.',
      },
      {
        id: 'vehaya',
        label: 'פָּרָשָׁה שְׁנִיָּה',
        source: 'Devarim 11:13–21',
        hebrew: `וְהָיָה אִם שָׁמֹעַ תִּשְׁמְעוּ אֶל מִצְוֹתַי אֲשֶׁר אָנֹכִי מְצַוֶּה אֶתְכֶם הַיּוֹם, לְאַהֲבָה אֶת ${NAME_TOKEN} אֱלֹהֵיכֶם וּלְעָבְדוֹ בְּכָל לְבַבְכֶם וּבְכָל נַפְשְׁכֶם. וְנָתַתִּי מְטַר אַרְצְכֶם בְּעִתּוֹ יוֹרֶה וּמַלְקוֹשׁ, וְאָסַפְתָּ דְגָנֶךָ וְתִירֹשְׁךָ וְיִצְהָרֶךָ. וְנָתַתִּי עֵשֶׂב בְּשָׂדְךָ לִבְהֶמְתֶּךָ, וְאָכַלְתָּ וְשָׂבָעְתָּ. הִשָּׁמְרוּ לָכֶם פֶּן יִפְתֶּה לְבַבְכֶם, וְסַרְתֶּם וַעֲבַדְתֶּם אֱלֹהִים אֲחֵרִים וְהִשְׁתַּחֲוִיתֶם לָהֶם. וְחָרָה אַף ${NAME_TOKEN} בָּכֶם וְעָצַר אֶת הַשָּׁמַיִם וְלֹא יִהְיֶה מָטָר, וְהָאֲדָמָה לֹא תִתֵּן אֶת יְבוּלָהּ, וַאֲבַדְתֶּם מְהֵרָה מֵעַל הָאָרֶץ הַטֹּבָה אֲשֶׁר ${NAME_TOKEN} נֹתֵן לָכֶם. וְשַׂמְתֶּם אֶת דְּבָרַי אֵלֶּה עַל לְבַבְכֶם וְעַל נַפְשְׁכֶם, וּקְשַׁרְתֶּם אֹתָם לְאוֹת עַל יֶדְכֶם וְהָיוּ לְטוֹטָפֹת בֵּין עֵינֵיכֶם. וְלִמַּדְתֶּם אֹתָם אֶת בְּנֵיכֶם לְדַבֵּר בָּם, בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ וּבְשָׁכְבְּךָ וּבְקוּמֶךָ. וּכְתַבְתָּם עַל מְזוּזוֹת בֵּיתֶךָ וּבִשְׁעָרֶיךָ. לְמַעַן יִרְבּוּ יְמֵיכֶם וִימֵי בְנֵיכֶם עַל הָאֲדָמָה אֲשֶׁר נִשְׁבַּע ${NAME_TOKEN} לַאֲבֹתֵיכֶם לָתֵת לָהֶם, כִּימֵי הַשָּׁמַיִם עַל הָאָרֶץ.`,
        english:
          'And it shall come to pass, if you diligently hearken to My commandments which I command you this day, to love the Lord your God and serve Him with all your heart and soul, I will grant the rain of your land in its season, early and late rain, that you may gather in your grain, your wine, and your oil. Place these My words upon your heart and soul, teach them to your children, and inscribe them upon the doorposts of your house, so that your days and the days of your children may be lengthened upon the land.',
      },
      {
        id: 'vayomer',
        label: 'פָּרָשָׁה שְׁלִישִׁית',
        source: 'Bamidbar 15:37–41',
        hebrew: `וַיֹּאמֶר ${NAME_TOKEN} אֶל מֹשֶׁה לֵּאמֹר. דַּבֵּר אֶל בְּנֵי יִשְׂרָאֵל וְאָמַרְתָּ אֲלֵהֶם, וְעָשׂוּ לָהֶם צִיצִת עַל כַּנְפֵי בִגְדֵיהֶם לְדֹרֹתָם, וְנָתְנוּ עַל צִיצִת הַכָּנָף פְּתִיל תְּכֵלֶת. וְהָיָה לָכֶם לְצִיצִת, וּרְאִיתֶם אֹתוֹ וּזְכַרְתֶּם אֶת כָּל מִצְוֹת ${NAME_TOKEN} וַעֲשִׂיתֶם אֹתָם, וְלֹא תָתוּרוּ אַחֲרֵי לְבַבְכֶם וְאַחֲרֵי עֵינֵיכֶם אֲשֶׁר אַתֶּם זֹנִים אַחֲרֵיהֶם. לְמַעַן תִּזְכְּרוּ וַעֲשִׂיתֶם אֶת כָּל מִצְוֹתָי, וִהְיִיתֶם קְדֹשִׁים לֵאלֹהֵיכֶם. אֲנִי ${NAME_TOKEN} אֱלֹהֵיכֶם אֲשֶׁר הוֹצֵאתִי אֶתְכֶם מֵאֶרֶץ מִצְרַיִם לִהְיוֹת לָכֶם לֵאלֹהִים, אֲנִי ${NAME_TOKEN} אֱלֹהֵיכֶם.`,
        english:
          'The Lord spoke to Moses, saying: Speak to the children of Israel and bid them make fringes on the corners of their garments throughout their generations, placing a thread of tekhelet upon the fringe. You shall look upon it and remember all the commandments of the Lord and perform them, so that you may be holy unto your God. I am the Lord your God who brought you out of the land of Egypt to be your God; I am the Lord your God.',
      },
    ],
    closingEmet: {
      hebrew: closingText,
      english: 'The Lord your God is True.',
    },
  };
}
