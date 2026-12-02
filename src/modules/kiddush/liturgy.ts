import { Nusach } from '../../types/card';
import { YomTovFestival } from './types';

export interface ShalomAleichemData {
  hebrewTitle: string;
  englishTitle: string;
  repeatNoteHebrew: string;
  repeatNoteEnglish: string;
  stanzas: {
    id: string;
    hebrew: string;
    english: string;
  }[];
  closingVersesHebrew: string;
  closingVersesEnglish: string;
}

export interface EshetChayilVerse {
  letter: string;
  hebrew: string;
  english: string;
}

export interface ShabbatNightKiddushData {
  hebrewTitle: string;
  englishTitle: string;
  silentIntroHebrew?: string;
  silentIntroNoteHebrew?: string;
  silentIntroNoteEnglish?: string;
  vayechuluHebrew: string;
  vayechuluEnglish: string;
  savriHebrew: string;
  savriResponseHebrew: string;
  hagafenHebrew: string;
  hagafenEnglish: string;
  sanctificationHebrew: string;
  sanctificationEnglish: string;
}

export interface ShabbatDayKiddushData {
  hebrewTitle: string;
  englishTitle: string;
  imTashivHebrew: string;
  imTashivEnglish: string;
  veshamruHebrew: string;
  veshamruEnglish: string;
  zachorHebrew: string;
  zachorEnglish: string;
  savriHebrew: string;
  savriResponseHebrew: string;
  hagafenHebrew: string;
  hagafenEnglish: string;
}

export interface YomTovFestivalOption {
  id: YomTovFestival;
  label: string;
  hebrewLabel: string;
  insertHebrew: string;
  insertEnglish: string;
}

export const YOM_TOV_FESTIVALS: YomTovFestivalOption[] = [
  {
    id: 'all_festivals',
    label: 'All Festivals (Year-Round)',
    hebrewLabel: 'כָּל הַמּוֹעֲדִים',
    insertHebrew: '',
    insertEnglish: '',
  },
  {
    id: 'pesach',
    label: 'Pesach (Passover)',
    hebrewLabel: 'חַג הַמַּצּוֹת',
    insertHebrew: 'חַג הַמַּצּוֹת הַזֶּה, זְמַן חֵרוּתֵנוּ',
    insertEnglish: 'this Festival of Matzot, the season of our freedom',
  },
  {
    id: 'shavuot',
    label: 'Shavuot',
    hebrewLabel: 'חַג הַשָּׁבוּעוֹת',
    insertHebrew: 'חַג הַשָּׁבוּעוֹת הַזֶּה, זְמַן מַתַּן תּוֹרָתֵנוּ',
    insertEnglish: 'this Festival of Weeks, the season of the giving of our Torah',
  },
  {
    id: 'sukkot',
    label: 'Sukkot',
    hebrewLabel: 'חַג הַסֻּכּוֹת',
    insertHebrew: 'חַג הַסֻּכּוֹת הַזֶּה, זְמַן שִׂמְחָתֵנוּ',
    insertEnglish: 'this Festival of Sukkot, the season of our rejoicing',
  },
  {
    id: 'shemini_atzeret',
    label: 'Shemini Atzeret / Simchat Torah',
    hebrewLabel: 'שְׁמִינִי עֲצֶרֶת',
    insertHebrew: 'הַשְּׁמִינִי חַג הָעֲצֶרֶת הַזֶּה, זְמַן שִׂמְחָתֵנוּ',
    insertEnglish: 'this Eighth Day Festival of Assembly, the season of our rejoicing',
  },
  {
    id: 'rosh_hashanah',
    label: 'Rosh Hashanah',
    hebrewLabel: 'רֹאשׁ הַשָּׁנָה',
    insertHebrew: 'הַזִּכָּרוֹן הַזֶּה, יוֹם תְּרוּעָה',
    insertEnglish: 'this Day of Remembrance, a day of sounding the Shofar',
  },
];

export interface YomTovNightKiddushData {
  hebrewTitle: string;
  englishTitle: string;
  shabbatNoteHebrew: string;
  shabbatNoteEnglish: string;
  savriHebrew: string;
  savriResponseHebrew: string;
  hagafenHebrew: string;
  hagafenEnglish: string;
  openingHebrew: string;
  openingEnglish: string;
  festivalCues?: {
    labelHebrew: string;
    labelEnglish: string;
    textHebrew: string;
    textEnglish: string;
  }[];
  selectedFestivalHebrew?: string;
  selectedFestivalEnglish?: string;
  closingHebrew: string;
  closingEnglish: string;
  shehecheyanuHebrew: string;
  shehecheyanuEnglish: string;
  leishevBaSukkahHebrew: string;
  leishevBaSukkahEnglish: string;
}

export interface YomTovDayKiddushData {
  hebrewTitle: string;
  englishTitle: string;
  shabbatNoteHebrew: string;
  shabbatNoteEnglish: string;
  shabbatInlinePrefixHebrew?: string;
  shabbatInlinePrefixEnglish?: string;
  versesHebrew: string;
  versesEnglish: string;
  roshHashanahCueHebrew?: string;
  roshHashanahCueEnglish?: string;
  savriHebrew: string;
  savriResponseHebrew: string;
  hagafenHebrew: string;
  hagafenEnglish: string;
}

