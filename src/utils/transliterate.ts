import { TransliterationStyle } from '../data/languages';

// Hebrew Unicode character constants
const SHVA = '\u05B0';
const HATAF_SEGOL = '\u05B1';
const HATAF_PATACH = '\u05B2';
const HATAF_KAMATZ = '\u05B3';
const CHIRIK = '\u05B4';
const TZERE = '\u05B5';
const SEGOL = '\u05B6';
const PATACH = '\u05B7';
const KAMATZ = '\u05B8';
const CHOLAM = '\u05B9';
const CHOLAM_HASER = '\u05BA';
const KUBUTZ = '\u05BB';
const DAGESH = '\u05BC';
const SHIN_DOT = '\u05C1';
const SIN_DOT = '\u05C2';
const KAMATZ_KATAN = '\u05C7';

const NIKUD_RANGE = /[\u0591-\u05C7]/g;

// Curated high-frequency liturgical dictionary for natural, readable pronunciation
const SPECIAL_WORDS_SEPHARDI: Record<string, string> = {
  'יְיָ': 'Adonai',
  'ה׳': 'Hashem',
  'לַיְיָ': "la'Adonai",
  'לַה׳': 'laHashem',
  'וַיְיָ': "va'Adonai",
  'בַּיְיָ': "ba'Adonai",
  'מֵיְיָ': "me'Adonai",
  'כָּל': 'kol',
  'וְכָל': "v'chol",
  'בְּכָל': "b'chol",
  'לְכָל': "l'chol",
  'מִכָּל': 'mikol',
  'בָּרוּךְ': 'Baruch',
  'אַתָּה': 'atah',
  'אֱלֹהֵינוּ': 'Eloheinu',
  'אֱלֹהֵיכֶם': 'Eloheichem',
  'אֱלֹהֶיךָ': 'Elohecha',
  'אֱלֹהַי': 'Elohai',
  'מֶלֶךְ': 'Melech',
  'הָעוֹלָם': "ha'olam",
  'יִשְׂרָאֵל': 'Yisrael',
  'שְׁמַע': 'Shema',
  'אֶחָד': 'Echad',
  'אָמֵן': 'Amen',
  'שַׁבָּת': 'Shabbat',
  'הַשַּׁבָּת': 'haShabbat',
  'שָׁלוֹם': 'Shalom',
  'עֲלֵיכֶם': 'aleichem',
  'יְרוּשָׁלַיִם': 'Yerushalayim',
  'אַבְרָהָם': 'Avraham',
  'יִצְחָק': 'Yitzchak',
  'יַעֲקֹב': "Ya'akov",
  'שָׂרָה': 'Sarah',
  'רִבְקָה': 'Rivkah',
  'רָחֵל': 'Rachel',
  'לֵאָה': "Le'ah",
  'מֹשֶׁה': 'Moshe',
  'תּוֹרָה': 'Torah',
  'תּוֹרַת': 'Torat',
  'הַתּוֹרָה': 'haTorah',
  'מִצְוָה': 'mitzvah',
  'מִצְוֹת': 'mitzvot',
  'בְּמִצְוֹתָיו': "b'mitzvotav",
  'רְפוּאָה': 'refuah',
  'שְׁלֵמָה': 'sheleimah',
  'אֱמֶת': 'Emet',
  'הַמּוֹצִיא': 'hamotzi',
  'לֶחֶם': 'lechem',
  'הָאָרֶץ': "ha'aretz",
  'פְּרִי': "p'ri",
  'הַגָּפֶן': 'hagafen',
  'הַגֶּפֶן': 'hagefen',
  'שֶׁהֶחֱיָנוּ': 'shehecheyanu',
  'לֵישֵׁב': 'leishev',
  'בַּסֻּכָּה': 'basukkah',
  'סֶלָה': 'selah',
  'בְּסִיעְתָּא': "b'siyata",
  'דִּשְׁמַיָּא': 'dishmaya',
  'פְּלוֹנִי': 'Ploni',
  'פְּלוֹנִית': 'Plonit',
  'בֶּן': 'ben',
  'בַּת': 'bat',
  'חָכְמָה': 'chochmah',
  'וְחָכְמָה': 'vechochmah',
  'עָרְלַת': 'orlat',
  'אָזְנְךָ': 'oznecha',
  'גָּדְלוֹ': 'godlo',
  'קָדְשׁוֹ': 'kodsho',
  'קָדְשֶׁךָ': 'kodshecha',
  'קָדְשְׁךָ': 'kodshecha',
  'בְּקָדְשׁוֹ': "b'kodsho",
  'וַיְכֻלּוּ': 'Vayechulu',
  'בְּרֵאשִׁית': "b'reishit",
  'יִתְגַּדַּל': 'Yitgadal',
  'וְיִתְקַדַּשׁ': "v'yitkadash",
  'שְׁמֵהּ': "sh'mei",
  'רַבָּא': 'rabba',
  'בְּעָלְמָא': "b'alma",
  'כִרְעוּתֵהּ': "chir'utei",
  'מַלְכוּתֵהּ': 'malchutei',
  'פֻּרְקָנֵהּ': 'purkanei',
  'מְשִׁיחֵהּ': 'meshichei',
  'בְּחַיֵּיכוֹן': "b'chayeichon",
  'וּבְיוֹמֵיכוֹן': "uv'yomeichon",
  'וּבְחַיֵּי': "uv'chayei",
  'דְכָל': "d'chol",
  'בֵּית': 'beit',
  'בַּעֲגָלָא': "ba'agala",
  'וּבִזְמַן': 'uvizman',
  'קָרִיב': 'kariv',
  'וְאִמְרוּ': "v'imru",
  'יְהֵא': 'Yehei',
  'מְבָרַךְ': "m'varach",
  'לְעָלַם': "l'alam",
  'וּלְעָלְמֵי': "ul'almei",
  'עָלְמַיָּא': 'almaya',
  'דְּקֻדְשָׁא': "d'kudsha",
  'בְּרִיךְ': "b'rich",
  'לְעֵלָּא': "l'eila",
  'וּלְעֵלָּא': "ul'eila",
  'דַּאֲמִירָן': "da'amiran",
  'קֳדָם': 'kodam',
  'אֲבוּהוֹן': 'avuhon',
  'דִּי': 'di',
  'בִשְׁמַיָּא': 'vishmaya',
  'וְאַרְעָא': "v'ar'a",
  'שְׁלָמָא': "sh'lama",
  'שְׁמַיָּא': "sh'maya",
  'בִּמְרוֹמָיו': 'bimromav',
  'אֲשֶׁר': 'asher',
  'קִדְּשָׁנוּ': "kid'shanu",
  'וְצִוָּנוּ': "v'tzivanu",
  'לְהַדְלִיק': "l'hadlik",
  'חֲנֻכָּה': 'Chanukah',
  'שֶׁעָשָׂה': "she'asah",
  'נִסִּים': 'nissim',
  'לַאֲבוֹתֵינוּ': "la'avoteinu",
  'הַנֵּרוֹת': 'haneirot',
  'הַלָּלוּ': 'hallalu',
  'מָעוֹז': "Ma'oz",
  'צוּר': 'Tzur',
  'יְשׁוּעָתִי': "yeshu'ati",
  'סְפִירַת': "s'firat",
  'הָעֹמֶר': "ha'omer",
  'לָעֹמֶר': "la'omer",
  'עֹמֶר': 'omer',
  'שָׁבוּעוֹת': "shavu'ot",
  'שָׁבוּעַ': "shavu'a",
  'אָנָּא': 'Anna',
  'בְּכֹחַ': "b'choach",
  'נְטִילַת': "n'tilat",
  'יָדַיִם': 'yadayim',
  'לוּלָב': 'lulav',
  'אֻשְׁפִּיזִין': 'ushpizin',
  'עִלָּאִין': "ila'in",
  'יִזְכֹּר': 'Yizkor',
  'אֱלֹהִים': 'Elohim',
  'נִשְׁמַת': 'nishmat',
  'כֹּהֲנִים': 'Kohanim',
  'אַהֲרֹן': 'Aharon',
  'דָּוִד': 'David',
  'יוֹסֵף': 'Yosef',
  'תְּפִלִּין': 'tefillin',
  'לְהָנִיחַ': "l'haniach",
  'צִיצִית': 'tzitzit',
  'לְהִתְעַטֵּף': "l'hitateif",
  'מְזוּזָה': 'mezuzah',
  'לִקְבּוֹעַ': "likbo'a",
  'פִּדְיוֹן': 'pidyon',
  'הַבֵּן': 'haben',
  'חַלָּה': 'challah',
  'לְהַפְרִישׁ': "l'hafrish",
  'טְבִילַת': "t'vilat",
  'כֵּלִים': 'keilim',
  'כֶּלִי': 'keli',
  'לְבָנָה': 'levanah',
  'הַפְטָרָה': 'haftarah',
  'הַמַּפִּיל': 'hamapil',
  'רִבּוֹנוֹ': 'Ribono',
  'וְהִגִּיעָנוּ': "v'higi'anu",
  'וְקִיְּמָנוּ': "v'kiyemanu",
  'לַזְּמַן': 'lazman',
  'הַזֶּה': 'hazeh',
  'יְהִי': 'Yehi',
  'רָצוֹן': 'ratzon',
  'מִלְּפָנֶיךָ': "mil'fanecha",
  'יְבָרֶכְךָ': "Y'varechecha",
  'וְיִשְׁמְרֶךָ': "v'yishmerecha",
  'יָאֵר': "Ya'eir",
  'פָּנָיו': 'panav',
  'אֵלֶיךָ': 'eilecha',
  'וִיחֻנֶּךָּ': 'vichuneka',
  'יִשָּׂא': 'Yisa',
  'וְיָשֵׂם': "v'yaseim",
  'מְזוֹנוֹת': 'mezonot',
  'שֶׁהַכֹּל': 'shehakol',
  'נִהְיָה': 'nihyah',
  'בִּדְבָרוֹ': "bid'varo",
  'הָעֵץ': "ha'etz",
  'הָאֲדָמָה': "ha'adamah",
  'נְפָשׁוֹת': 'nefashot',
};

