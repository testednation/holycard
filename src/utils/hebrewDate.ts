/**
 * Offline Gregorian-to-Hebrew Date Converter & Simcha Dedication Formatter.
 * Uses the browser's built-in Intl Hebrew calendar with traditional Hebrew gematria formatting.
 */

export interface HebrewDateResult {
  /** Gregorian ISO date YYYY-MM-DD */
  isoDate: string;
  /** Formatted Gregorian display, e.g., "May 18, 2026" */
  gregorianDisplay: string;
  /** Hebrew date in English transliteration, e.g., "2 Sivan 5786" */
  englishHebrewDate: string;
  /** Traditional Hebrew script with gematria day & year, e.g., "ב׳ סִיוָן תשפ״ו" */
  hebrewScriptDate: string;
  day: number;
  monthEn: string;
  monthHe: string;
  year: number;
}

const HEBREW_ONES = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'];
const HEBREW_TENS = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'];
const HEBREW_HUNDREDS = ['', 'ק', 'ר', 'ש', 'ת'];

/**
 * Convert a positive integer (1..999) into traditional Hebrew gematria letters
 * with geresh (׳) for single letters and gershayim (״) before the final letter.
 * Handles 15 -> ט״ו and 16 -> ט״ז cleanly.
 */
export function toHebrewGematria(num: number): string {
  const n = Math.floor(Math.abs(num));
  if (n === 0) return '';

  const letters: string[] = [];
  let rem = n % 1000;

  while (rem >= 400) {
    letters.push('ת');
    rem -= 400;
  }
  if (rem >= 100) {
    const h = Math.floor(rem / 100);
    letters.push(HEBREW_HUNDREDS[h]);
    rem %= 100;
  }

  if (rem === 15) {
    letters.push('ט', 'ו');
  } else if (rem === 16) {
    letters.push('ט', 'ז');
  } else {
    if (rem >= 10) {
      const t = Math.floor(rem / 10);
      letters.push(HEBREW_TENS[t]);
      rem %= 10;
    }
    if (rem > 0) {
      letters.push(HEBREW_ONES[rem]);
    }
  }

  if (letters.length === 0) return '';
  if (letters.length === 1) return `${letters[0]}׳`;
  return `${letters.slice(0, -1).join('')}״${letters[letters.length - 1]}`;
}

const HEBREW_MONTH_MAP: Record<string, string> = {
  Tishri: 'תִּשְׁרֵי',
  Tishrei: 'תִּשְׁרֵי',
  Heshvan: 'חֶשְׁוָן',
  Cheshvan: 'חֶשְׁוָן',
  Kislev: 'כִּסְלֵו',
  Tevet: 'טֵבֵת',
  Shevat: 'שְׁבָט',
  Adar: 'אֲדָר',
  'Adar I': 'אֲדָר א׳',
  'Adar II': 'אֲדָר ב׳',
  Nisan: 'נִיסָן',
  Iyar: 'אִיָּר',
  Iyyar: 'אִיָּר',
  Sivan: 'סִיוָן',
  Tamuz: 'תַּמּוּז',
  Tammuz: 'תַּמּוּז',
  Av: 'אָב',
  Elul: 'אֱלוּל',
};

export function convertGregorianToHebrew(isoDate: string): HebrewDateResult | null {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [y, m, d] = isoDate.split('-').map(Number);
  // Use local noon to avoid DST/UTC day-boundary shifts
  const date = new Date(y, m - 1, d, 12, 0, 0);
  if (Number.isNaN(date.getTime())) return null;

  try {
    const enParts = new Intl.DateTimeFormat('en-u-ca-hebrew', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).formatToParts(date);

    const dayVal = Number(enParts.find((p) => p.type === 'day')?.value ?? '1');
    const monthEn = enParts.find((p) => p.type === 'month')?.value ?? 'Tishrei';
    const yearVal = Number(enParts.find((p) => p.type === 'year')?.value ?? '5786');

    let monthHe = HEBREW_MONTH_MAP[monthEn];
    if (!monthHe) {
      const heParts = new Intl.DateTimeFormat('he-u-ca-hebrew', {
        month: 'long',
      }).formatToParts(date);
      monthHe = heParts.find((p) => p.type === 'month')?.value ?? monthEn;
    }

    const dayHe = toHebrewGematria(dayVal);
    const yearHe = toHebrewGematria(yearVal % 1000);
    const hebrewScriptDate = `${dayHe} בְּ${monthHe} ${yearHe}`;
    const englishHebrewDate = `${dayVal} ${monthEn} ${yearVal}`;

    const gregorianDisplay = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(date);

    return {
      isoDate,
      gregorianDisplay,
      englishHebrewDate,
      hebrewScriptDate,
      day: dayVal,
      monthEn,
      monthHe,
      year: yearVal,
    };
  } catch {
    return null;
  }
}

export type DedicationTemplateId =
  | 'none'
  | 'bar_mitzvah'
  | 'bat_mitzvah'
  | 'wedding'
  | 'brit_milah'
  | 'shalom_zachor'
  | 'memorial'
  | 'shabbat_hosts'
  | 'custom';

export interface DedicationTemplateMeta {
  id: DedicationTemplateId;
  label: string;
  hebrewPrefix: string;
  englishPrefix: string;
  placeholderHebrew: string;
  placeholderEnglish: string;
}

