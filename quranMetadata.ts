/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SurahMetadata {
  number: number;
  nameEnglish: string;
  nameBangla: string;
  nameArabic: string;
  versesCount: number;
  revelationPlace: 'মক্কী' | 'মাদানী';
  juzStart: number;
  juzEnd: number;
}

export interface JuzMetadata {
  number: number;
  nameEnglish: string;
  nameBangla: string;
  startSurah: number;
  startVerse: number;
}

// Complete list of 114 Surahs of the Al-Quran
export const QURAN_SURAHS: SurahMetadata[] = [
  { number: 1, nameEnglish: 'Al-Fatiha', nameBangla: 'আল-ফাতিহা', nameArabic: 'الفاتحة', versesCount: 7, revelationPlace: 'মক্কী', juzStart: 1, juzEnd: 1 },
  { number: 2, nameEnglish: 'Al-Baqarah', nameBangla: 'আল-বাকারাহ', nameArabic: 'البقرة', versesCount: 286, revelationPlace: 'মাদানী', juzStart: 1, juzEnd: 3 },
  { number: 3, nameEnglish: 'Al-Imran', nameBangla: 'আল-ইমরান', nameArabic: 'آل عمران', versesCount: 200, revelationPlace: 'মাদানী', juzStart: 3, juzEnd: 4 },
  { number: 4, nameEnglish: 'An-Nisa', nameBangla: 'আন-নিসা', nameArabic: 'النساء', versesCount: 176, revelationPlace: 'মাদানী', juzStart: 4, juzEnd: 6 },
  { number: 5, nameEnglish: 'Al-Ma\'idah', nameBangla: 'আল-মায়িদাহ', nameArabic: 'المائدة', versesCount: 120, revelationPlace: 'মাদানী', juzStart: 6, juzEnd: 7 },
  { number: 6, nameEnglish: 'Al-An\'am', nameBangla: 'আল-আনআম', nameArabic: 'الأنعام', versesCount: 165, revelationPlace: 'মক্কী', juzStart: 7, juzEnd: 8 },
  { number: 7, nameEnglish: 'Al-A\'raf', nameBangla: 'আল-আরাফ', nameArabic: 'الأعراف', versesCount: 206, revelationPlace: 'মক্কী', juzStart: 8, juzEnd: 9 },
  { number: 8, nameEnglish: 'Al-Anfal', nameBangla: 'আল-আনফাল', nameArabic: 'الأنفال', versesCount: 75, revelationPlace: 'মাদানী', juzStart: 9, juzEnd: 10 },
  { number: 9, nameEnglish: 'At-Tawbah', nameBangla: 'আত-তাওবাহ', nameArabic: 'التوبة', versesCount: 129, revelationPlace: 'মাদানী', juzStart: 10, juzEnd: 11 },
  { number: 10, nameEnglish: 'Yunus', nameBangla: 'ইউনুস', nameArabic: 'يونس', versesCount: 109, revelationPlace: 'মক্কী', juzStart: 11, juzEnd: 11 },
  { number: 11, nameEnglish: 'Hud', nameBangla: 'হুদ', nameArabic: 'هود', versesCount: 123, revelationPlace: 'মক্কী', juzStart: 11, juzEnd: 12 },
  { number: 12, nameEnglish: 'Yusuf', nameBangla: 'ইউসুফ', nameArabic: 'يوسف', versesCount: 111, revelationPlace: 'মক্কী', juzStart: 12, juzEnd: 13 },
  { number: 13, nameEnglish: 'Ar-Ra\'d', nameBangla: 'আর-রাদ', nameArabic: 'الرعد', versesCount: 43, revelationPlace: 'মাদানী', juzStart: 13, juzEnd: 13 },
  { number: 14, nameEnglish: 'Ibrahim', nameBangla: 'ইব্রাহিম', nameArabic: 'إبراهيم', versesCount: 52, revelationPlace: 'মক্কী', juzStart: 13, juzEnd: 13 },
  { number: 15, nameEnglish: 'Al-Hijr', nameBangla: 'আল-হিজর', nameArabic: 'الحجر', versesCount: 99, revelationPlace: 'মক্কী', juzStart: 14, juzEnd: 14 },
  { number: 16, nameEnglish: 'An-Nahl', nameBangla: 'আন-নাহল', nameArabic: 'النحل', versesCount: 128, revelationPlace: 'মক্কী', juzStart: 14, juzEnd: 14 },
  { number: 17, nameEnglish: 'Al-Isra', nameBangla: 'আল-ইসরা', nameArabic: 'الإسراء', versesCount: 111, revelationPlace: 'মক্কী', juzStart: 15, juzEnd: 15 },
  { number: 18, nameEnglish: 'Al-Kahf', nameBangla: 'আল-কাহফ', nameArabic: 'الكهف', versesCount: 110, revelationPlace: 'মক্কী', juzStart: 15, juzEnd: 16 },
  { number: 19, nameEnglish: 'Maryam', nameBangla: 'মারইয়াম', nameArabic: 'مريم', versesCount: 98, revelationPlace: 'মক্কী', juzStart: 16, juzEnd: 16 },
  { number: 20, nameEnglish: 'Ta-Ha', nameBangla: 'ত্বোয়া-হা', nameArabic: 'طه', versesCount: 135, revelationPlace: 'মক্কী', juzStart: 16, juzEnd: 16 },
  { number: 21, nameEnglish: 'Al-Anbiya', nameBangla: 'আল-আম্বিয়া', nameArabic: 'الأنبياء', versesCount: 112, revelationPlace: 'মক্কী', juzStart: 17, juzEnd: 17 },
  { number: 22, nameEnglish: 'Al-Hajj', nameBangla: 'আল-হাজ্জ', nameArabic: 'الحج', versesCount: 78, revelationPlace: 'মাদানী', juzStart: 17, juzEnd: 17 },
  { number: 23, nameEnglish: 'Al-Mu\'minun', nameBangla: 'আল-মুমিনুন', nameArabic: 'المؤمنون', versesCount: 118, revelationPlace: 'মক্কী', juzStart: 18, juzEnd: 18 },
  { number: 24, nameEnglish: 'An-Nur', nameBangla: 'আন-নূর', nameArabic: 'النور', versesCount: 64, revelationPlace: 'মাদানী', juzStart: 18, juzEnd: 18 },
  { number: 25, nameEnglish: 'Al-Furqan', nameBangla: 'আল-ফুরকান', nameArabic: 'الفرقان', versesCount: 77, revelationPlace: 'মক্কী', juzStart: 18, juzEnd: 19 },
  { number: 26, nameEnglish: 'Ash-Shu\'ara', nameBangla: 'আশ-শুআরা', nameArabic: 'الشعراء', versesCount: 227, revelationPlace: 'মক্কী', juzStart: 19, juzEnd: 19 },
  { number: 27, nameEnglish: 'An-Naml', nameBangla: 'আন-নামল', nameArabic: 'النمل', versesCount: 93, revelationPlace: 'মক্কী', juzStart: 19, juzEnd: 20 },
  { number: 28, nameEnglish: 'Al-Qasas', nameBangla: 'আল-ক্বাসাস', nameArabic: 'القصص', versesCount: 88, revelationPlace: 'মক্কী', juzStart: 20, juzEnd: 20 },
  { number: 29, nameEnglish: 'Al-Ankabut', nameBangla: 'আল-আনকাবুত', nameArabic: 'العنكبوت', versesCount: 69, revelationPlace: 'মক্কী', juzStart: 20, juzEnd: 21 },
  { number: 30, nameEnglish: 'Ar-Rum', nameBangla: 'আর-রূম', nameArabic: 'الروم', versesCount: 60, revelationPlace: 'মক্কী', juzStart: 21, juzEnd: 21 },
  { number: 31, nameEnglish: 'Luqman', nameBangla: 'লুকমান', nameArabic: 'لقمان', versesCount: 34, revelationPlace: 'মক্কী', juzStart: 21, juzEnd: 21 },
  { number: 32, nameEnglish: 'As-Sajdah', nameBangla: 'আস-সাজদাহ', nameArabic: 'السجدة', versesCount: 30, revelationPlace: 'মক্কী', juzStart: 21, juzEnd: 21 },
  { number: 33, nameEnglish: 'Al-Ahzab', nameBangla: 'আল-আহযাব', nameArabic: 'الأحزاب', versesCount: 73, revelationPlace: 'মাদানী', juzStart: 21, juzEnd: 22 },
  { number: 34, nameEnglish: 'Saba', nameBangla: 'সাবা', nameArabic: 'سبإ', versesCount: 54, revelationPlace: 'মক্কী', juzStart: 22, juzEnd: 22 },
  { number: 35, nameEnglish: 'Fatir', nameBangla: 'ফাতির', nameArabic: 'فاطر', versesCount: 45, revelationPlace: 'মক্কী', juzStart: 22, juzEnd: 22 },
  { number: 36, nameEnglish: 'Ya-Sin', nameBangla: 'ইয়াসীন', nameArabic: 'يس', versesCount: 83, revelationPlace: 'মক্কী', juzStart: 22, juzEnd: 23 },
  { number: 37, nameEnglish: 'As-Saffat', nameBangla: 'আস-সাফফাত', nameArabic: 'الصافات', versesCount: 182, revelationPlace: 'মক্কী', juzStart: 23, juzEnd: 23 },
  { number: 38, nameEnglish: 'Sad', nameBangla: 'সোয়াদ', nameArabic: 'ص', versesCount: 88, revelationPlace: 'মক্কী', juzStart: 23, juzEnd: 23 },
  { number: 39, nameEnglish: 'Az-Zumar', nameBangla: 'আয-যুমার', nameArabic: 'الزمر', versesCount: 75, revelationPlace: 'মক্কী', juzStart: 23, juzEnd: 24 },
  { number: 40, nameEnglish: 'Ghafir', nameBangla: 'গাফির', nameArabic: 'غافر', versesCount: 85, revelationPlace: 'মক্কী', juzStart: 24, juzEnd: 24 },
  { number: 41, nameEnglish: 'Fussilat', nameBangla: 'ফুসসিলাত', nameArabic: 'فصلت', versesCount: 54, revelationPlace: 'মক্কী', juzStart: 24, juzEnd: 25 },
  { number: 42, nameEnglish: 'Ash-Shura', nameBangla: 'আশ-শূরা', nameArabic: 'الشورى', versesCount: 53, revelationPlace: 'মক্কী', juzStart: 25, juzEnd: 25 },
  { number: 43, nameEnglish: 'Az-Zukhruf', nameBangla: 'আয-রুখরুফ', nameArabic: 'الزخرف', versesCount: 89, revelationPlace: 'মক্কী', juzStart: 25, juzEnd: 25 },
  { number: 44, nameEnglish: 'Ad-Dukhan', nameBangla: 'আদ-দুখান', nameArabic: 'الدخان', versesCount: 59, revelationPlace: 'মক্কী', juzStart: 25, juzEnd: 25 },
  { number: 45, nameEnglish: 'Al-Jathiyah', nameBangla: 'আল-জাথিয়াহ', nameArabic: 'الجاثية', versesCount: 37, revelationPlace: 'মক্কী', juzStart: 25, juzEnd: 26 },
  { number: 46, nameEnglish: 'Al-Ahqaf', nameBangla: 'আল-আহক্বাফ', nameArabic: 'الأحقاف', versesCount: 35, revelationPlace: 'মক্কী', juzStart: 26, juzEnd: 26 },
  { number: 47, nameEnglish: 'Muhammad', nameBangla: 'মুহাম্মদ', nameArabic: 'محمد', versesCount: 38, revelationPlace: 'মাদানী', juzStart: 26, juzEnd: 26 },
  { number: 48, nameEnglish: 'Al-Fath', nameBangla: 'আল-ফাতহ', nameArabic: 'الفتح', versesCount: 29, revelationPlace: 'মাদানী', juzStart: 26, juzEnd: 26 },
  { number: 49, nameEnglish: 'Al-Hujurat', nameBangla: 'আল-হুজুরাত', nameArabic: 'الحجرات', versesCount: 18, revelationPlace: 'মাদানী', juzStart: 26, juzEnd: 26 },
  { number: 50, nameEnglish: 'Qaf', nameBangla: 'ক্বাফ', nameArabic: 'ق', versesCount: 45, revelationPlace: 'মক্কী', juzStart: 26, juzEnd: 26 },
  { number: 51, nameEnglish: 'Adh-Dhariyat', nameBangla: 'আয-যারিয়াত', nameArabic: 'الذاريات', versesCount: 60, revelationPlace: 'মক্কী', juzStart: 26, juzEnd: 27 },
  { number: 52, nameEnglish: 'At-Tur', nameBangla: 'আত-তূর', nameArabic: 'الطور', versesCount: 49, revelationPlace: 'মক্কী', juzStart: 27, juzEnd: 27 },
  { number: 53, nameEnglish: 'An-Najm', nameBangla: 'আন-নাজম', nameArabic: 'النجم', versesCount: 62, revelationPlace: 'মক্কী', juzStart: 27, juzEnd: 27 },
  { number: 54, nameEnglish: 'Al-Qamar', nameBangla: 'আল-ক্বামার', nameArabic: 'القمر', versesCount: 55, revelationPlace: 'মক্কী', juzStart: 27, juzEnd: 27 },
  { number: 55, nameEnglish: 'Ar-Rahman', nameBangla: 'আর-রাহমান', nameArabic: 'الرحمن', versesCount: 78, revelationPlace: 'মাদানী', juzStart: 27, juzEnd: 27 },
  { number: 56, nameEnglish: 'Al-Waqi\'ah', nameBangla: 'আল-ওয়াকিয়াহ', nameArabic: 'الواقعة', versesCount: 96, revelationPlace: 'মক্কী', juzStart: 27, juzEnd: 27 },
  { number: 57, nameEnglish: 'Al-Hadid', nameBangla: 'আল-হাদীদ', nameArabic: 'الحديد', versesCount: 29, revelationPlace: 'মাদানী', juzStart: 27, juzEnd: 27 },
  { number: 58, nameEnglish: 'Al-Mujadilah', nameBangla: 'আল-মুজাদিলাহ', nameArabic: 'المجادلة', versesCount: 22, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 59, nameEnglish: 'Al-Hashr', nameBangla: 'আল-হাশর', nameArabic: 'الحشر', versesCount: 24, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 60, nameEnglish: 'Al-Mumtahanah', nameBangla: 'আল-মুমতাহানাহ', nameArabic: 'الممتحنة', versesCount: 13, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 61, nameEnglish: 'As-Saff', nameBangla: 'আস-সাফ', nameArabic: 'الصف', versesCount: 14, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 62, nameEnglish: 'Al-Jumu\'ah', nameBangla: 'আল-জুমুআহ', nameArabic: 'الجمعة', versesCount: 11, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 63, nameEnglish: 'Al-Munafiqun', nameBangla: 'আল-মুনাফিকুন', nameArabic: 'المنافقون', versesCount: 11, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 64, nameEnglish: 'At-Taghabun', nameBangla: 'আত-তাগাবুন', nameArabic: 'التغابن', versesCount: 18, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 65, nameEnglish: 'At-Talaq', nameBangla: 'আত-তালাক্ব', nameArabic: 'الطلاق', versesCount: 12, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 66, nameEnglish: 'At-Tahrim', nameBangla: 'আত-তাহরীম', nameArabic: 'التحريم', versesCount: 12, revelationPlace: 'মাদানী', juzStart: 28, juzEnd: 28 },
  { number: 67, nameEnglish: 'Al-Mulk', nameBangla: 'আল-মূলক', nameArabic: 'الملك', versesCount: 30, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 68, nameEnglish: 'Al-Qalam', nameBangla: 'আল-ক্বালাম', nameArabic: 'القلم', versesCount: 52, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 69, nameEnglish: 'Al-Haqqah', nameBangla: 'আল-হাক্কাহ', nameArabic: 'الحاقة', versesCount: 52, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 70, nameEnglish: 'Al-Ma\'arij', nameBangla: 'আল-মাআরিজ', nameArabic: 'المعارج', versesCount: 44, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 71, nameEnglish: 'Nuh', nameBangla: 'নূহ', nameArabic: 'نوح', versesCount: 28, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 72, nameEnglish: 'Al-Jinn', nameBangla: 'আল-জ্বিন', nameArabic: 'الجن', versesCount: 28, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 73, nameEnglish: 'Al-Muzzammil', nameBangla: 'আল-মুযযামমিল', nameArabic: 'المزمل', versesCount: 20, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 74, nameEnglish: 'Al-Muddaththir', nameBangla: 'আল-মুদ্দাসসির', nameArabic: 'المدثر', versesCount: 56, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 75, nameEnglish: 'Al-Qiyamah', nameBangla: 'আল-ক্বিয়ামাহ', nameArabic: 'القيامة', versesCount: 40, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 29 },
  { number: 76, nameEnglish: 'Al-Insan', nameBangla: 'আল-ইনসান', nameArabic: 'الإنسان', versesCount: 31, revelationPlace: 'মাদানী', juzStart: 29, juzEnd: 29 },
  { number: 77, nameEnglish: 'Al-Mursalat', nameBangla: 'আল-মুরসালাত', nameArabic: 'المرسلات', versesCount: 50, revelationPlace: 'মক্কী', juzStart: 29, juzEnd: 30 },
  { number: 78, nameEnglish: 'An-Naba', nameBangla: 'আন-নাবা', nameArabic: 'النبإ', versesCount: 40, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 79, nameEnglish: 'An-Nazi\'at', nameBangla: 'আন-নাযিয়াত', nameArabic: 'النازعات', versesCount: 46, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 80, nameEnglish: 'Abasa', nameBangla: 'আবাসা', nameArabic: 'عبس', versesCount: 42, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 81, nameEnglish: 'At-Takwir', nameBangla: 'আত-তাকবীর', nameArabic: 'التكوير', versesCount: 29, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 82, nameEnglish: 'Al-Infitar', nameBangla: 'আল-ইনফিতার', nameArabic: 'الانفطار', versesCount: 19, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 83, nameEnglish: 'Al-Mutaffifin', nameBangla: 'আল-মুতাফফিফীন', nameArabic: 'المطففين', versesCount: 36, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 84, nameEnglish: 'Al-Inshiqaq', nameBangla: 'আল-ইনশিক্বাক্ব', nameArabic: 'الانشقاق', versesCount: 25, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 85, nameEnglish: 'Al-Buruj', nameBangla: 'আল-বুরূজ', nameArabic: 'البروج', versesCount: 22, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 86, nameEnglish: 'At-Tariq', nameBangla: 'আত-তারিক্ব', nameArabic: 'الطارق', versesCount: 17, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 87, nameEnglish: 'Al-A\'la', nameBangla: 'আল-আলা', nameArabic: 'الأعلى', versesCount: 19, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 88, nameEnglish: 'Al-Ghashiyah', nameBangla: 'আল-গাশিয়াহ', nameArabic: 'الغاشية', versesCount: 26, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 89, nameEnglish: 'Al-Fajr', nameBangla: 'আল-ফজর', nameArabic: 'الفجر', versesCount: 30, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 90, nameEnglish: 'Al-Balad', nameBangla: 'আল-বালাদ', nameArabic: 'البلد', versesCount: 20, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 91, nameEnglish: 'Ash-Shams', nameBangla: 'আশ-শামস', nameArabic: 'الشمس', versesCount: 15, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 92, nameEnglish: 'Al-Layl', nameBangla: 'আল-লাইল', nameArabic: 'الليل', versesCount: 21, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 93, nameEnglish: 'Ad-Duha', nameBangla: 'আদ-দুহা', nameArabic: 'الضحى', versesCount: 11, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 94, nameEnglish: 'Al-Inshirah', nameBangla: 'আল-ইনশিরাহ', nameArabic: 'الشرح', versesCount: 8, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 95, nameEnglish: 'At-Tin', nameBangla: 'আত-তীন', nameArabic: 'التين', versesCount: 8, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 96, nameEnglish: 'Al-Alaq', nameBangla: 'আল-আলাক্ব', nameArabic: 'العلق', versesCount: 19, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 97, nameEnglish: 'Al-Qadr', nameBangla: 'আল-ক্বদর', nameArabic: 'القدر', versesCount: 5, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 98, nameEnglish: 'Al-Bayyinah', nameBangla: 'আল-বাইয়্যিনাহ', nameArabic: 'البينة', versesCount: 8, revelationPlace: 'মাদানী', juzStart: 30, juzEnd: 30 },
  { number: 99, nameEnglish: 'Az-Zalzalah', nameBangla: 'আয-যালযালাহ', nameArabic: 'الزلزلة', versesCount: 8, revelationPlace: 'মাদানী', juzStart: 30, juzEnd: 30 },
  { number: 100, nameEnglish: 'Al-Adiyat', nameBangla: 'আল-আদিয়াত', nameArabic: 'العاديات', versesCount: 11, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 101, nameEnglish: 'Al-Qari\'ah', nameBangla: 'আল-ক্বারিআহ', nameArabic: 'القارعة', versesCount: 11, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 102, nameEnglish: 'At-Takathur', nameBangla: 'আত-তাকাসুর', nameArabic: 'التكاثر', versesCount: 8, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 103, nameEnglish: 'Al-Asr', nameBangla: 'আল-আসর', nameArabic: 'العصر', versesCount: 3, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 104, nameEnglish: 'Al-Humazah', nameBangla: 'আল-হুমাযাহ', nameArabic: 'الهمزة', versesCount: 9, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 105, nameEnglish: 'Al-Fil', nameBangla: 'আল-ফীল', nameArabic: 'الفيل', versesCount: 5, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 106, nameEnglish: 'Quraysh', nameBangla: 'কুরাইশ', nameArabic: 'قريش', versesCount: 4, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 107, nameEnglish: 'Al-Ma\'un', nameBangla: 'আল-মাঊন', nameArabic: 'الماعون', versesCount: 7, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 108, nameEnglish: 'Al-Kawthar', nameBangla: 'আল-কাওসার', nameArabic: 'الكوثر', versesCount: 3, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 109, nameEnglish: 'Al-Kafirun', nameBangla: 'আল-কাফিরুন', nameArabic: 'الكافرون', versesCount: 6, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 110, nameEnglish: 'An-Nasr', nameBangla: 'আন-নসর', nameArabic: 'النصر', versesCount: 3, revelationPlace: 'মাদানী', juzStart: 30, juzEnd: 30 },
  { number: 111, nameEnglish: 'Al-Masad', nameBangla: 'আল-মাসাদ', nameArabic: 'المسد', versesCount: 5, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 112, nameEnglish: 'Al-Ikhlas', nameBangla: 'আল-ইখলাস', nameArabic: 'الإخلاص', versesCount: 4, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 113, nameEnglish: 'Al-Falaq', nameBangla: 'আল-ফালাক', nameArabic: 'الفلق', versesCount: 5, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 },
  { number: 114, nameEnglish: 'An-Nas', nameBangla: 'আন-নাস', nameArabic: 'الناس', versesCount: 6, revelationPlace: 'মক্কী', juzStart: 30, juzEnd: 30 }
];

