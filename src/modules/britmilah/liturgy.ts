import { Nusach } from '../../types/card';
import { BritMilahCustomNames, BritNameStyle } from './types';

export type BritSpeakerRole = 'congregation' | 'mohel' | 'father' | 'leader' | 'instruction';

export interface BritLiturgicalLine {
  id: string;
  role: BritSpeakerRole;
  speakerHebrew?: string;
  speakerEnglish?: string;
  hebrew: string;
  english: string;
  translationKey?: string;
  congResponseHebrew?: string;
  congResponseEnglish?: string;
  congResponseKey?: string;
}

export interface BritSectionData {
  id: string;
  hebrewTitle: string;
  englishTitle: string;
  titleKey: string;
  badgeHebrew: string;
  lines: BritLiturgicalLine[];
}

export interface BritLiturgyBundle {
  greetingAndKisei: BritSectionData;
  milahBlessings: BritSectionData;
  namingAndWine: BritSectionData;
  miSheberachBaby: BritSectionData;
  miSheberachMother: BritSectionData;
}

function resolveNames(nameStyle: BritNameStyle, custom: BritMilahCustomNames) {
  if (nameStyle === 'blanks') {
    return {
      baby: '____________',
      father: '____________',
      mother: '____________',
      babyEn: '________',
      fatherEn: '________',
      motherEn: '________',
    };
  }
  if (nameStyle === 'custom') {
    return {
      baby: custom.babyName.trim() || 'פְּלוֹנִי',
      father: custom.fatherName.trim() || 'פְּלוֹנִי',
      mother: custom.motherName.trim() || 'פְּלוֹנִית',
      babyEn: custom.babyName.trim() || '[Baby]',
      fatherEn: custom.fatherName.trim() || '[Father]',
      motherEn: custom.motherName.trim() || '[Mother]',
    };
  }
  return {
    baby: '(פְּלוֹנִי)',
    father: '(פְּלוֹנִי)',
    mother: '(פְּלוֹנִית)',
    babyEn: '(Baby’s Name)',
    fatherEn: '(Father’s Name)',
    motherEn: '(Mother’s Name)',
  };
}