export interface SukkahBlessingData {
  hebrewTitle: string;
  englishTitle: string;
  hebrewText: string;
  englishText: string;
  orderNoteHebrew: string;
  orderNoteEnglish: string;
  beforeShehecheyanu: boolean;
}

export interface TableBlessingsData {
  hebrewTitle: string;
  englishTitle: string;
  netilatLabelHebrew: string;
  netilatLabelEnglish: string;
  netilatHebrew: string;
  netilatEnglish: string;
  hamotziLabelHebrew: string;
  hamotziLabelEnglish: string;
  hamotziHebrew: string;
  hamotziEnglish: string;
}

export function getShalomAleichem(nusach: Nusach): ShalomAleichemData {
  const usesMiMelech =
    nusach === 'sefard' || nusach === 'edot_hamizrach' || nusach === 'yemenite';
  const kingPhrase = usesMiMelech
    ? 'מִמֶּלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא:'
    : 'מֶלֶךְ מַלְכֵי הַמְּלָכִים הַקָּדוֹשׁ בָּרוּךְ הוּא:';
  const includeBeshivtechem = nusach === 'edot_hamizrach' || nusach === 'yemenite';

  const stanzas = [
    {
      id: 'shalom',
      hebrew: `שָׁלוֹם עֲלֵיכֶם מַלְאֲכֵי הַשָּׁרֵת מַלְאֲכֵי עֶלְיוֹן, ${kingPhrase}`,
      english:
        'Peace be upon you, ministering angels, angels of the Most High, from the Supreme King of Kings, the Holy One, blessed be He.',
    },
    {
      id: 'boachem',
      hebrew: `בּוֹאֲכֶם לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן, ${kingPhrase}`,
      english:
        'May your coming be in peace, angels of peace, angels of the Most High, from the Supreme King of Kings, the Holy One, blessed be He.',
    },
    {
      id: 'barchuni',
      hebrew: `בָּרְכוּנִי לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן, ${kingPhrase}`,
      english:
        'Bless me with peace, angels of peace, angels of the Most High, from the Supreme King of Kings, the Holy One, blessed be He.',
    },
    ...(includeBeshivtechem
      ? [
          {
            id: 'beshivtechem',
            hebrew: `בְּשִׁבְתְּכֶם לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן, ${kingPhrase}`,
            english:
              'May your dwelling be in peace, angels of peace, angels of the Most High, from the Supreme King of Kings, the Holy One, blessed be He.',
          },
        ]
      : []),
    {
      id: 'tzeitchem',
      hebrew: `צֵאתְכֶם לְשָׁלוֹם מַלְאֲכֵי הַשָּׁלוֹם מַלְאֲכֵי עֶלְיוֹן, ${kingPhrase}`,
      english:
        'May your departure be in peace, angels of peace, angels of the Most High, from the Supreme King of Kings, the Holy One, blessed be He.',
    },
  ];

  return {
    hebrewTitle: 'שָׁלוֹם עֲלֵיכֶם',
    englishTitle: 'Shalom Aleichem',
    repeatNoteHebrew: '(אוֹמְרִים כָּל בַּיִת ג׳ פְּעָמִים)',
    repeatNoteEnglish: 'Each stanza is recited three times',
    stanzas,
    closingVersesHebrew:
      'כִּי מַלְאָכָיו יְצַוֶּה לָּךְ לִשְׁמָרְךָ בְּכָל דְּרָכֶיךָ: יְיָ יִשְׁמָר צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד עוֹלָם:',
    closingVersesEnglish:
      'For He will command His angels concerning you, to guard you in all your ways. The L-rd will guard your going out and your coming in, from now and forever.',
  };
}

