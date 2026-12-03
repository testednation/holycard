import { Nusach } from '../../types/card';
import { ChuppahCoupleDetails } from './types';

export type ChuppahLineRole = 'officiant' | 'groom' | 'congregation' | 'rubric';

export interface ChuppahLiturgicalLine {
  id: string;
  role: ChuppahLineRole;
  numeralHebrew?: string;
  speakerHebrew?: string;
  speakerEnglish?: string;
  hebrew: string;
  english: string;
  translationKey?: string;
  congResponseHebrew?: string;
  congResponseEnglish?: string;
  congResponseKey?: string;
}

export interface ChuppahSectionData {
  id: string;
  hebrewTitle: string;
  englishTitle: string;
  titleKey: string;
  badgeHebrew: string;
  lines: ChuppahLiturgicalLine[];
}

export interface ChuppahLiturgyBundle {
  welcomeHymn: ChuppahSectionData;
  erusin: ChuppahSectionData;
  ketubahCue: ChuppahSectionData;
  shevaBrachot: ChuppahSectionData;
  breakingGlass: ChuppahSectionData;
  closingBlessing: ChuppahSectionData;
}

export function getChuppahLiturgy(
  nusach: Nusach,
  couple: ChuppahCoupleDetails
): ChuppahLiturgyBundle {
  const isSephardi = nusach === 'edot_hamizrach';
  const isYemenite = nusach === 'yemenite';
  const isChabad = nusach === 'chabad_ari';
  const isSefard = nusach === 'sefard';
  const wineWord = isSephardi || isYemenite ? 'הַגֶּפֶן' : 'הַגָּפֶן';

  const groomDisplay = couple.groomName.trim();
  const brideDisplay = couple.brideName.trim();
  const hasCoupleNames = Boolean(groomDisplay || brideDisplay);
  const coupleLineHebrew = hasCoupleNames
    ? `${groomDisplay || 'הֶחָתָן'} וְ${brideDisplay || 'הַכַּלָּה'}`
    : 'הֶחָתָן וְהַכַּלָּה';
  const coupleLineEnglish = hasCoupleNames
    ? `${groomDisplay || 'the Groom'} & ${brideDisplay || 'the Bride'}`
    : 'the Groom and the Bride';

  const welcomeHymn: ChuppahSectionData = {
    id: 'welcome_hymn',
    hebrewTitle: isSephardi || isYemenite ? 'בְּרוּכִים הַבָּאִים וּמִי אַדִּיר' : 'מִי אַדִּיר',
    englishTitle: 'Welcoming Under the Chuppah',
    titleKey: 'title_chuppah_welcome',
    badgeHebrew: 'פְּתִיחָה',
    lines: [
      ...(isSephardi || isYemenite
        ? [
            {
              id: 'beruchim_habaim',
              role: 'congregation' as const,
              speakerHebrew: 'הַקָּהָל מְקַבֵּל אֶת הֶחָתָן וְהַכַּלָּה:',
              speakerEnglish: 'Congregation welcomes the Bride & Groom:',
              hebrew: 'בְּרוּכִים הַבָּאִים בְּשֵׁם יְיָ, בֵּרַכְנוּכֶם מִבֵּית יְיָ.',
              english: 'Blessed are those who arrive in the name of the Lord; we bless you from the House of the Lord.',
              translationKey: 'chuppah_beruchim',
            },
          ]
        : [
            {
              id: 'baruch_haba_chatan',
              role: 'congregation' as const,
              speakerHebrew: 'הַקָּהָל מְבָרֵךְ:',
              speakerEnglish: 'Congregation welcomes the couple:',
              hebrew: 'בָּרוּךְ הַבָּא בְּשֵׁם יְיָ, בֵּרַכְנוּכֶם מִבֵּית יְיָ.',
              english: 'Blessed is the one who arrives in the name of the Lord; we bless you from the House of the Lord.',
              translationKey: 'chuppah_beruchim',
            },
          ]),
      {
        id: 'mi_adir',
        role: 'officiant',
        speakerHebrew: 'חַזָּן / מְסַדֵּר קִדּוּשִׁין:',
        speakerEnglish: 'Cantor / Officiant:',
        hebrew:
          'מִי אַדִּיר עַל הַכֹּל, מִי בָּרוּךְ עַל הַכֹּל, מִי גָּדוֹל עַל הַכֹּל, הוּא יְבָרֵךְ הֶחָתָן וְהַכַּלָּה.',
        english:
          'He who is mighty above all, blessed above all, and great above all — may He bless the groom and the bride.',
        translationKey: 'chuppah_mi_adir',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
    ],
  };

  const erusinText =
    isSephardi || isYemenite
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל הָעֲרָיוֹת, וְאָסַר לָנוּ אֶת הָאֲרוּסוֹת, וְהִתִּיר לָנוּ אֶת הַנְּשׂוּאוֹת לָנוּ עַל יְדֵי חֻפָּה בְּקִדּוּשִׁין. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ עַמּוֹ יִשְׂרָאֵל עַל יְדֵי חֻפָּה וְקִדּוּשִׁין.'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל הָעֲרָיוֹת, וְאָסַר לָנוּ אֶת הָאֲרוּסוֹת, וְהִתִּיר לָנוּ אֶת הַנְּשׂוּאוֹת לָנוּ עַל יְדֵי חֻפָּה וְקִדּוּשִׁין. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ עַמּוֹ יִשְׂרָאֵל עַל יְדֵי חֻפָּה וְקִדּוּשִׁין.';

  const erusin: ChuppahSectionData = {
    id: 'erusin',
    hebrewTitle: 'בִּרְכוֹת אֵרוּסִין וְקִדּוּשִׁין',
    englishTitle: 'Betrothal Blessings & Ring Ceremony',
    titleKey: 'title_chuppah_erusin',
    badgeHebrew: 'אֵרוּסִין',
    lines: [
      {
        id: 'erusin_wine',
        role: 'officiant',
        speakerHebrew: 'מְסַדֵּר קִדּוּשִׁין עַל כּוֹס יַיִן רִאשׁוֹן:',
        speakerEnglish: 'Officiant over the first cup of wine:',
        hebrew: `בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי ${wineWord}.`,
        english: 'Blessed are You, Lord our God, King of the universe, Creator of the fruit of the vine.',
        translationKey: 'brit_hagafen',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'birkat_erusin',
        role: 'officiant',
        speakerHebrew: 'בִּרְכַּת אֵרוּסִין:',
        speakerEnglish: 'Blessing of Betrothal:',
        hebrew: erusinText,
        english:
          'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments, instructed us regarding marital sanctity, and permitted us those wedded to us through Chuppah and Kiddushin. Blessed are You, Lord, who sanctifies His people Israel through Chuppah and Kiddushin.',
        translationKey: 'chuppah_erusin',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'harei_at',
        role: 'groom',
        speakerHebrew: 'הֶחָתָן עוֹנֵד אֶת הַטַּבַּעַת וְאוֹמֵר לַכַּלָּה:',
        speakerEnglish: 'The Groom places the ring on the Bride’s finger and declares:',
        hebrew: isSephardi
          ? 'הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי בְּטַבַּעַת זוֹ כְּדַת מֹשֶׁה וְיִשְׂרָאֵל.'
          : 'הֲרֵי אַתְּ מְקֻדֶּשֶׁת לִי בְּטַבַּעַת זוֹ כְּדַת מֹשֶׁה וְיִשְׂרָאֵל.',
        english:
          'Behold, you are consecrated to me with this ring according to the law of Moses and Israel.',
        translationKey: 'chuppah_harei_at',
        congResponseHebrew: 'מְקֻדֶּשֶׁת! מְקֻדֶּשֶׁת!',
        congResponseEnglish: 'Consecrated! Consecrated!',
        congResponseKey: 'chuppah_mekudeshet',
      },
    ],
  };

  const ketubahCue: ChuppahSectionData = {
    id: 'ketubah_cue',
    hebrewTitle: 'קְרִיאַת הַכְּתֻבָּה',
    englishTitle: 'Reading of the Ketubah',
    titleKey: 'title_chuppah_ketubah',
    badgeHebrew: 'כְּתֻבָּה',
    lines: [
      {
        id: 'ketubah_rubric',
        role: 'rubric',
        speakerHebrew: 'בֵּין אֵרוּסִין לְנִשּׂוּאִין:',
        speakerEnglish: 'Between Betrothal (Erusin) and Marriage (Nisuin):',
        hebrew: `קְרִיאַת הַכְּתֻבָּה לְכָבוֹד ${coupleLineHebrew}, וּמְסִירָתָהּ לִידֵי הַכַּלָּה.`,
        english: `The Ketubah (marriage contract) is read aloud in honor of ${coupleLineEnglish} and presented to the Bride.`,
        translationKey: 'chuppah_ketubah_note',
      },
    ],
  };

  const bracha7Start =
    isChabad || isSefard
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה, חָתָן וְכַלָּה, גִּילָה רִנָּה דִּיצָה וְחֶדְוָה, אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת. מְהֵרָה יְיָ אֱלֹהֵינוּ יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלָיִם, קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה, קוֹל מִצְהֲלוֹת חֲתָנִים מֵחֻפָּתָם וּנְעָרִים מִמִּשְׁתֵּה נְגִינָתָם. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן עִם הַכַּלָּה.'
      : isSephardi || isYemenite
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה, חָתָן וְכַלָּה, גִּילָה רִנָּה דִּיצָה וְחֶדְוָה, אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת. מְהֵרָה יְיָ אֱלֹהֵינוּ יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלַיִם, קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה, קוֹל מִצְהֲלוֹת חֲתָנִים מֵחֻפָּתָם וּנְעָרִים מִמִּשְׁתֵּה נְגִינָתָם. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן עִם הַכַּלָּה.'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה, חָתָן וְכַלָּה, גִּילָה רִנָּה דִּיצָה וְחֶדְוָה, אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת. מְהֵרָה יְיָ אֱלֹהֵינוּ יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלָיִם, קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה, קוֹל מִצְהֲלוֹת חֲתָנִים מֵחֻפָּתָם וּנְעָרִים מִמִּשְׁתֵּה נְגִינָתָם. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן עִם הַכַּלָּה.';

  const shevaBrachot: ChuppahSectionData = {
    id: 'sheva_brachot',
    hebrewTitle: 'שֶׁבַע בְּרָכוֹת (בִּרְכוֹת נִשּׂוּאִין)',
    englishTitle: 'The Seven Wedding Blessings (Sheva Brachot)',
    titleKey: 'title_chuppah_sheva',
    badgeHebrew: 'נִשּׂוּאִין',
    lines: [
      {
        id: 'sheva_1',
        role: 'officiant',
        numeralHebrew: 'א׳',
        hebrew: `בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי ${wineWord}.`,
        english: 'Blessed are You, Lord our God, King of the universe, Creator of the fruit of the vine.',
        translationKey: 'brit_hagafen',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_2',
        role: 'officiant',
        numeralHebrew: 'ב׳',
        hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהַכֹּל בָּרָא לִכְבוֹדוֹ.',
        english: 'Blessed are You, Lord our God, King of the universe, who created everything for His glory.',
        translationKey: 'chuppah_sheva_2',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_3',
        role: 'officiant',
        numeralHebrew: 'ג׳',
        hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, יוֹצֵר הָאָדָם.',
        english: 'Blessed are You, Lord our God, King of the universe, Fashioner of humanity.',
        translationKey: 'chuppah_sheva_3',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_4',
        role: 'officiant',
        numeralHebrew: 'ד׳',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּצַלְמוֹ, בְּצֶלֶם דְּמוּת תַּבְנִיתוֹ, וְהִתְקִין לוֹ מִמֶּנּוּ בִּנְיַן עֲדֵי עַד. בָּרוּךְ אַתָּה יְיָ, יוֹצֵר הָאָדָם.',
        english:
          'Blessed are You, Lord our God, King of the universe, who formed humanity in His image and established from within an everlasting edifice. Blessed are You, Lord, Fashioner of humanity.',
        translationKey: 'chuppah_sheva_4',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_5',
        role: 'officiant',
        numeralHebrew: 'ה׳',
        hebrew:
          'שׂוֹשׂ תָּשִׂישׂ וְתָגֵל הָעֲקָרָה, בְּקִבּוּץ בָּנֶיהָ לְתוֹכָהּ בְּשִׂמְחָה. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ.',
        english:
          'May the barren city rejoice and exult as her children gather joyfully within her. Blessed are You, Lord, who gladdens Zion with her children.',
        translationKey: 'chuppah_sheva_5',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_6',
        role: 'officiant',
        numeralHebrew: 'ו׳',
        hebrew:
          'שַׂמֵּחַ תְּשַׂמַּח רֵעִים הָאֲהוּבִים, כְּשַׂמֵּחֲךָ יְצִירְךָ בְּגַן עֵדֶן מִקֶּדֶם. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן וְכַלָּה.',
        english:
          'Grant abundant joy to these beloved companions, as You gladdened Your creation in the Garden of Eden of old. Blessed are You, Lord, who gladdens groom and bride.',
        translationKey: 'chuppah_sheva_6',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'sheva_7',
        role: 'officiant',
        numeralHebrew: 'ז׳',
        hebrew: bracha7Start,
        english:
          'Blessed are You, Lord our God, King of the universe, who created joy and gladness, groom and bride, mirth, song, delight, love, harmony, peace, and companionship. Soon may there be heard in the cities of Judah and streets of Jerusalem the voice of joy and gladness, the voice of groom and bride. Blessed are You, Lord, who gladdens the groom together with the bride.',
        translationKey: 'chuppah_sheva_7',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
    ],
  };

  const breakingGlass: ChuppahSectionData = {
    id: 'breaking_glass',
    hebrewTitle: 'זֵכֶר לִירוּשָׁלַיִם וּשְׁבִירַת הַכּוֹס',
    englishTitle: 'Remembrance of Jerusalem & Breaking the Glass',
    titleKey: 'title_chuppah_glass',
    badgeHebrew: 'יְרוּשָׁלַיִם',
    lines: [
      {
        id: 'im_eshkachech',
        role: 'groom',
        speakerHebrew: 'הֶחָתָן אוֹמֵר קֹדֶם שְׁבִירַת הַכּוֹס:',
        speakerEnglish: 'The Groom recites before breaking the glass:',
        hebrew:
          'אִם אֶשְׁכָּחֵךְ יְרוּשָׁלָיִם תִּשְׁכַּח יְמִינִי. תִּדְבַּק לְשׁוֹנִי לְחִכִּי אִם לֹא אֶזְכְּרֵכִי, אִם לֹא אַעֲלֶה אֶת יְרוּשָׁלַיִם עַל רֹאשׁ שִׂמְחָתִי.',
        english:
          'If I forget you, O Jerusalem, let my right hand forget its skill. Let my tongue cleave to my palate if I do not remember you, if I do not elevate Jerusalem above my foremost joy.',
        translationKey: 'chuppah_im_eshkachech',
        congResponseHebrew: 'מַזָּל טוֹב! סִימָן טוֹב וּמַזָּל טוֹב יְהֵא לָנוּ וּלְכָל יִשְׂרָאֵל!',
        congResponseEnglish: 'Mazal Tov! May it be a good sign and joyous fortune for us and all Israel!',
        congResponseKey: 'chuppah_mazal_tov',
      },
    ],
  };

  const closingBlessing: ChuppahSectionData = {
    id: 'closing_blessing',
    hebrewTitle: 'בִּרְכַּת הַקָּהָל לֶחָתָן וְלַכַּלָּה',
    englishTitle: 'Congregational Blessing for the Couple',
    titleKey: 'title_chuppah_closing',
    badgeHebrew: 'מַזָּל טוֹב',
    lines: [
      {
        id: 'binyan_adei_ad',
        role: 'congregation',
        speakerHebrew: 'הַקָּהָל מְבָרֵךְ אֶת הַזּוּג הַצָּעִיר:',
        speakerEnglish: 'Congregation blesses the newlyweds:',
        hebrew: `יְהִי רָצוֹן שֶׁתִּזְכּוּ לִבְנוֹת בַּיִת נֶאֱמָן בְּיִשְׂרָאֵל, בִּנְיַן עֲדֵי עַד, בְּשִׂמְחָה, בְּאַהֲבָה וּבְשָׁלוֹם. מַזָּל טוֹב לְ${coupleLineHebrew}!`,
        english: `May it be God’s will that you merit to build a faithful home in Israel, an everlasting edifice of joy, love, and peace. Mazal Tov to ${coupleLineEnglish}!`,
        translationKey: 'chuppah_closing',
      },
    ],
  };

  return {
    welcomeHymn,
    erusin,
    ketubahCue,
    shevaBrachot,
    breakingGlass,
    closingBlessing,
  };
}
