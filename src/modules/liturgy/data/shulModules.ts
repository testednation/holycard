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
// 5. YIZKOR & EL MALEI RACHAMIM
// ============================================================================
export const YIZKOR_MODULE: LiturgicalModuleDefinition = {
  id: 'yizkor',
  category: 'shul',
  storageKey: 'siddur_press_mod_yizkor_v1',
  navName: {
    en: 'Yizkor & El Malei',
    es: 'Yizkor y El Malé',
    fr: 'Yizkor & El Malé',
    ru: 'Изкор и Эль Мале',
    de: 'Jiskor & El Male',
    pt: 'Yizkor e El Malei',
    he: 'יזכור ואל מלא רחמים',
  },
  hebrewName: 'סֵדֶר יִזְכֹּר וְאֵל מָלֵא רַחֲמִים',
  menuDescription: 'Customizable memorial prayers for parents, relatives & martyrs',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 9.8,
  defaultBackFontSizePt: 10.4,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'archival_slate',
  options: [
    {
      key: 'memorialScope',
      label: 'Memorial Edition',
      kind: 'segmented',
      defaultValue: 'complete',
      showInToolbar: true,
      choices: [
        { value: 'complete', label: 'Complete Yizkor' },
        { value: 'father_only', label: 'For Father' },
        { value: 'mother_only', label: 'For Mother' },
      ],
    },
  ],
  fields: [
    {
      key: 'fatherName',
      label: 'Father’s Hebrew Name (e.g. אברהם בן יצחק)',
      placeholder: 'פְּלוֹנִי בֶּן פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'motherName',
      label: 'Mother’s Hebrew Name (e.g. שרה בת רבקה)',
      placeholder: 'פְּלוֹנִית בַּת פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'relativeName',
      label: 'Other Relative’s Name (optional)',
      placeholder: 'פְּלוֹנִי בֶּן פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
  ],
  buildContent: (nusach, options, fields) => {
    const scope = options.memorialScope ?? 'complete';
    const father = fields.fatherName?.trim() || 'פְּלוֹנִי בֶּן פְּלוֹנִי';
    const mother = fields.motherName?.trim() || 'פְּלוֹנִית בַּת פְּלוֹנִי';
    const relative = fields.relativeName?.trim() || 'פְּלוֹנִי בֶּן פְּלוֹנִי';
    const isEdot = nusach === 'edot_hamizrach' || nusach === 'yemenite';

    const sections = [];

    if (scope === 'complete' || scope === 'father_only') {
      sections.push({
        id: 'yizkor_father',
        code: 'A',
        titleHebrew: 'יִזְכֹּר לְאָב',
        title: L(
          'Yizkor in Memory of a Father',
          'Yizkor en Memoria de un Padre',
          'Yizkor à la Mémoire d’un Père',
          'Изкор в память об отце',
          'Jiskor zum Gedenken an einen Vater',
          'Yizkor em Memória de um Pai'
        ),
        whenSaidHebrew: 'נֶאֱמָר בְּיוֹם כִּפּוּר, שְׁמִינִי עֲצֶרֶת, שְׁבִיעִי/אַחֲרוֹן שֶׁל פֶּסַח וְשָׁבוּעוֹת.',
        whenSaid: L(
          'Recited on Yom Kippur, Shemini Atzeret, the final day of Pesach, and Shavuot.',
          'Se recita en Yom Kipur, Sheminí Atzeret, último día de Pésaj y Shavuot.',
          'Récité à Yom Kippour, Chemini Atséret, dernier jour de Pessah et Chavouot.',
          'Читают в Йом-Кипур, Шмини Ацерет, последний день Песаха и Шавуот.',
          'Wird an Jom Kippur, Schemini Azeret, dem letzten Tag von Pessach und Schawuot gesprochen.',
          'Recitado em Yom Kipur, Shemini Atzeret, último dia de Pessach e Shavuot.'
        ),
        role: 'leader' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'yz_f1',
            hebrew: `יִזְכֹּר אֱלֹהִים נִשְׁמַת אָבִי מוֹרִי (${father}) שֶׁהָלַךְ לְעוֹלָמוֹ, בַּעֲבוּר שֶׁאֲנִי נוֹדֵר צְדָקָה בְּעַד הַזְכָּרַת נִשְׁמָתוֹ. בִּשְׂכַר זֶה תְּהֵא נַפְשׁוֹ צְרוּרָה בִּצְרוֹר הַחַיִּים עִם נִשְׁמוֹת אַבְרָהָם יִצְחָק וְיַעֲקֹב, שָׂרָה רִבְקָה רָחֵל וְלֵאָה, וְעִם שְׁאָר צַדִּיקִים וְצִדְקָנִיּוֹת שֶׁבְּגַן עֵדֶן, וְנֹאמַר אָמֵן.`,
            translations: L(
              'May God remember the soul of my father, my teacher, who has gone to his eternal rest, because I pledge charity on behalf of the remembrance of his soul. In reward for this, may his soul be bound in the bond of eternal life together with the souls of Abraham, Isaac, and Jacob, Sarah, Rebecca, Rachel, and Leah, and all the righteous in the Garden of Eden. And let us say: Amen.',
              'Recuerde Dios el alma de mi padre y maestro, quien partió a su eternidad, por cuanto prometo caridad en memoria de su alma. Sea su alma ligada en el vínculo de la vida eterna junto a nuestros patriarcas, matriarcas y todos los justos en el Jardín del Edén. Amén.',
              'Que Dieu se souvienne de l’âme de mon père et maître, parti vers son éternité, car je fais vœu de charité pour le souvenir de son âme. Que son âme soit liée au faisceau de la vie éternelle avec nos patriarches, matriarches et tous les justes au Jardin d’Éden. Amen.',
              'Да помянет Бог душу отца моего, наставника моего, ушедшего в вечность, за то, что я даю обет пожертвовать на благотворительность в память о его душе. Да будет душа его вплетена в узел вечной жизни вместе с праотцами, праматерями и всеми праведниками в Ган-Эдене. Амен.',
              'Gedenke Gott der Seele meines Vaters und Lehrers, der in seine Ewigkeit eingegangen ist, da ich Wohltätigkeit zu seinem Andenken gelobe. Möge seine Seele eingebunden sein in den Bund des ewigen Lebens mit den Erzvätern, Erzmüttern und allen Gerechten im Garten Eden. Amen.',
              'Lembre-Se Deus da alma de meu pai e mestre, que partiu para a eternidade, pois prometo caridade em memória de sua alma. Que sua alma esteja ligada no vínculo da vida eterna com os patriarcas, matriarcas e todos os justos no Jardim do Éden. Amém.'
            ),
          },
        ],
      });
    }

    if (scope === 'complete' || scope === 'mother_only') {
      sections.push({
        id: 'yizkor_mother',
        code: 'B',
        titleHebrew: 'יִזְכֹּר לְאֵם',
        title: L(
          'Yizkor in Memory of a Mother',
          'Yizkor en Memoria de una Madre',
          'Yizkor à la Mémoire d’une Mère',
          'Изкор в память о матери',
          'Jiskor zum Gedenken an eine Mutter',
          'Yizkor em Memória de uma Mãe'
        ),
        role: 'highlight' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'yz_m1',
            hebrew: `יִזְכֹּר אֱלֹהִים נִשְׁמַת אִמִּי מוֹרָתִי (${mother}) שֶׁהָלְכָה לְעוֹלָמָהּ, בַּעֲבוּר שֶׁאֲנִי נוֹדֵר צְדָקָה בְּעַד הַזְכָּרַת נִשְׁמָתָהּ. בִּשְׂכַר זֶה תְּהֵא נַפְשָׁהּ צְרוּרָה בִּצְרוֹר הַחַיִּים עִם נִשְׁמוֹת אַבְרָהָם יִצְחָק וְיַעֲקֹב, שָׂרָה רִבְקָה רָחֵל וְלֵאָה, וְעִם שְׁאָר צַדִּיקִים וְצִדְקָנִיּוֹת שֶׁבְּגַן עֵדֶן, וְנֹאמַר אָמֵן.`,
            translations: L(
              'May God remember the soul of my mother, my teacher, who has gone to her eternal rest, because I pledge charity on behalf of the remembrance of her soul. In reward for this, may her soul be bound in the bond of eternal life together with the souls of Abraham, Isaac, and Jacob, Sarah, Rebecca, Rachel, and Leah, and all the righteous in the Garden of Eden. And let us say: Amen.',
              'Recuerde Dios el alma de mi madre y maestra, quien partió a su eternidad, por cuanto prometo caridad en memoria de su alma. Sea su alma ligada en el vínculo de la vida eterna junto a nuestros patriarcas, matriarcas y todos los justos en el Jardín del Edén. Amén.',
              'Que Dieu se souvienne de l’âme de ma mère et maîtresse, partie vers son éternité, car je fais vœu de charité pour le souvenir de son âme. Que son âme soit liée au faisceau de la vie éternelle avec nos patriarches, matriarches et tous les justes au Jardin d’Éden. Amen.',
              'Да помянет Бог душу матери моей, наставницы моей, ушедшей в вечность, за то, что я даю обет пожертвовать на благотворительность в память о её душе. Да будет душа её вплетена в узел вечной жизни вместе с праотцами, праматерями и всеми праведниками в Ган-Эдене. Амен.',
              'Gedenke Gott der Seele meiner Mutter und Lehrerin, die in ihre Ewigkeit eingegangen ist, da ich Wohltätigkeit zu ihrem Andenken gelobe. Möge ihre Seele eingebunden sein in den Bund des ewigen Lebens mit den Erzvätern, Erzmüttern und allen Gerechten im Garten Eden. Amen.',
              'Lembre-Se Deus da alma de minha mãe e mestra, que partiu para a eternidade, pois prometo caridade em memória de sua alma. Que sua alma esteja ligada no vínculo da vida eterna com os patriarcas, matriarcas e todos os justos no Jardim do Éden. Amém.'
            ),
          },
        ],
      });
    }

    if (scope === 'complete') {
      sections.push({
        id: 'yizkor_relatives',
        code: 'C',
        titleHebrew: 'יִזְכֹּר לִקְרוֹבִים וְלִקְדוֹשִׁים',
        title: L(
          'Yizkor for Relatives & Martyrs',
          'Yizkor por Familiares y Mártires',
          'Yizkor pour Proches et Martyrs',
          'Изкор за родных и мучеников',
          'Jiskor für Angehörige & Märtyrer',
          'Yizkor por Familiares e Mártires'
        ),
        role: 'default' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'yz_rel',
            hebrew: `יִזְכֹּר אֱלֹהִים נִשְׁמוֹת כָּל קְרוֹבַי וּקְרוֹבוֹתַי (${relative}), הֵן מִצַּד אָבִי הֵן מִצַּד אִמִּי, וְנִשְׁמוֹת כָּל קְדוֹשֵׁי יִשְׂרָאֵל שֶׁמָּסְרוּ נַפְשָׁם עַל קִדּוּשׁ הַשֵּׁם, בַּעֲבוּר שֶׁאֲנִי נוֹדֵר צְדָקָה בְּעַד הַזְכָּרַת נִשְׁמוֹתֵיהֶם. בִּשְׂכַר זֶה תִּהְיֶינָה נַפְשׁוֹתֵיהֶם צְרוּרוֹת בִּצְרוֹר הַחַיִּים, וְנֹאמַר אָמֵן.`,
            translations: L(
              'May God remember the souls of all my departed relatives on both my father’s and mother’s side, and the souls of all holy martyrs of Israel who gave their lives for the sanctification of God’s Name, because I pledge charity in their memory. May their souls be bound in the bond of eternal life. Amen.',
              'Recuerde Dios las almas de todos mis familiares fallecidos y de todos los santos mártires de Israel, por cuanto prometo caridad en su memoria. Sean sus almas ligadas en el vínculo de la vida eterna. Amén.',
              'Que Dieu se souvienne des âmes de tous mes proches disparus et de tous les saints martyrs d’Israël, car je fais vœu de charité en leur mémoire. Que leurs âmes soient liées au faisceau de la vie éternelle. Amen.',
              'Да помянет Бог души всех моих ушедших родных и всех святых мучеников Израиля, отдавших жизнь за освящение Имени Всевышнего. Да будут души их вплетены в узел вечной жизни. Амен.',
              'Gedenke Gott der Seelen aller meiner verstorbenen Angehörigen und aller heiligen Märtyrer Israels. Mögen ihre Seelen eingebunden sein in den Bund des ewigen Lebens. Amen.',
              'Lembre-Se Deus das almas de todos os meus familiares falecidos e de todos os santos mártires de Israel, pois prometo caridade em sua memória. Que suas almas estejam ligadas no vínculo da vida eterna. Amém.'
            ),
            compact: true,
          },
        ],
      });
    }

    sections.push({
      id: 'el_malei',
      code: 'D',
      titleHebrew: isEdot ? 'הַשְׁכָּבָה (מְנוּחָה נְכוֹנָה)' : 'אֵל מָלֵא רַחֲמִים',
      title: L(
        isEdot ? 'Hashkavah (Sephardi Memorial Prayer)' : 'El Malei Rachamim — God Full of Compassion',
        isEdot ? 'Hashkabá (Oración Conmemorativa)' : 'El Malé Rajamim — Dios Lleno de Compasión',
        isEdot ? 'Hachkava (Prière du Souvenir)' : 'El Malé Rahamim — Dieu Plein de Miséricorde',
        isEdot ? 'Ашкава (Поминальная молитва)' : 'Эль Мале Рахамим — Бог, полный милосердия',
        isEdot ? 'Haschkawa (Gedenkgebet)' : 'El Male Rachamim — Gott voller Erbarmen',
        isEdot ? 'Hashcavá (Oração Memorial)' : 'El Malei Rachamim — Deus Cheio de Compaixão'
      ),
      role: 'blessing' as const,
      defaultEnabled: true,
      defaultPage: 1 as const,
      paragraphs: [
        {
          id: 'yz_elmalei',
          hebrew: isEdot
            ? `מְנוּחָה נְכוֹנָה בִּישִׁיבָה שֶׁל מַעְלָה, בְּמַעֲלַת קְדוֹשִׁים וּטְהוֹרִים כְּזֹהַר הָרָקִיעַ מַזְהִירִים, תְּהֵא מְנָתוֹ וּמְנוּחָתוֹ שֶׁל (${father}). רוּחַ יְיָ תְּנִיחֶנּוּ בְּגַן עֵדֶן, וְיָנוּחַ בְּשָׁלוֹם עַל מִשְׁכָּבוֹ, וְנֹאמַר אָמֵן.`
            : `אֵל מָלֵא רַחֲמִים שׁוֹכֵן בַּמְּרוֹמִים, הַמְצֵא מְנוּחָה נְכוֹנָה עַל כַּנְפֵי הַשְּׁכִינָה, בְּמַעֲלוֹת קְדוֹשִׁים וּטְהוֹרִים כְּזֹהַר הָרָקִיעַ מַזְהִירִים, אֶת נִשְׁמַת (${scope === 'mother_only' ? mother : father}) שֶׁהָלַךְ לְעוֹלָמוֹ, בְּגַן עֵדֶן תְּהֵא מְנוּחָתוֹ. לָכֵן בַּעַל הָרַחֲמִים יַסְתִּירֵהוּ בְּסֵתֶר כְּנָפָיו לְעוֹלָמִים, וְיִצְרוֹר בִּצְרוֹר הַחַיִּים אֶת נִשְׁמָתוֹ, יְיָ הוּא נַחֲלָתוֹ, וְיָנוּחַ בְּשָׁלוֹם עַל מִשְׁכָּבוֹ, וְנֹאמַר אָמֵן.`,
          translations: L(
            'O God, full of compassion, Who dwells on high, grant true rest upon the wings of the Divine Presence, in the exalted spheres of the holy and pure who shine as the brilliance of the firmament, to the departed soul. May the Master of Compassion shelter them forever under the cover of His wings and bind their soul in the bond of eternal life. The Lord is their heritage; may they rest in peace upon their resting place. And let us say: Amen.',
            'Oh Dios lleno de compasión que moras en las alturas, concede verdadero descanso bajo las alas de la Presencia Divina, entre los santos y puros que brillan como el esplendor del firmamento. Que el Señor de la Misericordia proteja su alma eternamente y descanse en paz. Amén.',
            'Ô Dieu plein de miséricorde qui résides dans les hauteurs, accorde le véritable repos sous les ailes de la Présence Divine, parmi les saints et les purs qui brillent comme l’éclat du firmament. Que le Maître de Compassion abrite son âme à jamais et qu’elle repose en paix. Amen.',
            'Боже, полный милосердия, обитающий в высотах, даруй истинный покой под сенью Шхины, в обители святых и чистых, сияющих подобно блеску небосвода. Да укроет Владыка милосердия душу усопшего под сенью крыл Своих навеки, и да покоится она с миром. Амен.',
            'Gott voller Erbarmen, der in den Höhen thront, gewähre wahre Ruhe unter den Flügeln der Göttlichen Gegenwart bei den Heiligen und Reinen, die wie der Glanz des Firmaments leuchten. Möge der Herr des Erbarmens diese Seele ewig bergen und sie in Frieden ruhen lassen. Amen.',
            'Ó Deus cheio de compaixão que habitas nas alturas, concede verdadeiro descanso sob as asas da Presença Divina, entre os santos e puros que brilham como o esplendor do firmamento. Que o Mestre da Misericórdia abrigue sua alma eternamente e que descanse em paz. Amém.'
          ),
        },
      ],
    });

    return {
      titleHebrew: 'סֵדֶר יִזְכֹּר וְאֵל מָלֵא רַחֲמִים',
      subtitle: L(
        'Yizkor Memorial & El Malei Rachamim',
        'Servicio Memorial de Yizkor y El Malé Rajamim',
        'Office du Souvenir Yizkor & El Malé Rahamim',
        'Поминальная молитва Изкор и Эль Мале Рахамим',
        'Jiskor-Gedenkgebet & El Male Rachamim',
        'Oração Memorial de Yizkor e El Malei Rachamim'
      ),
      sections,
    };
  },
};