export const ESHET_CHAYIL_VERSES: EshetChayilVerse[] = [
  {
    letter: 'א',
    hebrew: 'אֵשֶׁת חַיִל מִי יִמְצָא, וְרָחֹק מִפְּנִינִים מִכְרָהּ:',
    english: 'A woman of valor, who can find? Her worth is far above rubies.',
  },
  {
    letter: 'ב',
    hebrew: 'בָּטַח בָּהּ לֵב בַּעְלָהּ, וְשָׁלָל לֹא יֶחְסָר:',
    english: 'The heart of her husband trusts in her, and he will have no lack of gain.',
  },
  {
    letter: 'ג',
    hebrew: 'גְּמָלַתְהוּ טוֹב וְלֹא רָע, כֹּל יְמֵי חַיֶּיהָ:',
    english: 'She rewards him with good and not evil all the days of her life.',
  },
  {
    letter: 'ד',
    hebrew: 'דָּרְשָׁה צֶמֶר וּפִשְׁתִּים, וַתַּעַשׂ בְּחֵפֶץ כַּפֶּיהָ:',
    english: 'She seeks wool and flax, and works willingly with her hands.',
  },
  {
    letter: 'ה',
    hebrew: 'הָיְתָה כָּאֳנִיּוֹת סוֹחֵר, מִמֶּרְחָק תָּבִיא לַחְמָהּ:',
    english: 'She is like the merchant ships; she brings her food from afar.',
  },
  {
    letter: 'ו',
    hebrew: 'וַתָּקָם בְּעוֹד לַיְלָה, וַתִּתֵּן טֶרֶף לְבֵיתָהּ וְחֹק לְנַעֲרֹתֶיהָ:',
    english: 'She rises while it is yet night, giving sustenance to her household and a portion to her maidens.',
  },
  {
    letter: 'ז',
    hebrew: 'זָמְמָה שָׂדֶה וַתִּקָּחֵהוּ, מִפְּרִי כַפֶּיהָ נָטְעָה כָּרֶם:',
    english: 'She considers a field and buys it; with the fruit of her hands she plants a vineyard.',
  },
  {
    letter: 'ח',
    hebrew: 'חָגְרָה בְעוֹז מָתְנֶיהָ, וַתְּאַמֵּץ זְרוֹעֹתֶיהָ:',
    english: 'She girds her loins with strength, and makes her arms strong.',
  },
  {
    letter: 'ט',
    hebrew: 'טָעֲמָה כִּי טוֹב סַחְרָהּ, לֹא יִכְבֶּה בַלַּיְלָה נֵרָהּ:',
    english: 'She perceives that her merchandise is good; her lamp does not go out at night.',
  },
  {
    letter: 'י',
    hebrew: 'יָדֶיהָ שִׁלְּחָה בַכִּישׁוֹר, וְכַפֶּיהָ תָּמְכוּ פָלֶךְ:',
    english: 'She stretches out her hands to the distaff, and her palms hold the spindle.',
  },
  {
    letter: 'כ',
    hebrew: 'כַּפָּהּ פָּרְשָׂה לֶעָנִי, וְיָדֶיהָ שִׁלְּחָה לָאֶבְיוֹן:',
    english: 'She opens her hand to the poor, and extends her hands to the needy.',
  },
  {
    letter: 'ל',
    hebrew: 'לֹא תִירָא לְבֵיתָהּ מִשָּׁלֶג, כִּי כָל בֵּיתָהּ לָבֻשׁ שָׁנִים:',
    english: 'She fears not snow for her household, for all her household is clothed in scarlet wool.',
  },
  {
    letter: 'מ',
    hebrew: 'מַרְבַדִּים עָשְׂתָה לָּהּ, שֵׁשׁ וְאַרְגָּמָן לְבוּשָׁהּ:',
    english: 'She makes tapestries for herself; fine linen and purple are her clothing.',
  },
  {
    letter: 'נ',
    hebrew: 'נוֹדָע בַּשְּׁעָרִים בַּעְלָהּ, בְּשִׁבְתּוֹ עִם זִקְנֵי אָרֶץ:',
    english: 'Her husband is known at the gates when he sits among the elders of the land.',
  },
  {
    letter: 'ס',
    hebrew: 'סָדִין עָשְׂתָה וַתִּמְכֹּר, וַחֲגוֹר נָתְנָה לַכְּנַעֲנִי:',
    english: 'She makes fine linen garments and sells them, and supplies belts to the merchant.',
  },
  {
    letter: 'ע',
    hebrew: 'עוֹז וְהָדָר לְבוּשָׁהּ, וַתִּשְׂחַק לְיוֹם אַחֲרוֹן:',
    english: 'Strength and dignity are her clothing, and she smiles at the day to come.',
  },
  {
    letter: 'פ',
    hebrew: 'פִּיהָ פָּתְחָה בְחָכְמָה, וְתוֹרַת חֶסֶד עַל לְשׁוֹנָהּ:',
    english: 'She opens her mouth with wisdom, and the teaching of kindness is on her tongue.',
  },
  {
    letter: 'צ',
    hebrew: 'צוֹפִיָּה הֲלִיכוֹת בֵּיתָהּ, וְלֶחֶם עַצְלוּת לֹא תֹאכֵל:',
    english: 'She watches over the ways of her household, and does not eat the bread of idleness.',
  },
  {
    letter: 'ק',
    hebrew: 'קָמוּ בָנֶיהָ וַיְאַשְּׁרוּהָ, בַּעְלָהּ וַיְהַלְלָהּ:',
    english: 'Her children rise up and praise her; her husband too extols her:',
  },
  {
    letter: 'ר',
    hebrew: 'רַבּוֹת בָּנוֹת עָשׂוּ חָיִל, וְאַתְּ עָלִית עַל כֻּלָּנָה:',
    english: '“Many daughters have acted with valor, but you have surpassed them all.”',
  },
  {
    letter: 'ש',
    hebrew: 'שֶׁקֶר הַחֵן וְהֶבֶל הַיֹּפִי, אִשָּׁה יִרְאַת יְיָ הִיא תִתְהַלָּל:',
    english: 'Grace is deceitful and beauty is fleeting; a woman who fears the L-rd, she shall be praised.',
  },
  {
    letter: 'ת',
    hebrew: 'תְּנוּ לָהּ מִפְּרִי יָדֶיהָ, וִיהַלְלוּהָ בַשְּׁעָרִים מַעֲשֶׂיהָ:',
    english: 'Give her of the fruit of her hands, and let her deeds praise her at the gates.',
  },
];

