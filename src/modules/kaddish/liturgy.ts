import { Nusach } from '../../types/card';
import { KaddishTypeId } from './types';

export interface KaddishTypeMeta {
  id: KaddishTypeId;
  code: 'A' | 'B' | 'C' | 'D' | 'E';
  hebrewName: string;
  englishName: string;
  shortName: string;
  titleKey: string;
  whoSaysHebrew: string;
  whoSaysEnglish: string;
  whenSaidHebrew: string;
  whenSaidEnglish: string;
  whenSaidKey: string;
  routeSteps: string;
  routeStepsHebrew: string;
}

export interface KaddishBlockData {
  id:
    | 'coreOpening'
    | 'burialOpening'
    | 'yeheiShmei'
    | 'yitbarach'
    | 'titkabel'
    | 'alYisrael'
    | 'yeheiShlama'
    | 'osehShalom';
  blockNumber: string;
  titleHebrew: string;
  titleEnglish: string;
  titleKey: string;
  applicableTypes: KaddishTypeId[];
  stopCueHebrew?: string;
  stopCueEnglish?: string;
  rubricHebrew?: string;
  rubricEnglish?: string;
  hebrew: string;
  english: string;
  translationKey: string;
}

export interface StandaloneKaddishData {
  meta: KaddishTypeMeta;
  rubricHebrew: string;
  rubricEnglish: string;
  rubricKey: string;
  paragraphs: {
    hebrew: string;
    english: string;
    translationKey: string;
    highlightRole?: 'congregation' | 'unique' | 'closing';
  }[];
}

export interface KaddishLiturgyBundle {
  types: KaddishTypeMeta[];
  blocks: KaddishBlockData[];
  standalone: Record<KaddishTypeId, StandaloneKaddishData>;
  standingNoteHebrew: string;
  standingNoteEnglish: string;
}

export const KADDISH_TYPE_ORDER: KaddishTypeId[] = [
  'chatziKaddish',
  'kaddishYatom',
  'kaddishDrabanan',
  'kaddishShalem',
  'kaddishHagadol',
];

