import { LiturgicalModuleDefinition, LocalizedText } from '../types';

const L = (
  en: string,
  es: string,
  fr: string,
  ru: string,
  de: string,
  pt: string
): LocalizedText => ({ en, es, fr, ru, de, pt });

// ============================================================================
// 1. ASHER YATZAR & NETILAT YADAYIM
// ============================================================================
export const ASHER_YATZAR_MODULE: LiturgicalModuleDefinition = {
  id: 'asheryatzar',
  category: 'home',
  storageKey: 'siddur_press_mod_asheryatzar_v1',
  navName: {
    en: 'Asher Yatzar & Washing',
    es: 'Asher Yatzar y Lavado',
    fr: 'Acher Yatsar & Lavage',
    ru: 'Ашер Яцар и Нетилат Ядаим',
    de: 'Ascher Jazar & Händewaschen',
    pt: 'Asher Yatzar e Lavagem',
    he: 'אשר יצר ונטילת ידיים',
  },
  hebrewName: 'אֲשֶׁר יָצַר וּנְטִילַת יָדַיִם',
  menuDescription: 'Wash-station & restroom plaque with Netilat Yadayim & Asher Yatzar',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 13.4,
  defaultBackFontSizePt: 13,
  defaultLineHeight: 1.48,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  options: [
    {
      key: 'plaqueMode',
      label: 'Card Format',
      kind: 'segmented',
      defaultValue: 'both',
      showInToolbar: true,
      choices: [
        { value: 'both', label: 'Both Blessings' },
        { value: 'asher_only', label: 'Asher Yatzar Plaque' },
        { value: 'washing_only', label: 'Wash Station Only' },
      ],
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const mode = options.plaqueMode ?? 'both';
    const isYemenite = nusach === 'yemenite';
    const sections = [];

    if (mode === 'both' || mode === 'washing_only') {
      sections.push({
        id: 'netilat_yadayim',
        code: '1',
        titleHebrew: 'עַל נְטִילַת יָדַיִם',
        title: L(
          'Blessing on Washing Hands',
          'Bendición del Lavado de Manos',
          'Bénédiction du Lavage des Mains',
          'Благословение на омовение рук',
          'Segensspruch beim Händewaschen',
          'Bênção ao Lavar as Mãos'
        ),
        whenSaidHebrew: 'נֶאֱמָר לִפְנֵי סְעוּדַת פַּת וּבַבֹּקֶר לְאַחַר נְטִילַת הַיָּדַיִם וְקֹדֶם הַנִּגּוּב.',
        whenSaid: L(
          'Recited after pouring water on each hand before bread or upon waking, while lifting the hands before drying.',
          'Se recita tras verter agua en cada mano antes del pan o al despertar, antes de secarlas.',
          'Récité après avoir versé l’eau sur chaque main avant le pain ou au réveil, avant de les essuyer.',
          'Произносят после омовения рук перед хлебом или утром, перед тем как вытереть руки.',
          'Wird nach dem Händewaschen vor dem Brot oder am Morgen vor dem Abtrocknen gesprochen.',
          'Recitado após derramar água sobre as mãos antes do pão ou ao acordar, antes de secá-las.'
        ),
        role: 'blessing' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'ny_bracha',
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת יָדָיִם.',
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us regarding the washing of hands.',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó sobre el lavado de manos.',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as sanctifiés par Tes commandements et nous as ordonné le lavage des mains.',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, освятивший нас Своими заповедями и повелевший нам омовение рук.',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns durch Seine Gebote geheiligt und uns das Händewaschen geboten hat.',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos santificaste com Teus mandamentos e nos ordenaste sobre a lavagem das mãos.'
            ),
          },
          {
            id: 'ny_verse',
            rubricHebrew: 'סְגֻלָּה לְפַרְנָסָה (מִנְהַג רַבִּים בִּשְׁעַת הַגְבָּהַת הַיָּדַיִם):',
            rubric: L(
              'Customary verse recited while raising the washed hands (Psalms 134:2):',
              'Versículo acostumbrado al elevar las manos (Salmos 134:2):',
              'Verset récité en élevant les mains (Psaumes 134:2) :',
              'Обычный стих при поднятии рук (Псалом 134:2):',
              'Üblicher Vers beim Erheben der Hände (Psalm 134:2):',
              'Versículo recitado ao erguer as mãos (Salmos 134:2):'
            ),
            hebrew: 'שְׂאוּ יְדֵכֶם קֹדֶשׁ וּבָרְכוּ אֶת יְיָ.',
            translations: L(
              'Lift up your hands in holiness and bless the Lord.',
              'Elevad vuestras manos en santidad y bendecid al Señor.',
              'Élevez vos mains dans la sainteté et bénissez l’Éternel.',
              'Вознесите руки ваши во святыне и благословите Господа.',
              'Erhebt eure Hände im Heiligtum und preist den Ewigen.',
              'Erguei as vossas mãos em santidade e bendizei ao Senhor.'
            ),
            compact: true,
          },
        ],
      });
    }

    if (mode === 'both' || mode === 'asher_only') {
      sections.push({
        id: 'asher_yatzar',
        code: mode === 'both' ? '2' : undefined,
        titleHebrew: 'בִּרְכַּת אֲשֶׁר יָצַר',
        title: L(
          'Asher Yatzar — Blessing of Healing & Gratitude',
          'Asher Yatzar — Bendición de Salud y Gratitud',
          'Acher Yatsar — Bénédiction de Santé et Gratitude',
          'Ашер Яцар — Благословение за здоровье',
          'Ascher Jazar — Segensspruch für Gesundheit',
          'Asher Yatzar — Bênção de Saúde e Gratidão'
        ),
        whenSaidHebrew: 'נֶאֱמָר לְאַחַר כָּל יְצִיאָה מִבֵּית הַכִּסֵּא וּנְטִילַת הַיָּדַיִם, וְכֵן בַּבֹּקֶר.',
        whenSaid: L(
          'Recited with heartfelt concentration after using the restroom and washing hands; a renowned merit for lasting health.',
          'Se recita con devoción tras salir del baño y lavarse las manos; un reconocido mérito para la salud.',
          'Récité avec recueillement après être sorti des toilettes et s’être lavé les mains ; une source de santé.',
          'Произносят с сосредоточенностью после выхода из уборной и омовения рук — заслуга для крепкого здоровья.',
          'Wird mit Andacht nach dem Toilettengang und Händewaschen gesprochen; ein Segen für Gesundheit.',
          'Recitado com concentração após sair do banheiro e lavar as mãos; grande mérito para a saúde.'
        ),
        role: 'leader' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'ay_main',
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִפָּתֵחַ אֶחָד מֵהֶם אוֹ יִסָּתֵם אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם וְלַעֲמוֹד לְפָנֶיךָ אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.',
            nusachOverrides: {
              sefard:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.',
              chabad_ari:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.',
              edot_hamizrach:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִסָּתֵם אֶחָד מֵהֶם אוֹ אִם יִפָּתֵחַ אֶחָד מֵהֶם, אִי אֶפְשַׁר לְהִתְקַיֵּם אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.',
              yemenite:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר יָצַר אֶת הָאָדָם בְּחָכְמָה, וּבָרָא בוֹ נְקָבִים נְקָבִים חֲלוּלִים חֲלוּלִים. גָּלוּי וְיָדוּעַ לִפְנֵי כִסֵּא כְבוֹדֶךָ, שֶׁאִם יִפָּתֵחַ אֶחָד מֵהֶם אוֹ אִם יִסָּתֵם אֶחָד מֵהֶם, אֵין אֶפְשָׁר לְהִתְקַיֵּם אֲפִלּוּ שָׁעָה אֶחָת. בָּרוּךְ אַתָּה יְיָ, רוֹפֵא כָל בָּשָׂר וּמַפְלִיא לַעֲשׂוֹת.',
            },
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who formed man with wisdom and created within him many openings and many cavities. It is revealed and known before the Throne of Your Glory that if even one of them were to be ruptured or blocked, it would be impossible to survive and stand before You even for a single hour. Blessed are You, Lord, Who heals all flesh and performs wonders.',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que formaste al ser humano con sabiduría y creaste en él numerosos orificios y cavidades. Es revelado y sabido ante el Trono de Tu Gloria que si uno de ellos se abriera o se cerrara, sería imposible subsistir ni una sola hora. Bendito eres Tú, Señor, que sanas a toda carne y haces maravillas.',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui as formé l’homme avec sagesse et créé en lui de nombreux orifices et cavités. Il est révélé et connu devant le Trône de Ta Gloire que si l’un d’eux s’ouvrait ou se bouchait, il serait impossible d’exister une seule heure. Béni sois-Tu, Éternel, qui guéris toute chair et accomplis des merveilles.',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, с мудростью сотворивший человека и создавший в нём множество отверстий и полостей. Открыто и известно пред Престолом Славы Твоей, что если откроется одно из них или закроется одно из них, невозможно существовать даже один час. Благословен Ты, Господь, исцеляющий всякую плоть и творящий чудеса.',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der den Menschen mit Weisheit erschuf und in ihm viele Öffnungen und Hohlräume bildete. Offenbar und bekannt ist vor dem Thron Deiner Herrlichkeit, dass, würde sich eine öffnen oder schließen, man nicht einmal eine Stunde bestehen könnte. Gepriesen seist Du, Ewiger, der alles Fleisch heilt und Wunder wirkt.',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que formaste o ser humano com sabedoria e criaste nele inúmeros orifícios e cavidades. É revelado e sabido diante do Trono de Tua Glória que se um deles se abrisse ou se fechasse, seria impossível sobreviver sequer uma hora. Bendito sejas Tu, Senhor, que curas toda carne e fazes maravilhas.'
            ),
          },
        ],
      });
    }

    sections.push({
      id: 'health_meditation',
      titleHebrew: 'יְהִי רָצוֹן לִרְפוּאָה וּבְרִיאוּת',
      title: L(
        'Short Prayer for Lasting Health',
        'Breve Plegaria por la Salud',
        'Courte Prière pour la Santé',
        'Краткая молитва о здоровье',
        'Kurzes Gebet für Gesundheit',
        'Breve Oração pela Saúde'
      ),
      role: 'highlight' as const,
      defaultEnabled: mode === 'asher_only',
      defaultPage: 2 as const,
      paragraphs: [
        {
          id: 'ay_med',
          hebrew: isYemenite
            ? 'רְפָאֵנוּ יְיָ וְנֵרָפֵא, הוֹשִׁיעֵנוּ וְנִוָּשֵׁעָה, כִּי תְהִלָּתֵנוּ אָתָּה.'
            : 'רְפָאֵנוּ יְיָ וְנֵרָפֵא, הוֹשִׁיעֵנוּ וְנִוָּשֵׁעָה, כִּי תְהִלָּתֵנוּ אָתָּה. אֵל נָא רְפָא נָא לָנוּ וּלְכָל יִשְׂרָאֵל.',
          translations: L(
            'Heal us, O Lord, and we shall be healed; save us and we shall be saved, for You are our praise. Please, O God, grant complete healing to us and to all Israel.',
            'Sánanos, Señor, y seremos sanados; sálvanos y seremos salvados, porque Tú eres nuestra alabanza. Por favor, oh Dios, concede salud completa a nosotros y a todo Israel.',
            'Guéris-nous, Éternel, et nous serons guéris ; sauve-nous et nous serons sauvés, car Tu es notre louange. De grâce, ô Dieu, accorde une guérison complète à nous et à tout Israël.',
            'Исцели нас, Господь, и мы исцелимся; спаси нас, и мы спасёмся, ибо Ты — хвала наша. Молим, Боже, даруй полное исцеление нам и всему Израилю.',
            'Heile uns, Ewiger, so werden wir geheilt; hilf uns, so wird uns geholfen, denn Du bist unser Ruhm. Bitte, Gott, schenke uns und ganz Israel vollständige Heilung.',
            'Cura-nos, Senhor, e seremos curados; salva-nos e seremos salvos, pois Tu és o nosso louvor. Por favor, ó Deus, concede cura completa a nós e a todo Israel.'
          ),
          compact: true,
        },
      ],
    });

    return {
      titleHebrew:
        mode === 'asher_only'
          ? 'בִּרְכַּת אֲשֶׁר יָצַר'
          : mode === 'washing_only'
          ? 'בִּרְכַּת נְטִילַת יָדַיִם'
          : 'אֲשֶׁר יָצַר וּנְטִילַת יָדַיִם',
      subtitle: L(
        'Home & Wash-Station Plaque',
        'Placa de Hogar y Lavado de Manos',
        'Plaque de Maison et Lavage des Mains',
        'Домашняя табличка благословений',
        'Haus- und Waschplatz-Tafel',
        'Placa para Lar e Lavagem das Mãos'
      ),
      sections,
    };
  },
};