export function getShabbatNightKiddush(nusach: Nusach): ShabbatNightKiddushData {
  const silentIntroHebrew = 'וַיְהִי עֶרֶב וַיְהִי בֹקֶר';
  const vayechuluCore =
    'יוֹם הַשִּׁשִּׁי: וַיְכֻלּוּ הַשָּׁמַיִם וְהָאָרֶץ וְכָל צְבָאָם: וַיְכַל אֱלֹהִים בַּיּוֹם הַשְּׁבִיעִי מְלַאכְתּוֹ אֲשֶׁר עָשָׂה, וַיִּשְׁבֹּת בַּיּוֹם הַשְּׁבִיעִי מִכָּל מְלַאכְתּוֹ אֲשֶׁר עָשָׂה: וַיְבָרֶךְ אֱלֹהִים אֶת יוֹם הַשְּׁבִיעִי וַיְקַדֵּשׁ אֹתוֹ, כִּי בוֹ שָׁבַת מִכָּל מְלַאכְתּוֹ אֲשֶׁר בָּרָא אֱלֹהִים לַעֲשׂוֹת:';

  const vayechuluEnglish =
    'It was evening and it was morning, the sixth day. Thus the heavens and the earth were finished, and all their array. By the seventh day G-d completed His work which He had made, and He ceased on the seventh day from all His work which He had made. And G-d blessed the seventh day and sanctified it, because on it He ceased from all His work which G-d had created to make.';

  const savriHebrew =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'סַבְרִי מָרָנָן:'
      : 'סַבְרִי מָרָנָן וְרַבָּנָן וְרַבּוֹתַי:';

  const hagafenHebrew =
    nusach === 'yemenite'
      ? 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגֶּפֶן:'
      : 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן:';

  const sanctificationByNusach: Record<Nusach, string> = {
    ashkenaz:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. כִּי הוּא יוֹם תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת:',
    sefard:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. כִּי הוּא יוֹם תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת:',
    chabad_ari:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת:',
    edot_hamizrach:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת:',
    yemenite:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְרָצָה בָנוּ, וְשַׁבַּת קָדְשׁוֹ בְּאַהֲבָה וּבְרָצוֹן הִנְחִילָנוּ, זִכָּרוֹן לְמַעֲשֵׂה בְרֵאשִׁית. תְּחִלָּה לְמִקְרָאֵי קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, וְשַׁבַּת קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן הִנְחַלְתָּנוּ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת:',
  };

  return {
    hebrewTitle: 'קִדּוּשׁ לְלֵיל שַׁבָּת',
    englishTitle: 'Friday Night Shabbat Kiddush',
    silentIntroHebrew,
    silentIntroNoteHebrew: nusach === 'ashkenaz' ? '(בְּקוֹל אוֹ בְּלַחַשׁ)' : '(בְּלַחַשׁ)',
    silentIntroNoteEnglish: nusach === 'ashkenaz' ? 'Quietly or aloud' : 'Recited quietly',
    vayechuluHebrew: vayechuluCore,
    vayechuluEnglish,
    savriHebrew,
    savriResponseHebrew: '(לְחַיִּים)',
    hagafenHebrew,
    hagafenEnglish: 'Blessed are You, L-rd our G-d, King of the universe, Who creates the fruit of the vine.',
    sanctificationHebrew: sanctificationByNusach[nusach],
    sanctificationEnglish:
      'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments and desired us, and lovingly and willingly gave us His holy Shabbat as a heritage, a remembrance of the work of Creation. It is the foremost of the holy convocations, a remembrance of the Exodus from Egypt. For You have chosen us and sanctified us from all peoples, and Your holy Shabbat in love and favor You have given us as a heritage. Blessed are You, L-rd, Who sanctifies the Shabbat.',
  };
}

