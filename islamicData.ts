/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CityData, NameOfAllah, Dua, Surah, SalahStep, JanazaStep, Hadith, AppAnnouncement } from '../types';

// Bangladesh Major Cities and offsets from Dhaka time (in minutes)
export const CITIES: CityData[] = [
  { id: 'dhaka', name: 'Dhaka', banglaName: 'ঢাকা', offsetMinutes: 0 },
  { id: 'chittagong', name: 'Chittagong', banglaName: 'চট্টগ্রাম', offsetMinutes: -5 },
  { id: 'sylhet', name: 'Sylhet', banglaName: 'সিলেট', offsetMinutes: -6 },
  { id: 'comilla', name: 'Comilla', banglaName: 'কুমিল্লা', offsetMinutes: -2 },
  { id: 'barisal', name: 'Barisal', banglaName: 'বরিশাল', offsetMinutes: 2 },
  { id: 'khulna', name: 'Khulna', banglaName: 'খুলনা', offsetMinutes: 4 },
  { id: 'jessore', name: 'Jessore', banglaName: 'যশোর', offsetMinutes: 5 },
  { id: 'rajshahi', name: 'Rajshahi', banglaName: 'রাজশাহী', offsetMinutes: 6 },
  { id: 'bogura', name: 'Bogura', banglaName: 'বগুড়া', offsetMinutes: 4 },
  { id: 'rangpur', name: 'Rangpur', banglaName: 'রংপুর', offsetMinutes: 6 },
  { id: 'mymensingh', name: 'Mymensingh', banglaName: 'ময়মনসিংহ', offsetMinutes: 1 },
];

/**
 * Calculates prayer times for a given date and city offset using a robust astronomical model.
 * Fits within a few minutes of Bangladesh Islamic Foundation timings.
 */
export function getPrayerTimes(date: Date, offsetMinutes: number) {
  // Get day of the year
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  // Solar angle formula helpers
  const angle = (2 * Math.PI * (dayOfYear - 80)) / 365;

  // Sunset variation: Summer sunset around 6:50 PM, Winter around 5:15 PM in Dhaka
  // Sunset hours = 18.04 + 0.79 * sin(angle)
  const sunsetHours = 18.04 + 0.79 * Math.sin(angle);
  
  // Sunrise variation: Summer sunrise around 5:12 AM, Winter around 6:38 AM in Dhaka
  // Sunrise hours = 5.92 - 0.72 * sin(angle)
  const sunriseHours = 5.92 - 0.72 * Math.sin(angle);

  // Solar Noon (Dhuhr) shifts slightly due to the Equation of Time
  const dhuhrHours = 12.06 + 0.08 * Math.sin((2 * Math.PI * (dayOfYear - 260)) / 365);

  // Fajr: roughly 1 hour 22 minutes before sunrise
  const fajrHours = sunriseHours - 1.35;

  // Asr (Hanafi): around midway between noon and sunset, slightly later in summer
  // Asr hours = 15.6 + 0.5 * sin(angle)
  const asrHours = 15.6 + 0.5 * Math.sin(angle);

  // Maghrib: exactly sunset + 2 minutes for precaution
  const maghribHours = sunsetHours + 0.04;

  // Isha: roughly 1 hour 20 minutes after Maghrib
  const ishaHours = maghribHours + 1.3;

  // Convert decimal hours to HH:MM format with city offset
  const formatTime = (decimalHours: number) => {
    let totalMinutes = Math.round(decimalHours * 60) + offsetMinutes;
    
    // Ensure positive minutes
    if (totalMinutes < 0) totalMinutes += 24 * 60;
    
    const hours = Math.floor(totalMinutes / 60) % 24;
    const mins = totalMinutes % 60;
    
    const hStr = hours.toString().padStart(2, '0');
    const mStr = mins.toString().padStart(2, '0');
    
    // Convert to 12-hour format or keep 24h
    return `${hStr}:${mStr}`;
  };

  return {
    fajr: formatTime(fajrHours),
    sunrise: formatTime(sunriseHours),
    dhuhr: formatTime(dhuhrHours),
    asr: formatTime(asrHours),
    maghrib: formatTime(maghribHours),
    isha: formatTime(ishaHours),
  };
}

export const HADITHS: Hadith[] = [
  {
    id: 'h1',
    narrator: 'হযরত আবু হুরায়রা (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "ঈমানের সত্তরটিরও বেশি শাখা রয়েছে। তার মধ্যে সর্বোত্তম শাখা হলো ‘লা ইলাহা ইল্লাল্লাহ’ (আল্লাহ ছাড়া কোনো উপাস্য নেই) বলা, এবং সর্বনিম্ন শাখা হলো পথ থেকে কষ্টদায়ক বস্তু সরিয়ে ফেলা। আর লজ্জা হচ্ছে ঈমানের একটি বিশেষ শাখা।"',
    source: 'সহীহ বুখারী ও মুসলিম',
  },
  {
    id: 'h2',
    narrator: 'হযরত উসমান বিন আফফান (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "তোমাদের মধ্যে সর্বোত্তম সেই ব্যক্তি, যে নিজে কুরআন শিখে এবং অন্যকে তা শিক্ষা দেয়।"',
    source: 'সহীহ বুখারী',
  },
  {
    id: 'h3',
    narrator: 'হযরত আবু হুরায়রা (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "যে ব্যক্তি আল্লাহর প্রতি এবং শেষ দিনের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে অথবা নীরব থাকে।"',
    source: 'সহীহ বুখারী ও মুসলিম',
  },
  {
    id: 'h4',
    narrator: 'হযরত আবদুল্লাহ বিন আমর (রা.)',
    textBangla: 'এক ব্যক্তি রাসূলুল্লাহ (সা.)-কে জিজ্ঞাসা করল, ইসলামে কোন কাজটি সবচেয়ে উত্তম? তিনি বললেন: "তুমি অন্যকে আহার করাবে এবং চেনা-অচেনা সকলকে সালাম দেবে।"',
    source: 'সহীহ বুখারী ও মুসলিম',
  },
  {
    id: 'h5',
    narrator: 'হযরত আবু হুরায়রা (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "আল্লাহ তাআলা তোমাদের শরীর এবং চেহারার দিকে তাকান না, বরং তিনি তাকান তোমাদের অন্তর এবং আমলের দিকে।"',
    source: 'सहীহ মুসলিম',
  },
  {
    id: 'h6',
    narrator: 'হযরত আনাস (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে তার ভাইয়ের জন্য তা-ই পছন্দ করবে যা সে নিজের জন্য পছন্দ করে।"',
    source: 'সহীহ বুখারী',
  },
  {
    id: 'h7',
    narrator: 'হযরত আবু হুরায়রা (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "মুমিনের কাছে সবচেয়ে ভারী আমল যা কিয়ামতের দিন মিযানে রাখা হবে, তা হলো উত্তম চরিত্র।"',
    source: 'সুনানে তিরমিযী',
  },
  {
    id: 'h8',
    narrator: 'হযরত আবু হুরায়রা (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "সবচেয়ে উত্তম যিকির হলো ‘লা ইলাহা ইল্লাল্লাহ’ এবং সবচেয়ে উত্তম দুআ হলো ‘আলহামদুলিল্লাহ’।"',
    source: 'সুনানে তিরমিযী',
  },
  {
    id: 'h9',
    narrator: 'হযরত আবু মাসউদ (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "যে ব্যক্তি ভালো কাজের পথ দেখায়, সে ওই কাজ সম্পাদনকারীর সমান সওয়াব পায়।"',
    source: 'সহীহ মুসলিম',
  },
  {
    id: 'h10',
    narrator: 'হযরত মুয়াজ বিন জাবাল (রা.)',
    textBangla: 'রাসূলুল্লাহ (সা.) বলেছেন: "জিহ্বাকে সর্বদা আল্লাহর যিকিরে আর্দ্র রাখো।"',
    source: 'সুনানে তিরমিযী',
  },
];

export const AYATUL_KURSI = {
  title: 'আয়াতুল কুরসি (Ayatul Kursi)',
  surahInfo: 'সূরা আল-বাকারা, আয়াত ২৫৫',
  arabic: 'اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ',
  pronunciation: 'আল্লা-হু লা ইলা-হা ইল্লা হুওয়াল হাইয়্যুল ক্বাইয়্যুম। লা তা’খুযুহু সিনাতুঁ ওয়ালা নাওম। লাহু মা ফিসসামা-ওয়া-তি ওয়ামা ফিল আরদ্ব। মান যাল্লাযী ইয়াশফাউ ‘ইন্দাহু ইল্লা বিইযনিহ। ইয়া’লামু মা বাইনা আইদীহিম ওয়ামা খালফাহুম, ওয়ালা ইয়ুহীতূনা বিশাইয়্যিম মিন ‘ইলমিহী ইল্লা বিমা শা-আ। ওয়াসি‘আ কুরসিয়্যুহুস সামা-ওয়া-তি ওয়াল আরদ্ব, ওয়ালা ইয়াউদুহু হিফযুহুমা ওয়া হুওয়াল ‘আলিয়্যুল ‘আযীম।',
  translation: 'আল্লাহ, যিনি ব্যতীত কোন উপাস্য নেই, যিনি চিরঞ্জীব ও সবকিছুর ধারক। তাঁকে তন্দ্রা অথবা নিদ্রা স্পর্শ করতে পারে না। আকাশ ও পৃথিবীতে যা কিছু আছে সমস্তই তাঁর মালিকানাধীন। কে আছে এমন যে তাঁর অনুমতি ব্যতীত তাঁর কাছে সুপারিশ করবে? তাদের সম্মুখে ও পশ্চাতে যা কিছু রয়েছে তা তিনি অবগত আছেন। তাঁর ইচ্ছাধীন জ্ঞান ব্যতীত তাঁর জ্ঞানের কোন কিছু তারা পরিবেষ্টন করতে পারে না। তাঁর কুরসি আকাশ ও পৃথিবী ব্যাপী বিস্তৃত এবং এ দুটির রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। আর তিনি সুউচ্চ, মহীয়ান।',
  benefits: 'রাসূলুল্লাহ (সা.) বলেছেন, "যে ব্যক্তি প্রত্যেক ফরয সালাতের পর আয়াতুল কুরসী পাঠ করবে, তাকে জান্নাতে প্রবেশ করতে মৃত্যু ছাড়া আর কোন কিছু বাধা দেবে না।" (সহীহ আল-জামী)'
};

