import { Nusach } from '../../types/card';

export interface HadlakatSectionData {
  id: string;
  hebrewTitle: string;
  englishTitle: string;
  titleKey: string;
  badgeHebrew: string;
  rubricHebrew?: string;
  rubricEnglish?: string;
  rubricKey?: string;
  hebrew: string;
  english: string;
  translationKey: string;
}

export interface HadlakatLiturgyBundle {
  tzedakahCue: HadlakatSectionData;
  shabbatBlessing: HadlakatSectionData;
  yomTovBlessing: HadlakatSectionData;
  roshHashanahBlessing: HadlakatSectionData;
  yomKippurBlessing: HadlakatSectionData;
  shehecheyanu: HadlakatSectionData;
  yehiRatzon: HadlakatSectionData;
}

export function getHadlakatNeirotLiturgy(nusach: Nusach): HadlakatLiturgyBundle {
  const isChabad = nusach === 'chabad_ari';
  const isSephardi = nusach === 'edot_hamizrach';
  const isYemenite = nusach === 'yemenite';
  const blessBeforeLighting = isSephardi || isYemenite;

  const shabbatEnding = isChabad ? 'לְהַדְלִיק נֵר שֶׁל שַׁבָּת קֹדֶשׁ.' : 'לְהַדְלִיק נֵר שֶׁל שַׁבָּת.';
  const shabbatEnglish = isChabad
    ? 'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments and commanded us to kindle the light of the holy Shabbat.'
    : 'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments and commanded us to kindle the Shabbat light.';

  const tzedakahCue: HadlakatSectionData = {
    id: 'tzedakah_cue',
    hebrewTitle: 'הֲכָנָה וּצְדָקָה קֹדֶם הַהַדְלָקָה',
    englishTitle: 'Preparation & Tzedakah Before Lighting',
    titleKey: 'title_hadlakat_prep',
    badgeHebrew: 'הֲכָנָה',
    hebrew: blessBeforeLighting
      ? 'מִנְהָג טוֹב לָתֵת צְדָקָה קֹדֶם הַדְלָקַת הַנֵּרוֹת. מְבָרְכִין תְּחִלָּה וְאַחַר כָּךְ מַדְלִיקִין אֶת הַנֵּרוֹת.'
      : 'מִנְהָג טוֹב לָתֵת צְדָקָה קֹדֶם הַדְלָקַת הַנֵּרוֹת. מַדְלִיקִין אֶת הַנֵּרוֹת, מְכַסִּין אֶת הָעֵינַיִם וּמְבָרְכִין, וְאַחַר כָּךְ פּוֹקְחִין אֶת הָעֵינַיִם.',
    english: blessBeforeLighting
      ? 'It is customary to give charity (Tzedakah) before lighting. Recite the blessing first, then kindle the candles.'
      : 'It is customary to give charity (Tzedakah) before lighting. Kindle the candles, cover your eyes, recite the blessing, and then uncover your eyes.',
    translationKey: blessBeforeLighting ? 'hadlakat_prep_sephardi' : 'hadlakat_prep_ashkenaz',
  };

  const shabbatBlessing: HadlakatSectionData = {
    id: 'shabbat_blessing',
    hebrewTitle: isChabad ? 'הַדְלָקַת נֵר שֶׁל שַׁבָּת קֹדֶשׁ' : 'הַדְלָקַת נֵר שֶׁל שַׁבָּת',
    englishTitle: 'Shabbat Candle Lighting',
    titleKey: 'title_hadlakat_shabbat',
    badgeHebrew: 'שַׁבָּת',
    rubricHebrew: 'בְּעֶרֶב שַׁבָּת קֹדֶם הַשְּׁקִיעָה:',
    rubricEnglish: 'Friday evening before sunset:',
    rubricKey: 'hadlakat_rubric_shabbat',
    hebrew: `בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ ${shabbatEnding}`,
    english: shabbatEnglish,
    translationKey: 'hadlakat_shabbat',
  };

  const yomTovBlessing: HadlakatSectionData = {
    id: 'yomtov_blessing',
    hebrewTitle: 'הַדְלָקַת נֵר שֶׁל יוֹם טוֹב',
    englishTitle: 'Yom Tov (Festival) Candle Lighting',
    titleKey: 'title_hadlakat_yomtov',
    badgeHebrew: 'יוֹם טוֹב',
    rubricHebrew: 'בְּפֶסַח, שָׁבוּעוֹת, סֻכּוֹת וּשְׁמִינִי עֲצֶרֶת (בְּשַׁבָּת מוֹסִיפִים אֶת הַמֻּסְגָּר):',
    rubricEnglish: 'Pesach, Shavuot, Sukkot & Shemini Atzeret (include bracketed words on Shabbat):',
    rubricKey: 'hadlakat_rubric_yomtov',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל [שַׁבָּת וְשֶׁל] יוֹם טוֹב.',
    english:
      'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments and commanded us to kindle the light of [Shabbat and] the Festival.',
    translationKey: 'hadlakat_yomtov',
  };

  const roshHashanahBlessing: HadlakatSectionData = {
    id: 'rosh_hashanah_blessing',
    hebrewTitle: 'הַדְלָקַת נֵר שֶׁל רֹאשׁ הַשָּׁנָה',
    englishTitle: 'Rosh Hashanah Candle Lighting',
    titleKey: 'title_hadlakat_rh',
    badgeHebrew: 'רֹאשׁ הַשָּׁנָה',
    rubricHebrew: 'בְּלֵיל א׳ וּבְלֵיל ב׳ שֶׁל רֹאשׁ הַשָּׁנָה (מְבָרְכִים גַּם שֶׁהֶחֱיָנוּ):',
    rubricEnglish: 'First and second nights of Rosh Hashanah (followed by Shehecheyanu):',
    rubricKey: 'hadlakat_rubric_rh',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל [שַׁבָּת וְשֶׁל] יוֹם הַזִּכָּרוֹן.',
    english:
      'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments and commanded us to kindle the light of [Shabbat and] the Day of Remembrance.',
    translationKey: 'hadlakat_rh',
  };

  const yomKippurBlessing: HadlakatSectionData = {
    id: 'yom_kippur_blessing',
    hebrewTitle: 'הַדְלָקַת נֵר שֶׁל יוֹם הַכִּפּוּרִים',
    englishTitle: 'Yom Kippur Candle Lighting',
    titleKey: 'title_hadlakat_yk',
    badgeHebrew: 'יוֹם כִּפּוּר',
    rubricHebrew: 'בְּעֶרֶב יוֹם הַכִּפּוּרִים (מְבָרְכִים גַּם שֶׁהֶחֱיָנוּ):',
    rubricEnglish: 'Erev Yom Kippur before sunset (followed by Shehecheyanu):',
    rubricKey: 'hadlakat_rubric_yk',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל [שַׁבָּת וְשֶׁל] יוֹם הַכִּפּוּרִים.',
    english:
      'Blessed are You, Lord our God, King of the universe, who sanctified us with His commandments and commanded us to kindle the light of [Shabbat and] the Day of Atonement.',
    translationKey: 'hadlakat_yk',
  };

  const shehecheyanu: HadlakatSectionData = {
    id: 'shehecheyanu',
    hebrewTitle: 'בִּרְכַּת שֶׁהֶחֱיָנוּ',
    englishTitle: 'Shehecheyanu (Yom Tov & High Holidays)',
    titleKey: 'title_hadlakat_shehecheyanu',
    badgeHebrew: 'שֶׁהֶחֱיָנוּ',
    rubricHebrew: 'אוֹמְרִים בְּיוֹם טוֹב, רֹאשׁ הַשָּׁנָה וְיוֹם כִּפּוּר (לֹא בִּשְׁבִיעִי וּשְׁמִינִי שֶׁל פֶּסַח):',
    rubricEnglish: 'Recited on Yom Tov, Rosh Hashanah & Yom Kippur (omitted on final two nights of Pesach):',
    rubricKey: 'hadlakat_rubric_shehecheyanu',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
    english:
      'Blessed are You, Lord our God, King of the universe, who has kept us alive, sustained us, and brought us to this season.',
    translationKey: 'brit_shehecheyanu',
  };

  const yehiRatzon: HadlakatSectionData = {
    id: 'yehi_ratzon',
    hebrewTitle: 'תְּפִלָּה לְאַחַר הַדְלָקַת הַנֵּרוֹת',
    englishTitle: 'Personal Prayer After Candle Lighting',
    titleKey: 'title_hadlakat_tefillah',
    badgeHebrew: 'יְהִי רָצוֹן',
    rubricHebrew: 'נֶאֱמַר בְּשֶׁקֶט לְאַחַר הַבְּרָכָה:',
    rubricEnglish: 'Recited quietly after the blessing:',
    rubricKey: 'hadlakat_rubric_tefillah',
    hebrew:
      'יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתְּחוֹנֵן אוֹתִי וְאֶת כָּל בְּנֵי בֵיתִי, וְתִתֶּן לָנוּ וּלְכָל יִשְׂרָאֵל חַיִּים טוֹבִים וַאֲרֻכִּים, וְתִזְכְּרֵנוּ בְּזִכְרוֹן טוֹבָה וּבְרָכָה, וְתִפְקְדֵנוּ בִּפְקֻדַּת יְשׁוּעָה וְרַחֲמִים. וְתַשְׁכֵּן שְׁכִינָתְךָ בְּתוֹךְ בֵּיתֵנוּ, וְתַזְכֵּנוּ לְגַדֵּל בָּנִים וּבָנוֹת חֲכָמִים וּנְבוֹנִים, אוֹהֲבֵי יְיָ וְיִרְאֵי אֱלֹהִים, הַמְּאִירִים אֶת הָעוֹלָם בְּתוֹרָה וּבְמַעֲשִׂים טוֹבִים. וּשְׁמַע אֶת תְּחִנָּתִי בָּעֵת הַזֹּאת, בִּזְכוּת שָׂרָה, רִבְקָה, רָחֵל וְלֵאָה אִמּוֹתֵינוּ, וְהָאֵר נֵרֵנוּ שֶׁלֹּא יִכְבֶּה לְעוֹלָם וָעֶד. אָמֵן.',
    english:
      'May it be Your will, Lord my God and God of my ancestors, to show grace to me and all my household. Grant us and all Israel a good and long life, remember us with blessing, and cause Your presence to dwell in our home. Grant us the merit to raise wise and devoted children who love You and illuminate the world with Torah and good deeds. Hear my prayer in this moment in the merit of our matriarchs Sarah, Rebecca, Rachel, and Leah, and keep our light shining forever. Amen.',
    translationKey: 'hadlakat_yehi_ratzon',
  };

  return {
    tzedakahCue,
    shabbatBlessing,
    yomTovBlessing,
    roshHashanahBlessing,
    yomKippurBlessing,
    shehecheyanu,
    yehiRatzon,
  };
}