// ============================================================================
// 6. BIRKAT KOHANIM (PRIESTLY BLESSING)
// ============================================================================
export const BIRKAT_KOHANIM_MODULE: LiturgicalModuleDefinition = {
  id: 'birkat_kohanim',
  category: 'shul',
  storageKey: 'siddur_press_mod_birkat_kohanim_v1',
  navName: {
    en: 'Birkat Kohanim',
    es: 'Birkat Kohanim (Sacerdotes)',
    fr: 'Birkat Kohanim (Prêtres)',
    ru: 'Биркат Коаним',
    de: 'Birkat Kohanim (Priestersegen)',
    pt: 'Birkat Kohanim (Sacerdotes)',
    he: 'ברכת כהנים',
  },
  hebrewName: 'בִּרְכַּת כֹּהֲנִים — נְשִׂיאַת כַּפַּיִם',
  menuDescription: 'Color-coded Chazzan, Kohanim & Congregation Priestly Blessing card',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.2,
  defaultBackFontSizePt: 10.8,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  roleLegend: [
    {
      role: 'leader',
      labelHebrew: 'חַזָּן',
      label: L('Chazzan (Calls words)', 'Jazán', 'Hazan', 'Хазан', 'Vorbeter', 'Chazan'),
    },
    {
      role: 'kohanim',
      labelHebrew: 'כֹּהֲנִים',
      label: L('Kohanim (Bless)', 'Kohanim', 'Kohanim', 'Коэны', 'Kohanim', 'Kohanim'),
    },
    {
      role: 'congregation',
      labelHebrew: 'קָהָל',
      label: L('Congregation', 'Congregación', 'Assemblée', 'Община', 'Gemeinde', 'Congregação'),
    },
  ],
  options: [],
  fields: [],
  buildContent: () => ({
    titleHebrew: 'סֵדֶר בִּרְכַּת כֹּהֲנִים',
    subtitle: L(
      'Color-Coded Priestly Blessing Guide (Nesi’at Kapayim)',
      'Guía de la Bendición Sacerdotal con Código de Colores',
      'Guide de la Bénédiction Sacerdotale (Code Couleur)',
      'Благословение коэнов с цветовой разметкой ролей',
      'Farbcodierter Priestersegen-Leitfaden',
      'Guia da Bênção Sacerdotal com Código de Cores'
    ),
    sections: [
      {
        id: 'bk_prep',
        code: '1',
        titleHebrew: 'בִּרְכַּת הַכֹּהֲנִים קֹדֶם הַבְּרָכָה',
        title: L(
          'Kohanim Opening Blessing',
          'Bendición Inicial de los Kohanim',
          'Bénédiction Initiale des Kohanim',
          'Вступительное благословение коэнов',
          'Einleitungssegen der Kohanim',
          'Bênção Inicial dos Kohanim'
        ),
        whenSaidHebrew: 'לְאַחַר שֶׁהַחַזָּן מַכְרִיז ״כֹּהֲנִים!״ — הַכֹּהֲנִים פּוֹנִים לַקָּהָל וּמְבָרְכִים:',
        whenSaid: L(
          'After the Chazzan calls "Kohanim!", the Kohanim turn to face the congregation, raise their hands, and recite:',
          'Después de que el Jazán llama "¡Kohanim!", los Kohanim se vuelven hacia la congregación y recitan:',
          'Après que le Hazan appelle « Kohanim ! », les Kohanim se tournent vers l’assemblée et récitent :',
          'После возгласа хазана «Коаним!» коэны поворачиваются к общине, поднимают руки и произносят:',
          'Nachdem der Vorbeter „Kohanim!“ ruft, wenden sich die Kohanim zur Gemeinde und sprechen:',
          'Após o Chazan chamar "Kohanim!", os Kohanim voltam-se para a congregação e recitam:'
        ),
        role: 'kohanim',
        defaultEnabled: true,
        defaultPage: 1,
        paragraphs: [
          {
            id: 'bk_call',
            role: 'leader',
            roleLabelHebrew: 'חַזָּן (קֹדֶם שֶׁפּוֹנִים):',
            roleLabel: L('Chazzan calls out:', 'El Jazán llama:', 'Le Hazan appelle :', 'Хазан возглашает:', 'Vorbeter ruft:', 'Chazan chama:'),
            hebrew: '[חַזָּן:] כֹּהֲנִים! [קָהָל:] עַם קְדוֹשֶׁךָ כָּאָמוּר.',
            translations: L(
              'Chazzan: "Kohanim!" — Congregation: "Your holy people, as it is said."',
              'Jazán: "¡Kohanim!" — Congregación: "Tu pueblo santo, como está dicho."',
              'Hazan : « Kohanim ! » — Assemblée : « Ton peuple saint, comme il est dit. »',
              'Хазан: «Коаним!» — Община: «Святой народ Твой, как сказано».',
              'Vorbeter: „Kohanim!“ — Gemeinde: „Dein heiliges Volk, wie es heißt.“',
              'Chazan: "Kohanim!" — Congregação: "Teu povo santo, como está dito."'
            ),
            compact: true,
          },
          {
            id: 'bk_aharon',
            role: 'kohanim',
            roleLabelHebrew: 'כֹּהֲנִים:',
            roleLabel: L('Kohanim recite:', 'Los Kohanim recitan:', 'Les Kohanim récitent :', 'Коэны произносят:', 'Kohanim sprechen:', 'Kohanim recitam:'),
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בִּקְדֻשָּׁתוֹ שֶׁל אַהֲרֹן, וְצִוָּנוּ לְבָרֵךְ אֶת עַמּוֹ יִשְׂרָאֵל בְּאַהֲבָה. [קָהָל: אָמֵן]',
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who has sanctified us with the sanctity of Aaron and commanded us to bless His people Israel with love. [Cong.: Amen]',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con la santidad de Aarón y nos ordenó bendecir a Su pueblo Israel con amor. [Cong.: Amén]',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as sanctifiés par la sainteté d’Aaron et nous as ordonné de bénir Ton peuple Israël avec amour. [Ass.: Amen]',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, освятивший нас святостью Аарона и повелевший нам благословлять народ Его Израиль с любовью. [Общ.: Амен]',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns mit der Heiligkeit Aarons geheiligt und uns geboten hat, Sein Volk Israel in Liebe zu segnen. [Gem.: Amen]',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos santificaste com a santidade de Aarão e nos ordenaste abençoar Teu povo Israel com amor. [Cong.: Amém]'
            ),
          },
        ],
      },
      {
        id: 'bk_verses',
        code: '2',
        titleHebrew: 'שְׁלֹשֶׁת פְּסוּקֵי בִּרְכַּת כֹּהֲנִים',
        title: L(
          'The Three Verses of the Priestly Blessing',
          'Los Tres Versículos de la Bendición Sacerdotal',
          'Les Trois Versets de la Bénédiction Sacerdotale',
          'Три стиха благословения коэнов',
          'Die drei Verse des Priestersegens',
          'Os Três Versículos da Bênção Sacerdotal'
        ),
        whenSaidHebrew: 'הַחַזָּן מַקְרִיא כָּל מִלָּה וְהַכֹּהֲנִים חוֹזְרִים אַחֲרָיו. הַקָּהָל עוֹנֶה ״אָמֵן״ בְּסוֹף כָּל פָּסוּק.',
        whenSaid: L(
          'The Chazzan prompts each word and the Kohanim repeat it aloud; the Congregation responds "Amen" after each verse.',
          'El Jazán pronuncia cada palabra y los Kohanim repiten; la congregación responde "Amén" al final de cada versículo.',
          'Le Hazan dicte chaque mot et les Kohanim répètent ; l’assemblée répond « Amen » à la fin de chaque verset.',
          'Хазан произносит каждое слово, а коэны повторяют вслух; община отвечает «Амен» в конце каждого стиха.',
          'Der Vorbeter spricht jedes Wort vor, die Kohanim wiederholen es; die Gemeinde antwortet nach jedem Vers „Amen“.',
          'O Chazan dita cada palavra e os Kohanim repetem; a congregação responde "Amém" ao final de cada versículo.'
        ),
        role: 'kohanim',
        defaultEnabled: true,
        defaultPage: 1,
        paragraphs: [
          {
            id: 'bk_v1',
            hebrew: 'יְבָרֶכְךָ — יְיָ — וְיִשְׁמְרֶךָ. [קָהָל: אָמֵן]',
            translations: L(
              'May the Lord bless you and safeguard you. [Cong.: Amen]',
              'Te bendiga el Señor y te guarde. [Cong.: Amén]',
              'Que l’Éternel te bénisse et te garde. [Ass.: Amen]',
              'Да благословит тебя Господь и сохранит тебя! [Общ.: Амен]',
              'Es segne dich der Ewige und behüte dich. [Gem.: Amen]',
              'Que o Senhor te abençoe e te guarde. [Cong.: Amém]'
            ),
          },
          {
            id: 'bk_v2',
            hebrew: 'יָאֵר — יְיָ — פָּנָיו — אֵלֶיךָ — וִיחֻנֶּךָּ. [קָהָל: אָמֵן]',
            translations: L(
              'May the Lord illuminate His countenance for you and be gracious to you. [Cong.: Amen]',
              'Haga resplandecer el Señor Su rostro sobre ti y te conceda gracia. [Cong.: Amén]',
              'Que l’Éternel fasse luire Sa face sur toi et t’accorde Sa grâce. [Ass.: Amen]',
              'Да озарит Господь тебя ликом Своим и помилует тебя! [Общ.: Амен]',
              'Es lasse der Ewige Sein Angesicht über dir leuchten und sei dir gnädig. [Gem.: Amen]',
              'Que o Senhor faça resplandecer Seu rosto sobre ti e tenha graça de ti. [Cong.: Amém]'
            ),
          },
          {
            id: 'bk_v3',
            hebrew: 'יִשָּׂא — יְיָ — פָּנָיו — אֵלֶיךָ — וְיָשֵׂם — לְךָ — שָׁלוֹם. [קָהָל: אָמֵן]',
            translations: L(
              'May the Lord turn His countenance to you and establish peace for you. [Cong.: Amen]',
              'Eleve el Señor Su rostro hacia ti y ponga en ti paz. [Cong.: Amén]',
              'Que l’Éternel tourne Sa face vers toi et t’accorde la paix. [Ass.: Amen]',
              'Да обратит Господь лик Свой к тебе и дарует тебе мир! [Общ.: Амен]',
              'Es erhebe der Ewige Sein Angesicht zu dir und gebe dir Frieden. [Gem.: Amen]',
              'Que o Senhor volte Seu rosto para ti e te conceda a paz. [Cong.: Amém]'
            ),
          },
        ],
      },
      {
        id: 'bk_cong_prayers',
        code: '3',
        titleHebrew: 'תְּפִלַּת הַקָּהָל — רִבּוֹנוֹ שֶׁל עוֹלָם וְאַדִּיר בַּמָּרוֹם',
        title: L(
          'Congregation’s Prayer (Dreams & Adir BaMarom)',
          'Plegaria de la Congregación (Sueños y Adir BaMarom)',
          'Prière de l’Assemblée (Rêves & Adir BaMarom)',
          'Молитва общины (О снах и Адир ба-Маром)',
          'Gebet der Gemeinde (Träume & Adir BaMarom)',
          'Oração da Congregação (Sonhos e Adir BaMarom)'
        ),
        role: 'congregation',
        defaultEnabled: true,
        defaultPage: 1,
        paragraphs: [
          {
            id: 'bk_dream',
            role: 'congregation',
            rubricHebrew: 'הַקָּהָל אוֹמֵר בְּלַחַשׁ בִּזְמַן נִגּוּן הַכֹּהֲנִים קֹדֶם ״וְיִשְׁמְרֶךָ״, ״וִיחֻנֶּךָּ״ וְ״שָׁלוֹם״:',
            rubric: L(
              'Recited quietly by the congregation while the Kohanim chant before the closing word of each verse:',
              'Recitado en voz baja por la congregación durante el canto de los Kohanim:',
              'Récité à voix basse par l’assemblée pendant la mélodie des Kohanim :',
              'Читается шёпотом общиной во время напева коэнов перед последним словом стихов:',
              'Wird von der Gemeinde leise während des Gesangs der Kohanim gesprochen:',
              'Recitado baixinho pela congregação durante o canto dos Kohanim:'
            ),
            hebrew:
              'רִבּוֹנוֹ שֶׁל עוֹלָם, אֲנִי שֶׁלְּךָ וַחֲלוֹמוֹתַי שֶׁלְּךָ. חֲלוֹם חָלַמְתִּי וְאֵינִי יוֹדֵעַ מָה הוּא. יְהִי רָצוֹן מִלְּפָנֶיךָ יְיָ אֱלֹהַי וֵאלֹהֵי אֲבוֹתַי, שֶׁיִּהְיוּ כָּל חֲלוֹמוֹתַי עָלַי וְעַל כָּל יִשְׂרָאֵל לְטוֹבָה, וְהַפְּכֵם לְטוֹבָה וְלִבְרָכָה.',
            translations: L(
              'Master of the universe, I am Yours and my dreams are Yours. I have dreamed a dream and do not know what it means. May it be Your will, Lord my God, that all my dreams concerning myself and all Israel be for good, and transform them into goodness and blessing.',
              'Amo del universo, soy Tuyo y mis sueños son Tuyos. Sea Tu voluntad que todos mis sueños sobre mí y sobre todo Israel sean para bien y bendición.',
              'Maître de l’univers, je suis à Toi et mes rêves sont à Toi. Puisse Ta volonté rendre tous mes rêves bénéfiques et les transformer en bénédiction pour moi et tout Israël.',
              'Владыка вселенной, я — Твой и сны мои — Твои. Да будет воля Твоя, чтобы все сны мои обо мне и обо всём Израиле были к добру и обратились в благословение.',
              'Herr der Welt, ich bin Dein und meine Träume sind Dein. Möge es Dein Wille sein, dass alle meine Träume für mich und ganz Israel zum Guten und zum Segen gewendet werden.',
              'Mestre do universo, sou Teu e meus sonhos são Teus. Seja Tua vontade que todos os meus sonhos sobre mim e sobre todo Israel sejam para o bem e se transformem em bênção.'
            ),
            compact: true,
          },
          {
            id: 'bk_adir',
            role: 'congregation',
            rubricHebrew: 'בִּזְמַן שֶׁהַחַזָּן אוֹמֵר ״שִׂים שָׁלוֹם״:',
            rubric: L('Recited during Sim Shalom:', 'Durante Sim Shalom:', 'Pendant Sim Chalom :', 'Во время Сим Шалом:', 'Während Sim Schalom:', 'Durante Sim Shalom:'),
            hebrew:
              'אַדִּיר בַּמָּרוֹם שׁוֹכֵן בִּגְבוּרָה, אַתָּה שָׁלוֹם וְשִׁמְךָ שָׁלוֹם. יְהִי רָצוֹן שֶׁתָּשִׂים עָלֵינוּ וְעַל כָּל עַמְּךָ בֵּית יִשְׂרָאֵל חַיִּים וּבְרָכָה לְמִשְׁמֶרֶת שָׁלוֹם.',
            translations: L(
              'Mighty One on high, Who dwells in strength, You are Peace and Your Name is Peace. May it be Your will to bestow upon us and upon all Your people, the House of Israel, life and blessing for a safeguard of peace.',
              'Poderoso en las alturas, Tú eres Paz y Tu Nombre es Paz. Concede sobre nosotros y sobre toda la Casa de Israel vida, bendición y resguardo de paz.',
              'Puissant dans les hauteurs, Tu es Paix et Ton Nom est Paix. Accorde-nous, ainsi qu’à toute la Maison d’Israël, vie et bénédiction pour une paix durable.',
              'Могучий в высях, Ты — Мир, и Имя Твоё — Мир. Да будет воля Твоя даровать нам и всему дому Израиля жизнь, благословение и охрану мира.',
              'Mächtiger in der Höhe, Du bist Friede und Dein Name ist Friede. Schenke uns und dem ganzen Haus Israel Leben, Segen und dauerhaften Frieden.',
              'Poderoso nas alturas, Tu és Paz e Teu Nome é Paz. Concede sobre nós e sobre toda a Casa de Israel vida, bênção e proteção de paz.'
            ),
            compact: true,
          },
        ],
      },
    ],
  }),
};