export const KADDISH_TYPE_META: Record<KaddishTypeId, KaddishTypeMeta> = {
  chatziKaddish: {
    id: 'chatziKaddish',
    code: 'A',
    hebrewName: 'חֲצִי קַדִּישׁ',
    englishName: 'Chatzi Kaddish (Half Kaddish)',
    shortName: 'Half Kaddish',
    titleKey: 'title_kaddish_chatzi',
    whoSaysHebrew: 'שְׁלִיחַ צִבּוּר',
    whoSaysEnglish: 'Prayer Leader (Shaliach Tzibbur)',
    whenSaidHebrew:
      'לְהַפְרִיד בֵּין חֶלְקֵי הַתְּפִלָּה: אַחַר פְּסוּקֵי דְּזִמְרָא (יִשְׁתַּבַּח), לִפְנֵי קְרִיאַת הַתּוֹרָה וְאַחֲרֶיהָ, אַחַר אַשְׁרֵי שֶׁל מִנְחָה וְלִפְנֵי עֲמִידַת מוּסָף וְעַרְבִית.',
    whenSaidEnglish:
      'Marks transitions between prayer sections: after Yishtabach (before Barechu), after Torah Reading, before Mussaf, before Mincha Amidah, and before Maariv Amidah.',
    whenSaidKey: 'kaddish_when_chatzi',
    routeSteps: 'Read 1 → 2 → 3 → STOP',
    routeStepsHebrew: '1 ← 2 ← 3 ← סוֹף',
  },
  kaddishYatom: {
    id: 'kaddishYatom',
    code: 'B',
    hebrewName: 'קַדִּישׁ יָתוֹם',
    englishName: 'Kaddish Yatom (Mourner’s Kaddish)',
    shortName: 'Mourner’s (Yatom)',
    titleKey: 'title_kaddish_yatom',
    whoSaysHebrew: 'אָבֵל / יָאהרְצַייט',
    whoSaysEnglish: 'Mourner / Yahrzeit',
    whenSaidHebrew:
      'נֶאֱמָר בַּעֲמִידָה עַל יְדֵי הָאֲבֵלִים (י״א חֹדֶשׁ עַל הוֹרִים, ל׳ יוֹם עַל שְׁאָר קְרוֹבִים, וּבְיוֹם הַיָּאהרְצַייט) אַחַר עָלֵינוּ, שִׁיר שֶׁל יוֹם, מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת וְאַנְעִים זְמִירוֹת.',
    whenSaidEnglish:
      'Recited standing by mourners (11 months for a parent, 30 days for other relatives, or on a Yahrzeit) after Aleinu, Psalm of the Day (Shir Shel Yom), Psalm 30, and Anim Zemirot.',
    whenSaidKey: 'kaddish_when_yatom',
    routeSteps: 'Read 1 → 2 → 3 → Jump to 6',
    routeStepsHebrew: '1 ← 2 ← 3 ← דַּלֵּג לְ-6',
  },
  kaddishDrabanan: {
    id: 'kaddishDrabanan',
    code: 'C',
    hebrewName: 'קַדִּישׁ דְּרַבָּנָן',
    englishName: 'Kaddish D’Rabanan (Rabbis’ Kaddish)',
    shortName: 'D’Rabanan (Scholars’)',
    titleKey: 'title_kaddish_drabanan',
    whoSaysHebrew: 'אָבֵל / מְסַיֵּם לִמּוּד',
    whoSaysEnglish: 'Mourner / After Torah Study',
    whenSaidHebrew:
      'נֶאֱמָר אַחַר לִמּוּד מִשְׁנָה, תַּלְמוּד אוֹ אַגָּדָה בְּמִנְיָן: אַחַר קָרְבָּנוֹת (אֵיזֶהוּ מְקוֹמָן / רַבִּי יִשְׁמָעֵאל), פִּטּוּם הַקְּטֹרֶת, בַּמֶּה מַדְלִיקִין וְאַחַר שִׁעוּר תּוֹרָה בְּרַבִּים.',
    whenSaidEnglish:
      'Recited after public study of Mishnah, Talmud, or Aggadah with a minyan: after Korbanot (Rabbi Yishmael), Pitum HaKetoret, Bameh Madlikin, and after any public Torah class.',
    whenSaidKey: 'kaddish_when_drabanan',
    routeSteps: 'Read 1 → 2 → 3 → Add 5 → 6',
    routeStepsHebrew: '1 ← 2 ← 3 ← הוֹסֵף 5 ← 6',
  },
  kaddishShalem: {
    id: 'kaddishShalem',
    code: 'D',
    hebrewName: 'קַדִּישׁ שָׁלֵם (תִּתְקַבֵּל)',
    englishName: 'Kaddish Shalem (Full / Titkabel)',
    shortName: 'Full (Titkabel)',
    titleKey: 'title_kaddish_shalem',
    whoSaysHebrew: 'שְׁלִיחַ צִבּוּר',
    whoSaysEnglish: 'Prayer Leader (Shaliach Tzibbur)',
    whenSaidHebrew:
      'נֶאֱמָר עַל יְדֵי שְׁלִיחַ הַצִּבּוּר לְאַחַר סִיּוּם תְּפִלַּת הָעֲמִידָה: אַחַר וּבָא לְצִיּוֹן בְּשַׁחֲרִית, וּמִיָּד אַחַר חֲזָרַת הַשַּׁ״ץ שֶׁל מוּסָף וּמִנְחָה וְאַחַר עֲמִידַת עַרְבִית.',
    whenSaidEnglish:
      'Recited by the prayer leader after completing the Amidah service: after Uva LeTzion (Shacharit), after Mussaf and Mincha Amidah repetition, and after the Maariv Amidah.',
    whenSaidKey: 'kaddish_when_shalem',
    routeSteps: 'Read 1 → 2 → 3 → Add 4 → 6',
    routeStepsHebrew: '1 ← 2 ← 3 ← הוֹסֵף 4 ← 6',
  },
  kaddishHagadol: {
    id: 'kaddishHagadol',
    code: 'E',
    hebrewName: 'קַדִּישׁ הַגָּדוֹל (דְּאִתְחַדְּתָא)',
    englishName: 'Kaddish HaGadol (Burial & Siyum)',
    shortName: 'Burial / Siyum',
    titleKey: 'title_kaddish_hagadol',
    whoSaysHebrew: 'אָבֵל בְּבֵית הָעָלְמִין / סִיּוּם מַסֶּכֶת',
    whoSaysEnglish: 'Mourner at Burial / Siyum Tractate',
    whenSaidHebrew:
      'נֶאֱמָר עַל יְדֵי הָאֲבֵלִים מִיָּד לְאַחַר הַקְּבוּרָה בְּבֵית הָעָלְמִין, וְכֵן בְּסִיּוּם מַסֶּכֶת תַּלְמוּד (עִם פִּסְקַת עַל יִשְׂרָאֵל בְּסִיּוּם).',
    whenSaidEnglish:
      'Recited at the cemetery immediately after burial, and upon completing a tractate of Talmud at a Siyum (adding the Al Yisrael paragraph at a Siyum).',
    whenSaidKey: 'kaddish_when_hagadol',
    routeSteps: 'Start 1E → 2 → 3 → (5 at Siyum) → 6',
    routeStepsHebrew: 'הַתְחֵל 1E ← 2 ← 3 ← (5 בְּסִיּוּם) ← 6',
  },
};

function getOpeningText(nusach: Nusach): { hebrew: string; english: string } {
  switch (nusach) {
    case 'ashkenaz':
      return {
        hebrew:
          'יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Exalted and hallowed be His great Name [Cong.: Amen] in the world which He created according to His will. May He establish His kingdom during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]',
      };
    case 'chabad_ari':
      return {
        hebrew:
          'יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ וְיַצְמַח פֻּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ. [עוֹנִים: אָמֵן] בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Exalted and hallowed be His great Name [Cong.: Amen] in the world which He created according to His will. May He establish His kingdom, cause His salvation to sprout, and bring near His Messiah [Cong.: Amen] during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]',
      };
    case 'sefard':
      return {
        hebrew:
          'יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ וְיַצְמַח פֻּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ. [עוֹנִים: אָמֵן] בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Exalted and hallowed be His great Name [Cong.: Amen] in the world which He created according to His will. May He establish His kingdom, cause His salvation to sprout, and bring near His Messiah [Cong.: Amen] during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]',
      };
    case 'edot_hamizrach':
      return {
        hebrew:
          'יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ וְיַצְמַח פֻּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ. [עוֹנִים: אָמֵן] בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Exalted and hallowed be His great Name [Cong.: Amen] in the world which He created according to His will. May He establish His kingdom, cause His salvation to flourish, and bring near His Messiah [Cong.: Amen] during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]',
      };
    case 'yemenite':
      return {
        hebrew:
          'יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דִּי בְרָא כִרְעוּתֵהּ, וְיַמְלִיךְ מַלְכוּתֵהּ וְיַצְמַח פֻּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ וְיִפְרוֹק עַמֵּהּ, בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Exalted and hallowed be His great Name [Cong.: Amen] in the world which He created according to His will. May He establish His kingdom, cause His salvation to sprout, bring near His Messiah, and redeem His people, during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]',
      };
  }
}

