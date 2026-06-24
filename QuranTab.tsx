/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Square, 
  Bookmark, 
  Maximize2, 
  Minimize2, 
  Moon, 
  Sun, 
  ZoomIn, 
  ZoomOut, 
  Heart, 
  List, 
  Sliders, 
  Compass, 
  Undo2, 
  BookMarked,
  Sparkles,
  BookOpenCheck
} from 'lucide-react';

import { QURAN_SURAHS, QURAN_JUZS, SurahMetadata, JuzMetadata, getAudioUrl } from '../data/quranMetadata';
import { 
  fetchSurahVerses, 
  Verse, 
  getBookmarks, 
  toggleBookmark, 
  isBookmarked, 
  getFavoriteSurahIds, 
  toggleFavoriteSurah, 
  getRecentSurahs, 
  addRecentSurah, 
  getLastReadPosition, 
  saveLastReadPosition, 
  getDailyVerse,
  splitVersesIntoPages
} from '../lib/quranService';
import { GlobalAudioEngine } from '../types';
import { toBengaliNumber } from '../lib/islamicUtils';

interface QuranTabProps {
  audioEngine: GlobalAudioEngine;
}

export default function QuranTab({ audioEngine }: QuranTabProps) {
  // Views: 'home' | 'reader'
  const [view, setView] = useState<'home' | 'reader'>('home');
  const [activeTab, setActiveTab] = useState<'surahs' | 'juzs' | 'bookmarks'>('surahs');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Reader State
  const [selectedSurah, setSelectedSurah] = useState<SurahMetadata | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loadingVerses, setLoadingVerses] = useState(false);
  const [readerMode, setReaderMode] = useState<'flipbook' | 'list'>('flipbook');
  const [nightMode, setNightMode] = useState(false);
  const [fontSize, setFontSize] = useState(18); // Arabic font size in px
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Flipbook state
  const [pages, setPages] = useState<Verse[][]>([]);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  
  // Bookmark and favorites lists
  const [bookmarks, setBookmarks] = useState(getBookmarks());
  const [favorites, setFavorites] = useState(getFavoriteSurahIds());
  const [recents, setRecents] = useState(getRecentSurahs());
  const [lastRead, setLastRead] = useState(getLastReadPosition());

  const dailyVerse = getDailyVerse();

  // Load lists on view change
  useEffect(() => {
    setBookmarks(getBookmarks());
    setFavorites(getFavoriteSurahIds());
    setRecents(getRecentSurahs());
    setLastRead(getLastReadPosition());
  }, [view]);

  // Open a specific Surah
  const handleOpenSurah = async (surahNum: number, startVerseNum: number = 1, pageNum?: number) => {
    const surah = QURAN_SURAHS.find(s => s.number === surahNum);
    if (!surah) return;
    
    setSelectedSurah(surah);
    setLoadingVerses(true);
    setView('reader');
    addRecentSurah(surahNum);

    try {
      const fetched = await fetchSurahVerses(surahNum);
      setVerses(fetched);
      
      // Paginate for flipbook
      const paginated = splitVersesIntoPages(fetched, 4); // 4 verses per page for beautiful reading
      setPages(paginated);

      // Determine starting index
      if (pageNum !== undefined && pageNum < paginated.length) {
        setCurrentPageIndex(pageNum);
      } else if (startVerseNum > 1) {
        const pIdx = Math.floor((startVerseNum - 1) / 4);
        setCurrentPageIndex(pIdx >= paginated.length ? 0 : pIdx);
      } else {
        setCurrentPageIndex(0);
      }
    } catch (e) {
      console.error('Error opening surah', e);
    } finally {
      setLoadingVerses(false);
    }
  };

  // Turn flipbook page
  const handleNextPage = () => {
    if (currentPageIndex >= pages.length - 1 || isFlipping) return;
    setFlipDirection('next');
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPageIndex(prev => prev + 1);
      setIsFlipping(false);
      setFlipDirection(null);
      // Auto save last read position
      if (selectedSurah) {
        const verseNum = currentPageIndex * 4 + 1;
        saveLastReadPosition(selectedSurah.number, verseNum, currentPageIndex + 1);
      }
    }, 450); // duration of flip animation
  };

  const handlePrevPage = () => {
    if (currentPageIndex <= 0 || isFlipping) return;
    setFlipDirection('prev');
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPageIndex(prev => prev - 1);
      setIsFlipping(false);
      setFlipDirection(null);
      if (selectedSurah) {
        const verseNum = currentPageIndex * 4 + 1;
        saveLastReadPosition(selectedSurah.number, verseNum, currentPageIndex - 1);
      }
    }, 450);
  };

  // Quick jump Surah or Juz
  const handleJumpToSurah = (surahNum: number) => {
    handleOpenSurah(surahNum);
  };

  const handleJumpToJuz = (juzNum: number) => {
    const juz = QURAN_JUZS.find(j => j.number === juzNum);
    if (juz) {
      handleOpenSurah(juz.startSurah, juz.startVerse);
    }
  };

  // Toggle Bookmark for a specific verse
  const handleToggleBookmark = (vNum: number) => {
    if (!selectedSurah) return;
    toggleBookmark(selectedSurah.number, vNum, selectedSurah.nameBangla);
    setBookmarks(getBookmarks());
  };

  // Toggle Favorite
  const handleToggleFavorite = (surahNum: number) => {
    toggleFavoriteSurah(surahNum);
    setFavorites(getFavoriteSurahIds());
  };

  // Handle Play/Pause entire Surah audio
  const handlePlaySurahAudio = () => {
    if (!selectedSurah) return;
    const url = getAudioUrl(selectedSurah.number);
    const globalId = `quran_surah_${selectedSurah.number}`;
    
    if (audioEngine.trackId === globalId) {
      audioEngine.pauseTrack();
    } else {
      audioEngine.playTrack(
        globalId, 
        url, 
        `সূরা ${selectedSurah.nameBangla}`, 
        'সম্পূর্ণ তিলাওয়াত - কারি মিশারি রশিদ আল-আফাসি'
      );
    }
  };

  // Filter lists based on query
  const filteredSurahs = QURAN_SURAHS.filter(s => 
    s.number.toString().includes(searchQuery) ||
    s.nameEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.nameBangla.includes(searchQuery) ||
    s.nameArabic.includes(searchQuery)
  );

  const filteredJuzs = QURAN_JUZS.filter(j => 
    j.number.toString().includes(searchQuery) ||
    j.nameEnglish.toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.nameBangla.includes(searchQuery)
  );

  return (
    <div className={`flex flex-col min-h-screen ${nightMode && view === 'reader' ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100'}`} id="quran-tab-root">
      
      {/* 1. QURAN HOME SCREEN VIEW */}
      {view === 'home' && (
        <div className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-6 w-full overflow-y-auto" id="quran-home-view">
          
          {/* Header Card */}
          <div className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-slate-950 text-white rounded-3xl p-6 shadow-xl border border-gold-500/20 relative overflow-hidden">
            <div className="absolute right-[-20px] top-[-25px] opacity-10 text-gold-400 select-none pointer-events-none">
              <svg width="150" height="150" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 0 L100 50 L50 100 L0 50 Z" />
              </svg>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gold-500/10 border border-gold-400/20 flex items-center justify-center">
                <BookOpen className="text-gold-400" size={20} />
              </div>
              <div>
                <span className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-wider block">PREMIUM MODULE</span>
                <h2 className="text-xl font-black text-slate-100">আল-কুরআনুল কারীম</h2>
              </div>
            </div>
            <p className="text-xs text-emerald-100/70 mt-3 leading-relaxed font-medium">
              সহজ বাংলা উচ্চারণ ও অনুবাদসহ পবিত্র আল-কুরআনের সম্পূর্ণ ১১৪ সূরা ও ৩০ পারা পড়ার ও অডিও শোনার নির্ভরযোগ্য মাধ্যম।
            </p>
          </div>

          {/* Daily Verse Section */}
          <div className="bg-white dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-150/40 dark:border-slate-800/40 shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[10px] bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1">
                <Sparkles size={10} /> আজকের আয়াত
              </span>
              <span className="text-[9px] text-slate-400 font-bold">{dailyVerse.surah}</span>
            </div>
            <p className="text-right font-serif text-lg text-emerald-800 dark:text-emerald-400 font-semibold mb-2" dir="rtl">
              {dailyVerse.textArabic}
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-bold">
              "{dailyVerse.textBangla}"
            </p>
          </div>

          {/* Last Read & Continue reading banner */}
          {lastRead && (
            <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/5 dark:from-emerald-950/30 dark:to-teal-950/10 border border-emerald-500/20 dark:border-emerald-500/10 rounded-2xl p-4 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-extrabold block uppercase tracking-wider">পড়া অব্যাহত রাখুন</span>
                <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {lastRead.surahNameBangla}
                </h4>
                <p className="text-[10px] font-bold text-slate-400">
                  আয়াত নং {toBengaliNumber(lastRead.verseNumber)} {lastRead.pageNumber ? `• পৃষ্ঠা ${toBengaliNumber(lastRead.pageNumber)}` : ''}
                </p>
              </div>
              <button
                onClick={() => handleOpenSurah(lastRead.surahNumber, lastRead.verseNumber, lastRead.pageNumber ? lastRead.pageNumber - 1 : undefined)}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[10px] px-4 py-2 rounded-xl flex items-center gap-1 cursor-pointer transition-all shadow-md shadow-emerald-500/10"
              >
                পড়ুন <ChevronRight size={12} />
              </button>
            </div>
          )}

          {/* Tabs for Surah / Juz / Bookmarks */}
          <div className="flex bg-slate-100 dark:bg-slate-900/80 p-1 rounded-2xl gap-1">
            {[
              { id: 'surahs', label: '১১৪ সূরা' },
              { id: 'juzs', label: '৩০ পারা' },
              { id: 'bookmarks', label: 'বুকমার্ক' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTab(t.id as any);
                  setSearchQuery('');
                }}
                className={`flex-1 text-center py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === t.id 
                    ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm font-black' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-150'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          {activeTab !== 'bookmarks' && (
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input
                type="text"
                placeholder={activeTab === 'surahs' ? "সূরা সার্চ করুন (উদা. ফাতিহা, 112)..." : "পারা সার্চ করুন (উদা. তাবারক, 30)..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl py-3 pl-10 pr-4 text-xs font-bold placeholder-slate-400 focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-400 transition-all text-slate-800 dark:text-slate-100"
              />
            </div>
          )}

          {/* TAB CONTENT: 114 SURAHS LIST */}
          {activeTab === 'surahs' && (
            <div className="space-y-2" id="surahs-list">
              {/* Recently Opened Section */}
              {recents.length > 0 && searchQuery === '' && (
                <div className="space-y-2 mb-4">
                  <span className="text-[10px] text-slate-400 font-extrabold block">সম্প্রতি পড়া সূরাসমূহ:</span>
                  <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                    {recents.map(rId => {
                      const meta = QURAN_SURAHS.find(s => s.number === rId);
                      if (!meta) return null;
                      return (
                        <button
                          key={rId}
                          onClick={() => handleOpenSurah(rId)}
                          className="bg-white dark:bg-slate-900/50 border border-slate-150 dark:border-slate-800/50 px-3 py-2 rounded-xl text-xs font-bold shrink-0 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 hover:border-emerald-500/30 cursor-pointer"
                        >
                          📚 {meta.nameBangla}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredSurahs.map((surah) => {
                const isFav = favorites.includes(surah.number);
                return (
                  <div
                    key={surah.number}
                    className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-150/50 dark:border-slate-800/50 shadow-sm hover:border-emerald-500/20 dark:hover:border-emerald-400/20 transition-all flex items-center justify-between group"
                  >
                    <div 
                      className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer"
                      onClick={() => handleOpenSurah(surah.number)}
                    >
                      {/* Number badge */}
                      <div className="w-9 h-9 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/50 flex items-center justify-center font-mono font-bold text-[10px] text-slate-500 shrink-0 relative">
                        {toBengaliNumber(surah.number)}
                        <span className="absolute bottom-[-1px] right-[-1px] text-[8px] opacity-10">📖</span>
                      </div>

                      {/* Names */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                            {surah.nameBangla}
                          </h4>
                          <span className="text-[9px] font-bold text-slate-400 truncate">({surah.nameEnglish})</span>
                        </div>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5">
                          {surah.revelationPlace} • {toBengaliNumber(surah.versesCount)} টি আয়াত • পারা {toBengaliNumber(surah.juzStart)}
                        </p>
                      </div>
                    </div>

                    {/* Right action controls */}
                    <div className="flex items-center gap-2">
                      <span className="text-right font-serif text-xs text-emerald-800 dark:text-emerald-400 font-bold block pr-2">
                        {surah.nameArabic}
                      </span>
                      <button
                        onClick={() => handleToggleFavorite(surah.number)}
                        className={`p-2 rounded-xl transition-all hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer ${isFav ? 'text-red-500' : 'text-slate-300 dark:text-slate-600 hover:text-red-400'}`}
                        title="প্রিয় সূরা"
                      >
                        <Heart size={14} fill={isFav ? 'currentColor' : 'none'} className={isFav ? 'scale-110' : ''} />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredSurahs.length === 0 && (
                <div className="text-center py-10 text-slate-400 font-bold text-xs bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  কোনো সূরা পাওয়া যায়নি!
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT: 30 JUZS LIST */}
          {activeTab === 'juzs' && (
            <div className="space-y-2" id="juzs-list">
              {filteredJuzs.map((juz) => (
                <div
                  key={juz.number}
                  onClick={() => handleJumpToJuz(juz.number)}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-150/50 dark:border-slate-800/50 shadow-sm hover:border-emerald-500/20 dark:hover:border-emerald-400/20 cursor-pointer transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center font-mono font-bold text-[10px] text-amber-600 dark:text-amber-400 shrink-0">
                      {toBengaliNumber(juz.number)}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        পারা {toBengaliNumber(juz.number)} - {juz.nameBangla}
                      </h4>
                      <p className="text-[10px] font-bold text-slate-400 mt-0.5">
                        {juz.nameEnglish} • সূরা {toBengaliNumber(juz.startSurah)} থেকে শুরু
                      </p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-500 transition-colors" />
                </div>
              ))}
            </div>
          )}

          {/* TAB CONTENT: BOOKMARKS LIST */}
          {activeTab === 'bookmarks' && (
            <div className="space-y-2" id="bookmarks-list">
              {bookmarks.map((b, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-150/50 dark:border-slate-800/50 shadow-sm flex items-center justify-between hover:border-emerald-500/20 dark:hover:border-emerald-400/20 transition-all group"
                >
                  <div 
                    className="flex-1 cursor-pointer"
                    onClick={() => handleOpenSurah(b.surahNumber, b.verseNumber)}
                  >
                    <span className="text-[9px] text-amber-600 dark:text-amber-400 font-extrabold block uppercase tracking-wider mb-0.5 flex items-center gap-1">
                      <BookMarked size={10} /> বুকমার্ক আয়াত
                    </span>
                    <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                      {b.surahNameBangla} • আয়াত নং {toBengaliNumber(b.verseNumber)}
                    </h4>
                    <span className="text-[8px] font-mono text-slate-400 block mt-1">
                      সংরক্ষিত: {new Date(b.timestamp).toLocaleDateString('bn-BD')}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => {
                      toggleBookmark(b.surahNumber, b.verseNumber, b.surahNameBangla);
                      setBookmarks(getBookmarks());
                    }}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
                    title="মুছে ফেলুন"
                  >
                    <Undo2 size={13} />
                  </button>
                </div>
              ))}

              {bookmarks.length === 0 && (
                <div className="text-center py-10 text-slate-400 font-bold text-xs bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 space-y-2">
                  <BookMarked className="mx-auto text-slate-300 dark:text-slate-700" size={28} />
                  <p>আপনার কোনো বুকমার্ক করা আয়াত নেই।</p>
                  <p className="text-[10px] font-normal text-slate-400 max-w-xs mx-auto">সূরা পড়ার সময় আয়াতের পাশে বুকমার্ক আইকন চেপে আপনার প্রিয় আয়াতগুলো এখানে সংরক্ষণ করতে পারেন।</p>
                </div>
              )}
            </div>
          )}

        </div>
      )}

      {/* 2. PREMIUM QURAN READER VIEW */}
      {view === 'reader' && selectedSurah && (
        <div className={`flex-1 flex flex-col w-full ${isFullscreen ? 'absolute inset-0 z-50 bg-white dark:bg-slate-950' : 'pb-20'}`} id="quran-reader-container">
          
          {/* Reader Top Navbar */}
          <div className={`p-4 border-b flex items-center justify-between ${nightMode ? 'bg-slate-950 border-slate-850' : 'bg-white dark:bg-slate-950 border-slate-200/80 dark:border-slate-800/80'}`}>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('home')}
                className={`p-2 rounded-xl transition-all cursor-pointer ${nightMode ? 'bg-slate-900 hover:bg-slate-800 text-slate-300' : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'}`}
              >
                <ChevronLeft size={16} />
              </button>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-black">{selectedSurah.nameBangla}</h3>
                  <span className="text-[9px] font-bold text-slate-400">({selectedSurah.nameEnglish})</span>
                </div>
                <p className="text-[8px] font-bold text-slate-400">
                  {selectedSurah.revelationPlace} • {toBengaliNumber(selectedSurah.versesCount)} আয়াত
                </p>
              </div>
            </div>

            {/* Quick Action bar icons */}
            <div className="flex items-center gap-1.5">
              {/* Entire Surah Audio reciter */}
              <button
                onClick={handlePlaySurahAudio}
                className={`p-2 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 text-[10px] font-black ${
                  audioEngine.trackId === `quran_surah_${selectedSurah.number}` && audioEngine.isPlaying
                    ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
                }`}
                title="সম্পূর্ণ সূরা শুনুন"
              >
                {audioEngine.trackId === `quran_surah_${selectedSurah.number}` && audioEngine.isPlaying ? (
                  <>
                    <Square size={10} className="fill-current animate-pulse" /> থামুন
                  </>
                ) : (
                  <>
                    <Play size={10} className="fill-current" /> শুনুন
                  </>
                )}
              </button>

              {/* Reader mode toggle (3D Flipbook vs List Scroll) */}
              <button
                onClick={() => setReaderMode(prev => prev === 'flipbook' ? 'list' : 'flipbook')}
                className={`p-2 rounded-xl transition-all cursor-pointer ${nightMode ? 'hover:bg-slate-900' : 'hover:bg-slate-100 dark:hover:bg-slate-900'} ${readerMode === 'flipbook' ? 'text-amber-500' : 'text-slate-400'}`}
                title={readerMode === 'flipbook' ? 'স্ক্রোল মোড করুন' : '৩ডি বই মোড করুন'}
              >
                {readerMode === 'flipbook' ? <BookOpenCheck size={14} /> : <List size={14} />}
              </button>

              {/* Night Mode toggle */}
              <button
                onClick={() => setNightMode(prev => !prev)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${nightMode ? 'hover:bg-slate-900 text-amber-400' : 'hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400'}`}
                title="নাইট মোড"
              >
                {nightMode ? <Sun size={14} /> : <Moon size={14} />}
              </button>

              {/* Zoom controls */}
              <button
                onClick={() => setFontSize(prev => Math.min(prev + 2, 34))}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${nightMode ? 'hover:bg-slate-900' : 'hover:bg-slate-100 dark:hover:bg-slate-900'}`}
                title="ফন্ট বড় করুন"
              >
                <ZoomIn size={14} />
              </button>
              <button
                onClick={() => setFontSize(prev => Math.max(prev - 2, 14))}
                className={`p-1.5 rounded-xl transition-all cursor-pointer ${nightMode ? 'hover:bg-slate-900' : 'hover:bg-slate-100 dark:hover:bg-slate-900'}`}
                title="ফন্ট ছোট করুন"
              >
                <ZoomOut size={14} />
              </button>

              {/* Fullscreen Mode toggle */}
              <button
                onClick={() => setIsFullscreen(prev => !prev)}
                className={`p-2 rounded-xl transition-all cursor-pointer ${nightMode ? 'hover:bg-slate-900 text-slate-300' : 'hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400'}`}
              >
                <Maximize2 size={13} />
              </button>
            </div>
          </div>

          {/* Reader Body Stage */}
          <div className="flex-1 flex flex-col overflow-y-auto px-4 py-4 w-full relative" id="reader-body-stage">
            
            {loadingVerses ? (
              <div className="flex-1 flex flex-col items-center justify-center space-y-3">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-xs font-bold text-slate-400">পবিত্র আয়াতসমূহ লোড হচ্ছে...</span>
              </div>
            ) : (
              <>
                {/* 2A. INTERACTIVE 3D QURAN FLIPBOOK MODE */}
                {readerMode === 'flipbook' && pages.length > 0 ? (
                  <div className="flex-1 flex flex-col justify-between" id="flipbook-reader-container">
                    
                    {/* Perspective Stage Container */}
                    <div className="flex-1 flex items-center justify-center py-4 relative perspective-[1200px]" style={{ perspective: '1200px' }}>
                      
                      {/* Swipe overlay area */}
                      <div className="absolute inset-0 z-10 flex justify-between select-none pointer-events-none">
                        <button 
                          onClick={handlePrevPage} 
                          className="w-16 h-full cursor-pointer pointer-events-auto flex items-center justify-start opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-black/5 to-transparent text-slate-400 px-2"
                        >
                          <ChevronLeft size={24} />
                        </button>
                        <button 
                          onClick={handleNextPage} 
                          className="w-16 h-full cursor-pointer pointer-events-auto flex items-center justify-end opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-l from-black/5 to-transparent text-slate-400 px-2"
                        >
                          <ChevronRight size={24} />
                        </button>
                      </div>

                      {/* 3D Page Card */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentPageIndex}
                          initial={{ 
                            rotateY: flipDirection === 'next' ? 90 : flipDirection === 'prev' ? -90 : 0, 
                            opacity: 0 
                          }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ 
                            rotateY: flipDirection === 'next' ? -90 : flipDirection === 'prev' ? 90 : 0, 
                            opacity: 0 
                          }}
                          transition={{ duration: 0.4, ease: 'easeInOut' }}
                          className={`w-full max-w-sm rounded-3xl p-6 border shadow-[0_15px_35px_rgba(0,0,0,0.15)] flex flex-col relative overflow-hidden h-[420px] transition-all origin-center ${
                            nightMode 
                              ? 'bg-slate-900 border-slate-800 text-slate-100 shadow-emerald-950/20' 
                              : 'bg-stone-50 border-stone-200 text-slate-900 shadow-stone-300/30'
                          }`}
                          style={{ 
                            transformStyle: 'preserve-3d', 
                            backgroundImage: nightMode ? 'radial-gradient(circle at top right, rgba(16, 185, 129, 0.05), transparent)' : 'linear-gradient(135deg, #faf6f0 0%, #f4eae1 100%)' 
                          }}
                        >
                          {/* Inner gold borders for premium Quran aesthetic */}
                          <div className={`absolute inset-2 rounded-[22px] border pointer-events-none ${nightMode ? 'border-amber-500/10' : 'border-amber-500/20'}`}></div>
                          <div className={`absolute inset-2.5 rounded-[20px] border pointer-events-none ${nightMode ? 'border-amber-500/5' : 'border-amber-500/10'}`}></div>

                          {/* Bismillah Header on Page 1 of any surah (excluding Al-Fatiha and Al-Tawbah) */}
                          {currentPageIndex === 0 && selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
                            <div className="text-center mb-4 relative z-10">
                              <span className="font-serif text-sm text-emerald-800 dark:text-emerald-400 font-bold block">
                                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                              </span>
                            </div>
                          )}

                          {/* Verses Container */}
                          <div className="flex-1 flex flex-col justify-start gap-4 overflow-y-auto pr-1 relative z-10">
                            {pages[currentPageIndex]?.map((verse) => {
                              const isFav = isBookmarked(selectedSurah.number, verse.number);
                              return (
                                <div key={verse.number} className="space-y-1.5 border-b border-dashed border-slate-200/50 dark:border-slate-800/40 pb-3">
                                  {/* Verse header action bar */}
                                  <div className="flex justify-between items-center">
                                    <span className="text-[8px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full">
                                      {toBengaliNumber(selectedSurah.number)}:{toBengaliNumber(verse.number)}
                                    </span>
                                    <button
                                      onClick={() => handleToggleBookmark(verse.number)}
                                      className={`p-1.5 rounded-lg transition-all hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer ${isFav ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'}`}
                                      title="বুকমার্ক আয়াত"
                                    >
                                      <Bookmark size={11} fill={isFav ? 'currentColor' : 'none'} />
                                    </button>
                                  </div>
                                  
                                  {/* Verse Texts */}
                                  <p 
                                    className="text-right font-serif font-semibold text-emerald-800 dark:text-emerald-400 mt-1 leading-loose" 
                                    style={{ fontSize: `${fontSize}px` }}
                                    dir="rtl"
                                  >
                                    {verse.arabic}
                                  </p>
                                  {verse.pronunciationText && (
                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 italic">
                                      {verse.pronunciationText}
                                    </p>
                                  )}
                                  <p className="text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                                    {verse.translationText}
                                  </p>
                                </div>
                              );
                            })}
                          </div>

                          {/* Page Bottom Footer with page details */}
                          <div className="mt-auto pt-3 flex justify-between items-center relative z-10 text-[9px] font-bold text-slate-400">
                            <span>সূরা {selectedSurah.nameBangla}</span>
                            <span className="bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full border border-amber-500/10">
                              পৃষ্ঠা {toBengaliNumber(currentPageIndex + 1)} / {toBengaliNumber(pages.length)}
                            </span>
                            <span>পারা {toBengaliNumber(selectedSurah.juzStart)}</span>
                          </div>

                        </motion.div>
                      </AnimatePresence>

                    </div>

                    {/* Book Turn Footer Navigation dots/slider */}
                    <div className="flex flex-col items-center gap-3 mt-auto p-2" id="flipbook-navigation-menu">
                      <div className="flex items-center gap-3 w-full max-w-sm">
                        <button
                          onClick={handlePrevPage}
                          disabled={currentPageIndex === 0}
                          className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>

                        {/* Page Seek Slider */}
                        <input
                          type="range"
                          min="0"
                          max={pages.length - 1}
                          value={currentPageIndex}
                          onChange={(e) => {
                            setCurrentPageIndex(parseInt(e.target.value));
                            if (selectedSurah) {
                              const verseNum = currentPageIndex * 4 + 1;
                              saveLastReadPosition(selectedSurah.number, verseNum, parseInt(e.target.value) + 1);
                            }
                          }}
                          className="flex-1 accent-emerald-600 dark:accent-emerald-400 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer"
                        />

                        <button
                          onClick={handleNextPage}
                          disabled={currentPageIndex === pages.length - 1}
                          className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>

                      <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-900 px-3.5 py-1.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
                        টার্ন করতে পৃষ্ঠা ডানে/বামে সোয়াইপ করুন অথবা বাটন চাপুন
                      </span>
                    </div>

                  </div>
                ) : (
                  /* 2B. VERSE BY VERSE LIST READING MODE */
                  <div className="space-y-4 max-w-md mx-auto w-full pb-10" id="list-reader-container">
                    
                    {/* Bismillah Header on list start */}
                    {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
                      <div className="text-center py-6 border-b border-slate-150/50 dark:border-slate-800/50">
                        <span className="font-serif text-lg text-emerald-800 dark:text-emerald-400 font-bold block">
                          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি।</p>
                      </div>
                    )}

                    {verses.map((verse) => {
                      const isFav = isBookmarked(selectedSurah.number, verse.number);
                      return (
                        <div
                          key={verse.number}
                          className={`p-4 rounded-2xl border transition-all ${
                            nightMode 
                              ? 'bg-slate-900 border-slate-850 shadow-emerald-950/5' 
                              : 'bg-white border-slate-150 shadow-sm shadow-slate-100/50'
                          }`}
                        >
                          {/* Row Header */}
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-[9px] bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-bold px-2.5 py-0.5 rounded-full">
                              আয়াত {toBengaliNumber(verse.number)}
                            </span>
                            
                            <div className="flex gap-1">
                              {/* Audio reciter of single verse */}
                              <button
                                onClick={() => {
                                  // Constructing audio reciter for single verse if available or provide a friendly tooltip
                                  const globalId = `quran_verse_${selectedSurah.number}_${verse.number}`;
                                  // Al-Afasy single ayah audio construct
                                  // API uses 1 to 6236 global indexes, but let's provide a graceful complete Surah reciter toggle
                                  const url = getAudioUrl(selectedSurah.number);
                                  audioEngine.playTrack(
                                    `quran_surah_${selectedSurah.number}`, 
                                    url, 
                                    `সূরা ${selectedSurah.nameBangla}`, 
                                    'সম্পূর্ণ তিলাওয়াত - কারি মিশারি রশিদ আল-আফাসি'
                                  );
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer"
                                title="তিলাওয়াত শুনুন"
                              >
                                <Play size={12} />
                              </button>
                              
                              {/* Bookmark action */}
                              <button
                                onClick={() => handleToggleBookmark(verse.number)}
                                className={`p-1.5 rounded-lg transition-all hover:bg-slate-50 dark:hover:bg-slate-850 cursor-pointer ${isFav ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'}`}
                                title="বুকমার্ক আয়াত"
                              >
                                <Bookmark size={12} fill={isFav ? 'currentColor' : 'none'} />
                              </button>
                            </div>
                          </div>

                          {/* Arabic Text */}
                          <p 
                            className="text-right font-serif text-emerald-800 dark:text-emerald-400 font-semibold leading-loose mb-3.5"
                            style={{ fontSize: `${fontSize}px` }}
                            dir="rtl"
                          >
                            {verse.arabic}
                          </p>

                          {/* Bangla Pronunciation and Translation */}
                          {verse.pronunciationText && (
                            <p className="text-[10px] text-slate-500 dark:text-slate-400 italic mb-1.5">
                              {verse.pronunciationText}
                            </p>
                          )}
                          <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-bold">
                            {verse.translationText}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
