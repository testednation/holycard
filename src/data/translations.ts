import { TranslationLanguage } from './languages';

type LangDict = Record<Exclude<TranslationLanguage, 'en'>, string>;

/**
 * Semantic liturgical translation catalog in Spanish (es), French (fr),
 * Russian (ru), German (de), and Portuguese (pt).
 * English ('en') returns the original canonical English string directly.
 */
const LITURGY_TRANSLATIONS: Record<string, LangDict> = {
  // ─── Card Subtitles & Section Titles ─────────────────────────────────────────
  'sub_bracha_both': {
    es: 'Birkot HaShajar y Kriat Shemá',
    fr: 'Birkot HaChakhar & Kéyat Chéma',
    ru: 'Утренние благословения и Шма',
    de: 'Birkot HaSchachar & Schma Jisrael',
    pt: 'Birkot HaShachar e Kriat Shemá',
  },
  'sub_birkot_only': {
    es: 'Bendiciones de la Mañana · Birkot HaShajar',
    fr: 'Bénédictions du Matin · Birkot HaChakhar',
    ru: 'Утренние благословения · Биркот а-Шахар',
    de: 'Morgen-Segenssprüche · Birkot HaSchachar',
    pt: 'Bênçãos da Manhã · Birkot HaShachar',
  },
  'sub_aliyah_hagomel': {
    es: 'Bendiciones de Aliyá a la Torá y Birkat HaGomel',
    fr: 'Bénédictions de la Montée à la Torah & Birkat HaGomel',
    ru: 'Благословения на Тору (Алия) и Биркат а-Гомель',
    de: 'Tora-Alija Segenssprüche & Birkat HaGomel',
    pt: 'Bênçãos da Aliyá à Torá e Birkat HaGomel',
  },
  'sub_shema_only': {
    es: 'Kriat Shemá · Las Tres Secciones',
    fr: 'Kéyat Chéma · Les Trois Parachiot',
    ru: 'Шма Исраэль · Три отрывка',
    de: 'Schma Jisrael · Die Drei Abschnitte',
    pt: 'Kriat Shemá · As Três Seções',
  },
  'sub_kiddush': {
    es: 'Shalom Aleijem, Eshet Jayil y Kidush de Shabat y Yom Tov',
    fr: 'Chalom Alékhem, Échet ’Haïl, Kiddouch Chabbat & Yom Tov',
    ru: 'Шалом Алейхем, Эшет Хаиль, Кидуш на Шаббат и Йом Тов',
    de: 'Schalom Alechem, Eschet Chajil, Schabbat- & Jom-Tov-Kiddusch',
    pt: 'Shalom Aleichem, Eshet Chayil, Kidush de Shabat e Yom Tov',
  },
  'sub_misheberach': {
    es: 'Mi Sheberaj por los Enfermos · Hombre, Mujer y Plurales',
    fr: 'Mi Chébérakh pour les Malades · Homme, Femme & Pluriels',
    ru: 'Ми Шеберах за больных · Мужчина, Женщина и мн. число',
    de: 'Mi Scheberach für Kranke · Mann, Frau & Pluralformen',
    pt: 'Mi Sheberach pelos Doentes · Homem, Mulher e Plurais',
  },

  // ─── Bracha & Shema Titles & Prayers ─────────────────────────────────────────
  'title_birkot_hashachar': {
    es: 'Birkot HaShajar',
    fr: 'Birkot HaChakhar',
    ru: 'Утренние благословения',
    de: 'Birkot HaSchachar',
    pt: 'Birkot HaShachar',
  },
  'title_shema': {
    es: 'Kriat Shemá',
    fr: 'Kéyat Chéma',
    ru: 'Чтение Шма',
    de: 'Schma Jisrael',
    pt: 'Kriat Shemá',
  },
  'title_modeh_ani': {
    es: 'Modé Aní',
    fr: 'Modé Ani',
    ru: 'Моде Ани',
    de: 'Mode Ani',
    pt: 'Modê Ani',
  },
  'modeh_ani': {
    es: 'Te agradezco a Ti, Rey viviente y eterno, porque has devuelto mi alma dentro de mí con misericordia; grande es Tu fidelidad.',
    fr: 'Je Te rends grâce, Roi vivant et éternel, de m’avoir rendu mon âme avec miséricorde ; grande est Ta fidélité.',
    ru: 'Благодарю Тебя, Царь живой и вечный, за то, что Ты по милосердию Своему вернул мне душу мою; велика вера Твоя.',
    de: 'Ich danke Dir, lebendiger und ewiger König, dass Du mir meine Seele in Barmherzigkeit zurückgegeben hast; groß ist Deine Treue.',
    pt: 'Agradeço a Ti, Rei vivo e eterno, pois restituíste minha alma dentro de mim com misericórdia; grande é a Tua fidelidade.',
  },
  'title_netilat_yadayim': {
    es: 'Lavado de Manos (Netilat Yadáim)',
    fr: 'Ablution des Mains (Nétilat Yadaïm)',
    ru: 'Омовение рук (Нетилат Ядаим)',
    de: 'Händewaschen (Netilat Jadajim)',
    pt: 'Lavagem das Mãos (Netilat Yadayim)',
  },
  'netilat_yadayim': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó sobre el lavado de manos.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a sanctifiés par Ses commandements et nous a ordonné l’ablution des mains.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, освятивший нас Своими заповедями и повелевший нам омовение рук.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns durch Seine Gebote geheiligt und uns das Händewaschen geboten hat.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos santificou com Seus mandamentos e nos ordenou sobre a lavagem das mãos.',
  },
  'title_torah_tzivah': {
    es: 'Torá Tzivá Lanu Moshé',
    fr: 'Torah Tsiva Lanou Moché',
    ru: 'Тора Цива Лану Моше',
    de: 'Tora Ziwa Lanu Mosche',
    pt: 'Torá Tzivá Lanu Moshê',
  },
  'torah_tzivah': {
    es: 'La Torá que nos ordenó Moisés es herencia de la congregación de Jacob.',
    fr: 'La Torah que Moïse nous a prescrite est l’héritage de l’assemblée de Jacob.',
    ru: 'Тору заповедал нам Моше — наследие общине Яакова.',
    de: 'Die Tora hat uns Mosche geboten, ein Erbe für die Gemeinde Jakobs.',
    pt: 'A Torá que Moisés nos ordenou é herança da congregação de Jacó.',
  },
  'title_asher_yatzar': {
    es: 'Asher Yatzar',
    fr: 'Acher Yatsar',
    ru: 'Ашер Яцар',
    de: 'Ascher Jazar',
    pt: 'Asher Yatzar',
  },
  'asher_yatzar': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que formó al ser humano con sabiduría y creó en él numerosos orificios y cavidades. Es sabido ante Tu Trono de Gloria que si uno de ellos se abriera o se obstruyera, sería imposible subsistir. Bendito eres Tú, Eterno, que sana a toda carne y obra maravillas.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui a formé l’homme avec sagesse et créé en lui de nombreux orifices et cavités. Il est connu devant Ton Trône de Gloire que si l’un d’eux s’ouvrait ou s’obstruait, il serait impossible de subsister. Béni sois-Tu, Éternel, qui guérit toute chair et accomplit des merveilles.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, сотворивший человека с мудростью и создавший в нём множество отверстий и полостей. Известно пред Престолом Славы Твоей, что если откроется одно из них или закроется, невозможно будет существовать. Благословен Ты, Господь, исцеляющий всякую плоть и творящий чудеса.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der den Menschen mit Weisheit erschuf und in ihm Öffnungen und Hohlräume bildete. Vor Deinem Thron der Herrlichkeit ist bekannt, dass wir nicht bestehen könnten, wenn sich eines öffnete oder schlösse. Gelobt seist Du, Ewiger, der alles Fleisch heilt und Wunder wirkt.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que formou o ser humano com sabedoria e criou nele aberturas e cavidades. É sabido diante do Teu Trono de Glória que se uma delas se abrisse ou obstruísse, seria impossível subsistir. Bendito és Tu, Eterno, que cura toda carne e opera maravilhas.',
  },
  'title_elohai_neshamah': {
    es: 'Elohai Neshamá',
    fr: 'Elohaï Néchama',
    ru: 'Элоай Нешама',
    de: 'Elohaj Neschama',
    pt: 'Elohai Neshamá',
  },
  'elohai_neshamah': {
    es: 'Dios mío, el alma que pusiste en mí es pura. Tú la creaste, la formaste, la insuflaste en mí y la guardas en mi interior. Mientras el alma esté en mí, Te doy gracias, Eterno mi Dios, Amo de todas las obras, Señor de todas las almas. Bendito eres Tú, Eterno, que devuelve las almas a los cuerpos sin vida.',
    fr: 'Mon Dieu, l’âme que Tu as placée en moi est pure. Tu l’as créée, formée, insufflée en moi et Tu la préserves en moi. Tant que l’âme est en moi, je Te rends grâce, Éternel mon Dieu, Maître de toutes les œuvres, Seigneur de toutes les âmes. Béni sois-Tu, Éternel, qui rend les âmes aux corps sans vie.',
    ru: 'Боже мой! Душа, которую Ты вложил в меня, чиста. Ты сотворил её, Ты вдохнул её в меня и хранишь её во мне. Пока душа во мне, благодарю Тебя, Господь, Бог мой, Владыка всех творений, Господин всех душ. Благословен Ты, Господь, возвращающий души мёртвым телам.',
    de: 'Mein Gott, die Seele, die Du mir gegeben hast, ist rein. Du hast sie erschaffen, geformt, mir eingehaucht und bewahrst sie in mir. Solange die Seele in mir ist, danke ich Dir, Ewiger, mein Gott, Herr aller Werke und aller Seelen. Gelobt seist Du, Ewiger, der die Seelen den toten Körpern wiedergibt.',
    pt: 'Meu Deus, a alma que colocaste em mim é pura. Tu a criaste, a formaste, a sopraste em mim e a guardas em meu interior. Enquanto a alma estiver em mim, Te agradeço, Eterno meu Deus, Mestre de todas as obras, Senhor de todas as almas. Bendito és Tu, Eterno, que restaura almas aos corpos sem vida.',
  },
  'title_birkot_hatorah': {
    es: 'Bendiciones de la Torá',
    fr: 'Bénédictions de la Torah',
    ru: 'Благословения на изучение Торы',
    de: 'Segenssprüche über die Tora',
    pt: 'Bênçãos da Torá',
  },
  'birkot_hatorah': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó ocuparnos en las palabras de la Torá. Haz agradables las palabras de Tu Torá en nuestra boca. Bendito eres Tú, Eterno, que nos eligió de entre todos los pueblos y nos dio Su Torá.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a sanctifiés par Ses commandements et nous a ordonné d’étudier les paroles de la Torah. Rends agréables les paroles de Ta Torah dans notre bouche. Béni sois-Tu, Éternel, qui nous a choisis parmi tous les peuples et nous a donné Sa Torah.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, освятивший нас Своими заповедями и повелевший нам заниматься словами Торы. Сделай приятными слова Торы Твоей в устах наших. Благословен Ты, Господь, избравший нас из всех народов и даровавший нам Свою Тору.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns durch Seine Gebote geheiligt und uns das Studium der Tora geboten hat. Mache die Worte Deiner Tora lieblich in unserem Munde. Gelobt seist Du, Ewiger, der uns aus allen Völkern erwählt und uns Seine Tora gegeben hat.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos santificou com Seus mandamentos e nos ordenou ocupar-nos nas palavras da Torá. Torna agradáveis as palavras da Tua Torá em nossa boca. Bendito és Tu, Eterno, que nos escolheu dentre todos os povos e nos deu Sua Torá.',
  },
  'title_aliyah_before': {
    es: 'Antes de la Lectura de la Torá',
    fr: 'Avant la Lecture de la Torah',
    ru: 'Перед чтением Торы',
    de: 'Vor der Tora-Lesung',
    pt: 'Antes da Leitura da Torá',
  },
  'aliyah_before': {
    es: 'Bendecid al Eterno, el Bendito. (Congregación: Bendito es el Eterno, el Bendito por siempre jamás.) Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos eligió de entre todos los pueblos y nos dio Su Torá. Bendito eres Tú, Eterno, Dador de la Torá.',
    fr: 'Bénissez l’Éternel, qui est béni. (Assemblée : Béni soit l’Éternel, qui est béni à tout jamais.) Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a choisis parmi tous les peuples et nous a donné Sa Torah. Béni sois-Tu, Éternel, qui donne la Torah.',
    ru: 'Благословите Господа благословенного! (Община: Благословен Господь благословенный во веки веков!) Благословен Ты, Господь, Бог наш, Царь Вселенной, избравший нас из всех народов и даровавший нам Свою Тору. Благословен Ты, Господь, дарующий Тору.',
    de: 'Lobet den Ewigen, den Gelobten! (Gemeinde: Gelobt sei der Ewige, der Gelobte in Ewigkeit!) Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns aus allen Völkern erwählt und uns Seine Tora gegeben hat. Gelobt seist Du, Ewiger, Geber der Tora.',
    pt: 'Bendizei ao Eterno, o Bendito. (Congregação: Bendito seja o Eterno, o Bendito para todo o sempre.) Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos escolheu dentre todos os povos e nos deu Sua Torá. Bendito és Tu, Eterno, Doador da Torá.',
  },
  'title_aliyah_after': {
    es: 'Después de la Lectura de la Torá',
    fr: 'Après la Lecture de la Torah',
    ru: 'После чтения Торы',
    de: 'Nach der Tora-Lesung',
    pt: 'Depois da Leitura da Torá',
  },
  'aliyah_after': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos dio la Torá de verdad y plantó vida eterna en medio de nosotros. Bendito eres Tú, Eterno, Dador de la Torá.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a donné la Torah de vérité et a implanté la vie éternelle parmi nous. Béni sois-Tu, Éternel, qui donne la Torah.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, даровавший нам Тору истины и насадивший вечную жизнь в среде нашей. Благословен Ты, Господь, дарующий Тору.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns die Tora der Wahrheit gegeben und ewiges Leben in uns gepflanzt hat. Gelobt seist Du, Ewiger, Geber der Tora.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos deu a Torá da verdade e plantou a vida eterna em nosso meio. Bendito és Tu, Eterno, Doador da Torá.',
  },
  'title_birkat_hagomel': {
    es: 'Birkat HaGomel · Bendición de Gratitud',
    fr: 'Birkat HaGomel · Bénédiction de Gratitude',
    ru: 'Биркат а-Гомель · Благословение благодарности',
    de: 'Birkat HaGomel · Dankessegen',
    pt: 'Birkat HaGomel · Bênção de Gratidão',
  },
  'birkat_hagomel': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que otorga bondades a los indignos, y a mí me ha colmado de todo bien. (Congregación: Amén. Quien te ha colmado de todo bien, que continúe colmándote de todo bien para siempre.)',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui accorde des bienfaits aux indignes, et m’a comblé de tout bien. (Assemblée : Amen. Que Celui qui t’a comblé de tout bien continue de te combler de tout bien à jamais.)',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, воздающий благом недостойным, Который воздал мне всяким добром. (Община: Амен! Да воздаст тебе Тот, Кто воздал тебе всяким добром, всяким благом вовеки.)',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der den Unwürdigen Gutes erweist und mir alles Gute erwiesen hat. (Gemeinde: Amen. Der dir alles Gute erwiesen hat, erweise dir weiterhin alles Gute für immer.)',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que concede bondades aos indignos, e a mim concedeu todo o bem. (Congregação: Amén. Aquele que te concedeu todo o bem, continue a conceder-te todo o bem para sempre.)',
  },
  'title_birkat_kohanim': {
    es: 'Bendición Sacerdotal (Birkat Kohanim)',
    fr: 'Bénédiction Sacerdotale (Birkat Kohanim)',
    ru: 'Благословение коэнов (Биркат Коаним)',
    de: 'Priestersegen (Birkat Kohanim)',
    pt: 'Bênção Sacerdotal (Birkat Kohanim)',
  },
  'birkat_kohanim': {
    es: 'Que el Eterno te bendiga y te guarde. Que el Eterno haga resplandecer Su rostro sobre ti y te agracie. Que el Eterno alce Su rostro hacia ti y te conceda paz.',
    fr: 'Que l’Éternel te bénisse et te garde. Que l’Éternel fasse rayonner Sa face vers toi et t’accorde Sa grâce. Que l’Éternel tourne Sa face vers toi et t’accorde la paix.',
    ru: 'Да благословит тебя Господь и сохранит тебя! Да озарит Господь тебя лицом Своим и помилует тебя! Да обратит Господь лицо Своё к тебе и дарует тебе мир!',
    de: 'Der Ewige segne dich und behüte dich. Der Ewige lasse Sein Angesicht über dir leuchten und sei dir gnädig. Der Ewige erhebe Sein Angesicht auf dich und gebe dir Frieden.',
    pt: 'Que o Eterno te abençoe e te guarde. Que o Eterno faça resplandecer o Seu rosto sobre ti e tenha misericórdia de ti. Que o Eterno volte o Seu rosto para ti e te dê paz.',
  },
  'title_morning_blessings': {
    es: 'Bendiciones de la Mañana',
    fr: 'Bénédictions du Matin',
    ru: 'Утренние благословения',
    de: 'Morgen-Segenssprüche',
    pt: 'Bênçãos da Manhã',
  },
  'title_yehi_ratzon': {
    es: 'Yehí Ratzón',
    fr: 'Yéhi Ratson',
    ru: 'Йеи Рацон',
    de: 'Jehi Razon',
    pt: 'Yehi Ratzon',
  },
  'yehi_ratzon': {
    es: 'Sea Tu voluntad, Eterno nuestro Dios, habituarnos a Tu Torá y apegarnos a Tus preceptos; sálvanos de todo mal y acércanos al bien.',
    fr: 'Que ce soit Ta volonté, Éternel notre Dieu, de nous habituer à Ta Torah et de nous attacher à Tes commandements ; préserve-nous de tout mal et rapproche-nous du bien.',
    ru: 'Да будет воля Твоя, Господь, Бог наш, приучить нас к Торе Твоей и приобщить к заповедям Твоим; спаси нас от всякого зла и приблизь к добру.',
    de: 'Es sei Dein Wille, Ewiger, unser Gott, uns an Deine Tora zu gewöhnen und an Deine Gebote zu binden; bewahre uns vor allem Bösen und führe uns zum Guten.',
    pt: 'Seja Tua vontade, Eterno nosso Deus, acostumar-nos à Tua Torá e apegar-nos aos Teus mandamentos; salva-nos de todo mal e aproxima-nos do bem.',
  },
  'shema_opening': {
    es: 'Escucha, Israel: El Eterno es nuestro Dios, el Eterno es Uno.',
    fr: 'Écoute, Israël : L’Éternel est notre Dieu, l’Éternel est Un.',
    ru: 'Слушай, Израиль: Господь — Бог наш, Господь един!',
    de: 'Höre, Israel: Der Ewige ist unser Gott, der Ewige ist Einer.',
    pt: 'Ouve, Israel: O Eterno é nosso Deus, o Eterno é Um.',
  },
  'baruch_shem': {
    es: 'Bendito es el Nombre de Su glorioso reino por siempre jamás.',
    fr: 'Béni soit le Nom de Son règne glorieux à tout jamais.',
    ru: 'Благословенно Имя славного царства Его во веки веков.',
    de: 'Gelobt sei der Name Seines herrlichen Reiches immer und ewig.',
    pt: 'Bendito seja o Nome do Seu glorioso reino para todo o sempre.',
  },
  'veahavta': {
    es: 'Amarás al Eterno tu Dios con todo tu corazón, con toda tu alma y con todas tus fuerzas. Y estas palabras que Yo te ordeno hoy estarán sobre tu corazón. Las enseñarás diligentemente a tus hijos, hablarás de ellas en tu casa y en el camino, al acostarte y al levantarte. Las atarás como señal en tu mano y serán recordatorio entre tus ojos, y las escribirás en las jambas de tu casa y en tus portones.',
    fr: 'Tu aimeras l’Éternel ton Dieu de tout ton cœur, de toute ton âme et de tout ton pouvoir. Que ces paroles que Je te commande aujourd’hui restent sur ton cœur. Tu les enseigneras à tes enfants, tu en parleras chez toi et en chemin, à ton coucher et à ton lever. Tu les lieras en signe sur ta main et entre tes yeux, et tu les écriras sur les poteaux de ta maison et sur tes portes.',
    ru: 'И люби Господа, Бога твоего, всем сердцем твоим, и всею душою твоею, и всеми силами твоими. И да будут слова сии в сердце твоём; и внушай их детям твоим, и говори о них, сидя в доме твоём и идя дорогою, ложась и вставая. И навяжи их в знак на руку твою, и напиши их на косяках дома твоего и на воротах твоих.',
    de: 'Du sollst den Ewigen, deinen Gott, lieben mit deinem ganzen Herzen, mit deiner ganzen Seele und mit deiner ganzen Kraft. Diese Worte sollen auf deinem Herzen sein. Du sollst sie deinen Kindern einschärfen und davon reden, zu Hause und unterwegs, beim Niederlegen und Aufstehen. Binde sie als Zeichen an deine Hand und schreibe sie an die Pfosten deines Hauses und an deine Tore.',
    pt: 'Amarás o Eterno teu Deus de todo o teu coração, de toda a tua alma e de todas as tuas forças. Estas palavras que hoje te ordeno estarão sobre o teu coração. Tu as ensinarás aos teus filhos, falarás delas em casa e pelo caminho, ao deitar-te e ao levantar-te. Tu as atarás como sinal na tua mão e as escreverás nos umbrais da tua casa e nas tuas portas.',
  },
  'vehaya': {
    es: 'Y sucederá que si escucháis atentamente Mis preceptos para amar al Eterno vuestro Dios y servirle con todo vuestro corazón y toda vuestra alma, daré la lluvia de vuestra tierra a su debido tiempo. Poned estas palabras Mías en vuestro corazón y en vuestra alma, enseñadlas a vuestros hijos, para que se prolonguen vuestros días y los de vuestros hijos sobre la tierra.',
    fr: 'S’il arrive que vous écoutiez attentivement Mes commandements, pour aimer l’Éternel votre Dieu et Le servir de tout votre cœur et de toute votre âme, Je donnerai à votre terre la pluie en son temps. Placez Mes paroles dans votre cœur, enseignez-les à vos enfants, afin que vos jours se prolongent sur la terre.',
    ru: 'И будет: если послушаетесь заповедей Моих — любить Господа, Бога вашего, и служить Ему всем сердцем вашим и всею душою вашею, то дам земле вашей дождь вовремя. Положите слова Мои сии в сердце ваше и учите им детей ваших, дабы умножились дни ваши и дни детей ваших на земле.',
    de: 'Und es wird geschehen: Wenn ihr auf Meine Gebote hört, den Ewigen, euren Gott, zu lieben und Ihm mit ganzem Herzen zu dienen, so werde Ich eurem Lande Regen geben zu seiner Zeit. Legt diese Meine Worte auf euer Herz und lehrt sie eure Kinder, damit eure Tage auf Erden zahlreich werden.',
    pt: 'E acontecerá que, se ouvirdes atentamente os Meus mandamentos, para amar o Eterno vosso Deus e servi-Lo de todo o vosso coração e alma, darei a chuva à vossa terra no tempo devido. Colocai estas Minhas palavras no vosso coração e ensinai-as aos vossos filhos, para que se multipliquem os vossos dias sobre a terra.',
  },
  'vayomer': {
    es: 'Y habló el Eterno a Moisés diciendo: Habla a los hijos de Israel y diles que se hagan flecos (tzitzit) en las esquinas de sus vestiduras por sus generaciones, para que los veáis y recordéis todos los preceptos del Eterno y los cumpláis, y seáis santos para vuestro Dios. Yo soy el Eterno vuestro Dios, que os saqué de la tierra de Egipto para ser vuestro Dios.',
    fr: 'L’Éternel parla à Moïse : Dis aux enfants d’Israël de se faire des franges (tsitsit) aux coins de leurs vêtements, afin que vous les voyiez, vous souveniez de tous les commandements de l’Éternel, les accomplissiez et soyez saints pour votre Dieu. Je suis l’Éternel votre Dieu, qui vous ai fait sortir d’Égypte.',
    ru: 'И сказал Господь Моше: Скажи сынам Израиля, чтобы они делали себе кисти (цицит) на краях одежд своих, чтобы, глядя на них, вы вспоминали все заповеди Господа, исполняли их и были святы пред Богом вашим. Я — Господь, Бог ваш, Который вывел вас из земли Египетской.',
    de: 'Und der Ewige sprach zu Mosche: Sage den Kindern Israel, dass sie sich Schaufäden (Zizit) an den Ecken ihrer Gewänder machen, damit ihr sie seht, aller Gebote des Ewigen gedenkt, sie erfüllt und heilig seid für euren Gott. Ich bin der Ewige, euer Gott, der euch aus Ägypten geführt hat.',
    pt: 'E falou o Eterno a Moisés dizendo: Fala aos filhos de Israel que façam franjas (tzitzit) nas bordas de suas vestes, para que as vejais, lembreis todos os mandamentos do Eterno, os cumprais e sejais santos para vosso Deus. Eu sou o Eterno vosso Deus, que vos tirei da terra do Egito.',
  },
  'closing_emet': {
    es: 'El Eterno vuestro Dios es Verdad.',
    fr: 'L’Éternel votre Dieu est Vérité.',
    ru: 'Господь Бог ваш — Истина.',
    de: 'Der Ewige, euer Gott, ist Wahrheit.',
    pt: 'O Eterno vosso Deus é Verdade.',
  },

  // ─── Kiddush & Shabbat Table Module ──────────────────────────────────────────
  'title_shalom_aleichem': {
    es: 'Shalom Aleijem',
    fr: 'Chalom Alékhem',
    ru: 'Шалом Алейхем',
    de: 'Schalom Alechem',
    pt: 'Shalom Aleichem',
  },
  'shalom_1': {
    es: 'La paz sea con vosotros, ángeles servidores, ángeles del Altísimo, del Rey de reyes, el Santo, bendito sea.',
    fr: 'Paix sur vous, anges de service, anges du Très-Haut, du Roi des rois, le Saint, béni soit-Il.',
    ru: 'Мир вам, ангелы служения, ангелы Всевышнего, от Царя царей, Святого, благословен Он.',
    de: 'Friede sei mit euch, Engel des Dienstes, Engel des Höchsten, vom König aller Könige, dem Heiligen, gelobt sei Er.',
    pt: 'A paz esteja convosco, anjos ministradores, anjos do Altíssimo, do Rei dos reis, o Santo, bendito seja Ele.',
  },
  'shalom_2': {
    es: 'Sea en paz vuestra llegada, ángeles de la paz, ángeles del Altísimo, del Rey de reyes, el Santo, bendito sea.',
    fr: 'Que votre venue soit en paix, anges de paix, anges du Très-Haut, du Roi des rois, le Saint, béni soit-Il.',
    ru: 'С миром приход ваш, ангелы мира, ангелы Всевышнего, от Царя царей, Святого, благословен Он.',
    de: 'In Frieden sei euer Kommen, Engel des Friedens, Engel des Höchsten, vom König aller Könige.',
    pt: 'Seja em paz a vossa chegada, anjos da paz, anjos do Altíssimo, do Rei dos reis, o Santo, bendito seja Ele.',
  },
  'shalom_3': {
    es: 'Bendecidme con paz, ángeles de la paz, ángeles del Altísimo, del Rey de reyes, el Santo, bendito sea.',
    fr: 'Bénissez-moi par la paix, anges de paix, anges du Très-Haut, du Roi des rois, le Saint, béni soit-Il.',
    ru: 'Благословите меня миром, ангелы мира, ангелы Всевышнего, от Царя царей, Святого, благословен Он.',
    de: 'Segnet mich mit Frieden, Engel des Friedens, Engel des Höchsten, vom König aller Könige.',
    pt: 'Abençoai-me com paz, anjos da paz, anjos do Altíssimo, do Rei dos reis, o Santo, bendito seja Ele.',
  },
  'shalom_4': {
    es: 'Sea en paz vuestra partida, ángeles de la paz, ángeles del Altísimo, del Rey de reyes, el Santo, bendito sea.',
    fr: 'Que votre départ soit en paix, anges de paix, anges du Très-Haut, du Roi des rois, le Saint, béni soit-Il.',
    ru: 'С миром уход ваш, ангелы мира, ангелы Всевышнего, от Царя царей, Святого, благословен Он.',
    de: 'In Frieden sei euer Scheiden, Engel des Friedens, Engel des Höchsten, vom König aller Könige.',
    pt: 'Seja em paz a vossa partida, anjos da paz, anjos do Altíssimo, do Rei dos reis, o Santo, bendito seja Ele.',
  },
  'title_eshet_chayil': {
    es: 'Eshet Jayil · Mujer Virtuosa (Proverbios 31)',
    fr: 'Échet ’Haïl · Femme de Valeur (Proverbes 31)',
    ru: 'Эшет Хаиль · Добродетельная жена (Притчи 31)',
    de: 'Eschet Chajil · Tüchtige Frau (Sprüche 31)',
    pt: 'Eshet Chayil · Mulher Virtuosa (Provérbios 31)',
  },
  'title_shabbat_night': {
    es: 'Kidush de la Noche de Shabat',
    fr: 'Kiddouch du Vendredi Soir',
    ru: 'Кидуш в ночь на Шаббат',
    de: 'Freitagabend-Kiddusch',
    pt: 'Kidush da Noite de Shabat',
  },
  'shabbat_night_kiddush': {
    es: 'Y fueron terminados los cielos y la tierra… Y bendijo Dios el séptimo día y lo santificó. Bendito eres Tú, Eterno nuestro Dios, Rey del universo, Creador del fruto de la vid. Bendito eres Tú, Eterno nuestro Dios, que nos santificó con Sus preceptos y nos otorgó Su santo Shabat con amor y benevolencia, recuerdo de la Creación y del Éxodo de Egipto. Bendito eres Tú, Eterno, que santifica el Shabat.',
    fr: 'Ainsi furent achevés les cieux et la terre… Dieu bénit le septième jour et le sanctifia. Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, Créateur du fruit de la vigne. Béni sois-Tu, qui nous a donné Ton saint Chabbat avec amour, souvenir de la Création et de la sortie d’Égypte. Béni sois-Tu, Éternel, qui sanctifie le Chabbat.',
    ru: 'И завершены были небо и земля… И благословил Бог день седьмой и освятил его. Благословен Ты, Господь, Бог наш, Царь Вселенной, творящий плод виноградной лозы. Благословен Ты, даровавший нам с любовью Свой святой Шаббат — в память о Сотворении мира и Исходе из Египта. Благословен Ты, Господь, освящающий Шаббат.',
    de: 'Und es wurden vollendet Himmel und Erde… Und Gott segnete den siebenten Tag und heiligte ihn. Gelobt seist Du, Ewiger, unser Gott, König der Welt, Schöpfer der Frucht des Weinstocks. Gelobt seist Du, der uns Seinen heiligen Schabbat in Liebe gegeben hat, zum Gedenken an die Schöpfung und den Auszug aus Ägypten. Gelobt seist Du, Ewiger, der den Schabbat heiligt.',
    pt: 'E foram acabados os céus e a terra… E abençoou Deus o sétimo dia e o santificou. Bendito és Tu, Eterno nosso Deus, Rei do universo, Criador do fruto da videira. Bendito és Tu, que nos deu Teu santo Shabat com amor, lembrança da Criação e do Êxodo do Egito. Bendito és Tu, Eterno, que santifica o Shabat.',
  },
  'title_shabbat_day': {
    es: 'Kidush del Día de Shabat',
    fr: 'Kiddouch du Chabbat Matin',
    ru: 'Дневной Кидуш в Шаббат',
    de: 'Schabbat-Tageskiddusch',
    pt: 'Kidush do Dia de Shabat',
  },
  'shabbat_day_kiddush': {
    es: 'Guardarán los hijos de Israel el Shabat, celebrándolo por sus generaciones como pacto eterno. Recuerda el día del Shabat para santificarlo; porque en seis días hizo el Eterno los cielos y la tierra, y descansó el séptimo día; por tanto bendijo el Eterno el día del Shabat y lo santificó. Bendito eres Tú, Eterno nuestro Dios, Rey del universo, Creador del fruto de la vid.',
    fr: 'Les enfants d’Israël garderont le Chabbat, alliance perpétuelle. Souviens-toi du jour du Chabbat pour le sanctifier : en six jours l’Éternel fit le ciel et la terre, et se reposa le septième jour ; c’est pourquoi Il bénit le jour du Chabbat et le sanctifia. Béni sois-Tu, Éternel notre Dieu, Créateur du fruit de la vigne.',
    ru: 'И пусть соблюдают сыны Израиля Шаббат, как вечный завет. Помни день субботний, чтобы святить его: ибо в шесть дней создал Господь небо и землю, а в седьмой день почил; посему благословил Господь день субботний и освятил его. Благословен Ты, Господь, Бог наш, творящий плод виноградной лозы.',
    de: 'Die Kinder Israel sollen den Schabbat hüten als ewigen Bund. Gedenke des Schabbattages, ihn zu heiligen: in sechs Tagen schuf der Ewige Himmel und Erde und ruhte am siebenten Tag; darum segnete der Ewige den Schabbattag und heiligte ihn. Gelobt seist Du, Ewiger, Schöpfer der Frucht des Weinstocks.',
    pt: 'Guardarão os filhos de Israel o Shabat como aliança perpétua. Lembra-te do dia de Shabat para o santificar; pois em seis dias fez o Eterno os céus e a terra, e descansou no sétimo dia; por isso abençoou o Eterno o dia de Shabat e o santificou. Bendito és Tu, Eterno nosso Deus, Criador do fruto da videira.',
  },
  'title_yomtov_night': {
    es: 'Kidush de la Noche de Yom Tov',
    fr: 'Kiddouch du Soir de Yom Tov',
    ru: 'Вечерний Кидуш в Йом Тов',
    de: 'Jom-Tov-Abendkiddusch',
    pt: 'Kidush da Noite de Yom Tov',
  },
  'yomtov_night_kiddush': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, Creador del fruto de la vid. Bendito eres Tú, que nos eligió de entre todos los pueblos y nos concedió con amor fiestas de alegría y festividades para regocijo, recuerdo del Éxodo de Egipto. Bendito eres Tú, Eterno, que santifica (el Shabat,) a Israel y las festividades.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, Créateur du fruit de la vigne. Béni sois-Tu, qui nous a choisis parmi tous les peuples et nous a donné avec amour des fêtes d’allégresse, souvenir de la sortie d’Égypte. Béni sois-Tu, Éternel, qui sanctifie (le Chabbat,) Israël et les temps sacrés.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, творящий плод виноградной лозы. Благословен Ты, избравший нас из всех народов и даровавший нам с любовью праздники радости и веселья в память об Исходе из Египта. Благословен Ты, Господь, освящающий (Шаббат,) Израиль и праздники.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, Schöpfer der Frucht des Weinstocks. Gelobt seist Du, der uns aus allen Völkern erwählt und uns in Liebe Feste der Freude gegeben hat, zum Gedenken an den Auszug aus Ägypten. Gelobt seist Du, Ewiger, der (den Schabbat,) Israel und die Festzeiten heiligt.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, Criador do fruto da videira. Bendito és Tu, que nos escolheu dentre todos os povos e nos concedeu com amor festas de alegria, lembrança do Êxodo do Egito. Bendito és Tu, Eterno, que santifica (o Shabat,) Israel e as festividades.',
  },
  'title_yomtov_day': {
    es: 'Kidush del Día de Yom Tov',
    fr: 'Kiddouch du Jour de Yom Tov',
    ru: 'Дневной Кидуш в Йом Тов',
    de: 'Jom-Tov-Tageskiddusch',
    pt: 'Kidush do Dia de Yom Tov',
  },
  'yomtov_day_kiddush': {
    es: 'Éstas son las festividades del Eterno, convocaciones sagradas que proclamaréis en sus tiempos señalados. Y declaró Moisés las festividades del Eterno a los hijos de Israel. Bendito eres Tú, Eterno nuestro Dios, Rey del universo, Creador del fruto de la vid.',
    fr: 'Voici les fêtes de l’Éternel, saintes convocations que vous proclamerez en leurs temps fixés. Moïse annonça les fêtes de l’Éternel aux enfants d’Israël. Béni sois-Tu, Éternel notre Dieu, Créateur du fruit de la vigne.',
    ru: 'Вот праздники Господа, священные собрания, которые вы должны созывать в назначенное время. И объявил Моше праздники Господа сынам Израиля. Благословен Ты, Господь, Бог наш, творящий плод виноградной лозы.',
    de: 'Dies sind die Feste des Ewigen, heilige Zusammenkünfte, die ihr zu ihrer Zeit ausrufen sollt. Und Mosche verkündete den Kindern Israel die Feste des Ewigen. Gelobt seist Du, Ewiger, Schöpfer der Frucht des Weinstocks.',
    pt: 'Estas são as festividades do Eterno, santas convocações que proclamareis nos seus tempos determinados. E Moisés anunciou as festividades do Eterno aos filhos de Israel. Bendito és Tu, Eterno nosso Deus, Criador do fruto da videira.',
  },
  'title_sukkah': {
    es: 'Bendición de la Sucá (Leishev BaSucá)',
    fr: 'Bénédiction de la Soukka (Léchev BaSoukka)',
    ru: 'Благословение на Сукку (Лешев ба-Сукка)',
    de: 'Segen für die Sukka (Leschew baSukka)',
    pt: 'Bênção da Sucá (Leishev BaSucá)',
  },
  'bracha_sukkah': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos santificó con Sus preceptos y nos ordenó habitar en la Sucá.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a sanctifiés par Ses commandements et nous a ordonné de résider dans la Soukka.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, освятивший нас Своими заповедями и повелевший нам пребывать в Сукке.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns durch Seine Gebote geheiligt und uns geboten hat, in der Sukka zu wohnen.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos santificou com Seus mandamentos e nos ordenou habitar na Sucá.',
  },
  'shehecheyanu': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que nos ha dado vida, nos ha sostenido y nos ha permitido llegar a este momento.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui nous a fait vivre, nous a soutenus et nous a permis d’atteindre ce moment.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, даровавший нам жизнь, поддержавший нас и позволивший нам дожить до этого времени.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der uns am Leben erhalten, uns gestützt und uns diese Zeit erreichen ließ.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que nos deu vida, nos sustentou e nos fez chegar a esta ocasião.',
  },
  'title_table_blessings': {
    es: 'Lavado de Manos y Hamotzí',
    fr: 'Ablution des Mains & Hamotsi',
    ru: 'Омовение рук и Амоци',
    de: 'Händewaschen & Hamozi',
    pt: 'Lavagem das Mãos e Hamotzi',
  },
  'hamotzi': {
    es: 'Bendito eres Tú, Eterno nuestro Dios, Rey del universo, que hace brotar el pan de la tierra.',
    fr: 'Béni sois-Tu, Éternel notre Dieu, Roi de l’univers, qui fait sortir le pain de la terre.',
    ru: 'Благословен Ты, Господь, Бог наш, Царь Вселенной, взращивающий хлеб из земли.',
    de: 'Gelobt seist Du, Ewiger, unser Gott, König der Welt, der das Brot aus der Erde hervorbringt.',
    pt: 'Bendito és Tu, Eterno nosso Deus, Rei do universo, que faz brotar o pão da terra.',
  },

  // ─── Mi Sheberach LaCholim Module ────────────────────────────────────────────
  'title_ms_man': {
    es: 'Hombre (Singular)',
    fr: 'Homme (Singulier)',
    ru: 'Мужчина (ед. ч.)',
    de: 'Mann (Singular)',
    pt: 'Homem (Singular)',
  },
  'title_ms_woman': {
    es: 'Mujer (Singular)',
    fr: 'Femme (Singulier)',
    ru: 'Женщина (ед. ч.)',
    de: 'Frau (Singular)',
    pt: 'Mulher (Singular)',
  },
  'title_ms_men_plural': {
    es: 'Hombres / Grupo Mixto (Plural)',
    fr: 'Hommes / Groupe Mixte (Pluriel)',
    ru: 'Мужчины / Группа (мн. ч.)',
    de: 'Männer / Gemischte Gruppe (Plural)',
    pt: 'Homens / Grupo Misto (Plural)',
  },
  'title_ms_women_plural': {
    es: 'Mujeres (Plural)',
    fr: 'Femmes (Pluriel)',
    ru: 'Женщины (мн. ч.)',
    de: 'Frauen (Plural)',
    pt: 'Mulheres (Plural)',
  },
  'ms_man': {
    es: 'Aquel que bendijo a nuestros patriarcas Abraham, Isaac y Jacob, bendiga y sane a este enfermo. Que el Santo, bendito sea, se llene de misericordia por él, lo fortalezca y le envíe prontamente una curación completa desde el cielo — curación del alma y curación del cuerpo — entre todos los enfermos de Israel. (En Shabat/Yom Tov: El Shabat/la festividad nos impide clamar, y la curación está pronta a llegar.) Y digamos: Amén.',
    fr: 'Celui qui a béni nos patriarches Abraham, Isaac et Jacob, qu’Il bénisse et guérisse cet homme malade. Que le Saint, béni soit-Il, soit rempli de compassion envers lui et lui envoie promptement une guérison complète du ciel — guérison de l’âme et du corps — parmi tous les malades d’Israël. (Chabbat/Yom Tov : Ce jour nous empêche de crier, et la guérison est proche.) Et disons : Amen.',
    ru: 'Тот, Кто благословил праотцев наших Авраама, Ицхака и Яакова, да благословит и исцелит этого больного. Да преисполнится Святой, благословен Он, милосердием к нему и пошлёт ему скорое и полное исцеление с небес — исцеление души и исцеление тела — среди всех больных Израиля. (В Шаббат/Йом Тов: Шаббат/праздник не время для скорби, и исцеление близко.) И скажем: Амен.',
    de: 'Der unsere Erzväter Abraham, Isaak und Jakob segnete, Er segne und heile diesen Kranken. Der Heilige, gelobt sei Er, erbarme sich seiner und sende ihm rasch eine vollkommene Heilung vom Himmel — Heilung der Seele und des Leibes — inmitten aller Kranken Israels. (Am Schabbat/Jom Tov: Der Tag hält uns vom Klagen ab, doch die Heilung ist nahe.) Und sprechen wir: Amen.',
    pt: 'Aquele que abençoou nossos patriarcas Abraão, Isaac e Jacó, abençoe e cure este enfermo. Que o Santo, bendito seja, se encha de misericórdia por ele e lhe envie prontamente uma cura completa dos céus — cura da alma e cura do corpo — entre todos os enfermos de Israel. (No Shabat/Yom Tov: O Shabat/a festa nos impede de clamar, mas a cura está próxima.) E digamos: Amén.',
  },
  'ms_woman': {
    es: 'Aquel que bendijo a nuestros patriarcas y matriarcas Sara, Rebeca, Raquel y Lea, bendiga y sane a esta enferma. Que el Santo, bendito sea, se llene de misericordia por ella, la fortalezca y le envíe prontamente una curación completa desde el cielo — curación del alma y curación del cuerpo — entre todos los enfermos de Israel. (En Shabat/Yom Tov: El Shabat/la festividad nos impide clamar, y la curación está pronta a llegar.) Y digamos: Amén.',
    fr: 'Celui qui a béni nos patriarches et nos matriarches Sarah, Rébecca, Rachel et Léa, qu’Il bénisse et guérisse cette femme malade. Que le Saint, béni soit-Il, soit rempli de compassion envers elle et lui envoie promptement une guérison complète du ciel — guérison de l’âme et du corps — parmi tous les malades d’Israël. (Chabbat/Yom Tov : Ce jour nous empêche de crier, et la guérison est proche.) Et disons : Amen.',
    ru: 'Тот, Кто благословил праотцев и праматерей наших Сару, Ривку, Рахель и Лею, да благословит и исцелит эту больную. Да преисполнится Святой, благословен Он, милосердием к ней и пошлёт ей скорое и полное исцеление с небес — исцеление души и исцеление тела — среди всех больных Израиля. (В Шаббат/Йом Тов: Шаббат/праздник не время для скорби, и исцеление близко.) И скажем: Амен.',
    de: 'Der unsere Erzväter und Erzmütter Sara, Rebekka, Rachel und Lea segnete, Er segne und heile diese Kranke. Der Heilige, gelobt sei Er, erbarme sich ihrer und sende ihr rasch eine vollkommene Heilung vom Himmel — Heilung der Seele und des Leibes — inmitten aller Kranken Israels. (Am Schabbat/Jom Tov: Der Tag hält uns vom Klagen ab, doch die Heilung ist nahe.) Und sprechen wir: Amen.',
    pt: 'Aquele que abençoou nossos patriarcas e matriarcas Sara, Rebeca, Raquel e Lia, abençoe e cure esta enferma. Que o Santo, bendito seja, se encha de misericórdia por ela e lhe envie prontamente uma cura completa dos céus — cura da alma e cura do corpo — entre todos os enfermos de Israel. (No Shabat/Yom Tov: O Shabat/a festa nos impede de clamar, mas a cura está próxima.) E digamos: Amén.',
  },
  'ms_men_plural': {
    es: 'Aquel que bendijo a nuestros antepasados bendiga y sane a todos estos enfermos. Que el Santo, bendito sea, se llene de misericordia por ellos, los fortalezca y les envíe prontamente una curación completa desde el cielo — curación del alma y curación del cuerpo — entre todos los enfermos de Israel. (En Shabat/Yom Tov: El Shabat/la festividad nos impide clamar, y la curación está pronta a llegar.) Y digamos: Amén.',
    fr: 'Celui qui a béni nos ancêtres, qu’Il bénisse et guérisse tous ces malades. Que le Saint, béni soit-Il, soit rempli de compassion envers eux et leur envoie promptement une guérison complète du ciel — guérison de l’âme et du corps — parmi tous les malades d’Israël. (Chabbat/Yom Tov : Ce jour nous empêche de crier, et la guérison est proche.) Et disons : Amen.',
    ru: 'Тот, Кто благословил праотцев наших, да благословит и исцелит всех этих больных. Да преисполнится Святой, благословен Он, милосердием к ним и пошлёт им скорое и полное исцеление с небес — исцеление души и исцеление тела — среди всех больных Израиля. (В Шаббат/Йом Тов: Шаббат/праздник не время для скорби, и исцеление близко.) И скажем: Амен.',
    de: 'Der unsere Vorfahren segnete, Er segne und heile alle diese Kranken. Der Heilige, gelobt sei Er, erbarme sich ihrer und sende ihnen rasch eine vollkommene Heilung vom Himmel — Heilung der Seele und des Leibes — inmitten aller Kranken Israels. (Am Schabbat/Jom Tov: Der Tag hält uns vom Klagen ab, doch die Heilung ist nahe.) Und sprechen wir: Amen.',
    pt: 'Aquele que abençoou nossos antepassados abençoe e cure todos estes enfermos. Que o Santo, bendito seja, se encha de misericórdia por eles e lhes envie prontamente uma cura completa dos céus — cura da alma e cura do corpo — entre todos os enfermos de Israel. (No Shabat/Yom Tov: O Shabat/a festa nos impede de clamar, mas a cura está próxima.) E digamos: Amén.',
  },
  'ms_women_plural': {
    es: 'Aquel que bendijo a nuestros patriarcas y matriarcas bendiga y sane a todas estas enfermas. Que el Santo, bendito sea, se llene de misericordia por ellas, las fortalezca y les envíe prontamente una curación completa desde el cielo — curación del alma y curación del cuerpo — entre todos los enfermos de Israel. (En Shabat/Yom Tov: El Shabat/la festividad nos impide clamar, y la curación está pronta a llegar.) Y digamos: Amén.',
    fr: 'Celui qui a béni nos patriarches et nos matriarches, qu’Il bénisse et guérisse toutes ces femmes malades. Que le Saint, béni soit-Il, soit rempli de compassion envers elles et leur envoie promptement une guérison complète du ciel — guérison de l’âme et du corps — parmi tous les malades d’Israël. (Chabbat/Yom Tov : Ce jour nous empêche de crier, et la guérison est proche.) Et disons : Amen.',
    ru: 'Тот, Кто благословил праотцев и праматерей наших, да благословит и исцелит всех этих больных женщин. Да преисполнится Святой, благословен Он, милосердием к ним и пошлёт им скорое и полное исцеление с небес — исцеление души и исцеление тела — среди всех больных Израиля. (В Шаббат/Йом Тов: Шаббат/праздник не время для скорби, и исцеление близко.) И скажем: Амен.',
    de: 'Der unsere Erzväter und Erzmütter segnete, Er segne und heile alle diese kranken Frauen. Der Heilige, gelobt sei Er, erbarme sich ihrer und sende ihnen rasch eine vollkommene Heilung vom Himmel — Heilung der Seele und des Leibes — inmitten aller Kranken Israels. (Am Schabbat/Jom Tov: Der Tag hält uns vom Klagen ab, doch die Heilung ist nahe.) Und sprechen wir: Amen.',
    pt: 'Aquele que abençoou nossos patriarcas e matriarcas abençoe e cure todas estas enfermas. Que o Santo, bendito seja, se encha de misericórdia por elas e lhes envie prontamente uma cura completa dos céus — cura da alma e cura do corpo — entre todos os enfermos de Israel. (No Shabat/Yom Tov: O Shabat/a festa nos impede de clamar, mas a cura está próxima.) E digamos: Amén.',
  },
  'title_psalm_121': {
    es: 'Salmo 121 · Cántico de las Subidas',
    fr: 'Psaume 121 · Cantique des Montées',
    ru: 'Псалом 121 · Песнь восхождения',
    de: 'Psalm 121 · Ein Stufenlied',
    pt: 'Salmo 121 · Cântico das Subidas',
  },
  'psalm_121': {
    es: 'Cántico de las subidas. Alzo mis ojos a los montes: ¿de dónde vendrá mi socorro? Mi socorro viene del Eterno, Creador de los cielos y la tierra. No permitirá que resbale tu pie; no se adormecerá el que te guarda. He aquí que no se adormecerá ni dormirá el Guardián de Israel. El Eterno te guardará de todo mal; guardará tu salida y tu entrada desde ahora y para siempre.',
    fr: 'Cantique des montées. Je lève mes yeux vers les montagnes : d’où me viendra le secours ? Mon secours vient de l’Éternel, Créateur des cieux et de la terre. Il ne laissera point chanceler ton pied ; Celui qui te garde ne sommeillera point. Voici, Il ne sommeille ni ne dort, le Gardien d’Israël. L’Éternel te gardera de tout mal ; Il gardera ton départ et ton arrivée dès maintenant et à jamais.',
    ru: 'Песнь восхождения. Возвожу очи мои к горам: откуда придёт помощь моя? Помощь моя от Господа, сотворившего небо и землю. Не даст Он поколебаться ноге твоей, не воздремлет хранящий тебя. Вот, не дремлет и не спит Хранитель Израиля. Господь сохранит тебя от всякого зла, сохранит выход твой и вход твой отныне и вовек.',
    de: 'Ein Stufenlied. Ich hebe meine Augen auf zu den Bergen: Woher kommt mir Hilfe? Meine Hilfe kommt vom Ewigen, der Himmel und Erde gemacht hat. Er wird deinen Fuß nicht wanken lassen; der dich behütet, schläft nicht. Siehe, der Hüter Israels schläft noch schlummert nicht. Der Ewige behüte dich vor allem Bösen; Er behüte deinen Ausgang und Eingang von nun an bis in Ewigkeit.',
    pt: 'Cântico das subidas. Elevo os meus olhos para os montes: de onde virá o meu socorro? O meu socorro vem do Eterno, Criador dos céus e da terra. Ele não deixará vacilar o teu pé; não dormitará Aquele que te guarda. Eis que não dormita nem dorme o Guardião de Israel. O Eterno te guardará de todo mal; guardará a tua saída e a tua entrada desde agora e para sempre.',
  },
};