// ============================================================================
// 7. KIDDUSH LEVANA (SANCTIFICATION OF THE MOON)
// ============================================================================
export const KIDDUSH_LEVANA_MODULE: LiturgicalModuleDefinition = {
  id: 'kiddush_levana',
  category: 'shul',
  storageKey: 'siddur_press_mod_kiddush_levana_v1',
  navName: {
    en: 'Kiddush Levana',
    es: 'Kidush Levaná (Luna)',
    fr: 'Kiddouch Lévana (Lune)',
    ru: 'Кидуш Левана',
    de: 'Kiddusch Lewana (Mondsegen)',
    pt: 'Kidush Levaná (Lua)',
    he: 'קידוש לבנה',
  },
  hebrewName: 'סֵדֶר קִדּוּשׁ לְבָנָה',
  menuDescription: 'High-contrast large-print outdoor card for Sanctification of the Moon',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.6,
  defaultBackFontSizePt: 11.2,
  defaultLineHeight: 1.4,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'royal_blue_gold',
  supportsNightMode: true,
  options: [],
  fields: [],
  buildContent: (nusach) => ({
    titleHebrew: 'סֵדֶר קִדּוּשׁ לְבָנָה',
    subtitle: L(
      'Sanctification of the New Moon (Large Outdoor Print)',
      'Santificación de la Luna Nueva',
      'Sanctification de la Nouvelle Lune',
      'Освящение новой луны (Кидуш Левана)',
      'Heiligung des Neumondes (Kiddusch Lewana)',
      'Santificação da Lua Nova (Kidush Levaná)'
    ),
    bannerNoteHebrew:
      'אוֹמְרִים בַּחוּץ תַּחַת כִּפַּת הַשָּׁמַיִם מִשְּׁלֹשָׁה (אוֹ שִׁבְעָה) יָמִים לַמּוֹלָד עַד ט״ו בַּחֹדֶשׁ. מִסְתַּכְּלִים בַּלְּבָנָה פַּעַם אַחַת וּמְבָרְכִים.',
    bannerNote: L(
      'Recited outdoors under the open sky from 3 (or 7) days after the Molad until mid-month. Glance at the moon once before reciting the blessing.',
      'Se recita al aire libre desde el 3.º (o 7.º) día del mes lunar hasta mediados de mes. Mire la luna una vez antes de bendecir.',
      'Récité en plein air du 3e (ou 7e) jour après le Molad jusqu’à la mi-mois. Regardez la lune une fois avant de réciter la bénédiction.',
      'Читают на улице под открытым небом с 3-го (или 7-го) дня после Молада до середины месяца. Взгляните на луну один раз перед благословением.',
      'Wird im Freien vom 3. (oder 7.) Tag nach dem Molad bis Monatsmitte gesprochen. Vor dem Segen einmal zum Mond blicken.',
      'Recitado ao ar livre do 3º (ou 7º) dia após o Molad até meados do mês. Olhe para a lua uma vez antes da bênção.'
    ),
    sections: [
      {
        id: 'kl_bracha',
        code: '1',
        titleHebrew: 'בִּרְכַּת הַלְּבָנָה',
        title: L(
          'Main Blessing of the New Moon',
          'Bendición Principal de la Luna',
          'Bénédiction Principale de la Lune',
          'Главное благословение луны',
          'Hauptsegen über den Mond',
          'Bênção Principal da Lua'
        ),
        role: 'leader',
        defaultEnabled: true,
        defaultPage: 1,
        paragraphs: [
          {
            id: 'kl_main',
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בְּמַאֲמָרוֹ בָּרָא שְׁחָקִים, וּבְרוּחַ פִּיו כָּל צְבָאָם. חֹק וּזְמַן נָתַן לָהֶם שֶׁלֹּא יְשַׁנּוּ אֶת תַּפְקִידָם. שָׂשִׂים וּשְׂמֵחִים לַעֲשׂוֹת רְצוֹן קוֹנָם, פּוֹעֵל אֱמֶת שֶׁפְּעֻלָּתוֹ אֱמֶת. וְלַלְּבָנָה אָמַר שֶׁתִּתְחַדֵּשׁ עֲטֶרֶת תִּפְאֶרֶת לַעֲמוּסֵי בָטֶן, שֶׁהֵם עֲתִידִים לְהִתְחַדֵּשׁ כְּמוֹתָהּ, וּלְפָאֵר לְיוֹצְרָם עַל שֵׁם כְּבוֹד מַלְכוּתוֹ. בָּרוּךְ אַתָּה יְיָ, מְחַדֵּשׁ חֳדָשִׁים.',
            nusachOverrides: {
              edot_hamizrach:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בְּמַאֲמָרוֹ בָּרָא שְׁחָקִים, וּבְרוּחַ פִּיו כָּל צְבָאָם. חֹק וּזְמַן נָתַן לָהֶם שֶׁלֹּא יְשַׁנּוּ אֶת תַּפְקִידָם. שָׂשִׂים וּשְׂמֵחִים לַעֲשׂוֹת רְצוֹן קוֹנָם, פּוֹעֵל אֱמֶת שֶׁפְּעֻלָּתוֹ אֱמֶת. וְלַלְּבָנָה אָמַר שֶׁתִּתְחַדֵּשׁ עֲטֶרֶת תִּפְאֶרֶת לַעֲמוּסֵי בָטֶן, שֶׁאֲף הֵם עֲתִידִים לְהִתְחַדֵּשׁ כְּמוֹתָהּ, וּלְפָאֵר לְיוֹצְרָם עַל שֵׁם כְּבוֹד מַלְכוּתוֹ. בָּרוּךְ אַתָּה יְיָ, מְחַדֵּשׁ חֳדָשִׁים.',
            },
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who by His word created the heavens and by the breath of His mouth all their host. He gave them statute and fixed time that they not alter their appointed task. Glad and rejoicing to perform the will of their Creator, the Worker of truth Whose work is truth. To the moon He said that it should renew itself as a crown of splendor for those borne by Him from the womb, who likewise are destined to be renewed like it and to glorify their Maker for the sake of His glorious kingdom. Blessed are You, Lord, Who renews the months.',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que con Su palabra creó los cielos y con el aliento de Su boca todas sus huestes. Les fijó ley y tiempo; se alegran cumpliendo la voluntad de su Creador. A la luna ordenó renovarse como corona de esplendor para Israel, que habrá de renovarse como ella. Bendito eres Tú, Señor, que renuevas los meses.',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui par Ta parole créas les cieux et par le souffle de Ta bouche toute leur armée. Tu leur assignas loi et temps ; ils accomplissent avec joie la volonté de leur Créateur. À la lune Tu dis de se renouveler en couronne de gloire pour Israël, destiné à renaître comme elle. Béni sois-Tu, Éternel, qui renouvelles les mois.',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, словом Своим сотворивший небеса и дыханием уст Своих — всё воинство их. Закон и срок установил Ты им, и радостно исполняют они волю Творца своего. Луне повелел Ты обновляться венцом славы для Израиля, которому также суждено обновиться подобно ей. Благословен Ты, Господь, обновляющий месяцы.',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der durch Sein Wort die Himmel schuf und durch den Hauch Seines Mundes all ihr Heer. Gesetz und Zeit gab Er ihnen; freudig tun sie den Willen ihres Schöpfers. Dem Mond gebot Er, sich als Prachtkrone für Israel zu erneuern, das einst ebenso erneuert wird. Gepriesen seist Du, Ewiger, der die Monate erneuert.',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que por Tua palavra criaste os céus e pelo sopro de Tua boca todas as suas hostes. Deste-lhes lei e tempo; alegram-se em cumprir a vontade de seu Criador. À lua ordenaste renovar-se como coroa de esplendor para Israel, destinado a renovar-se como ela. Bendito sejas Tu, Senhor, que renovas os meses.'
            ),
          },
        ],
      },
      {
        id: 'kl_responses',
        code: '2',
        titleHebrew: 'בָּרוּךְ יוֹצְרֵךְ, דָּוִד מֶלֶךְ וְשָׁלוֹם עֲלֵיכֶם',
        title: L(
          'Rejoicing, David Melech Yisrael & Peace Greeting',
          'Regocijo, David Mélej Israel y Saludo de Paz',
          'Allégresse, David Mélekh Israël & Salut de Paix',
          'Ликование, Давид Мелех Исраэль и приветствие',
          'Jubel, David Melech Jisrael & Friedensgruß',
          'Alegria, David Melech Israel e Saudação de Paz'
        ),
        role: 'blessing',
        defaultEnabled: true,
        defaultPage: 1,
        paragraphs: [
          {
            id: 'kl_roked',
            hebrew:
              'בָּרוּךְ יוֹצְרֵךְ, בָּרוּךְ עוֹשֵׂךְ, בָּרוּךְ קוֹנֵךְ, בָּרוּךְ בּוֹרְאֵךְ. כְּשֵׁם שֶׁאֲנִי רוֹקֵד כְּנֶגְדֵּךְ וְאֵינִי יָכוֹל לִנְגֹּעַ בָּךְ, כָּךְ לֹא יוּכְלוּ כָּל אוֹיְבַי לִנְגֹּעַ בִּי לְרָעָה. [ג׳ פְּעָמִים]',
            translations: L(
              'Blessed is your Former, blessed is your Maker, blessed is your Owner, blessed is your Creator. Just as I leap toward you yet cannot touch you, so may none of my enemies be able to touch me for harm. (3×)',
              'Bendito tu Formador, bendito tu Hacedor, bendito tu Dueño, bendito tu Creador. Así como salto hacia ti sin poder tocarte, ningún enemigo podrá hacerme daño. (3×)',
              'Béni soit Celui qui t’a formée, façonnée, acquise et créée. Tout comme je bondis vers toi sans pouvoir t’atteindre, qu’aucun ennemi ne puisse me nuire. (3×)',
              'Благословен Создатель твой, благословен Творец твой! Как я подпрыгиваю к тебе и не могу коснуться тебя, так да не смогут враги мои коснуться меня во зло. (3×)',
              'Gepriesen sei dein Bildner, dein Schöpfer! So wie ich zu dir emporhüpfe und dich nicht berühren kann, mögen meine Feinde mir nicht schaden können. (3×)',
              'Bendito teu Formador, bendito teu Criador! Assim como salto em tua direção sem poder tocar-te, que nenhum inimigo possa tocar-me para o mal. (3×)'
            ),
            compact: true,
          },
          {
            id: 'kl_david',
            hebrew:
              'תִּפֹּל עֲלֵיהֶם אֵימָתָה וָפַחַד בִּגְדֹל זְרוֹעֲךָ יִדְּמוּ כָּאָבֶן. [ג׳ פְּעָמִים] דָּוִד מֶלֶךְ יִשְׂרָאֵל חַי וְקַיָּם. [ג׳ פְּעָמִים]',
            translations: L(
              'May dread and fear fall upon them; by the greatness of Your arm may they be still as stone. (3×) David, King of Israel, lives and endures! (3×)',
              'Caiga sobre ellos temor y espanto; por la grandeza de Tu brazo queden inmóviles como piedra. (3×) ¡David, Rey de Israel, vive y perdura! (3×)',
              'Que la terreur tombe sur eux ; par la grandeur de Ton bras qu’ils soient immobiles comme la pierre. (3×) David, Roi d’Israël, est vivant et subsiste ! (3×)',
              'Да падёт на них страх и ужас; величием мышцы Твоей да онемеют они, как камень. (3×) Давид, царь Израиля, жив и существует! (3×)',
              'Furcht und Schrecken falle auf sie; durch die Macht Deines Armes mögen sie wie Stein verstummen. (3×) David, König Israels, lebt und besteht! (3×)',
              'Caia sobre eles terror e pavor; pela grandeza do Teu braço fiquem imóveis como pedra. (3×) David, Rei de Israel, vive e perdura! (3×)'
            ),
            compact: true,
          },
          {
            id: 'kl_shalom',
            role: 'congregation',
            rubricHebrew: 'אוֹמֵר לִשְׁלֹשָׁה אֲנָשִׁים וּמְשִׁיבִים לוֹ:',
            rubric: L(
              'Greet three people around you and exchange the response:',
              'Salude a tres personas y responda:',
              'Saluez trois personnes autour de vous :',
              'Поприветствуйте троих окружающих:',
              'Drei Umstehende begrüßen und erwidern:',
              'Cumprimente três pessoas ao redor:'
            ),
            hebrew:
              'שָׁלוֹם עֲלֵיכֶם! [קָהָל:] עֲלֵיכֶם שָׁלוֹם! [ג׳ פְּעָמִים] — סִימָן טוֹב וּמַזָּל טוֹב יְהֵא לָנוּ וּלְכָל יִשְׂרָאֵל, אָמֵן! [ג׳ פְּעָמִים]',
            translations: L(
              '"Peace be upon you!" — "Upon you be peace!" (3×) May a good omen and good fortune be upon us and all Israel, Amen! (3×)',
              '«¡La paz sea con vosotros!» — «¡Con vosotros sea la paz!» (3×) ¡Buen augurio y buena fortuna para nosotros y todo Israel, Amén! (3×)',
              '« La paix soit sur vous ! » — « Sur vous soit la paix ! » (3×) Bon signe et bonne fortune pour nous et tout Israël, Amen ! (3×)',
              '«Мир вам!» — «И вам мир!» (3×) Доброго знака и счастливой доли нам и всему Израилю, Амен! (3×)',
              '„Friede sei mit euch!“ — „Mit euch sei Friede!“ (3×) Ein gutes Zeichen und gutes Glück für uns und ganz Israel, Amen! (3×)',
              '"A paz esteja convosco!" — "Convosco esteja a paz!" (3×) Bom augúrio e boa sorte para nós e todo Israel, Amém! (3×)'
            ),
            compact: true,
          },
        ],
      },
      {
        id: 'kl_psalm121',
        code: '3',
        titleHebrew: 'שִׁיר לַמַּעֲלוֹת (תְּהִלִּים קכ״א)',
        title: L(
          'Psalm 121 — I Lift My Eyes to the Mountains',
          'Salmo 121 — Alzo Mis Ojos a los Montes',
          'Psaume 121 — Je Lève les Yeux vers les Montagnes',
          'Псалом 121 — Возвожу очи мои к горам',
          'Psalm 121 — Ich erhebe meine Augen zu den Bergen',
          'Salmo 121 — Ergo os Meus Olhos para os Montes'
        ),
        role: 'default',
        defaultEnabled: nusach !== 'yemenite',
        defaultPage: 1,
        paragraphs: [
          {
            id: 'kl_p121',
            hebrew:
              'שִׁיר לַמַּעֲלוֹת: אֶשָּׂא עֵינַי אֶל הֶהָרִים, מֵאַיִן יָבֹא עֶזְרִי. עֶזְרִי מֵעִם יְיָ, עֹשֵׂה שָׁמַיִם וָאָרֶץ. אַל יִתֵּן לַמּוֹט רַגְלֶךָ, אַל יָנוּם שֹׁמְרֶךָ. הִנֵּה לֹא יָנוּם וְלֹא יִישָׁן שׁוֹמֵר יִשְׂרָאֵל. יְיָ שֹׁמְרֶךָ, יְיָ צִלְּךָ עַל יַד יְמִינֶךָ. יוֹמָם הַשֶּׁמֶשׁ לֹא יַכֶּכָּה וְיָרֵחַ בַּלָּיְלָה. יְיָ יִשְׁמָרְךָ מִכָּל רָע, יִשְׁמֹר אֶת נַפְשֶׁךָ. יְיָ יִשְׁמָר צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד עוֹלָם.',
            translations: L(
              'A Song of Ascents. I lift my eyes to the mountains—from where will my help come? My help comes from the Lord, Maker of heaven and earth. He will not let your foot falter; your Guardian does not slumber. Behold, the Guardian of Israel neither slumbers nor sleeps. The Lord is your Guardian; the Lord is your shade at your right hand. By day the sun will not strike you, nor the moon by night. The Lord will guard you from all evil; He will guard your soul. The Lord will guard your going out and your coming in from now and forever.',
              'Cántico gradual. Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene del Señor, creador del cielo y la tierra. He aquí, no se adormecerá ni dormirá el Guardián de Israel. El Señor te guardará de todo mal; guardará tu salida y tu entrada desde ahora y para siempre.',
              'Cantique des degrés. Je lève les yeux vers les montagnes : d’où me viendra le secours ? Mon secours vient de l’Éternel, créateur du ciel et de la terre. Voici, il ne sommeille ni ne dort, le Gardien d’Israël. L’Éternel te gardera de tout mal ; Il gardera ton départ et ton arrivée dès maintenant et à jamais.',
              'Песнь восхождения. Возвожу очи мои к горам — откуда придёт помощь моя? Помощь моя от Господа, сотворившего небо и землю. Не дремлет и не спит Хранитель Израиля. Господь сохранит тебя от всякого зла, сохранит исход твой и приход твой отныне и вовек.',
              'Ein Stufenlied. Ich erhebe meine Augen zu den Bergen: Woher kommt mir Hilfe? Meine Hilfe kommt vom Ewigen, dem Schöpfer Himmels und der Erde. Siehe, nicht schlummert noch schläft der Hüter Israels. Der Ewige behüte deinen Ausgang und Eingang von nun an bis in Ewigkeit.',
              'Cântico das subidas. Elevo os meus olhos para os montes: de onde virá o meu socorro? O meu socorro vem do Senhor, criador dos céus e da terra. Eis que não dormita nem dorme o Guarda de Israel. O Senhor guardará a tua saída e a tua entrada desde agora e para sempre.'
            ),
            compact: true,
          },
        ],
      },
    ],
  }),
};