// Complete list of 30 Juz/Paras
export const QURAN_JUZS: JuzMetadata[] = [
  { number: 1, nameEnglish: 'Alif Lam Meem', nameBangla: 'আলিফ লাম মীম', startSurah: 1, startVerse: 1 },
  { number: 2, nameEnglish: 'Sayaqool', nameBangla: 'সাইয়াকুল', startSurah: 2, startVerse: 142 },
  { number: 3, nameEnglish: 'Tilkal Rusul', nameBangla: 'তিলকার রুসুল', startSurah: 2, startVerse: 253 },
  { number: 4, nameEnglish: 'Lan Tanaloo', nameBangla: 'লান তানালু', startSurah: 3, startVerse: 93 },
  { number: 5, nameEnglish: 'Wal Mohsanat', nameBangla: 'ওয়াল মুহসানাত', startSurah: 4, startVerse: 24 },
  { number: 6, nameEnglish: 'La Yuhibbullah', nameBangla: 'লা ইয়ুহিব্বুল্লাহ', startSurah: 4, startVerse: 148 },
  { number: 7, nameEnglish: 'Wa Iza Sami\'oo', nameBangla: 'ওয়া ইযা সামিউ', startSurah: 5, startVerse: 82 },
  { number: 8, nameEnglish: 'Wa Lau Annana', nameBangla: 'ওয়া লাও আন্নানা', startSurah: 6, startVerse: 111 },
  { number: 9, nameEnglish: 'Qal Al-Mala\'u', nameBangla: 'ক্বাল আল-মালাউ', startSurah: 7, startVerse: 88 },
  { number: 10, nameEnglish: 'Walamoo', nameBangla: 'ওয়ালামু', startSurah: 8, startVerse: 41 },
  { number: 11, nameEnglish: 'Yatayezoon', nameBangla: 'ইয়াতায়িজুন', startSurah: 9, startVerse: 93 },
  { number: 12, nameEnglish: 'Wa Mamin Dabbatin', nameBangla: 'ওয়া মামিন দাব্বাতিন', startSurah: 11, startVerse: 6 },
  { number: 13, nameEnglish: 'Wa Ma Ubri\'oo', nameBangla: 'ওয়া মা উবাররিউ', startSurah: 12, startVerse: 53 },
  { number: 14, nameEnglish: 'Rubama', nameBangla: 'রুবামা', startSurah: 15, startVerse: 1 },
  { number: 15, nameEnglish: 'Subhanallazi', nameBangla: 'সুবহানাল্লাযী', startSurah: 17, startVerse: 1 },
  { number: 16, nameEnglish: 'Qal Alam', nameBangla: 'ক্বাল আলাম', startSurah: 18, startVerse: 75 },
  { number: 17, nameEnglish: 'Aqtaraba', nameBangla: 'আকতারাবা', startSurah: 21, startVerse: 1 },
  { number: 18, nameEnglish: 'Qad Aflaha', nameBangla: 'ক্বাদ আফলাহা', startSurah: 23, startVerse: 1 },
  { number: 19, nameEnglish: 'Wa Qalallazina', nameBangla: 'ওয়া ক্বালাল্লাযীনা', startSurah: 25, startVerse: 21 },
  { number: 20, nameEnglish: 'Aman Khalaqa', nameBangla: 'আমান খালাক্বা', startSurah: 27, startVerse: 56 },
  { number: 21, nameEnglish: 'Utlu Ma Oohiya', nameBangla: 'উতলু মা উহিয়া', startSurah: 29, startVerse: 46 },
  { number: 22, nameEnglish: 'Wa Man Yaqnut', nameBangla: 'ওয়া মান ইয়াকনুত', startSurah: 33, startVerse: 31 },
  { number: 23, nameEnglish: 'Wa Mali', nameBangla: 'ওয়া মালী', startSurah: 36, startVerse: 28 },
  { number: 24, nameEnglish: 'Faman Azlam', nameBangla: 'ফামান আযলাম', startSurah: 39, startVerse: 32 },
  { number: 25, nameEnglish: 'Ilayhi Yuraddu', nameBangla: 'ইলাইহি ইউরাদ্দু', startSurah: 41, startVerse: 47 },
  { number: 26, nameEnglish: 'Ha Meem', nameBangla: 'হা মীম', startSurah: 46, startVerse: 1 },
  { number: 27, nameEnglish: 'Qala Fama Khatbukum', nameBangla: 'ক্বালা ফামা খাতবুকুম', startSurah: 51, startVerse: 31 },
  { number: 28, nameEnglish: 'Qad Sami\'allah', nameBangla: 'ক্বাদ সামিয়াল্লাহ', startSurah: 58, startVerse: 1 },
  { number: 29, nameEnglish: 'Tabarakallazi', nameBangla: 'তাবারাকাল্লাযী', startSurah: 67, startVerse: 1 },
  { number: 30, nameEnglish: 'Amma Yatasa\'aloon', nameBangla: 'আম্মা ইয়াতাসায়ালুন', startSurah: 78, startVerse: 1 }
];

export function getAudioUrl(surahNumber: number): string {
  const formatted = surahNumber.toString().padStart(3, '0');
  return `https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/${formatted}.mp3`;
}
