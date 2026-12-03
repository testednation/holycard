import { Nusach } from '../../types/card';

export interface BencherCallResponseLine {
  role: 'leader' | 'congregation' | 'rubric';
  roleLabelHebrew?: string;
  roleLabelEnglish?: string;
  hebrew: string;
  english: string;
  translationKey?: string;
}

export interface BencherSectionBlock {
  titleHebrew: string;
  titleEnglish: string;
  titleKey: string;
  rubricHebrew?: string;
  rubricEnglish?: string;
  rubricKey?: string;
  hebrew: string;
  english: string;
  translationKey: string;
  callResponse?: BencherCallResponseLine[];
}

export interface BencherLiturgyBundle {
  shirHaMaalot: BencherSectionBlock;
  zimun: BencherSectionBlock;
  hazan: BencherSectionBlock;
  nodeh: BencherSectionBlock;
  alHaNissim: {
    titleHebrew: string;
    titleEnglish: string;
    titleKey: string;
    hebrew: string;
    english: string;
    translationKey: string;
  };
  boneh: BencherSectionBlock;
  retzeh: {
    titleHebrew: string;
    titleEnglish: string;
    titleKey: string;
    hebrew: string;
    english: string;
    translationKey: string;
  };
  yaalehVeYavo: {
    titleHebrew: string;
    titleEnglish: string;
    titleKey: string;
    hebrew: string;
    english: string;
    translationKey: string;
  };
  hatov: BencherSectionBlock;
  shevaBrachot: BencherSectionBlock;
  alHaMichyah: BencherSectionBlock;
  boreiNefashot: BencherSectionBlock;
}

