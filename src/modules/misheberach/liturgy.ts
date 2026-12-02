import { Nusach } from '../../types/card';
import {
  MiSheberachCustomNames,
  MiSheberachOccasion,
  NamePlaceholderStyle,
} from './types';

export type MiSheberachFormKey = 'man' | 'woman' | 'men_plural' | 'women_plural';

export interface MiSheberachEntry {
  key: MiSheberachFormKey;
  badgeHebrew: string;
  hebrewTitle: string;
  englishTitle: string;
  grammarHintHebrew: string;
  openingHebrew: string;
  nameSlotHebrew: string;
  bodyBeforeOccasionHebrew: string;
  occasionCueHebrew: string;
  closingHebrew: string;
  englishText: string;
}

export interface Psalm121Data {
  hebrewTitle: string;
  englishTitle: string;
  hebrewText: string;
  englishText: string;
}

function getOccasionCue(occasion: MiSheberachOccasion): { hebrew: string; english: string } {
  if (occasion === 'shabbat') {
    return {
      hebrew: 'שַׁבָּת הִיא מִלִּזְעֹק וּרְפוּאָה קְרוֹבָה לָבוֹא,',
      english: 'It is Shabbat when one does not cry out, and healing is soon to come,',
    };
  }
  if (occasion === 'yom_tov') {
    return {
      hebrew: 'יוֹם טוֹב הוּא מִלִּזְעֹק וּרְפוּאָה קְרוֹבָה לָבוֹא,',
      english: 'It is Yom Tov when one does not cry out, and healing is soon to come,',
    };
  }
  if (occasion === 'weekday') {
    return { hebrew: '', english: '' };
  }
  return {
    hebrew:
      '(בְּשַׁבָּת: שַׁבָּת הִיא מִלִּזְעֹק וּרְפוּאָה קְרוֹבָה לָבוֹא · בְּיוֹם טוֹב: יוֹם טוֹב הוּא מִלִּזְעֹק וּרְפוּאָה קְרוֹבָה לָבוֹא)',
    english:
      '[On Shabbat: It is Shabbat when one does not cry out, and healing is soon to come · On Yom Tov: It is Yom Tov when one does not cry out, and healing is soon to come]',
  };
}

function getNameSlot(
  key: MiSheberachFormKey,
  nameStyle: NamePlaceholderStyle,
  customNames: MiSheberachCustomNames
): string {
  if (nameStyle === 'custom') {
    const custom =
      key === 'man'
        ? customNames.man.trim()
        : key === 'woman'
        ? customNames.woman.trim()
        : key === 'men_plural'
        ? customNames.menPlural.trim()
        : customNames.womenPlural.trim();
    if (custom) return custom;
  }
  if (nameStyle === 'blanks') {
    if (key === 'man') return '________ בֶּן ________';
    if (key === 'woman') return '________ בַּת ________';
    if (key === 'men_plural') return '________ בֶּן ________ וְ________ בֶּן ________';
    return '________ בַּת ________ וְ________ בַּת ________';
  }
  if (key === 'man') return '(פְּלוֹנִי בֶּן פְּלוֹנִית)';
  if (key === 'woman') return '(פְּלוֹנִית בַּת פְּלוֹנִית)';
  if (key === 'men_plural') return '(פְּלוֹנִי בֶּן פְּלוֹנִית וּפְלוֹנִי בֶּן פְּלוֹנִית)';
  return '(פְּלוֹנִית בַּת פְּלוֹנִית וּפְלוֹנִית בַּת פְּלוֹנִית)';
}