export function getShabbatDayKiddush(nusach: Nusach): ShabbatDayKiddushData {
  const savriHebrew =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'סַבְרִי מָרָנָן:'
      : 'סַבְרִי מָרָנָן וְרַבָּנָן וְרַבּוֹתַי:';

  const hagafenHebrew =
    nusach === 'yemenite'
      ? 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגֶּפֶן:'
      : 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן:';

  return {
    hebrewTitle: 'קִדּוּשׁ לְיוֹם הַשַּׁבָּת',
    englishTitle: 'Shabbat Day Kiddush (Kiddusha Rabba)',
    imTashivHebrew:
      'אִם תָּשִׁיב מִשַּׁבָּת רַגְלֶךָ, עֲשׂוֹת חֲפָצֶיךָ בְּיוֹם קָדְשִׁי, וְקָרָאתָ לַשַּׁבָּת עֹנֶג לִקְדוֹשׁ יְיָ מְכֻבָּד, וְכִבַּדְתּוֹ מֵעֲשׂוֹת דְּרָכֶיךָ, מִמְּצוֹא חֶפְצְךָ וְדַבֵּר דָּבָר: אָז תִּתְעַנַּג עַל יְיָ, וְהִרְכַּבְתִּיךָ עַל בָּמֳתֵי אָרֶץ, וְהַאֲכַלְתִּיךָ נַחֲלַת יַעֲקֹב אָבִיךָ, כִּי פִי יְיָ דִּבֵּר:',
    imTashivEnglish:
      'If you restrain your foot because of the Shabbat, from pursuing your affairs on My holy day; and call the Shabbat a delight, the holy day of the L-rd honored; and honor it by not doing your own ways, nor seeking your own affairs, nor speaking mundane words—then you shall delight in the L-rd, and I will cause you to ride upon the heights of the earth, and feed you the heritage of Jacob your father, for the mouth of the L-rd has spoken.',
    veshamruHebrew:
      'וְשָׁמְרוּ בְנֵי יִשְׂרָאֵל אֶת הַשַּׁבָּת, לַעֲשׂוֹת אֶת הַשַּׁבָּת לְדֹרֹתָם בְּרִית עוֹלָם: בֵּינִי וּבֵין בְּנֵי יִשְׂרָאֵל אוֹת הִוא לְעֹלָם, כִּי שֵׁשֶׁת יָמִים עָשָׂה יְיָ אֶת הַשָּׁמַיִם וְאֶת הָאָרֶץ, וּבַיּוֹם הַשְּׁבִיעִי שָׁבַת וַיִּנָּפַשׁ:',
    veshamruEnglish:
      'The Children of Israel shall keep the Shabbat, to observe the Shabbat throughout their generations as an everlasting covenant. Between Me and the Children of Israel it is a sign forever, that in six days the L-rd made the heavens and the earth, and on the seventh day He ceased and rested.',
    zachorHebrew:
      'זָכוֹר אֶת יוֹם הַשַּׁבָּת לְקַדְּשׁוֹ: שֵׁשֶׁת יָמִים תַּעֲבֹד וְעָשִׂיתָ כָּל מְלַאכְתֶּךָ: וְיוֹם הַשְּׁבִיעִי שַׁבָּת לַיְיָ אֱלֹהֶיךָ, לֹא תַעֲשֶׂה כָל מְלָאכָה אַתָּה וּבִנְךָ וּבִתֶּךָ עַבְדְּךָ וַאֲמָתְךָ וּבְהֶמְתֶּךָ וְגֵרְךָ אֲשֶׁר בִּשְׁעָרֶיךָ: כִּי שֵׁשֶׁת יָמִים עָשָׂה יְיָ אֶת הַשָּׁמַיִם וְאֶת הָאָרֶץ אֶת הַיָּם וְאֶת כָּל אֲשֶׁר בָּם וַיָּנַח בַּיּוֹם הַשְּׁבִיעִי. עַל כֵּן בֵּרַךְ יְיָ אֶת יוֹם הַשַּׁבָּת וַיְקַדְּשֵׁהוּ:',
    zachorEnglish:
      'Remember the Shabbat day to sanctify it. Six days shall you labor and do all your work, but the seventh day is Shabbat to the L-rd your G-d; you shall do no work... For in six days the L-rd made heaven and earth, the sea and all that is in them, and rested on the seventh day; therefore the L-rd blessed the Shabbat day and sanctified it.',
    savriHebrew,
    savriResponseHebrew: '(לְחַיִּים)',
    hagafenHebrew,
    hagafenEnglish: 'Blessed are You, L-rd our G-d, King of the universe, Who creates the fruit of the vine.',
  };
}