export const DEDICATION_TEMPLATES: DedicationTemplateMeta[] = [
  {
    id: 'none',
    label: 'None',
    hebrewPrefix: '',
    englishPrefix: '',
    placeholderHebrew: '',
    placeholderEnglish: '',
  },
  {
    id: 'bar_mitzvah',
    label: 'Bar Mitzvah',
    hebrewPrefix: 'לְמַזָּל טוֹב וּלְהַגָּעָתוֹ לְמִצְווֹת שֶׁל',
    englishPrefix: 'In honor of the Bar Mitzvah of',
    placeholderHebrew: 'דָּוִד יוֹסֵף נֵרוֹ יָאִיר',
    placeholderEnglish: 'David Yosef Goldstein',
  },
  {
    id: 'bat_mitzvah',
    label: 'Bat Mitzvah',
    hebrewPrefix: 'לְמַזָּל טוֹב וּלְהַגָּעָתָהּ לְמִצְווֹת שֶׁל',
    englishPrefix: 'In honor of the Bat Mitzvah of',
    placeholderHebrew: 'נֹעָה שָׂרָה תִּחְיֶה',
    placeholderEnglish: 'Noa Sarah Cohen',
  },
  {
    id: 'wedding',
    label: 'Wedding & Sheva Brachot',
    hebrewPrefix: 'לְשִׂמְחַת נִשּׂוּאֵי הֶחָתָן וְהַכַּלָּה',
    englishPrefix: 'Celebrating the wedding of',
    placeholderHebrew: 'אַבְרָהָם וְשָׂרָה',
    placeholderEnglish: 'Avi & Sarah',
  },
  {
    id: 'brit_milah',
    label: 'Brit Milah',
    hebrewPrefix: 'לְזֵכֶר הַבְּרִית מִילָה שֶׁל',
    englishPrefix: 'In honor of the Brit Milah of',
    placeholderHebrew: 'יִצְחָק בֶּן אַהֲרֹן',
    placeholderEnglish: 'Yitzchak ben Aharon',
  },
  {
    id: 'shalom_zachor',
    label: 'Shalom Zachor / Baby Naming',
    hebrewPrefix: 'לְכָבוֹד הוֹלֶדֶת',
    englishPrefix: 'In joyful celebration of the birth of',
    placeholderHebrew: 'רִבְקָה אֶסְתֵּר',
    placeholderEnglish: 'Rivka Esther',
  },
  {
    id: 'memorial',
    label: "L'ilui Nishmat (Memorial)",
    hebrewPrefix: 'לְעִלּוּי נִשְׁמַת',
    englishPrefix: 'In loving memory of',
    placeholderHebrew: 'מֹשֶׁה בֶּן יַעֲקֹב ע״ה',
    placeholderEnglish: 'Moshe ben Yaakov, z"l',
  },
  {
    id: 'shabbat_hosts',
    label: 'Shabbat & Yom Tov Table',
    hebrewPrefix: 'לִכְבוֹד שַׁבָּת קֹדֶשׁ · מִשְׁפַּחַת',
    englishPrefix: 'Shabbat Shalom from the table of',
    placeholderHebrew: 'מִשְׁפַּחַת לֵוִי',
    placeholderEnglish: 'The Levy Family',
  },
  {
    id: 'custom',
    label: 'Custom Line',
    hebrewPrefix: '',
    englishPrefix: '',
    placeholderHebrew: 'לִכְבוֹד שַׁבָּת וְיוֹם טוֹב',
    placeholderEnglish: 'Dedicated by Congregation Beth Shalom',
  },
];

export function formatDedicationLines(params: {
  template: DedicationTemplateId;
  honoreeHebrew: string;
  honoreeEnglish: string;
  customLine: string;
  gregorianDate: string;
  includeHebrewDate: boolean;
  includeGregorianDate: boolean;
}): { hebrewLine: string; englishLine: string; dateLine: string } {
  if (params.template === 'none') {
    return { hebrewLine: '', englishLine: '', dateLine: '' };
  }

  const meta = DEDICATION_TEMPLATES.find((t) => t.id === params.template);
  const heName = params.honoreeHebrew.trim();
  const enName = params.honoreeEnglish.trim();
  const custom = params.customLine.trim();

  let hebrewLine = '';
  let englishLine = '';

  if (params.template === 'custom') {
    hebrewLine = heName;
    englishLine = custom || enName;
  } else if (meta) {
    if (heName) {
      hebrewLine = `${meta.hebrewPrefix} ${heName}`.trim();
    }
    if (enName) {
      englishLine = `${meta.englishPrefix} ${enName}`.trim();
    } else if (custom) {
      englishLine = custom;
    }
  }

  const dateParts: string[] = [];
  const converted = params.gregorianDate ? convertGregorianToHebrew(params.gregorianDate) : null;
  if (converted) {
    if (params.includeHebrewDate) {
      dateParts.push(converted.hebrewScriptDate);
      if (englishLine && !hebrewLine) {
        dateParts.push(converted.englishHebrewDate);
      }
    }
    if (params.includeGregorianDate) {
      dateParts.push(converted.gregorianDisplay);
    }
  }

  return {
    hebrewLine,
    englishLine,
    dateLine: dateParts.join(' · '),
  };
}