// Morning Blessings translations keyed by exact English phrase suffix
const MORNING_BLESSING_TRANSLATIONS: Record<string, LangDict> = {
  'who gave the rooster understanding to distinguish between day and night.': {
    es: 'que dio entendimiento al gallo para distinguir entre el día y la noche.',
    fr: 'qui a donné au coq l’intelligence de distinguer entre le jour et la nuit.',
    ru: 'давший петуху разум различать между днём и ночью.',
    de: 'der dem Hahn Einsicht gab, zwischen Tag und Nacht zu unterscheiden.',
    pt: 'que deu discernimento ao galo para distinguir entre o dia e a noite.',
  },
  'who has not made me a non-Jew.': {
    es: 'que no me ha hecho gentil.',
    fr: 'qui ne m’a pas fait non-juif.',
    ru: 'не сотворивший меня иноверцем.',
    de: 'der mich nicht zum Nichtjuden gemacht hat.',
    pt: 'que não me fez gentio.',
  },
  'who has not made me a slave.': {
    es: 'que no me ha hecho esclavo.',
    fr: 'qui ne m’a pas fait esclave.',
    ru: 'не сотворивший меня рабом.',
    de: 'der mich nicht zum Sklaven gemacht hat.',
    pt: 'que não me fez escravo.',
  },
  'who has made me according to His will.': {
    es: 'que me ha hecho conforme a Su voluntad.',
    fr: 'qui m’a faite selon Sa volonté.',
    ru: 'сотворивший меня по воле Своей.',
    de: 'der mich nach Seinem Willen erschaffen hat.',
    pt: 'que me fez conforme a Sua vontade.',
  },
  'who has not made me a woman.': {
    es: 'que no me ha hecho mujer.',
    fr: 'qui ne m’a pas fait femme.',
    ru: 'не сотворивший меня женщиной.',
    de: 'der mich nicht zur Frau gemacht hat.',
    pt: 'que não me fez mulher.',
  },
  'who gives sight to the blind.': {
    es: 'que da vista a los ciegos.',
    fr: 'qui ouvre les yeux des aveugles.',
    ru: 'открывающий глаза слепым.',
    de: 'der den Blinden das Augenlicht gibt.',
    pt: 'que dá visão aos cegos.',
  },
  'who clothes the naked.': {
    es: 'que viste a los desnudos.',
    fr: 'qui vêt ceux qui sont nus.',
    ru: 'одевающий нагих.',
    de: 'der die Nackten kleidet.',
    pt: 'que veste os nus.',
  },
  'who releases the bound.': {
    es: 'que libera a los cautivos.',
    fr: 'qui délivre les captifs.',
    ru: 'освобождающий узников.',
    de: 'der die Gefesselten befreit.',
    pt: 'que liberta os cativos.',
  },
  'who straightens the bent.': {
    es: 'que endereza a los encorvados.',
    fr: 'qui redresse ceux qui sont courbés.',
    ru: 'выпрямляющий согбенных.',
    de: 'der die Gebeugten aufrichtet.',
    pt: 'que endireita os encurvados.',
  },
  'who spreads out the earth upon the waters.': {
    es: 'que extiende la tierra sobre las aguas.',
    fr: 'qui étend la terre au-dessus des eaux.',
    ru: 'расстилающий землю над водами.',
    de: 'der die Erde über den Wassern ausbreitet.',
    pt: 'que estende a terra sobre as águas.',
  },
  'who has provided for all my needs.': {
    es: 'que ha provisto todas mis necesidades.',
    fr: 'qui pourvoit à tous mes besoins.',
    ru: 'обеспечивший меня всем необходимым.',
    de: 'der mich mit allem Nötigen versorgt hat.',
    pt: 'que proveu todas as minhas necessidades.',
  },
  'who guides the footsteps of man.': {
    es: 'que guía los pasos del ser humano.',
    fr: 'qui dirige les pas de l’homme.',
    ru: 'направляющий стопы человека.',
    de: 'der die Schritte des Menschen lenkt.',
    pt: 'que guia os passos do ser humano.',
  },
  'who girds Israel with strength.': {
    es: 'que ciñe a Israel de fortaleza.',
    fr: 'qui ceint Israël de force.',
    ru: 'опоясывающий Израиль могуществом.',
    de: 'der Israel mit Stärke gürtet.',
    pt: 'que cinge Israel de força.',
  },
  'who crowns Israel with splendor.': {
    es: 'que corona a Israel de esplendor.',
    fr: 'qui couronne Israël de splendeur.',
    ru: 'венчающий Израиль великолепием.',
    de: 'der Israel mit Herrlichkeit krönt.',
    pt: 'que coroa Israel de esplendor.',
  },
  'who gives strength to the weary.': {
    es: 'que da vigor al fatigado.',
    fr: 'qui donne de la force à celui qui est fatigué.',
    ru: 'дающий силы утомлённому.',
    de: 'der dem Müden Kraft verleiht.',
    pt: 'que dá força ao cansado.',
  },
};