export function getBritMilahLiturgy(
  nusach: Nusach,
  nameStyle: BritNameStyle,
  customNames: BritMilahCustomNames,
  includeShehecheyanu: boolean
): BritLiturgyBundle {
  const n = resolveNames(nameStyle, customNames);
  const isSephardi = nusach === 'edot_hamizrach';
  const isYemenite = nusach === 'yemenite';
  const isChabad = nusach === 'chabad_ari';
  const showShehecheyanu = includeShehecheyanu || isSephardi;

  const keshemHebrew =
    isSephardi || isYemenite
      ? 'אָמֵן! כְּשֵׁם שֶׁהִכְנַסְתּוֹ לַבְּרִית, כֵּן תַּכְנִיסֵהוּ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים!'
      : 'אָמֵן! כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית, כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים!';

  const keshemEnglish =
    isSephardi || isYemenite
      ? 'Amen! Just as you brought him into the covenant, so may you bring him to Torah, marriage, and good deeds!'
      : 'Amen! Just as he has entered the covenant, so may he enter Torah, marriage, and good deeds!';

  const greetingAndKisei: BritSectionData = {
    id: 'greeting_kisei',
    hebrewTitle: 'הַכְנָסַת הַיֶּלֶד וְכִסֵּא אֵלִיָּהוּ',
    englishTitle: 'Welcoming the Baby & Chair of Elijah',
    titleKey: 'title_brit_greeting',
    badgeHebrew: 'פְּתִיחָה',
    lines: [
      {
        id: 'baruch_haba',
        role: 'congregation',
        speakerHebrew: 'הַקָּהָל עוֹמֵד וְאוֹמֵר:',
        speakerEnglish: 'Congregation rises and responds:',
        hebrew: 'בָּרוּךְ הַבָּא!',
        english: 'Blessed is the one who arrives!',
        translationKey: 'brit_baruch_haba',
      },
      {
        id: 'kisei_eliyahu',
        role: 'mohel',
        speakerHebrew: 'הַמּוֹהֵל / הָאָב:',
        speakerEnglish: 'Mohel / Father:',
        hebrew: isSephardi
          ? 'זֶה הַכִּסֵּא שֶׁל אֵלִיָּהוּ הַנָּבִיא זָכוּר לַטּוֹב. לִישׁוּעָתְךָ קִוִּיתִי יְיָ, שִׂבַּרְתִּי לִישׁוּעָתְךָ יְיָ וּמִצְוֹתֶיךָ עָשִׂיתִי.'
          : 'זֶה הַכִּסֵּא שֶׁל אֵלִיָּהוּ זָכוּר לַטּוֹב. לִישׁוּעָתְךָ קִוִּיתִי יְיָ, שִׂבַּרְתִּי לִישׁוּעָתְךָ יְיָ וּמִצְוֹתֶיךָ עָשִׂיתִי.',
        english:
          'This is the Chair of Elijah, remembered for good. For Your salvation I have hoped, O Lord; I have fulfilled Your mitzvot.',
        translationKey: 'brit_kisei',
      },
      {
        id: 'eliyahu_verses',
        role: 'leader',
        speakerHebrew: 'פְּסוּקֵי שִׂמְחָה:',
        speakerEnglish: 'Opening Verses:',
        hebrew: isChabad
          ? 'שָׂשׂ אָנֹכִי עַל אִמְרָתֶךָ כְּמוֹצֵא שָׁלָל רָב. שָׁלוֹם רָב לְאֹהֲבֵי תוֹרָתֶךָ וְאֵין לָמוֹ מִכְשׁוֹל.'
          : 'שָׂשׂ אָנֹכִי עַל אִמְרָתֶךָ כְּמוֹצֵא שָׁלָל רָב. שָׁלוֹם רָב לְאֹהֲבֵי תוֹרָתֶךָ וְאֵין לָמוֹ מִכְשׁוֹל. אַשְׁרֵי תִּבְחַר וּתְקָרֵב יִשְׁכֹּן חֲצֵרֶיךָ.',
        english:
          'I rejoice over Your word like one finding great treasure. Abundant peace belongs to those who love Your Torah.',
        translationKey: 'brit_verses',
        congResponseHebrew: 'נִשְׂבְּעָה בְּטוּב בֵּיתֶךָ, קְדֹשׁ הֵיכָלֶךָ!',
        congResponseEnglish:
          'May we be satisfied with the goodness of Your house, Your holy sanctuary!',
        congResponseKey: 'brit_verses_cong',
      },
    ],
  };

  const milahLines: BritLiturgicalLine[] = [
    {
      id: 'mohel_bracha',
      role: 'mohel',
      speakerHebrew: 'בִּרְכַּת הַמּוֹהֵל:',
      speakerEnglish: 'Mohel recites before the Milah:',
      hebrew:
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל הַמִּילָה.',
      english:
        'Blessed are You, Lord our God, Ruler of the universe, who sanctified us through His commandments and commanded us regarding circumcision.',
      translationKey: 'brit_mohel_bracha',
      congResponseHebrew: 'אָמֵן!',
      congResponseEnglish: 'Amen!',
      congResponseKey: 'brit_amen',
    },
    {
      id: 'father_bracha',
      role: 'father',
      speakerHebrew: 'בִּרְכַּת הָאָב:',
      speakerEnglish: 'Father recites immediately after:',
      hebrew:
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַכְנִיסוֹ בִּבְרִיתוֹ שֶׁל אַבְרָהָם אָבִינוּ.',
      english:
        'Blessed are You, Lord our God, Ruler of the universe, who sanctified us through His commandments and commanded us to bring him into the covenant of Abraham our forefather.',
      translationKey: 'brit_father_bracha',
      congResponseHebrew: keshemHebrew,
      congResponseEnglish: keshemEnglish,
      congResponseKey: 'brit_keshem_cong',
    },
  ];

  if (showShehecheyanu) {
    milahLines.push({
      id: 'shehecheyanu',
      role: 'father',
      speakerHebrew: isSephardi ? 'הָאָב מְבָרֵךְ שֶׁהֶחֱיָנוּ:' : 'שֶׁהֶחֱיָנוּ (לְנֹהֲגִים):',
      speakerEnglish: isSephardi ? 'Father recites Shehecheyanu:' : 'Shehecheyanu (where customary):',
      hebrew:
        'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
      english:
        'Blessed are You, Lord our God, Ruler of the universe, who granted us life, sustained us, and brought us to this joyful moment.',
      translationKey: 'brit_shehecheyanu',
      congResponseHebrew: 'אָמֵן!',
      congResponseEnglish: 'Amen!',
      congResponseKey: 'brit_amen',
    });
  }

  const milahBlessings: BritSectionData = {
    id: 'milah_blessings',
    hebrewTitle: 'בִּרְכוֹת הַמִּילָה',
    englishTitle: 'Blessings of the Brit Milah',
    titleKey: 'title_brit_blessings',
    badgeHebrew: 'בְּרָכוֹת',
    lines: milahLines,
  };

  const koretHebrew = isYemenite
    ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדַּשׁ יְדִיד מִבֶּטֶן וְחֹק בִּשְׁאֵרוֹ שָׂם וְצֶאֱצָאָיו חָתַם בְּאוֹת בְּרִית קֹדֶשׁ. עַל כֵּן בִּשְׂכַר זֹאת אֵל חַי חֶלְקֵנוּ צוּרֵנוּ, צִוָּה לְהַצִּיל יְדִידוּת שְׁאֵרֵנוּ מִשַּׁחַת לְמַעַן בְּרִיתוֹ אֲשֶׁר שָׂם בִּבְשָׂרֵנוּ. בָּרוּךְ אַתָּה יְיָ כּוֹרֵת הַבְּרִית.'
    : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדַּשׁ יְדִיד מִבֶּטֶן וְחֹק בִּשְׁאֵרוֹ שָׂם וְצֶאֱצָאָיו חָתַם בְּאוֹת בְּרִית קֹדֶשׁ. עַל כֵּן בִּשְׂכַר זֹאת, אֵל חַי חֶלְקֵנוּ צוּרֵנוּ, צַוֵּה לְהַצִּיל יְדִידוּת שְׁאֵרֵנוּ מִשַּׁחַת לְמַעַן בְּרִיתוֹ אֲשֶׁר שָׂם בִּבְשָׂרֵנוּ. בָּרוּךְ אַתָּה יְיָ כּוֹרֵת הַבְּרִית.';

  const namingAndWine: BritSectionData = {
    id: 'naming_wine',
    hebrewTitle: 'בִּרְכַּת הַיַּיִן וּקְרִיאַת הַשֵּׁם',
    englishTitle: 'Blessing on Wine & Naming the Baby',
    titleKey: 'title_brit_naming',
    badgeHebrew: 'קְרִיאַת שֵׁם',
    lines: [
      {
        id: 'hagafen',
        role: 'leader',
        speakerHebrew: 'הַמְּבָרֵךְ עַל הַכּוֹס:',
        speakerEnglish: 'Blessing over the Cup of Wine:',
        hebrew:
          'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
        english:
          'Blessed are You, Lord our God, Ruler of the universe, Creator of the fruit of the vine.',
        translationKey: 'brit_hagafen',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'koret_habrit',
        role: 'leader',
        speakerHebrew: 'בִּרְכַּת כּוֹרֵת הַבְּרִית:',
        speakerEnglish: 'Covenant Blessing:',
        hebrew: koretHebrew,
        english:
          'Blessed are You, Lord our God, who sanctified the beloved from the womb, placed a statute in his flesh, and sealed his descendants with the sign of the holy covenant. Blessed are You, Lord, who establishes the covenant.',
        translationKey: 'brit_koret',
        congResponseHebrew: 'אָמֵן!',
        congResponseEnglish: 'Amen!',
        congResponseKey: 'brit_amen',
      },
      {
        id: 'kayem_naming',
        role: 'leader',
        speakerHebrew: 'קְרִיאַת הַשֵּׁם:',
        speakerEnglish: 'Naming Prayer:',
        hebrew: `אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, קַיֵּם אֶת הַיֶּלֶד הַזֶּה לְאָבִיו וּלְאִמּוֹ, וְיִקָּרֵא שְׁמוֹ בְּיִשְׂרָאֵל ${n.baby} בֶּן ${n.father}. יִשְׂמַח הָאָב בְּיוֹצֵא חֲלָצָיו וְתָגֵל אִמּוֹ בִּפְרִי בִטְנָהּ. וְנֶאֱמַר: וָאֶעֱבֹר עָלַיִךְ וָאֶרְאֵךְ מִתְבּוֹסֶסֶת בְּדָמָיִךְ, וָאֹמַר לָךְ בְּדָמַיִךְ חֲיִי, וָאֹמַר לָךְ בְּדָמַיִךְ חֲיִי.`,
        english: `Our God and God of our ancestors, preserve this child for his father and mother, and let his name in Israel be called ${n.babyEn} son of ${n.fatherEn}. May his father rejoice in his offspring and his mother delight in the fruit of her womb. In your blood you shall live!`,
        translationKey: 'brit_kayem',
      },
      {
        id: 'hodu_response',
        role: 'congregation',
        speakerHebrew: 'הַקָּהָל עוֹנֶה בְּקוֹל:',
        speakerEnglish: 'Congregation responds aloud:',
        hebrew: `הוֹדוּ לַיְיָ כִּי טוֹב, כִּי לְעוֹלָם חַסְדּוֹ! זֶה הַקָּטֹן ${n.baby} גָּדוֹל יִהְיֶה! כְּשֵׁם שֶׁנִּכְנַס לַבְּרִית, כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים! אָמֵן!`,
        english: `Give thanks to the Lord for He is good, for His kindness endures forever! May this little one ${n.babyEn} grow to greatness! Just as he entered the covenant, so may he enter Torah, marriage, and good deeds! Amen!`,
        translationKey: 'brit_hodu_cong',
      },
    ],
  };

  const miSheberachBaby: BritSectionData = {
    id: 'misheberach_baby',
    hebrewTitle: 'מִי שֶׁבֵּרַךְ לָרַךְ הַנִּמּוֹל',
    englishTitle: 'Mi Sheberach for the Newborn Baby Boy',
    titleKey: 'title_brit_msb_baby',
    badgeHebrew: 'לַתִּינוֹק',
    lines: [
      {
        id: 'msb_baby_body',
        role: 'leader',
        speakerHebrew: 'בִּרְכַּת הַתִּינוֹק:',
        speakerEnglish: 'Blessing for the Baby:',
        hebrew:
          isSephardi || isYemenite
            ? `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב, מֹשֶׁה וְאַהֲרֹן, דָּוִד וּשְׁלֹמֹה, הוּא יְבָרֵךְ אֶת הַיֶּלֶד הָרַךְ הַנִּמּוֹל ${n.baby} בֶּן ${n.father} וְ${n.mother}. הַקָּדוֹשׁ בָּרוּךְ הוּא יִמָּלֵא רַחֲמִים עָלָיו, לְהַחֲלִימוֹ וּלְרַפֹּאתוֹ וּלְהַחֲזִיקוֹ וּלְהַחֲיוֹתוֹ, וְיִשְׁלַח לוֹ רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, רְפוּאַת הַנֶּפֶשׁ וּרְפוּאַת הַגּוּף, וְיִזְכּוּ אָבִיו וְאִמּוֹ לְגַדְּלוֹ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, בְּרֹב עֹז וְשָׁלוֹם.`
            : `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב, הוּא יְבָרֵךְ אֶת הַיֶּלֶד הָרַךְ הַנִּמּוֹל ${n.baby} בֶּן ${n.father} וְ${n.mother}. הַקָּדוֹשׁ בָּרוּךְ הוּא יִשְׁלַח לוֹ רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, רְפוּאַת הַנֶּפֶשׁ וּרְפוּאַת הַגּוּף, וִיאַמְּצֵהוּ וִיחַזְּקֵהוּ, וְיִזְכּוּ אָבִיו וְאִמּוֹ לְגַדְּלוֹ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים בְּנַחַת וּבְשִׂמְחָה.`,
        english: `May the One who blessed our ancestors Abraham, Isaac, and Jacob bless this newborn circumcised child ${n.babyEn}, son of ${n.fatherEn} and ${n.motherEn}. May the Holy One send him complete healing of spirit and body, strength, and vitality, and grant his parents the joy of raising him to Torah, marriage, and good deeds.`,
        translationKey: 'brit_msb_baby',
        congResponseHebrew: 'כֵּן יְהִי רָצוֹן וְנֹאמַר: אָמֵן!',
        congResponseEnglish: 'May this be God’s will, and let us say: Amen!',
        congResponseKey: 'brit_kvr_amen',
      },
    ],
  };

  const miSheberachMother: BritSectionData = {
    id: 'misheberach_mother',
    hebrewTitle: 'מִי שֶׁבֵּרַךְ לַיּוֹלֶדֶת',
    englishTitle: 'Mi Sheberach for the Mother',
    titleKey: 'title_brit_msb_mother',
    badgeHebrew: 'לַיּוֹלֶדֶת',
    lines: [
      {
        id: 'msb_mother_body',
        role: 'leader',
        speakerHebrew: 'בִּרְכַּת הָאֵם הַיּוֹלֶדֶת:',
        speakerEnglish: 'Blessing for the New Mother:',
        hebrew: `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב, וְאִמּוֹתֵינוּ שָׂרָה רִבְקָה רָחֵל וְלֵאָה, הוּא יְבָרֵךְ אֶת הָאִשָּׁה הַיּוֹלֶדֶת ${n.mother} וְאֶת בְּנָהּ הַנּוֹלָד לָהּ בְּמַזָּל טוֹב. הַקָּדוֹשׁ בָּרוּךְ הוּא יְרַפְּאֵהָ רְפוּאָה שְׁלֵמָה וִיאַמְּצֶהָ וִיחַזְּקֶהָ, וְתִזְכֶּה הִיא וּבַעְלָהּ לְגַדְּלוֹ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים.`,
        english: `May the One who blessed our patriarchs and matriarchs—Sarah, Rebecca, Rachel, and Leah—bless the new mother ${n.motherEn} and the son born to her in good fortune. May the Holy One grant her full recovery and strength, and allow her and her husband to raise him to Torah, marriage, and good deeds.`,
        translationKey: 'brit_msb_mother',
        congResponseHebrew: 'כֵּן יְהִי רָצוֹן וְנֹאמַר: אָמֵן!',
        congResponseEnglish: 'May this be God’s will, and let us say: Amen!',
        congResponseKey: 'brit_kvr_amen',
      },
    ],
  };

  return {
    greetingAndKisei,
    milahBlessings,
    namingAndWine,
    miSheberachBaby,
    miSheberachMother,
  };
}