export function getYomTovNightKiddush(
  nusach: Nusach,
  festival: YomTovFestival,
  onShabbat: boolean
): YomTovNightKiddushData {
  const savriHebrew =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'סַבְרִי מָרָנָן:'
      : 'סַבְרִי מָרָנָן וְרַבָּנָן וְרַבּוֹתַי:';

  const hagafenHebrew =
    nusach === 'yemenite'
      ? 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגֶּפֶן:'
      : 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן:';

  const isRoshHashanah = festival === 'rosh_hashanah';
  const showShabbatBrackets = festival === 'all_festivals' && !onShabbat;

  let openingHebrew: string;
  let openingEnglish: string;

  if (isRoshHashanah) {
    openingHebrew = onShabbat
      ? 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם, וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו. וַתִּתֶּן לָנוּ יְיָ אֱלֹהֵינוּ בְּאַהֲבָה אֶת יוֹם הַשַּׁבָּת הַזֶּה וְאֶת יוֹם'
      : 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם, וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו. וַתִּתֶּן לָנוּ יְיָ אֱלֹהֵינוּ בְּאַהֲבָה אֶת יוֹם';
    openingEnglish = onShabbat
      ? 'Blessed are You, L-rd our G-d, King of the universe, Who has chosen us from all peoples, exalted us above all tongues, and sanctified us with His commandments. And You have given us, L-rd our G-d, in love, this Shabbat day and'
      : 'Blessed are You, L-rd our G-d, King of the universe, Who has chosen us from all peoples, exalted us above all tongues, and sanctified us with His commandments. And You have given us, L-rd our G-d, in love,';
  } else {
    const shabbatPhrase1 = onShabbat
      ? 'שַׁבָּתוֹת לִמְנוּחָה וּ'
      : showShabbatBrackets
      ? '(בְּשַׁבָּת: שַׁבָּתוֹת לִמְנוּחָה וּ)'
      : '';
    const shabbatPhrase2 = onShabbat
      ? 'הַשַּׁבָּת הַזֶּה וְאֶת יוֹם'
      : showShabbatBrackets
      ? '(הַשַּׁבָּת הַזֶּה וְאֶת יוֹם)'
      : '';

    openingHebrew = `בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בָּנוּ מִכָּל עָם, וְרוֹמְמָנוּ מִכָּל לָשׁוֹן, וְקִדְּשָׁנוּ בְּמִצְוֹתָיו. וַתִּתֶּן לָנוּ יְיָ אֱלֹהֵינוּ בְּאַהֲבָה ${shabbatPhrase1}מוֹעֲדִים לְשִׂמְחָה, חַגִּים וּזְמַנִּים לְשָׂשׂוֹן, אֶת יוֹם ${shabbatPhrase2}`.replace(
      /\s+/g,
      ' '
    );
    openingEnglish = `Blessed are You, L-rd our G-d, King of the universe, Who has chosen us from all peoples, exalted us above all tongues, and sanctified us with His commandments. And You have given us, L-rd our G-d, in love, ${
      onShabbat ? 'Shabbats for rest and ' : showShabbatBrackets ? '[on Shabbat: Shabbats for rest and] ' : ''
    }appointed times for gladness, festivals and seasons for joy: ${
      onShabbat ? 'this Shabbat day and ' : showShabbatBrackets ? '[this Shabbat day and] ' : ''
    }`;
  }

  const festivalObj = YOM_TOV_FESTIVALS.find((f) => f.id === festival);

  const selectedFestivalHebrew =
    festival === 'all_festivals'
      ? undefined
      : isRoshHashanah
      ? onShabbat
        ? 'הַזִּכָּרוֹן הַזֶּה, יוֹם זִכְרוֹן תְּרוּעָה בְּאַהֲבָה,'
        : 'הַזִּכָּרוֹן הַזֶּה, יוֹם תְּרוּעָה,'
      : `${festivalObj?.insertHebrew ?? ''}${onShabbat ? ' בְּאַהֲבָה,' : ','}`;

  const selectedFestivalEnglish =
    festival === 'all_festivals'
      ? undefined
      : isRoshHashanah
      ? onShabbat
        ? 'this Day of Remembrance, a day of recalling the Shofar in love,'
        : 'this Day of Remembrance, a day of sounding the Shofar,'
      : `${festivalObj?.insertEnglish ?? ''}${onShabbat ? ' in love,' : ','}`;

  const festivalCues =
    festival === 'all_festivals'
      ? [
          {
            labelHebrew: 'פֶּסַח:',
            labelEnglish: 'Pesach:',
            textHebrew: 'חַג הַמַּצּוֹת הַזֶּה, זְמַן חֵרוּתֵנוּ',
            textEnglish: 'this Festival of Matzot, the season of our freedom',
          },
          {
            labelHebrew: 'שָׁבוּעוֹת:',
            labelEnglish: 'Shavuot:',
            textHebrew: 'חַג הַשָּׁבוּעוֹת הַזֶּה, זְמַן מַתַּן תּוֹרָתֵנוּ',
            textEnglish: 'this Festival of Weeks, the season of the giving of our Torah',
          },
          {
            labelHebrew: 'סֻכּוֹת:',
            labelEnglish: 'Sukkot:',
            textHebrew: 'חַג הַסֻּכּוֹת הַזֶּה, זְמַן שִׂמְחָתֵנוּ',
            textEnglish: 'this Festival of Sukkot, the season of our rejoicing',
          },
          {
            labelHebrew: 'שְׁמִינִי עֲצֶרֶת / שִׂמְחַת תּוֹרָה:',
            labelEnglish: 'Shemini Atzeret / Simchat Torah:',
            textHebrew: 'הַשְּׁמִינִי חַג הָעֲצֶרֶת הַזֶּה, זְמַן שִׂמְחָתֵנוּ',
            textEnglish: 'this Eighth Day Festival of Assembly, the season of our rejoicing',
          },
        ]
      : undefined;

  let closingHebrew: string;
  let closingEnglish: string;

  if (isRoshHashanah) {
    const endBlessing = onShabbat
      ? 'בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת וְיִשְׂרָאֵל וְיוֹם הַזִּכָּרוֹן:'
      : 'בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ יִשְׂרָאֵל וְיוֹם הַזִּכָּרוֹן:';
    closingHebrew = `מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, וּדְבָרְךָ אֱמֶת וְקַיָּם לָעַד. ${endBlessing}`;
    closingEnglish = `a holy convocation, a remembrance of the Exodus from Egypt. For You have chosen us and sanctified us from all peoples, and Your word is true and endures forever. Blessed are You, L-rd, Who sanctifies ${
      onShabbat ? 'the Shabbat, ' : ''
    }Israel and the Day of Remembrance.`;
  } else {
    const shabbatHeritage = onShabbat
      ? 'וְשַׁבַּת וּמוֹעֲדֵי קָדְשְׁךָ בְּאַהֲבָה וּבְרָצוֹן בְּשִׂמְחָה וּבְשָׂשׂוֹן הִנְחַלְתָּנוּ.'
      : showShabbatBrackets
      ? '(בְּשַׁבָּת: וְשַׁבַּת) וּמוֹעֲדֵי קָדְשְׁךָ (בְּאַהֲבָה וּבְרָצוֹן) בְּשִׂמְחָה וּבְשָׂשׂוֹן הִנְחַלְתָּנוּ.'
      : 'וּמוֹעֲדֵי קָדְשְׁךָ בְּשִׂמְחָה וּבְשָׂשׂוֹן הִנְחַלְתָּנוּ.';
    const endBlessing = onShabbat
      ? 'בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת וְיִשְׂרָאֵל וְהַזְּמַנִּים:'
      : showShabbatBrackets
      ? 'בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ (הַשַּׁבָּת וְ)יִשְׂרָאֵל וְהַזְּמַנִּים:'
      : 'בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים:';

    const middleClause =
      nusach === 'chabad_ari'
        ? `${shabbatHeritage}`
        : `כִּי בָנוּ בָחַרְתָּ וְאוֹתָנוּ קִדַּשְׁתָּ מִכָּל הָעַמִּים, ${shabbatHeritage}`;

    closingHebrew = `${
      showShabbatBrackets ? '(בְּשַׁבָּת: בְּאַהֲבָה) ' : ''
    }מִקְרָא קֹדֶשׁ, זֵכֶר לִיצִיאַת מִצְרָיִם. ${middleClause} ${endBlessing}`;
    closingEnglish = `a holy convocation, a remembrance of the Exodus from Egypt. For You have chosen us and sanctified us from all peoples, and Your holy festivals in gladness and joy You have given us as a heritage. Blessed are You, L-rd, Who sanctifies ${
      onShabbat ? 'the Shabbat, ' : showShabbatBrackets ? '[the Shabbat,] ' : ''
    }Israel and the festive seasons.`;
  }

  return {
    hebrewTitle: isRoshHashanah ? 'קִדּוּשׁ לְלֵיל רֹאשׁ הַשָּׁנָה' : 'קִדּוּשׁ לְלֵיל יוֹם טוֹב',
    englishTitle:
      festival === 'all_festivals'
        ? 'Yom Tov Night Kiddush'
        : `Yom Tov Night Kiddush · ${festivalObj?.label ?? ''}`,
    shabbatNoteHebrew: onShabbat
      ? 'בְּיוֹם טוֹב שֶׁחָל בְּשַׁבָּת, פּוֹתְחִים תְּחִלָּה בְּ״יוֹם הַשִּׁשִּׁי וַיְכֻלּוּ״ (לְמַעְלָה).'
      : 'אִם חָל יוֹם טוֹב בְּלֵיל שַׁבָּת, מַתְחִילִים בְּ״וַיְכֻלּוּ״ וּמוֹסִיפִים אֶת הַסּוֹגְרַיִם.',
    shabbatNoteEnglish: onShabbat
      ? 'When Yom Tov falls on Friday night, begin with “Yom HaShishi — Vayechulu” above.'
      : 'When Yom Tov falls on Friday night, begin with Vayechulu and include the bracketed Shabbat additions.',
    savriHebrew,
    savriResponseHebrew: '(לְחַיִּים)',
    hagafenHebrew,
    hagafenEnglish: 'Blessed are You, L-rd our G-d, King of the universe, Who creates the fruit of the vine.',
    openingHebrew,
    openingEnglish,
    festivalCues,
    selectedFestivalHebrew,
    selectedFestivalEnglish,
    closingHebrew,
    closingEnglish,
    shehecheyanuHebrew:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה:',
    shehecheyanuEnglish:
      'Blessed are You, L-rd our G-d, King of the universe, Who has kept us alive, sustained us, and brought us to this season.',
    leishevBaSukkahHebrew:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לֵישֵׁב בַּסֻּכָּה:',
    leishevBaSukkahEnglish:
      'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments and commanded us to dwell in the Sukkah.',
  };
}

