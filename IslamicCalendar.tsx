/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  BookOpen, 
  Heart, 
  Compass, 
  Clock, 
  Info, 
  Award, 
  History, 
  Flame, 
  Moon, 
  Sun 
} from 'lucide-react';
import { toBengaliNumber, getHijriDateParts, getBengaliDate, getBengaliHijriDate } from '../lib/islamicUtils';

interface IslamicCalendarProps {
  onClose: () => void;
  hijriOffset: number;
  onHijriOffsetChange?: (offset: number) => void;
}

interface CalendarDay {
  gDay: number;
  hDay: number;
  hMonthName: string;
  isSpecial: boolean;
  specialEvent?: string;
  isToday: boolean;
}

// Special Hijri event resolver
function getSpecialEvent(hijriDay: number, hijriMonth: string): string | null {
  if (hijriMonth === 'রমজান' && hijriDay === 1) return 'রমজান মাস শুরু (রোজা পালন শুরু)';
  if (hijriMonth === 'রমজান' && hijriDay === 27) return 'পবিত্র শবে কদর (Lailatul Qadr)';
  if (hijriMonth === 'শাওয়াল' && hijriDay === 1) return 'পবিত্র ঈদুল ফিতর (Eid-ul-Fitr)';
  if (hijriMonth === 'শাবান' && hijriDay === 15) return 'পবিত্র শবে বরাত (Shab-e-Barat)';
  if (hijriMonth === 'জিলহজ্জ' && hijriDay === 9) return 'আরাফাহ দিবস (হজ্জ) ও নফল রোজা';
  if (hijriMonth === 'জিলহজ্জ' && hijriDay === 10) return 'পবিত্র ঈদুল আজহা (কোরবানি)';
  if (hijriMonth === 'জিলহজ্জ' && (hijriDay === 11 || hijriDay === 12 || hijriDay === 13)) return 'আইয়ামে তাশরিক ও কোরবানির উৎসব';
  if (hijriMonth === 'মহররম' && hijriDay === 1) return 'হিজরি নববর্ষ (১৪৪৮ হিজরি শুরু)';
  if (hijriMonth === 'মহররম' && hijriDay === 10) return 'পবিত্র আশুরা দিবস (আশুরা রোজা)';
  if (hijriMonth === 'রবিউল আউয়াল' && hijriDay === 12) return 'পবিত্র ঈদে মিলাদুন্নবী (সা.)';
  return null;
}