export function getBencherLiturgy(nusach: Nusach): BencherLiturgyBundle {
  const isEdot = nusach === 'edot_hamizrach' || nusach === 'yemenite';
  const isSefard = nusach === 'sefard' || nusach === 'chabad_ari';

  const shirHaMaalot: BencherSectionBlock = {
    titleHebrew: 'שִׁיר הַמַּעֲלוֹת',
    titleEnglish: 'Shir HaMa’alot (Shabbat & Festivals)',
    titleKey: 'title_bencher_shir',
    rubricHebrew: 'בְּשַׁבָּת וְיוֹם טוֹב וְיָמִים שֶׁאֵין אוֹמְרִים בָּהֶם תַּחֲנוּן',
    rubricEnglish: 'Recited on Shabbat, Yom Tov, and days when Tachanun is omitted.',
    rubricKey: 'bencher_rubric_shir',
    hebrew:
      'שִׁיר הַמַּעֲלוֹת, בְּשׁוּב יְיָ אֶת שִׁיבַת צִיּוֹן הָיִינוּ כְּחֹלְמִים. אָז יִמָּלֵא שְׂחוֹק פִּינוּ וּלְשׁוֹנֵנוּ רִנָּה, אָז יֹאמְרוּ בַגּוֹיִם הִגְדִּיל יְיָ לַעֲשׂוֹת עִם אֵלֶּה. הִגְדִּיל יְיָ לַעֲשׂוֹת עִמָּנוּ הָיִינוּ שְׂמֵחִים. שׁוּבָה יְיָ אֶת שְׁבִיתֵנוּ כַּאֲפִיקִים בַּנֶּגֶב. הַזֹּרְעִים בְּדִמְעָה בְּרִנָּה יִקְצֹרוּ. הָלוֹךְ יֵלֵךְ וּבָכֹה נֹשֵׂא מֶשֶׁךְ הַזָּרַע, בֹּא יָבֹא בְרִנָּה נֹשֵׂא אֲלֻמֹּתָיו.',
    english:
      'A Song of Ascents. When the Eternal restored the captivity of Zion, we were like dreamers. Then our mouth was filled with laughter and our tongue with glad song. The Eternal has done great things for us; we are joyful. Restore our fortunes like streams in the Negev. Those who sow in tears shall reap in joy.',
    translationKey: 'bencher_shir',
  };

  const zimun: BencherSectionBlock = {
    titleHebrew: 'סֵדֶר הַזִּמּוּן',
    titleEnglish: 'Zimun — Invitation to Grace (3+ Adults)',
    titleKey: 'title_bencher_zimun',
    rubricHebrew: 'בִּשְׁלֹשָׁה שֶׁאָכְלוּ כְּאֶחָד (בַּעֲשָׂרָה מוֹסִיפִים אֶת הַמִּלִּים בְּסוֹגְרַיִם)',
    rubricEnglish: 'Led when three or more eat bread together (add bracketed word for a minyan of ten).',
    rubricKey: 'bencher_rubric_zimun',
    hebrew: '',
    english: '',
    translationKey: 'bencher_zimun_summary',
    callResponse: isEdot
      ? [
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן:',
            roleLabelEnglish: 'Leader:',
            hebrew: 'הַב לָן וְנִבְרִיךְ (לְמַלְכָּא עִלָּאָה קַדִּישָׁא).',
            english: 'Let us bless (the Supreme Holy King).',
          },
          {
            role: 'congregation',
            roleLabelHebrew: 'הַמְּסֻבִּין עוֹנִים:',
            roleLabelEnglish: 'Company:',
            hebrew: 'שָׁמַיִם! (בִּרְשׁוּת מָרָנָן וְרַבָּנָן וְרַבּוֹתַי)',
            english: 'Heaven! (With permission of the masters and honorable company.)',
          },
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן:',
            roleLabelEnglish: 'Leader:',
            hebrew: 'נְבָרֵךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ.',
            english: 'Let us bless [our God] of whose bounty we have eaten.',
          },
          {
            role: 'congregation',
            roleLabelHebrew: 'הַמְּסֻבִּין עוֹנִים:',
            roleLabelEnglish: 'Company:',
            hebrew: 'בָּרוּךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ הַגָּדוֹל חָיִינוּ.',
            english: 'Blessed be [our God] of whose bounty we have eaten, and through whose great goodness we live.',
          },
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן חוֹזֵר:',
            roleLabelEnglish: 'Leader repeats:',
            hebrew: 'בָּרוּךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ הַגָּדוֹל חָיִינוּ.',
            english: 'Blessed be [our God] of whose bounty we have eaten, and through whose great goodness we live.',
          },
        ]
      : [
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן:',
            roleLabelEnglish: 'Leader:',
            hebrew: 'רַבּוֹתַי נְבָרֵךְ.',
            english: 'Friends, let us bless.',
          },
          {
            role: 'congregation',
            roleLabelHebrew: 'הַמְּסֻבִּין עוֹנִים:',
            roleLabelEnglish: 'Company:',
            hebrew: 'יְהִי שֵׁם יְיָ מְבֹרָךְ מֵעַתָּה וְעַד עוֹלָם.',
            english: 'May the Name of the Eternal be blessed from now and forever.',
          },
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן:',
            roleLabelEnglish: 'Leader:',
            hebrew:
              'יְהִי שֵׁם יְיָ מְבֹרָךְ מֵעַתָּה וְעַד עוֹלָם. בִּרְשׁוּת מָרָנָן וְרַבָּנָן וְרַבּוֹתַי, נְבָרֵךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ.',
            english:
              'With the permission of this distinguished company, let us bless [our God] of whose bounty we have eaten.',
          },
          {
            role: 'congregation',
            roleLabelHebrew: 'הַמְּסֻבִּין עוֹנִים:',
            roleLabelEnglish: 'Company:',
            hebrew: 'בָּרוּךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ.',
            english: 'Blessed be [our God] of whose bounty we have eaten, and through whose goodness we live.',
          },
          {
            role: 'leader',
            roleLabelHebrew: 'הַמְּזַמֵּן חוֹזֵר:',
            roleLabelEnglish: 'Leader repeats:',
            hebrew: 'בָּרוּךְ [אֱלֹהֵינוּ] שֶׁאָכַלְנוּ מִשֶּׁלּוֹ וּבְטוּבוֹ חָיִינוּ. בָּרוּךְ הוּא וּבָרוּךְ שְׁמוֹ.',
            english: 'Blessed be [our God] of whose bounty we have eaten, and through whose goodness we live. Blessed is He and blessed is His Name.',
          },
        ],
  };

  const hazan: BencherSectionBlock = {
    titleHebrew: 'בִּרְכַּת הַזָּן',
    titleEnglish: 'First Blessing — Sustenance for All Creation',
    titleKey: 'title_bencher_hazan',
    hebrew: isEdot
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הָאֵל הַזָּן אוֹתָנוּ וְאֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ בְּחֵן בְּחֶסֶד בְּרֶוַח וּבְרַחֲמִים רַבִּים, נוֹתֵן לֶחֶם לְכָל בָּשָׂר כִּי לְעוֹלָם חַסְדּוֹ. וּבְטוּבוֹ הַגָּדוֹל תָּמִיד לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ מָזוֹן תָּמִיד לְעוֹלָם וָעֶד. כִּי הוּא אֵל זָן וּמְפַרְנֵס לַכֹּל וְשֻׁלְחָנוֹ עָרוּךְ לַכֹּל וְהִתְקִין מִחְיָה וּמָזוֹן לְכָל בְּרִיּוֹתָיו אֲשֶׁר בָּרָא בְּרַחֲמָיו וּבְרֹב חֲסָדָיו כָּאָמוּר: פּוֹתֵחַ אֶת יָדֶךָ וּמַשְׂבִּיעַ לְכָל חַי רָצוֹן. בָּרוּךְ אַתָּה יְיָ, הַזָּן אֶת הַכֹּל.'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַזָּן אֶת הָעוֹלָם כֻּלּוֹ בְּטוּבוֹ, בְּחֵן בְּחֶסֶד וּבְרַחֲמִים, הוּא נוֹתֵן לֶחֶם לְכָל בָּשָׂר כִּי לְעוֹלָם חַסְדּוֹ. וּבְטוּבוֹ הַגָּדוֹל תָּמִיד לֹא חָסַר לָנוּ וְאַל יֶחְסַר לָנוּ מָזוֹן לְעוֹלָם וָעֶד, בַּעֲבוּר שְׁמוֹ הַגָּדוֹל, כִּי הוּא אֵל זָן וּמְפַרְנֵס לַכֹּל וּמֵטִיב לַכֹּל וּמֵכִין מָזוֹן לְכָל בְּרִיּוֹתָיו אֲשֶׁר בָּרָא. בָּרוּךְ אַתָּה יְיָ, הַזָּן אֶת הַכֹּל.',
    english:
      'Blessed are You, Eternal our God, King of the universe, who nourishes the entire world in His goodness, with grace, kindness, and compassion. He gives bread to all flesh, for His kindness endures forever. Through His great goodness, food has never failed us nor shall it ever fail us, for the sake of His great Name. Blessed are You, Eternal, who nourishes all.',
    translationKey: 'bencher_hazan',
  };

  const nodeh: BencherSectionBlock = {
    titleHebrew: 'בִּרְכַּת הָאָרֶץ',
    titleEnglish: 'Second Blessing — Gratitude for the Land & Torah',
    titleKey: 'title_bencher_nodeh',
    hebrew: isEdot
      ? 'נוֹדֶה לְךָ יְיָ אֱלֹהֵינוּ עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה, בְּרִית וְתוֹרָה, חַיִּים וּמָזוֹן, עַל שֶׁהוֹצֵאתָנוּ מֵאֶרֶץ מִצְרַיִם וּפְדִיתָנוּ מִבֵּית עֲבָדִים, וְעַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ, וְעַל תּוֹרָתְךָ שֶׁלִּמַּדְתָּנוּ, וְעַל חֻקֵּי רְצוֹנְךָ שֶׁהוֹדַעְתָּנוּ, וְעַל חַיִּים וּמָזוֹן שֶׁאַתָּה זָן וּמְפַרְנֵס אוֹתָנוּ. וְעַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אֶת שְׁמָךְ, כָּאָמוּר: וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ אֶת יְיָ אֱלֹהֶיךָ עַל הָאָרֶץ הַטֹּבָה אֲשֶׁר נָתַן לָךְ. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל הַמָּזוֹן.'
      : 'נוֹדֶה לְךָ יְיָ אֱלֹהֵינוּ עַל שֶׁהִנְחַלְתָּ לַאֲבוֹתֵינוּ אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה, וְעַל שֶׁהוֹצֵאתָנוּ יְיָ אֱלֹהֵינוּ מֵאֶרֶץ מִצְרַיִם וּפְדִיתָנוּ מִבֵּית עֲבָדִים, וְעַל בְּרִיתְךָ שֶׁחָתַמְתָּ בִּבְשָׂרֵנוּ, וְעַל תּוֹרָתְךָ שֶׁלִּמַּדְתָּנוּ, וְעַל חֻקֶּיךָ שֶׁהוֹדַעְתָּנוּ, וְעַל חַיִּים חֵן וָחֶסֶד שֶׁחוֹנַנְתָּנוּ, וְעַל אֲכִילַת מָזוֹן שָׁאַתָּה זָן וּמְפַרְנֵס אוֹתָנוּ תָּמִיד, בְּכָל יוֹם וּבְכָל עֵת וּבְכָל שָׁעָה. וְעַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אוֹתָךְ, יִתְבָּרַךְ שִׁמְךָ בְּפִי כָל חַי תָּמִיד לְעוֹלָם וָעֶד, כַּכָּתוּב: וְאָכַלְתָּ וְשָׂבָעְתָּ וּבֵרַכְתָּ אֶת יְיָ אֱלֹהֶיךָ עַל הָאָרֶץ הַטֹּבָה אֲשֶׁר נָתַן לָךְ. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל הַמָּזוֹן.',
    english:
      'We thank You, Eternal our God, for having given our ancestors a desirable, good, and spacious land; for taking us out of Egypt; for Your covenant sealed in our flesh; for Your Torah and statutes; and for the food with which You nourish us every day. For everything we thank You and bless Your Name, as it is written: “You shall eat and be satisfied, and bless the Eternal your God for the good land He has given you.” Blessed are You, Eternal, for the land and for the sustenance.',
    translationKey: 'bencher_nodeh',
  };

  const alHaNissim = {
    titleHebrew: 'עַל הַנִּסִּים (חֲנֻכָּה וּפוּרִים)',
    titleEnglish: 'Al HaNissim — Chanukah & Purim Insert',
    titleKey: 'title_bencher_alhanissim',
    hebrew:
      'וְעַל הַנִּסִּים וְעַל הַפֻּרְקָן וְעַל הַגְּבוּרוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַמִּלְחָמוֹת שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה. [בַּחֲנֻכָּה: בִּימֵי מַתִּתְיָהוּ בֶּן יוֹחָנָן כֹּהֵן גָּדוֹל חַשְׁמוֹנַאי וּבָנָיו... | בְּפוּרִים: בִּימֵי מָרְדְּכַי וְאֶסְתֵּר בְּשׁוּשַׁן הַבִּירָה...]',
    english:
      'We thank You for the miracles, redemption, mighty deeds, and salvations You wrought for our ancestors in those days, at this season [in the days of Mattityahu and the Hasmoneans on Chanukah / in the days of Mordechai and Esther on Purim].',
    translationKey: 'bencher_alhanissim',
  };

  const boneh: BencherSectionBlock = {
    titleHebrew: 'בּוֹנֵה יְרוּשָׁלַיִם',
    titleEnglish: 'Third Blessing — Compassion for Jerusalem',
    titleKey: 'title_bencher_boneh',
    hebrew: isEdot
      ? 'רַחֵם יְיָ אֱלֹהֵינוּ עָלֵינוּ וְעַל יִשְׂרָאֵל עַמָּךְ, וְעַל יְרוּשָׁלַיִם עִירָךְ, וְעַל הֵיכָלָךְ וְעַל מְעוֹנָךְ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדָךְ, וְעַל הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ שֶׁנִּקְרָא שִׁמְךָ עָלָיו. רוֹעֵנוּ זוּנֵנוּ פַּרְנְסֵנוּ כַּלְכְּלֵנוּ הַרְוִיחֵנוּ הַרְוַח לָנוּ מְהֵרָה מִכָּל צָרוֹתֵינוּ, וְנָא אַל תַּצְרִיכֵנוּ יְיָ אֱלֹהֵינוּ לֹא לִידֵי מַתְּנַת בָּשָׂר וָדָם וְלֹא לִידֵי הַלְוָאָתָם, אֶלָּא לְיָדְךָ הַמְּלֵאָה וְהָרְחָבָה הָעֲשִׁירָה וְהַפְּתוּחָה, יְהִי רָצוֹן שֶׁלֹּא נֵבוֹשׁ בָּעוֹלָם הַזֶּה וְלֹא נִכָּלֵם לְעוֹלָם הַבָּא. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה יְיָ, בּוֹנֵה בְּרַחֲמָיו יְרוּשָׁלָיִם. אָמֵן.'
      : 'רַחֶם נָא יְיָ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ, וְעַל הַבַּיִת הַגָּדוֹל וְהַקָּדוֹשׁ שֶׁנִּקְרָא שִׁמְךָ עָלָיו. אֱלֹהֵינוּ אָבִינוּ רְעֵנוּ זוּנֵנוּ פַּרְנְסֵנוּ וְכַלְכְּלֵנוּ וְהַרְוִיחֵנוּ, וְהַרְוַח לָנוּ יְיָ אֱלֹהֵינוּ מְהֵרָה מִכָּל צָרוֹתֵינוּ. וְנָא אַל תַּצְרִיכֵנוּ יְיָ אֱלֹהֵינוּ לֹא לִידֵי מַתְּנַת בָּשָׂר וָדָם וְלֹא לִידֵי הַלְוָאָתָם, כִּי אִם לְיָדְךָ הַמְּלֵאָה הַפְּתוּחָה הַקְּדוֹשָׁה וְהָרְחָבָה, שֶׁלֹּא נֵבוֹשׁ וְלֹא נִכָּלֵם לְעוֹלָם וָעֶד. וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה יְיָ, בּוֹנֵה בְּרַחֲמָיו יְרוּשָׁלָיִם. אָמֵן.',
    english:
      'Have compassion, Eternal our God, upon Israel Your people, upon Jerusalem Your city, upon Zion the dwelling place of Your glory, and upon the great and holy House called by Your Name. Our Father, shepherd us, sustain us, grant us relief from all our troubles, and let us never depend upon human gifts, but only upon Your full, open, and generous hand. Rebuild Jerusalem the Holy City speedily in our days. Blessed are You, Eternal, who in His compassion rebuilds Jerusalem. Amen.',
    translationKey: 'bencher_boneh',
  };

  const retzeh = {
    titleHebrew: 'לְשַׁבָּת: רְצֵה וְהַחֲלִיצֵנוּ',
    titleEnglish: 'Shabbat Addition — Retzeh',
    titleKey: 'title_bencher_retzeh',
    hebrew:
      'רְצֵה וְהַחֲלִיצֵנוּ יְיָ אֱלֹהֵינוּ בְּמִצְוֹתֶיךָ וּבְמִצְוַת יוֹם הַשְּׁבִיעִי הַשַּׁבָּת הַגָּדוֹל וְהַקָּדוֹשׁ הַזֶּה, כִּי יוֹם זֶה גָּדוֹל וְקָדוֹשׁ הוּא לְפָנֶיךָ לִשְׁבָּת בּוֹ וְלָנוּחַ בּוֹ בְּאַהֲבָה כְּמִצְוַת רְצוֹנֶךָ. וּבִרְצוֹנְךָ הָנִיחַ לָנוּ יְיָ אֱלֹהֵינוּ שֶׁלֹּא תְהֵא צָרָה וְיָגוֹן וַאֲנָחָה בְּיוֹם מְנוּחָתֵנוּ, וְהַרְאֵנוּ יְיָ אֱלֹהֵינוּ בְּנֶחָמַת צִיּוֹן עִירֶךָ וּבְבִנְיַן יְרוּשָׁלַיִם עִיר קָדְשֶׁךָ, כִּי אַתָּה הוּא בַּעַל הַיְשׁוּעוֹת וּבַעַל הַנֶּחָמוֹת.',
    english:
      'Be pleased to strengthen us, Eternal our God, through Your commandments, and through this great and holy Seventh Day of Shabbat. Grant us rest free from sorrow, grief, and sighing on our day of rest, and let us behold the consolation of Zion and the rebuilding of Jerusalem.',
    translationKey: 'bencher_retzeh',
  };

  const yaalehVeYavo = {
    titleHebrew: 'לְרֹאשׁ חֹדֶשׁ וְיוֹם טוֹב: יַעֲלֶה וְיָבֹא',
    titleEnglish: 'Rosh Chodesh & Yom Tov — Ya’aleh V’Yavo',
    titleKey: 'title_bencher_yaaleh',
    hebrew:
      'אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, יַעֲלֶה וְיָבֹא וְיַגִּיעַ וְיֵרָאֶה וְיֵרָצֶה וְיִשָּׁמַע וְיִפָּקֵד וְיִזָּכֵר זִכְרוֹנֵנוּ וּפִקְדוֹנֵנוּ, וְזִכְרוֹן אֲבוֹתֵינוּ, וְזִכְרוֹן מָשִׁיחַ בֶּן דָּוִד עַבְדֶּךָ, וְזִכְרוֹן יְרוּשָׁלַיִם עִיר קָדְשֶׁךָ, וְזִכְרוֹן כָּל עַמְּךָ בֵּית יִשְׂרָאֵל לְפָנֶיךָ, לִפְלֵיטָה לְטוֹבָה לְחֵן וּלְחֶסֶד וּלְרַחֲמִים לְחַיִּים וּלְשָׁלוֹם בְּיוֹם [רֹאשׁ הַחֹדֶשׁ / חַג הַמַּצּוֹת / חַג הַשָּׁבוּעוֹת / חַג הַסֻּכּוֹת / שְׁמִינִי חַג הָעֲצֶרֶת / הַזִּכָּרוֹן] הַזֶּה. זָכְרֵנוּ יְיָ אֱלֹהֵינוּ בּוֹ לְטוֹבָה, וּפָקְדֵנוּ בוֹ לִבְרָכָה, וְהוֹשִׁיעֵנוּ בוֹ לְחַיִּים.',
    english:
      'Our God and God of our ancestors, may our remembrance and the remembrance of Jerusalem and all Israel rise before You for deliverance, goodness, grace, kindness, mercy, life, and peace on this day of [Rosh Chodesh / Pesach / Shavuot / Sukkot / Shemini Atzeret / Rosh Hashanah]. Remember us for good, visit us with blessing, and save us for life.',
    translationKey: 'bencher_yaaleh',
  };

  const hatov: BencherSectionBlock = {
    titleHebrew: 'הַטּוֹב וְהַמֵּטִיב וְהָרַחֲמָן',
    titleEnglish: 'Fourth Blessing — Goodness & HaRachaman',
    titleKey: 'title_bencher_hatov',
    hebrew: isSefard || isEdot
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הָאֵל אָבִינוּ מַלְכֵּנוּ אַדִּירֵנוּ בּוֹרְאֵנוּ גּוֹאֲלֵנוּ יוֹצְרֵנוּ קְדוֹשֵׁנוּ קְדוֹשׁ יַעֲקֹב, רוֹעֵנוּ רוֹעֵה יִשְׂרָאֵל, הַמֶּלֶךְ הַטּוֹב וְהַמֵּטִיב לַכֹּל, שֶׁבְּכָל יוֹם וָיוֹם הוּא הֵטִיב הוּא מֵטִיב הוּא יֵיטִיב לָנוּ, הוּא גְמָלָנוּ הוּא גוֹמְלֵנוּ הוּא יִגְמְלֵנוּ לָעַד לְחֵן וּלְחֶסֶד וּלְרַחֲמִים וּלְרֶוַח הַצָּלָה וְהַצְלָחָה בְּרָכָה וִישׁוּעָה נֶחָמָה פַּרְנָסָה וְכַלְכָּלָה וְרַחֲמִים וְחַיִּים וְשָׁלוֹם וְכָל טוֹב, וּמִכָּל טוֹב לְעוֹלָם אַל יְחַסְּרֵנוּ.\nהָרַחֲמָן, הוּא יִמְלוֹךְ עָלֵינוּ לְעוֹלָם וָעֶד. הָרַחֲמָן, הוּא יְפַרְנְסֵנוּ בְּכָבוֹד. הָרַחֲמָן, הוּא יְבָרֵךְ אֶת בַּעַל הַבַּיִת הַזֶּה וְאֶת כָּל הַמְּסֻבִּים כָּאן, אוֹתָנוּ וְאֶת כָּל אֲשֶׁר לָנוּ, בִּבְרָכָה שְׁלֵמָה, וְנֹאמַר אָמֵן. [בְּשַׁבָּת: הָרַחֲמָן, הוּא יַנְחִילֵנוּ יוֹם שֶׁכֻּלּוֹ שַׁבָּת וּמְנוּחָה לְחַיֵּי הָעוֹלָמִים.]\nמִגְדּוֹל יְשׁוּעוֹת מַלְכּוֹ וְעֹשֶׂה חֶסֶד לִמְשִׁיחוֹ לְדָוִד וּלְזַרְעוֹ עַד עוֹלָם. עֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הָאֵל אָבִינוּ מַלְכֵּנוּ אַדִּירֵנוּ בּוֹרְאֵנוּ גּוֹאֲלֵנוּ יוֹצְרֵנוּ קְדוֹשֵׁנוּ קְדוֹשׁ יַעֲקֹב, רוֹעֵנוּ רוֹעֵה יִשְׂרָאֵל, הַמֶּלֶךְ הַטּוֹב וְהַמֵּטִיב לַכֹּל, שֶׁבְּכָל יוֹם וָיוֹם הוּא הֵטִיב הוּא מֵטִיב הוּא יֵיטִיב לָנוּ. הוּא גְמָלָנוּ הוּא גוֹמְלֵנוּ הוּא יִגְמְלֵנוּ לָעַד לְחֵן וּלְחֶסֶד וּלְרַחֲמִים וּלְרֶוַח הַצָּלָה וְהַצְלָחָה בְּרָכָה וִישׁוּעָה נֶחָמָה פַּרְנָסָה וְכַלְכָּלָה וְרַחֲמִים וְחַיִּים וְשָׁלוֹם וְכָל טוֹב, וּמִכָּל טוֹב לְעוֹלָם אַל יְחַסְּרֵנוּ.\nהָרַחֲמָן, הוּא יִמְלֹךְ עָלֵינוּ לְעוֹלָם וָעֶד. הָרַחֲמָן, הוּא יְפַרְנְסֵנוּ בְּכָבוֹד. הָרַחֲמָן, הוּא יְבָרֵךְ אֶת בַּעַל הַבַּיִת הַזֶּה וְאֶת אִשְׁתּוֹ וְאֶת כָּל הַמְּסֻבִּים כָּאן, אוֹתָנוּ וְאֶת כָּל אֲשֶׁר לָנוּ, בִּבְרָכָה שְׁלֵמָה, וְנֹאמַר אָמֵן. [בְּשַׁבָּת: הָרַחֲמָן, הוּא יַנְחִילֵנוּ יוֹם שֶׁכֻּלּוֹ שַׁבָּת וּמְנוּחָה לְחַיֵּי הָעוֹלָמִים.]\nמַגְדִּיל (בְּשַׁבָּת וְיוֹם טוֹב: מִגְדּוֹל) יְשׁוּעוֹת מַלְכּוֹ וְעֹשֶׂה חֶסֶד לִמְשִׁיחוֹ לְדָוִד וּלְזַרְעוֹ עַד עוֹלָם. עֹשֶׂה שָׁלוֹם בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן.',
    english:
      'Blessed are You, Eternal our God, King of the universe, our Father, King, Creator, and Shepherd, the good King who does good to all every single day. May the Merciful One reign over us forever, sustain us with dignity, and bless this household and all gathered here with complete blessing. [On Shabbat: May the Merciful One grant us a world that is entirely Shabbat and eternal rest.] He who makes peace in His heights, may He make peace upon us and upon all Israel, and say Amen.',
    translationKey: 'bencher_hatov',
  };

  const shevaBrachot: BencherSectionBlock = {
    titleHebrew: 'שֶׁבַע בְּרָכוֹת לִסְעוּדַת חָתָן וְכַלָּה',
    titleEnglish: 'Sheva Brachot (Wedding Festive Meal)',
    titleKey: 'title_bencher_sheva',
    rubricHebrew: 'בִּסְעוּדַת חָתָן וְכַלָּה בַּעֲשָׂרָה וּפָנִים חֲדָשׁוֹת',
    rubricEnglish: 'Recited after Birkat HaMazon during the seven days of wedding celebrations.',
    rubricKey: 'bencher_rubric_sheva',
    hebrew:
      'א. בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהַכֹּל בָּרָא לִכְבוֹדוֹ.\nב. בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, יוֹצֵר הָאָדָם.\nג. בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּצַלְמוֹ, בְּצֶלֶם דְּמוּת תַּבְנִיתוֹ, וְהִתְקִין לוֹ מִמֶּנּוּ בִּנְיַן עֲדֵי עַד. בָּרוּךְ אַתָּה יְיָ, יוֹצֵר הָאָדָם.\nד. שׂוֹשׂ תָּשִׂישׂ וְתָגֵל הָעֲקָרָה בְּקִבּוּץ בָּנֶיהָ לְתוֹכָהּ בְּשִׂמְחָה. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ.\nה. שַׂמֵּחַ תְּשַׂמַּח רֵעִים הָאֲהוּבִים כְּשַׂמֵּחֲךָ יְצִירְךָ בְּגַן עֵדֶן מִקֶּדֶם. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן וְכַלָּה.\nו. בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּרָא שָׂשׂוֹן וְשִׂמְחָה, חָתָן וְכַלָּה, גִּילָה רִנָּה דִּיצָה וְחֶדְוָה, אַהֲבָה וְאַחֲוָה וְשָׁלוֹם וְרֵעוּת. מְהֵרָה יְיָ אֱלֹהֵינוּ יִשָּׁמַע בְּעָרֵי יְהוּדָה וּבְחוּצוֹת יְרוּשָׁלַיִם קוֹל שָׂשׂוֹן וְקוֹל שִׂמְחָה, קוֹל חָתָן וְקוֹל כַּלָּה. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ חָתָן עִם הַכַּלָּה.\nז. בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
    english:
      'Seven Wedding Blessings over a cup of wine: Creator of all for His glory · Creator of humanity · Forming humanity in His image · Rejoicing Zion with her children · Gladdening these beloved companions · Creator of joy and gladness, groom and bride · Creator of the fruit of the vine.',
    translationKey: 'bencher_sheva',
  };

  const alHaMichyah: BencherSectionBlock = {
    titleHebrew: 'בְּרָכָה מֵעֵין שָׁלוֹשׁ (עַל הַמִּחְיָה)',
    titleEnglish: 'Al HaMichyah — After Grain, Wine & Seven-Species Fruit',
    titleKey: 'title_bencher_almichyah',
    rubricHebrew: 'בָּחֲרוּ אֶת הַנֻּסָּח בְּסוֹגְרַיִם לְפִי הַמַּאֲכָל: מְזוֹנוֹת / יַיִן / פֵּרוֹת שִׁבְעַת הַמִּינִים',
    rubricEnglish: 'Select the bracketed phrase matching what was eaten: Grain (Mezonot), Wine, or 7-Species Fruit.',
    rubricKey: 'bencher_rubric_almichyah',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, עַל [הַמִּחְיָה וְעַל הַכַּלְכָּלָה / הַגֶּפֶן וְעַל פְּרִי הַגֶּפֶן / הָעֵץ וְעַל פְּרִי הָעֵץ], וְעַל תְּנוּבַת הַשָּׂדֶה, וְעַל אֶרֶץ חֶמְדָּה טוֹבָה וּרְחָבָה שֶׁרָצִיתָ וְהִנְחַלְתָּ לַאֲבוֹתֵינוּ לֶאֱכוֹל מִפִּרְיָהּ וְלִשְׂבֹּעַ מִטּוּבָהּ. רַחֵם נָא יְיָ אֱלֹהֵינוּ עַל יִשְׂרָאֵל עַמֶּךָ, וְעַל יְרוּשָׁלַיִם עִירֶךָ, וְעַל צִיּוֹן מִשְׁכַּן כְּבוֹדֶךָ, וְעַל מִזְבְּחֶךָ וְעַל הֵיכָלֶךָ, וּבְנֵה יְרוּשָׁלַיִם עִיר הַקֹּדֶשׁ בִּמְהֵרָה בְיָמֵינוּ, וְהַעֲלֵנוּ לְתוֹכָהּ וְשַׂמְּחֵנוּ בְּבִנְיָנָהּ, וְנֹאכַל מִפִּרְיָהּ וְנִשְׂבַּע מִטּוּבָהּ, וּנְבָרֶכְךָ עָלֶיהָ בִּקְדֻשָּׁה וּבְטָהֳרָה. [בְּשַׁבָּת: וּרְצֵה וְהַחֲלִיצֵנוּ בְּיוֹם הַשַּׁבָּת הַזֶּה | בְּרֹאשׁ חֹדֶשׁ: וְזָכְרֵנוּ לְטוֹבָה בְּיוֹם רֹאשׁ הַחֹדֶשׁ הַזֶּה | בְּיוֹם טוֹב: וְשַׂמְּחֵנוּ בְּיוֹם חַג הַזֶּה.] כִּי אַתָּה יְיָ טוֹב וּמֵטִיב לַכֹּל, וְנוֹדֶה לְךָ עַל הָאָרֶץ וְעַל [הַמִּחְיָה / פְּרִי הַגָּפֶן / הַפֵּרוֹת]. בָּרוּךְ אַתָּה יְיָ, עַל הָאָרֶץ וְעַל [הַמִּחְיָה / פְּרִי הַגָּפֶן / הַפֵּרוֹת].',
    english:
      'Blessed are You, Eternal our God, King of the universe, for [the sustenance / the vine and its fruit / the tree and its fruit], for the produce of the field, and for the desirable, good, and spacious land You gave our ancestors. Have compassion upon Israel, Jerusalem, and Zion; rebuild Jerusalem speedily in our days. [On Shabbat: Strengthen us on this Shabbat day / On Rosh Chodesh: Remember us for good / On Yom Tov: Gladden us on this festival.] Blessed are You, Eternal, for the land and for [the sustenance / the fruit of the vine / the fruits].',
    translationKey: 'bencher_almichyah',
  };

  const boreiNefashot: BencherSectionBlock = {
    titleHebrew: 'בּוֹרֵא נְפָשׁוֹת',
    titleEnglish: 'Borei Nefashot — After Other Foods & Drinks',
    titleKey: 'title_bencher_boreinefashot',
    hebrew:
      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא נְפָשׁוֹת רַבּוֹת וְחֶסְרוֹנָן עַל כָּל מַה שֶּׁבָּרָא לְהַחֲיוֹת בָּהֶם נֶפֶשׁ כָּל חָי. בָּרוּךְ חֵי הָעוֹלָמִים.',
    english:
      'Blessed are You, Eternal our God, King of the universe, who creates numerous living beings with their needs, for all that He has created with which to sustain the life of every living thing. Blessed is He who is the Life of all worlds.',
    translationKey: 'bencher_boreinefashot',
  };

  return {
    shirHaMaalot,
    zimun,
    hazan,
    nodeh,
    alHaNissim,
    boneh,
    retzeh,
    yaalehVeYavo,
    hatov,
    shevaBrachot,
    alHaMichyah,
    boreiNefashot,
  };
}