const SPECIAL_WORDS_ASHKENAZI: Record<string, string> = {
  'יְיָ': 'Adonoy',
  'ה׳': 'Hashem',
  'לַיְיָ': "la'Adonoy",
  'לַה׳': 'laHashem',
  'וַיְיָ': "va'Adonoy",
  'בַּיְיָ': "ba'Adonoy",
  'מֵיְיָ': "me'Adonoy",
  'כָּל': 'kol',
  'וְכָל': "v'chol",
  'בְּכָל': "b'chol",
  'לְכָל': "l'chol",
  'מִכָּל': 'mikol',
  'בָּרוּךְ': 'Boruch',
  'אַתָּה': 'atoh',
  'אֱלֹהֵינוּ': 'Eloheinu',
  'אֱלֹהֵיכֶם': 'Eloheichem',
  'אֱלֹהֶיךָ': 'Elohecho',
  'אֱלֹהַי': 'Elohai',
  'מֶלֶךְ': 'Melech',
  'הָעוֹלָם': "ho'olom",
  'יִשְׂרָאֵל': 'Yisroel',
  'שְׁמַע': 'Shema',
  'אֶחָד': 'Echod',
  'אָמֵן': 'Omein',
  'שַׁבָּת': 'Shabbos',
  'הַשַּׁבָּת': 'haShabbos',
  'שָׁלוֹם': 'Sholom',
  'עֲלֵיכֶם': 'aleichem',
  'יְרוּשָׁלַיִם': 'Yerusholayim',
  'אַבְרָהָם': 'Avrohom',
  'יִצְחָק': 'Yitzchok',
  'יַעֲקֹב': "Ya'akov",
  'שָׂרָה': 'Soroh',
  'רִבְקָה': 'Rivkoh',
  'רָחֵל': 'Rochel',
  'לֵאָה': "Le'oh",
  'מֹשֶׁה': 'Moshe',
  'תּוֹרָה': 'Toroh',
  'תּוֹרַת': 'Toras',
  'הַתּוֹרָה': 'haToroh',
  'מִצְוָה': 'mitzvoh',
  'מִצְוֹת': 'mitzvos',
  'בְּמִצְוֹתָיו': "b'mitzvosov",
  'רְפוּאָה': 'refuoh',
  'שְׁלֵמָה': 'sheleimoh',
  'אֱמֶת': 'Emes',
  'הַמּוֹצִיא': 'hamotzi',
  'לֶחֶם': 'lechem',
  'הָאָרֶץ': "ho'oretz",
  'פְּרִי': "p'ri",
  'הַגָּפֶן': 'hagofen',
  'הַגֶּפֶן': 'hagefen',
  'שֶׁהֶחֱיָנוּ': 'shehecheyonu',
  'לֵישֵׁב': 'leishev',
  'בַּסֻּכָּה': 'basukkoh',
  'סֶלָה': 'seloh',
  'פְּלוֹנִי': 'Ploni',
  'פְּלוֹנִית': 'Plonis',
  'בֶּן': 'ben',
  'בַּת': 'bas',
  'חָכְמָה': 'chochmoh',
  'וְחָכְמָה': 'vechochmoh',
  'עָרְלַת': 'orlas',
  'אָזְנְךָ': 'oznecho',
  'גָּדְלוֹ': 'godlo',
  'קָדְשׁוֹ': 'kodsho',
  'קָדְשֶׁךָ': 'kodshecho',
  'קָדְשְׁךָ': 'kodshecho',
  'בְּקָדְשׁוֹ': "b'kodsho",
  'וַיְכֻלּוּ': 'Vayechulu',
  'בְּרֵאשִׁית': "b'reishis",
  'יִתְגַּדַּל': 'Yisgadal',
  'וְיִתְקַדַּשׁ': "v'yiskadash",
  'שְׁמֵהּ': "sh'mei",
  'רַבָּא': 'rabbo',
  'בְּעָלְמָא': "b'olmo",
  'כִרְעוּתֵהּ': "chir'usei",
  'מַלְכוּתֵהּ': 'malchusei',
  'פֻּרְקָנֵהּ': 'purkonei',
  'מְשִׁיחֵהּ': 'meshichei',
  'בְּחַיֵּיכוֹן': "b'chayeichon",
  'וּבְיוֹמֵיכוֹן': "uv'yomeichon",
  'וּבְחַיֵּי': "uv'chayei",
  'דְכָל': "d'chol",
  'בֵּית': 'beis',
  'בַּעֲגָלָא': "ba'agolo",
  'וּבִזְמַן': 'uvizman',
  'קָרִיב': 'koriv',
  'וְאִמְרוּ': "v'imru",
  'יְהֵא': 'Yehei',
  'מְבָרַךְ': "m'vorach",
  'לְעָלַם': "l'olam",
  'וּלְעָלְמֵי': "ul'olmei",
  'עָלְמַיָּא': 'olmayo',
  'דְּקֻדְשָׁא': "d'kudsho",
  'בְּרִיךְ': "b'rich",
  'לְעֵלָּא': "l'eilo",
  'וּלְעֵלָּא': "ul'eilo",
  'דַּאֲמִירָן': "da'amiron",
  'קֳדָם': 'kodom',
  'אֲבוּהוֹן': 'avuhon',
  'דִּי': 'di',
  'בִשְׁמַיָּא': 'vishmayo',
  'וְאַרְעָא': "v'ar'o",
  'שְׁלָמָא': "sh'lomo",
  'שְׁמַיָּא': "sh'mayo",
  'בִּמְרוֹמָיו': 'bimromov',
  'אֲשֶׁר': 'asher',
  'קִדְּשָׁנוּ': "kid'shonu",
  'וְצִוָּנוּ': "v'tzivonu",
  'לְהַדְלִיק': "l'hadlik",
  'חֲנֻכָּה': 'Chanukoh',
  'שֶׁעָשָׂה': "she'osoh",
  'נִסִּים': 'nissim',
  'לַאֲבוֹתֵינוּ': "la'avoseinu",
  'הַנֵּרוֹת': 'haneiros',
  'הַלָּלוּ': 'hallolu',
  'מָעוֹז': "Mo'oz",
  'צוּר': 'Tzur',
  'יְשׁוּעָתִי': "yeshu'osi",
  'סְפִירַת': "s'firas",
  'הָעֹמֶר': "ho'omer",
  'לָעֹמֶר': "lo'omer",
  'עֹמֶר': 'omer',
  'שָׁבוּעוֹת': "shavu'os",
  'שָׁבוּעַ': "shavu'a",
  'אָנָּא': 'Onno',
  'בְּכֹחַ': "b'choach",
  'נְטִילַת': "n'tilas",
  'יָדַיִם': 'yodayim',
  'לוּלָב': 'lulov',
  'אֻשְׁפִּיזִין': 'ushpizin',
  'עִלָּאִין': "ilo'in",
  'יִזְכֹּר': 'Yizkor',
  'אֱלֹהִים': 'Elohim',
  'נִשְׁמַת': 'nishmas',
  'כֹּהֲנִים': 'Kohanim',
  'אַהֲרֹן': 'Aharon',
  'דָּוִד': 'Dovid',
  'יוֹסֵף': 'Yosef',
  'תְּפִלִּין': 'tefillin',
  'לְהָנִיחַ': "l'honiach",
  'צִיצִית': 'tzitzis',
  'לְהִתְעַטֵּף': "l'his'ateif",
  'מְזוּזָה': 'mezuzoh',
  'לִקְבּוֹעַ': "likbo'a",
  'פִּדְיוֹן': 'pidyon',
  'הַבֵּן': 'haben',
  'חַלָּה': 'challoh',
  'לְהַפְרִישׁ': "l'hafrish",
  'טְבִילַת': "t'vilas",
  'כֵּלִים': 'keilim',
  'כֶּלִי': 'keli',
  'לְבָנָה': 'levonoh',
  'הַפְטָרָה': 'haftoroh',
  'הַמַּפִּיל': 'hamapil',
  'רִבּוֹנוֹ': 'Ribono',
  'וְהִגִּיעָנוּ': "v'higi'onu",
  'וְקִיְּמָנוּ': "v'kiyemonu",
  'לַזְּמַן': 'lazman',
  'הַזֶּה': 'hazeh',
  'יְהִי': 'Yehi',
  'רָצוֹן': 'rotzon',
  'מִלְּפָנֶיךָ': "mil'fonecho",
  'יְבָרֶכְךָ': "Y'vorechecho",
  'וְיִשְׁמְרֶךָ': "v'yishmerecho",
  'יָאֵר': "Yo'eir",
  'פָּנָיו': 'ponov',
  'אֵלֶיךָ': 'eilecho',
  'וִיחֻנֶּךָּ': 'vichuneko',
  'יִשָּׂא': 'Yiso',
  'וְיָשֵׂם': "v'yoseim",
  'מְזוֹנוֹת': 'mezonos',
  'שֶׁהַכֹּל': 'shehakol',
  'נִהְיָה': 'nihyoh',
  'בִּדְבָרוֹ': "bid'voro",
  'הָעֵץ': "ho'eitz",
  'הָאֲדָמָה': "ho'adomoh",
  'נְפָשׁוֹת': 'nefoshos',
};

