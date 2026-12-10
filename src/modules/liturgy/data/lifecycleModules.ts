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
// 9. TEFILLIN & TALLIT GUIDE
// ============================================================================
export const TEFILLIN_TALLIT_MODULE: LiturgicalModuleDefinition = {
  id: 'tefillin_tallit',
  category: 'lifecycle',
  storageKey: 'siddur_press_mod_tefillin_tallit_v1',
  navName: {
    en: 'Tefillin & Tallit Guide',
    es: 'Guía de Tefilín y Talit',
    fr: 'Guide Téfiline & Talit',
    ru: 'Тфилин и Талит',
    de: 'Tefillin & Tallit',
    pt: 'Guia de Tefilin e Talit',
    he: 'טלית ותפילין',
  },
  hebrewName: 'סֵדֶר עֲטִיפַת טַלִּית וַהֲנָחַת תְּפִלִּין',
  menuDescription: 'Step-by-step Tallit & Tefillin blessings, V’Erastich & Bar Mitzvah card',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.6,
  defaultBackFontSizePt: 11.0,
  defaultLineHeight: 1.4,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'royal_blue_gold',
  options: [
    {
      key: 'includeTallit',
      label: 'Include Tallit Section',
      kind: 'segmented',
      defaultValue: 'both',
      showInToolbar: true,
      choices: [
        { value: 'both', label: 'Tallit & Tefillin' },
        { value: 'tefillin_only', label: 'Tefillin Only' },
      ],
    },
  ],
  fields: [
    {
      key: 'barMitzvahName',
      label: 'Bar Mitzvah Honoree (optional)',
      placeholder: 'לִכְבוֹד בַּר הַמִּצְוָה...',
      dir: 'rtl',
      defaultValue: '',
    },
  ],
  buildContent: (nusach, options, fields) => {
    const showTallit = options.includeTallit !== 'tefillin_only';
    const isAshk = nusach === 'ashkenaz' || nusach === 'sefard';
    const isChabad = nusach === 'chabad_ari';
    const honoree = fields.barMitzvahName?.trim();

    const sections = [];

    if (showTallit) {
      sections.push({
        id: 'tallit_section',
        code: '1',
        titleHebrew: 'עֲטִיפַת טַלִּית',
        title: L(
          'Putting on the Tallit',
          'Colocación del Talit',
          'Enveloppement dans le Talit',
          'Облачение в талит',
          'Anlegen des Tallit',
          'Colocação do Talit'
        ),
        whenSaidHebrew: 'בּוֹדְקִים אֶת הַצִּיצִיּוֹת, עוֹמְדִים וּמְבָרְכִים לִפְנֵי הָעֲטִיפָה.',
        whenSaid: L(
          'Inspect the fringes, stand, recite the blessing, and wrap the Tallit over head and shoulders.',
          'Inspeccione los flecos, de pie recite la bendición y envuélvase en el Talit.',
          'Vérifiez les franges, récitez la bénédiction debout et enveloppez-vous dans le Talit.',
          'Проверьте кисти цицит, стоя произнесите благословение и укройтесь талитом.',
          'Fransen prüfen, im Stehen den Segen sprechen und den Tallit umlegen.',
          'Inspecione as franjas, em pé recite a bênção e envolva-se no Talit.'
        ),
        role: 'leader' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'tt_tallit_b',
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהִתְעַטֵּף בַּצִּיצִית.',
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us to wrap ourselves in Tzitzit.',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó envolvernos en el Tzitzit.',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné de nous envelopper dans les Tsitsit.',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам облачаться в цицит.',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geboten hat, uns in Zizit einzuhüllen.',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste envolvermo-nos no Tzitzit.'
            ),
          },
          {
            id: 'tt_mah_yakar',
            hebrew:
              'מַה יָּקָר חַסְדְּךָ אֱלֹהִים, וּבְנֵי אָדָם בְּצֵל כְּנָפֶיךָ יֶחֱסָיוּן. יִרְוְיֻן מִדֶּשֶׁן בֵּיתֶךָ, וְנַחַל עֲדָנֶיךָ תַשְׁקֵם.',
            translations: L(
              'How precious is Your kindness, O God! People take refuge in the shadow of Your wings. They are sated from the abundance of Your house, and from the stream of Your delights You give them drink. (Psalms 36:8–9)',
              '¡Cuán preciosa es Tu bondad, oh Dios! Los hijos de los hombres se amparan bajo la sombra de Tus alas.',
              'Combien Ta bonté est précieuse, ô Dieu ! Les humains s’abritent à l’ombre de Tes ailes.',
              'Как драгоценна милость Твоя, Боже! Сыны человеческие находят укрытие в тени крыл Твоих.',
              'Wie köstlich ist Deine Güte, Gott! Menschen finden Zuflucht im Schatten Deiner Flügel.',
              'Quão preciosa é a Tua bondade, ó Deus! Os filhos dos homens abrigam-se à sombra de Tuas asas.'
            ),
            compact: true,
          },
        ],
      });
    }

    sections.push(
      {
        id: 'tefillin_yad',
        code: showTallit ? '2' : '1',
        titleHebrew: 'תְּפִלִּין שֶׁל יָד',
        title: L(
          'Arm Tefillin (Shel Yad)',
          'Tefilín del Brazo (Shel Yad)',
          'Téfiline du Bras (Chel Yad)',
          'Тфилин на руку (Шель яд)',
          'Arm-Tefillin (Schel Jad)',
          'Tefilin do Braço (Shel Yad)'
        ),
        whenSaidHebrew:
          'מְנִיחִים עַל הַזְּרוֹעַ הַחֲלָשָׁה (שְׂמֹאל לִימָנִי) כְּנֶגֶד הַלֵּב, מְבָרְכִים, מְהַדְּקִים וְכוֹרְכִים ז׳ כְּרִיכוֹת עַל הָאַמָּה. אֵין מְדַבְּרִים עַד הֲנָחַת שֶׁל רֹאשׁ.',
        whenSaid: L(
          'Place on the weaker bicep facing the heart, recite the blessing, tighten, and wind 7 coils around the forearm. Do not speak until the Head Tefillin is in place.',
          'Coloque en el brazo más débil frente al corazón, bendiga, ajuste y dé 7 vueltas al antebrazo. No hable hasta colocar el de la cabeza.',
          'Placez sur le bras faible face au cœur, bénissez, serrez et enroulez 7 tours sur l’avant-bras. Ne parlez pas avant la tête.',
          'Поместите на бицепс слабой руки напротив сердца, произнесите благословение, затяните и сделайте 7 витков на предплечье.',
          'Am schwächeren Oberarm zum Herzen anlegen, Segen sprechen, festziehen und 7 Windungen um den Unterarm legen.',
          'Coloque no braço mais fraco voltado para o coração, abençoe, aperte e dê 7 voltas no antebraço.'
        ),
        role: 'blessing' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'tt_yad_b',
            hebrew:
              'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לְהָנִיחַ תְּפִלִּין.',
            translations: L(
              'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us to put on Tefillin.',
              'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó colocarnos los Tefilín.',
              'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné de mettre les Téfiline.',
              'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам возлагать тфилин.',
              'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geboten hat, Tefillin anzulegen.',
              'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste colocar Tefilin.'
            ),
          },
        ],
      },
      {
        id: 'tefillin_rosh',
        code: showTallit ? '3' : '2',
        titleHebrew: 'תְּפִלִּין שֶׁל רֹאשׁ',
        title: L(
          'Head Tefillin (Shel Rosh)',
          'Tefilín de la Cabeza (Shel Rosh)',
          'Téfiline de la Tête (Chel Roch)',
          'Тфилин на голову (Шель рош)',
          'Kopf-Tefillin (Schel Rosch)',
          'Tefilin da Cabeça (Shel Rosh)'
        ),
        whenSaidHebrew: isAshk
          ? 'מְנִיחִים בְּאֶמְצַע הָרֹאשׁ מֵעַל קַו הַשֵּׂעָר (מֵעַל בֵּין הָעֵינַיִם), מְבָרְכִים ״עַל מִצְוַת תְּפִלִּין״, מְהַדְּקִים וְאוֹמְרִים ״בָּרוּךְ שֵׁם״.'
          : isChabad
          ? 'מְנִיחִים מֵעַל קַו הַשֵּׂעָר בְּלִי בְּרָכָה נוֹסֶפֶת (בְּמִקְרֶה שֶׁלֹּא הִפְסִיק), מְהַדְּקִים וְאוֹמְרִים ״בָּרוּךְ שֵׁם״.'
          : 'לְמִנְהַג עֲדוֹת הַמִּזְרָח וְתֵימָן: מְנִיחִים שֶׁל רֹאשׁ בְּלֹא בְּרָכָה שְׁנִיָּה (כָּל עוֹד לֹא דִּבֵּר בֵּינְתַיִם).',
        whenSaid: L(
          isAshk
            ? 'Center above the hairline between the eyes, recite "Al Mitzvat Tefillin", tighten, and immediately say "Baruch Shem".'
            : 'Center above the hairline without a second blessing (unless one spoke in between), tighten, and say "Baruch Shem".',
          isAshk
            ? 'Centrar sobre la línea del cabello, recitar "Al Mitzvat Tefilín" y luego "Baruj Shem".'
            : 'Centrar sobre la línea del cabello sin segunda bendición (si no habló en medio).',
          isAshk
            ? 'Centrer au-dessus de la racine des cheveux, réciter « Al Mitsvat Téfiline » puis « Baroukh Chem ».'
            : 'Centrer au-dessus de la racine des cheveux sans seconde bénédiction (si aucune interruption).',
          isAshk
            ? 'Установить выше линии волос, произнести «Аль мицват тфилин», затем «Барух Шем».'
            : 'Установить выше линии волос без второго благословения (если не было перерыва).',
          isAshk
            ? 'Über dem Haaransatz zentrieren, „Al Mizwat Tefillin“ und danach „Baruch Schem“ sprechen.'
            : 'Über dem Haaransatz zentrieren ohne zweiten Segen (falls nicht gesprochen wurde).',
          isAshk
            ? 'Centralizar acima da linha do cabelo, recitar "Al Mitzvat Tefilin" e depois "Baruch Shem".'
            : 'Centralizar acima da linha do cabelo sem segunda bênção (se não houve interrupção).'
        ),
        role: 'highlight' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          ...(isAshk
            ? [
                {
                  id: 'tt_rosh_b',
                  hebrew:
                    'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל מִצְוַת תְּפִלִּין.',
                  translations: L(
                    'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us regarding the mitzvah of Tefillin.',
                    'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos ordenó acerca del precepto de los Tefilín.',
                    'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as commandé le précepte des Téfiline.',
                    'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам о заповеди тфилин.',
                    'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns das Gebot der Tefillin geboten hat.',
                    'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste sobre o preceito dos Tefilin.'
                  ),
                },
              ]
            : []),
          {
            id: 'tt_bskmlv',
            hebrew: 'בָּרוּךְ שֵׁם כְּבוֹד מַלְכוּתוֹ לְעוֹלָם וָעֶד.',
            translations: L(
              'Blessed be the Name of His glorious kingdom forever and ever.',
              'Bendito sea el Nombre de Su glorioso reino por siempre jamás.',
              'Béni soit le Nom de Son règne glorieux à tout jamais.',
              'Благословенно Имя славного Царства Его во веки веков.',
              'Gepriesen sei der Name Seiner herrlichen Königsherrschaft immer und ewig.',
              'Bendito seja o Nome de Seu glorioso reino para todo o sempre.'
            ),
            compact: true,
          },
        ],
      },
      {
        id: 'verastich',
        code: showTallit ? '4' : '3',
        titleHebrew: 'כְּרִיכַת הָאֶצְבַּע — וְאֵרַשְׂתִּיךְ לִי',
        title: L(
          'Wrapping the Finger — V’Erastich (Hosea 2:21–22)',
          'Envoltura del Dedo — VeErastij (Oseas 2:21–22)',
          'Enroulement du Doigt — VéÉrastikh (Osée 2:21–22)',
          'Обвивание пальца — Ве-Эрастих (Ошеа 2:21–22)',
          'Umwickeln des Fingers — WeErastich (Hosea 2:21–22)',
          'Enrolamento do Dedo — VeErastich (Oseias 2:21–22)'
        ),
        whenSaidHebrew: 'כּוֹרְכִים ג׳ כְּרִיכוֹת עַל הָאֶצְבַּע הָאֶמְצָעִית (אַמָּה) בִּשְׁעַת אֲמִירַת פְּסוּקֵי ״וְאֵרַשְׂתִּיךְ״:',
        whenSaid: L(
          'Wrap the strap three times around the middle finger while reciting the three verses of betrothal to God:',
          'Enrolle la correa tres veces en el dedo medio mientras recita los tres versículos:',
          'Enroulez la lanière trois fois autour du majeur en récitant les trois versets :',
          'Сделайте три витка вокруг среднего пальца, произнося три стиха обручения со Всевышним:',
          'Den Riemen dreimal um den Mittelfinger wickeln, während die drei Verse gesprochen werden:',
          'Enrole a tira três vezes no dedo médio enquanto recita os três versículos:'
        ),
        role: 'default' as const,
        defaultEnabled: true,
        defaultPage: 1 as const,
        paragraphs: [
          {
            id: 'tt_ver',
            hebrew:
              'וְאֵרַשְׂתִּיךְ לִי לְעוֹלָם; וְאֵרַשְׂתִּיךְ לִי בְּצֶדֶק וּבְמִשְׁפָּט וּבְחֶסֶד וּבְרַחֲמִים; וְאֵרַשְׂתִּיךְ לִי בֶּאֱמוּנָה, וְיָדַעַתְּ אֶת יְיָ.',
            translations: L(
              'I will betroth you to Me forever; I will betroth you to Me in righteousness and justice, in kindness and compassion; I will betroth you to Me in faithfulness, and you shall know the Lord.',
              'Te desposaré conmigo para siempre; te desposaré en justicia, derecho, bondad y misericordia; te desposaré en fidelidad, y conocerás al Señor.',
              'Je te fiancerai à Moi pour toujours ; Je te fiancerai dans la justice, le droit, la bonté et la miséricorde ; Je te fiancerai dans la fidélité, et tu connaîtras l’Éternel.',
              'И обручу тебя Себе навеки; и обручу тебя Себе в правде и правосудии, в милости и милосердии; и обручу тебя Себе в верности, и познаешь Господа.',
              'Und Ich verlobe dich Mir für ewig; Ich verlobe dich Mir in Gerechtigkeit, Recht, Güte und Erbarmen; Ich verlobe dich Mir in Treue, und du wirst den Ewigen erkennen.',
              'Desposar-te-ei comigo para sempre; desposar-te-ei em justiça, retidão, bondade e misericórdia; desposar-te-ei em fidelidade, e conhecerás ao Senhor.'
            ),
          },
        ],
      }
    );

    return {
      titleHebrew: honoree ? `סֵדֶר טַלִּית וּתְפִלִּין — ${honoree}` : 'סֵדֶר עֲטִיפַת טַלִּית וַהֲנָחַת תְּפִלִּין',
      subtitle: L(
        'Step-by-Step Tallit & Tefillin Guide',
        'Guía Paso a Paso de Talit y Tefilín',
        'Guide Étape par Étape du Talit et des Téfiline',
        'Пошаговое руководство: Талит и Тфилин',
        'Schritt-für-Schritt-Anleitung für Tallit & Tefillin',
        'Guia Passo a Passo de Talit e Tefilin'
      ),
      sections,
    };
  },
};