// ============================================================================
// 2. TEFILAT HADERECH (TRAVELER'S PRAYER)
// ============================================================================
export const TEFILAT_HADERECH_MODULE: LiturgicalModuleDefinition = {
  id: 'tefilathaderech',
  category: 'home',
  storageKey: 'siddur_press_mod_tefilathaderech_v1',
  navName: {
    en: 'Tefilat HaDerech',
    es: 'Tefilat HaDerej (Viajero)',
    fr: 'Téfilat HaDérekh (Voyage)',
    ru: 'Тфилат а-Дерех (В путь)',
    de: 'Tefilat HaDerech (Reisegebet)',
    pt: 'Tefilat HaDerech (Viajante)',
    he: 'תפילת הדרך',
  },
  hebrewName: 'תְּפִלַּת הַדֶּרֶךְ',
  menuDescription: 'Traveler’s Prayer for highway, flight & sea across all nusachot',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 11.4,
  defaultBackFontSizePt: 11.4,
  defaultLineHeight: 1.42,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'royal_blue_gold',
  options: [
    {
      key: 'travelMode',
      label: 'Journey Type',
      kind: 'segmented',
      defaultValue: 'road',
      showInToolbar: true,
      choices: [
        { value: 'road', label: 'Road / Car' },
        { value: 'flight', label: 'Air Flight' },
        { value: 'sea', label: 'Sea Voyage' },
      ],
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const travelMode = options.travelMode ?? 'road';
    const modeInsertHe =
      travelMode === 'flight'
        ? ' בָּאֲוִיר וּבַיַּבָּשָׁה'
        : travelMode === 'sea'
        ? ' בַּיָּם וּבַיַּבָּשָׁה'
        : '';
    const modeInsertEn =
      travelMode === 'flight'
        ? ' in the air and on land'
        : travelMode === 'sea'
        ? ' at sea and on land'
        : '';

    const chabadMain = `יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתּוֹלִיכֵנוּ לְשָׁלוֹם וְתַצְעִידֵנוּ לְשָׁלוֹם וְתַדְרִיכֵנוּ לְשָׁלוֹם וְתִסְמְכֵנוּ לְשָׁלוֹם, וְתַגִּיעֵנוּ לִמְחוֹז חֶפְצֵנוּ לְחַיִּים וּלְשִׂמְחָה וּלְשָׁלוֹם${modeInsertHe} (וְתַחֲזִירֵנוּ לְשָׁלוֹם). וְתַצִּילֵנוּ מִכַּף כָּל אוֹיֵב וְאוֹרֵב וְלִסְטִים וְחַיּוֹת רָעוֹת בַּדֶּרֶךְ, וּמִכָּל מִינֵי פֻּרְעָנֻיּוֹת הַמִּתְרַגְּשׁוֹת וּבָאוֹת לָעוֹלָם. וְתִשְׁלַח בְּרָכָה בְּכָל מַעֲשֵׂה יָדֵינוּ, וְתִתְּנֵנוּ לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִגְמְלֵנוּ חֲסָדִים טוֹבִים, וְתִשְׁמַע קוֹל תְּפִלָּתֵנוּ, כִּי אֵל שׁוֹמֵעַ תְּפִלָּה וְתַחֲנוּן אָתָּה. בָּרוּךְ אַתָּה יְיָ, שׁוֹמֵעַ תְּפִלָּה.`;

    const edotMain = `יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתּוֹלִיכֵנוּ לְשָׁלוֹם וְתַצְעִידֵנוּ לְשָׁלוֹם וְתַדְרִיכֵנוּ לְשָׁלוֹם, וְתַגִּיעֵנוּ לִמְחוֹז חֶפְצֵנוּ לְחַיִּים וּלְשִׂמְחָה וּלְשָׁלוֹם${modeInsertHe}. וְתַצִּילֵנוּ מִכַּף כָּל אוֹיֵב וְאוֹרֵב בַּדֶּרֶךְ וּמִכָּל מִינֵי פֻּרְעָנֻיּוֹת הַמִּתְרַגְּשׁוֹת לָבוֹא לָעוֹלָם. וְתִשְׁלַח בְּרָכָה בְּמַעֲשֵׂה יָדֵינוּ, וְתִתְּנֵנוּ לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִשְׁמַע קוֹל תַּחֲנוּנֵינוּ, כִּי אֵל שׁוֹמֵעַ תְּפִלָּה וְתַחֲנוּן אָתָּה. בָּרוּךְ אַתָּה יְיָ, שׁוֹמֵעַ תְּפִלָּה.`;

    const ashkMain = `יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁתּוֹלִיכֵנוּ לְשָׁלוֹם וְתַצְעִידֵנוּ לְשָׁלוֹם, וְתַגִּיעֵנוּ לִמְחוֹז חֶפְצֵנוּ לְחַיִּים וּלְשִׂמְחָה וּלְשָׁלוֹם${modeInsertHe} (וְתַחֲזִירֵנוּ לְשָׁלוֹם). וְתַצִּילֵנוּ מִכַּף כָּל אוֹיֵב וְאוֹרֵב וְלִסְטִים וְחַיּוֹת רָעוֹת בַּדֶּרֶךְ, וּמִכָּל מִינֵי פֻּרְעָנֻיּוֹת הַמִּתְרַגְּשׁוֹת לָבוֹא לָעוֹלָם. וְתִשְׁלַח בְּרָכָה בְּכָל מַעֲשֵׂה יָדֵינוּ, וְתִתְּנֵנוּ לְחֵן וּלְחֶסֶד וּלְרַחֲמִים בְּעֵינֶיךָ וּבְעֵינֵי כָל רוֹאֵינוּ, וְתִשְׁמַע קוֹל תַּחֲנוּנֵינוּ, כִּי אֵל שׁוֹמֵעַ תְּפִלָּה וְתַחֲנוּן אָתָּה. בָּרוּךְ אַתָּה יְיָ, שׁוֹמֵעַ תְּפִלָּה.`;

    return {
      titleHebrew: 'תְּפִלַּת הַדֶּרֶךְ',
      subtitle: L(
        `Traveler’s Prayer${travelMode === 'flight' ? ' · Air Travel Edition' : travelMode === 'sea' ? ' · Sea Voyage Edition' : ' · Road & Journey'}`,
        `Oración del Viajero${travelMode === 'flight' ? ' · Vuelo' : travelMode === 'sea' ? ' · Viaje por Mar' : ''}`,
        `Prière du Voyageur${travelMode === 'flight' ? ' · Avion' : travelMode === 'sea' ? ' · Mer' : ''}`,
        `Дорожная молитва${travelMode === 'flight' ? ' · Полёт' : travelMode === 'sea' ? ' · Море' : ''}`,
        `Reisegebet${travelMode === 'flight' ? ' · Flugreise' : travelMode === 'sea' ? ' · Seereise' : ''}`,
        `Oração do Viajante${travelMode === 'flight' ? ' · Voo' : travelMode === 'sea' ? ' · Viagem Marítima' : ''}`
      ),
      bannerNoteHebrew:
        'נֶאֱמָר לְאַחַר שֶׁיּוֹצְאִים מֵעִבּוּרָהּ שֶׁל עִיר בִּנְסִיעָה שֶׁל כְּ־4 ק״מ (מִיל) וָמַעְלָה. טוֹב לָתֵת צְדָקָה קֹדֶם הַנְּסִיעָה.',
      bannerNote: L(
        'Recited once leaving city limits on a journey of at least ~4 km (2.5 miles). Customary to give tzedakah before departing.',
        'Se recita al salir de los límites de la ciudad en viajes de ~4 km o más. Es costumbre dar tzedaká antes de partir.',
        'Récitée hors des limites de la ville pour un trajet d’au moins ~4 km. Il est coutume de donner la tsédaka avant de partir.',
        'Читают после выезда за пределы города (путь от ~4 км). Принято дать цдаку перед дорогой.',
        'Wird nach Verlassen der Stadtgrenzen ab ca. 4 km gesprochen. Es ist Brauch, vor der Abreise Zedaka zu geben.',
        'Recitada ao sair dos limites da cidade em viagens de ~4 km ou mais. Costume dar tsedacá antes de partir.'
      ),
      sections: [
        {
          id: 'main_tefilat_haderech',
          code: '1',
          titleHebrew: 'תְּפִלַּת הַדֶּרֶךְ',
          title: L(
            'The Traveler’s Prayer',
            'Oración del Viajero',
            'La Prière du Voyageur',
            'Дорожная молитва',
            'Das Reisegebet',
            'A Oração do Viajante'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'thd_body',
              hebrew: ashkMain,
              nusachOverrides: {
                sefard: chabadMain,
                chabad_ari: chabadMain,
                edot_hamizrach: edotMain,
                yemenite: edotMain,
              },
              translations: L(
                `May it be Your will, Lord our God and God of our fathers, that You lead us in peace, direct our steps in peace, guide us in peace, and bring us to our desired destination in life, joy, and peace${modeInsertEn} (and return us in peace). Rescue us from the hand of every enemy, ambush, bandit, and wild beast along the way, and from all afflictions that assemble to come into the world. Send blessing in all the work of our hands, grant us grace, kindness, and mercy in Your eyes and in the eyes of all who see us, and hear the voice of our supplication, for You are God Who hears prayer and supplication. Blessed are You, Lord, Who hears prayer.`,
                `Sea Tu voluntad, Señor nuestro Dios y Dios de nuestros padres, conducirnos en paz, dirigir nuestros pasos en paz y llevarnos a nuestro destino deseado en vida, alegría y paz${modeInsertEn}. Sálvanos de todo enemigo, emboscada y peligro en el camino, y de toda calamidad. Envía bendición a toda obra de nuestras manos, concédenos gracia, bondad y misericordia ante Tus ojos y los de todos los que nos ven, y escucha nuestra súplica. Bendito eres Tú, Señor, que escuchas la plegaria.`,
                `Qu’il soit Ta volonté, Éternel notre Dieu et Dieu de nos pères, de nous conduire en paix, de diriger nos pas en paix et de nous faire parvenir à notre destination dans la vie, la joie et la paix${modeInsertEn}. Préserve-nous de tout ennemi, embuscade et danger sur la route. Envoie la bénédiction dans l’œuvre de nos mains, accorde-nous grâce, bonté et miséricorde à Tes yeux et aux yeux de tous ceux qui nous voient, et écoute notre supplication. Béni sois-Tu, Éternel, qui écoutes la prière.`,
                `Да будет воля Твоя, Господь, Бог наш и Бог отцов наших, вести нас с миром, направлять стопы наши с миром и привести нас к желаемой цели к жизни, радости и миру${modeInsertEn}. Спаси нас от руки всякого врага, засады и бедствия в пути. Пошли благословение во все дела рук наших, даруй нам милость и милосердие в глазах Твоих и в глазах всех видящих нас, и услышь голос молитвы нашей. Благословен Ты, Господь, внимающий молитве.`,
                `Möge es Dein Wille sein, Ewiger, unser Gott und Gott unserer Väter, uns in Frieden zu führen, unsere Schritte in Frieden zu lenken und uns zu unserem Ziel in Leben, Freude und Frieden zu bringen${modeInsertEn}. Bewahre uns vor jedem Feind, Hinterhalt und Unheil auf dem Weg. Sende Segen in das Werk unserer Hände, schenke uns Gnade und Barmherzigkeit in Deinen Augen und den Augen aller, die uns sehen, und erhöre unser Flehen. Gepriesen seist Du, Ewiger, der das Gebet erhört.`,
                `Seja Tua vontade, Senhor nosso Deus e Deus de nossos pais, conduzir-nos em paz, guiar nossos passos em paz e levar-nos ao nosso destino desejado em vida, alegria e paz${modeInsertEn}. Salva-nos de todo inimigo, emboscada e perigo no caminho. Envia bênção a toda obra de nossas mãos, concede-nos graça, bondade e misericórdia aos Teus olhos e aos olhos de todos que nos veem, e ouve nossa súplica. Bendito sejas Tu, Senhor, que ouves a oração.`
              ),
            },
          ],
        },
        {
          id: 'closing_verses',
          code: '2',
          titleHebrew: 'פְּסוּקֵי שְׁמִירָה בַּדֶּרֶךְ',
          title: L(
            'Protective Verses for the Road',
            'Versículos de Protección en el Camino',
            'Versets de Protection sur la Route',
            'Охранительные стихи в дорогу',
            'Schutzverse für die Reise',
            'Versículos de Proteção na Viagem'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'thd_vyaakov',
              rubricHebrew: nusach === 'chabad_ari' ? 'אוֹמְרִים ג׳ פְּעָמִים:' : 'אוֹמְרִים ג׳ פְּעָמִים:',
              rubric: L(
                'Recite three times (Genesis 32:2–3):',
                'Recitar tres veces (Génesis 32:2–3):',
                'Réciter trois fois (Genèse 32:2–3) :',
                'Произнести трижды (Берешит 32:2–3):',
                'Dreimal sprechen (1. Mose 32:2–3):',
                'Recitar três vezes (Gênesis 32:2–3):'
              ),
              hebrew:
                'וְיַעֲקֹב הָלַךְ לְדַרְכּוֹ וַיִּפְגְּעוּ בוֹ מַלְאֲכֵי אֱלֹהִים. וַיֹּאמֶר יַעֲקֹב כַּאֲשֶׁר רָאָם מַחֲנֵה אֱלֹהִים זֶה, וַיִּקְרָא שֵׁם הַמָּקוֹם הַהוּא מַחֲנָיִם. [ג׳ פְּעָמִים]',
              translations: L(
                'And Jacob went on his way, and angels of God encountered him. Jacob said when he saw them, "This is a camp of God!" and he named that place Machanayim. (3×)',
                'Y Jacob siguió su camino, y ángeles de Dios salieron a su encuentro. Dijo Jacob al verlos: "¡Campamento de Dios es éste!", y llamó aquel lugar Majanáyim. (3×)',
                'Jacob poursuivit son chemin, et des anges de Dieu le rencontrèrent. En les voyant, Jacob dit : « C’est le camp de Dieu ! » et il nomma ce lieu Mahanaïm. (3×)',
                'И Яаков пошёл своим путём, и встретили его ангелы Бога. И сказал Яаков, увидев их: «Это стан Божий!», и нарёк то место Маханаим. (3×)',
                'Und Jakob ging seines Weges, und Engel Gottes begegneten ihm. Als Jakob sie sah, sprach er: „Dies ist ein Heerlager Gottes!“ und nannte jenen Ort Machanajim. (3×)',
                'E Jacó seguiu seu caminho, e anjos de Deus vieram ao seu encontro. Ao vê-los, Jacó disse: "Este é o acampamento de Deus!" e chamou aquele lugar de Machanayim. (3×)'
              ),
              compact: true,
            },
            {
              id: 'thd_lishuatecha',
              hebrew:
                'לִישׁוּעָתְךָ קִוִּיתִי יְיָ. קִוִּיתִי יְיָ לִישׁוּעָתְךָ. יְיָ לִישׁוּעָתְךָ קִוִּיתִי. הִנֵּה אָנֹכִי שֹׁלֵחַ מַלְאָךְ לְפָנֶיךָ לִשְׁמָרְךָ בַּדָּרֶךְ, וְלַהֲבִיאֲךָ אֶל הַמָּקוֹם אֲשֶׁר הֲכִנֹתִי.',
              translations: L(
                'For Your salvation I hope, O Lord! (3×) Behold, I send an angel before you to guard you on the way and to bring you to the place that I have prepared. (Exodus 23:20)',
                'En Tu salvación espero, oh Señor. (3×) He aquí que envío un ángel delante de ti para guardarte en el camino y llevarte al lugar que he preparado.',
                'En Ton salut j’espère, ô Éternel. (3×) Voici que j’envoie un ange devant toi pour te garder en chemin et te conduire au lieu que j’ai préparé.',
                'На спасение Твоё надеюсь, Господь! (3×) Вот, Я посылаю ангела пред тобою хранить тебя на пути и привести тебя в место, которое Я уготовил.',
                'Auf Deine Hilfe hoffe ich, Ewiger! (3×) Siehe, Ich sende einen Engel vor dir her, der dich behüte auf dem Wege und dich an den Ort bringe, den Ich bereitet habe.',
                'Na Tua salvação espero, ó Senhor! (3×) Eis que envio um anjo diante de ti para te guardar pelo caminho e te levar ao lugar que preparei.'
              ),
              compact: true,
            },
          ],
        },
      ],
    };
  },
};

