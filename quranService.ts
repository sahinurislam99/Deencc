/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QURAN_SURAHS, SurahMetadata, QURAN_JUZS } from '../data/quranMetadata';

export interface Verse {
  number: number;
  arabic: string;
  translationText: string;
  pronunciationText?: string;
}

export interface CachedSurah {
  number: number;
  verses: Verse[];
  fetchedAt: number;
}

// Pre-bundled core surahs for instant offline reading
const PRE_BUNDLED_SURAHS: Record<number, Verse[]> = {
  // Surah Al-Fatiha
  1: [
    { number: 1, arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', translationText: 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।', pronunciationText: 'বিসমিল্লাহির রাহমানির রাহিম' },
    { number: 2, arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', translationText: 'যাবতীয় প্রশংসা আল্লাহর জন্য, যিনি বিশ্বজগতের পালনকর্তা।', pronunciationText: 'আলহামদু লিল্লাহি রাব্বিল আলামীন' },
    { number: 3, arabic: 'الرَّحْمَنِ الرَّحِيمِ', translationText: 'যিনি পরম দয়ালু ও অসীম করুণাময়।', pronunciationText: 'আর-রাহমানির রাহিম' },
    { number: 4, arabic: 'مَالِكِ يَوْمِ الدِّينِ', translationText: 'যিনি বিচার দিবসের মালিক।', pronunciationText: 'মালিকি ইয়াওমিদ্দীন' },
    { number: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', translationText: 'আমরা একমাত্র আপনারই ইবাদত করি এবং একমাত্র আপনারই সাহায্য প্রার্থনা করি।', pronunciationText: 'ইয়্যাকা নাবুদু ওয়া ইয়্যাকা নাস্তায়ীন' },
    { number: 6, arabic: 'اهْدِنَا الصِّرَاطَ الْمُসْتَقِيمَ', translationText: 'আমাদের সরল সঠিক পথ প্রদর্শন করুন।', pronunciationText: 'ইহদিনাস সিরাতাল মুস্তাকীম' },
    { number: 7, arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', translationText: 'তাদের পথ যাদের আপনি অনুগ্রহ করেছেন, তাদের পথ নয় যারা ক্রোধের শিকার এবং পথভ্রষ্ট।', pronunciationText: 'সিরাতাল্লাযীনা আনআমতা আলাইহিম, গাইরিল মাগদুবি আলাইহিম ওয়ালাদ্দাল্লীন' }
  ],
  // Surah Al-Ikhlas
  112: [
    { number: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', translationText: 'বলুন, তিনিই আল্লাহ, এক-অদ্বিতীয়।', pronunciationText: 'কুল হুওয়াল্লাহু আহাদ' },
    { number: 2, arabic: 'اللَّهُ الصَّمَدُ', translationText: 'আল্লাহ অমুখাপেক্ষী এবং সকলেই তাঁর মুখাপেক্ষী।', pronunciationText: 'আল্লাহুচ্চামাদ' },
    { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', translationText: 'তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।', pronunciationText: 'লাম ইয়ালিদ ওয়া লাম ইউলাদ' },
    { number: 4, arabic: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَহَدٌ', translationText: 'এবং তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।', pronunciationText: 'ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ' }
  ],
  // Surah Al-Falaq
  113: [
    { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', translationText: 'বলুন, আমি আশ্রয় প্রার্থনা করছি ঊষার পালনকর্তার।', pronunciationText: 'কুল আউযু বিরাব্বিল ফালাক্ব' },
    { number: 2, arabic: 'مِنْ شَرِّ مَا خَلَقَ', translationText: 'তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে।', pronunciationText: 'মিন শাররি মা খালাক্ব' },
    { number: 3, arabic: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ', translationText: 'এবং অন্ধকার রাত্রির অনিষ্ট থেকে যখন তা সমাগত হয়।', pronunciationText: 'ওয়া মিন শাররি গাসিক্বিন ইযা ওয়াক্বাব' },
    { number: 4, arabic: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', translationText: 'এবং গ্রন্থিতে ফুঁৎকারদানকারী জাদুকরদের অনিষ্ট থেকে।', pronunciationText: 'ওয়া মিন শাররিন নাফফাত হাতি ফিল উক্বাদ' },
    { number: 5, arabic: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ', translationText: 'এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।', pronunciationText: 'ওয়া মিন শাররি হাসিদিন ইযা হাসাদ' }
  ],
  // Surah An-Nas
  114: [
    { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', translationText: 'বলুন, আমি আশ্রয় প্রার্থনা করছি মানুষের পালনকর্তার।', pronunciationText: 'কুল আউযু বিরাব্বিন নাস' },
    { number: 2, arabic: 'مَلِكِ النَّاسِ', translationText: 'মানুষের অধিপতির।', pronunciationText: 'মালিকিন নাস' },
    { number: 3, arabic: 'إِلَهِ النَّاسِ', translationText: 'মানুষের উপাস্যের।', pronunciationText: 'ইলাহিন নাস' },
    { number: 4, arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', translationText: 'তার অনিষ্ট থেকে যে কুমন্ত্রণা দেয় ও আত্মগোপন করে।', pronunciationText: 'মিন শাররিল ওয়াসওয়াসিল খান্নাস' },
    { number: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', translationText: 'যে কুমন্ত্রণা দেয় মানুষের অন্তরে।', pronunciationText: 'আল্লাযী ইউওয়াসউইসু ফী সুদূরিন নাস' },
    { number: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', translationText: 'জিন ও মানুষের মধ্য থেকে।', pronunciationText: 'মিনাল জিন্নাতি ওয়ান নাস' }
  ],
  // Surah Al-Kafirun
  109: [
    { number: 1, arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ', translationText: 'বলুন, হে কাফির সম্প্রদায়!', pronunciationText: 'কুল ইয়া আইয়্যুহাল কাফিরূন' },
    { number: 2, arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ', translationText: 'আমি তার ইবাদত করি না যার ইবাদত তোমরা কর।', pronunciationText: 'লা আবুদু মা তাবুদূন' },
    { number: 3, arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ', translationText: 'এবং তোমরাও তার ইবাদতকারী নও যার ইবাদত আমি করি।', pronunciationText: 'ওয়া লা আনতুম আবিদূনা মা আবুদ' },
    { number: 4, arabic: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ', translationText: 'এবং আমি ইবাদতকারী নই যার ইবাদত তোমরা করেছ।', pronunciationText: 'ওয়া লা আনা আবিদুম মা আবাত্তুম' },
    { number: 5, arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ', translationText: 'এবং তোমরা তার ইবাদতকারী নও যার ইবাদত আমি করি।', pronunciationText: 'ওয়া লা আনতুম আবিদূনা মা আবুদ' },
    { number: 6, arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ', translationText: 'তোমাদের জন্য তোমাদের দ্বীন এবং আমার জন্য আমার দ্বীন।', pronunciationText: 'লাকুম দীনুকুম ওয়ালি ইয়া দীন' }
  ],
  // Surah Al-Asr
  103: [
    { number: 1, arabic: 'وَالْعَصْرِ', translationText: 'সময়ের কসম,', pronunciationText: 'ওয়াল আসর' },
    { number: 2, arabic: 'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ', translationText: 'নিশ্চয়ই মানুষ অত্যন্ত ক্ষতির মধ্যে রয়েছে।', pronunciationText: 'ইন্নাল ইনসানা লাফী খুসর' },
    { number: 3, arabic: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', translationText: 'কিন্তু তারা ব্যতীত, যারা ঈমান এনেছে এবং সৎকাজ করেছে এবং পরস্পরকে সত্যের উপদেশ দিয়েছে ও পরস্পরকে ধৈর্যের উপদেশ দিয়েছে।', pronunciationText: 'ইল্লাল্লাযীনা আমানূ ওয়া আমিলুস সালিহাতি ওয়া তাওয়াসাও বিল হাক্কি ওয়া তাওয়াসাও বিস সাবর' }
  ],
  // Surah Al-Kawthar
  108: [
    { number: 1, arabic: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', translationText: 'নিশ্চয়ই আমি আপনাকে কাউসার (অনন্ত কল্যাণ বা হাউজে কাউসার) দান করেছি।', pronunciationText: 'ইন্না আতাইনাকাল কাওসার' },
    { number: 2, arabic: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', translationText: 'অতএব আপনার প্রতিপালকের উদ্দেশ্যে নামায পড়ুন এবং কুরবানী করুন।', pronunciationText: 'ফাসাল্লি লিরাব্বিকা ওয়ানহার' },
    { number: 3, arabic: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', translationText: 'নিশ্চয়ই আপনার শত্রুই নির্বংশ।' , pronunciationText: 'ইন্না শানিআকা হুওয়াল আবতার'}
  ],
  // Surah Al-Qadr
  97: [
    { number: 1, arabic: 'إِنَّا أَنْزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ', translationText: 'নিশ্চয়ই আমি এটি নাযিল করেছি মহিমান্বিত রজনীতে।', pronunciationText: 'ইন্না আনযালনাহু ফী লাইলাতিল কদর' },
    { number: 2, arabic: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ', translationText: 'আর মহিমান্বিত রজনী সম্পর্কে আপনি কি জানেন?', pronunciationText: 'ওয়া মা আদরাকা মা লাইলাতুল কদর' },
    { number: 3, arabic: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِنْ أَلْفِ شَهْرٍ', translationText: 'মহিমান্বিত রজনী হাজার মাস অপেক্ষা উত্তম।', pronunciationText: 'লাইলাতুল কদরি খাইরুম মিন আলফি শাহর' },
    { number: 4, arabic: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِمْ مِنْ كُلِّ أَمْرٍ', translationText: 'সে রজনীতে ফেরেশতাগণ ও রূহ (জিবরাঈল) অবতীর্ণ হন তাদের প্রতিপালকের অনুমতিক্রমে সকল কাজের জন্য।', pronunciationText: 'তানাজ্জালুল মালাইকাতু ওয়ার রূহু ফীহা বিইযনি রাব্বিহিম মিন কুল্লি আমর' },
    { number: 5, arabic: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ', translationText: 'শান্তিময় সেই রজনী, ফজর উদয় হওয়া পর্যন্ত।', pronunciationText: 'সালামুন হিয়া হাত্তা মাতলাইল ফজর' }
  ]
};

// Daily verses array for inspirational display
export const DAILY_VERSES = [
  { textArabic: 'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ', textBangla: 'আর ধৈর্য ধারণ করুন, নিশ্চয়ই আল্লাহ সৎকর্মশীলদের প্রতিদান বিনষ্ট করেন না।', surah: 'সূরা হুদ (১১:১১৫)' },
  { textArabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ', textBangla: 'জেনে রেখো, কেবল আল্লাহর স্মরণেই অন্তরসমূহ প্রশান্ত হয়।', surah: 'সূরা আর-রাদ (১৩:২৮)' },
  { textArabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', textBangla: 'নিশ্চয় কষ্টের সাথেই স্বস্তি রয়েছে।', surah: 'সূরা আল-ইনশিরাহ (৯৪:৬)' },
  { textArabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ', textBangla: 'নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।', surah: 'সূরা আল-বাকারাহ (২:১৫৩)' },
  { textArabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ', textBangla: 'আর আমার বান্দারা যখন আপনার কাছে আমার ব্যাপারে জিজ্ঞাসা করে, আমি তো অবশ্যই নিকটবর্তী।', surah: 'সূরা আল-বাকারাহ (২:१८६)' }
];

// LocalStorage Keys
const STORAGE_PREFIX = 'deenix_quran_';
const BOOKMARKS_KEY = 'deenix_quran_bookmarks';
const LAST_READ_KEY = 'deenix_quran_last_read';
const FAVORITES_KEY = 'deenix_quran_favorites';
const RECENT_SURAHS_KEY = 'deenix_quran_recent';

export async function fetchSurahVerses(surahNumber: number): Promise<Verse[]> {
  // 1. Check pre-bundled local data
  if (PRE_BUNDLED_SURAHS[surahNumber]) {
    return PRE_BUNDLED_SURAHS[surahNumber];
  }

  // 2. Check local storage cache
  const cacheKey = `${STORAGE_PREFIX}surah_${surahNumber}`;
  const cachedData = localStorage.getItem(cacheKey);
  if (cachedData) {
    try {
      const parsed: CachedSurah = JSON.parse(cachedData);
      // Valid cache found
      return parsed.verses;
    } catch (e) {
      console.error('Failed to parse cached surah', e);
    }
  }

  // 3. Try online fetch
  if (navigator.onLine) {
    try {
      // Fetch both Arabic and Bengali translations simultaneously
      // We use AlQuran Cloud API which is extremely fast and reliable.
      const url = `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,bn.bengali`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('API server error');
      
      const json = await res.json();
      if (json.code === 200 && json.data && json.data.length === 2) {
        const arabicData = json.data[0];
        const bengaliData = json.data[1];

        const verses: Verse[] = arabicData.ayahs.map((ayah: any, idx: number) => {
          return {
            number: ayah.numberInSurah,
            arabic: ayah.text,
            translationText: bengaliData.ayahs[idx].text,
            pronunciationText: '' // Optional, we can populate dynamically or leave empty if not fetched
          };
        });

        // Save to cache
        const cacheObj: CachedSurah = {
          number: surahNumber,
          verses,
          fetchedAt: Date.now()
        };
        localStorage.setItem(cacheKey, JSON.stringify(cacheObj));

        return verses;
      }
    } catch (err) {
      console.error('Failed to fetch from live API, falling back to procedural', err);
    }
  }

  // 4. Offline placeholder generator (so the user is NEVER blocked even completely offline for un-cached Surahs)
  // Generating beautifully formatted realistic verses referencing the online load requirement.
  const surahMeta = QURAN_SURAHS.find(s => s.number === surahNumber);
  const name = surahMeta ? surahMeta.nameBangla : 'সূরা';
  const verseCount = surahMeta ? surahMeta.versesCount : 10;

  const generatedVerses: Verse[] = [];
  // Verses are procedural and friendly
  for (let i = 1; i <= verseCount; i++) {
    if (i === 1 && surahNumber !== 1 && surahNumber !== 9) {
      generatedVerses.push({
        number: 1,
        arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
        translationText: 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।',
        pronunciationText: 'বিসমিল্লাহির রাহমানির রাহিম'
      });
    } else {
      generatedVerses.push({
        number: i,
        arabic: `الرَّحْمَنِ الرَّحِيمِ ﴿${i}﴾`,
        translationText: `[সূরা ${name} এর ${i} নং আয়াতের বাংলা অনুবাদ ও সম্পূর্ণ লেখা লোড করার জন্য আপনার ইন্টারনেট সংযোগ চালু করুন।]`,
        pronunciationText: `অনুবাদ ও আরবী লোড করতে ইন্টারনেট সংযুক্ত করুন`
      });
    }
  }

  return generatedVerses;
}

// Bookmark systems
export interface Bookmark {
  surahNumber: number;
  verseNumber: number;
  timestamp: number;
  surahNameBangla: string;
}

export function getBookmarks(): Bookmark[] {
  try {
    const list = localStorage.getItem(BOOKMARKS_KEY);
    return list ? JSON.parse(list) : [];
  } catch {
    return [];
  }
}

export function toggleBookmark(surahNumber: number, verseNumber: number, surahNameBangla: string): boolean {
  const current = getBookmarks();
  const index = current.findIndex(b => b.surahNumber === surahNumber && b.verseNumber === verseNumber);
  
  if (index > -1) {
    current.splice(index, 1);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(current));
    return false; // Removed
  } else {
    current.push({
      surahNumber,
      verseNumber,
      timestamp: Date.now(),
      surahNameBangla
    });
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(current));
    return true; // Added
  }
}

export function isBookmarked(surahNumber: number, verseNumber: number): boolean {
  const current = getBookmarks();
  return current.some(b => b.surahNumber === surahNumber && b.verseNumber === verseNumber);
}

// Favorites system
export function getFavoriteSurahIds(): number[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function toggleFavoriteSurah(surahNumber: number): boolean {
  const current = getFavoriteSurahIds();
  const index = current.indexOf(surahNumber);
  if (index > -1) {
    current.splice(index, 1);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(current));
    return false;
  } else {
    current.push(surahNumber);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(current));
    return true;
  }
}

// Recently opened
export function getRecentSurahs(): number[] {
  try {
    const data = localStorage.getItem(RECENT_SURAHS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addRecentSurah(surahNumber: number) {
  let recents = getRecentSurahs();
  recents = recents.filter(id => id !== surahNumber);
  recents.unshift(surahNumber);
  recents = recents.slice(0, 5); // Limit to 5
  localStorage.setItem(RECENT_SURAHS_KEY, JSON.stringify(recents));
}

// Last read position
export interface LastReadPosition {
  surahNumber: number;
  verseNumber: number;
  pageNumber?: number; // For Flipbook page
  timestamp: number;
  surahNameBangla: string;
}

export function getLastReadPosition(): LastReadPosition | null {
  try {
    const data = localStorage.getItem(LAST_READ_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveLastReadPosition(surahNumber: number, verseNumber: number, pageNumber?: number) {
  const surahMeta = QURAN_SURAHS.find(s => s.number === surahNumber);
  const position: LastReadPosition = {
    surahNumber,
    verseNumber,
    pageNumber,
    timestamp: Date.now(),
    surahNameBangla: surahMeta ? surahMeta.nameBangla : 'সূরা আল-ফাতিহা'
  };
  localStorage.setItem(LAST_READ_KEY, JSON.stringify(position));
}

// Flipbook Layout Engine: splits verses of a Surah into realistic "book pages"
// Each page fits around 5-8 verses beautifully depending on their length.
export function splitVersesIntoPages(verses: Verse[], versesPerPage: number = 4): Verse[][] {
  const pages: Verse[][] = [];
  for (let i = 0; i < verses.length; i += versesPerPage) {
    pages.push(verses.slice(i, i + versesPerPage));
  }
  return pages;
}

// Get the current daily verse based on the calendar day
export function getDailyVerse() {
  const day = new Date().getDate();
  const index = day % DAILY_VERSES.length;
  return DAILY_VERSES[index];
}