export function getYomTovDayKiddush(
  nusach: Nusach,
  festival: YomTovFestival,
  onShabbat: boolean
): YomTovDayKiddushData {
  const savriHebrew =
    nusach === 'edot_hamizrach' || nusach === 'yemenite'
      ? 'סַבְרִי מָרָנָן:'
      : 'סַבְרִי מָרָנָן וְרַבָּנָן וְרַבּוֹתַי:';

  const hagafenHebrew =
    nusach === 'yemenite'
      ? 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגֶּפֶן:'
      : 'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן:';

  const isRoshHashanah = festival === 'rosh_hashanah';

  const versesHebrew = isRoshHashanah
    ? 'תִּקְעוּ בַחֹדֶשׁ שׁוֹפָר, בַּכֶּסֶה לְיוֹם חַגֵּנוּ: כִּי חֹק לְיִשְׂרָאֵל הוּא, מִשְׁפָּט לֵאלֹהֵי יַעֲקֹב:'
    : 'אֵלֶּה מוֹעֲדֵי יְיָ, מִקְרָאֵי קֹדֶשׁ, אֲשֶׁר תִּקְרְאוּ אֹתָם בְּמוֹעֲדָם: וַיְדַבֵּר מֹשֶׁה אֶת מֹעֲדֵי יְיָ אֶל בְּנֵי יִשְׂרָאֵל:';

  const versesEnglish = isRoshHashanah
    ? 'Sound the Shofar at the new moon, at the appointed time for our festive day. For it is a statute for Israel, a judgment for the G-d of Jacob.'
    : 'These are the appointed festivals of the L-rd, holy convocations, which you shall proclaim in their appointed seasons. And Moses declared the festivals of the L-rd to the Children of Israel.';

  const roshHashanahCueHebrew =
    festival === 'all_festivals'
      ? 'בְּרֹאשׁ הַשָּׁנָה: תִּקְעוּ בַחֹדֶשׁ שׁוֹפָר, בַּכֶּסֶה לְיוֹם חַגֵּנוּ: כִּי חֹק לְיִשְׂרָאֵל הוּא, מִשְׁפָּט לֵאלֹהֵי יַעֲקֹב:'
      : undefined;

  const roshHashanahCueEnglish =
    festival === 'all_festivals'
      ? 'On Rosh Hashanah: Sound the Shofar at the new moon, at the appointed time for our festive day; for it is a statute for Israel, a judgment for the G-d of Jacob.'
      : undefined;

  return {
    hebrewTitle: isRoshHashanah
      ? 'קִדּוּשׁ לְיוֹם רֹאשׁ הַשָּׁנָה'
      : 'קִדּוּשׁ לְיוֹם טוֹב (וְשַׁבָּת) בַּיּוֹם',
    englishTitle: isRoshHashanah
      ? 'Rosh Hashanah Day Kiddush'
      : 'Yom Tov & Shabbat-Yom Tov Day Kiddush',
    shabbatNoteHebrew: onShabbat
      ? 'בְּשַׁבָּת וְיוֹם טוֹב: אוֹמְרִים תְּחִלָּה ״וְשָׁמְרוּ״ וְ״זָכוֹר / עַל כֵּן בֵּרַךְ״, וּמַמְשִׁיכִים:'
      : 'בְּשַׁבָּת וְיוֹם טוֹב: אוֹמְרִים קֹדֶם ״וְשָׁמְרוּ״ וְ״עַל כֵּן בֵּרַךְ״ (בְּקִדּוּשׁ לְיוֹם הַשַּׁבָּת), וּמַמְשִׁיכִים:',
    shabbatNoteEnglish: onShabbat
      ? 'On Shabbat & Yom Tov by day: first recite “Veshamru” & “Zachor / Al Kein Beirach”, then continue:'
      : 'When Yom Tov falls on Shabbat by day: first recite “Veshamru” & “Al Kein Beirach” (from Shabbat Day Kiddush), then continue:',
    shabbatInlinePrefixHebrew: onShabbat
      ? 'וְשָׁמְרוּ בְנֵי יִשְׂרָאֵל אֶת הַשַּׁבָּת, לַעֲשׂוֹת אֶת הַשַּׁבָּת לְדֹרֹתָם בְּרִית עוֹלָם: בֵּינִי וּבֵין בְּנֵי יִשְׂרָאֵל אוֹת הִוא לְעֹלָם, כִּי שֵׁשֶׁת יָמִים עָשָׂה יְיָ אֶת הַשָּׁמַיִם וְאֶת הָאָרֶץ, וּבַיּוֹם הַשְּׁבִיעִי שָׁבַת וַיִּנָּפַשׁ: עַל כֵּן בֵּרַךְ יְיָ אֶת יוֹם הַשַּׁבָּת וַיְקַדְּשֵׁהוּ:'
      : undefined,
    shabbatInlinePrefixEnglish: onShabbat
      ? 'The Children of Israel shall keep the Shabbat as an everlasting covenant... Therefore the L-rd blessed the Shabbat day and sanctified it.'
      : undefined,
    versesHebrew,
    versesEnglish,
    roshHashanahCueHebrew,
    roshHashanahCueEnglish,
    savriHebrew,
    savriResponseHebrew: '(לְחַיִּים)',
    hagafenHebrew,
    hagafenEnglish: 'Blessed are You, L-rd our G-d, King of the universe, Who creates the fruit of the vine.',
  };
}