// ============================================================================
// 3. BEDTIME SHEMA (KRIAT SHEMA AL HAMITAH)
// ============================================================================
export const SHEMA_HAMITAH_MODULE: LiturgicalModuleDefinition = {
  id: 'shema_hamitah',
  category: 'home',
  storageKey: 'siddur_press_mod_shema_hamitah_v1',
  navName: {
    en: 'Bedtime Shema',
    es: 'Shemá Antes de Dormir',
    fr: 'Chéma du Coucher',
    ru: 'Шма перед сном',
    de: 'Schma vor dem Schlaf',
    pt: 'Shemá Antes de Dormir',
    he: 'קריאת שמע על המיטה',
  },
  hebrewName: 'קְרִיאַת שְׁמַע עַל הַמִּטָּה',
  menuDescription: 'Bedside laminated card with Adult Full & Children’s editions',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.2,
  defaultBackFontSizePt: 10.6,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'royal_blue_gold',
  options: [
    {
      key: 'edition',
      label: 'Bedtime Edition',
      kind: 'segmented',
      defaultValue: 'full',
      showInToolbar: true,
      choices: [
        { value: 'full', label: 'Full Adult' },
        { value: 'kids', label: 'Children’s Card' },
      ],
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const isKids = options.edition === 'kids';
    const isChabad = nusach === 'chabad_ari';

    if (isKids) {
      return {
        titleHebrew: 'קְרִיאַת שְׁמַע לִילָדִים',
        subtitle: L(
          'Children’s Bedtime Shema Card',
          'Tarjeta de Shemá Nocturno para Niños',
          'Chéma du Coucher pour Enfants',
          'Детская молитва Шма перед сном',
          'Nachtgebet-Karte für Kinder',
          'Cartão de Shemá Noturno Infantil'
        ),
        sections: [
          {
            id: 'kids_shema',
            code: '1',
            titleHebrew: 'שְׁמַע יִשְׂרָאֵל',
            title: L('Shema Yisrael', 'Shemá Israel', 'Chéma Israël', 'Шма Исраэль', 'Schma Jisrael', 'Shemá Israel'),
            role: 'leader',
            defaultEnabled: true,
            defaultPage: 1,
            paragraphs: [
              {
                id: 'ks_1',
                rubricHebrew: 'מְכַסִּים אֶת הָעֵינַיִם בְּיַד יָמִין:',
                rubric: L(
                  'Cover eyes with the right hand:',
                  'Cubrir los ojos con la mano derecha:',
                  'Couvrir les yeux avec la main droite :',
                  'Закрыть глаза правой рукой:',
                  'Augen mit der rechten Hand bedecken:',
                  'Cobrir os olhos com a mão direita:'
                ),
                hebrew: 'שְׁמַע יִשְׂרָאֵל יְיָ אֱלֹהֵינוּ יְיָ אֶחָד.',
                translations: L(
                  'Hear, O Israel: The Lord is our God, the Lord is One.',
                  'Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno.',
                  'Écoute, Israël : l’Éternel est notre Dieu, l’Éternel est Un.',
                  'Слушай, Израиль: Господь — Бог наш, Господь — Един.',
                  'Höre, Israel: Der Ewige ist unser Gott, der Ewige ist Einzig.',
                  'Ouve, Israel: o Senhor é nosso Deus, o Senhor é Um.'
                ),
              },
              {
                id: 'ks_2',
                rubricHebrew: 'בְּלַחַשׁ:',
                rubric: L('In an undertone:', 'En voz baja:', 'À voix basse :', 'Шёпотом:', 'Leise:', 'Em voz baixa:'),
                hebrew: 'בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.',
                translations: L(
                  'Blessed be the Name of His glorious kingdom forever and ever.',
                  'Bendito sea el Nombre de Su glorioso reino por siempre jamás.',
                  'Béni soit le Nom de Son règne glorieux à tout jamais.',
                  'Благословенно Имя славного Царства Его во веки веков.',
                  'Gepriesen sei der Name Seiner herrlichen Königsherrschaft für immer und ewig.',
                  'Bendito seja o Nome de Seu glorioso reino para todo o sempre.'
                ),
                compact: true,
              },
              {
                id: 'ks_3',
                hebrew:
                  'וְאָהַבְתָּ אֵת יְיָ אֱלֹהֶיךָ בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ. וְהָיוּ הַדְּבָרִים הָאֵלֶּה אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם עַל לְבָבֶךָ.',
                translations: L(
                  'And you shall love the Lord your God with all your heart, with all your soul, and with all your might. And these words which I command you today shall be upon your heart.',
                  'Y amarás al Señor tu Dios con todo tu corazón, con toda tu alma y con todas tus fuerzas. Y estarán estas palabras que te ordeno hoy sobre tu corazón.',
                  'Tu aimeras l’Éternel ton Dieu de tout ton cœur, de toute ton âme et de tout ton pouvoir. Ces paroles que je te prescris aujourd’hui seront sur ton cœur.',
                  'И люби Господа, Бога твоего, всем сердцем твоим, и всею душою твоею, и всем существом твоим. И да будут слова эти на сердце твоём.',
                  'Und du sollst den Ewigen, deinen Gott, lieben mit deinem ganzen Herzen, deiner ganzen Seele und deiner ganzen Kraft. Und diese Worte sollen auf deinem Herzen sein.',
                  'E amarás ao Senhor teu Deus de todo o teu coração, de toda a tua alma e com todas as tuas forças. E estas palavras que hoje te ordeno estarão sobre o teu coração.'
                ),
              },
            ],
          },
          {
            id: 'kids_hamalach',
            code: '2',
            titleHebrew: 'הַמַּלְאָךְ הַגֹּאֵל',
            title: L(
              'The Redeeming Angel (Jacob’s Blessing)',
              'El Ángel Redentor (Bendición de Jacob)',
              'L’Ange Rédempteur (Bénédiction de Jacob)',
              'Ангел-избавитель (Благословение Яакова)',
              'Der erlösende Engel (Jakobs Segen)',
              'O Anjo Redentor (Bênção de Jacó)'
            ),
            role: 'blessing',
            defaultEnabled: true,
            defaultPage: 1,
            paragraphs: [
              {
                id: 'km_1',
                hebrew:
                  'הַמַּלְאָךְ הַגֹּאֵל אֹתִי מִכָּל רָע יְבָרֵךְ אֶת הַנְּעָרִים, וְיִקָּרֵא בָהֶם שְׁמִי וְשֵׁם אֲבֹתַי אַבְרָהָם וְיִצְחָק, וְיִדְגּוּ לָרֹב בְּקֶרֶב הָאָרֶץ.',
                translations: L(
                  'May the angel who redeemed me from all harm bless the children; may my name and the names of my fathers Abraham and Isaac be called upon them, and may they multiply abundantly in the midst of the earth.',
                  'El ángel que me redimió de todo mal bendiga a los niños; sea llamado sobre ellos mi nombre y el de mis padres Abraham e Isaac, y multiplíquense en abundancia sobre la tierra.',
                  'Que l’ange qui m’a délivré de tout mal bénisse ces enfants ; que mon nom et ceux de mes pères Abraham et Isaac soient invoqués sur eux, et qu’ils se multiplient sur la terre.',
                  'Ангел, избавляющий меня от всякого зла, да благословит этих детей; да наречётся на них имя моё и имя отцов моих Авраама и Ицхака, и да умножатся они на земле.',
                  'Der Engel, der mich aus allem Übel erlöst hat, segne die Kinder; mein Name und der meiner Väter Abraham und Isaak werde über ihnen genannt, und sie mögen zahlreich werden auf Erden.',
                  'O anjo que me resgatou de todo mal abençoe as crianças; seja chamado sobre elas o meu nome e o de meus pais Abraão e Isaque, e multipliquem-se abundantemente na terra.'
                ),
              },
            ],
          },
          {
            id: 'kids_closing',
            code: '3',
            titleHebrew: 'תּוֹרָה צִוָּה וּבְיָדְךָ אַפְקִיד רוּחִי',
            title: L(
              'Torah Verse & Peaceful Sleep',
              'Versículo de la Torá y Descanso',
              'Verset de la Torah et Sommeil Paisible',
              'Стих Торы и спокойный сон',
              'Tora-Vers & friedlicher Schlaf',
              'Versículo da Torá e Sono Tranquilo'
            ),
            role: 'highlight',
            defaultEnabled: true,
            defaultPage: 1,
            paragraphs: [
              {
                id: 'kc_1',
                hebrew:
                  'תּוֹרָה צִוָּה לָנוּ מֹשֶׁה, מוֹרָשָׁה קְהִלַּת יַעֲקֹב. בְּיָדְךָ אַפְקִיד רוּחִי, פָּדִיתָה אוֹתִי יְיָ אֵל אֱמֶת.',
                translations: L(
                  'Moses commanded us the Torah, an inheritance for the congregation of Jacob. Into Your hand I entrust my spirit; You have redeemed me, O Lord, God of truth.',
                  'Moisés nos ordenó la Torá, herencia de la congregación de Jacob. En Tu mano encomiendo mi espíritu; Tú me has redimido, oh Señor, Dios de verdad.',
                  'Moïse nous a prescrit la Torah, héritage de l’assemblée de Jacob. Entre Tes mains je remets mon esprit ; Tu m’as délivré, Éternel, Dieu de vérité.',
                  'Тору заповедал нам Моше — наследие общине Яакова. В руку Твою вверяю дух мой; Ты избавил меня, Господь, Бог истины.',
                  'Mose hat uns die Tora geboten, ein Erbe der Gemeinde Jakobs. In Deine Hand befehle ich meinen Geist; Du hast mich erlöst, Ewiger, Gott der Wahrheit.',
                  'Moisés nos ordenou a Torá, herança da congregação de Jacó. Em Tua mão entrego meu espírito; Tu me redimiste, ó Senhor, Deus da verdade.'
                ),
              },
            ],
          },
        ],
      };
    }

    return {
      titleHebrew: 'קְרִיאַת שְׁמַע עַל הַמִּטָּה',
      subtitle: L(
        'Complete Bedtime Shema Guide',
        'Guía Completa del Shemá Antes de Dormir',
        'Guide Complet du Chéma du Coucher',
        'Полный порядок Шма перед сном',
        'Vollständiges Nachtgebet (Schma)',
        'Guia Completo do Shemá Antes de Dormir'
      ),
      sections: [
        {
          id: 'ribono',
          code: '1',
          titleHebrew: 'רִבּוֹנוֹ שֶׁל עוֹלָם (מְחִילָה)',
          title: L(
            'Master of the Universe — Forgiveness',
            'Amo del Universo — Perdón',
            'Maître de l’Univers — Pardon',
            'Владыка вселенной — Прощение',
            'Herr der Welt — Vergebung',
            'Mestre do Universo — Perdão'
          ),
          role: 'highlight',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sh_ribono',
              hebrew:
                'רִבּוֹנוֹ שֶׁל עוֹלָם, הֲרֵינִי מוֹחֵל וְסוֹלֵחַ לְכָל מִי שֶׁהִכְעִיס וְהִקְנִיט אוֹתִי אוֹ שֶׁחָטָא כְּנֶגְדִּי, בֵּין בְּגוּפִי בֵּין בְּמָמוֹנִי בֵּין בִּכְבוֹדִי, בֵּין בְּשׁוֹגֵג בֵּין בְּמֵזִיד, וְלֹא יֵעָנֵשׁ שׁוּם אָדָם בְּסִבָּתִי.',
              translations: L(
                'Master of the universe, I hereby forgive anyone who has angered or vexed me or sinned against me—in body, property, or honor, unintentionally or intentionally—and may no person be punished on my account.',
                'Amo del universo, yo perdono y absuelvo a todo aquel que me haya enojado, molestado o pecado contra mí, en mi cuerpo, bienes u honor, voluntaria o involuntariamente, y que nadie sea castigado por mi causa.',
                'Maître de l’univers, je pardonne à quiconque m’a irrité, offensé ou lésé dans mon corps, mes biens ou mon honneur, volontairement ou non, et que nul ne soit puni à cause de moi.',
                'Владыка вселенной, я прощаю каждого, кто огорчил или обидел меня, телом, имуществом или честью, невольно или намеренно, и да не будет никто наказан из-за меня.',
                'Herr der Welt, hiermit vergebe ich jedem, der mich gekränkt oder gegen mich gesündigt hat, an Leib, Gut oder Ehre, unabsichtlich oder absichtlich, und niemand möge meinetwegen bestraft werden.',
                'Mestre do universo, eu perdoo a todos que me irritaram ou pecaram contra mim, no corpo, nos bens ou na honra, intencionalmente ou não, e que ninguém seja punido por minha causa.'
              ),
            },
          ],
        },
        {
          id: 'shema_main',
          code: '2',
          titleHebrew: 'קְרִיאַת שְׁמַע',
          title: L(
            'Shema Yisrael & V’Ahavta',
            'Shemá Israel y VeAhavtá',
            'Chéma Israël et VéAhavta',
            'Шма Исраэль и Ве-Агавта',
            'Schma Jisrael & WeAhawta',
            'Shemá Israel e VeAhavtá'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sh_shema1',
              hebrew:
                'שְׁמַע יִשְׂרָאֵל יְיָ אֱלֹהֵינוּ יְיָ אֶחָד. [בְּלַחַשׁ:] בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.',
              translations: L(
                'Hear, O Israel: The Lord is our God, the Lord is One. (Quietly:) Blessed be the Name of His glorious kingdom forever and ever.',
                'Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno. (En voz baja:) Bendito sea el Nombre de Su glorioso reino por siempre jamás.',
                'Écoute, Israël : l’Éternel est notre Dieu, l’Éternel est Un. (À voix basse :) Béni soit le Nom de Son règne glorieux à tout jamais.',
                'Слушай, Израиль: Господь — Бог наш, Господь — Един. (Шёпотом:) Благословенно Имя славного Царства Его во веки веков.',
                'Höre, Israel: Der Ewige ist unser Gott, der Ewige ist Einzig. (Leise:) Gepriesen sei der Name Seiner herrlichen Herrschaft immerdar.',
                'Ouve, Israel: o Senhor é nosso Deus, o Senhor é Um. (Em voz baixa:) Bendito seja o Nome de Seu glorioso reino para sempre.'
              ),
            },
            {
              id: 'sh_vahavta',
              hebrew:
                'וְאָהַבְתָּ אֵת יְיָ אֱלֹהֶיךָ בְּכָל לְבָבְךָ וּבְכָל נַפְשְׁךָ וּבְכָל מְאֹדֶךָ. וְהָיוּ הַדְּבָרִים הָאֵלֶּה אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם עַל לְבָבֶךָ. וְשִׁנַּנְתָּם לְבָנֶיךָ וְדִבַּרְתָּ בָּם בְּשִׁבְתְּךָ בְּבֵיתֶךָ וּבְלֶכְתְּךָ בַדֶּרֶךְ וּבְשָׁכְבְּךָ וּבְקוּמֶךָ. וּקְשַׁרְתָּם לְאוֹת עַל יָדֶךָ וְהָיוּ לְטֹטָפֹת בֵּין עֵינֶיךָ. וּכְתַבְתָּם עַל מְזֻזוֹת בֵּיתֶךָ וּבִשְׁעָרֶיךָ.',
              translations: L(
                'Love the Lord your God with all your heart, soul, and might. Take to heart these words I command you today. Teach them diligently to your children and speak of them at home and on the way, when you lie down and when you rise. Bind them as a sign on your hand and frontlets between your eyes, and inscribe them on the doorposts of your house and upon your gates.',
                'Amarás al Señor tu Dios con todo tu corazón, alma y fuerzas. Estas palabras estarán sobre tu corazón; las enseñarás a tus hijos y hablarás de ellas en casa y en el camino, al acostarte y al levantarte. Las atarás como señal en tu mano y entre tus ojos, y las escribirás en las jambas de tu casa y en tus portones.',
                'Tu aimeras l’Éternel ton Dieu de tout ton cœur, ton âme et ton pouvoir. Ces paroles seront sur ton cœur ; tu les enseigneras à tes enfants et en parleras chez toi et en chemin, à ton coucher et à ton lever. Tu les attacheras en signe sur ta main et entre tes yeux, et les inscriras sur les poteaux de ta maison et tes portes.',
                'И люби Господа, Бога твоего, всем сердцем, душою и существом твоим. Да будут слова эти на сердце твоём; обучай им детей своих и говори о них дома и в пути, ложась и вставая. Повяжи их знаком на руку и между глазами, и напиши на косяках дома твоего и на воротах твоих.',
                'Liebe den Ewigen, deinen Gott, mit ganzem Herzen, ganzer Seele und ganzer Kraft. Nimm dir diese Worte zu Herzen, lehre sie deine Kinder und sprich von ihnen daheim und unterwegs, beim Niederlegen und Aufstehen. Binde sie als Zeichen an deine Hand und zwischen deine Augen und schreibe sie an die Türpfosten deines Hauses.',
                'Amarás ao Senhor teu Deus de todo o coração, alma e forças. Estas palavras estarão sobre teu coração; ensina-as a teus filhos e fala delas em casa e no caminho, ao deitar e ao levantar. Ata-as por sinal em tua mão e entre teus olhos, e escreve-as nos umbrais de tua casa e em tuas portas.'
              ),
            },
          ],
        },
        {
          id: 'protection_angels',
          code: '3',
          titleHebrew: 'הַמַּלְאָךְ הַגֹּאֵל וּבְשֵׁם יְיָ',
          title: L(
            'Guardian Angels & Protection',
            'Ángeles Guardianes y Protección',
            'Anges Gardiens et Protection',
            'Ангелы-хранители и защита',
            'Schutzengel & Bewahrung',
            'Anjos Guardiões e Proteção'
          ),
          role: 'default',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sh_hamalach',
              hebrew:
                'הַמַּלְאָךְ הַגֹּאֵל אֹתִי מִכָּל רָע יְבָרֵךְ אֶת הַנְּעָרִים, וְיִקָּרֵא בָהֶם שְׁמִי וְשֵׁם אֲבֹתַי אַבְרָהָם וְיִצְחָק, וְיִדְגּוּ לָרֹב בְּקֶרֶב הָאָרֶץ.',
              translations: L(
                'May the angel who redeemed me from all harm bless the youths; may my name and the names of Abraham and Isaac be called upon them, and may they multiply abundantly on earth.',
                'El ángel que me redimió de todo mal bendiga a los jóvenes; sea invocado sobre ellos mi nombre y el de Abraham e Isaac, y multiplíquense en la tierra.',
                'Que l’ange qui m’a délivré de tout mal bénisse ces enfants ; que mon nom et ceux d’Abraham et d’Isaac soient invoqués sur eux.',
                'Ангел, избавляющий меня от всякого зла, да благословит отроков; да наречётся на них имя моё и имя Авраама и Ицхака.',
                'Der Engel, der mich aus allem Übel erlöst hat, segne die Kinder; mein Name und der von Abraham und Isaak werde über ihnen genannt.',
                'O anjo que me resgatou de todo mal abençoe os jovens; seja chamado sobre eles meu nome e o de Abraão e Isaque.'
              ),
              compact: true,
            },
            {
              id: 'sh_beshem',
              hebrew:
                'בְּשֵׁם יְיָ אֱלֹהֵי יִשְׂרָאֵל: מִימִינִי מִיכָאֵל, וּמִשְּׂמֹאלִי גַּבְרִיאֵל, וּמִלְּפָנַי אוּרִיאֵל, וּמֵאֲחוֹרַי רְפָאֵל, וְעַל רֹאשִׁי שְׁכִינַת אֵל.',
              translations: L(
                'In the Name of the Lord, God of Israel: on my right is Michael, on my left is Gavriel, before me is Uriel, behind me is Refael, and above my head is the Divine Presence of God.',
                'En el Nombre del Señor, Dios de Israel: a mi derecha Mijael, a mi izquierda Gavriel, delante de mí Uriel, detrás de mí Refael, y sobre mi cabeza la Presencia Divina.',
                'Au Nom de l’Éternel, Dieu d’Israël : à ma droite Mikhaël, à ma gauche Gavriel, devant moi Ouriel, derrière moi Réfaël, et au-dessus de ma tête la Présence Divine.',
                'Во Имя Господа, Бога Израиля: справа от меня — Михаэль, слева — Гавриэль, передо мной — Уриэль, позади меня — Рефаэль, а над головой моей — Шхина Всевышнего.',
                'Im Namen des Ewigen, Gottes Israels: zu meiner Rechten Michael, zu meiner Linken Gabriel, vor mir Uriel, hinter mir Raphael und über meinem Haupt die Gegenwart Gottes.',
                'Em Nome do Senhor, Deus de Israel: à minha direita Mijael, à minha esquerda Gavriel, diante de mim Uriel, atrás de mim Refael, e sobre minha cabeça a Presença Divina.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'hamapil',
          code: '4',
          titleHebrew: 'בִּרְכַּת הַמַּפִּיל',
          title: L(
            'HaMapil — Blessing for Peaceful Sleep',
            'HaMapil — Bendición para el Sueño',
            'HaMapil — Bénédiction du Sommeil',
            'А-Мапиль — Благословение на сон',
            'HaMapil — Segen für den Schlaf',
            'HaMapil — Bênção para o Sono'
          ),
          whenSaidHebrew: isChabad
            ? 'לְמִנְהַג חַבָּ״ד אוֹמְרִים בִּרְכַּת הַמַּפִּיל בַּסּוֹף, סָמוּךְ לַשֵּׁנָה, וְאֵין מְדַבְּרִים אַחֲרֶיהָ.'
            : 'נֶאֱמָר סָמוּךְ לַשֵּׁנָה, וְאֵין מַפְסִיקִים בְּדִבּוּר אַחֲרָיו.',
          whenSaid: L(
            'Recited right before going to sleep without speaking afterward.',
            'Se recita justo antes de dormir sin hablar después.',
            'Récitée juste avant de dormir sans parler ensuite.',
            'Произносят непосредственно перед сном, не разговаривая после него.',
            'Wird unmittelbar vor dem Einschlafen gesprochen, ohne danach zu sprechen.',
            'Recitada logo antes de dormir, sem falar depois.'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sh_hamapil',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּפִּיל חֶבְלֵי שֵׁנָה עַל עֵינַי וּתְנוּמָה עַל עַפְעַפָּי. וִיהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּשְׁכִּיבֵנִי לְשָׁלוֹם וְתַעֲמִידֵנִי לְשָׁלוֹם, וְאַל יְבַהֲלוּנִי רַעְיוֹנַי וַחֲלוֹמוֹת רָעִים וְהִרְהוּרִים רָעִים, וּתְהֵא מִטָּתִי שְׁלֵמָה לְפָנֶיךָ, וְהָאֵר עֵינַי פֶּן אִישַׁן הַמָּוֶת. בָּרוּךְ אַתָּה יְיָ, הַמֵּאִיר לָעוֹלָם כֻּלּוֹ בִּכְבוֹדוֹ.',
              nusachOverrides: {
                edot_hamizrach:
                  'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמַּפִּיל חֶבְלֵי שֵׁנָה עַל עֵינַי וּתְנוּמָה עַל עַפְעַפָּי וּמֵאִיר לְאִישׁוֹן בַּת עָיִן. יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁתַּשְׁכִּיבֵנִי לְשָׁלוֹם וְתַעֲמִידֵנִי לְחַיִּים טוֹבִים וּלְשָׁלוֹם, וְאַל יְבַהֲלוּנִי חֲלוֹמוֹת רָעִים וְהִרְהוּרִים רָעִים, וּתְהֵא מִטָּתִי שְׁלֵמָה לְפָנֶיךָ, וְהָאֵר עֵינַי פֶּן אִישַׁן הַמָּוֶת. בָּרוּךְ אַתָּה יְיָ, הַמֵּאִיר לָעוֹלָם כֻּלּוֹ בִּכְבוֹדוֹ.',
              },
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who casts the bonds of sleep upon my eyes and slumber upon my eyelids. May it be Your will that You lay me down in peace and raise me up in peace. Let not troubling thoughts or bad dreams disturb me; may my bed be whole before You, and enlighten my eyes lest I sleep the sleep of death. Blessed are You, Lord, Who illuminates the entire world with His glory.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que haces caer el sueño sobre mis ojos y el adormecimiento sobre mis párpados. Sea Tu voluntad acostarme en paz y levantarme en paz; que no me perturben malos sueños, y alumbra mis ojos. Bendito eres Tú, Señor, que iluminas al mundo entero con Tu gloria.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui fais tomber les liens du sommeil sur mes yeux et l’assoupissement sur mes paupières. Puisse Ta volonté me faire coucher en paix et me relever en paix, à l’abri des mauvais rêves. Béni sois-Tu, Éternel, qui éclaires le monde entier de Ta gloire.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, ниспосылающий сон на глаза мои и дремоту на веки мои. Да будет воля Твоя уложить меня с миром и поднять меня с миром; да не тревожат меня дурные сны, и просвети очи мои. Благословен Ты, Господь, озаряющий весь мир славой Своей.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der Bande des Schlafes auf meine Augen senkt. Möge es Dein Wille sein, mich in Frieden niederzulegen und in Frieden aufstehen zu lassen, bewahrt vor bösen Träumen. Gepriesen seist Du, Ewiger, der die ganze Welt mit Seiner Herrlichkeit erleuchtet.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que fazes cair o sono sobre meus olhos e a sonolência sobre minhas pálpebras. Seja Tua vontade deitar-me em paz e levantar-me em paz, protegido de maus sonhos. Bendito sejas Tu, Senhor, que iluminas o mundo inteiro com Tua glória.'
              ),
            },
          ],
        },
      ],
    };
  },
};

