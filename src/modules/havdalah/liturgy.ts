import { Nusach } from '../../types/card';

export interface HavdalahSectionData {
  titleHebrew: string;
  titleEnglish: string;
  titleKey: string;
  rubricHebrew?: string;
  rubricEnglish?: string;
  rubricKey?: string;
  hebrew: string;
  english: string;
  translationKey: string;
  congregationCueHebrew?: string;
  congregationCueEnglish?: string;
  stepNumber?: string;
}

export interface HavdalahLiturgyBundle {
  opening: HavdalahSectionData;
  wine: HavdalahSectionData;
  besamim: HavdalahSectionData;
  flame: HavdalahSectionData;
  havdalahBlessing: HavdalahSectionData;
  leishevBaSukkah: HavdalahSectionData;
  alHagefen: HavdalahSectionData;
  eliyahu: HavdalahSectionData;
  hamavdil: HavdalahSectionData;
  veyitenLecha: HavdalahSectionData;
}

export function getHavdalahLiturgy(nusach: Nusach): HavdalahLiturgyBundle {
  const isEdot = nusach === 'edot_hamizrach' || nusach === 'yemenite';
  const isChabad = nusach === 'chabad_ari';
  const isYemenite = nusach === 'yemenite';
  const isSefard = nusach === 'sefard';

  const opening: HavdalahSectionData = {
    titleHebrew: isEdot ? 'פְּסוּקֵי פְּתִיחָה לַהַבְדָּלָה' : 'הִנֵּה אֵל יְשׁוּעָתִי',
    titleEnglish: isEdot ? 'Opening Verses & Savri Maranan' : 'Opening Verses (Hinei Kel Yeshuati)',
    titleKey: 'title_havdalah_opening',
    rubricHebrew: 'אוֹחֲזִים אֶת כּוֹס הַיַּיִן הַמָּלֵא בְּיַד יָמִין',
    rubricEnglish: 'Hold the full cup of wine in the right hand while reciting.',
    rubricKey: 'havdalah_rubric_opening',
    hebrew: isEdot
      ? 'רִאשׁוֹן לְצִיּוֹן הִנֵּה הִנָּם וְלִירוּשָׁלַיִם מְבַשֵּׂר אֶתֵּן. כּוֹס יְשׁוּעוֹת אֶשָּׂא וּבְשֵׁם יְיָ אֶקְרָא. לַיְּהוּדִים הָיְתָה אוֹרָה וְשִׂמְחָה וְשָׂשֹׂן וִיקָר — כֵּן תִּהְיֶה לָנוּ. סַבְרִי מָרָנָן!'
      : 'הִנֵּה אֵל יְשׁוּעָתִי אֶבְטַח וְלֹא אֶפְחָד, כִּי עָזִּי וְזִמְרָת יָהּ יְיָ וַיְהִי לִי לִישׁוּעָה. וּשְׁאַבְתֶּם מַיִם בְּשָׂשׂוֹן מִמַּעַיְנֵי הַיְשׁוּעָה. לַיְיָ הַיְשׁוּעָה עַל עַמְּךָ בִרְכָתֶךָ סֶּלָה. יְיָ צְבָאוֹת עִמָּנוּ מִשְׂגָּב לָנוּ אֱלֹהֵי יַעֲקֹב סֶלָה. יְיָ צְבָאוֹת אַשְׁרֵי אָדָם בֹּטֵחַ בָּךְ. יְיָ הוֹשִׁיעָה הַמֶּלֶךְ יַעֲנֵנוּ בְיוֹם קָרְאֵנוּ. לַיְּהוּדִים הָיְתָה אוֹרָה וְשִׂמְחָה וְשָׂשֹׂן וִיקָר — כֵּן תִּהְיֶה לָנוּ. כּוֹס יְשׁוּעוֹת אֶשָּׂא וּבְשֵׁם יְיָ אֶקְרָא.',
    english: isEdot
      ? 'I lift the cup of salvation and call upon the Name of the Eternal. The Jews had light, gladness, joy, and honor — so may it be for us. With your attention, honored company!'
      : 'God is my salvation; I will trust and not fear, for my strength and song is the Eternal. You shall draw water in joy from the wells of salvation. The Eternal of hosts is with us. The Jews had light, gladness, joy, and honor — so may it be for us. I raise the cup of salvation and call upon the Name of the Eternal.',
    translationKey: 'havdalah_opening',
    congregationCueHebrew: isEdot ? 'לְחַיִּים!' : undefined,
    congregationCueEnglish: isEdot ? 'Congregation responds: L’Chaim!' : undefined,
  };

  const wine: HavdalahSectionData = {
    stepNumber: 'א',
    titleHebrew: 'בִּרְכַּת הַיַּיִן',
    titleEnglish: '1. Blessing Over Wine',
    titleKey: 'title_havdalah_wine',
    rubricHebrew: 'מְבָרְכִים עַל הַכּוֹס (עֲדַיִן לֹא שׁוֹתִים עַד לְאַחַר כָּל הַבְּרָכוֹת)',
    rubricEnglish: 'Recite over the cup; wait to drink until after the closing Havdalah blessing.',
    rubricKey: 'havdalah_rubric_wine',
    hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
    english: 'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the fruit of the vine.',
    translationKey: 'havdalah_wine',
    congregationCueHebrew: 'אָמֵן!',
    congregationCueEnglish: 'Congregation responds: Amen!',
  };

  const besamim: HavdalahSectionData = {
    stepNumber: 'ב',
    titleHebrew: 'בִּרְכַּת הַבְּשָׂמִים',
    titleEnglish: '2. Blessing Over Fragrant Spices',
    titleKey: 'title_havdalah_besamim',
    rubricHebrew: 'אוֹחֲזִים אֶת הַבְּשָׂמִים בְּיַד יָמִין, מְבָרְכִים וּמְרִיחִים',
    rubricEnglish: 'Hold the spice box in the right hand, recite the blessing, smell, and pass around.',
    rubricKey: 'havdalah_rubric_besamim',
    hebrew: isEdot
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא [מִינֵי / עֲצֵי / עִשְׂבֵי] בְשָׂמִים.'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא מִינֵי בְשָׂמִים.',
    english: isEdot
      ? 'Blessed are You, Eternal our God, Sovereign of the universe, Creator of [kinds of / fragrant trees / fragrant herbs] spices.'
      : 'Blessed are You, Eternal our God, Sovereign of the universe, Creator of varieties of fragrant spices.',
    translationKey: 'havdalah_besamim',
    congregationCueHebrew: 'אָמֵן!',
    congregationCueEnglish: 'Congregation responds: Amen!',
  };

  const flame: HavdalahSectionData = {
    stepNumber: 'ג',
    titleHebrew: 'בִּרְכַּת הַנֵּר',
    titleEnglish: '3. Blessing Over the Multi-Wick Flame',
    titleKey: 'title_havdalah_flame',
    rubricHebrew: 'מִתְבּוֹנְנִים בַּצִּפָּרְנַיִם וּבְכַפּוֹת הַיָּדַיִם לְאוֹר הָאֲבוּקָה',
    rubricEnglish: 'Gaze at the light reflected on the fingertips and palms in the glow of the braided candle.',
    rubricKey: 'havdalah_rubric_flame',
    hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא מְאוֹרֵי הָאֵשׁ.',
    english: 'Blessed are You, Eternal our God, Sovereign of the universe, Creator of the lights of fire.',
    translationKey: 'havdalah_flame',
    congregationCueHebrew: 'אָמֵן!',
    congregationCueEnglish: 'Congregation responds: Amen!',
  };

  const havdalahBlessing: HavdalahSectionData = {
    stepNumber: 'ד',
    titleHebrew: 'בִּרְכַּת הַהַבְדָּלָה',
    titleEnglish: '4. Blessing of Separation (Havdalah)',
    titleKey: 'title_havdalah_main',
    rubricHebrew: 'שׁוֹתִים רֹב רְבִיעִית מֵהַכּוֹס וּמְכַבִּים אֶת הַנֵּר בַּיַּיִן שֶׁבַּצַּלַּחַת',
    rubricEnglish: 'Drink most of the cup while seated, then extinguish the candle flame in the remaining wine.',
    rubricKey: 'havdalah_rubric_main',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל, בֵּין אוֹר לְחֹשֶׁךְ, בֵּין יִשְׂרָאֵל לָעַמִּים, בֵּין יוֹם הַשְּׁבִיעִי לְשֵׁשֶׁת יְמֵי הַמַּעֲשֶׂה. בָּרוּךְ אַתָּה יְיָ, הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל.',
    english:
      'Blessed are You, Eternal our God, Sovereign of the universe, who distinguishes between sacred and ordinary, between light and darkness, between Israel and the nations, and between the Seventh Day and the six days of labor. Blessed are You, Eternal, who distinguishes between sacred and ordinary.',
    translationKey: 'havdalah_main',
    congregationCueHebrew: 'אָמֵן! שָׁבוּעַ טוֹב!',
    congregationCueEnglish: 'Everyone responds: Amen! Shavua Tov — A Good Week!',
  };

  const leishevBaSukkah: HavdalahSectionData = {
    titleHebrew: 'בִּרְכַּת לֵישֵׁב בַּסֻּכָּה (בְּסֻכּוֹת)',
    titleEnglish: 'In the Sukkah — Leishev BaSukkah (Sukkot)',
    titleKey: 'title_havdalah_sukkah',
    rubricHebrew: 'בְּמוֹצָאֵי שַׁבָּת חוֹל הַמּוֹעֵד סֻכּוֹת (בִּשְׁתִיָּה בַּסֻּכָּה): מְבָרְכִים לְאַחַר הַהַבְדָּלָה קֹדֶם שְׁתִיַּת הַכּוֹס',
    rubricEnglish:
      'On Motza’ei Shabbat Chol HaMoed Sukkot (when making Havdalah in the Sukkah): recite after Havdalah before drinking the cup.',
    rubricKey: 'havdalah_rubric_sukkah',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לֵישֵׁב בַּסֻּכָּה.',
    english:
      'Blessed are You, Eternal our God, Sovereign of the universe, who has sanctified us with His commandments and commanded us to dwell in the Sukkah.',
    translationKey: 'havdalah_sukkah',
    congregationCueHebrew: 'אָמֵן!',
    congregationCueEnglish: 'Congregation responds: Amen!',
  };

  const alHagefenHebrew = (() => {
    if (isChabad) {
      return 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל הַגֶּפֶן וְעַל פְּרִי הַגָּפֶן, וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ לֶאֱכוֹל מִפִּרְיָהּ וְלִשְׂבֹּעַ מִטּוּבָהּ. רַחֵם יְיָ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מִזְבְּחֶךָ וְעַל הֵיכָלֶךָ. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ, וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בָּהּ וּנְבָרֶכְךָ עָלֶיהָ בִּקְדֻשָּׁה וּבְטָהֳרָה. [בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּחֹהַ״מ: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה טוֹב וּמֵטִיב לַכֹּל, וְנוֹדֶה לְךָ עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן.';
    }
    if (isYemenite) {
      return 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל הַגֶּפֶן וְעַל פְּרִי הַגֶּפֶן, וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ. רַחֵם יְיָ אֱלֹהֵינוּ עָלֵינוּ וְעַל יִשְׂרָאֵל עַמָּךְ, וְעַל יְרוּשָׁלַיִם עִירָךְ, וְעַל הַר צִיּוֹן מִשְׁכַּן כְּבוֹדָךְ, וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בָהּ. [בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּחֹהַ״מ: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה טוֹב וּמֵטִיב לַכֹּל. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן [בְּאֶרֶץ יִשְׂרָאֵל: וְעַל פְּרִי גַפְנָהּ].';
    }
    if (isEdot) {
      return 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל הַגֶּפֶן וְעַל פְּרִי הַגֶּפֶן, וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ לֶאֱכֹל מִפִּרְיָהּ וְלִשְׂבֹּעַ מִטּוּבָהּ. רַחֵם יְיָ אֱלֹהֵינוּ עָלֵינוּ וְעַל יִשְׂרָאֵל עַמָּךְ, וְעַל יְרוּשָׁלַיִם עִירָךְ, וְעַל הַר צִיּוֹן מִשְׁכַּן כְּבוֹדָךְ, וְעַל מִזְבְּחָךְ וְעַל הֵיכָלָךְ. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ, וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בְבִנְיָנָהּ, וּנְבָרְכָךְ עָלֶיהָ בִּקְדֻשָּׁה וּבְטָהֳרָה. [בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּחֹהַ״מ: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה טוֹב וּמֵטִיב לַכֹּל, וְנוֹדֶה לְךָ יְיָ אֱלֹהֵינוּ עַל הָאָרֶץ וְעַל פְּרִי גַפְנָהּ [בְּחוּ״ל: פְּרִי הַגָּפֶן]. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן [בְּאֶ״י: פְּרִי גַפְנָהּ].';
    }
    if (isSefard) {
      return 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל הַגֶּפֶן וְעַל פְּרִי הַגֶּפֶן, וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ לֶאֱכוֹל מִפִּרְיָהּ וְלִשְׂבֹּעַ מִטּוּבָהּ. רַחֵם יְיָ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מִזְבְּחֶךָ וְעַל הֵיכָלֶךָ. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ, וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בְּבִנְיָנָהּ, וְנֹאכַל מִפִּרְיָהּ וְנִשְׂבַּע מִטּוּבָהּ, וּנְבָרֶכְךָ עָלֶיהָ בִּקְדֻשָּׁה וּבְטָהֳרָה. [בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּחֹהַ״מ: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה יְיָ טוֹב וּמֵטִיב לַכֹּל, וְנוֹדֶה לְךָ עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל פְּרִי הַגָּפֶן.';
    }
    return 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל הַגֶּפֶן וְעַל פְּרִי הַגֶּפֶן, וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ לֶאֱכוֹל מִפִּרְיָהּ וְלִשְׂבֹּעַ מִטּוּבָהּ. רַחֵם נָא יְיָ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מִזְבְּחֶךָ וְעַל הֵיכָלֶךָ. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ, וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בְּבִנְיָנָהּ, וְנֹאכַל מִפִּרְיָהּ וְנִשְׂבַּע מִטּוּבָהּ, וּנְבָרֶכְךָ עָלֶיהָ בִּקְדֻשָּׁה וּבְטָהֳרָה. [בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּחֹהַ״מ: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה יְיָ טוֹב וּמֵטִיב לַכֹּל, וְנוֹדֶה לְךָ עַל הָאָרֶץ וְעַל פְּרִי הַגֶּפֶן. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל פְּרִי הַגֶּפֶן.';
  })();

  const alHagefen: HavdalahSectionData = {
    titleHebrew: 'בְּרָכָה אַחֲרוֹנָה — עַל הַגֶּפֶן',
    titleEnglish: 'After-Blessing Over Wine (Al HaGefen)',
    titleKey: 'title_havdalah_al_hagefen',
    rubricHebrew: 'מְבָרְכִים לְאַחַר שְׁתִיַּת רְבִיעִית יַיִן אוֹ מִיץ עֲנָבִים (בְּאֶרֶץ יִשְׂרָאֵל: וְעַל פְּרִי גַפְנָהּ)',
    rubricEnglish:
      'Recited after drinking at least a revi’it (approx. 3 oz / 86 ml) of wine or grape juice.',
    rubricKey: 'havdalah_rubric_al_hagefen',
    hebrew: alHagefenHebrew,
    english:
      'Blessed are You, Eternal our God, Sovereign of the universe, for the vine and the fruit of the vine, for the produce of the field, and for the desirable, good, and spacious Land that You gave as a heritage to our ancestors. Have compassion upon Israel Your people, upon Jerusalem Your city, and upon Zion the dwelling of Your glory; rebuild Jerusalem speedily in our days and gladden us in it. For You are good and do good to all, and we thank You for the Land and for the fruit of the vine. Blessed are You, Eternal, for the Land and for the fruit of the vine.',
    translationKey: 'havdalah_al_hagefen',
    congregationCueHebrew: 'אָמֵן!',
    congregationCueEnglish: 'Congregation responds: Amen!',
  };

  const eliyahu: HavdalahSectionData = {
    titleHebrew: 'אֵלִיָּהוּ הַנָּבִיא',
    titleEnglish: 'Eliyahu HaNavi — Song for Elijah the Prophet',
    titleKey: 'title_havdalah_eliyahu',
    hebrew:
      'אֵלִיָּהוּ הַנָּבִיא, אֵלִיָּהוּ הַתִּשְׁבִּי, אֵלִיָּהוּ הַגִּלְעָדִי.\nבִּמְהֵרָה בְיָמֵינוּ יָבוֹא אֵלֵינוּ, עִם מָשִׁיחַ בֶּן דָּוִד.',
    english:
      'Elijah the Prophet, Elijah the Tishbite, Elijah of Gilead — speedily in our days may he come to us, with Messiah, son of David.',
    translationKey: 'havdalah_eliyahu',
    congregationCueHebrew: 'שָׁבוּעַ טוֹב וּמְבֹרָךְ!',
    congregationCueEnglish: 'Chorus: A good and blessed week!',
  };

  const hamavdil: HavdalahSectionData = {
    titleHebrew: 'הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל',
    titleEnglish: 'HaMavdil — Closing Hymn for the New Week',
    titleKey: 'title_havdalah_hamavdil',
    hebrew:
      'הַמַּבְדִּיל בֵּין קֹדֶשׁ לְחוֹל, חַטֹּאתֵינוּ הוּא יִמְחוֹל, זַרְעֵנוּ וְכַסְפֵּנוּ יַרְבֶּה כַּחוֹל, וְכַכּוֹכָבִים בַּלָּיְלָה.\nיוֹם פָּנָה כְּצֵל תֹּמֶר, אֶקְרָא לָאֵל עָלַי גּוֹמֵר, אָמַר שׁוֹמֵר: אָתָא בֹקֶר וְגַם לָיְלָה.\nשָׁבוּעַ טוֹב, שָׁבוּעַ טוֹב, שָׁבוּעַ שֶׁל בְּרָכָה, שִׂמְחָה וְשָׁלוֹם!',
    english:
      'May He who distinguishes sacred from ordinary pardon our failings, and multiply our blessings like the sands and the stars of night. As the day turns, we call upon God to watch over us. Wishing a good week of blessing, joy, and peace!',
    translationKey: 'havdalah_hamavdil',
  };

  const veyitenLecha: HavdalahSectionData = (() => {
    if (isChabad) {
      return {
        titleHebrew: 'וְיִתֶּן לְךָ (נוּסַח חַבָּ״ד / הָאֲרִ״י)',
        titleEnglish: 'Veyiten Lecha & Amar Rabbi Yochanan (Chabad Custom)',
        titleKey: 'title_havdalah_veyiten',
        rubricHebrew: 'בְּמִנְהַג חַבָּ״ד אוֹמְרִים וְיִתֶּן לְךָ וְאָמַר רַבִּי יוֹחָנָן מִיָּד לְאַחַר הַהַבְדָּלָה',
        rubricEnglish:
          'In Chabad custom, Veyiten Lecha and Amar Rabbi Yochanan are recited immediately after Havdalah.',
        rubricKey: 'havdalah_rubric_veyiten_chabad',
        hebrew:
          'וְיִתֶּן לְךָ הָאֱלֹהִים מִטַּל הַשָּׁמַיִם וּמִשְׁמַנֵּי הָאָרֶץ וְרֹב דָּגָן וְתִירֹשׁ. יַעַבְדוּךָ עַמִּים וְיִשְׁתַּחֲווּ לְךָ לְאֻמִּים, הֱוֵה גְבִיר לְאַחֶיךָ וְיִשְׁתַּחֲווּ לְךָ בְּנֵי אִמֶּךָ, אֹרְרֶיךָ אָרוּר וּמְבָרְכֶיךָ בָּרוּךְ. וְאֵל שַׁדַּי יְבָרֵךְ אֹתְךָ וְיַפְרְךָ וְיַרְבֶּךָ וְהָיִיתָ לִקְהַל עַמִּים. וְיִתֶּן לְךָ אֶת בִּרְכַּת אַבְרָהָם לְךָ וּלְזַרְעֲךָ אִתָּךְ.\nבָּרוּךְ אַתָּה בָּעִיר וּבָרוּךְ אַתָּה בַּשָּׂדֶה. בָּרוּךְ אַתָּה בְּבֹאֶךָ וּבָרוּךְ אַתָּה בְּצֵאתֶךָ. יְצַו יְיָ אִתְּךָ אֶת הַבְּרָכָה בַּאֲסָמֶיךָ וּבְכֹל מִשְׁלַח יָדֶךָ. יִפְתַּח יְיָ לְךָ אֶת אוֹצָרוֹ הַטּוֹב אֶת הַשָּׁמַיִם לָתֵת מְטַר אַרְצְךָ בְּעִתּוֹ וּלְבָרֵךְ אֵת כָּל מַעֲשֵׂה יָדֶךָ. הַמַּלְאָךְ הַגֹּאֵל אֹתִי מִכָּל רָע יְבָרֵךְ אֶת הַנְּעָרִים. וְיִשְׂרָאֵל נוֹשַׁע בַּיְיָ תְּשׁוּעַת עוֹלָמִים, לֹא תֵבֹשׁוּ וְלֹא תִכָּלְמוּ עַד עוֹלְמֵי עַד.\nאָמַר רַבִּי יוֹחָנָן: בְּכָל מָקוֹם שֶׁאַתָּה מוֹצֵא גְּדֻלָּתוֹ שֶׁל הַקָּדוֹשׁ בָּרוּךְ הוּא, שָׁם אַתָּה מוֹצֵא עַנְוְתָנוּתוֹ. דָּבָר זֶה כָּתוּב בַּתּוֹרָה וְשָׁנוּי בַּנְּבִיאִים וּמְשֻׁלָּשׁ בַּכְּתוּבִים. יְהִי יְיָ אֱלֹהֵינוּ עִמָּנוּ כַּאֲשֶׁר הָיָה עִם אֲבֹתֵינוּ, אַל יַעַזְבֵנוּ וְאַל יִטְּשֵׁנוּ. כּוֹס יְשׁוּעוֹת אֶשָּׂא וּבְשֵׁם יְיָ אֶקְרָא.',
        english:
          'May God grant you of the dew of heaven and the richness of the earth, and abundant grain and wine. May the Almighty bless you and grant you the blessing of Abraham. Blessed shall you be in the city and in the field, in your coming and in your going. May the Eternal open for you His good treasure and bless all the work of your hands. Rabbi Yochanan taught: Wherever you find the greatness of the Holy One, blessed be He, there you find His humility — written in the Torah, repeated in the Prophets, and stated a third time in the Writings. May the Eternal our God be with us as He was with our ancestors.',
        translationKey: 'havdalah_veyiten',
        congregationCueHebrew: 'אָמֵן! שָׁבוּעַ טוֹב!',
        congregationCueEnglish: 'Amen! A blessed and successful week!',
      };
    }

    if (isYemenite) {
      return {
        titleHebrew: 'וְיִתֶּן לְךָ וּבִרְכַּת הַשָּׁבוּעַ',
        titleEnglish: 'Veyiten Lecha & Blessing for the Week (Yemenite Custom)',
        titleKey: 'title_havdalah_veyiten',
        rubricHebrew: 'בְּמִנְהַג תֵּימָן מְבָרְכִים אִישׁ אֶת רֵעֵהוּ לְשָׁבוּעַ טוֹב וּמְבֹרָךְ',
        rubricEnglish:
          'In Yemenite custom, verses of blessing are recited followed by wishes for a blessed week.',
        rubricKey: 'havdalah_rubric_veyiten_general',
        hebrew:
          'וְיִתֶּן לְךָ הָאֱלֹהִים מִטַּל הַשָּׁמַיִם וּמִשְׁמַנֵּי הָאָרֶץ וְרֹב דָּגָן וְתִירֹשׁ. וְאֵל שַׁדַּי יְבָרֵךְ אֹתְךָ וְיַפְרְךָ וְיַרְבֶּךָ וְהָיִיתָ לִקְהַל עַמִּים. בָּרוּךְ אַתָּה בָּעִיר וּבָרוּךְ אַתָּה בַּשָּׂדֶה. בָּרוּךְ אַתָּה בְּבֹאֶךָ וּבָרוּךְ אַתָּה בְּצֵאתֶךָ. יְצַו יְיָ אִתְּךָ אֶת הַבְּרָכָה בַּאֲסָמֶיךָ וּבְכֹל מִשְׁלַח יָדֶךָ.\nיְהִי רָצוֹן מִלִּפְנֵי אָבִינוּ שֶׁבַּשָּׁמַיִם שֶׁיְּהֵא הַשָּׁבוּעַ הַזֶּה שָׁבוּעַ טוֹב וּמְבֹרָךְ עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל.',
        english:
          'May God grant you of the dew of heaven and the richness of the earth, and abundant grain and wine. Blessed shall you be in the city and in the field, in your coming and in your going. May it be the will of our Father in Heaven that this week be a good and blessed week for us and for all Israel.',
        translationKey: 'havdalah_veyiten',
        congregationCueHebrew: 'אָמֵן! שָׁבוּעַ טוֹב!',
        congregationCueEnglish: 'Everyone responds: Amen! Shavua Tov!',
      };
    }

    if (isEdot) {
      return {
        titleHebrew: 'וְיִתֶּן לְךָ וּבִרְכוֹת מוֹצָאֵי שַׁבָּת',
        titleEnglish: 'Veyiten Lecha & Motza’ei Shabbat Blessings (Sephardic Custom)',
        titleKey: 'title_havdalah_veyiten',
        rubricHebrew: 'בְּמִנְהַג עֵדוֹת הַמִּזְרָח מְסַיְּמִים בִּפְסוּקֵי בְּרָכָה וּבְאִיחוּלֵי שָׁבוּעַ טוֹב',
        rubricEnglish:
          'In Edot HaMizrach custom, blessing verses conclude Havdalah with wishes for good fortune and peace.',
        rubricKey: 'havdalah_rubric_veyiten_general',
        hebrew:
          'וְיִתֶּן לְךָ הָאֱלֹהִים מִטַּל הַשָּׁמַיִם וּמִשְׁמַנֵּי הָאָרֶץ וְרֹב דָּגָן וְתִירֹשׁ. בָּרוּךְ אַתָּה בָּעִיר וּבָרוּךְ אַתָּה בַּשָּׂדֶה. בָּרוּךְ אַתָּה בְּבֹאֶךָ וּבָרוּךְ אַתָּה בְּצֵאתֶךָ. יְצַו יְיָ אִתְּךָ אֶת הַבְּרָכָה בַּאֲסָמֶיךָ וּבְכֹל מִשְׁלַח יָדֶךָ. יִפְתַּח יְיָ לְךָ אֶת אוֹצָרוֹ הַטּוֹב אֶת הַשָּׁמַיִם לָתֵת מְטַר אַרְצְךָ בְּעִתּוֹ וּלְבָרֵךְ אֵת כָּל מַעֲשֵׂה יָדֶךָ.\nבְּסִימָן טוֹב וּבְמַזָּל טוֹב יְהֵא לָנוּ וּלְכָל יִשְׂרָאֵל. לַיְּהוּדִים הָיְתָה אוֹרָה וְשִׂמְחָה וְשָׂשֹׂן וִיקָר — כֵּן תִּהְיֶה לָנוּ!',
        english:
          'May God grant you of the dew of heaven and the richness of the earth, and abundant grain and wine. Blessed shall you be in the city and in the field, in your coming and in your going. May the Eternal open His good treasure and bless all the work of your hands. With a good sign and good fortune for us and all Israel — the Jews had light, gladness, joy, and honor; so may it be for us!',
        translationKey: 'havdalah_veyiten',
        congregationCueHebrew: 'אָמֵן! שָׁבוּעַ טוֹב וּמְבֹרָךְ!',
        congregationCueEnglish: 'Everyone responds: Amen! A good and blessed week!',
      };
    }

    // Ashkenaz & Sefard
    return {
      titleHebrew: isSefard ? 'וְיִתֶּן לְךָ (נוּסַח סְפָרַד)' : 'וְיִתֶּן לְךָ',
      titleEnglish: 'Veyiten Lecha — Blessings for Abundance in the New Week',
      titleKey: 'title_havdalah_veyiten',
      rubricHebrew: 'אוֹמְרִים לְאַחַר הַהַבְדָּלָה לִבְרָכָה וְהַצְלָחָה בַּשָּׁבוּעַ הַחָדָשׁ',
      rubricEnglish:
        'Recited after Havdalah to usher in blessing, sustenance, and peace for the new week.',
      rubricKey: 'havdalah_rubric_veyiten_general',
      hebrew:
        'וְיִתֶּן לְךָ הָאֱלֹהִים מִטַּל הַשָּׁמַיִם וּמִשְׁמַנֵּי הָאָרֶץ וְרֹב דָּגָן וְתִירֹשׁ. וְאֵל שַׁדַּי יְבָרֵךְ אֹתְךָ וְיַפְרְךָ וְיַרְבֶּךָ וְהָיִיתָ לִקְהַל עַמִּים. וְיִתֶּן לְךָ אֶת בִּרְכַּת אַבְרָהָם לְךָ וּלְזַרְעֲךָ אִתָּךְ.\nבָּרוּךְ אַתָּה בָּעִיר וּבָרוּךְ אַתָּה בַּשָּׂדֶה. בָּרוּךְ אַתָּה בְּבֹאֶךָ וּבָרוּךְ אַתָּה בְּצֵאתֶךָ. יְצַו יְיָ אִתְּךָ אֶת הַבְּרָכָה בַּאֲסָמֶיךָ וּבְכֹל מִשְׁלַח יָדֶךָ. יִפְתַּח יְיָ לְךָ אֶת אוֹצָרוֹ הַטּוֹב אֶת הַשָּׁמַיִם לָתֵת מְטַר אַרְצְךָ בְּעִתּוֹ וּלְבָרֵךְ אֵת כָּל מַעֲשֵׂה יָדֶךָ.\nאָמַר רַבִּי יוֹחָנָן: בְּכָל מָקוֹם שֶׁאַתָּה מוֹצֵא גְּדֻלָּתוֹ שֶׁל הַקָּדוֹשׁ בָּרוּךְ הוּא, שָׁם אַתָּה מוֹצֵא עַנְוְתָנוּתוֹ. יְהִי יְיָ אֱלֹהֵינוּ עִמָּנוּ כַּאֲשֶׁר הָיָה עִם אֲבֹתֵינוּ, אַל יַעַזְבֵנוּ וְאַל יִטְּשֵׁנוּ.',
      english:
        'May God grant you of the dew of heaven and the richness of the earth, and abundant grain and wine. May the Almighty bless you and grant you the blessing of Abraham. Blessed shall you be in the city and in the field, in your coming and in your going. May the Eternal command blessing upon your storehouses and open His good treasure to bless all the work of your hands. Rabbi Yochanan taught: Wherever you find the greatness of the Holy One, there you find His humility. May the Eternal our God be with us as He was with our ancestors.',
      translationKey: 'havdalah_veyiten',
      congregationCueHebrew: 'אָמֵן! שָׁבוּעַ טוֹב!',
      congregationCueEnglish: 'Everyone responds: Amen! Shavua Tov!',
    };
  })();

  return {
    opening,
    wine,
    besamim,
    flame,
    havdalahBlessing,
    leishevBaSukkah,
    alHagefen,
    eliyahu,
    hamavdil,
    veyitenLecha,
  };
}