// ============================================================================
// 10. SIMCHAT BAT / BABY GIRL NAMING
// ============================================================================
export const SIMCHAT_BAT_MODULE: LiturgicalModuleDefinition = {
  id: 'simchat_bat',
  category: 'lifecycle',
  storageKey: 'siddur_press_mod_simchat_bat_v1',
  navName: {
    en: 'Simchat Bat / Baby Naming',
    es: 'Simjat Bat (Nombre de Niña)',
    fr: 'Simhat Bat (Nomination Fille)',
    ru: 'Симхат Бат (Наречение дочери)',
    de: 'Simchat Bat (Namensgebung)',
    pt: 'Simchat Bat (Nome de Menina)',
    he: 'זבד הבת / קריאת שם',
  },
  hebrewName: 'סֵדֶר זֶבֶד הַבַּת וּקְרִיאַת שֵׁם',
  menuDescription: 'Baby girl naming ceremony, Mi Sheberach, Shehecheyanu & Birkat HaGomel',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 10.4,
  defaultBackFontSizePt: 10.8,
  defaultLineHeight: 1.4,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'ivory_rose_gold',
  options: [],
  fields: [
    {
      key: 'babyName',
      label: 'Newborn Daughter’s Hebrew Name',
      placeholder: 'פְּלוֹנִית',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'fatherName',
      label: 'Father’s Hebrew Name',
      placeholder: 'פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'motherName',
      label: 'Mother’s Hebrew Name',
      placeholder: 'פְּלוֹנִית',
      dir: 'rtl',
      defaultValue: '',
    },
  ],
  buildContent: (nusach, _options, fields) => {
    const baby = fields.babyName?.trim() || 'פְּלוֹנִית';
    const father = fields.fatherName?.trim() || 'פְּלוֹנִי';
    const mother = fields.motherName?.trim() || 'פְּלוֹנִית';
    const isSephardi = nusach === 'edot_hamizrach' || nusach === 'yemenite';

    return {
      titleHebrew: 'סֵדֶר זֶבֶד הַבַּת וּקְרִיאַת שֵׁם',
      subtitle: L(
        'Simchat Bat — Baby Girl Naming Ceremony',
        'Simjat Bat — Ceremonia de Nombre para Niña',
        'Simhat Bat — Cérémonie de Nomination d’une Fille',
        'Симхат Бат — Церемония наречения имени дочери',
        'Simchat Bat — Namensgebung für ein Mädchen',
        'Simchat Bat — Cerimônia de Nomeação de Menina'
      ),
      sections: [
        {
          id: 'sb_opening',
          code: '1',
          titleHebrew: 'פְּתִיחָה — יוֹנָתִי בְּחַגְוֵי הַסֶּלַע',
          title: L(
            'Opening Verse (Song of Songs 2:14)',
            'Versículo Inicial (Cantar de los Cantares 2:14)',
            'Verset d’Ouverture (Cantique des Cantiques 2:14)',
            'Вступительный стих (Песнь Песней 2:14)',
            'Eingangsvers (Hohelied 2:14)',
            'Versículo de Abertura (Cântico dos Cânticos 2:14)'
          ),
          role: 'highlight',
          defaultEnabled: isSephardi || true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sb_yonati',
              hebrew:
                'יוֹנָתִי בְּחַגְוֵי הַסֶּלַע בְּסֵתֶר הַמַּדְרֵגָה, הַרְאִינִי אֶת מַרְאַיִךְ, הַשְׁמִיעִינִי אֶת קוֹלֵךְ, כִּי קוֹלֵךְ עָרֵב וּמַרְאֵיךְ נָאוֶה.',
              translations: L(
                'My dove in the clefts of the rock, in the covert of the cliff, let me see your face, let me hear your voice; for your voice is sweet and your countenance is lovely.',
                'Paloma mía en las hendiduras de la peña, muéstrame tu rostro, hazme oír tu voz, porque dulce es tu voz y hermoso tu semblante.',
                'Ma colombe dans les fentes du rocher, montre-moi ton visage, fais-moi entendre ta voix, car ta voix est douce et ton visage est charmant.',
                'Голубка моя в ущелье скалы, покажи мне лик твой, дай мне услышать голос твой, ибо голос твой сладок и лик твой прекрасен.',
                'Meine Taube in den Felsenklüften, lass mich dein Antlitz sehen, lass mich deine Stimme hören, denn deine Stimme ist süß und dein Antlitz anmutig.',
                'Pomba minha nas fendas da rocha, mostra-me o teu rosto, faze-me ouvir a tua voz, pois a tua voz é doce e o teu rosto é formoso.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'sb_misheberach',
          code: '2',
          titleHebrew: 'מִי שֶׁבֵּרַךְ לַיּוֹלֶדֶת וְלַבַּת הַנּוֹלָדָה',
          title: L(
            'Mi Sheberach & Naming of the Baby Girl',
            'Mi Sheberaj y Nombramiento de la Bebé',
            'Mi Chébérakh et Nomination de la Fille',
            'Ми Шеберах и наречение имени девочке',
            'Mi Scheberach & Namensgebung',
            'Mi Sheberach e Nomeação da Bebê'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sb_msb',
              hebrew: `מִי שֶׁבֵּרַךְ אֲבוֹתֵינוּ אַבְרָהָם יִצְחָק וְיַעֲקֹב, וְאִמּוֹתֵינוּ שָׂרָה רִבְקָה רָחֵל וְלֵאָה, הוּא יְבָרֵךְ אֶת הָאִשָּׁה הַיּוֹלֶדֶת (${mother}) וְאֶת בִּתָּהּ הַנּוֹלָדָה לָהּ בְּמַזָּל טוֹב, וְיִקָּרֵא שְׁמָהּ בְּיִשְׂרָאֵל: ${baby} בַּת ${father} וְ${mother}. יִזְכּוּ אָבִיהָ וְאִמָּהּ לְגַדְּלָהּ לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, וְנֹאמַר אָמֵן. [קָהָל: אָמֵן]`,
              translations: L(
                'May He Who blessed our patriarchs Abraham, Isaac, and Jacob, and our matriarchs Sarah, Rebecca, Rachel, and Leah, bless the mother who has given birth and her newborn daughter in good fortune, and let her name be called in Israel. May her father and mother merit to raise her to Torah, to the wedding canopy, and to good deeds. And let us say: Amen. [Cong.: Amen]',
                'Quien bendijo a nuestros patriarcas y matriarcas bendiga a la madre y a su hija recién nacida con buena fortuna, y sea llamado su nombre en Israel. Que sus padres tengan el mérito de criarla para la Torá, la Jupá y las buenas acciones. Amén.',
                'Celui qui a béni nos patriarches et matriarches bénisse la mère et sa fille nouveau-née sous d’heureux auspices, et que son nom soit proclamé en Israël. Puissent ses parents la guider vers la Torah, la Houppa et les bonnes actions. Amen.',
                'Благословивший праотцев и праматерей наших да благословит роженицу и новорождённую дочь её на добрую судьбу, и да наречётся имя её в Израиле. Да удостоятся родители вырастить её к Торе, хупе и добрым делам. Амен.',
                'Der unsere Erzväter und Erzmütter segnete, segne die Mutter und ihre neugeborene Tochter zum guten Glück, und ihr Name werde in Israel gerufen. Mögen ihre Eltern sie zu Tora, Chuppa und guten Taten erziehen. Amen.',
                'Aquele que abençoou nossos patriarcas e matriarcas abençoe a mãe e sua filha recém-nascida com boa sorte, e seja chamado seu nome em Israel. Que seus pais tenham o mérito de criá-la para a Torá, Chupá e boas ações. Amém.'
              ),
            },
          ],
        },
        {
          id: 'sb_blessings',
          code: '3',
          titleHebrew: 'בִּרְכַּת שֶׁהֶחֱיָנוּ, הַגּוֹמֵל וּבִרְכַּת הַבָּנוֹת',
          title: L(
            'Shehecheyanu, Birkat HaGomel & Blessing the Daughter',
            'Shehejeyanu, Birkat HaGomel y Bendición a la Hija',
            'Chéhéhéyanou, Birkat HaGomel & Bénédiction',
            'Шегехеяну, Биркат а-Гомель и благословение дочери',
            'Schehechejanu, Birkat HaGomel & Kindersegen',
            'Shehecheyanu, Birkat HaGomel e Bênção da Filha'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'sb_shehech',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has kept us alive, sustained us, and brought us to this season. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos mantuviste con vida y nos hiciste llegar a este momento. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as fait vivre et parvenir à ce moment. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, даровавший нам жизнь и доведший нас до этого времени. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns am Leben erhalten und diese Zeit erreichen ließ. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos mantiveste vivos e nos fizeste chegar a este momento. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'sb_daughter_blessing',
              hebrew:
                'יְשִׂימֵךְ אֱלֹהִים כְּשָׂרָה רִבְקָה רָחֵל וְלֵאָה. יְבָרֶכְךָ יְיָ וְיִשְׁמְרֶךָ. יָאֵר יְיָ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ. יִשָּׂא יְיָ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.',
              translations: L(
                'May God make you like Sarah, Rebecca, Rachel, and Leah. May the Lord bless you and safeguard you; may the Lord shine His face upon you and be gracious to you; may the Lord turn His face to you and grant you peace.',
                'Que Dios te haga como Sara, Rebeca, Raquel y Lea. Te bendiga el Señor y te guarde; haga resplandecer Su rostro sobre ti y te conceda paz.',
                'Que Dieu te rende semblable à Sarah, Rébecca, Rachel et Léa. Que l’Éternel te bénisse, te garde et t’accorde la paix.',
                'Да сделает тебя Бог подобной Саре, Ривке, Рахели и Лее. Да благословит тебя Господь и сохранит тебя и дарует тебе мир.',
                'Gott mache dich wie Sara, Rebekka, Rahel und Lea. Der Ewige segne dich, behüte dich und schenke dir Frieden.',
                'Que Deus te faça como Sara, Rebeca, Raquel e Lia. O Senhor te abençoe, te guarde e te conceda a paz.'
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
// 11. PIDYON HABEN (REDEMPTION OF THE FIRSTBORN)
// ============================================================================
export const PIDYON_HABEN_MODULE: LiturgicalModuleDefinition = {
  id: 'pidyon_haben',
  category: 'lifecycle',
  storageKey: 'siddur_press_mod_pidyon_haben_v1',
  navName: {
    en: 'Pidyon HaBen',
    es: 'Pidión HaBen (Primogénito)',
    fr: 'Pidyon HaBen (Premier-Né)',
    ru: 'Пидьон а-Бен (Выкуп первенца)',
    de: 'Pidjon HaBen (Erstgeborener)',
    pt: 'Pidyon HaBen (Primogênito)',
    he: 'פדיון הבן',
  },
  hebrewName: 'סֵדֶר פִּדְיוֹן הַבֵּן',
  menuDescription: 'Color-coded Father & Kohen ceremony handout with blessings & wine',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 9.8,
  defaultBackFontSizePt: 10.4,
  defaultLineHeight: 1.36,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  roleLegend: [
    {
      role: 'father',
      labelHebrew: 'הָאָב',
      label: L('Father', 'Padre', 'Père', 'Отец', 'Vater', 'Pai'),
    },
    {
      role: 'kohen',
      labelHebrew: 'הַכֹּהֵן',
      label: L('Kohen', 'Kohen', 'Kohen', 'Коэн', 'Kohen', 'Kohen'),
    },
    {
      role: 'congregation',
      labelHebrew: 'קָהָל',
      label: L('Guests', 'Invitados', 'Invités', 'Гости', 'Gäste', 'Convidados'),
    },
  ],
  options: [],
  fields: [
    {
      key: 'babyName',
      label: 'Baby’s Hebrew Name',
      placeholder: 'פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'fatherName',
      label: 'Father’s Name (optional)',
      placeholder: 'פְּלוֹנִי',
      dir: 'rtl',
      defaultValue: '',
    },
    {
      key: 'kohenName',
      label: 'Kohen’s Name (optional)',
      placeholder: 'הַכֹּהֵן',
      dir: 'rtl',
      defaultValue: '',
    },
  ],
  buildContent: (_nusach, _options, fields) => {
    const baby = fields.babyName?.trim() || 'הַיֶּלֶד';
    return {
      titleHebrew: 'סֵדֶר פִּדְיוֹן הַבֵּן',
      subtitle: L(
        'Ceremony of the Redemption of the Firstborn Son',
        'Ceremonia de Redención del Primogénito',
        'Cérémonie du Rachat du Premier-Né',
        'Церемония выкупа первенца (Пидьон а-Бен)',
        'Auslösung des Erstgeborenen (Pidjon HaBen)',
        'Cerimônia do Resgate do Primogênito'
      ),
      sections: [
        {
          id: 'ph_dialogue',
          code: '1',
          titleHebrew: 'דּוּ־שִׂיחַ בֵּין הָאָב לַכֹּהֵן',
          title: L(
            'Dialogue Between Father & Kohen',
            'Diálogo entre el Padre y el Kohen',
            'Dialogue entre le Père et le Kohen',
            'Диалог отца и коэна',
            'Dialog zwischen Vater & Kohen',
            'Diálogo entre o Pai e o Kohen'
          ),
          whenSaidHebrew: 'נֶעֱרָךְ בַּיּוֹם הַ־31 לְלֵדַת בֵּן בְּכוֹר (פֶּטֶר רֶחֶם לְאִמּוֹ יִשְׂרְאֵלִית) עִם חֲמִשָּׁה סְלָעִים שֶׁל כֶּסֶף.',
          whenSaid: L(
            'Held on the 31st day of a firstborn son’s life using five silver coins (~96–100g pure silver).',
            'Se celebra el día 31 de vida del primogénito con cinco monedas de plata.',
            'Célébrée le 31e jour de vie du premier-né avec cinq pièces d’argent.',
            'Проводится на 31-й день жизни первенца с пятью серебряными монетами.',
            'Findet am 31. Lebenstag des Erstgeborenen mit fünf Silbermünzen statt.',
            'Realizada no 31º dia de vida do primogênito com cinco moedas de prata.'
          ),
          role: 'default',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ph_f1',
              role: 'father',
              roleLabelHebrew: 'הָאָב מֵבִיא אֶת הַבֵּן לַכֹּהֵן וְאוֹמֵר:',
              roleLabel: L('Father presents the child:', 'El padre presenta al niño:', 'Le père présente l’enfant :', 'Отец подносит младенца:', 'Der Vater stellt das Kind vor:', 'O pai apresenta o filho:'),
              hebrew: `זֶה בְּנִי בְּכוֹרִי (${baby}) הוּא פֶּטֶר רֶחֶם לְאִמּוֹ, וְהַקָּדוֹשׁ בָּרוּךְ הוּא צִוָּה לִפְדּוֹתוֹ, שֶׁנֶּאֱמַר: וּפְדוּיָו מִבֶּן חֹדֶשׁ תִּפְדֶּה בְּעֶרְכְּךָ כֶּסֶף חֲמֵשֶׁת שְׁקָלִים בְּשֶׁקֶל הַקֹּדֶשׁ.`,
              translations: L(
                'This is my firstborn son, the firstborn of his mother, and the Holy One, blessed be He, commanded us to redeem him, as it is written: "From one month old you shall redeem him for five shekels of silver."',
                'Este es mi hijo primogénito, y el Santo, bendito sea, nos ordenó redimirlo por cinco siclos de plata.',
                'Voici mon fils premier-né, et le Saint, béni soit-Il, nous a ordonné de le racheter pour cinq sicles d’argent.',
                'Это мой сын-первенец, и Всевышний повелел выкупить его за пять священных шекелей серебра.',
                'Dies ist mein erstgeborener Sohn, und der Heilige, gelobt sei Er, gebot uns, ihn mit fünf Silberschekeln auszulösen.',
                'Este é meu filho primogênito, e o Santo, bendito seja, nos ordenou resgatá-lo por cinco siclos de prata.'
              ),
              compact: true,
            },
            {
              id: 'ph_k1',
              role: 'kohen',
              roleLabelHebrew: 'הַכֹּהֵן שׁוֹאֵל:',
              roleLabel: L('Kohen asks:', 'El Kohen pregunta:', 'Le Kohen demande :', 'Коэн спрашивает:', 'Der Kohen fragt:', 'O Kohen pergunta:'),
              hebrew:
                'מַאי בָּעֵית טְפֵי, לִתֵּן לִי בִּנְךָ בְּכוֹרְךָ שֶׁהוּא פֶּטֶר רֶחֶם לְאִמּוֹ, אוֹ בָּעֵית לִפְדּוֹתוֹ בְּעַד חָמֵשׁ סְלָעִים כַּדִּמְחֻיַּבְתָּ מִדְּאוֹרַיְתָא?',
              translit: {
                sephardi:
                  "Mai ba'it t'fei, litein li bincha bechorcha shehu peter rechem l'imo, o ba'it lifdoto b'ad chamesh s'la'im kadimchuyavta mid'orayta?",
                ashkenazi:
                  "Mai bo'is t'fei, litein li bincho bechorcho shehu peter rechem l'imo, o bo'is lifdoso b'ad chomeish s'lo'im kadimchuyavto mid'orayso?",
                cyrillic:
                  'Май баит тфей, литен ли бинха бехорха шегу петер рехем ле-имо, о баит лифдото беад хамеш слаим кадимхуявта мидэорайта?',
              },
              translations: L(
                'Which do you prefer: to give me your firstborn son, or to redeem him for five silver sela’im as you are obligated by the Torah?',
                '¿Qué prefieres: entregarme a tu hijo primogénito o redimirlo por cinco monedas de plata como ordena la Torá?',
                'Que préfères-tu : me remettre ton fils premier-né, ou le racheter pour cinq pièces d’argent selon la Torah ?',
                'Что ты предпочитаешь: отдать мне своего сына-первенца или выкупить его за пять серебряных монет по закону Торы?',
                'Was ziehst du vor: mir deinen erstgeborenen Sohn zu überlassen oder ihn für fünf Silbermünzen gemäß der Tora auszulösen?',
                'O que preferes: entregar-me teu filho primogênito ou resgatá-lo por cinco moedas de prata conforme a Torá?'
              ),
              compact: true,
            },
            {
              id: 'ph_f2',
              role: 'father',
              roleLabelHebrew: 'הָאָב מֵשִׁיב:',
              roleLabel: L('Father replies:', 'El padre responde:', 'Le père répond :', 'Отец отвечает:', 'Der Vater antwortet:', 'O pai responde:'),
              hebrew:
                'חָפֵץ אֲנִי לִפְדּוֹת אֶת בְּנִי, וְהֵילָךְ דְּמֵי פִּדְיוֹנוֹ כַּדִּמְחֻיַּבְנָא מִדְּאוֹרַיְתָא.',
              translations: L(
                'I wish to redeem my son, and here is the price of his redemption as I am obligated by the Torah.',
                'Deseo redimir a mi hijo, y aquí tienes el precio de su redención según la Torá.',
                'Je désire racheter mon fils, et voici le prix de son rachat selon la Torah.',
                'Я желаю выкупить моего сына, и вот выкупная плата по закону Торы.',
                'Ich möchte meinen Sohn auslösen, und hier ist das Lösegeld gemäß der Tora.',
                'Desejo resgatar meu filho, e eis aqui o valor do seu resgate conforme a Torá.'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'ph_blessings',
          code: '2',
          titleHebrew: 'בִּרְכוֹת הָאָב (עַל פִּדְיוֹן הַבֵּן וְשֶׁהֶחֱיָנוּ)',
          title: L(
            'Father’s Blessings (While Holding the Silver)',
            'Bendiciones del Padre',
            'Bénédictions du Père',
            'Благословения отца',
            'Segenssprüche des Vaters',
            'Bênçãos do Pai'
          ),
          role: 'father',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ph_fb1',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ עַל פִּדְיוֹן הַבֵּן. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who sanctified us with His commandments and commanded us regarding the redemption of a son. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos ordenó sobre la redención del primogénito. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné le rachat du premier-né. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам о выкупе первенца. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns die Auslösung des Sohnes geboten hat. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste sobre o resgate do filho. [Cong.: Amém]'
              ),
              compact: true,
            },
            {
              id: 'ph_fb2',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has kept us alive, sustained us, and brought us to this season. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, que nos mantuviste con vida y nos hiciste llegar a este momento. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, qui nous as fait vivre et parvenir à ce moment. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, даровавший нам жизнь и доведший нас до этого времени. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, der uns am Leben erhalten und diese Zeit erreichen ließ. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, que nos mantiveste vivos e nos fizeste chegar a este momento. [Cong.: Amém]'
              ),
              compact: true,
            },
          ],
        },
        {
          id: 'ph_kohen_closing',
          code: '3',
          titleHebrew: 'קַבָּלַת הַפִּדְיוֹן וּבִרְכַּת הַכֹּהֵן',
          title: L(
            'Kohen’s Declaration, Priestly Blessing & Wine',
            'Declaración del Kohen, Bendición y Vino',
            'Déclaration du Kohen, Bénédiction & Vin',
            'Принятие выкупа, благословение коэна и вино',
            'Erklärung des Kohen, Priestersegen & Wein',
            'Declaração do Kohen, Bênção e Vinho'
          ),
          role: 'kohen',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'ph_k2',
              rubricHebrew: 'הַכֹּהֵן לוֹקֵחַ אֶת הַכֶּסֶף, מַקִּיפוֹ מֵעַל רֹאשׁ הַתִּינוֹק וְאוֹמֵר:',
              rubric: L(
                'The Kohen accepts the silver, passes it over the child’s head, and declares:',
                'El Kohen recibe la plata, la pasa sobre el bebé y declara:',
                'Le Kohen reçoit l’argent, le passe au-dessus de l’enfant et déclare :',
                'Коэн принимает серебро, обводит над головой ребёнка и произносит:',
                'Der Kohen nimmt das Silber, führt es über das Haupt des Kindes und spricht:',
                'O Kohen recebe a prata, passa sobre a cabeça do bebê e declara:'
              ),
              hebrew:
                'זֶה תַּחַת זֶה, זֶה חִלּוּף זֶה, זֶה מָחוּל עַל זֶה, וְיִכָּנֵס זֶה הַבֵּן לְחַיִּים לְתוֹרָה וּלְיִרְאַת שָׁמָיִם. יְהִי רָצוֹן שֶׁכְּשֵׁם שֶׁנִּכְנַס לַפִּדְיוֹן כֵּן יִכָּנֵס לְתוֹרָה וּלְחֻפָּה וּלְמַעֲשִׂים טוֹבִים, אָמֵן. יְבָרֶכְךָ יְיָ וְיִשְׁמְרֶךָ; יָאֵר יְיָ פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ; יִשָּׂא יְיָ פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם.',
              translations: L(
                'This is instead of that, this is in exchange for that, this is remitted for that. May this child enter into life, Torah, and reverence of Heaven. Just as he has entered into redemption, so may he enter into Torah, the wedding canopy, and good deeds. Amen. May the Lord bless you and safeguard you, shine His face upon you, and grant you peace.',
                'Esto en lugar de aquello, esto a cambio de aquello. Entre este niño a la vida, la Torá, la Jupá y buenas obras. Amén. El Señor te bendiga, te guarde y te conceda paz.',
                'Ceci à la place de cela, ceci en échange de cela. Que cet enfant entre dans la vie, la Torah, la Houppa et les bonnes actions. Amen. Que l’Éternel te bénisse et t’accorde la paix.',
                'Это вместо этого, это взамен этого. Да войдёт этот сын в жизнь, Тору, хупу и добрые дела. Амен. Да благословит тебя Господь, сохранит тебя и дарует тебе мир.',
                'Dies anstelle von jenem, dies im Austausch für jenes. Möge dieses Kind in Leben, Tora, Chuppa und gute Taten eintreten. Amen. Der Ewige segne dich, behüte dich und gebe dir Frieden.',
                'Isto em lugar daquilo, isto em troca daquilo. Que este filho entre na vida, na Torá, na Chupá e nas boas obras. Amém. O Senhor te abençoe, te guarde e te dê a paz.'
              ),
              compact: true,
            },
            {
              id: 'ph_wine',
              hebrew: 'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, בּוֹרֵא פְּרִי הַגָּפֶן. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Creator of the fruit of the vine. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Creador del fruto de la vid. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Créateur du fruit de la vigne. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Творящий плод виноградной лозы. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, Schöpfer der Frucht des Weinstocks. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Criador do fruto da videira. [Cong.: Amém]'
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
// 12. MEZUZAH & CHANUKAT HABAYIT (HOUSEWARMING)
// ============================================================================
export const MEZUZAH_HOME_MODULE: LiturgicalModuleDefinition = {
  id: 'mezuzah_home',
  category: 'lifecycle',
  storageKey: 'siddur_press_mod_mezuzah_home_v1',
  navName: {
    en: 'Mezuzah & Birkat HaBayit',
    es: 'Mezuzá y Birkat HaBayit',
    fr: 'Mézouza & Birkat HaBayit',
    ru: 'Мезуза и Биркат а-Баит',
    de: 'Mesusa & Birkat HaBajit',
    pt: 'Mezuzá e Birkat HaBayit',
    he: 'מזוזה וברכת הבית',
  },
  hebrewName: 'קְבִיעַת מְזוּזָה וּבִרְכַּת הַבַּיִת',
  menuDescription: 'Mezuzah affixing blessing, Birkat HaBayit & Chanukat HaBayit keepsake',
  defaultOrientation: 'portrait',
  defaultPrintSides: 'single',
  defaultLayoutMode: 'single',
  defaultFontSizePt: 11.2,
  defaultBackFontSizePt: 11.0,
  defaultLineHeight: 1.44,
  defaultColorCoded: true,
  defaultShowWhenSaid: true,
  defaultPresetId: 'jerusalem_stone',
  options: [
    {
      key: 'includeShehecheyanu',
      label: 'Include Shehecheyanu (New Home)',
      kind: 'toggle',
      defaultValue: 'true',
    },
  ],
  fields: [
    {
      key: 'familyName',
      label: 'Family Name for Birkat HaBayit (optional)',
      placeholder: 'מִשְׁפַּחַת...',
      dir: 'rtl',
      defaultValue: '',
    },
  ],
  buildContent: (nusach, options, fields) => {
    const family = fields.familyName?.trim();
    const showShehech = options.includeShehecheyanu !== 'false';
    const isUprightCustom = nusach === 'edot_hamizrach' || nusach === 'yemenite';

    return {
      titleHebrew: family ? `בִּרְכַּת הַבַּיִת — ${family}` : 'קְבִיעַת מְזוּזָה וּבִרְכַּת הַבַּיִת',
      subtitle: L(
        'Mezuzah Ceremony & Blessing for the Home',
        'Ceremonia de Mezuzá y Bendición del Hogar',
        'Pose de Mézouza et Bénédiction du Foyer',
        'Установка мезузы и Благословение дома',
        'Mesusa-Anbringung & Haussegen',
        'Cerimônia de Mezuzá e Bênção do Lar'
      ),
      sections: [
        {
          id: 'mz_blessing',
          code: '1',
          titleHebrew: 'בִּרְכַּת קְבִיעַת מְזוּזָה',
          title: L(
            'Blessing Upon Affixing a Mezuzah',
            'Bendición al Fijar la Mezuzá',
            'Bénédiction lors de la Pose de la Mézouza',
            'Благословение при установке мезузы',
            'Segen beim Anbringen einer Mesusa',
            'Bênção ao Afixar a Mezuzá'
          ),
          whenSaidHebrew: isUprightCustom
            ? 'קוֹבְעִים בַּשְּׁלִישׁ הָעֶלְיוֹן שֶׁל הַמְּזוּזָה הַיְּמָנִית בַּכְּנִיסָה (לְמִנְהַג סְפָרַד וְתֵימָן זָקוּף אוֹ בַּאֲלַכְסוֹן). בְּרָכָה אַחַת פּוֹטֶרֶת כָּל הַמְּזוּזוֹת שֶׁקּוֹבְעִים בְּאוֹתוֹ זְמַן.'
            : 'קוֹבְעִים בַּשְּׁלִישׁ הָעֶלְיוֹן שֶׁל הַמְּזוּזָה הַיְּמָנִית בַּכְּנִיסָה בַּאֲלַכְסוֹן (רֹאשָׁהּ כְּלַפֵּי פְּנִים הַבַּיִת). בְּרָכָה אַחַת פּוֹטֶרֶת אֶת כָּל הַמְּזוּזוֹת שֶׁקּוֹבְעִים בְּבַת אַחַת.',
          whenSaid: L(
            isUprightCustom
              ? 'Affix on the upper third of the right doorpost as you enter (upright or slanted). One blessing covers all mezuzot affixed immediately thereafter.'
              : 'Affix on the upper third of the right doorpost as you enter, angled inward toward the room. One blessing covers all mezuzot affixed right away.',
            'Fijar en el tercio superior del marco derecho al entrar. Una bendición cubre todas las mezuzot fijadas en ese momento.',
            'Fixer au tiers supérieur du montant droit en entrant. Une seule bénédiction couvre toutes les mézouzot posées à la suite.',
            'Закрепить в верхней трети правого косяка при входе. Одно благословение относится ко всем мезузам, устанавливаемым сразу.',
            'Im oberen Drittel des rechten Türpfostens beim Eintreten anbringen. Ein Segen gilt für alle sofort angebrachten Mesusot.',
            'Fixar no terço superior do umbral direito ao entrar. Uma bênção cobre todas as mezuzot afixadas em seguida.'
          ),
          role: 'blessing',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'mz_b1',
              hebrew:
                'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, אֲשֶׁר קִדְּשָׁנוּ בְּמִצְוֹתָיו וְצִוָּנוּ לִקְבּוֹעַ מְזוּזָה. [קָהָל: אָמֵן]',
              translations: L(
                'Blessed are You, Lord our God, King of the universe, Who has sanctified us with His commandments and commanded us to affix a Mezuzah. [Cong.: Amen]',
                'Bendito eres Tú, Señor nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó fijar una Mezuzá. [Cong.: Amén]',
                'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous as ordonné de fixer une Mézouza. [Ass.: Amen]',
                'Благословен Ты, Господь, Бог наш, Владыка вселенной, повелевший нам прикреплять мезузу. [Общ.: Амен]',
                'Gepriesen seist Du, Ewiger, unser Gott, König der Welt, der uns geboten hat, eine Mesusa anzubringen. [Gem.: Amen]',
                'Bendito sejas Tu, Senhor nosso Deus, Rei do universo, que nos ordenaste afixar uma Mezuzá. [Cong.: Amém]'
              ),
            },
            ...(showShehech
              ? [
                  {
                    id: 'mz_shehech',
                    rubricHebrew: 'בְּקְבִיעַת מְזוּזָה בְּבַיִת חָדָשׁ (לַנּוֹהֲגִים לְבָרֵךְ):',
                    rubric: L(
                      'When moving into a newly purchased home (or over a new fruit/garment):',
                      'Al mudarse a un hogar nuevo:',
                      'Lors de l’emménagement dans une nouvelle maison :',
                      'При переезде в новый дом:',
                      'Beim Einzug in ein neues Haus:',
                      'Ao mudar-se para um novo lar:'
                    ),
                    hebrew:
                      'בָּרוּךְ אַתָּה יְיָ אֱלֹהֵינוּ מֶלֶךְ הָעוֹלָם, שֶׁהֶחֱיָנוּ וְקִיְּמָנוּ וְהִגִּיעָנוּ לַזְּמַן הַזֶּה.',
                    translations: L(
                      'Blessed are You, Lord our God, King of the universe, Who has kept us alive, sustained us, and brought us to this season.',
                      'Bendito eres Tú, Señor nuestro Dios, que nos mantuviste con vida y nos hiciste llegar a este momento.',
                      'Béni sois-Tu, Éternel notre Dieu, qui nous as fait vivre et parvenir à ce moment.',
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
          id: 'birkat_habayit',
          code: '2',
          titleHebrew: 'בִּרְכַּת הַבַּיִת',
          title: L(
            'Birkat HaBayit — Blessing for the Home',
            'Birkat HaBayit — Bendición del Hogar',
            'Birkat HaBayit — Bénédiction du Foyer',
            'Биркат а-Баит — Благословение дома',
            'Birkat HaBajit — Haussegen',
            'Birkat HaBayit — Bênção do Lar'
          ),
          role: 'leader',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'bh_text',
              hebrew:
                'בְּזֶה הַשַּׁעַר לֹא יָבוֹא צַעַר. בְּזֹאת הַדִּירָה לֹא תָבוֹא צָרָה. בְּזֹאת הַדֶּלֶת לֹא תָבוֹא בֶּהָלָה. בְּזֹאת הַמַּחְלָקָה לֹא תָבוֹא מַחֲלֹקֶת. בְּזֶה הַמָּקוֹם תְּהִי בְּרָכָה וְשָׁלוֹם.',
              translations: L(
                'Let no sorrow come through this gate. Let no trouble come into this dwelling. Let no fright come through this door. Let no discord come into this home. May this place be filled with blessing and peace.',
                'Por este portón no entrará tristeza; en esta morada no habrá angustia; por esta puerta no entrará temor; en este hogar no habrá discordia; en este lugar reinarán la bendición y la paz.',
                'Par ce seuil n’entrera nulle tristesse ; dans cette demeure nulle épreuve ; par cette porte nulle frayeur ; en ce foyer nulle discorde ; en ce lieu régneront la bénédiction et la paix.',
                'Через эти врата да не войдёт печаль; в это жилище да не войдёт беда; через эту дверь да не войдёт тревога; в этом доме да не будет раздора; на этом месте да пребудут благословение и мир.',
                'Durch dieses Tor trete kein Kummer; in diese Wohnung komme keine Not; durch diese Tür trete kein Schrecken; in diesem Heim herrsche kein Streit; an diesem Ort seien Segen und Frieden.',
                'Por este portal não entrará tristeza; nesta morada não haverá aflição; por esta porta não entrará temor; neste lar não haverá discórdia; neste lugar reinarão a bênção e a paz.'
              ),
            },
          ],
        },
        {
          id: 'chanukat_psalm30',
          code: '3',
          titleHebrew: 'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת (תְּהִלִּים ל׳)',
          title: L(
            'Psalm 30 — Dedication of the House (Opening Verses)',
            'Salmo 30 — Dedicación de la Casa',
            'Psaume 30 — Inauguration de la Maison',
            'Псалом 30 — Освящение дома',
            'Psalm 30 — Einweihung des Hauses',
            'Salmo 30 — Dedicação da Casa'
          ),
          role: 'highlight',
          defaultEnabled: true,
          defaultPage: 1,
          paragraphs: [
            {
              id: 'bh_p30',
              hebrew:
                'מִזְמוֹר שִׁיר חֲנֻכַּת הַבַּיִת לְדָוִד. אֲרוֹמִמְךָ יְיָ כִּי דִלִּיתָנִי וְלֹא שִׂמַּחְתָּ אֹיְבַי לִי. יְיָ אֱלֹהָי שִׁוַּעְתִּי אֵלֶיךָ וַתִּרְפָּאֵנִי. יְיָ יִשְׁמָר צֵאתְךָ וּבוֹאֶךָ מֵעַתָּה וְעַד עוֹלָם.',
              translations: L(
                'A psalm, a song for the dedication of the House, by David. I will exalt You, O Lord, for You have lifted me up. Lord my God, I cried out to You and You healed me. May the Lord guard your going out and your coming in from now and forever.',
                'Salmo y cántico para la dedicación de la Casa, de David. Te exaltaré, Señor, porque me has levantado. El Señor guardará tu salida y tu entrada desde ahora y para siempre.',
                'Psaume, cantique pour l’inauguration de la Maison, de David. Je T’exalte, Éternel, car Tu m’as relevé. L’Éternel gardera ton départ et ton arrivée dès maintenant et à jamais.',
                'Псалом, песнь освящения дома Давидова. Превознесу Тебя, Господь, ибо Ты поднял меня. Господь сохранит исход твой и приход твой отныне и вовек.',
                'Ein Psalm, ein Lied zur Einweihung des Hauses, von David. Ich erhebe Dich, Ewiger, denn Du hast mich emporgezogen. Der Ewige behüte deinen Ausgang und Eingang von nun an bis in Ewigkeit.',
                'Salmo, cântico para a dedicação da Casa, de David. Exaltar-Te-ei, Senhor, pois me levantaste. O Senhor guardará a tua saída e a tua entrada desde agora e para sempre.'
              ),
              compact: true,
            },
          ],
        },
      ],
    };
  },
};

export const LIFECYCLE_MODULES: LiturgicalModuleDefinition[] = [
  TEFILLIN_TALLIT_MODULE,
  SIMCHAT_BAT_MODULE,
  PIDYON_HABEN_MODULE,
  MEZUZAH_HOME_MODULE,
];
