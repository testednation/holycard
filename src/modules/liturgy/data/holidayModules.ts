import { Nusach } from '../../../types/card';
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
// 13. CHANUKAH CANDLE LIGHTING
// ============================================================================
export const CHANUKAH_MODULE: LiturgicalModuleDefinition = {
  id: 'chanukah',
  category: 'holiday',
  storageKey: 'siddur_press_mod_chanukah_v1',
  navName: {
    en: 'Chanukah Lighting',
    es: 'Velas de Jánuca',
    fr: 'Bougies de Hanoucca',
    ru: 'Свечи Хануки',
    de: 'Chanukka-Lichter',
    pt: 'Velas de Chanucá',
    he: 'הדלקת נרות חנוכה',
  },
  hebrewName: 'סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה',
  menuDescription: 'Night 1–8 lighting diagram, blessings, HaNerot Hallalu & Maoz Tzur',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.2,
  defaultBackFontSizePt: 10.8,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'royal_blue_gold',
  options: [
    {
      key: 'night',
      label: 'Chanukah Night',
      kind: 'number_stepper',
      defaultValue: '1',
      min: 1,
      max: 8,
      unitLabel: 'Night',
      showInToolbar: true,
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const night = Math.max(1, Math.min(8, Number(options.night) || 1));
    const isFirstNight = night === 1;
    const isAshk = nusach === 'ashkenaz';
    const isEdot = nusach === 'edot_hamizrach' || nusach === 'yemenite';

    const bracha1He = isEdot
      ? 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר חֲנֻכָּה. [קָהָל: אָמֵן]'
      : 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהַדְלִיק נֵר שֶׁל חֲנֻכָּה. [קָהָל: אָמֵן]';

    const hanerotHe = isAshk
      ? 'הַנֵּרוֹת הַלָּלוּ אֲנַחְנוּ מַדְלִיקִין עַל הַנִּסִּים וְעַל הַנִּפְלָאוֹת וְעַל הַתְּשׁוּעוֹת וְעַל הַמִּלְחָמוֹת, שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי חֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵם, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶם אֶלָּא לִרְאוֹתָם בִּלְבָד, כְּדֵי לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל עַל נִסֶּיךָ וְעַל נִפְלְאוֹתֶיךָ וְעַל יְשׁוּעָתֶךָ.'
      : 'הַנֵּרוֹת הַלָּלוּ אָנוּ מַדְלִיקִין עַל הַתְּשׁוּעוֹת וְעַל הַנִּסִּים וְעַל הַנִּפְלָאוֹת שֶׁעָשִׂיתָ לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה עַל יְדֵי כֹּהֲנֶיךָ הַקְּדוֹשִׁים. וְכָל שְׁמוֹנַת יְמֵי חֲנֻכָּה הַנֵּרוֹת הַלָּלוּ קֹדֶשׁ הֵן, וְאֵין לָנוּ רְשׁוּת לְהִשְׁתַּמֵּשׁ בָּהֶן אֶלָּא לִרְאוֹתָן בִּלְבָד, כְּדֵי לְהוֹדוֹת וּלְהַלֵּל לְשִׁמְךָ הַגָּדוֹל עַל נִסֶּיךָ וְעַל נִפְלְאוֹתֶיךָ וְעַל יְשׁוּעוֹתֶיךָ.';

    return {
      titleHebrew: 'סֵדֶר הַדְלָקַת נֵרוֹת חֲנֻכָּה',
      subtitle: L(
        `Chanukah Menorah Lighting · Night ${night} of 8`,
        `Encendido de Jánuca · Noche ${night} de 8`,
        `Allumage de Hanoucca · Nuit ${night} sur 8`,
        `Зажигание ханукальных свечей · Ночь ${night} из 8`,
        `Chanukka-Kerzenzünden · Nacht ${night} von 8`,
        `Acendimento de Chanucá · Noite ${night} de 8`
      ),
      widget: {
        kind: 'chanukah_menorah',
        activeIndex: night,
      },
      sections: [
        {
          id: 'ch_blessings',
          code: '1',
          titleHebrew: 'בִּרְכוֹת הַהַדְלָקָה',
          title: L(
            'Blessings Before Lighting the Menorah',
            'Bendiciones Antes de Encender la Janukiá',
            'Bénédictions Avant l’Allumage',
            'Благословения перед зажиганием свечей',
            'Segenssprüche vor dem Anzünden',
            'Bênçãos Antes de Acender a Chanukiá'
          ),
          whenSaidHebrew:
            'מַדְלִיקִים אֶת הַשַּׁמָּשׁ, אוֹמְרִים אֶת כָּל הַבְּרָכוֹת וְאַחַר כָּךְ מַדְלִיקִים אֶת נֵר הַחָדָשׁ (הַשְּׂמָאלִי) וּפוֹנִים יָמִינָה.',
          whenSaid: L(
            'Light the Shamash, recite all blessings before kindling, then light the newest candle (leftmost) first and proceed right.',
            'Encienda el Shamash, recite todas las bendiciones y luego encienda desde la vela más nueva (izquierda) hacia la derecha.',
            'Allumez le Chamach, récitez toutes les bénédictions puis allumez la nouvelle bougie (à gauche) vers la droite.',
            'Зажгите шамаш, произнесите все благословения, затем зажигайте свечи слева направо — начиная с новой.',
            'Den Schamasch anzünden, alle Segen sprechen, dann von links (neueste Kerze) nach rechts anzünden.',
            'Acenda o Shamash, recite todas as bênçãos e acenda da vela mais nova (esquerda) para a direita.'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ch_b1',
              hebrew: bracha1He,
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us to kindle the Chanukah light. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó encender la luz de Jánuca. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné d’allumer la lumière de Hanoucca. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам зажигать ханукальный светильник. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geboten hat, das Chanukka-Licht anzuzünden. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste acender a luz de Chanucá. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'ch_b2',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁעָשָׂה נִסִּים לַאֲבוֹתֵינוּ בַּיָּמִים הָהֵם בַּזְּמַן הַזֶּה. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who performed miracles for our ancestors in those days, at this season. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, que hiciste milagros para nuestros antepasados en aquellos días, en esta época. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, qui as accompli des miracles pour nos pères en ces jours-là, en cette saison. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, сотворивший чудеса отцам нашим в те дни, в это время. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, der Wunder für unsere Vorfahren tat in jenen Tagen, zu dieser Zeit. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, que fizeste milagres para nossos antepassados naqueles dias, nesta época. [Cong.: Amém]'
              ),
              compact: true,
            },
            ...(isFirstNight
              ? [
                  {
                    id: 'ch_b3',
                    role: 'highlight' as const,
                    roleLabelHebrew: 'בַּלַּיְלָה הָרִאשׁוֹן בִּלְבַד (שֶׁהֶחֱיָנוּ):',
                    roleLabel: L(
                      'First Night Only (Shehecheyanu):',
                      'Solo la Primera Noche (Shehejeyanu):',
                      'Première Nuit Seulement (Chéhéhéyanou) :',
                      'Только в первую ночь (Шегехеяну):',
                      'Nur in der ersten Nacht (Schehechejanu):',
                      'Apenas na Primeira Noite (Shehecheyanu):'
                    ),
                    hebrew:
                      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה. [קָהָל: אָמֵן]',
                    translations: L(
                      'Blessed are You, Lord our God, King of the universe, Who has kept us alive, sustained us, and brought us to this season. [Cong.: Amen]',
                      'Bendito eres Tú, Señor nuestro Dios, que nos mantuviste con vida y nos hiciste llegar a esta ocasión. [Cong.: Amén]',
                      'Béni sois-Tu, Éternel notre Dieu, qui nous as fait vivre et parvenir à cette saison. [Ass.: Amen]',
                      'Благословен Ты, Господь, Бог наш, даровавший нам жизнь и доведший нас до этого времени. [Общ.: Амен]',
                      'Gepriesen seist Du, Ewiger, unser Gott, der uns am Leben erhalten und diese Zeit erreichen ließ. [Gem.: Amen]',
                      'Bendito sejas Tu, Senhor nosso Deus, que nos mantiveste vivos e nos fizeste chegar a este momento. [Cong.: Amém]'
                    ),
                    compact: true,
                  },
                ]
              : []),
          ],
        },
        {
          id: 'ch_hanerot',
          code: '2',
          titleHebrew: 'הַנֵּרוֹת הַלָּלוּ',
          title: L(
            'HaNerot Hallalu — These Lights Are Sacred',
            'HaNerot Halalu — Estas Luces Son Sagradas',
            'HaNérot Halallou — Ces Lumières Sont Saintes',
            'А-Нерот а-Лалу — Эти свечи святы',
            'HaNerot Hallalu — Diese Lichter sind heilig',
            'HaNerot Halalu — Estas Luzes São Sagradas'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ch_hn',
              hebrew: hanerotHe,
              translations: L(
                'We kindle these lights because of the miracles, wonders, salvations, and victories that You performed for our ancestors in those days, at this season, through Your holy priests. Throughout all eight days of Chanukah, these lights are sacred, and we are not permitted to make ordinary use of them, only to gaze upon them, in order to thank and praise Your great Name for Your miracles, wonders, and salvations.',
                'Encendemos estas luces por los milagros y salvaciones que hiciste a nuestros antepasados por medio de Tus santos sacerdotes. Durante los ocho días de Jánuca estas luces son sagradas; solo podemos contemplarlas para agradecer y alabar Tu gran Nombre.',
                'Nous allumons ces lumières pour les miracles et délivrances accomplis pour nos pères par Tes saints prêtres. Durant les huit jours de Hanoucca, ces lumières sont saintes et nous ne pouvons que les contempler pour louer Ton grand Nom.',
                'Эти свечи мы зажигаем в память о чудесах и спасении, сотворённых для отцов наших через святых коэнов Твоих. Все восемь дней Хануки эти свечи святы, и нам разрешено лишь смотреть на них, чтобы благодарить и славить великое Имя Твоё.',
                'Diese Lichter zünden wir an wegen der Wunder und Rettungen, die Du unseren Vätern durch Deine heiligen Priester erwiesen hast. Alle acht Tage Chanukkas sind diese Lichter heilig; wir dürfen sie nur betrachten, um Deinem großen Namen zu danken.',
                'Acendemos estas luzes pelos milagres e salvações que fizeste a nossos antepassados por meio de Teus santos sacerdotes. Durante os oito dias de Chanucá estas luzes são sagradas; apenas as contemplamos para agradecer e louvar Teu grande Nome.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'ch_maoztzur',
          code: '3',
          titleHebrew: 'מָעוֹז צוּר יְשׁוּעָתִי',
          title: L(
            'Maoz Tzur — Rock of Ages (Opening & Chanukah Stanzas)',
            'Maoz Tzur — Roca de Mi Salvación',
            'Ma’oz Tsour — Rocher de Mon Salut',
            'Маоз Цур — Оплот спасения моего',
            'Maos Zur — Fels meines Heils',
            'Maoz Tzur — Rocha de Minha Salvação'
          ),
          role: 'default',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ch_mt1',
              hebrew:
                'מָעוֹז צוּר יְשׁוּעָתִי, לְךָ נָאֶה לְשַׁבֵּחַ. תִּכּוֹן בֵּית תְּפִלָּתִי, וְשָׁם תּוֹדָה נְזַבֵּחַ. לְעֵת תָּכִין מַטְבֵּחַ מִצָּר הַמְנַבֵּחַ, אָז אֶגְמוֹר בְּשִׁיר מִזְמוֹר חֲנֻכַּת הַמִּזְבֵּחַ.',
              translations: L(
                'O Mighty Rock of my salvation, to praise You is a delight. Restore my House of Prayer, and there we will offer thanksgiving. When You silence the roaring foe, then I shall complete with song and psalm the dedication of the Altar.',
                'Roca fuerte de mi salvación, a Ti es digno alabar. Restaura mi Casa de Oración y allí ofreceremos gratitud; entonces cantaré con salmos la dedicación del Altar.',
                'Rocher puissant de mon salut, il est beau de Te louer. Rétablis ma Maison de prière où nous offrirons l’action de grâce, et je chanterai la dédicace de l’Autel.',
                'Оплот и твердыня спасения моего, Тебя подобает воспевать! Восстанови Дом молитвы моей, и там принесём благодарность, и воспоём в песне освящение Жертвенника.',
                'Fels und Hort meines Heils, Dir gebührt Lobgesang! Errichte wieder mein Gebetshaus, dort wollen wir Dank darbringen und mit Psalmgesang die Weihe des Altars vollenden.',
                'Rocha poderosa da minha salvação, a Ti convém louvar! Restaura a minha Casa de Oração e ali ofereceremos gratidão, cantando a dedicação do Altar.'
              ),
              compact: true,
            },
            {
              id: 'ch_mt5',
              hebrew:
                'יְוָנִים נִקְבְּצוּ עָלַי אֲזַי בִּימֵי חַשְׁמַנִּים, וּפָרְצוּ חוֹמוֹת מִגְדָּלַי וְטִמְּאוּ כָּל הַשְּׁמָנִים. וּמִנּוֹתַר קַנְקַנִּים נַעֲשָׂה נֵס לַשּׁוֹשַׁנִּים, בְּנֵי בִינָה יְמֵי שְׁמוֹנָה קָבְעוּ שִׁיר וּרְנָנִים.',
              translations: L(
                'Greeks gathered against me in the days of the Hasmoneans; they breached the walls of my towers and defiled all the oils. From the remaining flasks a miracle was wrought for the roses (Israel); people of wisdom established eight days for song and jubilation.',
                'Los griegos se alzaron en los días de los asmoneos y profanaron los aceites; de la vasija restante se obró un milagro, y los sabios fijaron ocho días de canto y alegría.',
                'Les Grecs se rassemblèrent au temps des Hasmonéens et souillèrent les huiles ; de la fiole restante un miracle s’accomplit, et les sages instituèrent huit jours de chants et de joie.',
                'Греки восстали во дни Хашмонеев и осквернили все масла; но из оставшегося кувшина свершилось чудо, и мудрецы установили восемь дней песен и ликования.',
                'Griechen sammelten sich in den Tagen der Hasmonäer und verunreinigten alle Öle; doch vom verbliebenen Krug geschah ein Wunder, und Weise setzten acht Tage des Gesangs fest.',
                'Os gregos se reuniram nos dias dos Hasmoneus e profanaram os azeites; do frasco restante operou-se um milagre, e os sábios estabeleceram oito dias de cânticos e alegria.'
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
// 14. SEFIRAT HAOMER (COUNTING THE OMER — DYNAMIC DAYS 1..49)
// ============================================================================
const SEFIROT_LIST = [
  { he: 'חֶסֶד', en: 'Chesed (Loving-kindness)', es: 'Jésed (Bondad)', fr: 'Hessed (Bonté)', ru: 'Хесед (Милосердие)', de: 'Chessed (Güte)', pt: 'Chesed (Bondade)' },
  { he: 'גְּבוּרָה', en: 'Gevurah (Discipline)', es: 'Guevurá (Fuerza)', fr: 'Guévoura (Rigueur)', ru: 'Гвура (Сила)', de: 'Gewura (Stärke)', pt: 'Gevurá (Disciplina)' },
  { he: 'תִּפְאֶרֶת', en: 'Tiferet (Harmony)', es: 'Tiféret (Armonía)', fr: 'Tiféret (Harmonie)', ru: 'Тиферет (Гармония)', de: 'Tiferet (Harmonie)', pt: 'Tiferet (Harmonia)' },
  { he: 'נֶצַח', en: 'Netzach (Endurance)', es: 'Nétzaj (Perseverancia)', fr: 'Nétsah (Endurance)', ru: 'Нецах (Победа)', de: 'Nezach (Ausdauer)', pt: 'Netzach (Perseverança)' },
  { he: 'הוֹד', en: 'Hod (Humility)', es: 'Hod (Humildad)', fr: 'Hod (Humilité)', ru: 'Год (Смирение)', de: 'Hod (Demut)', pt: 'Hod (Humildade)' },
  { he: 'יְסוֹד', en: 'Yesod (Bonding)', es: 'Yesod (Vínculo)', fr: 'Yéssod (Lien)', ru: 'Есод (Основа)', de: 'Jessod (Verbindung)', pt: 'Yesod (Fundamento)' },
  { he: 'מַלְכוּת', en: 'Malchut (Sovereignty)', es: 'Maljut (Realeza)', fr: 'Malkhout (Royauté)', ru: 'Малхут (Царство)', de: 'Malchut (Königtum)', pt: 'Malchut (Realeza)' },
];

const HE_DAY_TEXT: Record<number, string> = {
  1: 'יוֹם אֶחָד',
  2: 'שְׁנֵי יָמִים',
  3: 'שְׁלֹשָׁה יָמִים',
  4: 'אַרְבָּעָה יָמִים',
  5: 'חֲמִשָּׁה יָמִים',
  6: 'שִׁשָּׁה יָמִים',
  7: 'שִׁבְעָה יָמִים',
  8: 'שְׁמוֹנָה יָמִים',
  9: 'תִּשְׁעָה יָמִים',
  10: 'עֲשָׂרָה יָמִים',
  11: 'אַחַד עָשָׂר יוֹם',
  12: 'שְׁנֵים עָשָׂר יוֹם',
  13: 'שְׁלֹשָׁה עָשָׂר יוֹם',
  14: 'אַרְבָּעָה עָשָׂר יוֹם',
  15: 'חֲמִשָּׁה עָשָׂר יוֹם',
  16: 'שִׁשָּׁה עָשָׂר יוֹם',
  17: 'שִׁבְעָה עָשָׂר יוֹם',
  18: 'שְׁמוֹנָה עָשָׂר יוֹם',
  19: 'תִּשְׁעָה עָשָׂר יוֹם',
  20: 'עֶשְׂרִים יוֹם',
  21: 'אֶחָד וְעֶשְׂרִים יוֹם',
  22: 'שְׁנַיִם וְעֶשְׂרִים יוֹם',
  23: 'שְׁלֹשָׁה וְעֶשְׂרִים יוֹם',
  24: 'אַרְבָּעָה וְעֶשְׂרִים יוֹם',
  25: 'חֲמִשָּׁה וְעֶשְׂרִים יוֹם',
  26: 'שִׁשָּׁה וְעֶשְׂרִים יוֹם',
  27: 'שִׁבְעָה וְעֶשְׂרִים יוֹם',
  28: 'שְׁמוֹנָה וְעֶשְׂרִים יוֹם',
  29: 'תִּשְׁעָה וְעֶשְׂרִים יוֹם',
  30: 'שְׁלֹשִׁים יוֹם',
  31: 'אֶחָד וּשְׁלֹשִׁים יוֹם',
  32: 'שְׁנַיִם וּשְׁלֹשִׁים יוֹם',
  33: 'שְׁלֹשָׁה וּשְׁלֹשִׁים יוֹם',
  34: 'אַרְבָּעָה וּשְׁלֹשִׁים יוֹם',
  35: 'חֲמִשָּׁה וּשְׁלֹשִׁים יוֹם',
  36: 'שִׁשָּׁה וּשְׁלֹשִׁים יוֹם',
  37: 'שִׁבְעָה וּשְׁלֹשִׁים יוֹם',
  38: 'שְׁמוֹנָה וּשְׁלֹשִׁים יוֹם',
  39: 'תִּשְׁעָה וּשְׁלֹשִׁים יוֹם',
  40: 'אַרְבָּעִים יוֹם',
  41: 'אֶחָד וְאַרְבָּעִים יוֹם',
  42: 'שְׁנַיִם וְאַרְבָּעִים יוֹם',
  43: 'שְׁלֹשָׁה וְאַרְבָּעִים יוֹם',
  44: 'אַרְבָּעָה וְאַרְבָּעִים יוֹם',
  45: 'חֲמִשָּׁה וְאַרְבָּעִים יוֹם',
  46: 'שִׁשָּׁה וְאַרְבָּעִים יוֹם',
  47: 'שִׁבְעָה וְאַרְבָּעִים יוֹם',
  48: 'שְׁמוֹנָה וְאַרְבָּעִים יוֹם',
  49: 'תִּשְׁעָה וְאַרְבָּעִים יוֹם',
};

const HE_WEEK_TEXT: Record<number, string> = {
  1: 'שָׁבוּעַ אֶחָד',
  2: 'שְׁנֵי שָׁבוּעוֹת',
  3: 'שְׁלֹשָׁה שָׁבוּעוֹת',
  4: 'אַרְבָּעָה שָׁבוּעוֹת',
  5: 'חֲמִשָּׁה שָׁבוּעוֹת',
  6: 'שִׁשָּׁה שָׁבוּעוֹת',
  7: 'שִׁבְעָה שָׁבוּעוֹת',
};

const HE_REM_TEXT: Record<number, string> = {
  1: 'וְיוֹם אֶחָד',
  2: 'וּשְׁנֵי יָמִים',
  3: 'וּשְׁלֹשָׁה יָמִים',
  4: 'וְאַרְבָּעָה יָמִים',
  5: 'וַחֲמִשָּׁה יָמִים',
  6: 'וְשִׁשָּׁה יָמִים',
};

function buildOmerCount(day: number, nusach: Nusach): {
  hebrew: string;
  translations: LocalizedText;
  sefirahHe: string;
  sefirahLoc: LocalizedText;
} {
  const weeks = Math.floor(day / 7);
  const rem = day % 7;
  const prep = nusach === 'edot_hamizrach' || nusach === 'yemenite' ? 'בָּעֹמֶר' : 'לָעֹמֶר';
  const dayHe = HE_DAY_TEXT[day] ?? `${day} יוֹם`;

  let hebrew = `הַיּוֹם ${dayHe}`;
  if (weeks > 0) {
    hebrew += `, שֶׁהֵם ${HE_WEEK_TEXT[weeks]}`;
    if (rem > 0) hebrew += ` ${HE_REM_TEXT[rem]}`;
  }
  hebrew += ` ${prep}.`;

  const weekEn = weeks > 0 ? `, which is ${weeks} week${weeks > 1 ? 's' : ''}${rem > 0 ? ` and ${rem} day${rem > 1 ? 's' : ''}` : ''}` : '';
  const weekEs = weeks > 0 ? `, que son ${weeks} semana${weeks > 1 ? 's' : ''}${rem > 0 ? ` y ${rem} día${rem > 1 ? 's' : ''}` : ''}` : '';
  const weekFr = weeks > 0 ? `, soit ${weeks} semaine${weeks > 1 ? 's' : ''}${rem > 0 ? ` et ${rem} jour${rem > 1 ? 's' : ''}` : ''}` : '';
  const weekRu = weeks > 0 ? `, что составляет ${weeks} нед.${rem > 0 ? ` и ${rem} дн.` : ''}` : '';
  const weekDe = weeks > 0 ? `, das sind ${weeks} Woche${weeks > 1 ? 'n' : ''}${rem > 0 ? ` und ${rem} Tag${rem > 1 ? 'e' : ''}` : ''}` : '';
  const weekPt = weeks > 0 ? `, que são ${weeks} semana${weeks > 1 ? 's' : ''}${rem > 0 ? ` e ${rem} dia${rem > 1 ? 's' : ''}` : ''}` : '';

  const weekIdx = Math.floor((day - 1) / 7);
  const dayInWeekIdx = (day - 1) % 7;
  const inner = SEFIROT_LIST[dayInWeekIdx];
  const outer = SEFIROT_LIST[weekIdx];

  return {
    hebrew,
    translations: L(
      `Today is ${day} day${day > 1 ? 's' : ''}${weekEn} of the Omer.`,
      `Hoy es el día ${day}${weekEs} del Ómer.`,
      `Aujourd’hui est le ${day}e jour${weekFr} de l’Omer.`,
      `Сегодня ${day}-й день${weekRu} Омера.`,
      `Heute ist der ${day}. Tag${weekDe} des Omer.`,
      `Hoje é o ${day}º dia${weekPt} do Ômer.`
    ),
    sefirahHe: `${inner.he} שֶׁבְּ${outer.he}`,
    sefirahLoc: L(
      `${inner.en} within ${outer.en}`,
      `${inner.es} en ${outer.es}`,
      `${inner.fr} dans ${outer.fr}`,
      `${inner.ru} в ${outer.ru}`,
      `${inner.de} in ${outer.de}`,
      `${inner.pt} em ${outer.pt}`
    ),
  };
}

export const SEFIRAT_HAOMER_MODULE: LiturgicalModuleDefinition = {
  id: 'sefirat_haomer',
  category: 'holiday',
  storageKey: 'siddur_press_mod_sefirat_haomer_v1',
  navName: {
    en: 'Sefirat HaOmer',
    es: 'Sefirat HaÓmer',
    fr: 'Séfirat HaOmer',
    ru: 'Сфират а-Омер',
    de: 'Sefirat HaOmer',
    pt: 'Sefirat HaÔmer',
    he: 'ספירת העומר',
  },
  hebrewName: 'סֵדֶר סְפִירַת הָעֹמֶר',
  menuDescription: 'Day 1–49 Omer blessing, exact daily count, Sefirah, Ana B’Koach & 49-day chart',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 9.8,
  defaultBackFontSizePt: 10.4,
  defaultLineHeight: 1.36,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'archival_slate',
  options: [
    {
      key: 'omerDay',
      label: 'Omer Day (1–49)',
      kind: 'number_stepper',
      defaultValue: '1',
      min: 1,
      max: 49,
      unitLabel: 'Day',
      showInToolbar: true,
    },
    {
      key: 'showChart',
      label: 'Show 49-Day Checkoff Grid',
      kind: 'toggle',
      defaultValue: 'true',
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const day = Math.max(1, Math.min(49, Number(options.omerDay) || 1));
    const showChart = options.showChart !== 'false';
    const count = buildOmerCount(day, nusach);

    return {
      titleHebrew: 'סֵדֶר סְפִירַת הָעֹמֶר',
      subtitle: L(
        `Counting of the Omer · Day ${day} of 49`,
        `Cuenta del Ómer · Día ${day} de 49`,
        `Compte de l’Omer · Jour ${day} sur 49`,
        `Счёт Омера · День ${day} из 49`,
        `Omer-Zählen · Tag ${day} von 49`,
        `Contagem do Ômer · Dia ${day} de 49`
      ),
      widget: showChart
        ? {
            kind: 'omer_chart',
            activeIndex: day,
          }
        : undefined,
      sections: [
        {
          id: 'omer_bracha',
          code: '1',
          titleHebrew: 'בִּרְכַּת סְפִירַת הָעֹמֶר וְהַסְּפִירָה',
          title: L(
            'Omer Blessing & Today’s Count',
            'Bendición y Cuenta de Hoy',
            'Bénédiction et Compte du Jour',
            'Благословение и счёт дня',
            'Omer-Segen & heutige Zählung',
            'Bênção e Contagem de Hoje'
          ),
          whenSaidHebrew: 'סוֹפְרִים מְעֻמָּד מִצֵּאת הַכּוֹכָבִים (הַלַּיְלָה) עַד עֲלוֹת הַשַּׁחַר.',
          whenSaid: L(
            'Count while standing after nightfall (if forgotten at night, count during the next day without a blessing).',
            'Se cuenta de pie al anochecer.',
            'On compte debout à la tombée de la nuit.',
            'Считают стоя после выхода звёзд.',
            'Im Stehen nach Einbruch der Dunkelheit zählen.',
            'Conta-se em pé ao anoitecer.'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'om_b',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל סְפִירַת הָעֹמֶר.',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us concerning the counting of the Omer.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos ordenó sobre la cuenta del Ómer.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné le compte de l’Omer.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам о счёте Омера.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns das Omer-Zählen geboten hat.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste sobre a contagem do Ômer.'
              ),
              compact: true,
            },
            {
              id: 'om_count',
              role: 'highlight',
              roleLabelHebrew: `יוֹם ${day} לָעֹמֶר · ${count.sefirahHe}`,
              roleLabel: count.sefirahLoc,
              hebrew: count.hebrew,
              translations: count.translations,
            },
          ],
        },
        {
          id: 'omer_harachaman',
          code: '2',
          titleHebrew: 'הָרַחֲמָן וְאָנָּא בְּכֹחַ',
          title: L(
            'Harachaman & Anna B’Koach',
            'Harajamán y Aná Bejóaj',
            'Harahamane & Anna Békhoah',
            'А-Рахаман и Анна бе-Коах',
            'Harachaman & Anna BeKoach',
            'Harachaman e Ana Bechoach'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'om_har',
              hebrew:
                'הָרַחֲמָן הוּא יַחֲזִיר לָנוּ עֲבוֹדַת בֵּית הַמִּקְדָּשׁ לִמְקוֹמָהּ, בִּמְהֵרָה בְיָמֵינוּ, אָמֵן סֶלָה.',
              translations: L(
                'May the Merciful One restore to us the service of the Holy Temple to its place, speedily in our days. Amen, Selah.',
                'Que el Misericordioso nos devuelva el servicio del Santo Templo prontamente en nuestros días. Amén.',
                'Que le Miséricordieux nous rétablisse le service du Saint Temple bientôt de nos jours. Amen.',
                'Милосердный да возвратит нам служение в Святом Храме вскоре в наши дни. Амен, Села.',
                'Der Barmherzige stelle uns den Dienst des Heiligen Tempels bald in unseren Tagen wieder her. Amen.',
                'Que o Misericordioso nos restaure o serviço do Templo Sagrado em breve em nossos dias. Amém.'
              ),
              compact: true,
            },
            {
              id: 'om_ana',
              hebrew:
                'אָנָּא בְּכֹחַ גְּדֻלַּת יְמִינְךָ תַּתִּיר צְרוּרָה. קַבֵּל רִנַּת עַמְּךָ שַׂגְּבֵנוּ טַהֲרֵנוּ נוֹרָא. נָא גִבּוֹר דּוֹרְשֵׁי יִחוּדְךָ כְּבָבַת שָׁמְרֵם. בָּרְכֵם טַהֲרֵם רַחֲמֵם צִדְקָתְךָ תָּמִיד גָּמְלֵם. חָסִין קָדוֹשׁ בְּרֹב טוּבְךָ נַהֵל עֲדָתֶךָ. יָחִיד גֵּאֶה לְעַמְּךָ פְּנֵה זוֹכְרֵי קְדֻשָּׁתֶךָ. שַׁוְעָתֵנוּ קַבֵּל וּשְׁמַע צַעֲקָתֵנוּ יוֹדֵעַ תַּעֲלֻמוֹת. בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.',
              translations: L(
                'We implore You: by the great power of Your right hand, untie the bundled captivity. Accept Your people’s prayer, strengthen and purify us, O Awesome One. Guard those who seek Your Oneness as the apple of Your eye. Bless them, purify them, and bestow Your righteousness upon them. Mighty Holy One, guide Your congregation in abundant goodness. Turn to Your people who remember Your holiness. Accept our plea and hear our cry, O Knower of mysteries. Blessed be His glorious kingdom forever.',
                'Te rogamos, por la fuerza de Tu diestra, libera a los cautivos. Acepta el clamor de Tu pueblo, fortalécenos y purifícanos. Guarda a quienes buscan Tu unidad; bendícelos y guíalos con Tu bondad. Escucha nuestra súplica, Conocedor de secretos.',
                'Nous T’implorons, par la puissance de Ta droite, délie nos chaînes. Agrée la prière de Ton peuple, purifie-nous. Garde ceux qui proclament Ton unité, bénis-les et guide Ton assemblée dans Ta bonté. Écoute notre cri, Toi qui connais les secrets.',
                'Молим Тебя, великою силой десницы Твоей освободи узников! Прими молитву народа Твоего, очисти нас. Храни ищущих единства Твоего, благослови их и веди общину Твою в доброте Своей. Услышь вопль наш, Знающий сокровенное.',
                'Wir flehen Dich an: Mit der Kraft Deiner Rechten löse die Gefangenen. Nimm das Gebet Deines Volkes an, läutere uns. Behüte jene, die Deine Einheit suchen, segne und leite Deine Gemeinde in Deiner Güte. Erhöre unser Flehen, Kenner der Geheimnisse.',
                'Imploramos-Te: pela força de Tua destra, liberta os cativos. Aceita a prece do Teu povo, fortalece-nos e purifica-nos. Guarda os que buscam Tua unidade, abençoa-os e guia Tua congregação em Tua bondade. Ouve nosso clamor, Conhecedor dos segredos.'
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
// 15. SUKKOT, LULAV & USHPIZIN
// ============================================================================
const USHPIZIN_INFO = [
  { he: 'אַבְרָהָם', en: 'Abraham', es: 'Abraham', fr: 'Abraham', ru: 'Авраама', de: 'Abraham', pt: 'Abraão' },
  { he: 'יִצְחָק', en: 'Isaac', es: 'Isaac', fr: 'Isaac', ru: 'Ицхака', de: 'Isaak', pt: 'Isaque' },
  { he: 'יַעֲקֹב', en: 'Jacob', es: 'Jacob', fr: 'Jacob', ru: 'Яакова', de: 'Jakob', pt: 'Jacó' },
  { he: 'מֹשֶׁה', en: 'Moses', es: 'Moisés', fr: 'Moïse', ru: 'Моше', de: 'Mose', pt: 'Moisés' },
  { he: 'אַהֲרֹן', en: 'Aaron', es: 'Aarón', fr: 'Aaron', ru: 'Аарона', de: 'Aaron', pt: 'Aarão' },
  { he: 'יוֹסֵף', en: 'Joseph', es: 'José', fr: 'Joseph', ru: 'Йосефа', de: 'Josef', pt: 'José' },
  { he: 'דָּוִד', en: 'David', es: 'David', fr: 'David', ru: 'Давида', de: 'David', pt: 'David' },
];

const USHPIZIN_CHABAD_ORDER = [0, 1, 2, 5, 3, 4, 6];

export const SUKKOT_USHPIZIN_MODULE: LiturgicalModuleDefinition = {
  id: 'sukkot_ushpizin',
  category: 'holiday',
  storageKey: 'siddur_press_mod_sukkot_ushpizin_v1',
  navName: {
    en: 'Sukkot, Lulav & Ushpizin',
    es: 'Sucot, Lulav y Ushpizín',
    fr: 'Souccot, Loulav & Ouchpizine',
    ru: 'Суккот, Лулав и Ушпизин',
    de: 'Sukkot, Lulaw & Uschpisin',
    pt: 'Sucot, Lulav e Ushpizin',
    he: 'סוכה, לולב ואושפיזין',
  },
  hebrewName: 'בִּרְכוֹת הַסֻּכָּה, לוּלָב וְאֻשְׁפִּיזִין',
  menuDescription: 'Leishev BaSukkah, Al Netilat Lulav, waving guide & 7-night Ushpizin chart',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.0,
  defaultBackFontSizePt: 10.6,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  options: [
    {
      key: 'sukkotNight',
      label: 'Sukkot Night (Ushpizin)',
      kind: 'number_stepper',
      defaultValue: '1',
      min: 1,
      max: 7,
      unitLabel: 'Night',
      showInToolbar: true,
    },
  ],
  fields: [],
  buildContent: (nusach, options) => {
    const night = Math.max(1, Math.min(7, Number(options.sukkotNight) || 1));
    const guestIdx = nusach === 'chabad_ari' ? USHPIZIN_CHABAD_ORDER[night - 1] : night - 1;
    const guest = USHPIZIN_INFO[guestIdx] ?? USHPIZIN_INFO[0];
    const isFirstDay = night === 1;

    return {
      titleHebrew: 'בִּרְכוֹת הַסֻּכָּה, לוּלָב וְאֻשְׁפִּיזִין',
      subtitle: L(
        `Sukkot Table & Wall Card · Night ${night} Guest: ${guest.en}`,
        `Tarjeta de Sucot · Noche ${night}: ${guest.es}`,
        `Carte de Souccot · Nuit ${night} : ${guest.fr}`,
        `Карта на Суккот · Ночь ${night}: гость ${guest.ru}`,
        `Sukkot-Tafel · Nacht ${night}: Gast ${guest.de}`,
        `Cartão de Sucot · Noite ${night}: ${guest.pt}`
      ),
      widget: {
        kind: 'ushpizin_grid',
        activeIndex: night,
      },
      sections: [
        {
          id: 'sukkah_blessing',
          code: '1',
          titleHebrew: 'בִּרְכַּת לֵישֵׁב בַּסֻּכָּה',
          title: L(
            'Blessing on Dwelling in the Sukkah',
            'Bendición de Habitar en la Sucá',
            'Bénédiction de Demeurer dans la Soucca',
            'Благословение на пребывание в Сукке',
            'Segen für das Wohnen in der Sukka',
            'Bênção ao Habitar na Sucá'
          ),
          whenSaidHebrew:
            nusach === 'chabad_ari'
              ? 'אוֹמְרִים קֹדֶם אֲכִילַת פַּת אוֹ מְזוֹנוֹת (בְּקִדּוּשׁ לֵיל א׳ לְאַחַר הַקִּדּוּשׁ וְקֹדֶם שֶׁהֶחֱיָנוּ).'
              : 'אוֹמְרִים בְּעֵת אֲכִילַת סְעוּדָה בַּסֻּכָּה (וּבְקִדּוּשׁ שֶׁל יוֹם טוֹב).',
          whenSaid: L(
            'Recited when eating a meal of bread or grains in the Sukkah (and during Yom Tov Kiddush).',
            'Se recita al comer pan o cereales en la Sucá y durante el Kidush.',
            'Récitée lors d’un repas de pain ou céréales dans la Soucca.',
            'Произносят перед трапезой с хлебом или выпечкой в Сукке.',
            'Wird bei einer Mahlzeit mit Brot oder Gebäck in der Sukka gesprochen.',
            'Recitada ao fazer uma refeição de pão ou cereais na Sucá.'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sk_leishev',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לֵישֵׁב בַּסֻּכָּה.',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us to dwell in the Sukkah.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos ordenó habitar en la Sucá.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné de demeurer dans la Soucca.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам пребывать в Сукке.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geboten hat, in der Sukka zu wohnen.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste habitar na Sucá.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'lulav_blessing',
          code: '2',
          titleHebrew: 'בִּרְכַּת נְטִילַת לוּלָב (אַרְבָּעָה מִינִים)',
          title: L(
            'Blessing on the Lulav & Etrog (Four Species)',
            'Bendición del Lulav y Etrog (Cuatro Especies)',
            'Bénédiction du Loulav et Étrog (Quatre Espèces)',
            'Благословение на Лулав и Этрог (Четыре вида)',
            'Segen über Lulaw & Etrog (Vier Arten)',
            'Bênção do Lulav e Etrog (Quatro Espécies)'
          ),
          whenSaidHebrew:
            'אוֹחֲזִים אֶת הַלּוּלָב בְּיָמִין (שִׁדְרָתוֹ מוּל פָּנָיו) וְאֶת הָאֶתְרוֹג בִּשְׂמֹאל (הָפוּךְ עַד אַחַר הַבְּרָכָה), מְבָרְכִים, מַהְפְּכִים הָאֶתְרוֹג וּמְנַעְנְעִים לְשֵׁשׁ רוּחוֹת.',
          whenSaid: L(
            'Hold the Lulav in the right hand (spine facing you) and Etrog in the left (inverted until after the blessing), recite, turn the Etrog upright, and wave in all 6 directions.',
            'Sostenga el Lulav en la derecha y el Etrog invertido en la izquierda; tras la bendición gire el Etrog y agite en las 6 direcciones.',
            'Tenez le Loulav à droite et l’Étrog inversé à gauche ; après la bénédiction retournez l’Étrog et agitez dans les 6 directions.',
            'Держите лулав в правой руке, этрог (перевёрнутым) — в левой; после благословения переверните этрог и совершите потряхивания в 6 сторон.',
            'Lulaw rechts, Etrog umgekehrt links halten; nach dem Segen Etrog umdrehen und in alle 6 Richtungen schütteln.',
            'Segure o Lulav na mão direita e o Etrog invertido na esquerda; após a bênção vire o Etrog e agite nas 6 direções.'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sk_lulav',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל נְטִילַת לוּלָב.',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us concerning the taking of the Lulav.',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos ordenó sobre la toma del Lulav.',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné la prise du Loulav.',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам о вознесении лулава.',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns das Nehmen des Lulaw geboten hat.',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste sobre a tomada do Lulav.'
              ),
              compact: true,
            },
            ...(isFirstDay
              ? [
                  {
                    id: 'sk_shehech',
                    role: 'highlight' as const,
                    roleLabelHebrew: 'בַּיּוֹם הָרִאשׁוֹן (שֶׁהֶחֱיָנוּ):',
                    roleLabel: L('First Time Taking Lulav:', 'Primera vez:', 'Première fois :', 'В первый день:', 'Am ersten Tag:', 'No primeiro dia:'),
                    hebrew:
                      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
                    translations: L(
                      'Blessed are You, Lord our God, King of the universe, Who has kept us alive, sustained us, and brought us to this season.',
                      'Bendito eres Tú, Señor nuestro Dios, que nos mantuviste con vida y nos hiciste llegar a esta ocasión.',
                      'Béni sois-Tu, Éternel notre Dieu, qui nous as fait vivre et parvenir à cette saison.',
                      'Благословен Ты, Господь, Бог наш, даровавший нам жизнь и доведший нас до этого времени.',
                      'Gepriesen seist Du, Ewiger, unser Gott, der uns am Leben erhalten und diese Zeit erreichen ließ.',
                      'Bendito sejas Tu, Senhor nosso Deus, que nos mantiveste vivos e nos fizeste chegar a este momento.'
                    ),
                    compact: true,
                  },
                ]
              : []),
          ],
        },
        {
          id: 'ushpizin_invite',
          code: '3',
          titleHebrew: `הַזְמָנַת הָאֻשְׁפִּיזִין — לֵיל ${night}: ${guest.he}`,
          title: L(
            `Ushpizin Invitation · Night ${night}: ${guest.en}`,
            `Invitación Ushpizín · Noche ${night}: ${guest.es}`,
            `Invitation Ouchpizine · Nuit ${night} : ${guest.fr}`,
            `Приглашение Ушпизин · Ночь ${night}: ${guest.ru}`,
            `Uschpisin-Einladung · Nacht ${night}: ${guest.de}`,
            `Convite Ushpizin · Noite ${night}: ${guest.pt}`
          ),
          role: 'highlight',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sk_ushp',
              hebrew: `תִּיבוּ תִּיבוּ אֻשְׁפִּיזִין עִלָּאִין, תִּיבוּ תִּיבוּ אֻשְׁפִּיזֵי מְהֵימְנוּתָא. בְּבַקָּשָׁה מִמְּךָ ${guest.he} אֻשְׁפִּיזִי עִלָּאָה, שֶׁיֵּשְׁבוּ כָּל אֻשְׁפִּיזֵי עִלָּאֵי עִמִּי וְעִמָּךְ בְּצֵל הָאֱמוּנָה. זַכָּאָה חוּלָקְהוֹן דְּיִשְׂרָאֵל, דִּכְתִיב: כִּי חֵלֶק יְיָ עַמּוֹ, יַעֲקֹב חֶבֶל נַחֲלָתוֹ.`,
              translit: {
                sephardi: `Tivu tivu ushpizin ila'in, tivu tivu ushpizei meheimnuta. B'vakashah mimcha ${guest.en} ushpizi ila'ah, sheyeshvu kol ushpizei ila'ei imi v'imach b'tzel ha'emunah. Zaka'ah chulakhon d'Yisrael, dichtiv: Ki cheilek Adonai amo, Ya'akov chevel nachalato.`,
                ashkenazi: `Tivu tivu ushpizin ilo'in, tivu tivu ushpizei meheimnuso. B'vokoshoh mimcho ${guest.en} ushpizi ilo'oh, sheyeshvu kol ushpizei ilo'ei imi v'imoch b'tzeil ho'emunoh. Zako'oh chulakhon d'Yisroel, dichtiv: Ki cheilek Adonoy amo, Ya'akov chevel nachaloso.`,
                cyrillic: `Тиву тиву ушпизин илаин, тиву тиву ушпизей мегеймнута. Бевакаша мимха ${guest.ru} ушпизи илаа, шеешву коль ушпизей илаэй ими ве-имах бецель а-эмуна. Закаа хулахон дэ-Исраэль.`,
              },
              translations: L(
                `Be seated, be seated, exalted guests; be seated, guests of faith! I invite you, ${guest.en}, my exalted guest of tonight, and may all the exalted guests sit with you and with me in the shade of faith. Fortunate is the portion of Israel, as it is written: "For the Lord’s portion is His people; Jacob is the lot of His inheritance."`,
                `Sentaos, huéspedes celestiales de la fe. Te invito, ${guest.es}, mi huésped exaltado de esta noche, junto con todos los huéspedes celestiales, a sentarte conmigo a la sombra de la fe.`,
                `Asseyez-vous, hôtes célestes de la foi ! Je t’invite, ${guest.fr}, mon hôte illustre de ce soir, ainsi que tous les hôtes célestes, à siéger avec moi à l’ombre de la foi.`,
                `Садитесь, возвышенные небесные гости веры! Приглашаю тебя, ${guest.ru}, возвышенный гость этой ночи, и всех небесных гостей разделить со мною трапезу под сенью веры.`,
                `Nehmt Platz, erhabene Gäste des Glaubens! Ich lade dich ein, ${guest.de}, mein erhabener Gast dieser Nacht, mit allen himmlischen Gästen im Schatten des Glaubens zu sitzen.`,
                `Assentai-vos, hóspedes celestiais da fé! Convido-te, ${guest.pt}, meu ilustre hóspede desta noite, e todos os hóspedes celestiais, a sentarem-se comigo à sombra da fé.`
              ),
              compact: true,
            },
          ],
        },
      ],
    };
  },
};

export const HOLIDAY_MODULES: LiturgicalModuleDefinition[] = [
  CHANUKAH_MODULE,
  SEFIRAT_HAOMER_MODULE,
  SUKKOT_USHPIZIN_MODULE,
];