export function getSukkahBlessing(nusach: Nusach): SukkahBlessingData {
  const beforeShehecheyanu = nusach === 'ashkenaz' || nusach === 'chabad_ari';
  return {
    hebrewTitle: 'בִּרְכַּת לֵישֵׁב בַּסֻּכָּה',
    englishTitle: 'Blessing on the Sukkah (Sukkot Night & Day)',
    hebrewText:
      'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לֵישֵׁב בַּסֻּכָּה:',
    englishText:
      'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments and commanded us to dwell in the Sukkah.',
    orderNoteHebrew: beforeShehecheyanu
      ? 'בְּלֵיל א׳ וּב׳ דְּסֻכּוֹת מְבָרְכִים ״לֵישֵׁב בַּסֻּכָּה״ לִפְנֵי ״שֶׁהֶחֱיָנוּ״. בְּשַׁבָּת וּבְיוֹם טוֹב בַּיּוֹם מְבָרְכִים מִיָּד אַחַר ״בּוֹרֵא פְּרִי הַגָּפֶן״.'
      : 'בְּלֵיל א׳ דְּסֻכּוֹת מְבָרְכִים ״לֵישֵׁב בַּסֻּכָּה״ אַחַר ״שֶׁהֶחֱיָנוּ״. בְּשַׁבָּת וּבְיוֹם טוֹב בַּיּוֹם מְבָרְכִים מִיָּד אַחַר ״בּוֹרֵא פְּרִי הַגָּפֶן״.',
    orderNoteEnglish: beforeShehecheyanu
      ? 'On the first two nights of Sukkot, recite before Shehecheyanu; on Shabbat & Yom Tov by day, recite immediately after Borei Pri HaGafen.'
      : 'On the first night of Sukkot, recite after Shehecheyanu; on Shabbat & Yom Tov by day, recite immediately after Borei Pri HaGafen.',
    beforeShehecheyanu,
  };
}

export const TABLE_BLESSINGS: TableBlessingsData = {
  hebrewTitle: 'נְטִילַת יָדַיִם וְהַמּוֹצִיא',
  englishTitle: 'Washing Hands & Hamotzi',
  netilatLabelHebrew: 'נְטִילַת יָדַיִם:',
  netilatLabelEnglish: 'Washing Hands:',
  netilatHebrew:
    'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם:',
  netilatEnglish:
    'Blessed are You, L-rd our G-d, King of the universe, Who has sanctified us with His commandments and commanded us regarding the washing of hands.',
  hamotziLabelHebrew: 'הַמּוֹצִיא:',
  hamotziLabelEnglish: 'Over Challah / Bread:',
  hamotziHebrew:
    'בָּרוּךְ אַתָּה יְיָ, אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ:',
  hamotziEnglish:
    'Blessed are You, L-rd our G-d, King of the universe, Who brings forth bread from the earth.',
};