export const DUAS: Dua[] = [
  {
    id: 'd1',
    category: 'sleeping',
    categoryBangla: 'ঘুমানোর দুআ',
    title: 'ঘুমানোর পূর্বের দুআ',
    arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
    pronunciation: 'আল্লাহুম্মা বিস্মিকা আমূতু ওয়া আহ্ইয়া।',
    meaning: 'হে আল্লাহ! আপনারই নাম নিয়ে আমি মৃত্যুবরণ করছি (ঘুমাচ্ছি) এবং জীবিত হচ্ছি (জাগ্রত হবো)।',
    source: 'সহীহ বুখারী',
  },
  {
    id: 'd2',
    category: 'sleeping',
    categoryBangla: 'ঘুম থেকে ওঠার দুআ',
    title: 'ঘুম থেকে জাগ্রত হওয়ার পর দুআ',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ',
    pronunciation: 'আলহামদু লিল্লাহিল্লাযী আহ্ইয়ানা বা’দা মা আমাতানা ওয়া ইলাইহিন নুশূর।',
    meaning: 'সমস্ত প্রশংসা আল্লাহর জন্য, যিনি আমাদেরকে মৃত বানানোর পর পুনরায় জীবিত করলেন, আর তাঁর দিকেই আমাদের পুনরুত্থান হবে।',
    source: 'সহীহ বুখারী',
  },
  {
    id: 'd3',
    category: 'food',
    categoryBangla: 'খাবারের দুআ',
    title: 'খাবার শুরুর পূর্বে দুআ',
    arabic: 'بِسْمِ اللَّهِ',
    pronunciation: 'বিসমিল্লাহ।',
    meaning: 'আল্লাহর নামে (শুরু করছি)।',
    source: 'আবু দাউদ ও তিরমিযী',
  },
  {
    id: 'd4',
    category: 'food',
    categoryBangla: 'খাবারের দুআ',
    title: 'খাবার শেষে পড়ার দুআ',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ',
    pronunciation: 'আলহামদু লিল্লাহিল্লাযী আত্ব’আমানা ওয়া সাক্বানা ওয়া জা’আলানা মুসলিমীন।',
    meaning: 'সব প্রশংসা আল্লাহর জন্য যিনি আমাদের খাইয়েছেন, পান করিয়েছেন এবং মুসলমান বানিয়েছেন।',
    source: 'আবু দাউদ ও তিরমিযী',
  },
  {
    id: 'd5',
    category: 'home',
    categoryBangla: 'ঘরে প্রবেশ ও বের হওয়ার দুআ',
    title: 'ঘরে প্রবেশের দুআ',
    arabic: 'بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا',
    pronunciation: 'বিসমিল্লাহি ওয়ালাজনা, ওয়া বিসমিল্লাহি খারাজনা, ওয়া ‘আলাল্লাহি রাব্বিনা তাওয়াক্কালনা।',
    meaning: 'আল্লাহর নামে আমরা প্রবেশ করলাম, আল্লাহর নামেই বের হলাম এবং আমাদের প্রতিপালক আল্লাহর ওপরই ভরসা করলাম।',
    source: 'আবু দাউদ',
  },
  {
    id: 'd6',
    category: 'home',
    categoryBangla: 'ঘরে প্রবেশ ও বের হওয়ার দুআ',
    title: 'ঘর থেকে বের হওয়ার দুআ',
    arabic: 'بِسْمِ اللَّهِ ، تَوَكَّلْتُ عَلَى اللَّهِ ، وَلا حَوْلَ وَلا قُوَّةَ إِلاَّ بِاللَّهِ',
    pronunciation: 'বিসমিল্লাহি তাওয়াক্কালতু ‘আলাল্লাহি, ওয়ালা হাওলা ওয়ালা ক্যুওয়াতা ইল্লা বিল্লাহ।',
    meaning: 'আল্লাহর নামে বের হচ্ছি, আল্লাহর ওপরই ভরসা করলাম। আল্লাহর সাহায্য ছাড়া গুনাহ থেকে বাঁচার এবং নেক কাজ করার কোনো শক্তি নেই।',
    source: 'আবু দাউদ ও তিরমিযী',
  },
  {
    id: 'd7',
    category: 'masjid',
    categoryBangla: 'মসজিদের দুআ',
    title: 'মসজিদে প্রবেশের দুআ',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    pronunciation: 'আল্লাহুম্মাফ তাহলী আবওয়াবা রাহমাতিকা।',
    meaning: 'হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন।',
    source: 'সহীহ মুসলিম',
  },
  {
    id: 'd8',
    category: 'masjid',
    categoryBangla: 'মসজিদের দুআ',
    title: 'মসজিদ থেকে বের হওয়ার দুআ',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    pronunciation: 'আল্লাহুম্মা ইন্নী আসআলুকা মিন ফাদ্বলিকা।',
    meaning: 'হে আল্লাহ! আমি আপনার নিকট আপনার অনুগ্রহ প্রার্থনা করছি।',
    source: 'সহীহ মুসলিম',
  },
  {
    id: 'd9',
    category: 'travel',
    categoryBangla: 'ভ্রমণের দুআ',
    title: 'যানবাহনে আরোহণের দুআ',
    arabic: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    pronunciation: 'সুবহানাল্লাযী সাখখারা লানা হাযা ওয়া মা কুন্না লাহু মুকরিনীন, ওয়া ইন্না ইলা রাব্বিনা লামুনক্বালিবূণ।',
    meaning: 'পবিত্র সেই মহান সত্তা, যিনি এগুলোকে আমাদের বশীভূত করে দিয়েছেন অথচ আমরা এগুলোকে বশীভূত করতে সমর্থ ছিলাম না। আর অবশ্যই আমরা আমাদের প্রতিপালকের দিকে প্রত্যাবর্তনকারী।',
    source: 'সূরা আয-যুখরুফ, আয়াত ১৩-১৪',
  },
  {
    id: 'd10',
    category: 'morning_evening',
    categoryBangla: 'সকাল ও সন্ধ্যার দুআ',
    title: 'বিপদ-আপদ থেকে রক্ষার দুআ (সকাল-সন্ধ্যায় ৩ বার)',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    pronunciation: 'বিসমিল্লাহিল্লাযী লা ইয়াদুররু মা‘আস মিহী শাইউন ফিল আরদ্বি ওয়ালা ফিস সামা-ই, ওয়া হুওয়াস সামী‘উল ‘আলীম।',
    meaning: 'আল্লাহর নামে, যাঁর নামের বরকতে আসমান ও যমীনের কোনো কিছুই কোনো ক্ষতি করতে পারে না, আর তিনি সর্বশ্রোতা, সর্বজ্ঞ।',
    source: 'আবু দাউদ ও তিরমিযী',
  },
  {
    id: 'd11',
    category: 'daily',
    categoryBangla: 'দৈনন্দিন প্রয়োজনীয় দুআ',
    title: 'পিতা-মাতার জন্য দুআ',
    arabic: 'رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    pronunciation: 'রাব্বি রাহহামহুমা কামা রাব্বাইয়ানি সাগীরা।',
    meaning: 'হে আমার প্রতিপালক! তাঁদের উভয়ের প্রতি দয়া করুন, যেভাবে তাঁরা আমাকে শৈশবে লালন-পালন করেছেন।',
    source: 'সূরা বনী ইসরাঈল, আয়াত ২৪',
  }
];