export const BLESSED_PREFIX: Record<TranslationLanguage, string> = {
  en: 'Blessed are You…',
  es: 'Bendito eres Tú…',
  fr: 'Béni sois-Tu…',
  ru: 'Благословен Ты…',
  de: 'Gelobt seist Du…',
  pt: 'Bendito és Tu…',
};

// Eshet Chayil 22 verses translations (indexed 0..21)
const ESHET_CHAYIL_VERSES: LangDict[] = [
  { es: 'Mujer virtuosa, ¿quién la hallará? Su valor supera con creces a las perlas.', fr: 'Une femme de valeur, qui la trouvera ? Son prix surpasse celui des perles.', ru: 'Кто найдёт добродетельную жену? Цена её выше жемчугов.', de: 'Eine tüchtige Frau, wer findet sie? Ihr Wert übertrifft Perlen weit.', pt: 'Mulher virtuosa, quem a achará? O seu valor excede muito o de rubis.' },
  { es: 'El corazón de su marido confía en ella, y no le faltará sustento.', fr: 'Le cœur de son mari a confiance en elle, et il ne manque pas de biens.', ru: 'Уверено в ней сердце мужа её, и он не останется без прибытка.', de: 'Das Herz ihres Mannes vertraut auf sie, und an Gewinn fehlt es ihm nicht.', pt: 'O coração do seu marido confia nela, e não lhe faltará ganho.' },
  { es: 'Ella le hace bien y no mal todos los días de su vida.', fr: 'Elle lui fait du bien et non du mal, tous les jours de sa vie.', ru: 'Она воздаёт ему добром, а не злом, во все дни жизни своей.', de: 'Sie erweist ihm Gutes und nichts Böses alle Tage ihres Lebens.', pt: 'Ela lhe faz bem, e não mal, todos os dias da sua vida.' },
  { es: 'Busca lana y lino, y trabaja gustosa con sus manos.', fr: 'Elle se procure de la laine et du lin, et travaille d’une main joyeuse.', ru: 'Добывает шерсть и лён, и с охотою работает своими руками.', de: 'Sie sucht Wolle und Flachs und arbeitet mit willigen Händen.', pt: 'Busca lã e linho, e trabalha de boa vontade com as suas mãos.' },
  { es: 'Es como las naves de mercader; trae su pan desde lejos.', fr: 'Elle est semblable aux navires marchands ; elle amène son pain de loin.', ru: 'Она, как купеческие корабли, издалека добывает хлеб свой.', de: 'Sie ist wie die Handelsschiffe; von ferne bringt sie ihr Brot.', pt: 'É como os navios mercantes; de longe traz o seu sustento.' },
  { es: 'Se levanta aun de noche y da alimento a su casa y ración a sus criadas.', fr: 'Elle se lève quand il fait encore nuit, et donne la nourriture à sa maison.', ru: 'Она встаёт ещё ночью и раздаёт пищу в доме своём.', de: 'Sie steht auf, wenn es noch Nacht ist, und gibt ihrem Hause Speise.', pt: 'Levanta-se ainda de noite, e dá mantimento à sua casa.' },
  { es: 'Considera un campo y lo compra; con el fruto de sus manos planta una viña.', fr: 'Elle pense à un champ et l’acquiert ; du fruit de son travail elle plante une vigne.', ru: 'Задумает она о поле, и приобретает его; от плодов рук своих насаждает виноградник.', de: 'Sie denkt an ein Feld und erwirbt es; vom Ertrag ihrer Hände pflanzt sie einen Weinberg.', pt: 'Examina um campo e o compra; planta uma vinha com o fruto de suas mãos.' },
  { es: 'Ciñe de fuerza sus lomos y fortalece sus brazos.', fr: 'Elle ceint de force ses reins et affermit ses bras.', ru: 'Препоясывает силою чресла свои и укрепляет мышцы свои.', de: 'Sie gürtet ihre Lenden mit Kraft und stärkt ihre Arme.', pt: 'Cinge os seus lombos de força e fortalece os seus braços.' },
  { es: 'Ve que va bien su comercio; su lámpara no se apaga de noche.', fr: 'Elle sent que ce qu’elle gagne est bon ; sa lampe ne s’éteint point pendant la nuit.', ru: 'Она чувствует, что занятие её хорошо, и светильник её не гаснет и ночью.', de: 'Sie merkt, dass ihr Handel gedeiht; ihre Lampe erlischt auch nachts nicht.', pt: 'Vê que é boa a sua mercadoria; a sua lâmpada não se apaga de noite.' },
  { es: 'Extiende sus manos a la rueca y sus dedos sostienen el huso.', fr: 'Elle met la main à la quenouille, et ses doigts tiennent le fuseau.', ru: 'Протягивает руки свои к прялке, и персты её берутся за веретено.', de: 'Sie streckt ihre Hände nach dem Spinnrocken aus und fasst die Spindel.', pt: 'Estende as suas mãos ao fuso, e suas palmas pegam na roca.' },
  { es: 'Abre su mano al pobre y extiende sus manos al necesitado.', fr: 'Elle tend la main au malheureux, elle ouvre ses bras à l’indigent.', ru: 'Длань свою она открывает бедному, и руку свою подаёт нуждающемуся.', de: 'Sie öffnet ihre Hand dem Armen und reicht ihre Hände dem Bedürftigen.', pt: 'Abre a sua mão ao pobre, e estende as suas mãos ao necessitado.' },
  { es: 'No teme a la nieve por su familia, pues toda su casa viste ropa doble.', fr: 'Elle ne craint pas la neige pour sa maison, car toute sa maison est vêtue de cramoisi.', ru: 'Не боится стужи для семьи своей, потому что вся семья её одета в двойные одежды.', de: 'Sie fürchtet den Schnee nicht für ihr Haus, denn ihr ganzes Haus ist in Purpur gekleidet.', pt: 'Não teme a neve pela sua casa, pois toda a sua família veste escarlate.' },
  { es: 'Se hace tapices; lino fino y púrpura es su vestido.', fr: 'Elle se fait des couvertures ; ses vêtements sont de fin lin et de pourpre.', ru: 'Она делает себе ковры; виссон и пурпур — одежда её.', de: 'Sie fertigt sich Decken an; feines Leinen und Purpur sind ihr Gewand.', pt: 'Faz para si tapeçarias; de linho fino e púrpura é a sua veste.' },
  { es: 'Su marido es conocido en las puertas cuando se sienta con los ancianos del país.', fr: 'Son mari est considéré aux portes, lorsqu’il siège avec les anciens du pays.', ru: 'Муж её известен у ворот, когда сидит со старейшинами земли.', de: 'Ihr Mann ist bekannt in den Toren, wenn er bei den Ältesten des Landes sitzt.', pt: 'Seu marido é conhecido nas portas, quando se assenta com os anciãos da terra.' },
  { es: 'Hace telas de lino y las vende, y entrega cinturones al mercader.', fr: 'Elle fait des chemises et les vend, et elle livre des ceintures au marchand.', ru: 'Она делает покрывала и продаёт, и поясы доставляет купцам.', de: 'Sie fertigt leinene Gewänder und verkauft sie, und liefert Gürtel dem Händler.', pt: 'Faz panos de linho fino e vende-os, e entrega cintos ao mercador.' },
  { es: 'Fuerza y dignidad son su vestidura, y sonríe al día venidero.', fr: 'Elle est revêtue de force et de gloire, et elle se rit de l’avenir.', ru: 'Крепость и красота — одежда её, и весело смотрит она на будущее.', de: 'Kraft und Würde sind ihr Gewand, und sie lächelt dem kommenden Tag entgegen.', pt: 'Força e dignidade são os seus vestidos, e sorri para o dia futuro.' },
  { es: 'Abre su boca con sabiduría, y la enseñanza de bondad está en su lengua.', fr: 'Elle ouvre la bouche avec sagesse, et des instructions aimables sont sur sa langue.', ru: 'Уста свои открывает с мудростью, и кроткое наставление на языке её.', de: 'Sie öffnet ihren Mund mit Weisheit, und gütige Lehre ist auf ihrer Zunge.', pt: 'Abre a sua boca com sabedoria, e a lei da beneficência está na sua língua.' },
  { es: 'Vigila los caminos de su casa y no come el pan de la ociosidad.', fr: 'Elle veille sur ce qui se passe dans sa maison, et ne mange pas le pain de paresse.', ru: 'Она наблюдает за хозяйством в доме своём и не ест хлеба праздности.', de: 'Sie wacht über die Wege ihres Hauses und isst nicht das Brot der Trägheit.', pt: 'Olha pelo governo da sua casa, e não come o pão da preguiça.' },
  { es: 'Sus hijos se levantan y la llaman dichosa; su marido también la alaba:', fr: 'Ses fils se lèvent et la disent heureuse ; son mari aussi la loue :', ru: 'Встают дети и ублажают её — муж, и хвалит её:', de: 'Ihre Kinder stehen auf und preisen sie glücklich; auch ihr Mann rühmt sie:', pt: 'Levantam-se seus filhos e chamam-na bem-aventurada; seu marido também a louva:' },
  { es: '“Muchas hijas han obrado virtuosamente, pero tú las superas a todas.”', fr: '« Plusieurs filles ont une conduite vertueuse, mais toi, tu les surpasses toutes. »', ru: '«Много было жён добродетельных, но ты превзошла всех их».', de: '„Viele Töchter haben Tüchtiges geleistet, du aber übertriffst sie alle.“', pt: '“Muitas filhas têm procedido virtuosamente, mas tu a todas sobrepujas.”' },
  { es: 'Engañosa es la gracia y vana la hermosura; la mujer que teme al Eterno, ésa será alabada.', fr: 'La grâce est trompeuse et la beauté est vaine ; la femme qui craint l’Éternel est celle qui sera louée.', ru: 'Миловидность обманчива и красота суетна; но жена, боящаяся Господа, достойна хвалы.', de: 'Anmut ist trügerisch und Schönheit vergänglich; eine Frau, die den Ewigen fürchtet, sie soll gepriesen werden.', pt: 'Enganosa é a graça e vã a formosura; mas a mulher que teme ao Eterno, essa será louvada.' },
  { es: 'Dadle del fruto de sus manos, y alábenla sus obras en las puertas.', fr: 'Récompensez-la du fruit de son travail, et qu’aux portes ses œuvres la louent.', ru: 'Дайте ей от плода рук её, и да прославят её у ворот дела её!', de: 'Gebt ihr von der Frucht ihrer Hände, und ihre Werke sollen sie in den Toren preisen.', pt: 'Dai-lhe do fruto das suas mãos, e deixai que as suas obras a louvem nas portas.' },
];

export function translateByKey(
  key: string,
  lang: TranslationLanguage,
  englishFallback: string
): string {
  if (lang === 'en') return englishFallback;
  const entry = LITURGY_TRANSLATIONS[key];
  if (entry && entry[lang]) return entry[lang];
  return englishFallback;
}

export function translateMorningBlessing(
  englishSuffix: string,
  lang: TranslationLanguage
): string {
  if (lang === 'en') return englishSuffix;
  const entry = MORNING_BLESSING_TRANSLATIONS[englishSuffix];
  if (entry && entry[lang]) return entry[lang];
  return englishSuffix;
}

export function translateEshetChayilVerse(
  index: number,
  lang: TranslationLanguage,
  englishFallback: string
): string {
  if (lang === 'en') return englishFallback;
  const entry = ESHET_CHAYIL_VERSES[index];
  if (entry && entry[lang]) return entry[lang];
  return englishFallback;
}

export function translateShalomStanza(
  index: number,
  lang: TranslationLanguage,
  englishFallback: string
): string {
  if (lang === 'en') return englishFallback;
  const key = `shalom_${Math.min(4, Math.max(1, index + 1))}`;
  return translateByKey(key, lang, englishFallback);
}