// ============================================================================
// 4. KITCHEN & FOOD BRACHOT GUIDE
// ============================================================================
export const KITCHEN_BRACHOT_MODULE: LiturgicalModuleDefinition = {
  id: 'kitchen_brachot',
  category: 'home',
  storageKey: 'siddur_press_mod_kitchen_brachot_v1',
  navName: {
    en: 'Kitchen & Food Brachot',
    es: 'Cocina, Jalá y Bendiciones',
    fr: 'Cuisine, Halla & Brakhot',
    ru: 'Кухня, Хала и Брахот',
    de: 'Küche, Challa & Brachot',
    pt: 'Cozinha, Chalá e Bênçãos',
    he: 'חלה, טבילת כלים וברכות',
  },
  hebrewName: 'הַפְרָשַׁת חַלָּה, טְבִילַת כֵּלִים וּבְרָכוֹת',
  menuDescription: 'Hafrashat Challah, Tevilat Keilim & First/After-Blessing quick chart',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'two_column',
  defaultFontSizePt: 9.2,
  defaultBackFontSizePt: 10.2,
  defaultLineHeight: 1.34,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  options: [
    {
      key: 'keilimCount',
      label: 'Tevilat Keilim Form',
      kind: 'segmented',
      defaultValue: 'plural',
      showInToolbar: true,
      choices: [
        { value: 'plural', label: 'Multiple Vessels' },
        { value: 'singular', label: 'Single Vessel' },
      ],
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const isSingularKeli = options.keilimCount === 'singular';
    const isAshk = nusach === 'ashkenaz';

    return {
      titleHebrew: 'בִּרְכוֹת הַמִּטְבָּח וְהַנֶּהֱנִין',
      subtitle: L(
        'Kitchen & Food Blessings Reference Guide',
        'Guía de Bendiciones de Cocina y Alimentos',
        'Guide des Bénédictions de Cuisine et Aliments',
        'Справочник благословений для кухни и еды',
        'Küchen- & Speisesegen-Übersicht',
        'Guia de Bênçãos da Cozinha e Alimentos'
      ),
      sections: [
        {
          id: 'challah',
          code: 'A',
          titleHebrew: 'הַפְרָשַׁת חַלָּה',
          title: L(
            'Separating Challah',
            'Separación de la Jalá',
            'Prélèvement de la Halla',
            'Отделение халы',
            'Challa-Absonderung',
            'Separação da Chalá'
          ),
          whenSaidHebrew: 'מְבָרְכִים עַל עִסָּה מִ־1.66 ק״ג קֶמַח וָמַעְלָה (לְשִׁיטַת רַבִּים מִ־2.25 ק״ג).',
          whenSaid: L(
            'Recited with a blessing on dough made from ~1.66–2.25 kg (3.6–5 lbs) of flour or more.',
            'Se bendice sobre masa de ~1.66–2.25 kg de harina o más.',
            'Bénédiction sur une pâte d’au moins ~1,66 à 2,25 kg de farine.',
            'С благословением от ~1,66–2,25 кг муки и более.',
            'Mit Segensspruch ab ca. 1,66–2,25 kg Mehl.',
            'Com bênção em massa a partir de ~1,66–2,25 kg de farinha.'
          ),
          role: 'highlight',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ch_bracha',
              hebrew: isAshk
                ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַפְרִישׁ חַלָּה. [מַפְרִישִׁים כְּזַיִת וְאוֹמְרִים:] הֲרֵי זוֹ חַלָּה.'
                : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַפְרִישׁ חַלָּה מִן הָעִסָּה. [מַפְרִישִׁים כְּזַיִת וְאוֹמְרִים:] הֲרֵי זוֹ חַלָּה.',
              nusachOverrides: {
                edot_hamizrach:
                  'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַפְרִישׁ חַלָּה תְּרוּמָה. [מַפְרִישִׁים כְּזַיִת וְאוֹמְרִים:] הֲרֵי זוֹ חַלָּה.',
              },
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who sanctified us with His commandments and commanded us to separate challah (from the dough). (Separate a small piece and say:) Behold, this is challah.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó separar la jalá (de la masa). He aquí, esto es jalá.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as sanctifiés par Tes commandements et nous as ordonné de prélever la halla (de la pâte). Voici, ceci est la halla.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, освятивший нас Своими заповедями и повелевший нам отделять халу (от теста). Вот, это — хала.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geheiligt und uns geboten hat, Challa (vom Teig) abzusondern. Siehe, dies ist Challa.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos santificaste com Teus mandamentos e nos ordenaste separar a chalá (da massa). Eis que isto é chalá.'
              ),
            },
            {
              id: 'ch_yehi',
              hebrew:
                'יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהֵינוּ וֵאלֹהֵי אֲבוֹתֵינוּ, שֶׁמִּצְוַת הַפְרָשַׁת חַלָּה תֵּחָשֵׁב כְּאִלּוּ קִיַּמְתִּיהָ בְּכָל פְּרָטֶיהָ וְדִקְדּוּקֶיהָ, וּתְבָרֵךְ אֶת בֵּיתֵנוּ בִּבְרָכָה וְשָׁלוֹם וּפַרְנָסָה טוֹבָה.',
              translations: L(
                'May it be Your will, Lord our God, that the mitzvah of separating challah be considered as fulfilled in all its details, and may You bless our home with blessing, peace, and abundant sustenance.',
                'Sea Tu voluntad que la mitzvá de separar jalá sea considerada cumplida plenamente, y bendigas nuestro hogar con paz y sustento.',
                'Qu’il soit Ta volonté que cette mitsva soit agréée dans tous ses détails, et bénis notre foyer de paix et de subsistance.',
                'Да будет воля Твоя, чтобы заповедь отделения халы была принята во всех её деталях, и благослови наш дом миром и достатком.',
                'Möge dieses Gebot in all seinen Einzelheiten angenommen werden, und segne unser Haus mit Frieden und gutem Auskommen.',
                'Seja Tua vontade que este mandamento seja aceito em todos os detalhes, e abençoe nosso lar com paz e sustento.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'tevilat_keilim',
          code: 'B',
          titleHebrew: 'טְבִילַת כֵּלִים',
          title: L(
            'Immersing New Vessels (Tevilat Keilim)',
            'Inmersión de Utensilios (Tevilat Kelim)',
            'Immersion des Ustensiles (Tévilat Kélim)',
            'Окунание посуды (Твилат келим)',
            'Eintauchen von Geschirr (Tewilat Kelim)',
            'Imersão de Utensílios (Tevilat Kelim)'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'tk_bracha',
              hebrew: isSingularKeli
                ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל טְבִילַת כֶּלִי.'
                : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל טְבִילַת כֵּלִים.',
              translations: L(
                `Blessed are You, Lord our God, King of the universe, Who sanctified us with His commandments and commanded us regarding the immersion of ${isSingularKeli ? 'a vessel' : 'vessels'}.`,
                `Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó sobre la inmersión de ${isSingularKeli ? 'un utensilio' : 'utensilios'}.`,
                `Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné l’immersion ${isSingularKeli ? 'd’un ustensile' : 'des ustensiles'}.`,
                `Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам окунание ${isSingularKeli ? 'сосуда' : 'посуды'}.`,
                `Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns das Eintauchen ${isSingularKeli ? 'eines Gefäßes' : 'von Gefäßen'} geboten hat.`,
                `Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste sobre a imersão de ${isSingularKeli ? 'um utensílio' : 'utensílios'}.`
              ),
            },
          ],
        },
        {
          id: 'first_blessings',
          code: 'C',
          titleHebrew: 'בִּרְכוֹת הַנֶּהֱנִין (בְּרָכוֹת רִאשׁוֹנוֹת)',
          title: L(
            'First Blessings Before Food',
            'Bendiciones Antes de Comer',
            'Bénédictions Avant de Manger',
            'Благословения перед едой',
            'Segenssprüche vor dem Essen',
            'Bênçãos Antes de Comer'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'fb_hamotzi',
              roleLabelHebrew: 'לֶחֶם (Bread):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, הַמּוֹצִיא לֶחֶם מִן הָאָרֶץ.',
              translations: L(
                'Bread — Who brings forth bread from the earth.',
                'Pan — Que sacas pan de la tierra.',
                'Pain — Qui fais sortir le pain de la terre.',
                'Хлеб — Изводящий хлеб из земли.',
                'Brot — Der Brot aus der Erde hervorbringt.',
                'Pão — Que fazes sair pão da terra.'
              ),
              compact: true,
            },
            {
              id: 'fb_mezonot',
              roleLabelHebrew: 'מְזוֹנוֹת (Grains / Pastry):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא מִינֵי מְזוֹנוֹת.',
              translations: L(
                'Cakes, Pasta, Grains — Creator of various kinds of nourishment.',
                'Pasteles y Cereales — Creador de diversas clases de alimentos.',
                'Gâteaux, Pâtes — Créateur de diverses sortes d’aliments.',
                'Выпечка, крупы — Творящий различные виды пищи.',
                'Gebäck, Getreide — Schöpfer verschiedener Nahrungsarten.',
                'Massas, Bolos — Criador de diversas espécies de alimentos.'
              ),
              compact: true,
            },
            {
              id: 'fb_hagafen',
              roleLabelHebrew: 'יַיִן וּמִיץ עֲנָבִים (Wine / Grape Juice):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן.',
              translations: L(
                'Wine / Grape Juice — Creator of the fruit of the vine.',
                'Vino / Jugo de Uva — Creador del fruto de la vid.',
                'Vin / Jus de Raisin — Créateur du fruit de la vigne.',
                'Вино / Виноградный сок — Творящий плод виноградной лозы.',
                'Wein / Traubensaft — Schöpfer der Frucht des Weinstocks.',
                'Vinho / Suco de Uva — Criador do fruto da videira.'
              ),
              compact: true,
            },
            {
              id: 'fb_haetz',
              roleLabelHebrew: 'פֵּרוֹת הָעֵץ (Tree Fruits):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הָעֵץ.',
              translations: L(
                'Tree Fruits — Creator of the fruit of the tree.',
                'Frutas de Árbol — Creador del fruto del árbol.',
                'Fruits d’Arbre — Créateur du fruit de l’arbre.',
                'Плоды деревьев — Творящий плод дерева.',
                'Baumfrüchte — Schöpfer der Frucht des Baumes.',
                'Frutas de Árvore — Criador do fruto da árvore.'
              ),
              compact: true,
            },
            {
              id: 'fb_haadama',
              roleLabelHebrew: 'יְרָקוֹת (Vegetables / Ground Produce):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הָאֲדָמָה.',
              translations: L(
                'Vegetables & Ground Produce — Creator of the fruit of the ground.',
                'Verduras — Creador del fruto de la tierra.',
                'Légumes — Créateur du fruit de la terre.',
                'Овощи и плоды земли — Творящий плод земли.',
                'Gemüse — Schöpfer der Frucht der Erde.',
                'Legumes e Verduras — Criador do fruto da terra.'
              ),
              compact: true,
            },
            {
              id: 'fb_shehakol',
              roleLabelHebrew: 'שֶׁהַכֹּל (Drinks, Meat, Fish, Dairy, Candy):',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהַכֹּל נִהְיָה בִּדְבָרוֹ.',
              translations: L(
                'All Other Foods & Drinks — By Whose word everything came into being.',
                'Otros Alimentos y Bebidas — Por cuya palabra todo llegó a existir.',
                'Autres Aliments & Boissons — Par la parole de qui tout existe.',
                'Прочие продукты и напитки — Словом Которого возникло всё.',
                'Übrige Speisen & Getränke — Durch dessen Wort alles entstand.',
                'Outros Alimentos e Bebidas — Por cuja palavra tudo veio a existir.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'borei_nefashot',
          code: 'D',
          titleHebrew: 'בְּרָכָה אַחֲרוֹנָה — בּוֹרֵא נְפָשׁוֹת',
          title: L(
            'After-Blessing — Borei Nefashot',
            'Bendición Final — Boré Nefashot',
            'Bénédiction Finale — Boré Néfachot',
            'Благословение после еды — Боре Нефашот',
            'Nachsegen — Bore Nefaschot',
            'Bênção Final — Bore Nefashot'
          ),
          whenSaidHebrew: 'עַל כָּל מַאֲכָל וּמַשְׁקֶה שֶׁאֵינָם לֶחֶם אוֹ מִשִּׁבְעַת הַמִּינִים (בְּשִׁעוּר כְּזַיִת / רְבִיעִית).',
          whenSaid: L(
            'Recited after foods/drinks other than bread or the Seven Species (minimum ~1 oz food or 3 oz drink).',
            'Tras alimentos/bebidas fuera de pan y las Siete Especies.',
            'Après les aliments/boissons autres que le pain et les Sept Espèces.',
            'После еды и напитков, кроме хлеба и семи плодов Израиля.',
            'Nach Speisen/Getränken außer Brot und den Sieben Arten.',
            'Após alimentos/bebidas fora do pão e das Sete Espécies.'
          ),
          role: 'default',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'bn_text',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא נְפָשׁוֹת רַבּוֹת וְחֶסְרוֹנָן, עַל כָּל מַה שֶׁבָּרָאתָ לְהַחֲיוֹת בָּהֶם נֶפֶשׁ כָּל חָי. בָּרוּךְ חֵי הָעוֹלָמִים.',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who creates numerous living beings and their needs, for all that You have created with which to sustain the life of every living being. Blessed is the Life of all worlds.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, Creador de numerosas almas y sus necesidades, por todo lo que creaste para sustentar la vida de todo ser viviente. Bendito sea la Vida de los mundos.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui crées d’innombrables êtres vivants et pourvois à leurs besoins, pour tout ce que Tu as créé pour entretenir la vie de tout être. Béni soit Celui qui fait vivre les mondes.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, Творящий множество душ и всё, в чём они нуждаются, за всё созданное Тобою для поддержания жизни всего живого. Благословен Дарующий жизнь мирам.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der viele Lebewesen und ihre Bedürfnisse erschafft, für alles, was Du zur Erhaltung alles Lebendigen schufst. Gepriesen sei das Leben der Welten.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, Criador de inúmeras almas e suas necessidades, por tudo o que criaste para sustentar a vida de todo ser vivo. Bendita seja a Vida dos mundos.'
              ),
            },
          ],
        },
      ],
    };
  },
};

export const HOME_MODULES: LiturgicalModuleDefinition[] = [
  ASHER_YATZAR_MODULE,
  TEFILAT_HADERECH_MODULE,
  SHEMA_HAMITAH_MODULE,
  KITCHEN_BRACHOT_MODULE,
];