interface ParsedCluster {
  base: string;
  marks: string;
  hasDagesh: boolean;
  hasShin: boolean;
  hasSin: boolean;
  vowel: string;
}

const VOWEL_SET = new Set([
  SHVA,
  HATAF_SEGOL,
  HATAF_PATACH,
  HATAF_KAMATZ,
  CHIRIK,
  TZERE,
  SEGOL,
  PATACH,
  KAMATZ,
  CHOLAM,
  CHOLAM_HASER,
  KUBUTZ,
  KAMATZ_KATAN,
]);

function parseHebrewWord(word: string): ParsedCluster[] {
  const clusters: ParsedCluster[] = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const code = ch.charCodeAt(0);
    if (code >= 0x05d0 && code <= 0x05ea) {
      clusters.push({
        base: ch,
        marks: '',
        hasDagesh: false,
        hasShin: false,
        hasSin: false,
        vowel: '',
      });
    } else if (code >= 0x0591 && code <= 0x05c7 && clusters.length > 0) {
      const cur = clusters[clusters.length - 1];
      cur.marks += ch;
      if (ch === DAGESH) cur.hasDagesh = true;
      else if (ch === SHIN_DOT) cur.hasShin = true;
      else if (ch === SIN_DOT) cur.hasSin = true;
      else if (VOWEL_SET.has(ch)) {
        // Prefer full vowel over shva if both somehow present
        if (!cur.vowel || cur.vowel === SHVA) {
          cur.vowel = ch;
        }
      }
    }
  }
  return clusters;
}

