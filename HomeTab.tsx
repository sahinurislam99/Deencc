/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  BookOpen, 
  Sparkles, 
  Compass, 
  Bookmark, 
  Copy, 
  Shuffle, 
  ArrowRight,
  HeartHandshake,
  MapPin,
  Star,
  ChevronDown,
  ListPlus,
  BookMarked,
  Bell
} from 'lucide-react';
import { HADITHS, DUAS } from '../data/islamicData';
import { UserLocation } from '../data/indiaLocationData';
import { 
  toBengaliNumber, 
  getBengaliDate, 
  getBengaliHijriDate, 
  getHijriDateParts,
  getIslamicGreeting, 
  getNextPrayerCountdown,
  formatTime12h
} from '../lib/islamicUtils';

const monthNamesEng: { [key: string]: string } = {
  'মহররম': 'Muharram',
  'সফর': 'Safar',
  'রবিউল আউয়াল': 'Rabi al-Awwal',
  'রবিউস সানি': 'Rabi al-Thani',
  'জমাদিউল আউয়াল': 'Jumada al-Awwal',
  'জমাদিউস সানি': 'Jumada al-Thani',
  'রজব': 'Rajab',
  'শাবান': 'Shaban',
  'রমজান': 'Ramadan',
  'শাওয়াল': 'Shawwal',
  'জিলকদ': 'Dhu al-Qadah',
  'জিলহজ্জ': 'Dhu al-Hijjah'
};

interface HomeTabProps {
  onNavigate: (tab: string, subSection?: string) => void;
  prayerTimes: { [key: string]: string };
  userLocation: UserLocation;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  favorites: UserLocation[];
  onSelectLocation: (loc: UserLocation) => void;
  hijriOffset: number;
}