export default function IslamicCalendar({ onClose, hijriOffset, onHijriOffsetChange }: IslamicCalendarProps) {
  const [activeTab, setActiveTab] = useState<'calendar' | 'info'>('calendar');
  const [currentMonth, setCurrentMonth] = useState<Date>(() => new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Navigation handlers
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const handleCurrentMonth = () => {
    setCurrentMonth(new Date());
  };

  const firstDayOfMonth = new Date(year, month, 1);
  const totalDays = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeekIndex = firstDayOfMonth.getDay(); // 0 for Sunday

  const bengaliMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];

  const monthNameGregorian = `${bengaliMonths[month]} ${toBengaliNumber(year)}`;

  // Find Hijri range for the month
  const firstDayHijri = getHijriDateParts(firstDayOfMonth, hijriOffset);
  const lastDayOfMonthDate = new Date(year, month, totalDays);
  const lastDayHijri = getHijriDateParts(lastDayOfMonthDate, hijriOffset);

  const monthNameHijri = firstDayHijri.monthName === lastDayHijri.monthName
    ? `${firstDayHijri.monthName} ${toBengaliNumber(firstDayHijri.year)} হিজরি`
    : `${firstDayHijri.monthName} - ${lastDayHijri.monthName} ${toBengaliNumber(firstDayHijri.year)} হিজরি`;

  // Build grid days
  const calendarDays: CalendarDay[] = [];
  const today = new Date();
  
  for (let d = 1; d <= totalDays; d++) {
    const dayDate = new Date(year, month, d);
    const hijriParts = getHijriDateParts(dayDate, hijriOffset);
    const isToday = 
      today.getDate() === d && 
      today.getMonth() === month && 
      today.getFullYear() === year;

    const specialEvent = getSpecialEvent(hijriParts.day, hijriParts.monthName);

    calendarDays.push({
      gDay: d,
      hDay: hijriParts.day,
      hMonthName: hijriParts.monthName,
      isSpecial: !!specialEvent,
      specialEvent: specialEvent || undefined,
      isToday
    });
  }

  // Generate blank cells for day grid offset
  const blanks = Array(firstDayOfWeekIndex).fill(null);
  const gridCells = [...blanks, ...calendarDays];

  // List of other important Islamic dates of the year 2026 in India
  const holyDays2026 = [
    { name: 'শবে বরাত', hijri: '১৫ শাবান', gregorian: '৩ ফেব্রুয়ারি ২০২৬' },
    { name: 'রমজান মাস শুরু', hijri: '১ রমজান', gregorian: '১৮ ফেব্রুয়ারি ২০২৬' },
    { name: 'শবে কদর', hijri: '২৭ রমজান', gregorian: '১৬ মার্চ ২০২৬' },
    { name: 'ঈদুল ফিতর', hijri: '১ শাওয়াল', gregorian: '২০ মার্চ ২০২৬' },
    { name: 'আরাফাহ দিবস (হজ্জ)', hijri: '৯ জিলহজ্জ', gregorian: '২৪ জুন ২০২৬' },
    { name: 'ঈদুল আজহা', hijri: '১০ জিলহজ্জ', gregorian: '২৫ জুন ২০২৬' },
    { name: 'হিজরি নববর্ষ (১৪৪৮)', hijri: '১ মহররম', gregorian: '১৬ জুলাই ২০২৬' },
    { name: 'আশুরা', hijri: '১০ মহররম', gregorian: '২৫ জুলাই ২০২৬' },
    { name: 'ঈদে মিলাদুন্নবী', hijri: '১২ রবিউল আউয়াল', gregorian: '২৪ সেপ্টেম্বর ২০২৬' },
  ];

  // 12 Hijri Months list with details
  const hijriMonthsList = [
    { num: '১', name: 'মহররম (Muharram)', sig: 'পবিত্র ও সম্মানিত মাস। এই মাসের ১০ তারিখে পবিত্র আশুরা পালিত হয়।' },
    { num: '২', name: 'সফর (Safar)', sig: 'ধৈর্য ও নেক আমলের মাস। রাসূলুল্লাহ ﷺ এই মাসে বিভিন্ন যুদ্ধের প্রস্তুতি গ্রহণ করেছিলেন।' },
    { num: '৩', name: 'রবিউল আউয়াল (Rabi al-Awwal)', sig: 'প্রিয় নবী হযরত মুহাম্মদ ﷺ-এর ধরাধামে শুভ আগমন এবং ওফাত লাভের মহিমান্বিত মাস।' },
    { num: '৪', name: 'রবিউস সানি (Rabi al-Thani)', sig: 'আমল ও নফল ইবাদতের মাস। এটিকে রবিউল আখিরও বলা হয়ে থাকে।' },
    { num: '৫', name: 'জমাদিউল আউয়াল (Jumada al-Awwal)', sig: 'ইতিহাসের অনেক গুরুত্বপূর্ণ ঘটনা ও যুদ্ধ এই মাসে সংঘটিত হয়েছে।' },
    { num: '৬', name: 'জমাদিউস সানি (Jumada al-Thani)', sig: 'সালাত ও ইবাদতের বসন্তকাল। রমজান মাস আসার ৩ মাস আগের মাস।' },
    { num: '৭', name: 'রজব (Rajab)', sig: 'আল্লাহর মাস ও মিরাজের মাস। সম্মানিত ৪টি পবিত্রতম মাসের অন্যতম একটি।' },
    { num: '৮', name: 'শাবান (Shaban)', sig: 'রমজানের প্রস্তুতি ও ইবাদতের মাস। এই মাসের ১৫ তারিখে শবে বরাত পালিত হয়।' },
    { num: '৯', name: 'রমজান (Ramadan)', sig: 'মহিমান্বিত সিয়াম পালন, তারাবীহ আদায় ও মহাগ্রন্থ পবিত্র আল-কুরআন নাজিলের পবিত্রতম মাস।' },
    { num: '১০', name: 'শাওয়াল (Shawwal)', sig: 'পবিত্র ঈদুল ফিতর ও নফল ৬ রোজার মাস। রমজানের পরে আনন্দের মাস।' },
    { num: '১১', name: 'জিলকদ (Dhu al-Qadah)', sig: 'যুদ্ধের জন্য নিষিদ্ধ ও অত্যন্ত সম্মানিত চার পবিত্রতম মাসের একটি।' },
    { num: '১২', name: 'জিলহজ্জ (Dhu al-Hijjah)', sig: 'পবিত্র হজ্জ সম্পাদন, আরাফার দিন ও ত্যাগের মহিমায় উজ্জ্বল ঈদুল আজহার মাস।' },
  ];

  // Historical dates list
  const historicalDates = [
    { date: '১৭ রমজান (২ হিজরি)', title: 'বদর যুদ্ধ', desc: 'ইসলামের ইতিহাসে প্রথম ও অত্যন্ত তাৎপর্যপূর্ণ যুদ্ধ, যেখানে মুসলমানরা আল্লাহর সাহায্যে কোরাইশদের পরাস্ত করে ঐতিহাসিক বিজয় লাভ করে।' },
    { date: '২০ রমজান (৮ হিজরি)', title: 'মক্কা বিজয়', desc: 'রাসূলুল্লাহ ﷺ-এর নেতৃত্বে রক্তপাতহীন উপায়ে পবিত্র মক্কা শরিফ কাফেরদের হাত থেকে মুক্ত হয় এবং তাওহীদ প্রতিষ্ঠিত হয়।' },
    { date: '১০ মহররম (৬১ হিজরি)', title: 'কারবালার ট্র্যাজেডি', desc: 'রাসূলুল্লাহ ﷺ-এর প্রিয় দৌহিত্র হযরত ইমাম হোসাইন (রা.) সত্য ও ন্যায়ের পক্ষে লড়তে গিয়ে সপরিবারে কারবালার প্রান্তরে শাহাদাত বরণ করেন।' },
    { date: '২৭ রজব', title: 'পবিত্র লাইলাতুল মেরাজ', desc: 'প্রিয় নবী হযরত মুহাম্মদ ﷺ সশরীরে আরশে আজিমে আরোহণ করে আল্লাহ তাআলার সাথে দিদার লাভ করেন এবং উম্মতের জন্য ৫ ওয়াক্ত সালাত উপহার আনেন।' }
  ];

  const specialDaysInThisMonth = calendarDays.filter(day => day.isSpecial);

  return (
    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 z-30 flex flex-col overflow-hidden" id="islamic-calendar-overlay">
      {/* Top Header Nav */}
      <header className="px-5 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between shrink-0">
        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          id="calendar-back-btn"
        >
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          📅 ইসলামিক ক্যালেন্ডার ও দিবস
        </h2>
        <div className="w-9 h-9"></div> {/* spacer */}
      </header>

      {/* Tab Selectors */}
      <div className="px-5 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/60 flex shrink-0 gap-2">
        <button
          onClick={() => setActiveTab('calendar')}
          className={`flex-1 py-2.5 rounded-xl text-center text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'calendar'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
              : 'bg-slate-50 dark:bg-slate-950 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <Calendar size={14} />
          হিজরি ক্যালেন্ডার
        </button>
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-2.5 rounded-xl text-center text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
            activeTab === 'info'
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/10'
              : 'bg-slate-50 dark:bg-slate-950 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <BookOpen size={14} />
          ইসলামিক নির্দেশিকা ও তথ্য
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6 pb-24">
        
        <AnimatePresence mode="wait">
          {activeTab === 'calendar' ? (
            <motion.div
              key="calendar-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              {/* Month Navigation Control Header */}
              <div className="flex items-center justify-between bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-100 dark:border-slate-800 shadow-xs">
                <button
                  onClick={handlePrevMonth}
                  className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  <ChevronLeft size={18} />
                </button>
                
                <button
                  onClick={handleCurrentMonth}
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline cursor-pointer"
                  title="চলতি মাস"
                >
                  আজকে ফিরে যান
                </button>

                <button
                  onClick={handleNextMonth}
                  className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Current Month Banner */}
              <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-5 rounded-3xl border border-emerald-500/10 shadow relative overflow-hidden">
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10 pointer-events-none select-none animate-slow-spin">
                  <Calendar size={120} />
                </div>
                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] bg-emerald-600/50 text-emerald-100 font-bold uppercase px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                    নির্বাচিত মাস
                  </span>
                  <h3 className="text-base font-extrabold text-gold-300">{monthNameGregorian}</h3>
                  <p className="text-xs font-semibold text-emerald-100">{monthNameHijri}</p>
                </div>
              </div>

              {/* Hijri Moon Sighting Adjustment Offset control */}
              {onHijriOffsetChange && (
                <div className="bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-left w-full sm:w-auto">
                    <h5 className="text-xs font-black text-emerald-800 dark:text-emerald-400">চন্দ্রালোক (চাঁদ দেখা) সমন্বয়</h5>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">আঞ্চলিক চাঁদ দেখার পার্থক্যের জন্য হিজরি তারিখ পরিবর্তন করুন।</p>
                  </div>
                  <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200/50 dark:border-slate-800 gap-1 shrink-0">
                    {[-1, 0, 1].map((val) => (
                      <button
                        key={val}
                        onClick={() => onHijriOffsetChange(val)}
                        className={`px-3 py-1.5 text-[10px] font-black rounded-lg transition-all cursor-pointer ${
                          hijriOffset === val
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
                        }`}
                      >
                        {val === 0 ? 'স্বাভাবিক (0)' : val > 0 ? `+${toBengaliNumber(val)} দিন` : `-${toBengaliNumber(Math.abs(val))} দিন`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Calendar Grid card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
                
                {/* Weekday Labels */}
                <div className="grid grid-cols-7 gap-1 text-center border-b border-slate-50 dark:border-slate-800/50 pb-2.5 text-[10px] font-extrabold text-slate-400">
                  <span>রবি</span>
                  <span>সোম</span>
                  <span>মঙ্গল</span>
                  <span>বুধ</span>
                  <span>বৃহ</span>
                  <span className="text-emerald-600 dark:text-emerald-400">শুক্র</span>
                  <span>শনি</span>
                </div>

                {/* Grid Cells */}
                <div className="grid grid-cols-7 gap-1.5">
                  {gridCells.map((cell, idx) => {
                    if (cell === null) {
                      return <div key={`blank-${idx}`} className="h-12"></div>;
                    }

                    return (
                      <div
                        key={`day-${cell.gDay}`}
                        className={`h-12 rounded-xl flex flex-col items-center justify-center relative border transition-all ${
                          cell.isToday
                            ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm font-bold scale-105 z-10'
                            : cell.isSpecial
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-400 font-bold'
                            : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                        title={cell.specialEvent}
                      >
                        {/* Gregorian English Date */}
                        <span className="text-xs font-black font-mono">
                          {toBengaliNumber(cell.gDay)}
                        </span>
                        
                        {/* Hijri Lunar Date */}
                        <span className={`text-[8px] font-bold block ${
                          cell.isToday ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                        }`}>
                          {toBengaliNumber(cell.hDay)}
                        </span>

                        {/* Special Indicator Dot */}
                        {cell.isSpecial && (
                          <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Selected Month Special Occasions */}
              {specialDaysInThisMonth.length > 0 && (
                <div className="bg-amber-500/5 dark:bg-amber-950/15 border border-amber-500/10 rounded-3xl p-5 space-y-3">
                  <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                    <Sparkles size={14} />
                    <h4 className="text-xs font-extrabold">এই মাসের বিশেষ ইবাদত ও দিবসসমূহ</h4>
                  </div>

                  <div className="space-y-2 text-xs">
                    {specialDaysInThisMonth.map((day) => (
                      <div key={day.gDay} className="flex justify-between border-b border-amber-500/5 last:border-none pb-1.5 last:pb-0 font-semibold text-slate-600 dark:text-slate-300">
                        <span>{toBengaliNumber(day.gDay)} {bengaliMonths[month]} ({toBengaliNumber(day.hDay)} {day.hMonthName}):</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">{day.specialEvent}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 2026 Holy Days Master List */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
                <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                  <span className="w-1.5 h-3 bg-emerald-600 rounded-full"></span>
                  প্রধান প্রধান ইসলামিক দিনসমূহ (২০২৬)
                </h4>

                <div className="space-y-2 divide-y divide-slate-100 dark:divide-slate-800/50">
                  {holyDays2026.map((day, index) => (
                    <div key={index} className="flex justify-between items-center text-xs py-2 first:pt-0">
                      <div>
                        <span className="font-extrabold text-slate-700 dark:text-slate-200 block">{day.name}</span>
                        <span className="text-[10px] text-slate-400 font-bold">চন্দ্র হিজরি: {day.hijri}</span>
                      </div>
                      <span className="text-[10px] px-3 py-1 bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 font-bold rounded-lg border border-slate-100 dark:border-slate-850">
                        {day.gregorian}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="info-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6 animate-fade-in"
            >
              
              {/* Dynamic Live Dates Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-3">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-black px-2.5 py-0.5 rounded-full">
                  আজকের তারিখ
                </span>
                <div className="grid grid-cols-2 gap-3 divide-x divide-slate-100 dark:divide-slate-850">
                  <div className="space-y-0.5 text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">চন্দ্র হিজরি তারিখ</p>
                    <h4 className="text-sm font-black text-emerald-800 dark:text-emerald-400">
                      {getBengaliHijriDate(today, hijriOffset)}
                    </h4>
                  </div>
                  <div className="space-y-0.5 text-center pl-3">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">গ্রিগোরিয়ান তারিখ</p>
                    <h4 className="text-sm font-black text-slate-700 dark:text-slate-300">
                      {getBengaliDate(today)}
                    </h4>
                  </div>
                </div>
              </div>

              {/* 1. Ramadan Information Card */}
              <div className="bg-gradient-to-br from-emerald-800/5 to-emerald-900/15 border border-emerald-500/10 rounded-3xl p-5 space-y-3" id="ramadan-info-block">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
                  <Moon size={16} />
                  <h4 className="text-sm font-extrabold">পবিত্র রমজান মাস (Ramadan Guide)</h4>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold space-y-2">
                  <p>
                    রমজান হিজরি বর্ষপঞ্জির ৯ম এবং সবচেয়ে সম্মানিত মাস। এই মাসে মহাগ্রন্থ পবিত্র কুরআন লওহে মাহফুজ থেকে প্রথম আসমানে নাজিল করা হয়।
                  </p>
                  <p className="bg-white/50 dark:bg-slate-950/30 p-2.5 rounded-xl border border-emerald-500/5">
                    <strong>রোজা পালন (সিয়াম):</strong> সুস্থ, বালেগ সকল মুসলমানের জন্য এক মাস রোজা রাখা ইসলামের অন্যতম প্রধান ফরজ বিধান। সুবহে সাদিক থেকে সূর্যাস্ত পর্যন্ত যাবতীয় আহার ও ইন্দ্রিয় তৃপ্তি থেকে বিরত থাকাকে সিয়াম বলে।
                  </p>
                </div>
              </div>

              {/* 2. Laylatul Qadr Information */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-amber-500">
                  <Sparkles size={16} className="animate-pulse" />
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">লাইলাতুল কদর (Lailatul Qadr)</h4>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold space-y-2">
                  <p>
                    শবে কদর বা মহিমান্বিত রজনী রমজান মাসের শেষ দশকের বেজোড় রাতগুলোর (২১, ২৩, ২৫, ২৭ ও ২৯) মধ্যে লুকিয়ে রয়েছে। বিশেষ করে ২৭ রমজানের রাতকে সর্বাধিক গুরুত্ব দেওয়া হয়।
                  </p>
                  <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-850/80">
                    <span className="text-[10px] text-amber-500 font-extrabold block">কুরআন শরিফের বর্ণনা:</span>
                    "লাইলাতুল কদর হাজার মাসের চেয়েও উত্তম ও কল্যাণময়।" এই রাতে ফেরেশতারা আল্লাহর নির্দেশে শান্তি ও রহমত নিয়ে জমিনে অবতরণ করেন।
                  </div>
                </div>
              </div>

              {/* 3. Eid-ul-Fitr & Eid-ul-Adha Information */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-emerald-600">
                  <Award size={16} />
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">পবিত্র ঈদ উৎসব (Eid Information)</h4>
                </div>
                <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-300 font-semibold leading-relaxed">
                  <div className="p-3 bg-emerald-500/5 dark:bg-emerald-990/10 rounded-2xl border border-emerald-500/10">
                    <p className="font-extrabold text-emerald-800 dark:text-emerald-400">১. ঈদুল ফিতর (১ শাওয়াল):</p>
                    <p className="mt-1 text-[11px]">
                      এক মাস সিয়াম সাধনা ও আল্লাহ তাআলার ইবাদতের পর আনন্দের দিন। এদিন সকালে ঈদগাহে যাওয়ার আগে সাদাকাতুল ফিতর (ফিতরা) আদায় করা ওয়াজিব এবং সালাতের পূর্বে মিষ্টিমুখ করা সুন্নত।
                    </p>
                  </div>
                  <div className="p-3 bg-amber-500/5 dark:bg-amber-990/10 rounded-2xl border border-amber-500/10">
                    <p className="font-extrabold text-amber-700 dark:text-amber-400">২. ঈদুল আজহা (১০ জিলহজ্জ):</p>
                    <p className="mt-1 text-[11px]">
                      ত্যাগের মহিমায় পশু কোরবানির উৎসব। হযরত ইব্রাহীম (আ.) ও হযরত ইসমাইল (আ.)-এর ঐতিহাসিক আনুগত্যের স্মরণে এই কোরবানি করা হয়। জিলহজ্জের ৯ তারিখ ফজর থেকে ১৩ তারিখ আসর পর্যন্ত তাকবীরে তাশরীক পাঠ করা ওয়াজিব।
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Ashura Information */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-red-500">
                  <Flame size={16} />
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">পবিত্র আশুরা (Ashura Guide)</h4>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold space-y-2">
                  <p>
                    হিজরি মহররম মাসের ১০ তারিখকে ‘আশুরা’ বলা হয়। এটি অত্যন্ত বরকতপূর্ণ দিন। এই দিনে হযরত মুসা (আ.) এবং বনী ইসরাইল নদী পার হয়ে ফেরাউনের অত্যাচার থেকে রক্ষা পান এবং ফেরাউন সসৈন্যে লোহিত সাগরে ডুবে মারা যায়।
                  </p>
                  <p className="bg-slate-50 dark:bg-slate-950 p-2.5 rounded-xl border border-slate-100 dark:border-slate-850/80">
                    <strong>আশুরার সুন্নাহ রোজা:</strong> আশুরার দিন রোজা রাখা একটি গুরুত্বপূর্ণ সুন্নত আমল। ইহুদিদের সাথে সাদৃশ্য এড়াতে ৯ ও ১০ মহররম অথবা ১০ ও ১১ মহররম মিলিয়ে ২টি রোজা রাখা সুন্নত।
                  </p>
                </div>
              </div>

              {/* 5. Islamic Historical Dates & Battles */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
                <h4 className="text-sm font-extrabold text-slate-850 dark:text-slate-200 flex items-center gap-2">
                  <History size={16} className="text-indigo-500" />
                  ঐতিহাসিক ইসলামিক তারিখসমূহ
                </h4>

                <div className="space-y-3 divide-y divide-slate-100 dark:divide-slate-800/60">
                  {historicalDates.map((hist, idx) => (
                    <div key={idx} className="pt-3 first:pt-0 space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] font-black text-indigo-600 dark:text-indigo-400">{hist.title}</span>
                        <span className="text-[9px] bg-indigo-500/10 text-indigo-600 font-bold px-2 py-0.5 rounded-md">{hist.date}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                        {hist.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Hijri 12 Months full list */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
                <h4 className="text-sm font-extrabold text-slate-850 dark:text-slate-200 flex items-center gap-2">
                  <Calendar size={16} className="text-emerald-600" />
                  হিজরি ১২টি মাসের তালিকা ও গুরুত্ব
                </h4>

                <div className="grid grid-cols-1 gap-2.5">
                  {hijriMonthsList.map((month) => (
                    <div
                      key={month.num}
                      className="p-3 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-850/60 flex items-start gap-2.5"
                    >
                      <span className="w-6 h-6 rounded-lg bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {toBengaliNumber(month.num)}
                      </span>
                      <div className="space-y-0.5">
                        <h5 className="text-xs font-black text-slate-800 dark:text-slate-200">
                          {month.name}
                        </h5>
                        <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium leading-relaxed">
                          {month.sig}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