function transliterateConsonant(
  cluster: ParsedCluster,
  isAshkenazi: boolean,
  isFirst: boolean,
  isLast: boolean
): string {
  const { base, hasDagesh, hasSin } = cluster;
  switch (base) {
    case 'א':
      return isFirst || isLast ? '' : "'";
    case 'ב':
      return hasDagesh ? 'b' : 'v';
    case 'ג':
      return 'g';
    case 'ד':
      return 'd';
    case 'ה':
      if (isLast && !hasDagesh && !cluster.vowel) return 'h';
      return 'h';
    case 'ו':
      return 'v';
    case 'ז':
      return 'z';
    case 'ח':
      return 'ch';
    case 'ט':
      return 't';
    case 'י':
      return 'y';
    case 'כ':
    case 'ך':
      return hasDagesh ? 'k' : 'ch';
    case 'ל':
      return 'l';
    case 'מ':
    case 'ם':
      return 'm';
    case 'נ':
    case 'ן':
      return 'n';
    case 'ס':
      return 's';
    case 'ע':
      return isFirst || isLast ? '' : "'";
    case 'פ':
    case 'ף':
      return hasDagesh ? 'p' : 'f';
    case 'צ':
    case 'ץ':
      return 'tz';
    case 'ק':
      return 'k';
    case 'ר':
      return 'r';
    case 'ש':
      return hasSin ? 's' : 'sh';
    case 'ת':
      if (isAshkenazi && !hasDagesh) return 's';
      return 't';
    default:
      return '';
  }
}