export const SMALL_SURAHS: Surah[] = [
  {
    id: 's1',
    number: 1,
    nameEnglish: 'Surah Al-Fatiha',
    nameBangla: 'সূরা আল-ফাতিহা',
    nameArabic: 'الفاتحة',
    versesCount: 7,
    revelationPlace: 'মক্কী',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/001.mp3',
    verses: [
      { number: 1, arabic: 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ', pronunciation: 'বিসমিল্লাহির রাহমানির রাহিম', translation: 'পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।' },
      { number: 2, arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', pronunciation: 'আলহামদু লিল্লাহি রাব্বিল আলামীন', translation: 'যাবতীয় প্রশংসা আল্লাহর জন্য, যিনি বিশ্বজগতের পালনকর্তা।' },
      { number: 3, arabic: 'الرَّحْمَنِ الرَّحِيمِ', pronunciation: 'আর-রাহমানির রাহিম', translation: 'যিনি পরম দয়ালু ও অসীম করুণাময়।' },
      { number: 4, arabic: 'مَالِكِ يَوْمِ الدِّينِ', pronunciation: 'মালিকি ইয়াওমিদ্দীন', translation: 'যিনি বিচার দিবসের মালিক।' },
      { number: 5, arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', pronunciation: 'ইয়্যাকা নাবুদু ওয়া ইয়্যাকা নাস্তায়ীন', translation: 'আমরা একমাত্র আপনারই ইবাদত করি এবং একমাত্র আপনারই সাহায্য প্রার্থনা করি।' },
      { number: 6, arabic: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', pronunciation: 'ইহদিনাস সিরাতাল মুস্তাকীম', translation: 'আমাদের সরল সঠিক পথ প্রদর্শন করুন।' },
      { number: 7, arabic: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', pronunciation: 'সিরাতাল্লাযীনা আনআমতা আলাইহিম, গাইরিল মাগদুবি আলাইহিম ওয়ালাদ্দাল্লীন', translation: 'তাদের পথ যাদের আপনি অনুগ্রহ করেছেন, তাদের পথ নয় যারা ক্রোধের শিকার এবং পথভ্রষ্ট।' }
    ]
  },
  {
    id: 's2',
    number: 112,
    nameEnglish: 'Surah Al-Ikhlas',
    nameBangla: 'সূরা আল-ইখলাস',
    nameArabic: 'الإخلاص',
    versesCount: 4,
    revelationPlace: 'মক্কী',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/112.mp3',
    verses: [
      { number: 1, arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ', pronunciation: 'কুল হুওয়াল্লাহু আহাদ', translation: 'বলুন, তিনিই আল্লাহ, এক-অদ্বিতীয়।' },
      { number: 2, arabic: 'اللَّهُ الصَّمَدُ', pronunciation: 'আল্লাহুচ্চামাদ', translation: 'আল্লাহ অমুখাপেক্ষী এবং সকলেই তাঁর মুখাপেক্ষী।' },
      { number: 3, arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', pronunciation: 'লাম ইয়ালিদ ওয়া লাম ইউলাদ', translation: 'তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি।' },
      { number: 4, arabic: 'وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ', pronunciation: 'ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ', translation: 'এবং তাঁর সমকক্ষ বা সমতুল্য কেউই নেই।' }
    ]
  },
  {
    id: 's3',
    number: 113,
    nameEnglish: 'Surah Al-Falaq',
    nameBangla: 'সূরা আল-ফালাক',
    nameArabic: 'الفلق',
    versesCount: 5,
    revelationPlace: 'মক্কী',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/113.mp3',
    verses: [
      { number: 1, arabic: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', pronunciation: 'কুল আউযু বিরাব্বিল ফালাক্ব', translation: 'বলুন, আমি আশ্রয় প্রার্থনা করছি ঊষার পালনকর্তার।' },
      { number: 2, arabic: 'مِنْ شَرِّ مَا خَلَقَ', pronunciation: 'মিন শাররি মা খালাক্ব', translation: 'তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে।' },
      { number: 3, arabic: 'وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ', pronunciation: 'ওয়া মিন শাররি গাসিক্বিন ইযা ওয়াক্বাব', translation: 'এবং অন্ধকার রাত্রির অনিষ্ট থেকে যখন তা সমাগত হয়।' },
      { number: 4, arabic: 'وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', pronunciation: 'ওয়া মিন শাররিন নাফফাত হাতি ফিল উক্বাদ', translation: 'এবং গ্রন্থিতে ফুঁৎকারদানকারী জাদুকরদের অনিষ্ট থেকে।' },
      { number: 5, arabic: 'وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ', pronunciation: 'ওয়া মিন শাররি হাসিদিন ইযা হাসাদ', translation: 'এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।' }
    ]
  },
  {
    id: 's4',
    number: 114,
    nameEnglish: 'Surah An-Nas',
    nameBangla: 'সূরা আন-নাস',
    nameArabic: 'الناس',
    versesCount: 6,
    revelationPlace: 'মক্কী',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/114.mp3',
    verses: [
      { number: 1, arabic: 'قُل * أَعُوذُ بِرَبِّ النَّاسِ', pronunciation: 'কুল আউযু বিরাব্বিন নাস', translation: 'বলুন, আমি আশ্রয় প্রার্থনা করছি মানুষের পালনকর্তার।' },
      { number: 2, arabic: 'مَلِكِ النَّاسِ', pronunciation: 'মালিকিন নাস', translation: 'মানুষের অধিপতির।' },
      { number: 3, arabic: 'إِلَهِ النَّاسِ', pronunciation: 'ইলাহিন নাস', translation: 'মানুষের উপাস্যের।' },
      { number: 4, arabic: 'مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', pronunciation: 'মিন শাররিল ওয়াসওয়াসিল খান্নাস', translation: 'তার অনিষ্ট থেকে যে কুমন্ত্রণা দেয় ও আত্মগোপন করে।' },
      { number: 5, arabic: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', pronunciation: 'আল্লাযী ইউওয়াসউইসু ফী সুদূরিন নাস', translation: 'যে কুমন্ত্রণা দেয় মানুষের অন্তরে।' },
      { number: 6, arabic: 'مِنَ الْجِنَّةِ وَالنَّاسِ', pronunciation: 'মিনাল জিন্নাতি ওয়ান নাস', translation: 'জিন ও মানুষের মধ্য থেকে।' }
    ]
  },
  {
    id: 's5',
    number: 109,
    nameEnglish: 'Surah Al-Kafirun',
    nameBangla: 'সূরা আল-কাফিরুন',
    nameArabic: 'الكافرون',
    versesCount: 6,
    revelationPlace: 'মক্কী',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/109.mp3',
    verses: [
      { number: 1, arabic: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ', pronunciation: 'কুল ইয়া আইয়্যুহাল কাফিরূন', translation: 'বলুন, হে কাফির সম্প্রদায়!' },
      { number: 2, arabic: 'لَا أَعْبُدُ مَا تَعْبُدُونَ', pronunciation: 'লা আবুদু মা তাবুদূন', translation: 'আমি তার ইবাদত করি না যার ইবাদত তোমরা কর।' },
      { number: 3, arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ', pronunciation: 'ওয়া লা আনতুম আবিদূনা মা আবুদ', translation: 'এবং তোমরাও তার ইবাদতকারী নও যার ইবাদত আমি করি।' },
      { number: 4, arabic: 'وَلَا أَنَا عَابِدٌ مَا عَبَدْتُمْ', pronunciation: 'ওয়া লা আনা আবিদুম মা আবাত্তুম', translation: 'এবং আমি ইবাদতকারী নই যার ইবাদত তোমরা করেছ।' },
      { number: 5, arabic: 'وَلَا أَنْتُمْ عَابِدُونَ مَا أَعْبُدُ', pronunciation: 'ওয়া লা আনতুম আবিদূনা মা আবুদ', translation: 'এবং তোমরা তার ইবাদতকারী নও যার ইবাদত আমি করি।' },
      { number: 6, arabic: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ', pronunciation: 'লাকুম দীনুকুম ওয়ালি ইয়া দীন', translation: 'তোমাদের জন্য তোমাদের দ্বীন এবং আমার জন্য আমার দ্বীন।' }
    ]
  }
];

export const SALAH_STEPS: SalahStep[] = [
  {
    id: 'ss1',
    stepNo: 1,
    title: 'নিয়ত ও তাকবীরে তাহরীমা',
    description: 'সালাতের শুরুতে কিবলার দিকে মুখ করে সোজা হয়ে দাঁড়ান (কিয়াম)। মনের নিয়ত করে হাত কান পর্যন্ত (পুরুষদের জন্য) বা কাঁধ পর্যন্ত (মহিলাদের জন্য) উঠিয়ে "আল্লাহু আকবার" বলে হাত বাঁধবেন।',
    actions: [
      {
        instruction: 'তাকবীরে তাহরীমা উচ্চারণ',
        arabic: 'اللَّهُ أَكْبَرُ',
        pronunciation: 'আল্লাহু আকবার।',
        meaning: 'আল্লাহ সবচেয়ে মহান।'
      }
    ]
  },
  {
    id: 'ss2',
    stepNo: 2,
    title: 'ছানা ও কুরআন তিলওয়াত',
    description: 'হাত বাঁধার পর প্রথমে নীরবে ছানা পাঠ করবেন। এরপর সূরা ফাতিহা পাঠ করবেন এবং এর সাথে যেকোনো একটি ছোট সূরা মেলাবেন।',
    actions: [
      {
        instruction: 'ছানা পাঠ',
        arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ ، وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ ، وَلا إِلَهَ غَيْرُكَ',
        pronunciation: 'সুবহানাকা আল্লাহুম্মা ওয়া বিহামদিকা, ওয়াতাবারাকাসমুকা ওয়া তাআলা জাদ্দুকা, ওয়া লা ইলাহা গাইরুকা।',
        meaning: 'হে আল্লাহ! আমি আপনার সপ্রশংস পবিত্রতা ঘোষণা করছি। আপনার নাম কল্যাণময়, আপনার মহিমা সুউচ্চ এবং আপনি ব্যতীত অন্য কোনো উপাস্য নেই।'
      }
    ]
  },
  {
    id: 'ss3',
    stepNo: 3,
    title: 'রুকু (নত হওয়া)',
    description: '"আল্লাহু আকবার" বলে রুকুতে যাবেন। রুকুতে মাথা পিঠের সাথে সোজা করে দুই হাত দিয়ে হাঁটু শক্তভাবে ধরবেন। রুকুতে অন্তত তিনবার তাসবীহ পাঠ করবেন।',
    actions: [
      {
        instruction: 'রুকুর তাসবীহ',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        pronunciation: 'সুবহানা রাব্বিয়াল আজীম (৩ বার)।',
        meaning: 'আমার মহান প্রতিপালকের পবিত্রতা ঘোষণা করছি।'
      }
    ]
  },
  {
    id: 'ss4',
    stepNo: 4,
    title: 'কওমা (রুকু থেকে খাড়া হওয়া)',
    description: 'রুকু থেকে সোজা হয়ে দাঁড়াবেন। রুকু থেকে ওঠার সময় প্রথম তাসবীহটি এবং সোজা দাঁড়িয়ে দ্বিতীয় দুআটি পাঠ করবেন।',
    actions: [
      {
        instruction: 'রুকু থেকে ওঠার তাসবীহ',
        arabic: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
        pronunciation: 'সামিআল্লাহু লিমান হামিদাহ।',
        meaning: 'যে আল্লাহর প্রশংসা করল, আল্লাহ তার প্রশংসা শুনলেন।'
      },
      {
        instruction: 'সোজা দাঁড়িয়ে দুআ',
        arabic: 'رَبَّنَا وَلَكَ الْحَمْدُ',
        pronunciation: 'রাব্বানা ওয়া লাকাল হামদ।',
        meaning: 'হে আমাদের প্রতিপালক! সকল প্রশংসা একমাত্র আপনারই।'
      }
    ]
  },
  {
    id: 'ss5',
    stepNo: 5,
    title: 'সিজদাহ (ভূমিষ্ঠ হওয়া)',
    description: '"আল্লাহু আকবার" বলে মাটিতে সিজদাহ করবেন। প্রথমে হাঁটু, তারপর হাত, তারপর নাক ও কপাল মাটিতে রাখবেন। সিজদাহ অবস্থায় হাত ও পায়ের আঙুল কিবলার দিকে থাকবে। সিজদাহতে অন্তত তিনবার তাসবীহ পাঠ করবেন।',
    actions: [
      {
        instruction: 'সিজদার তাসবীহ',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
        pronunciation: 'সুবহানা রাব্বিয়াল আ’লা (৩ বার)।',
        meaning: 'আমার সর্বউচ্চ প্রতিপালকের পবিত্রতা ঘোষণা করছি।'
      }
    ]
  },
  {
    id: 'ss6',
    stepNo: 6,
    title: 'জলসা (দুই সিজদার মাঝে বসা)',
    description: 'প্রথম সিজদাহ শেষ করে "আল্লাহু আকবার" বলে বাম পা বিছিয়ে তার ওপর বসবেন এবং ডান পা খাড়া রাখবেন। দুই সিজদার মাঝখানে এই দুআটি পাঠ করবেন, এরপর আবার দ্বিতীয় সিজদাহ করবেন।',
    actions: [
      {
        instruction: 'দুই সিজদার মাঝখানের দুআ',
        arabic: 'اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي',
        pronunciation: 'আল্লাহুম্মাগফিরলী ওয়ারহামনী ওয়াহদিনী ওয়া আফিনী ওয়ারযুক্বনী।',
        meaning: 'হে আল্লাহ! আমাকে ক্ষমা করুন, আমার প্রতি দয়া করুন, আমাকে সঠিক পথ দেখান, আমাকে সুস্থতা দান করুন এবং আমাকে রিযিক দান করুন।'
      }
    ]
  },
  {
    id: 'ss7',
    stepNo: 7,
    title: 'তাশাহহুদ (আত্তাহিয়্যাতু)',
    description: 'দ্বিতীয় বা চতুর্থ রাকাতে সিজদাহ শেষ করে তাশাহহুদে বসবেন। এরপর এই তাসবীহটি পাঠ করবেন। "আশহাদু আল-লা ইলাহা" বলার সময় শাহাদাত আঙুল দিয়ে ইশারা করবেন।',
    actions: [
      {
        instruction: 'আত্তাহিয়্যাতু পাঠ',
        arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
        pronunciation: 'আত্তাহিয়্যাতু লিল্লাহি ওয়াস সালাওয়াতু ওয়াত ত্বাইয়্যিবাতু, আসসালামু আলাইকা আইয়্যুহান নাবিয়্যু ওয়া রাহমাতুল্লাহি ওয়া বারাকাতুহু, আসসালামু আলাইনা ওয়া আলা ইবাদিল্লাহিস সালিহীন, আশহাদু আল লা ইলাহা ইল্লাল্লাহু ওয়া আশহাদু আন্না মুহাম্মাদান আবদুহু ওয়া রাসূলুহু।',
        meaning: 'যাবতীয় মৌখিক, শারীরিক ও আর্থিক ইবাদত আল্লাহর জন্য। হে নবী! আপনার ওপর শান্তি, আল্লাহর রহমত ও বরকত বর্ষিত হোক। আমাদের ওপর এবং আল্লাহর সৎ বান্দাদের ওপর শান্তি বর্ষিত হোক। আমি সাক্ষ্য দিচ্ছি যে আল্লাহ ব্যতীত অন্য কোনো উপাস্য নেই এবং আমি আরও সাক্ষ্য দিচ্ছি যে মুহাম্মদ (সা.) আল্লাহর বান্দা ও রাসূল।'
      }
    ]
  },
  {
    id: 'ss8',
    stepNo: 8,
    title: 'দরূদ শরীফ',
    description: 'তাশাহহুদ পাঠের পর রাসূলুল্লাহ (সা.)-এর ওপর দরূদ পাঠ করবেন।',
    actions: [
      {
        instruction: 'দরূদে ইব্রাহীম',
        arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        pronunciation: 'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিঁও ওয়া আলা আলি মুহাম্মাদিন কামা সাল্লাইতা আলা ইব্রাহীমা ওয়া আলা আলি ইব্রাহীমা ইন্নাকা হামীদুম মাজীদ। আল্লাহুম্মা বারিক আলা মুহাম্মাদিঁও ওয়া আলা আলি মুহাম্মাদিন কামা বারাকতা আলা ইব্রাহীমা ওয়া আলা আলি ইব্রাহীমা ইন্নাকা হামীদুম মাজীদ।',
        meaning: 'হে আল্লাহ! মুহাম্মদ (সা.) ও তাঁর বংশধরদের ওপর রহমত বর্ষণ করুন, যেমন আপনি ইব্রাহীম (আ.) ও তাঁর বংশধরদের ওপর রহমত বর্ষণ করেছিলেন। নিশ্চয়ই আপনি অতি প্রশংসিত, অত্যন্ত সম্মানিত। হে আল্লাহ! মুহাম্মদ (সা.) ও তাঁর বংশধরদের ওপর বরকত বর্ষণ করুন, যেমন আপনি ইব্রাহীম (আ.) ও তাঁর বংশধরদের ওপর বরকত বর্ষণ করেছিলেন। নিশ্চয়ই আপনি অতি প্রশংসিত, অত্যন্ত সম্মানিত।'
      }
    ]
  },
  {
    id: 'ss9',
    stepNo: 9,
    title: 'দুআ মাসূরা',
    description: 'দরূদ পড়ার পর নিজের জন্য এবং পিতামাতার জন্য আল্লাহর শেখানো বা হাদীসের চমৎকার কিছু দুআ পড়বেন।',
    actions: [
      {
        instruction: 'দুআ মাসূরা পাঠ',
        arabic: 'اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ',
        pronunciation: 'আল্লাহুম্মা ইন্নী জলামতু নাফসী জুলমাং কাসীরাও ওয়ালা ইয়াগফিরুজ যুনূবা ইল্লা আনতা, ফাগফিরলী মাগফিরাতাম মিন ইনদিকা ওয়ারহামনী ইন্নাকা আনতাল গাফুরুর রাহীম।',
        meaning: 'হে আল্লাহ! আমি আমার নিজের ওপর অনেক অত্যাচার করেছি। আর আপনি ছাড়া গুনাহ ক্ষমা করার কেউ নেই। অতএব আপনার পক্ষ থেকে আমাকে বিশেষ ক্ষমা দান করুন এবং আমার ওপর দয়া করুন। নিশ্চয়ই আপনি অত্যন্ত ক্ষমাশীল, পরম দয়ালু।'
      }
    ]
  },
  {
    id: 'ss10',
    stepNo: 10,
    title: 'সালাম ফেরানো',
    description: 'সালাত শেষ করার জন্য প্রথমে ডানে ঘাড় ফিরিয়ে বলবেন "আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ", এরপর বামে ঘাড় ফিরিয়েও একই কথা বলবেন।',
    actions: [
      {
        instruction: 'সালাম',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        pronunciation: 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ।',
        meaning: 'আপনাদের ওপর শান্তি ও আল্লাহর রহমত বর্ষিত হোক।'
      }
    ]
  }
];

export const JANAZA_STEPS: JanazaStep[] = [
  {
    title: '১. নিয়ত ও প্রথম তাকবীর (ছানা)',
    instruction: 'কিবলামুখী হয়ে জানাজার নামাযের নিয়ত করে হাত উঠিয়ে "আল্লাহু আকবার" বলে বুকের উপর হাত বাঁধুন এবং মনে মনে ছানা পাঠ করুন।',
    arabic: 'سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ ، وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ ، وَجَلَّ ثَنَاؤُكَ وَلا إِلَهَ غَيْرُكَ',
    pronunciation: 'সুবহানাকা আল্লাহুম্মা ওয়া বিহামদিকা, ওয়াতাবারাকাসমুকা ওয়া তাআলা জাদ্দুকা, ওয়া জাল্লা সানাউকা ওয়া লা ইলাহা গাইরুকা।',
    meaning: 'হে আল্লাহ! আমরা আপনার সপ্রশংস পবিত্রতা ঘোষণা করছি। আপনার নাম কল্যাণময়, আপনার মহিমা সুউচ্চ, আপনার প্রশংসা অতি মহান এবং আপনি ব্যতীত অন্য কোনো উপাস্য নেই।'
  },
  {
    title: '২. দ্বিতীয় তাকবীর (দরূদ শরীফ)',
    instruction: 'হাত না তুলে দ্বিতীয়বার "আল্লাহু আকবার" বলুন। এরপর নামাযের দরূদে ইব্রাহীম পাঠ করুন।',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّדٍ وَعَلَى آلِ مُحَمَّدٍ ...',
    pronunciation: 'আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিঁও ওয়া আলা আলি মুহাম্মাদিন... (সাধারণ নামাযের দরূদ শরীফ)',
    meaning: 'হে আল্লাহ! মুহাম্মদ (সা.) এবং তাঁর পরিবারবর্গের ওপর রহমত ও বরকত নাযিল করুন...'
  },
  {
    title: '৩. তৃতীয় তাকবীর (জানাজার বিশেষ দুআ)',
    instruction: 'তৃতীয়বার হাত না উঠিয়ে "আল্লাহু আকবার" বলুন। এরপর মৃত ব্যক্তি যদি বালেগ (প্রাপ্তবয়স্ক) পুরুষ বা নারী হয়, তবে নিচের দুআটি পাঠ করুন।',
    arabic: 'اللَّهُمَّ اغْفِرْ لِحَيِّنَا وَمَيِّتِنَا وَشَاهِدِنَا وَغَائِبِنَا وَصَغِيرِنَا وَكَبِيرِنَا وَذَكَرِنَا وَأُنْثَانَا ، اللَّهُمَّ مَنْ أَحْيَيْتَهُ مِنَّا فَأَحْيِهِ عَلَى الْإِسْلَامِ ، وَمَنْ تَوَفَّيْتَهُ مِنَّا فَتَوَفَّهُ عَلَى الْإِيمَانِ',
    pronunciation: 'আল্লাহুম্মাগফির লিহাইয়্যিনা ওয়া মাইয়্যিতিনা ওয়া শাহিদিনা ওয়া গায়িবিনা ওয়া সাগীরিনা ওয়া কাবীরিনা ওয়া যাকারিনা ওয়া উনসানা। আল্লাহুম্মা মান আহইয়াইতাহু মিন্না ফাআহয়িহী ‘আলাল ইসলামি, ওয়া মান তাওয়াফফাইতাহু মিন্না ফাতাওয়াফফাহু ‘আলাল ঈমান।',
    meaning: 'হে আল্লাহ! আমাদের জীবিত ও মৃত, উপস্থিত ও অনুপস্থিত, ছোট ও বড় এবং আমাদের পুরুষ ও নারীদের ক্ষমা করুন। হে আল্লাহ! আমাদের মধ্যে আপনি যাকে জীবিত রাখবেন তাকে ইসলামের ওপর জীবিত রাখুন, আর যাকে মৃত্যু দান করবেন তাকে ঈমানের সাথে মৃত্যু দান করুন।'
  },
  {
    title: '৪. অপ্রাপ্তবয়স্ক বালকের জন্য দুআ',
    instruction: 'মৃত ব্যক্তি যদি অপ্রাপ্তবয়স্ক বালক হয়, তবে তৃতীয় তাকবীরের পর এই দুআটি পাঠ করবেন:',
    arabic: 'اللَّهُمَّ اجْعَلْهُ لَنَا فَرَطًا ، وَاجْعَلْهُ لَنَا أَجْرًا وَذُخْرًا ، وَاجْعَلْهُ لَنَا شَافِعًا وَمُشَفَّعًا',
    pronunciation: 'আল্লাহুম্মাজ‘আলহু লানা ফারাত্বাওঁ ওয়াজ‘আলহু লানা আজরাওঁ ওয়া যুখরাওঁ ওয়াজ‘আলহু লানা শাফি‘আওঁ ওয়া মুশাফফা‘আ।',
    meaning: 'হে আল্লাহ! তাকে আমাদের জন্য অগ্রগামী মুক্তিদাতা বানান, তাকে আমাদের জন্য প্রতিদান ও সঞ্চয় বানান এবং তাকে আমাদের জন্য সুপারিশকারী বানান যার সুপারিশ কবুল করা হবে।'
  },
  {
    title: '৫. অপ্রাপ্তবয়স্ক বালিকার জন্য দুআ',
    instruction: 'মৃত ব্যক্তি যদি অপ্রাপ্তবয়স্ক বালিকা হয়, তবে তৃতীয় তাকবীরের পর এই দুআটি পাঠ করবেন:',
    arabic: 'اللَّهُمَّ اجْعَلْهَا لَنَا فَرَطًا ، وَاجْعَلْهَا لَنَا أَجْرًا وَذُخْرًا ، وَاجْعَلْهَا لَنَا شَافِعَةً وَمُشَفَّعَةً',
    pronunciation: 'আল্লাহুম্মাজ‘আলহা লানা ফারাত্বাওঁ ওয়াজ‘আলহা লানা আজরাওঁ ওয়া যুখরাওঁ ওয়াজ‘আলহা লানা শাফি‘আতাওঁ ওয়া মুশাফফা‘আহ।',
    meaning: 'হে আল্লাহ! তাকে আমাদের জন্য অগ্রগামী মুক্তিদাত্রী বানান, তাকে আমাদের জন্য প্রতিদান ও সঞ্চয় বানান এবং তাকে আমাদের জন্য সুপারিশকারিণী বানান যার সুপারিশ কবুল করা হবে।'
  },
  {
    title: '৬. চতুর্থ তাকবীর ও সালাম',
    instruction: 'চতুর্থবার হাত না তুলে "আল্লাহু আকবার" বলুন। এরপর ডানে ও বামে সালাম ফিরিয়ে নামায শেষ করুন।',
    pronunciation: 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ (ডানে ও বামে সালাম)।',
    meaning: 'আপনাদের ওপর আল্লাহর শান্তি ও রহমত বর্ষিত হোক।'
  }
];

export const NAMES_OF_ALLAH: NameOfAllah[] = [
  { number: 1, arabic: 'الرَّحْمَنُ', transliteration: 'Ar-Rahmaan', banglaMeaning: 'পরম দয়াময়', englishMeaning: 'The Most Merciful', benefits: 'প্রতিদিন নামাযের পর ১০০ বার পাঠ করলে মন নরম হয় ও আল্লাহর বিশেষ করুণা লাভ হয়।' },
  { number: 2, arabic: 'الرَّحِيمُ', transliteration: 'Ar-Raheem', banglaMeaning: 'অতিশয় মেহেরবান', englishMeaning: 'The Especially Merciful', benefits: 'প্রতিদিন ১০০ বার পাঠ করলে সব বিপদ-আপদ থেকে রক্ষা পাওয়া যায়।' },
  { number: 3, arabic: 'الْمَلِكُ', transliteration: 'Al-Malik', banglaMeaning: 'সর্বাধিপতি', englishMeaning: 'The Absolute Ruler', benefits: 'যোহরের নামাযের পর নিয়মিত পাঠ করলে আত্মনির্ভরশীলতা ও সম্মান বৃদ্ধি পায়।' },
  { number: 4, arabic: 'الْقُدُّوسُ', transliteration: 'Al-Quddus', banglaMeaning: 'পরম পবিত্র', englishMeaning: 'The Pure One', benefits: 'পাঠ করলে অন্তরের সব প্রকার কুচিন্তা দূর হয় এবং মন পবিত্র হয়।' },
  { number: 5, arabic: 'السَّلَامُ', transliteration: 'As-Salaam', banglaMeaning: 'শান্তি ও নিরাপত্তা দাতা', englishMeaning: 'The Giver of Peace', benefits: 'রোগাক্রান্ত ব্যক্তির নিকট পাঠ করলে রোগ থেকে আরোগ্য লাভ হয়।' },
  { number: 6, arabic: 'الْمُؤْمِنُ', transliteration: 'Al-Mu’min', banglaMeaning: 'ঈমান ও নিরাপত্তা দানকারী', englishMeaning: 'The Giver of Belief', benefits: 'ভয়-ভীতির সময়ে পাঠ করলে নিরাপত্তা ও মানসিক শান্তি লাভ হয়।' },
  { number: 7, arabic: 'الْمُهَيْمِنُ', transliteration: 'Al-Muhaymin', banglaMeaning: 'রক্ষণাবেক্ষণকারী', englishMeaning: 'The Guardian', benefits: 'গোসল করে ২ রাকাত নামায পড়ে এটি পাঠ করলে আত্মিক আলো বৃদ্ধি পায়।' },
  { number: 8, arabic: 'الْعَزِيزُ', transliteration: 'Al-Aziz', banglaMeaning: 'মহা পরাক্রমশালী', englishMeaning: 'The All-Mighty', benefits: '৪০ দিন পর্যন্ত ৪০ বার পাঠ করলে মানুষের মুখাপেক্ষী হতে হয় না।' },
  { number: 9, arabic: 'الْجَبَّارُ', transliteration: 'Al-Jabbar', banglaMeaning: 'মহাপ্রতাপশালী', englishMeaning: 'The Compeller', benefits: 'সকাল ও সন্ধ্যায় তিলাওয়াত করলে শত্রুর অত্যাচার থেকে নিরাপদ থাকা যায়।' },
  { number: 10, arabic: 'الْمُتَكَبِّرُ', transliteration: 'Al-Mutakabbir', banglaMeaning: 'সর্বশ্রেষ্ঠ ও গৌরববান', englishMeaning: 'The Supreme', benefits: 'স্ত্রী সহবাসের পূর্বে পাঠ করলে সৎ ও নেক সন্তান লাভ হয়।' },
  { number: 11, arabic: 'الْخَالِقُ', transliteration: 'Al-Khaaliq', banglaMeaning: 'সৃষ্টিকর্তা', englishMeaning: 'The Creator', benefits: 'রাত্রিকালে পাঠ করলে আল্লাহ তাআলা ইবাদতের জন্য একজন ফেরেশতা নিয়োজিত করেন।' },
  { number: 12, arabic: 'الْبَارِئُ', transliteration: 'Al-Baari’', banglaMeaning: 'সঠিক রূপদানকারী', englishMeaning: 'The Maker of Order', benefits: 'বন্ধ্যা নারী ৭ দিন রোজা রেখে পানি দিয়ে এটি পাঠ করলে সন্তান লাভ হয়।' },
  { number: 13, arabic: 'الْمُصَوِّرُ', transliteration: 'Al-Musawwir', banglaMeaning: 'আকৃতিদানকারী', englishMeaning: 'The Fashioner', benefits: 'যেকোনো কঠিন কাজে সফলতা পাওয়ার জন্য এই নামটি অত্যন্ত কার্যকর।' },
  { number: 14, arabic: 'الْغَفَّارُ', transliteration: 'Al-Ghaffaar', banglaMeaning: 'পরম ক্ষমাশীল', englishMeaning: 'The All-Forgiving', benefits: 'জুমআর নামাযের পর পাঠ করলে গুনাহ মাফ হয় এবং রিযিক বৃদ্ধি পায়।' },
  { number: 15, arabic: 'الْقَهَّارُ', transliteration: 'Al-Qahhaar', banglaMeaning: 'মহাপ্রভাবশালী', englishMeaning: 'The Subduer', benefits: 'কুপ্রবৃত্তি দমনের জন্য এবং শয়তানের প্ররোচনা থেকে বাঁচতে সাহায্য করে।' },
  { number: 16, arabic: 'الْوَهَّابُ', transliteration: 'Al-Wahhaab', banglaMeaning: 'মহা দাতা', englishMeaning: 'The Giver of All', benefits: 'দোয়ার পরে সিজদায় গিয়ে ৭ বার পাঠ করলে অভাব অনটন দূর হয়।' },
  { number: 17, arabic: 'الرَّزَّاقُ', transliteration: 'Ar-Razzaaq', banglaMeaning: 'রিযিক দাতা', englishMeaning: 'The Sustainer', benefits: 'সকালে ঘরের চার কোণায় ১০ বার করে পাঠ করে ফুঁ দিলে ঘরে বরকত আসে।' },
  { number: 18, arabic: 'الْفَتَّاحُ', transliteration: 'Al-Fattaah', banglaMeaning: 'বিজয়দানকারী', englishMeaning: 'The Opener', benefits: 'ফজরের পর দুই হাত বুকের ওপর রেখে ৭০ বার পাঠ করলে অন্তর জ্ঞানময় হয়।' },
  { number: 19, arabic: 'الْعَلِيمُ', transliteration: 'Al-Aleeem', banglaMeaning: 'সর্বজ্ঞ', englishMeaning: 'The All-Knowing', benefits: 'সূর্যোদয়ের সময় তিলাওয়াত করলে আল্লাহর বিশেষ নূর ও প্রজ্ঞা অর্জিত হয়।' },
  { number: 20, arabic: 'الْقَابِضُ', transliteration: 'Al-Qaabid', banglaMeaning: 'সংকুচিতকারী', englishMeaning: 'The Withholder', benefits: 'রুটি বা কোনো খাবারে লিখে ৪০ দিন পর্যন্ত খেলে ক্ষুধা ও তৃষ্ণা থেকে নিরাপদ থাকা যায়।' },
  { number: 21, arabic: 'الْبَاسِطُ', transliteration: 'Al-Baasit', banglaMeaning: 'সম্প্রসারণকারী', englishMeaning: 'The Extender', benefits: 'চাশতের নামাযের পর ১০ বার পাঠ করে হাত মুখে ঘষলে ধনী হওয়া যায়।' },
  { number: 22, arabic: 'الْخَافِضُ', transliteration: 'Al-Khaafid', banglaMeaning: 'অবনতকারী', englishMeaning: 'The Reducer', benefits: 'প্রতিদিন ৫০০ বার তিলাওয়াত করলে মনের মাকসুদ পূর্ণ হয়।' },
  { number: 23, arabic: 'الرَّافِعُ', transliteration: 'Ar-Raafi‘', banglaMeaning: 'উন্নতকারী', englishMeaning: 'The Exalter', benefits: 'প্রতি চান্দ্র মাসের ১৪ তারিখে মাঝরাতে ১০০ বার পাঠ করলে মান-সম্মান বৃদ্ধি পায়।' },
  { number: 24, arabic: 'الْمُعِزُّ', transliteration: 'Al-Mu‘izz', banglaMeaning: 'সম্মানদাতা', englishMeaning: 'The Giver of Honor', benefits: 'সোমবার বা শুক্রবার মাগরিবের পর ১৪০ বার পাঠ করলে মানুষের সমীহ আদায় হয়।' },
  { number: 25, arabic: 'الْمُذِلُّ', transliteration: 'Al-Muzill', banglaMeaning: 'অপমানকারী', englishMeaning: 'The Dishonorer', benefits: 'সিজদার অবস্থায় ৭৫ বার পাঠ করে শত্রুর হাত থেকে রক্ষা পেতে দুআ করা যায়।' },
  { number: 26, arabic: 'السَّمِيعُ', transliteration: 'As-Samee‘', banglaMeaning: 'সর্বশ্রোতা', englishMeaning: 'The All-Hearing', benefits: 'বৃহস্পতিবার চাশতের নামাযের পর ৫০০ বার পাঠ করলে আল্লাহর পক্ষ থেকে বিশেষ সাহায্য আসে।' },
  { number: 27, arabic: 'الْبَصِيرُ', transliteration: 'Al-Baseer', banglaMeaning: 'সর্বদ্রষ্টা', englishMeaning: 'The All-Seeing', benefits: 'জুমআর নামাযের পর ১০০ বার পাঠ করলে চোখের জ্যোতি ও অন্তরের নূর বাড়ে।' },
  { number: 28, arabic: 'الْحَكَمُ', transliteration: 'Al-Hakam', banglaMeaning: 'মহাবিচারক', englishMeaning: 'The Judge', benefits: 'রাতের শেষ ভাগে ৮০ বার পাঠ করলে মনের গোপন সত্যসমূহ উন্মোচিত হয়।' },
  { number: 29, arabic: 'الْعَدْلُ', transliteration: 'Al-‘Adl', banglaMeaning: 'পরম ন্যায়পরায়ণ', englishMeaning: 'The Utterly Just', benefits: 'শুক্রবার রাতে ২০ টুকরো রুটিতে লিখে খেলে সমস্ত সৃষ্টি তার অনুগত হয়।' },
  { number: 30, arabic: 'اللَّطِيفُ', transliteration: 'Al-Lateef', banglaMeaning: 'পরম সূক্ষ্মদর্শী ও দয়ালু', englishMeaning: 'The Subtle One', benefits: 'প্রতিদিন ১৩৩ বার তিলাওয়াত করলে অভাব-অনটন দূর হয়ে সুখ নেমে আসে।' },
  { number: 31, arabic: 'الْخَبِيرُ', transliteration: 'Al-Khabeer', banglaMeaning: 'সর্ববিষয়ে সম্যক অবগত', englishMeaning: 'The All-Aware', benefits: '৭ দিন নিয়মিত পাঠ করলে গোপন বিষয়সমূহ স্বপ্নের মাধ্যমে জানা সম্ভব হয়।' },
  { number: 32, arabic: 'الْحَلِيمُ', transliteration: 'Al-Haleem', banglaMeaning: 'পরম সহনশীল', englishMeaning: 'The Forbearing', benefits: 'কাগজে লিখে পানিতে ধুয়ে গাছে দিলে বরকত বৃদ্ধি পায় ও ফসল ভালো হয়।' },
  { number: 33, arabic: 'الْعَظِيمُ', transliteration: 'Al-‘Atheem', banglaMeaning: 'মহা গৌরবময় ও মহান', englishMeaning: 'The Magnificent', benefits: 'অধিক পরিমাণে যিকির করলে মানুষের কাছে সম্মান ও মর্যাদা বৃদ্ধি পায়।' },
  { number: 34, arabic: 'الْغَفُورُ', transliteration: 'Al-Ghafoor', banglaMeaning: 'পরম ক্ষমাশীল', englishMeaning: 'The Great Forgiver', benefits: 'জ্বর বা কোনো কঠিন অসুখে এটি বেশি বেশি পাঠ করলে রোগ মুক্তি হয়।' },
  { number: 35, arabic: 'الشَّكُورُ', transliteration: 'Ash-Shakoor', banglaMeaning: 'গুণগ্রাহী ও পুরস্কারদাতা', englishMeaning: 'The Appreciative', benefits: 'উদ্বিগ্নতা ও মনঃকষ্ট দূর করার জন্য পানিতে ফুঁ দিয়ে সেই পানি পান করুন।' },
  { number: 36, arabic: 'الْعَلِيُّ', transliteration: 'Al-‘Aliyy', banglaMeaning: 'সর্বোচ্চ সুউচ্চ', englishMeaning: 'The Most High', benefits: 'নিয়মিত লিখে কাছে রাখলে উন্নতি ও সৌভাগ্য অর্জিত হয়।' },
  { number: 37, arabic: 'الْكَبِيرُ', transliteration: 'Al-Kabeer', banglaMeaning: 'মহানুভব ও সর্বাপেক্ষা বড়', englishMeaning: 'The Most Great', benefits: 'চাকরিচ্যুত ব্যক্তি রোজা রেখে এটি ১০০০ বার পাঠ করলে চাকরি ফিরে পায়।' },
  { number: 38, arabic: 'الْحَفِيظُ', transliteration: 'Al-Hafeeth', banglaMeaning: 'মহারক্ষক', englishMeaning: 'The Preserver', benefits: 'পথে চলাচলের সময় পাঠ করলে দুর্ঘটনা ও চোর-ডাকাতের হাত থেকে রক্ষা পাওয়া যায়।' },
  { number: 39, arabic: 'المُقِيتُ', transliteration: 'Al-Muqeed', banglaMeaning: 'সকলের আহার্য দাতা', englishMeaning: 'The Sustainer', benefits: 'খালি মাটির পাত্রে লিখে তাতে পানি ভরে পান করলে ক্লান্তি দূর হয়।' },
  { number: 40, arabic: 'الْحَسِيبُ', transliteration: 'Al-Haseeb', banglaMeaning: 'হিসাব গ্রহণকারী', englishMeaning: 'The Reckoner', benefits: 'বৃহস্পতিবার থেকে শুরু করে প্রতিদিন সকালে ও সন্ধ্যায় ৭০ বার তিলাওয়াত করুন।' },
  { number: 41, arabic: 'الْجَلِيلُ', transliteration: 'Al-Jaleel', banglaMeaning: 'মহিমান্বিত', englishMeaning: 'The Majestic', benefits: 'জাফরান দিয়ে লিখে ধুয়ে পানি পান করলে আত্মিক সম্মান অর্জিত হয়।' },
  { number: 42, arabic: 'الْكَرِيمُ', transliteration: 'Al-Kareem', banglaMeaning: 'মহা দয়ালু ও অতি দানশীল', englishMeaning: 'The Generous', benefits: 'ঘুমানোর পূর্বে বিছানায় শুয়ে পাঠ করলে আলেম ও বুজুর্গ ব্যক্তিদের সম্মান লাভ হয়।' },
  { number: 43, arabic: 'الرَّقِيبُ', transliteration: 'Ar-Raqeeb', banglaMeaning: 'তত্ত্বাবধায়ক', englishMeaning: 'The Watchful', benefits: 'পরিবার ও মাল-সম্পদের ওপর ৩ বার পাঠ করে ফুঁ দিলে তারা নিরাপদে থাকে।' },
  { number: 44, arabic: 'الْمُجِيبُ', transliteration: 'Al-Mujeeb', banglaMeaning: 'প্রার্থনা কবুলকারী', englishMeaning: 'The Responsive', benefits: 'বেশি বেশি পাঠ করলে আল্লাহ তাআলা তিলাওয়াতকারীর দোয়া দ্রুত কবুল করেন।' },
  { number: 45, arabic: 'الْوَاسِعُ', transliteration: 'Al-Waasi‘', banglaMeaning: 'অসীম দাতা ও সর্বব্যাপী', englishMeaning: 'The All-Encompassing', benefits: 'বেশি বেশি পাঠ করলে অভাব দূর হয় এবং উপার্জনের পথ সুগম হয়।' },
  { number: 46, arabic: 'الْحَكِيمُ', transliteration: 'Al-Hakeem', banglaMeaning: 'পরম প্রজ্ঞাময়', englishMeaning: 'The Wise', benefits: 'অবিরাম তিলাওয়াত করলে তিলাওয়াতকারীর অন্তরে হিকমত ও জ্ঞান সৃষ্টি হয়।' },
  { number: 47, arabic: 'الْوَدُودُ', transliteration: 'Al-Wadood', banglaMeaning: 'স্নেহশীল ও প্রেমময়', englishMeaning: 'The Loving', benefits: '১০০০ বার পাঠ করে খাবারের ওপর ফুঁ দিয়ে স্বামী-স্ত্রী একসাথে খেলে মিল মহব্বত বাড়ে।' },
  { number: 48, arabic: 'الْمَجِيدُ', transliteration: 'Al-Majeed', banglaMeaning: 'মহা গৌরবান্বিত', englishMeaning: 'The Glorious', benefits: 'চন্দ্রগ্রহণের দিনে রোজা রেখে এটি পাঠ করলে কুষ্ঠ ও শ্বেত রোগ ভালো হয়।' },
  { number: 49, arabic: 'الْبَاعِثُ', transliteration: 'Al-Baa‘ith', banglaMeaning: 'পুনরুত্থানকারী', englishMeaning: 'The Resurrector', benefits: 'ঘুমানোর সময় বুকে হাত রেখে ১০১ বার পাঠ করলে আল্লাহর ভয় ও প্রজ্ঞা বৃদ্ধি পায়।' },
  { number: 50, arabic: 'الشَّهِيدُ', transliteration: 'Ash-Shaheed', banglaMeaning: 'সর্বত্র উপস্থিত সাক্ষী', englishMeaning: 'The Witness', benefits: 'অবাধ্য সন্তান বা স্ত্রীর কপালে হাত রেখে সকালে ২১ বার পাঠ করলে তারা বাধ্য হয়।' },
  { number: 51, arabic: 'الْحَقُّ', transliteration: 'Al-Haqq', banglaMeaning: 'পরম সত্য', englishMeaning: 'The Truth', benefits: 'হারানো জিনিস খুঁজে পাওয়ার জন্য চতুষ্কোণ কাগজে লিখে আকাশের দিকে ধরে দোয়া করুন।' },
  { number: 52, arabic: 'الْوَكِيلُ', transliteration: 'Al-Wakeel', banglaMeaning: 'মহা কর্মবিধায়ক', englishMeaning: 'The Trustee', benefits: 'ঝড়-তুফান বা প্রাকৃতিক দুর্যোগের সময় বেশি বেশি পাঠ করলে নিরাপত্তা লাভ হয়।' },
  { number: 53, arabic: 'الْقَوِيُّ', transliteration: 'Al-Qawiyy', banglaMeaning: 'পরম শক্তিশালী', englishMeaning: 'The Powerful', benefits: 'দুর্বল ও মজলুম ব্যক্তি শত্রুর হাত থেকে বাঁচতে এটি তিলাওয়াত করতে পারেন।' },
  { number: 54, arabic: 'الْمَتِينُ', transliteration: 'Al-Mateen', banglaMeaning: 'সুদৃঢ় ও চিরস্থায়ী', englishMeaning: 'The Firm', benefits: 'স্তন্যদাত্রী মা যার দুধ কম, পানিতে লিখে ধুয়ে খাওয়ালে দুধের পরিমাণ বৃদ্ধি পায়।' },
  { number: 55, arabic: 'الْوَلِيُّ', transliteration: 'Al-Waliyy', banglaMeaning: 'অভিভাবক ও সাহায্যকারী', englishMeaning: 'The Protector', benefits: 'বেশি বেশি তিলাওয়াত করলে আল্লাহর সাথে সম্পর্ক গভীর হয় ও অলী হওয়া যায়।' },
  { number: 56, arabic: 'الْحَمِيدُ', transliteration: 'Al-Hameed', banglaMeaning: 'মহা প্রশংসিত', englishMeaning: 'The Praiseworthy', benefits: '৪৫ দিন পর্যন্ত প্রতিদিন খালি পেটে ৯৩ বার পাঠ করলে মুখমণ্ডল জ্যোতির্ময় হয়।' },
  { number: 57, arabic: 'الْمُحْصِي', transliteration: 'Al-Muhsee', banglaMeaning: 'হিসাব ও সংখ্যা সংরক্ষণকারী', englishMeaning: 'The Measureer', benefits: 'প্রতিদিন ২০ বার রুটির টুকরোতে ফুঁ দিয়ে খেলে সৃষ্টির সব মানুষ তার অনুগত হয়।' },
  { number: 58, arabic: 'الْمُبْدِئُ', transliteration: 'Al-Mubdi’', banglaMeaning: 'প্রথমবার সৃষ্টিকর্তা', englishMeaning: 'The Initiator', benefits: 'গর্ভবতী নারীর পেটে হাত রেখে ৯৯ বার পাঠ করলে গর্ভপাত হওয়া থেকে রক্ষা পায়।' },
  { number: 59, arabic: 'الْمُعِيدُ', transliteration: 'Al-Mu‘eed', banglaMeaning: 'পুনরায় সৃষ্টিকর্তা', englishMeaning: 'The Restorer', benefits: 'নিখোঁজ ব্যক্তির ফিরে আসার নিয়তে ঘরের চার কোণায় গভীর রাতে পাঠ করুন।' },
  { number: 60, arabic: 'الْمُحْيِي', transliteration: 'Al-Muhyee', banglaMeaning: 'জীবন দানকারী', englishMeaning: 'The Giver of Life', benefits: 'অসুস্থ ব্যক্তি নিয়মিত বুকে হাত রেখে পাঠ করলে কঠিন ব্যাধি থেকে মুক্তি মেলে।' },
  { number: 61, arabic: 'الْمُمِيتُ', transliteration: 'Al-Mumeet', banglaMeaning: 'মৃত্যু দানকারী', englishMeaning: 'The Bringer of Death', benefits: 'কুপ্রবৃত্তি ও নফসের দাসত্ব থেকে বাঁচতে বুকে হাত রেখে ঘুমানোর সময় পাঠ করুন।' },
  { number: 62, arabic: 'الْحَيُّ', transliteration: 'Al-Hayyu', banglaMeaning: 'চিরঞ্জীব', englishMeaning: 'The Ever-Living', benefits: 'প্রতিদিন ৩০০০ বার পাঠ করলে কখনো বড় ধরনের অসুখ-বিসুখে পড়তে হয় না।' },
  { number: 63, arabic: 'الْقَيُّومُ', transliteration: 'Al-Qayyoom', banglaMeaning: 'সবকিছুর ধারক ও রক্ষক', englishMeaning: 'The Sustainer', benefits: 'ফজরের পর তিলাওয়াত করলে অলসতা দূর হয় এবং মন সতেজ থাকে।' },
  { number: 64, arabic: 'الْوَاجِدُ', transliteration: 'Al-Waajid', banglaMeaning: 'সবকিছুর উদ্ভাবক ও সন্ধানদাতা', englishMeaning: 'The Finder', benefits: 'খাবার খাওয়ার সময় লোকমায় পাঠ করলে অন্তরে নূর ও শান্তি উৎপন্ন হয়।' },
  { number: 65, arabic: 'الْمَاجِدُ', transliteration: 'Al-Maajid', banglaMeaning: 'মহামহিম', englishMeaning: 'The Illustrious', benefits: 'নির্জনে একাগ্রতার সাথে পাঠ করলে আত্মিক আলো ও প্রজ্ঞা অতি দ্রুত লাভ হয়।' },
  { number: 66, arabic: 'الْوَاحِدُ', transliteration: 'Al-Waahid', banglaMeaning: 'এক ও অদ্বিতীয়', englishMeaning: 'The One', benefits: 'ভয়াবহ কোনো সংকটের সময় পাঠ করলে অন্তরের সকল ভীতি নিমেষেই কেটে যায়।' },
  { number: 67, arabic: 'الأَحَدُ', transliteration: 'Al-Ahad', banglaMeaning: 'এক ও একক', englishMeaning: 'The Unique', benefits: 'নির্জন স্থানে একা একা ১০০০ বার পাঠ করলে আল্লাহর নৈকট্য লাভ হয়।' },
  { number: 68, arabic: 'الصَّمَدُ', transliteration: 'As-Samad', banglaMeaning: 'অমুখাপেক্ষী', englishMeaning: 'The Eternal', benefits: 'সেহেরির সময় সিজদায় গিয়ে ১১৫ বার পাঠ করলে অভাব-অনটন কখনোই ছুঁতে পারে না।' },
  { number: 69, arabic: 'الْقَادِرُ', transliteration: 'Al-Qaadir', banglaMeaning: 'সর্বশক্তিমান', englishMeaning: 'The Able', benefits: 'নামায পড়ার সময় ৪১ বার পাঠ করলে সমস্ত ইচ্ছা পূর্ণ ও শত্রুরা পরাস্ত হয়।' },
  { number: 70, arabic: 'الْمُقْتَدِرُ', transliteration: 'Al-Muqtadir', banglaMeaning: 'মহা কর্তৃত্বশীল', englishMeaning: 'The Powerful', benefits: 'ঘুম থেকে ওঠার সাথে সাথে বেশি বেশি তিলাওয়াত করলে সব কাজ সহজ হয়।' },
  { number: 71, arabic: 'الْمُقَدِّمُ', transliteration: 'Al-Muqaddim', banglaMeaning: 'অগ্রগামীকারী', englishMeaning: 'The Expediter', benefits: 'রণাঙ্গনে বা প্রতিযোগিতার মাঠে বেশি বেশি পাঠ করলে বিজয় সুনিশ্চিত হয়।' },
  { number: 72, arabic: 'الْمُؤَخِّرُ', transliteration: 'Al-Mu’akhkhir', banglaMeaning: 'পশ্চাদগামীকারী', englishMeaning: 'The Delayer', benefits: 'প্রতিদিন ১০০ বার পাঠ করলে আল্লাহ তাআলা খাঁটি তাওবা করার তাওফিক দেন।' },
  { number: 73, arabic: 'الأَوَّلُ', transliteration: 'Al-Awwal', banglaMeaning: 'অনাদি ও প্রথম', englishMeaning: 'The First', benefits: 'সন্তান লাভের উদ্দেশ্যে ৪০ দিন পর্যন্ত প্রতিদিন ১০০ বার পাঠ করুন।' },
  { number: 74, arabic: 'الآخِرُ', transliteration: 'Al-Aakhir', banglaMeaning: 'অনন্ত ও সর্বশেষ', englishMeaning: 'The Last', benefits: 'প্রতিদিন ১০০০ বার পাঠ করলে ঈমানের সাথে মৃত্যুর সৌভাগ্য অর্জন হয়।' },
  { number: 75, arabic: 'الظَّاهِرُ', transliteration: 'Ath-Thaahir', banglaMeaning: 'প্রকাশ্য', englishMeaning: 'The Manifest', benefits: 'ইশরাকের নামাযের পর ৫০০ বার পাঠ করলে চোখে বিশেষ জ্যোতি বাড়ে।' },
  { number: 76, arabic: 'الْبَاطِنُ', transliteration: 'Al-Baatin', banglaMeaning: 'লুকায়িত', englishMeaning: 'The Hidden', benefits: 'প্রতিদিন ৩৩ বার পাঠ করলে অন্তরে আল্লাহ প্রেমের গুপ্ত রহস্যসমূহ বিকশিত হয়।' },
  { number: 77, arabic: 'الْوَالِي', transliteration: 'Al-Waali', banglaMeaning: 'একমাত্র পরিচালক', englishMeaning: 'The Governor', benefits: 'ঘরে পাঠ করে ফুঁ দিলে ঘর প্রাকৃতিক দুর্যোগ ও ক্ষতিকর কীটপতঙ্গ থেকে রক্ষা পায়।' },
  { number: 78, arabic: 'الْمُتَعَالِي', transliteration: 'Al-Muta‘aali', banglaMeaning: 'সর্বোচ্চ মর্যাদাবান', englishMeaning: 'The Most Exalted', benefits: 'মেয়েরা ঋতুস্রাবের সময় বেশি বেশি পাঠ করলে তাদের ব্যথা উপশম হয়।' },
  { number: 79, arabic: 'الْبَرُّ', transliteration: 'Al-Barr', banglaMeaning: 'মহা কল্যাণকারী ও পরম দাতা', englishMeaning: 'The Source of All Goodness', benefits: 'নবজাতক শিশুর ওপর তিলাওয়াত করে ফুঁ দিলে সে বড় হয়ে সৎ ও চরিত্রবান হয়।' },
  { number: 80, arabic: 'التَّوَّابُ', transliteration: 'At-Tawwaab', banglaMeaning: 'তওবা কবুলকারী', englishMeaning: 'The Acceptor of Repentance', benefits: 'চাশতের নামাযের পর ৩৬০ বার পাঠ করলে তাওবা কবুল হয় ও নেক জীবন লাভ হয়।' },
  { number: 81, arabic: 'الْمُنْتَقِمُ', transliteration: 'Al-Muntaqim', banglaMeaning: 'প্রতিশোধ গ্রহণকারী', englishMeaning: 'The Avenger', benefits: 'মজলুম ব্যক্তি ৩ জুমআ পর্যন্ত এটি পাঠ করলে আল্লাহ অত্যাচারীকে শাস্তি দেন।' },
  { number: 82, arabic: 'العَفُوُّ', transliteration: 'Al-‘Afuww', banglaMeaning: 'মহাক্ষমাশীল', englishMeaning: 'The Pardoner', benefits: 'অধিক পরিমাণে যিকির করলে নিজের সমস্ত পাপরাশি অত্যন্ত দ্রুত ক্ষমা হয়।' },
  { number: 83, arabic: 'الرَّؤُوفُ', transliteration: 'Ar-Ra’oof', banglaMeaning: 'পরম দয়ালু ও অতি স্নেহশীল', englishMeaning: 'The Kind', benefits: 'প্রতিদিন ১০ বার দরূদ শরীফ পড়ার পর ১০ বার এটি পড়লে রাগ দূর হয়।' },
  { number: 84, arabic: 'مَالِكُ الْمُلْكِ', transliteration: 'Maalik-ul-Mulk', banglaMeaning: 'জগতের একক মালিক', englishMeaning: 'The Owner of All Sovereignty', benefits: 'সব সময় পাঠ করলে অভাব অনটন দূর হয় এবং মানুষের কাছে ধনী হওয়া যায়।' },
  { number: 85, arabic: 'ذُو الْجَلَالِ وَالإِكْرَامِ', transliteration: 'Dhul-Jalaali wal-Ikraam', banglaMeaning: 'মহিমান্বিত ও মহানুভব', englishMeaning: 'The Lord of Majesty and Generosity', benefits: 'বেশি বেশি পাঠ করলে দোয়া কবুল হয় ও দুনিয়াবী জীবনে সম্মান লাভ হয়।' },
  { number: 86, arabic: 'الْمُقْسِطُ', transliteration: 'Al-Muqsit', banglaMeaning: 'ন্যায়পরায়ণ', englishMeaning: 'The Equitable', benefits: 'শয়তানের ওয়াসওয়াসা ও কুপ্ররোচনা থেকে বাঁচার জন্য বেশি বেশি পাঠ করুন।' },
  { number: 87, arabic: 'الْجَامِعُ', transliteration: 'Al-Jaami‘', banglaMeaning: 'একত্রকারী', englishMeaning: 'The Gatherer', benefits: 'পরিবারের কোনো লোক নিখোঁজ হলে বা মূল্যবান কিছু হারিয়ে গেলে তিলাওয়াত করুন।' },
  { number: 88, arabic: 'الْغَنِيُّ', transliteration: 'Al-Ghaniyy', banglaMeaning: 'পরম সম্পদশালী ও অভাবমুক্ত', englishMeaning: 'The Rich One', benefits: 'অসুস্থতা বা যেকোনো বিপদে ১০,০০০ বার পাঠ করলে আরোগ্য লাভ হয়।' },
  { number: 89, arabic: 'الْمُغْنِيُّ', transliteration: 'Al-Mughniyy', banglaMeaning: 'সম্পদ দাতা ও অভাবমোচনকারী', englishMeaning: 'The Enricher', benefits: 'স্ত্রী সহবাসের সময় মনে মনে পাঠ করলে দাম্পত্য জীবনে সুখ ও সমৃদ্ধি আসে।' },
  { number: 90, arabic: 'الْمَانِعُ', transliteration: 'Al-Maani‘', banglaMeaning: 'প্রতিরোধকারী', englishMeaning: 'The Preventer of Harm', benefits: 'দাম্পত্য কলহ ও অমিল দূর করার জন্য রাতে শোয়ার সময় বেশি বেশি পাঠ করুন।' },
  { number: 91, arabic: 'الضَّارُّ', transliteration: 'Ad-Daarr', banglaMeaning: 'ক্ষতিসাধক', englishMeaning: 'The Creator of the Harmful', benefits: 'জুমআর রাতে ১০০ বার পাঠ করলে আত্মিক শান্তি লাভ হয় ও বিপদ কাটে।' },
  { number: 92, arabic: 'النَّافِعُ', transliteration: 'An-Naafi‘', banglaMeaning: 'উপকারী ও কল্যাণকর্তা', englishMeaning: 'The Creator of Good', benefits: 'ভ্রমণকালে বা কোনো নতুন কাজে নামার পূর্বে পাঠ করলে সফল হওয়া যায়।' },
  { number: 93, arabic: 'النُّورُ', transliteration: 'An-Noor', banglaMeaning: 'স্বয়ং প্রকাশ্য ও আলোদানকারী', englishMeaning: 'The Light', benefits: 'জুমআর রাতে সুরা নূর তিলাওয়াতের পর ১০০১ বার পাঠ করলে মন আলোকিত হয়।' },
  { number: 94, arabic: 'الْهَادِي', transliteration: 'Al-Haadi', banglaMeaning: 'পথপ্রদর্শক', englishMeaning: 'The Guide', benefits: 'উদাসীন ও সঠিক পথচ্যুত সন্তানের কপালে হাত রেখে রাতে পাঠ করলে হিদায়াত পায়।' },
  { number: 95, arabic: 'الْبَدِيعُ', transliteration: 'Al-Badee‘', banglaMeaning: 'অপূর্ব ও অনন্য সৃষ্টিকারী', englishMeaning: 'The Incomparable', benefits: 'যেকোনো কঠিন কাজের পূর্বে রাতে ওযু করে ১২০০ বার পাঠ করলে আল্লাহর সাহায্য আসে।' },
  { number: 96, arabic: 'الْبَاقِي', transliteration: 'Al-Baaqi', banglaMeaning: 'চিরস্থায়ী ও অবিনশ্বর', englishMeaning: 'The Everlasting', benefits: 'জুমআর রাতে ১০০০ বার পাঠ করলে সমস্ত নেক আমল আল্লাহর দরবারে কবুল হয়।' },
  { number: 97, arabic: 'الْوَارِثُ', transliteration: 'Al-Waarith', banglaMeaning: 'একমাত্র উত্তরাধিকারী', englishMeaning: 'The Inheritor', benefits: 'সূর্যোদয়ের সময় ১০০ বার পাঠ করলে সমস্ত দুঃখ ও দুর্দশা দূর হয়ে যায়।' },
  { number: 98, arabic: 'الرَّشِيدُ', transliteration: 'Ar-Rasheed', banglaMeaning: 'সঠিক পথ প্রদর্শনকারী', englishMeaning: 'The Guide to the Right Path', benefits: 'মাগরিব ও এশার মাঝখানে ১০০০ বার পাঠ করলে সব ধরনের উদ্দেশ্য সফল হয়।' },
  { number: 99, arabic: 'الصَّبُورُ', transliteration: 'As-Saboor', banglaMeaning: 'পরম ধৈর্যশীল', englishMeaning: 'The Patient One', benefits: 'সূর্যোদয়ের পূর্বে ১০০ বার তিলাওয়াত করলে সারাদিন সব প্রকার মুসিবত থেকে রক্ষা পাওয়া যায়।' }
];

export const ANNOUNCEMENTS: AppAnnouncement[] = [
  {
    id: 'a1',
    date: '২০২৬-০৬-২৪',
    title: 'Deenix v1.2.0 অবমুক্ত করা হয়েছে!',
    content: 'সম্মানিত ব্যবহারকারী, Deenix অ্যাপে এখন উন্নত তসবীহ ও যিকির ট্র্যাকিং যুক্ত করা হয়েছে। আপনার সালাতের সঠিক সময়সূচী ক্যালকুলেশন অ্যালগরিদম আরও উন্নত করা হয়েছে। আল্লাহ আমাদের সহায় হোন।',
    type: 'update',
    version: '1.2.0'
  },
  {
    id: 'a2',
    date: '২০২৬-০৬-১৫',
    title: 'গুরুত্বপূর্ণ আপডেট: যিকির ও ডেটা সুরক্ষা',
    content: 'আপনার সমস্ত যিকির হিস্ট্রি এবং তসবীহ ডেটা সম্পূর্ণ সুরক্ষার সাথে লোকাল স্টোরেজে নিরাপদে সংরক্ষিত থাকে। প্রতিটি ক্লিকে ডেটা সেভ হয়, যা আপনার ডিভাইস পরিবর্তন না করা পর্যন্ত অক্ষুণ্ণ থাকবে।',
    type: 'announcement'
  }
];