export function getMiSheberachEntries(
  nusach: Nusach,
  occasion: MiSheberachOccasion,
  nameStyle: NamePlaceholderStyle,
  customNames: MiSheberachCustomNames,
  includeMatriarchs: boolean,
  includeTzedakah: boolean
): Record<MiSheberachFormKey, MiSheberachEntry> {
  const occ = getOccasionCue(occasion);
  const isSephardiStyle = nusach === 'edot_hamizrach' || nusach === 'yemenite';

  const buildEntry = (key: MiSheberachFormKey): MiSheberachEntry => {
    const isFemale = key === 'woman' || key === 'women_plural';
    const isPlural = key === 'men_plural' || key === 'women_plural';
    const nameSlot = getNameSlot(key, nameStyle, customNames);

    const badgeHebrew =
      key === 'man'
        ? 'יָחִיד'
        : key === 'woman'
        ? 'יְחִידָה'
        : key === 'men_plural'
        ? 'רַבִּים'
        : 'רַבּוֹת';

    const hebrewTitle =
      key === 'man'
        ? 'מִי שֶׁבֵּרַךְ לְחוֹלֶה (אִישׁ)'
        : key === 'woman'
        ? 'מִי שֶׁבֵּרַךְ לְחוֹלָה (אִשָּׁה)'
        : key === 'men_plural'
        ? 'מִי שֶׁבֵּרַךְ לַחוֹלִים (רַבִּים / מְעֹרָב)'
        : 'מִי שֶׁבֵּרַךְ לַחוֹלוֹת (רַבּוֹת)';

    const englishTitle =
      key === 'man'
        ? 'For a Man (Singular)'
        : key === 'woman'
        ? 'For a Woman (Singular)'
        : key === 'men_plural'
        ? 'For Men / Mixed Group (Plural)'
        : 'For Women (Plural)';

    const grammarHintHebrew =
      key === 'man'
        ? 'עָלָיו · לוֹ · אֵבָרָיו'
        : key === 'woman'
        ? 'עָלֶיהָ · לָהּ · אֵבָרֶיהָ'
        : key === 'men_plural'
        ? 'עֲלֵיהֶם · לָהֶם · אֵבָרֵיהֶם'
        : 'עֲלֵיהֶן · לָהֶן · אֵבָרֵיהֶן';

    if (isSephardiStyle) {
      const matriarchClause = includeMatriarchs
        ? ' וְאִמּוֹתֵינוּ שָׂרָה רִבְקָה רָחֵל וְלֵאָה'
        : '';

      const openingHebrew =
        nusach === 'yemenite'
          ? `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב${matriarchClause}, הוּא יְבָרֵךְ וִירַפֵּא אֶת ${
              key === 'man'
                ? 'הַחוֹלֶה'
                : key === 'woman'
                ? 'הַחוֹלָה'
                : key === 'men_plural'
                ? 'הַחוֹלִים הָאֵלֶּה'
                : 'הַחוֹלוֹת הָאֵלֶּה'
            }`
          : isFemale && !isPlural
          ? `מִי שֶׁבֵּרַךְ אִמּוֹתֵינוּ הַקְּדוֹשׁוֹת שָׂרָה רִבְקָה רָחֵל וְלֵאָה, הוּא יְבָרֵךְ אֶת כָּל חוֹלֵי יִשְׂרָאֵל וּבִכְלָלָם יְבָרֵךְ וִירַפֵּא אֶת הַחוֹלָה`
          : `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ הַקְּדוֹשִׁים אַבְרָהָם יִצְחָק וְיַעֲקֹב, מֹשֶׁה וְאַהֲרֹן, דָּוִד וּשְׁלֹמֹה${matriarchClause}, הוּא יְבָרֵךְ אֶת כָּל חוֹלֵי יִשְׂרָאֵל וּבִכְלָלָם יְבָרֵךְ וִירַפֵּא אֶת ${
              key === 'man'
                ? 'הַחוֹלֶה'
                : key === 'men_plural'
                ? 'הַחוֹלִים הַלָּלוּ'
                : 'הַחוֹלוֹת הַלָּלוּ'
            }`;

      const tzedakahSuffix =
        key === 'man'
          ? 'בַּעֲבוּרוֹ'
          : key === 'woman'
          ? 'בַּעֲבוּרָהּ'
          : key === 'men_plural'
          ? 'בַּעֲבוּרָם'
          : 'בַּעֲבוּרָן';

      const tzedakahClause = includeTzedakah
        ? ` בַּעֲבוּר שֶׁיִּתְּנוּ צְדָקָה ${tzedakahSuffix}.`
        : '.';

      const pronounTo =
        key === 'man' ? 'לוֹ' : key === 'woman' ? 'לָהּ' : key === 'men_plural' ? 'לָהֶם' : 'לָהֶן';
      const limbsPhrase =
        key === 'man'
          ? 'בִּרְמַ״ח אֵבָרָיו וּבִשְׁסָ״ה גִּידָיו'
          : key === 'woman'
          ? 'בְּכָל אֵבָרֶיהָ וְגִידֶיהָ'
          : key === 'men_plural'
          ? 'בְּכָל אֵבָרֵיהֶם וְגִידֵיהֶם'
          : 'בְּכָל אֵבָרֵיהֶן וְגִידֵיהֶן';

      const bodyBeforeOccasionHebrew = `${tzedakahClause} הַקָּדוֹשׁ בָּרוּךְ הוּא יִמָּלֵא רַחֲמִים ${
        key === 'man'
          ? 'עָלָיו'
          : key === 'woman'
          ? 'עָלֶיהָ'
          : key === 'men_plural'
          ? 'עֲלֵיהֶם'
          : 'עֲלֵיהֶן'
      } וְיִשְׁלַח ${pronounTo} מְהֵרָה רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, רְפוּאַת הַנֶּפֶשׁ וּרְפוּאַת הַגּוּף, ${limbsPhrase}, בְּתוֹךְ שְׁאָר חוֹלֵי עַמּוֹ יִשְׂרָאֵל. אֵל נָא רְפָא נָא ${pronounTo}, אֵל נָא רְפָא נָא ${pronounTo}.`;

      const closingHebrew = 'וְכֵן יְהִי רָצוֹן, וְנֹאמַר אָמֵן:';

      const objEn =
        key === 'man'
          ? 'him'
          : key === 'woman'
          ? 'her'
          : key === 'men_plural'
          ? 'them (men/all)'
          : 'them (women)';

      const englishText = `May He Who blessed our holy ancestors bless and heal ${
        key === 'man'
          ? 'this ill man'
          : key === 'woman'
          ? 'this ill woman'
          : key === 'men_plural'
          ? 'these ill individuals'
          : 'these ill women'
      } among all the ill of Israel, and send ${objEn} a swift and complete healing from heaven—healing of soul and healing of body—in all limbs and sinews. “Please, O G-d, heal ${objEn}!” ${occ.english} May it be His will, and let us say: Amen.`;

      return {
        key,
        badgeHebrew,
        hebrewTitle,
        englishTitle,
        grammarHintHebrew,
        openingHebrew,
        nameSlotHebrew: nameSlot,
        bodyBeforeOccasionHebrew,
        occasionCueHebrew: occ.hebrew,
        closingHebrew,
        englishText,
      };
    }

    // Ashkenaz, Sefard, Chabad
    const matriarchClause =
      includeMatriarchs || isFemale
        ? ', וְאִמּוֹתֵינוּ שָׂרָה רִבְקָה רָחֵל וְלֵאָה'
        : '';

    const subjectHebrew =
      key === 'man'
        ? 'אֶת הַחוֹלֶה'
        : key === 'woman'
        ? 'אֶת הַחוֹלָה'
        : key === 'men_plural'
        ? 'אֶת הַחוֹלִים'
        : 'אֶת הַחוֹלוֹת';

    const openingHebrew = `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב, מֹשֶׁה וְאַהֲרֹן, דָּוִד וּשְׁלֹמֹה${matriarchClause}, הוּא יְבָרֵךְ וִירַפֵּא ${subjectHebrew}`;

    const tzedakahSuffix =
      key === 'man'
        ? 'בַּעֲבוּרוֹ'
        : key === 'woman'
        ? 'בַּעֲבוּרָהּ'
        : key === 'men_plural'
        ? 'בַּעֲבוּרָם'
        : 'בַּעֲבוּרָן';

    const tzedakahClause = includeTzedakah
      ? `, בַּעֲבוּר שֶׁיִּתְּנוּ צְדָקָה ${tzedakahSuffix}. בִּשְׂכַר זֶה`
      : '.';

    const verbsPhrase =
      key === 'man'
        ? 'עָלָיו, לְהַחֲלִימוֹ וּלְרַפְּאֹתוֹ וּלְהַחֲזִיקוֹ וּלְהַחֲיוֹתוֹ, וְיִשְׁלַח לוֹ מְהֵרָה רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, לִרְמַ״ח אֵבָרָיו וּשְׁסָ״ה גִּידָיו,'
        : key === 'woman'
        ? 'עָלֶיהָ, לְהַחֲלִימָהּ וּלְרַפְּאוֹתָהּ וּלְהַחֲזִיקָהּ וּלְהַחֲיוֹתָהּ, וְיִשְׁלַח לָהּ מְהֵרָה רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, לְכָל אֵבָרֶיהָ וְגִידֶיהָ,'
        : key === 'men_plural'
        ? 'עֲלֵיהֶם, לְהַחֲלִימָם וּלְרַפְּאֹתָם וּלְהַחֲזִיקָם וּלְהַחֲיוֹתָם, וְיִשְׁלַח לָהֶם מְהֵרָה רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, לְכָל אֵבָרֵיהֶם וְגִידֵיהֶם,'
        : 'עֲלֵיהֶן, לְהַחֲלִימָן וּלְרַפְּאוֹתָן וּלְהַחֲזִיקָן וּלְהַחֲיוֹתָן, וְיִשְׁלַח לָהֶן מְהֵרָה רְפוּאָה שְׁלֵמָה מִן הַשָּׁמַיִם, לְכָל אֵבָרֵיהֶן וְגִידֵיהֶן,';

    const bodyBeforeOccasionHebrew = `${tzedakahClause} הַקָּדוֹשׁ בָּרוּךְ הוּא יִמָּלֵא רַחֲמִים ${verbsPhrase} בְּתוֹךְ שְׁאָר חוֹלֵי יִשְׂרָאֵל, רְפוּאַת הַנֶּפֶשׁ וּרְפוּאַת הַגּוּף,`;

    const closingHebrew = 'הַשְׁתָּא בַּעֲגָלָא וּבִזְמַן קָרִיב, וְנֹאמַר אָמֵן:';

    const objEn =
      key === 'man'
        ? 'him'
        : key === 'woman'
        ? 'her'
        : key === 'men_plural'
        ? 'them'
        : 'them (women)';

    const englishText = `May He Who blessed our forefathers Abraham, Isaac, and Jacob, Moses and Aaron, David and Solomon${
      includeMatriarchs || isFemale ? ', and our foremothers Sarah, Rebecca, Rachel, and Leah' : ''
    }, bless and heal ${
      key === 'man'
        ? 'the ill man'
        : key === 'woman'
        ? 'the ill woman'
        : key === 'men_plural'
        ? 'the ill individuals'
        : 'the ill women'
    }${
      includeTzedakah ? ', in merit of charity pledged on their behalf' : ''
    }. May the Holy One, blessed be He, be filled with compassion for ${objEn}, to restore, heal, strengthen, and enliven ${objEn}, and swiftly send ${objEn} a complete healing from heaven—healing of soul and healing of body—among all the ill of Israel. ${occ.english} Speedily and soon, and let us say: Amen.`;

    return {
      key,
      badgeHebrew,
      hebrewTitle,
      englishTitle,
      grammarHintHebrew,
      openingHebrew,
      nameSlotHebrew: nameSlot,
      bodyBeforeOccasionHebrew,
      occasionCueHebrew: occ.hebrew,
      closingHebrew,
      englishText,
    };
  };

  return {
    man: buildEntry('man'),
    woman: buildEntry('woman'),
    men_plural: buildEntry('men_plural'),
    women_plural: buildEntry('women_plural'),
  };
}