export default function HomeTab({ 
  onNavigate, 
  prayerTimes, 
  userLocation,
  isFavorite,
  onToggleFavorite,
  favorites,
  onSelectLocation,
  hijriOffset
}: HomeTabProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hadithIndex, setHadithIndex] = useState(0);
  const [duaIndex, setDuaIndex] = useState(0);
  const [copiedHadith, setCopiedHadith] = useState(false);
  const [copiedDua, setCopiedDua] = useState(false);
  const [showFavoriteDropdown, setShowFavoriteDropdown] = useState(false);

  // Tick current time and date
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);
    
    // Pick a random Hadith and Dua on first load
    setHadithIndex(Math.floor(Math.random() * HADITHS.length));
    setDuaIndex(Math.floor(Math.random() * DUAS.length));
    
    return () => clearInterval(timer);
  }, []);

  const activeHadith = HADITHS[hadithIndex];
  const activeDua = DUAS[duaIndex];
  const hijriParts = getHijriDateParts(currentDate, hijriOffset);

  // Next prayer details
  const countdown = getNextPrayerCountdown(currentDate, prayerTimes);
  const greeting = getIslamicGreeting(currentDate.getHours());

  const handleShuffleHadith = () => {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * HADITHS.length);
    } while (nextIdx === hadithIndex && HADITHS.length > 1);
    setHadithIndex(nextIdx);
    setCopiedHadith(false);
  };

  const handleShuffleDua = () => {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * DUAS.length);
    } while (nextIdx === duaIndex && DUAS.length > 1);
    setDuaIndex(nextIdx);
    setCopiedDua(false);
  };

  const handleCopyHadith = () => {
    const text = `হাদিস: ${activeHadith.textBangla}\nবর্ণনাকারী: ${activeHadith.narrator}\nউৎস: ${activeHadith.source} - দেওনিক্স অ্যাপ`;
    navigator.clipboard.writeText(text);
    setCopiedHadith(true);
    setTimeout(() => setCopiedHadith(false), 2000);
  };

  const handleCopyDua = () => {
    const text = `দুআ: ${activeDua.title}\nআরবি: ${activeDua.arabic}\nউচ্চারণ: ${activeDua.pronunciation}\nঅর্থ: ${activeDua.meaning}\nউৎস: ${activeDua.source || ''} - দেওনিক্স অ্যাপ`;
    navigator.clipboard.writeText(text);
    setCopiedDua(true);
    setTimeout(() => setCopiedDua(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  const quickActions = [
    { label: 'নামাজের সময়', icon: Clock, color: 'from-emerald-500 to-teal-600', action: () => onNavigate('prayer') },
    { label: 'আল-কুরআন', icon: BookOpen, color: 'from-indigo-500 to-violet-600', action: () => onNavigate('quran') },
    { label: 'প্রয়োজনীয় দুআ', icon: HeartHandshake, color: 'from-amber-500 to-orange-600', action: () => onNavigate('duas') },
    { label: 'ডিজিটাল তসবীহ', icon: Bookmark, color: 'from-rose-500 to-rose-750', action: () => onNavigate('more', 'tasbih') },
    { label: 'জিকির ট্র্যাকার', icon: ListPlus, color: 'from-teal-500 to-emerald-700', action: () => onNavigate('more', 'zikir_tracker') },
    { label: 'আজকের হাদিস', icon: BookMarked, color: 'from-blue-500 to-indigo-600', action: () => onNavigate('hadith') },
    { label: 'ঘোষণা ও আপডেট', icon: Bell, color: 'from-purple-500 to-violet-700', action: () => onNavigate('updates') },
  ];

  // Map prayers for schedule
  const prayerScheduleItems = [
    { key: 'fajr', label: 'Fajr', banglaLabel: 'ফজর' },
    { key: 'sunrise', label: 'Sunrise', banglaLabel: 'সূর্যোদয়' },
    { key: 'dhuhr', label: 'Dhuhr', banglaLabel: 'যোহর' },
    { key: 'asr', label: 'Asr', banglaLabel: 'আসর' },
    { key: 'maghrib', label: 'Maghrib', banglaLabel: 'মাগরিব' },
    { key: 'isha', label: 'Isha', banglaLabel: 'এশা' },
  ];

  return (
    <motion.div 
      className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      id="home-tab-container"
    >
      {/* Top Welcome Header Card */}
      <motion.div 
        variants={itemVariants}
        className="relative bg-gradient-to-br from-emerald-850 via-emerald-950 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-gold-500/20 overflow-hidden"
        id="home-welcome-card"
      >
        <div className="absolute right-[-40px] top-[-30px] opacity-10 text-gold-400 select-none animate-slow-spin">
          <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50 0 L61 39 L100 50 L61 61 L50 100 L39 61 L0 50 L39 39 Z" />
            <path d="M50 15 L58 42 L85 50 L58 58 L50 85 L42 58 L15 50 L42 42 Z" opacity="0.7"/>
          </svg>
        </div>
        <div className="absolute left-4 bottom-[-10px] opacity-5 font-serif text-8xl select-none">
          🕌
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-gold-300 font-serif font-bold text-2xl tracking-wide block arabic-text text-right mr-1">
                {greeting.arabic}
              </span>
              <h2 className="text-xl font-bold tracking-tight">
                {greeting.bangla}, <span className="text-gold-300">Deenix</span>-এ স্বাগতম!
              </h2>
              <p className="text-xs text-emerald-200/90 font-medium">
                {greeting.subtext}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-emerald-800/40 flex justify-between items-center text-xs">
            <div className="flex items-center gap-1.5 text-emerald-100">
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"></span>
              <span>{getBengaliDate(currentDate)}</span>
            </div>
            <div className="text-gold-300 font-medium font-serif">
              🌙 {getBengaliHijriDate(currentDate, hijriOffset)}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Centerpiece: Beautiful Home Screen Prayer Card (Green, White & Gold theme) */}
      <motion.div 
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-3xl shadow-lg border border-slate-150 dark:border-slate-800 overflow-hidden relative"
        id="home-prayer-centerpiece-card"
      >
        {/* Banner with Location Selection */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white p-5 flex flex-col gap-3 relative border-b border-gold-500/20">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-2.5 max-w-[80%]">
              <div className="p-2 bg-emerald-500/15 rounded-xl text-gold-300 border border-gold-500/20 mt-0.5 shrink-0">
                <MapPin size={16} className="animate-bounce" />
              </div>
              <div className="space-y-0.5">
                <span className="text-[9px] text-emerald-200 uppercase tracking-widest font-bold">বর্তমান অবস্থান</span>
                <h3 className="text-sm font-extrabold text-white leading-tight">
                  {userLocation.area}, {userLocation.district}
                </h3>
                <p className="text-[10px] text-emerald-100 font-semibold truncate">
                  {userLocation.state}, {userLocation.country}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Star/Favorite Toggle button */}
              <button
                onClick={onToggleFavorite}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isFavorite 
                    ? 'bg-gold-500 text-slate-950 border-gold-400 shadow-md' 
                    : 'bg-emerald-500/10 text-emerald-200 border-emerald-500/20 hover:bg-emerald-500/20'
                }`}
                title={isFavorite ? 'প্রিয় তালিকা থেকে বাদ দিন' : 'প্রিয় তালিকায় যোগ করুন'}
              >
                <Star size={14} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>

              {/* Favorites Switcher Dropdown button */}
              {favorites.length > 0 && (
                <div className="relative">
                  <button
                    onClick={() => setShowFavoriteDropdown(!showFavoriteDropdown)}
                    className="p-2 rounded-xl bg-emerald-500/10 text-emerald-200 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all cursor-pointer"
                    title="প্রিয় অবস্থানসমূহ"
                  >
                    <ChevronDown size={14} />
                  </button>
                  
                  <AnimatePresence>
                    {showFavoriteDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute right-0 mt-2 z-30 w-56 bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-2xl shadow-xl overflow-hidden py-1 text-left"
                      >
                        <span className="text-[9px] px-3 py-1.5 text-slate-500 font-bold uppercase block border-b border-slate-900">প্রিয় অবস্থানসমূহ</span>
                        <div className="max-h-40 overflow-y-auto">
                          {favorites.map((fav, index) => (
                            <button
                              key={index}
                              onClick={() => {
                                onSelectLocation(fav);
                                setShowFavoriteDropdown(false);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs font-semibold hover:bg-emerald-950/40 text-slate-300 hover:text-white transition-colors flex items-center gap-2 ${
                                fav.area === userLocation.area && fav.district === userLocation.district ? 'text-gold-400 font-extrabold bg-emerald-950/20' : ''
                              }`}
                            >
                              <MapPin size={12} className="text-gold-500 shrink-0" />
                              <div className="truncate">
                                <p className="leading-tight font-bold">{fav.area}</p>
                                <p className="text-[9px] text-slate-500 truncate">{fav.district}, {fav.state}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Next Prayer Countdown Widget */}
        <div className="p-5 bg-gradient-to-b from-slate-50/50 to-white dark:from-slate-900/30 dark:to-slate-900 border-b border-slate-100 dark:border-slate-800 flex flex-col items-center text-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-gold-500/10 border border-gold-500/20 text-gold-700 dark:text-gold-400 rounded-full">
            <Clock size={12} className="animate-spin-slow" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest">পরবর্তী সালাতের তাগিদ</span>
          </div>

          <div className="space-y-1">
            <h4 className="text-xl font-extrabold text-emerald-800 dark:text-emerald-300">
              {countdown.banglaName} <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 block sm:inline mt-1 sm:mt-0 sm:ml-2">({formatTime12h(countdown.timeString)})</span>
            </h4>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">শুরু হতে বাকি আছে</p>
          </div>

          <div className="flex items-center justify-center gap-3 py-1.5 px-6 rounded-2xl bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/10">
            <div className="text-center">
              <span className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-400 font-mono tracking-tight">
                {toBengaliNumber(countdown.hours.toString().padStart(2, '0'))}
              </span>
              <span className="text-[9px] block font-bold text-slate-400 dark:text-slate-500">ঘণ্টা</span>
            </div>
            <span className="text-lg font-bold text-slate-300 dark:text-slate-700 animate-pulse">:</span>
            <div className="text-center">
              <span className="text-2xl font-extrabold text-emerald-800 dark:text-emerald-400 font-mono tracking-tight">
                {toBengaliNumber(countdown.minutes.toString().padStart(2, '0'))}
              </span>
              <span className="text-[9px] block font-bold text-slate-400 dark:text-slate-500">মিনিট</span>
            </div>
            <span className="text-lg font-bold text-slate-300 dark:text-slate-700 animate-pulse">:</span>
            <div className="text-center">
              <span className="text-2xl font-extrabold text-gold-600 dark:text-gold-400 font-mono tracking-tight w-[32px] inline-block">
                {toBengaliNumber(countdown.seconds.toString().padStart(2, '0'))}
              </span>
              <span className="text-[9px] block font-bold text-slate-400 dark:text-slate-500">সেকেন্ড</span>
            </div>
          </div>
        </div>

        {/* Today's Full Prayer Schedule Panel */}
        <div className="p-5 space-y-3.5 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-1.5 px-1">
            <span className="w-1.5 h-3 bg-emerald-600 rounded-full"></span>
            <h4 className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider">আজকের নামাজের সময়সূচি (Schedule)</h4>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {prayerScheduleItems.map((item) => {
              const timeString = prayerTimes[item.key];
              const isNext = countdown.name === item.label;

              return (
                <div
                  key={item.key}
                  className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                    isNext
                      ? 'bg-gradient-to-br from-emerald-50/60 to-gold-500/5 dark:from-emerald-950/30 dark:to-gold-950/10 border-gold-500/30 shadow-xs'
                      : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${isNext ? 'bg-gold-500 animate-ping' : 'bg-slate-300 dark:bg-slate-700'}`}></span>
                    <div>
                      <p className={`text-xs font-bold leading-tight ${isNext ? 'text-emerald-800 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`}>
                        {item.banglaLabel}
                      </p>
                      <p className="text-[8px] text-slate-400 dark:text-slate-500 font-medium font-sans uppercase">
                        {item.label}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-mono font-bold text-right shrink-0 ${isNext ? 'text-gold-600 dark:text-gold-400' : 'text-slate-600 dark:text-slate-400'}`}>
                    {formatTime12h(timeString)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>



      {/* Grid Quick Actions */}
      <motion.div variants={itemVariants} className="space-y-3" id="home-quick-actions">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 px-1 flex items-center gap-1.5">
          <span className="w-1.5 h-3 bg-emerald-600 rounded-full"></span>
          কুইক অ্যাক্সেস ফিচারসমূহ
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {quickActions.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <button
                key={idx}
                onClick={item.action}
                className="group flex items-center gap-3 bg-white dark:bg-slate-900 p-3.5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border border-slate-100 dark:border-slate-800/80 hover:border-emerald-500/30 text-left cursor-pointer active:scale-95"
              >
                <div className={`p-2.5 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-sm shadow-emerald-900/10 transition-transform group-hover:scale-110`}>
                  <IconComponent size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                    {item.label}
                  </p>
                  <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                    ওপেন করুন <ArrowRight size={8} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Daily Hadith Module */}
      <motion.div 
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 space-y-4 relative"
        id="home-hadith-module"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-1 h-3.5 bg-emerald-600 rounded-full"></span>
            <h4 className="text-xs font-extrabold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider">আজকের হাদিস</h4>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={handleCopyHadith}
              className="p-1.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="কপি করুন"
            >
              {copiedHadith ? <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">কপি হয়েছে</span> : <Copy size={14} />}
            </button>
            <button 
              onClick={handleShuffleHadith}
              className="p-1.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="নতুন হাদিস"
            >
              <Shuffle size={14} className="hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>
        </div>

        <div className="space-y-3 bg-slate-50/50 dark:bg-slate-950/30 p-4 rounded-2xl border border-slate-100/50 dark:border-slate-800/50">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-relaxed font-sans italic">
            {activeHadith.textBangla}
          </p>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[10px]">
            <span className="text-emerald-700 dark:text-emerald-400 font-bold">
              👤 {activeHadith.narrator}
            </span>
            <span className="text-slate-400 font-medium">
              📖 {activeHadith.source}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Daily Dua Module */}
      <motion.div 
        variants={itemVariants}
        className="bg-white dark:bg-slate-900 rounded-3xl p-5 shadow-sm border border-slate-100 dark:border-slate-800/80 space-y-4 relative"
        id="home-dua-module"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-1 h-3.5 bg-amber-500 rounded-full"></span>
            <h4 className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">গুরুত্বপূর্ণ দুআ</h4>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={handleCopyDua}
              className="p-1.5 text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="কপি করুন"
            >
              {copiedDua ? <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold">কপি হয়েছে</span> : <Copy size={14} />}
            </button>
            <button 
              onClick={handleShuffleDua}
              className="p-1.5 text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              title="নতুন দুআ"
            >
              <Shuffle size={14} className="hover:rotate-180 transition-transform duration-300" />
            </button>
          </div>
        </div>

        <div className="space-y-3 bg-amber-50/10 dark:bg-amber-950/10 p-4 rounded-2xl border border-amber-500/10">
          <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
            ✨ {activeDua.title} <span className="text-[9px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium">{activeDua.categoryBangla}</span>
          </h5>
          <p className="text-base text-right arabic-text text-emerald-800 dark:text-emerald-300 font-serif font-bold py-1">
            {activeDua.arabic}
          </p>
          <div className="space-y-1 text-xs">
            <p className="font-semibold text-slate-500 dark:text-slate-400">
              <span className="text-slate-400 font-medium text-[10px] block">উচ্চারণ:</span>
              {activeDua.pronunciation}
            </p>
            <p className="font-semibold text-slate-600 dark:text-slate-300">
              <span className="text-slate-400 font-medium text-[10px] block">অর্থ:</span>
              {activeDua.meaning}
            </p>
          </div>
          {activeDua.source && (
            <p className="text-[9px] text-right text-slate-400 font-medium pt-1 border-t border-slate-100 dark:border-slate-800/80">
              উৎস: {activeDua.source}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
