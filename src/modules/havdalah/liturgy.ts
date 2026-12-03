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
  eliyahu: HavdalahSectionData;
  hamavdil: HavdalahSectionData;
  veyitenLecha: HavdalahSectionData;
}

export function getHavdalahLiturgy(nusach: Nusach): HavdalahLiturgyBundle {
  const isEdot = nusach === 'edot_hamizrach' || nusach === 'yemenite';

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

  const veyitenLecha: HavdalahSectionData = {
    titleHebrew: 'וְיִתֶּן לְךָ',
    titleEnglish: 'Veyiten Lecha — Blessings for Abundance in the New Week',
    titleKey: 'title_havdalah_veyiten',
    hebrew:
      'וְיִתֶּן לְךָ הָאֱלֹהִים מִטַּל הַשָּׁמַיִם וּמִשְׁמַנֵּי הָאָרֶץ וְרֹב דָּגָן וְתִירֹשׁ. בָּרוּךְ אַתָּה בָּעִיר וּבָרוּךְ אַתָּה בַּשָּׂדֶה. בָּרוּךְ אַתָּה בְּבֹאֶךָ וּבָרוּךְ אַתָּה בְּצֵאתֶךָ. יְצַו יְיָ אִתְּךָ אֶת הַבְּרָכָה בַּאֲסָמֶיךָ וּבְכֹל מִשְׁלַח יָדֶךָ.',
    english:
      'May God grant you of the dew of heaven and the richness of the earth, and abundant grain and wine. Blessed shall you be in the city and blessed in the field; blessed in your coming and blessed in your going. May the Eternal command blessing upon all the work of your hands.',
    translationKey: 'havdalah_veyiten',
  };

  return {
    opening,
    wine,
    besamim,
    flame,
    havdalahBlessing,
    eliyahu,
    hamavdil,
    veyitenLecha,
  };
}