// ============================================================================
// 8. HAFTARAH & OPENING THE ARK
// ============================================================================
export const HAFTARAH_ARK_MODULE: LiturgicalModuleDefinition = {
  id: 'haftarah_ark',
  category: 'shul',
  storageKey: 'siddur_press_mod_haftarah_ark_v1',
  navName: {
    en: 'Haftarah & Ark Opening',
    es: 'Haftará y Apertura del Arca',
    fr: 'Haftara & Ouverture de l’Arche',
    ru: 'Гафтара и Открытие Ковчега',
    de: 'Haftara & Öffnen der Lade',
    pt: 'Haftará e Abertura da Arca',
    he: 'פתיחת הארון והפטרה',
  },
  hebrewName: 'הוֹצָאַת סֵפֶר תּוֹרָה וּבִרְכוֹת הַהַפְטָרָה',
  menuDescription: 'Bimah card for Vayehi Binsoa, Berich Shmei & Haftarah blessings',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'double',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.2,
  defaultBackFontSizePt: 10.0,
  defaultLineHeight: 1.38,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'archival_slate',
  roleLegend: [
    {
      role: 'leader',
      labelHebrew: 'ש״ץ / מַפְטִיר',
      label: L('Leader / Maftir', 'Oficiante / Maftir', 'Officiant / Maftir', 'Ведущий / Мафтир', 'Vorbeter / Maftir', 'Oficiante / Maftir'),
    },
    {
      role: 'congregation',
      labelHebrew: 'קָהָל',
      label: L('Congregation', 'Congregación', 'Assemblée', 'Община', 'Gemeinde', 'Congregação'),
    },
  ],
  options: [
    {
      key: 'occasion',
      label: 'Haftarah Occasion',
      kind: 'segmented',
      defaultValue: 'shabbat',
      showInToolbar: true,
      choices: [
        { value: 'shabbat', label: 'Shabbat' },
        { value: 'yom_tov', label: 'Yom Tov' },
        { value: 'rosh_hashanah', label: 'Rosh Hashanah' },
        { value: 'yom_kippur', label: 'Yom Kippur' },
      ],
    },
  ],
  fields: [],
  buildContent: (_nusach, options) => {
    const occ = options.occasion ?? 'shabbat';

    const closing4He =
      occ === 'yom_tov'
        ? 'עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל הַנְּבִיאִים וְעַל יוֹם הַטּוֹב הַזֶּה, שֶׁנָּתַתָּ לָּנוּ יְיָ אֱלֹהֵינוּ לְשָׂשׂוֹן וּלְשִׂמְחָה לְכָבוֹד וּלְתִפְאָרֶת. עַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אוֹתָךְ. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ יִשְׂרָאֵל וְהַזְּמַנִּים. [קָהָל: אָמֵן]'
        : occ === 'rosh_hashanah'
        ? 'עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל הַנְּבִיאִים וְעַל יוֹם הַזִּכָּרוֹן הַזֶּה, שֶׁנָּתַתָּ לָּנוּ יְיָ אֱלֹהֵינוּ לְכָבוֹד וּלְתִפְאָרֶת. עַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אוֹתָךְ. בָּרוּךְ אַתָּה יְיָ, מֶלֶךְ עַל כָּל הָאָרֶץ מְקַדֵּשׁ יִשְׂרָאֵל וְיוֹם הַזִּכָּרוֹן. [קָהָל: אָמֵן]'
        : occ === 'yom_kippur'
        ? 'עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל הַנְּבִיאִים וְעַל יוֹם הַכִּפּוּרִים הַזֶּה, שֶׁנָּתַתָּ לָּנוּ יְיָ אֱלֹהֵינוּ לִמְחִילָה וְלִסְלִיחָה וּלְכַפָּרָה. עַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אוֹתָךְ. בָּרוּךְ אַתָּה יְיָ, מֶלֶךְ מוֹחֵל וְסוֹלֵחַ לַעֲוֹנוֹתֵינוּ, מְקַדֵּשׁ יִשְׂרָאֵל וְיוֹם הַכִּפּוּרִים. [קָהָל: אָמֵן]'
        : 'עַל הַתּוֹרָה וְעַל הָעֲבוֹדָה וְעַל הַנְּבִיאִים וְעַל יוֹם הַשַּׁבָּת הַזֶּה, שֶׁנָּתַתָּ לָּנוּ יְיָ אֱלֹהֵינוּ לִקְדֻשָּׁה וְלִמְנוּחָה, לְכָבוֹד וּלְתִפְאָרֶת. עַל הַכֹּל יְיָ אֱלֹהֵינוּ אֲנַחְנוּ מוֹדִים לָךְ וּמְבָרְכִים אוֹתָךְ, יִתְבָּרַךְ שִׁמְךָ בְּפִי כָל חַי תָּמִיד לְעוֹלָם וָעֶד. בָּרוּךְ אַתָּה יְיָ, מְקַדֵּשׁ הַשַּׁבָּת. [קָהָל: אָמֵן]';

    return {
      titleHebrew: 'הוֹצָאַת סֵפֶר תּוֹרָה וּבִרְכוֹת הַהַפְטָרָה',
      subtitle: L(
        'Opening the Ark & Haftarah Blessings Bimah Card',
        'Tarjeta de Bimá: Apertura del Arca y Haftará',
        'Carte de Bima : Ouverture de l’Arche & Haftara',
        'Карта для бимы: вынос Торы и благословения Гафтары',
        'Bima-Karte: Tora-Ausheben & Haftara-Segen',
        'Cartão de Bimá: Abertura da Arca e Haftará'
      ),
      sections: [
        {
          id: 'ark_opening',
          code: '1',
          titleHebrew: 'פְּתִיחַת הָאָרוֹן — וַיְהִי בִּנְסֹעַ וּבְרִיךְ שְׁמֵהּ',
          title: L(
            'Opening the Ark — Vayehi Binsoa & Berich Shmei',
            'Apertura del Arca — Vayehí Binsóa y Berij Shmé',
            'Ouverture de l’Arche — Vayéhi Binsoa & Bérikh Chmé',
            'Открытие Ковчега — Ваеги бинсоа и Брих Шме',
            'Öffnen der Lade — Wajehi Binsoa & Berich Schme',
            'Abertura da Arca — Vayehi Binsoa e Berich Shmei'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ha_vayehi',
              hebrew:
                'וַיְהִי בִּנְסֹעַ הָאָרֹן וַיֹּאמֶר מֹשֶׁה: קוּמָה יְיָ וְיָפֻצוּ אֹיְבֶיךָ וְיָנֻסוּ מְשַׂנְאֶיךָ מִפָּנֶיךָ. כִּי מִצִּיּוֹן תֵּצֵא תוֹרָה וּדְבַר יְיָ מִירוּשָׁלָיִם. בָּרוּךְ שֶׁנָּתַן תּוֹרָה לְעַמּוֹ יִשְׂרָאֵל בִּקְדֻשָּׁתוֹ.',
              translations: L(
                'When the Ark would travel, Moses would say: "Arise, O Lord, and let Your foes be scattered, and let those who hate You flee from before You." For from Zion shall go forth the Torah, and the word of the Lord from Jerusalem. Blessed is He Who gave the Torah to His people Israel in His holiness.',
                'Cuando partía el Arca decía Moisés: «Levántate, Señor, y dispérsense Tus enemigos». Porque de Sión saldrá la Torá y la palabra del Señor de Jerusalén. Bendito sea Quien dio la Torá a Su pueblo Israel en Su santidad.',
                'Lorsque l’Arche partait, Moïse disait : « Lève-Toi, Éternel, que Tes ennemis se dispersent ! » Car de Sion sortira la Torah, et la parole de l’Éternel de Jérusalem. Béni soit Celui qui a donné la Torah à Son peuple Israël dans Sa sainteté.',
                'Когда поднимался Ковчег, говорил Моше: «Восстань, Господь, и рассеются враги Твои!» Ибо из Сиона выйдет Тора, и слово Господа — из Иерусалима. Благословен Даровавший Тору народу Своему Израилю во святости Своей.',
                'Und wenn die Lade aufbrach, sprach Mose: „Erhebe Dich, Ewiger, dass Deine Feinde zerstreut werden!“ Denn von Zion geht die Tora aus und das Wort des Ewigen von Jerusalem. Gepriesen sei, der Seinem Volk Israel die Tora gab.',
                'Quando a Arca partia, dizia Moisés: "Levanta-Te, Senhor, e dispersem-se Teus inimigos!" Pois de Sião sairá a Torá e a palavra do Senhor de Jerusalém. Bendito seja Aquele que deu a Torá a Seu povo Israel.'
              ),
            },
            {
              id: 'ha_berich',
              hebrew:
                'בְּרִיךְ שְׁמֵהּ דְּמָרֵא עָלְמָא, בְּרִיךְ כִּתְרָךְ וְאַתְרָךְ. יְהֵא רְעוּתָךְ עִם עַמָּךְ יִשְׂרָאֵל לְעָלַם, וּפֻרְקַן יְמִינָךְ אַחֲזֵי לְעַמָּךְ בְּבֵית מַקְדְּשָׁךְ. בְּךָ אֲנָא רָחִיץ וְלִשְׁמָךְ קַדִּישָׁא יַקִּירָא אֲנָא אֵמַר תֻּשְׁבְּחָן. יְהֵא רַעֲוָא קֳדָמָךְ דְּתִפְתַּח לִבָּאי בְּאוֹרָיְתָא וְתַשְׁלִים מִשְׁאֲלִין דְּלִבָּאי וְלִבָּא דְכָל עַמָּךְ יִשְׂרָאֵל לְטַב וּלְחַיִּין וְלִשְׁלָם. אָמֵן.',
              translit: {
                sephardi:
                  "B'rich sh'mei d'Marei alma, b'rich kitrach v'atrach. Yehei r'utach im amach Yisrael l'alam, ufurkan yeminach achazei l'amach b'veit makd'shach. B'cha ana rachitz v'lishmach kadisha yakira ana eimar tushbechan. Yehei ra'ava kodamach d'tiftach libai b'Orayta, v'tashlim mish'alin d'libai v'liba d'chol amach Yisrael l'tav ul'chayin v'lishlam. Amen.",
                ashkenazi:
                  "B'rich sh'mei d'Morei olmo, b'rich kisroch v'asroch. Yehei r'usoch im amoch Yisroel l'olam, ufurkan yeminoch achazei l'amoch b'veis makd'shoch. B'cho ono rochitz v'lishmoch kadisho yakiro ono eimar tushbechon. Yehei ra'avo kodomoch d'siftach liboi b'Orayso, v'sashlim mish'alin d'liboi v'libo d'chol amoch Yisroel l'tov ul'chayin v'lishlom. Omein.",
                cyrillic:
                  'Брих шмей дэ-Марей альма, брих китрах ве-атрах. Егей рэутах им амах Исраэль ле-алам. Беха ана рахиц велишмах кадиша якира ана эмар тушбехан. Егей раава кодах дэ-тифтах либай бэ-Орайта, ве-ташлим мишалин дэ-либай ве-либа дэ-холь амах Исраэль ле-тав уль-хайин велишлам. Амен.',
              },
              translations: L(
                'Blessed is the Name of the Master of the universe; blessed is Your crown and Your place. May Your favor be with Your people Israel forever. In You I trust, and to Your holy, glorious Name I utter praises. May it be Your will to open my heart to the Torah and fulfill the wishes of my heart and the heart of all Your people Israel for good, for life, and for peace. Amen.',
                'Bendito el Nombre del Señor del universo; bendita Tu corona y Tu morada. En Ti confío y a Tu santo Nombre elevo alabanzas. Abre mi corazón a la Torá y cumple los anhelos de nuestro corazón para bien, vida y paz. Amén.',
                'Béni soit le Nom du Maître de l’univers ; bénis soient Ta couronne et Ton sanctuaire. En Toi je me confie. Daigne ouvrir mon cœur à la Torah et exaucer les vœux de mon cœur et de tout Ton peuple Israël pour le bien, la vie et la paix. Amen.',
                'Благословенно Имя Владыки мира; благословен венец Твой и место Твоё. На Тебя я уповаю. Да будет воля Твоя открыть сердце моё для Торы и исполнить желания сердца моего и всего народа Твоего Израиля к добру, жизни и миру. Амен.',
                'Gepriesen sei der Name des Herrn der Welt. Auf Dich vertraue ich. Möge es Dein Wille sein, mein Herz für die Tora zu öffnen und die Wünsche meines Herzens und ganz Israels zum Guten, zum Leben und zum Frieden zu erfüllen. Amen.',
                'Bendito seja o Nome do Mestre do universo. Em Ti confio. Que seja Tua vontade abrir meu coração para a Torá e atender os desejos do meu coração e de todo o Teu povo Israel para o bem, a vida e a paz. Amém.'
              ),
              compact: true,
            },
            {
              id: 'ha_shema_gadlu',
              role: 'congregation',
              hebrew:
                '[ש״ץ וְקָהָל:] שְׁמַע יִשְׂרָאֵל יְיָ אֱלֹהֵינוּ יְיָ אֶחָד. אֶחָד אֱלֹהֵינוּ, גָּדוֹל אֲדוֹנֵינוּ, קָדוֹשׁ שְׁמוֹ. גַּדְּלוּ לַיְיָ אִתִּי וּנְרוֹמְמָה שְׁמוֹ יַחְדָּו. — [בְּהַגְבָּהָה:] וְזֹאת הַתּוֹרָה אֲשֶׁר שָׂם מֹשֶׁה לִפְנֵי בְּנֵי יִשְׂרָאֵל, עַל פִּי יְיָ בְּיַד מֹשֶׁה.',
              translations: L(
                'Hear, O Israel: the Lord is our God, the Lord is One! One is our God, great is our Master, holy is His Name. Declare the greatness of the Lord with me, and let us exalt His Name together. — (During Hagbah:) And this is the Torah that Moses placed before the Children of Israel, by the word of the Lord through the hand of Moses.',
                'Escucha, Israel: el Señor es nuestro Dios, el Señor es Uno. Uno es nuestro Dios, grande nuestro Señor, santo Su Nombre. Engrandeced al Señor conmigo. — (Hagbaá:) Y ésta es la Torá que puso Moisés ante los hijos de Israel.',
                'Écoute, Israël : l’Éternel est notre Dieu, l’Éternel est Un. Un est notre Dieu, grand notre Seigneur, saint Son Nom. Proclamez avec moi la grandeur de l’Éternel. — (Hagbah :) Voici la Torah que Moïse plaça devant les enfants d’Israël.',
                'Слушай, Израиль: Господь — Бог наш, Господь — Един! Един Бог наш, велик Владыка наш, свято Имя Его! Возвеличивайте Господа со мною. — (При поднятии Торы:) Вот Тора, которую возложил Моше пред сынами Израиля.',
                'Höre, Israel: Der Ewige ist unser Gott, der Ewige ist Einzig! Einzig ist unser Gott, groß unser Herr, heilig Sein Name. — (Hagbaah:) Und dies ist die Tora, die Mose den Kindern Israels vorlegte.',
                'Ouve, Israel: o Senhor é nosso Deus, o Senhor é Um. Um é nosso Deus, grande nosso Senhor, santo Seu Nome. — (Hagbah:) E esta é a Torá que Moisés colocou diante dos filhos de Israel.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'haftarah_before',
          code: '2',
          titleHebrew: 'בְּרָכָה לִפְנֵי הַהַפְטָרָה',
          title: L(
            'Blessing Before the Haftarah',
            'Bendición Antes de la Haftará',
            'Bénédiction Avant la Haftara',
            'Благословение перед Гафтарой',
            'Segen vor der Haftara',
            'Bênção Antes da Haftará'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 2,
          paragraphs: [
            {
              id: 'hb_1',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר בָּחַר בִּנְבִיאִים טוֹבִים, וְרָצָה בְדִבְרֵיהֶם הַנֶּאֱמָרִים בֶּאֱמֶת. בָּרוּךְ אַתָּה יְיָ, הַבּוֹחֵר בַּתּוֹרָה וּבְמֹשֶׁה עַבְדּוֹ וּבְיִשְׂרָאֵל עַמּוֹ וּבִנְבִיאֵי הָאֱמֶת וָצֶדֶק. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has chosen good prophets and was pleased with their words which were spoken in truth. Blessed are You, Lord, Who chooses the Torah, Moses His servant, Israel His people, and the prophets of truth and righteousness. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que elegiste buenos profetas y te complaciste en sus palabras dichas con verdad. Bendito eres Tú, Señor, que eliges la Torá, a Moisés Tu siervo, a Israel Tu pueblo y a los profetas de verdad y justicia. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui as choisi de bons prophètes et agréé leurs paroles prononcées avec vérité. Béni sois-Tu, Éternel, qui choisis la Torah, Moïse Ton serviteur, Israël Ton peuple et les prophètes de vérité et de justice. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, избравший добрых пророков и возлюбивший их речи, сказанные в истине. Благословен Ты, Господь, избирающий Тору, Моше, раба Своего, Израиль, народ Свой, и пророков истины и справедливости. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der gute Propheten erwählte und Wohlgefallen an ihren in Wahrheit gesprochenen Worten fand. Gepriesen seist Du, Ewiger, der die Tora, Mose, Israel und die Propheten der Wahrheit erwählt. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que escolheste bons profetas e Te agradaste de suas palavras ditas em verdade. Bendito sejas Tu, Senhor, que escolhes a Torá, Moisés Teu servo, Israel Teu povo e os profetas da verdade e justiça. [Cong.: Amém]'
              ),
            },
          ],
        },
        {
          id: 'haftarah_after',
          code: '3',
          titleHebrew: 'בְּרָכוֹת לְאַחַר הַהַפְטָרָה',
          title: L(
            'Blessings After the Haftarah',
            'Bendiciones Después de la Haftará',
            'Bénédictions Après la Haftara',
            'Благословения после Гафтары',
            'Segenssprüche nach der Haftara',
            'Bênçãos Após a Haftará'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 2,
          paragraphs: [
            {
              id: 'ha_after1',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, צוּר כָּל הָעוֹלָמִים, צַדִּיק בְּכָל הַדּוֹרוֹת, הָאֵל הַנֶּאֱמָן הָאוֹמֵר וְעוֹשֶׂה, הַמְדַבֵּר וּמְקַיֵּם, שֶׁכָּל דְּבָרָיו אֱמֶת וָצֶדֶק. נֶאֱמָן אַתָּה הוּא יְיָ אֱלֹהֵינוּ וְנֶאֱמָנִים דְּבָרֶיךָ, וְדָבָר אֶחָד מִדְּבָרֶיךָ אָחוֹר לֹא יָשׁוּב רֵיקָם, כִּי אֵל מֶלֶךְ נֶאֱמָן וְרַחֲמָן אָתָּה. בָּרוּךְ אַתָּה יְיָ, הָאֵל הַנֶּאֱמָן בְּכָל דְּבָרָיו. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Rock of all worlds, Righteous in all generations, the faithful God Who says and does, speaks and fulfills, all of Whose words are truth and justice. Faithful are You, Lord our God, and faithful are Your words; not one of Your words turns back unfulfilled. Blessed are You, Lord, the God Who is faithful in all His words. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Roca de todos los mundos, Justo en todas las generaciones, Dios fiel que dice y cumple. Bendito eres Tú, Señor, Dios fiel en todas Sus palabras. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Rocher de tous les mondes, Juste dans toutes les générations, Dieu fidèle qui dit et accomplit. Béni sois-Tu, Éternel, Dieu fidèle en toutes Ses paroles. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Твердыня всех миров, Праведный во всех поколениях, верный Бог, говорящий и исполняющий. Благословен Ты, Господь, Бог, верный во всех словах Своих. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, Fels aller Welten, Gerechter in allen Geschlechtern, treuer Gott, der spricht und erfüllt. Gepriesen seist Du, Ewiger, treu in all Seinen Worten. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rocha de todos os mundos, Justo em todas as gerações, Deus fiel que fala e cumpre. Bendito sejas Tu, Senhor, Deus fiel em todas as Suas palavras. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'ha_after2',
              hebrew:
                'רַחֵם עַל צִיּוֹן כִּי הִיא בֵּית חַיֵּינוּ, וְלַעֲלוּבַת נֶפֶשׁ תּוֹשִׁיעַ בִּמְהֵרָה בְיָמֵינוּ. בָּרוּךְ אַתָּה יְיָ, מְשַׂמֵּחַ צִיּוֹן בְּבָנֶיהָ. [קָהָל: אָמֵן]',
              translations: L(
                'Have mercy on Zion, for it is the house of our life, and bring salvation to the humiliated of spirit speedily in our days. Blessed are You, Lord, Who gladdens Zion through her children. [Cong.: Amen]',
                'Ten piedad de Sión, pues es la casa de nuestra vida, y sálvala pronto en nuestros días. Bendito eres Tú, Señor, que alegras a Sión con sus hijos. [Cong.: Amén]',
                'Aie compassion de Sion, car elle est la demeure de notre vie, et sauve-la bientôt de nos jours. Béni sois-Tu, Éternel, qui réjouis Sion par ses enfants. [Ass.: Amen]',
                'Смилуйся над Сионом, ибо он — дом жизни нашей, и спаси его вскоре в наши дни. Благословен Ты, Господь, радующий Сион сынами его. [Общ.: Амен]',
                'Erbarme Dich Zions, denn es ist das Haus unseres Lebens, und hilf ihr bald in unseren Tagen. Gepriesen seist Du, Ewiger, der Zion mit seinen Kindern erfreut. [Gem.: Amen]',
                'Tem misericórdia de Sião, pois é a casa de nossa vida, e salva-a em breve em nossos dias. Bendito sejas Tu, Senhor, que alegras Sião com seus filhos. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'ha_after3',
              hebrew:
                'שַׂמְּחֵנוּ יְיָ אֱלֹהֵינוּ בְּאֵלִיָּהוּ הַנָּבִיא עַבְדֶּךָ וּבְמַלְכוּת בֵּית דָּוִד מְשִׁיחֶךָ, בִּמְהֵרָה יָבֹא וְיָגֵל לִבֵּנוּ. עַל כִּסְאוֹ לֹא יֵשֶׁב זָר וְלֹא יִנְחֲלוּ עוֹד אֲחֵרִים אֶת כְּבוֹדוֹ, כִּי בְשֵׁם קָדְשְׁךָ נִשְׁבַּעְתָּ לוֹ שֶׁלֹּא יִכְבֶּה נֵרוֹ לְעוֹלָם וָעֶד. בָּרוּךְ אַתָּה יְיָ, מָגֵן דָּוִד. [קָהָל: אָמֵן]',
              translations: L(
                'Gladden us, Lord our God, with Elijah the prophet Your servant and with the kingdom of the House of David Your anointed; may he come speedily and rejoice our hearts. Blessed are You, Lord, Shield of David. [Cong.: Amen]',
                'Alégranos, Señor, con el profeta Elías y el reino de la casa de David Tu ungido; que venga pronto y regocije nuestro corazón. Bendito eres Tú, Señor, Escudo de David. [Cong.: Amén]',
                'Réjouis-nous, Éternel, par le prophète Élie et la royauté de la maison de David Ton oint. Béni sois-Tu, Éternel, Bouclier de David. [Ass.: Amen]',
                'Обрадуй нас, Господь, приходом пророка Элиягу и царством дома Давида, помазанника Твоего. Благословен Ты, Господь, Щит Давида. [Общ.: Амен]',
                'Erfreue uns, Ewiger, mit dem Propheten Elija und dem Königtum des Hauses David. Gepriesen seist Du, Ewiger, Schild Davids. [Gem.: Amen]',
                'Alegra-nos, Senhor, com o profeta Elias e com o reino da casa de David Teu ungido. Bendito sejas Tu, Senhor, Escudo de David. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'ha_after4',
              hebrew: closing4He,
              translations: L(
                'For the Torah, for the prayer service, for the prophets, and for this holy day which You have given us, Lord our God, for holiness, rest, glory, and splendor—for all these we thank and bless You. Blessed are You, Lord, Who sanctifies this holy day. [Cong.: Amen]',
                'Por la Torá, el servicio, los profetas y este día sagrado que nos has dado para santidad, descanso, honor y gloria, Te agradecemos y bendecimos. Bendito eres Tú, Señor, que santificas este día. [Cong.: Amén]',
                'Pour la Torah, le culte, les prophètes et ce jour saint que Tu nous as donné pour la sainteté, le repos et la gloire, nous Te rendons grâce et Te bénissons. Béni sois-Tu, Éternel, qui sanctifies ce jour. [Ass.: Amen]',
                'За Тору, служение, пророков и этот святой день, дарованный нам для святости, покоя и величия, мы благодарим и благословляем Тебя. Благословен Ты, Господь, освящающий этот день. [Общ.: Амен]',
                'Für die Tora, den Gottesdienst, die Propheten und diesen heiligen Tag, den Du uns zur Heiligkeit und Ruhe gabst, danken und preisen wir Dich. Gepriesen seist Du, Ewiger, der diesen Tag heiligt. [Gem.: Amen]',
                'Pela Torá, pelo serviço, pelos profetas e por este dia sagrado que nos deste para santidade, descanso e glória, Te agradecemos e bendizemos. Bendito sejas Tu, Senhor, que santificas este dia. [Cong.: Amém]'
              ),
              compact: true,
            },
          ],
        },
      ],
    };
  },
};

export const SHUL_MODULES: LiturgicalModuleDefinition[] = [
  YIZKOR_MODULE,
  BIRKAT_KOHANIM_MODULE,
  KIDDUSH_LEVANA_MODULE,
  HAFTARAH_ARK_MODULE,
];