export const PSALM_121_DATA: Psalm121Data = {
  hebrewTitle: 'תְּהִלִּים קכ״א · שִׁיר לַמַּעֲלוֹת',
  englishTitle: 'Psalm 121 · A Song of Ascents (Refuah)',
  hebrewText:
    'שִׁיר לַמַּעֲלוֹת, אֶשָּׂא עֵינַי אֶל הֶהָרִים, מֵאַיִן יָבֹא עֶזְרִי: עֶזְרִי מֵעִם יְיָ, עֹשֵׂה שָׁמַיִם וָאָרֶץ: אַל יִתֵּן לַמּוֹט רַגְלֶךָ, אַל יָנוּם שֹׁמְרֶךָ: הִנֵּה לֹא יָנוּם וְלֹא יִישָׁן, שׁוֹמֵר יִשְׂרָאֵל: יְיָ שֹׁמְרֶךָ, יְיָ צִלְּךָ עַל יַד יְמִינֶךָ: יוֹמָם הַשֶּׁמֶשׁ לֹא יַכֶּכָּה, וְיָרֵחַ בַּלָּיְלָה: יְיָ יִשְׁמָרְךָ מִכָּל רָע, יִשְׁמֹר אֶת נַפְשֶׁךָ: יְיָ יִשְׁמָר צֵאתְךָ וּבוֹאֶךָ, מֵעַתָּה וְעַד עוֹלָם:',
  englishText:
    'A Song of Ascents. I lift my eyes to the mountains—from where will my help come? My help comes from the L-rd, Maker of heaven and earth. He will not let your foot falter; your Guardian does not slumber. Behold, the Guardian of Israel neither slumbers nor sleeps. The L-rd is your Guardian; the L-rd is your shade at your right hand. By day the sun will not harm you, nor the moon by night. The L-rd will guard you from all evil; He will guard your soul. The L-rd will guard your going out and your coming in, from now and forever.',
};

export const GRAMMAR_QUICK_GUIDE = [
  { label: 'Man (יָחִיד)', forms: 'הַחוֹלֶה · בַּעֲבוּרוֹ · עָלָיו · לְהַחֲלִימוֹ · לוֹ · אֵבָרָיו' },
  { label: 'Woman (יְחִידָה)', forms: 'הַחוֹלָה · בַּעֲבוּרָהּ · עָלֶיהָ · לְהַחֲלִימָהּ · לָהּ · אֵבָרֶיהָ' },
  { label: 'Men / Mixed (רַבִּים)', forms: 'הַחוֹלִים · בַּעֲבוּרָם · עֲלֵיהֶם · לְהַחֲלִימָם · לָהֶם · אֵבָרֵיהֶם' },
  { label: 'Women (רַבּוֹת)', forms: 'הַחוֹלוֹת · בַּעֲבוּרָן · עֲלֵיהֶן · לְהַחֲלִימָן · לָהֶן · אֵבָרֵיהֶן' },
];