function transliterateVowel(
  vowel: string,
  isAshkenazi: boolean,
  nextCluster: ParsedCluster | undefined
): string {
  switch (vowel) {
    case PATACH:
    case HATAF_PATACH:
      return 'a';
    case KAMATZ:
      return isAshkenazi ? 'o' : 'a';
    case KAMATZ_KATAN:
    case HATAF_KAMATZ:
      return 'o';
    case SEGOL:
    case HATAF_SEGOL:
      return 'e';
    case TZERE:
      if (nextCluster && nextCluster.base === 'י' && !nextCluster.vowel && !nextCluster.hasDagesh) {
        return 'ei';
      }
      return isAshkenazi ? 'ei' : 'e';
    case CHIRIK:
      return 'i';
    case CHOLAM:
    case CHOLAM_HASER:
      return isAshkenazi ? 'o' : 'o';
    case KUBUTZ:
      return 'u';
    default:
      return '';
  }
}

function transliterateWordLatin(rawWord: string, isAshkenazi: boolean): string {
  // Preserve leading/trailing punctuation
  const match = rawWord.match(/^([^\u0590-\u05FF׳״]*)([\u0590-\u05FF׳״]+)([^\u0590-\u05FF׳״]*)$/);
  if (!match) return rawWord;

  const [, prefix, core, suffix] = match;

  // Check exact dictionary match (strip cantillation marks only, keep nikud)
  const dict = isAshkenazi ? SPECIAL_WORDS_ASHKENAZI : SPECIAL_WORDS_SEPHARDI;
  const cleanedKey = core.replace(/[\u0591-\u05AF]/g, '');
  if (dict[cleanedKey]) {
    return `${prefix}${dict[cleanedKey]}${suffix}`;
  }

  // Handle maqaf-joined words recursively (e.g., עַל־יְדֵי)
  if (core.includes('־')) {
    const parts = core.split('־').map((p) => transliterateWordLatin(p, isAshkenazi));
    return `${prefix}${parts.join('-')}${suffix}`;
  }

  const clusters = parseHebrewWord(cleanedKey);
  if (clusters.length === 0) return rawWord;

  let out = '';
  for (let i = 0; i < clusters.length; i++) {
    const c = clusters[i];
    const prev = i > 0 ? clusters[i - 1] : undefined;
    const next = i < clusters.length - 1 ? clusters[i + 1] : undefined;
    const isFirst = i === 0;
    const isLast = i === clusters.length - 1;

    // Mater lectionis: Vav as Shuruk (וּ) or Cholam Male (וֹ)
    if (c.base === 'ו' && !isFirst && c.hasDagesh && !c.vowel) {
      out += 'u';
      continue;
    }
    if (c.base === 'ו' && !isFirst && (c.vowel === CHOLAM || c.vowel === CHOLAM_HASER)) {
      out += 'o';
      continue;
    }
    // Initial Vav with Shuruk (וּבְ...) = "u"
    if (c.base === 'ו' && isFirst && c.hasDagesh && !c.vowel) {
      out += 'u';
      continue;
    }

    // Mater lectionis: silent Yud after Chirik, Tzere, or Segol
    if (
      c.base === 'י' &&
      !c.vowel &&
      !c.hasDagesh &&
      prev &&
      (prev.vowel === CHIRIK || prev.vowel === TZERE || prev.vowel === SEGOL)
    ) {
      // Already handled in vowel (ei or i)
      continue;
    }

    // Final Yud after Kamatz/Patach (e.g., אֱלֹהַי, אֲדֹנָי) -> "i"
    if (
      c.base === 'י' &&
      !c.vowel &&
      !c.hasDagesh &&
      prev &&
      (prev.vowel === PATACH || prev.vowel === KAMATZ)
    ) {
      out += 'i';
      continue;
    }

    // Silent Yud in plural suffix ָיו (e.g., מִצְוֹתָיו -> av)
    if (
      c.base === 'י' &&
      !c.vowel &&
      !c.hasDagesh &&
      prev &&
      prev.vowel === KAMATZ &&
      next &&
      next.base === 'ו' &&
      !next.vowel
    ) {
      continue;
    }

    // Silent final Alef
    if (c.base === 'א' && isLast && !c.vowel) {
      continue;
    }

    // Silent final He after Kamatz, Segol, Tzere, Cholam
    if (
      c.base === 'ה' &&
      isLast &&
      !c.vowel &&
      !c.hasDagesh &&
      prev &&
      (prev.vowel === KAMATZ || prev.vowel === SEGOL || prev.vowel === TZERE || prev.vowel === CHOLAM)
    ) {
      if (prev.vowel === KAMATZ) out += 'h';
      continue;
    }

    // Patach Genuvah: final ח, ע, or הּ with patach (e.g. רוּחַ -> ruach, שָׁמֹעַ -> shamoa)
    if (
      isLast &&
      c.vowel === PATACH &&
      (c.base === 'ח' || c.base === 'ע' || (c.base === 'ה' && c.hasDagesh))
    ) {
      const cons = c.base === 'ח' ? 'ch' : c.base === 'ה' ? 'h' : '';
      out += 'a' + cons;
      continue;
    }

    const cons = transliterateConsonant(c, isAshkenazi, isFirst, isLast);
    out += cons;

    // Vowel handling
    if (c.vowel === SHVA) {
      // Shva Na: at start of word, or after another Shva, or when consonant has Dagesh Chazak (not first)
      const isShvaNa =
        isFirst ||
        (prev && prev.vowel === SHVA) ||
        (!isFirst &&
          !isLast &&
          c.hasDagesh &&
          !['ב', 'ג', 'ד', 'כ', 'פ', 'ת'].includes(c.base));
      if (isShvaNa && !isLast) {
        out += 'e';
      }
    } else if (c.vowel) {
      out += transliterateVowel(c.vowel, isAshkenazi, next);
    }
  }

  // Clean up duplicate apostrophes or awkward leading/trailing apostrophes
  out = out.replace(/^'+|'+$/g, '').replace(/'{2,}/g, "'");
  if (!out && cleanedKey.replace(NIKUD_RANGE, '').length > 0) {
    return rawWord;
  }

  return `${prefix}${out}${suffix}`;
}

function latinToCyrillicPhonetic(latin: string): string {
  // Ordered digraphs first, then single letters
  let s = latin;
  s = s.replace(/Sh/g, 'Ш').replace(/sh/g, 'ш');
  s = s.replace(/Ch/g, 'Х').replace(/ch/g, 'х');
  s = s.replace(/Tz/g, 'Ц').replace(/tz/g, 'ц');
  s = s.replace(/Ye/g, 'Е').replace(/ye/g, 'е');
  s = s.replace(/Ya/g, 'Я').replace(/ya/g, 'я');
  s = s.replace(/Yu/g, 'Ю').replace(/yu/g, 'ю');
  s = s.replace(/Yo/g, 'Йо').replace(/yo/g, 'йо');
  s = s.replace(/Ei/g, 'Эй').replace(/ei/g, 'эй');
  s = s.replace(/Ai/g, 'Ай').replace(/ai/g, 'ай');
  s = s.replace(/Oi/g, 'Ой').replace(/oi/g, 'ой');
  s = s.replace(/Oy/g, 'Ой').replace(/oy/g, 'ой');

  const charMap: Record<string, string> = {
    A: 'А', a: 'а',
    B: 'Б', b: 'б',
    V: 'В', v: 'в',
    G: 'Г', g: 'г',
    D: 'Д', d: 'д',
    E: 'Э', e: 'е',
    Z: 'З', z: 'з',
    I: 'И', i: 'и',
    Y: 'Й', y: 'й',
    K: 'К', k: 'к',
    L: 'Л', l: 'л',
    M: 'М', m: 'м',
    N: 'Н', n: 'н',
    O: 'О', o: 'о',
    P: 'П', p: 'п',
    R: 'Р', r: 'р',
    S: 'С', s: 'с',
    T: 'Т', t: 'т',
    U: 'У', u: 'у',
    F: 'Ф', f: 'ф',
    H: 'Г', h: 'г',
  };

  let res = '';
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    // Final 'h' after vowel is silent in Hebrew transliteration (e.g. Sarah -> Сара)
    if ((ch === 'h' || ch === 'H') && (i === s.length - 1 || /[\s.,;:!?()[\]"'—-]/.test(s[i + 1]))) {
      continue;
    }
    res += charMap[ch] ?? ch;
  }
  return res.replace(/'/g, '');
}

const BRACKET_CUE_MAP: Record<string, Record<TransliterationStyle, string>> = {
  '[חַזָּן:]': { sephardi: '[Chazzan:]', ashkenazi: '[Chazzan:]', cyrillic: '[Хазан:]' },
  '[ש״ץ:]': { sephardi: '[Leader:]', ashkenazi: '[Leader:]', cyrillic: '[Ведущий:]' },
  '[כֹּהֲנִים:]': { sephardi: '[Kohanim:]', ashkenazi: '[Kohanim:]', cyrillic: '[Коэны:]' },
  '[קָהָל:]': { sephardi: '[Cong.:]', ashkenazi: '[Cong.:]', cyrillic: '[Общ.:]' },
  '[קָהָל וְש״ץ:]': { sephardi: '[Cong. & Leader:]', ashkenazi: '[Cong. & Leader:]', cyrillic: '[Общ. и ведущий:]' },
  '[אָב:]': { sephardi: '[Father:]', ashkenazi: '[Father:]', cyrillic: '[Отец:]' },
  '[כֹּהֵן:]': { sephardi: '[Kohen:]', ashkenazi: '[Kohen:]', cyrillic: '[Коэн:]' },
  '[עוֹנִים: אָמֵן]': { sephardi: '[Cong.: Amen]', ashkenazi: '[Cong.: Omein]', cyrillic: '[Общ.: Амен]' },
  '[קָהָל: אָמֵן]': { sephardi: '[Cong.: Amen]', ashkenazi: '[Cong.: Omein]', cyrillic: '[Общ.: Амен]' },
  '[קָהָל: כֵּן יְהִי רָצוֹן]': { sephardi: '[Cong.: Kein Yehi Ratzon]', ashkenazi: '[Cong.: Kein Yehi Rotzon]', cyrillic: '[Общ.: Кен еги рацон]' },
  '[קָהָל: בָּרוּךְ הוּא וּבָרוּךְ שְׁמוֹ]': { sephardi: '[Cong.: Baruch Hu uVaruch Shemo]', ashkenazi: '[Cong.: Boruch Hu uVoruch Shemo]', cyrillic: '[Общ.: Барух Гу у-Варух Шемо]' },
  '[ג׳ פְּעָמִים]': { sephardi: '[3 times]', ashkenazi: '[3 times]', cyrillic: '[3 раза]' },
};

/**
 * Transliterates Hebrew text (with nikud) into readable phonetic transliteration
 * in Sephardi, Ashkenazi, or Cyrillic phonetic style.
 */
export function transliterateHebrew(
  text: string,
  style: TransliterationStyle = 'sephardi'
): string {
  if (!text) return '';
  const isAshkenazi = style === 'ashkenazi';

  // Split around bracketed speaker cues so cues map cleanly instead of literal Hebrew translit
  const segments = text.split(/(\[[^\]]+\])/g);
  return segments
    .map((segment) => {
      if (!segment) return '';
      if (segment.startsWith('[') && segment.endsWith(']')) {
        const mapped = BRACKET_CUE_MAP[segment];
        if (mapped) return mapped[style];
        // Otherwise transliterate interior cleanly
        const inner = segment.slice(1, -1);
        return `[${transliteratePlainHebrew(inner, isAshkenazi, style)}]`;
      }
      return transliteratePlainHebrew(segment, isAshkenazi, style);
    })
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

function transliteratePlainHebrew(
  text: string,
  isAshkenazi: boolean,
  style: TransliterationStyle
): string {
  const words = text.split(/(\s+)/);
  const latin = words
    .map((token) => {
      if (/^\s+$/.test(token)) return token;
      return transliterateWordLatin(token, isAshkenazi);
    })
    .join('');

  if (style === 'cyrillic') {
    return latinToCyrillicPhonetic(latin);
  }
  return latin;
}