function getBurialOpeningText(nusach: Nusach): { hebrew: string; english: string } {
  const mashiachClause =
    nusach === 'ashkenaz'
      ? ''
      : ' וְיַצְמַח פֻּרְקָנֵהּ וִיקָרֵב מְשִׁיחֵהּ';
  const mashiachEnglish =
    nusach === 'ashkenaz'
      ? ''
      : ', cause His salvation to sprout, and bring near His Messiah';

  return {
    hebrew: `יִתְגַּדַּל וְיִתְקַדַּשׁ שְׁמֵהּ רַבָּא. [עוֹנִים: אָמֵן] בְּעָלְמָא דְּהוּא עָתִיד לְאִתְחַדָּתָא, וּלְאַחָיָא מֵתַיָּא, וּלְאַסָּקָא יָתְהוֹן לְחַיֵּי עָלְמָא, וּלְמִבְנֵא קַרְתָּא דִּירוּשְׁלֵם, וּלְשַׁכְלָלָא הֵיכְלֵהּ בְּגַוַּהּ, וּלְמֶעֱקַר פֻּלְחָנָא נָכְרָאָה מֵאַרְעָא, וּלְאַתָּבָא פֻּלְחָנָא דִּשְׁמַיָּא לְאַתְרֵהּ, וְיַמְלִיךְ קֻדְשָׁא בְּרִיךְ הוּא בְּמַלְכוּתֵהּ וִיקָרֵהּ${mashiachClause}, בְּחַיֵּיכוֹן וּבְיוֹמֵיכוֹן וּבְחַיֵּי דְכָל בֵּית יִשְׂרָאֵל, בַּעֲגָלָא וּבִזְמַן קָרִיב, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
    english: `Exalted and hallowed be His great Name [Cong.: Amen] in the world which He is destined to renew, to revive the dead and raise them to eternal life, to rebuild the city of Jerusalem and complete His Sanctuary within it, to uproot alien worship from the earth and restore the service of Heaven to its place. May the Holy One, blessed be He, reign in His sovereignty and splendor${mashiachEnglish} during your lifetime and during your days, and during the life of all the House of Israel, speedily and soon; and say: Amen. [Cong.: Amen]`,
  };
}

function getYeheiShmeiText(nusach: Nusach): { hebrew: string; english: string } {
  if (nusach === 'edot_hamizrach') {
    return {
      hebrew:
        '[קָהָל וְאוֹמֵר:] יְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם לְעָלְמֵי עָלְמַיָּא יִתְבָּרַךְ.',
      english:
        '[Congregation & Reciter:] May His great Name be blessed forever and to all eternity, blessed.',
    };
  }
  if (nusach === 'chabad_ari' || nusach === 'yemenite') {
    return {
      hebrew:
        '[קָהָל וְאוֹמֵר:] יְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא יִתְבָּרַךְ.',
      english:
        '[Congregation & Reciter:] May His great Name be blessed forever and to all eternity, blessed.',
    };
  }
  return {
    hebrew:
      '[קָהָל וְאוֹמֵר:] יְהֵא שְׁמֵהּ רַבָּא מְבָרַךְ לְעָלַם וּלְעָלְמֵי עָלְמַיָּא.',
    english:
      '[Congregation & Reciter:] May His great Name be blessed forever and to all eternity.',
  };
}

function getYitbarachText(
  nusach: Nusach,
  aseretYemeiTeshuvah: boolean
): { hebrew: string; english: string } {
  const brikhResponse =
    nusach === 'ashkenaz' || nusach === 'sefard' ? '[עוֹנִים: בְּרִיךְ הוּא]' : '[עוֹנִים: אָמֵן]';
  const brikhResponseEn =
    nusach === 'ashkenaz' || nusach === 'sefard' ? '[Cong.: Blessed be He]' : '[Cong.: Amen]';

  const leEila = aseretYemeiTeshuvah
    ? nusach === 'chabad_ari' || nusach === 'sefard'
      ? 'לְעֵלָּא לְעֵלָּא מִכָּל'
      : 'לְעֵלָּא וּלְעֵלָּא מִכָּל'
    : 'לְעֵלָּא מִן כָּל';

  const leEilaEn = aseretYemeiTeshuvah ? 'exceedingly beyond all' : 'beyond all';

  if (nusach === 'edot_hamizrach') {
    return {
      hebrew: `יִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא בְּרִיךְ הוּא. ${brikhResponse} ${leEila} בִּרְכָתָא, שִׁירָתָא, תִּשְׁבְּחָתָא וְנֶחֱמָתָא, דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
      english: `Blessed, praised, glorified, exalted, extolled, honored, elevated, and lauded be the Name of the Holy One, blessed be He ${brikhResponseEn}, ${leEilaEn} blessings, songs, praises, and consolations uttered in the world; and say: Amen. [Cong.: Amen]`,
    };
  }

  return {
    hebrew: `יִתְבָּרַךְ וְיִשְׁתַּבַּח וְיִתְפָּאַר וְיִתְרוֹמַם וְיִתְנַשֵּׂא וְיִתְהַדָּר וְיִתְעַלֶּה וְיִתְהַלָּל שְׁמֵהּ דְּקֻדְשָׁא, בְּרִיךְ הוּא. ${brikhResponse} ${leEila} בִּרְכָתָא וְשִׁירָתָא, תֻּשְׁבְּחָתָא וְנֶחֱמָתָא, דַּאֲמִירָן בְּעָלְמָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
    english: `Blessed, praised, glorified, exalted, extolled, honored, elevated, and lauded be the Name of the Holy One, blessed be He ${brikhResponseEn}, ${leEilaEn} blessings and hymns, praises and consolations uttered in the world; and say: Amen. [Cong.: Amen]`,
  };
}

function getTitkabelText(nusach: Nusach): { hebrew: string; english: string } {
  if (nusach === 'ashkenaz') {
    return {
      hebrew:
        'תִּתְקַבַּל צְלוֹתְהוֹן וּבָעוּתְהוֹן דְּכָל יִשְׂרָאֵל קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
      english:
        'May the prayers and supplications of all Israel be accepted before their Father in Heaven; and say: Amen. [Cong.: Amen]',
    };
  }
  if (nusach === 'edot_hamizrach' || nusach === 'yemenite') {
    return {
      hebrew:
        'תִּתְקַבַּל צְלוֹתְהוֹן וּבָעוּתְהוֹן דְּכָל בֵּית יִשְׂרָאֵל קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא וְאַרְעָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
      english:
        'May the prayers and supplications of the entire House of Israel be accepted before their Father in Heaven and on earth; and say: Amen. [Cong.: Amen]',
    };
  }
  return {
    hebrew:
      'תִּתְקַבַּל צְלוֹתְהוֹן וּבָעוּתְהוֹן דְּכָל בֵּית יִשְׂרָאֵל קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
    english:
      'May the prayers and supplications of the entire House of Israel be accepted before their Father in Heaven; and say: Amen. [Cong.: Amen]',
  };
}

function getAlYisraelText(nusach: Nusach): { hebrew: string; english: string } {
  switch (nusach) {
    case 'ashkenaz':
      return {
        hebrew:
          'עַל יִשְׂרָאֵל וְעַל רַבָּנָן וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַלְמִידֵיהוֹן, וְעַל כָּל מָאן דְּעָסְקִין בְּאוֹרַיְתָא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לְהוֹן וּלְכוֹן שְׁלָמָא רַבָּא, חִנָּא וְחִסְדָּא וְרַחֲמִין, וְחַיִּין אֲרִיכִין וּמְזוֹנֵי רְוִיחֵי, וּפֻרְקָנָא מִן קֳדָם אֲבוּהוֹן דִּבְשְׁמַיָּא וְאַרְעָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Upon Israel, upon our teachers, upon their disciples and all the disciples of their disciples, and upon all who engage in the study of Torah here and in every place: may there be for them and for you abundant peace, grace, kindness, and mercy, long life, ample sustenance, and salvation from their Father in Heaven and earth; and say: Amen. [Cong.: Amen]',
      };
    case 'chabad_ari':
    case 'sefard':
      return {
        hebrew:
          'עַל יִשְׂרָאֵל וְעַל רַבָּנָן וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַלְמִידֵיהוֹן, וְעַל כָּל מָאן דְּעָסְקִין בְּאוֹרַיְתָא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לְהוֹן וּלְכוֹן שְׁלָמָא רַבָּא, חִנָּא וְחִסְדָּא וְרַחֲמֵי, וְחַיֵּי אֲרִיכֵי וּמְזוֹנֵי רְוִיחֵי, וּפֻרְקָנָא מִן קֳדָם אֲבוּהוֹן דִּי בִשְׁמַיָּא וְאַרְעָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Upon Israel, upon our teachers, upon their disciples and all the disciples of their disciples, and upon all who engage in the study of Torah here and in every place: may there be for them and for you abundant peace, grace, kindness, and mercy, long life, ample sustenance, and salvation from their Father in Heaven and earth; and say: Amen. [Cong.: Amen]',
      };
    case 'edot_hamizrach':
      return {
        hebrew:
          'עַל יִשְׂרָאֵל וְעַל רַבָּנָן וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַלְמִידֵיהוֹן, דְּעָסְקִין בְּאוֹרַיְתָא קַדִּישְׁתָּא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לָנָא וּלְהוֹן וּלְכוֹן חִנָּא וְחִסְדָּא וְרַחֲמֵי מִן קֳדָם מָארֵי שְׁמַיָּא וְאַרְעָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Upon Israel, upon our sages, upon their disciples and all the disciples of their disciples who engage in the holy Torah here and in every place: may there be for us, for them, and for you grace, kindness, and compassion from the Master of Heaven and earth; and say: Amen. [Cong.: Amen]',
      };
    case 'yemenite':
      return {
        hebrew:
          'עַל יִשְׂרָאֵל וְעַל רַבָּנָן וְעַל תַּלְמִידֵיהוֹן וְעַל כָּל תַּלְמִידֵי תַלְמִידֵיהוֹן, דְּעָסְקִין בְּאוֹרַיְתָא קַדִּישְׁתָּא, דִּי בְאַתְרָא הָדֵין וְדִי בְכָל אֲתַר וַאֲתַר. יְהֵא לָנָא וּלְהוֹן שְׁלָמָא, חִנָּא וְחִסְדָּא וְרַחֲמֵי מִן קֳדָם מָארֵי שְׁמַיָּא וְאַרְעָא, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'Upon Israel, upon our sages, upon their disciples and all the disciples of their disciples who engage in the holy Torah here and in every place: may there be for us and for them peace, grace, kindness, and compassion from the Master of Heaven and earth; and say: Amen. [Cong.: Amen]',
      };
  }
}

function getYeheiShlamaText(nusach: Nusach): { hebrew: string; english: string } {
  switch (nusach) {
    case 'ashkenaz':
      return {
        hebrew:
          'יְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'May there be abundant peace from Heaven and life for us and for all Israel; and say: Amen. [Cong.: Amen]',
      };
    case 'chabad_ari':
    case 'sefard':
      return {
        hebrew:
          'יְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא וְחַיִּים טוֹבִים עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'May there be abundant peace from Heaven and good life for us and for all Israel; and say: Amen. [Cong.: Amen]',
      };
    case 'edot_hamizrach':
      return {
        hebrew:
          'יְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא, חַיִּים וְשָׂבָע וִישׁוּעָה וְנֶחָמָה וְשֵׁיזָבָא וּרְפוּאָה וּגְאֻלָּה וּסְלִיחָה וְכַפָּרָה וְרֶוַח וְהַצָּלָה לָנוּ וּלְכָל עַמּוֹ יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'May there be abundant peace from Heaven, life, plenty, salvation, consolation, deliverance, healing, redemption, forgiveness, atonement, relief, and rescue for us and for all His people Israel; and say: Amen. [Cong.: Amen]',
      };
    case 'yemenite':
      return {
        hebrew:
          'יְהֵא שְׁלָמָא רַבָּא מִן שְׁמַיָּא, וְסִיַּעְתָּא וּפֻרְקָנָא וּרְוָחָא וְחִנָּא וְחִסְדָּא וְרַחֲמֵי עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]',
        english:
          'May there be abundant peace from Heaven, assistance, salvation, relief, grace, kindness, and mercy for us and for all Israel; and say: Amen. [Cong.: Amen]',
      };
  }
}

function getOsehShalomText(
  nusach: Nusach,
  aseretYemeiTeshuvah: boolean
): { hebrew: string; english: string } {
  const shalomWord = aseretYemeiTeshuvah ? 'הַשָּׁלוֹם' : 'שָׁלוֹם';
  const shalomWordEn = aseretYemeiTeshuvah ? 'the peace' : 'peace';

  if (nusach === 'edot_hamizrach') {
    return {
      hebrew: `עוֹשֶׂה ${shalomWord} בִּמְרוֹמָיו, הוּא בְּרַחֲמָיו יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל עַמּוֹ יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
      english: `He who makes ${shalomWordEn} in His heights, may He in His mercy make peace upon us and upon all His people Israel; and say: Amen. [Cong.: Amen]`,
    };
  }
  if (nusach === 'sefard' || nusach === 'yemenite') {
    return {
      hebrew: `עוֹשֶׂה ${shalomWord} בִּמְרוֹמָיו, הוּא בְּרַחֲמָיו יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
      english: `He who makes ${shalomWordEn} in His heights, may He in His mercy make peace upon us and upon all Israel; and say: Amen. [Cong.: Amen]`,
    };
  }
  return {
    hebrew: `עוֹשֶׂה ${shalomWord} בִּמְרוֹמָיו, הוּא יַעֲשֶׂה שָׁלוֹם עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל, וְאִמְרוּ אָמֵן. [עוֹנִים: אָמֵן]`,
    english: `He who makes ${shalomWordEn} in His heights, may He make peace upon us and upon all Israel; and say: Amen. [Cong.: Amen]`,
  };
}

export function getKaddishLiturgy(
  nusach: Nusach,
  aseretYemeiTeshuvah: boolean
): KaddishLiturgyBundle {
  const opening = getOpeningText(nusach);
  const burialOpening = getBurialOpeningText(nusach);
  const yeheiShmei = getYeheiShmeiText(nusach);
  const yitbarach = getYitbarachText(nusach, aseretYemeiTeshuvah);
  const titkabel = getTitkabelText(nusach);
  const alYisrael = getAlYisraelText(nusach);
  const yeheiShlama = getYeheiShlamaText(nusach);
  const osehShalom = getOsehShalomText(nusach, aseretYemeiTeshuvah);

  const blocks: KaddishBlockData[] = [
    {
      id: 'coreOpening',
      blockNumber: '1',
      titleHebrew: 'פְּתִיחַת הַקַּדִּישׁ (לְכָל הַקַּדִּישִׁים א–ד)',
      titleEnglish: 'Opening — Yitgadal (A · B · C · D)',
      titleKey: 'title_kaddish_block_opening',
      applicableTypes: ['chatziKaddish', 'kaddishYatom', 'kaddishDrabanan', 'kaddishShalem'],
      rubricHebrew: 'עוֹמְדִים בְּרַגְלַיִם צְמוּדוֹת כְּנֶגֶד יְרוּשָׁלַיִם וּמַתְחִילִים בְּקוֹל רָם.',
      rubricEnglish: 'Stand with feet together facing Jerusalem and begin aloud (requires a minyan of 10).',
      hebrew: opening.hebrew,
      english: opening.english,
      translationKey: 'kaddish_opening',
    },
    {
      id: 'burialOpening',
      blockNumber: '1E',
      titleHebrew: 'פְּתִיחַת קַדִּישׁ הַגָּדוֹל (בֵּית הָעָלְמִין / סִיּוּם)',
      titleEnglish: 'Burial & Siyum Opening — D’Itchadeta (E Only)',
      titleKey: 'title_kaddish_block_burial',
      applicableTypes: ['kaddishHagadol'],
      rubricHebrew: 'בְּקַדִּישׁ הַגָּדוֹל (קְבוּרָה / סִיּוּם) אוֹמְרִים פְּתִיחָה זוֹ בִּמְקוֹם חֵלֶק 1, וּמַמְשִׁיכִים לְחֵלֶק 2.',
      rubricEnglish: 'For Burial or Siyum Kaddish (E), say this opening instead of Step 1, then continue to Step 2.',
      hebrew: burialOpening.hebrew,
      english: burialOpening.english,
      translationKey: 'kaddish_burial_opening',
    },
    {
      id: 'yeheiShmei',
      blockNumber: '2',
      titleHebrew: 'יְהֵא שְׁמֵהּ רַבָּא (תְּשׁוּבַת הַקָּהָל וְהָאוֹמֵר)',
      titleEnglish: 'Congregational Response — Yehei Shmei Rabba (All)',
      titleKey: 'title_kaddish_block_yehei_shmei',
      applicableTypes: [
        'chatziKaddish',
        'kaddishYatom',
        'kaddishDrabanan',
        'kaddishShalem',
        'kaddishHagadol',
      ],
      rubricHebrew: 'הַקָּהָל וְהָאוֹמֵר עוֹנִים בְּקוֹל רָם וּבְכַוָּנָה רַבָּה.',
      rubricEnglish: 'Congregation and reciter answer aloud together with full concentration.',
      hebrew: yeheiShmei.hebrew,
      english: yeheiShmei.english,
      translationKey: 'kaddish_yehei_shmei',
    },
    {
      id: 'yitbarach',
      blockNumber: '3',
      titleHebrew: 'יִתְבָּרַךְ וְיִשְׁתַּבַּח (סוֹף חֲצִי קַדִּישׁ)',
      titleEnglish: 'Yitbarach — End of Half Kaddish (A Stops Here)',
      titleKey: 'title_kaddish_block_yitbarach',
      applicableTypes: [
        'chatziKaddish',
        'kaddishYatom',
        'kaddishDrabanan',
        'kaddishShalem',
        'kaddishHagadol',
      ],
      stopCueHebrew:
        '■ חֲצִי קַדִּישׁ (A) מִסְתַּיֵּם כָּאן · ■ קַדִּישׁ יָתוֹם (B) דַּלֵּג לְחֵלֶק 6',
      stopCueEnglish:
        'A · Chatzi Kaddish STOPS HERE · B · Kaddish Yatom JUMPS TO STEP 6',
      hebrew: yitbarach.hebrew,
      english: yitbarach.english,
      translationKey: 'kaddish_yitbarach',
    },
    {
      id: 'titkabel',
      blockNumber: '4',
      titleHebrew: 'תִּתְקַבַּל — קַדִּישׁ שָׁלֵם בִּלְבַד (D)',
      titleEnglish: 'Titkabel — Full Kaddish Only (D · Prayer Leader)',
      titleKey: 'title_kaddish_block_titkabel',
      applicableTypes: ['kaddishShalem'],
      rubricHebrew: 'נֶאֱמָר רַק בְּקַדִּישׁ שָׁלֵם (D) עַל יְדֵי שְׁלִיחַ הַצִּבּוּר אַחַר הָעֲמִידָה — וּמַמְשִׁיךְ לְחֵלֶק 6.',
      rubricEnglish: 'Said ONLY in Full Kaddish (D) by the prayer leader after Amidah — then continue to Step 6.',
      hebrew: titkabel.hebrew,
      english: titkabel.english,
      translationKey: 'kaddish_titkabel',
    },
    {
      id: 'alYisrael',
      blockNumber: '5',
      titleHebrew: 'עַל יִשְׂרָאֵל — קַדִּישׁ דְּרַבָּנָן (C) וְסִיּוּם (E)',
      titleEnglish: 'Al Yisrael — Kaddish D’Rabanan (C) & Siyum (E)',
      titleKey: 'title_kaddish_block_al_yisrael',
      applicableTypes: ['kaddishDrabanan', 'kaddishHagadol'],
      rubricHebrew: 'נֶאֱמָר בְּקַדִּישׁ דְּרַבָּנָן (C) אַחַר לִמּוּד תּוֹרָה וּבְסִיּוּם מַסֶּכֶת (E) — וּמַמְשִׁיךְ לְחֵלֶק 6.',
      rubricEnglish: 'Said in Kaddish D’Rabanan (C) after Torah study and at a Siyum (E) — then continue to Step 6.',
      hebrew: alYisrael.hebrew,
      english: alYisrael.english,
      translationKey: 'kaddish_al_yisrael',
    },
    {
      id: 'yeheiShlama',
      blockNumber: '6',
      titleHebrew: 'יְהֵא שְׁלָמָא וְעוֹשֶׂה שָׁלוֹם — סִיּוּם (B · C · D · E)',
      titleEnglish: 'Closing — Yehei Shlama & Oseh Shalom (B · C · D · E)',
      titleKey: 'title_kaddish_block_closing',
      applicableTypes: ['kaddishYatom', 'kaddishDrabanan', 'kaddishShalem', 'kaddishHagadol'],
      rubricHebrew:
        'בְּ"עוֹשֶׂה שָׁלוֹם": פּוֹסְעִים ג׳ פְּסִיעוֹת לְאָחוֹר, כּוֹרְעִים לִשְׂמֹאל ("עוֹשֶׂה שָׁלוֹם"), לְיָמִין ("הוּא יַעֲשֶׂה שָׁלוֹם") וְלָאֶמְצַע ("עָלֵינוּ וְעַל כָּל יִשְׂרָאֵל").',
      rubricEnglish:
        'At Oseh Shalom: take 3 steps back, bow left ("Oseh shalom"), bow right ("Hu ya’aseh shalom"), and bow center ("Aleinu v’al kol Yisrael").',
      hebrew: `${yeheiShlama.hebrew}\n${osehShalom.hebrew}`,
      english: `${yeheiShlama.english} ${osehShalom.english}`,
      translationKey: 'kaddish_closing',
    },
    {
      id: 'osehShalom',
      blockNumber: '6b',
      titleHebrew: 'עוֹשֶׂה שָׁלוֹם',
      titleEnglish: 'Oseh Shalom',
      titleKey: 'title_kaddish_block_oseh',
      applicableTypes: ['kaddishYatom', 'kaddishDrabanan', 'kaddishShalem', 'kaddishHagadol'],
      hebrew: osehShalom.hebrew,
      english: osehShalom.english,
      translationKey: 'kaddish_oseh_shalom',
    },
  ];

  const standalone: Record<KaddishTypeId, StandaloneKaddishData> = {
    chatziKaddish: {
      meta: KADDISH_TYPE_META.chatziKaddish,
      rubricHebrew: 'הַשַּׁ״ץ עוֹמֵד וְאוֹמֵר חֲצִי קַדִּישׁ (עַד "דַּאֲמִירָן בְּעָלְמָא וְאִמְרוּ אָמֵן").',
      rubricEnglish: 'Recited standing by the Shaliach Tzibbur; concludes at "da’amiran b’alma v’imru Amen".',
      rubricKey: 'kaddish_rubric_chatzi',
      paragraphs: [
        { hebrew: opening.hebrew, english: opening.english, translationKey: 'kaddish_opening' },
        {
          hebrew: yeheiShmei.hebrew,
          english: yeheiShmei.english,
          translationKey: 'kaddish_yehei_shmei',
          highlightRole: 'congregation',
        },
        { hebrew: yitbarach.hebrew, english: yitbarach.english, translationKey: 'kaddish_yitbarach' },
      ],
    },
    kaddishYatom: {
      meta: KADDISH_TYPE_META.kaddishYatom,
      rubricHebrew:
        'הָאֲבֵלִים עוֹמְדִים וְאוֹמְרִים קַדִּישׁ יָתוֹם. בְּ"עוֹשֶׂה שָׁלוֹם" פּוֹסְעִים ג׳ פְּסִיעוֹת לְאָחוֹר וְכוֹרְעִים שְׂמֹאל, יָמִין וְאֶמְצַע.',
      rubricEnglish:
        'Mourners stand and recite aloud. At Oseh Shalom, take 3 small steps back and bow left, right, and center.',
      rubricKey: 'kaddish_rubric_yatom',
      paragraphs: [
        { hebrew: opening.hebrew, english: opening.english, translationKey: 'kaddish_opening' },
        {
          hebrew: yeheiShmei.hebrew,
          english: yeheiShmei.english,
          translationKey: 'kaddish_yehei_shmei',
          highlightRole: 'congregation',
        },
        { hebrew: yitbarach.hebrew, english: yitbarach.english, translationKey: 'kaddish_yitbarach' },
        {
          hebrew: yeheiShlama.hebrew,
          english: yeheiShlama.english,
          translationKey: 'kaddish_yehei_shlama',
          highlightRole: 'closing',
        },
        {
          hebrew: osehShalom.hebrew,
          english: osehShalom.english,
          translationKey: 'kaddish_oseh_shalom',
          highlightRole: 'closing',
        },
      ],
    },
    kaddishDrabanan: {
      meta: KADDISH_TYPE_META.kaddishDrabanan,
      rubricHebrew:
        'נֶאֱמָר בַּעֲמִידָה אַחַר לִמּוּד מִשְׁנָה/גְּמָרָא אוֹ קָרְבָּנוֹת/פִּטּוּם הַקְּטֹרֶת. כּוֹלֵל אֶת פִּסְקַת "עַל יִשְׂרָאֵל וְעַל רַבָּנָן".',
      rubricEnglish:
        'Recited standing after studying Rabbinic texts, Korbanot, or Pitum HaKetoret. Includes the highlighted "Al Yisrael" blessing for Torah scholars.',
      rubricKey: 'kaddish_rubric_drabanan',
      paragraphs: [
        { hebrew: opening.hebrew, english: opening.english, translationKey: 'kaddish_opening' },
        {
          hebrew: yeheiShmei.hebrew,
          english: yeheiShmei.english,
          translationKey: 'kaddish_yehei_shmei',
          highlightRole: 'congregation',
        },
        { hebrew: yitbarach.hebrew, english: yitbarach.english, translationKey: 'kaddish_yitbarach' },
        {
          hebrew: alYisrael.hebrew,
          english: alYisrael.english,
          translationKey: 'kaddish_al_yisrael',
          highlightRole: 'unique',
        },
        {
          hebrew: yeheiShlama.hebrew,
          english: yeheiShlama.english,
          translationKey: 'kaddish_yehei_shlama',
          highlightRole: 'closing',
        },
        {
          hebrew: osehShalom.hebrew,
          english: osehShalom.english,
          translationKey: 'kaddish_oseh_shalom',
          highlightRole: 'closing',
        },
      ],
    },
    kaddishShalem: {
      meta: KADDISH_TYPE_META.kaddishShalem,
      rubricHebrew:
        'נֶאֱמָר עַל יְדֵי שְׁלִיחַ הַצִּבּוּר לְאַחַר תְּפִלַּת הָעֲמִידָה. כּוֹלֵל אֶת פִּסְקַת "תִּתְקַבַּל צְלוֹתְהוֹן".',
      rubricEnglish:
        'Recited by the prayer leader after the Amidah. Includes the highlighted "Titkabel" prayer for acceptance of all prayers.',
      rubricKey: 'kaddish_rubric_shalem',
      paragraphs: [
        { hebrew: opening.hebrew, english: opening.english, translationKey: 'kaddish_opening' },
        {
          hebrew: yeheiShmei.hebrew,
          english: yeheiShmei.english,
          translationKey: 'kaddish_yehei_shmei',
          highlightRole: 'congregation',
        },
        { hebrew: yitbarach.hebrew, english: yitbarach.english, translationKey: 'kaddish_yitbarach' },
        {
          hebrew: titkabel.hebrew,
          english: titkabel.english,
          translationKey: 'kaddish_titkabel',
          highlightRole: 'unique',
        },
        {
          hebrew: yeheiShlama.hebrew,
          english: yeheiShlama.english,
          translationKey: 'kaddish_yehei_shlama',
          highlightRole: 'closing',
        },
        {
          hebrew: osehShalom.hebrew,
          english: osehShalom.english,
          translationKey: 'kaddish_oseh_shalom',
          highlightRole: 'closing',
        },
      ],
    },
    kaddishHagadol: {
      meta: KADDISH_TYPE_META.kaddishHagadol,
      rubricHebrew:
        'נֶאֱמָר בְּבֵית הָעָלְמִין לְאַחַר הַקְּבוּרָה וּבְסִיּוּם מַסֶּכֶת. (בְּסִיּוּם מוֹסִיפִים גַּם "עַל יִשְׂרָאֵל").',
      rubricEnglish:
        'Recited at the cemetery after burial and at a Siyum upon completing a Talmudic tractate (at a Siyum, include "Al Yisrael").',
      rubricKey: 'kaddish_rubric_hagadol',
      paragraphs: [
        {
          hebrew: burialOpening.hebrew,
          english: burialOpening.english,
          translationKey: 'kaddish_burial_opening',
          highlightRole: 'unique',
        },
        {
          hebrew: yeheiShmei.hebrew,
          english: yeheiShmei.english,
          translationKey: 'kaddish_yehei_shmei',
          highlightRole: 'congregation',
        },
        { hebrew: yitbarach.hebrew, english: yitbarach.english, translationKey: 'kaddish_yitbarach' },
        {
          hebrew: `[בְּסִיּוּם:] ${alYisrael.hebrew}`,
          english: `[At a Siyum:] ${alYisrael.english}`,
          translationKey: 'kaddish_al_yisrael',
          highlightRole: 'unique',
        },
        {
          hebrew: yeheiShlama.hebrew,
          english: yeheiShlama.english,
          translationKey: 'kaddish_yehei_shlama',
          highlightRole: 'closing',
        },
        {
          hebrew: osehShalom.hebrew,
          english: osehShalom.english,
          translationKey: 'kaddish_oseh_shalom',
          highlightRole: 'closing',
        },
      ],
    },
  };

  return {
    types: KADDISH_TYPE_ORDER.map((id) => KADDISH_TYPE_META[id]),
    blocks: blocks.filter((b) => b.id !== 'osehShalom'),
    standalone,
    standingNoteHebrew:
      'קַדִּישׁ נֶאֱמָר רַק בְּמִנְיָן (עֲשָׂרָה גְּבָרִים מֵעַל גִּיל י״ג). הָאוֹמֵר עוֹמֵד בְּרַגְלַיִם צְמוּדוֹת, וּבְ"עוֹשֶׂה שָׁלוֹם" פּוֹסֵעַ ג׳ פְּסִיעוֹת לְאָחוֹר.',
    standingNoteEnglish:
      'Kaddish is recited only with a minyan (10 adult men). Stand with feet together; at Oseh Shalom take 3 steps back and bow left, right, and center.',
  };
}
