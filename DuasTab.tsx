/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Copy, 
  Check, 
  Volume2, 
  Play, 
  Pause, 
  BookOpen, 
  Compass, 
  Sparkles, 
  Info,
  HeartHandshake,
  AlertCircle
} from 'lucide-react';
import { DUAS as OLD_DUAS, AYATUL_KURSI } from '../data/islamicData';
import { getDuaLibrary, Supplication } from '../data/duaData';
import { toBengaliNumber } from '../lib/islamicUtils';
import { GlobalAudioEngine } from '../types';
import { TtsService } from '../lib/ttsService';
import TtsHighlightedText from './TtsHighlightedText';

interface DuasTabProps {
  initialSubTab?: 'duas' | 'kursi';
  audioEngine: GlobalAudioEngine;
}

export default function DuasTab({ initialSubTab = 'duas', audioEngine }: DuasTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<'duas' | 'kursi'>(initialSubTab);

  useEffect(() => {
    if (initialSubTab) {
      setActiveSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  const [searchQuery, setSearchQuery] = useState('');

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedDuaId, setCopiedDuaId] = useState<string | null>(null);
  
  // Load the expanded 200+ Duas
  const allDuas = getDuaLibrary();
  
  // Ayatul Kursi Audio derived from global audioEngine
  const kursiAudioUrl = 'https://download.quranicaudio.com/quran/mishaari_raashid_al_afasy/002255.mp3';
  const isKursiActive = audioEngine.trackId === 'ayatul_kursi';
  const isAudioPlaying = isKursiActive && audioEngine.isPlaying;
  const audioLoading = isKursiActive && audioEngine.loading;
  const audioError = isKursiActive ? audioEngine.error : null;
  const audioProgress = isKursiActive ? (audioEngine.currentTime / (audioEngine.duration || 1)) * 100 : 0;

  // Categories translation and filters
  const categories = [
    { id: 'all', label: 'সব দুআ' },
    { id: 'daily', label: 'দৈনন্দিন দুআ' },
    { id: 'travel', label: 'ভ্রমণ দুআ' },
    { id: 'protection', label: 'সুরক্ষা ও হেফাজত' },
    { id: 'family', label: 'পারিবারিক দুআ' },
    { id: 'illness', label: 'অসুস্থতা ও বিপদ' },
    { id: 'azkar', label: 'সকাল-সন্ধ্যা যিকর' },
  ];

  // Filter Duas
  const filteredDuas = allDuas.filter((dua) => {
    const matchesCategory = selectedCategory === 'all' || dua.category === selectedCategory;
    const matchesSearch = 
      dua.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.pronunciation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.meaning.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyDua = (id: string, textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedDuaId(id);
    setTimeout(() => setCopiedDuaId(null), 2000);
  };

  // Ayatul Kursi Audio trigger
  const handlePlayKursi = () => {
    if (isAudioPlaying) {
      audioEngine.pauseTrack();
    } else {
      audioEngine.playTrack('ayatul_kursi', kursiAudioUrl, 'আয়াতুল কুরসি (Ayatul Kursi)', 'কারি মিশারি রশিদ আল-আফাসি');
    }
  };

  // Handle seeking
  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const percentage = parseFloat(e.target.value);
    if (audioEngine.duration) {
      audioEngine.seekTrack((percentage / 100) * audioEngine.duration);
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-6" id="duas-tab-root">
      
      {/* Subtab Toggle */}
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-100 dark:border-slate-800" id="duas-subtabs">
        <button
          onClick={() => {
            setActiveSubTab('duas');
            audioEngine.stopTrack();
          }}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'duas'
              ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <HeartHandshake size={14} /> প্রয়োজনীয় দুআ
        </button>
        <button
          onClick={() => setActiveSubTab('kursi')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'kursi'
              ? 'bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm'
              : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <Sparkles size={14} /> আয়াতুল কুরসি
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'duas' ? (
          <motion.div
            key="duas-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-4"
          >
            {/* Search Input */}
            <div className="relative">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="দুআ খুঁজুন (উচ্চারণ, অর্থ বা নাম)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-5 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-semibold focus:outline-none focus:border-emerald-500/50"
              />
            </div>

            {/* Category Scroll Container */}
            <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin scrollbar-thumb-emerald-100">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-900/10'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-50 border border-slate-100 dark:border-slate-800/80'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Supplications List */}
            <div className="space-y-3">
              {filteredDuas.length > 0 ? (
                filteredDuas.map((dua) => {
                  const textToCopy = `দুআ: ${dua.title}\nআরবি: ${dua.arabic}\nউচ্চারণ: ${dua.pronunciation}\nঅর্থ: ${dua.meaning}\nউৎস: ${dua.source || ''} - Deenix App`;
                  const isCopied = copiedDuaId === dua.id;

                  return (
                    <div
                      key={dua.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-3"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-[10px] px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold rounded-full border border-emerald-500/10">
                          {dua.categoryBangla}
                        </span>
                        <button
                          onClick={() => handleCopyDua(dua.id, textToCopy)}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                        >
                          {isCopied ? <Check size={14} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={14} />}
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                          {dua.title}
                        </h4>
                        <p className="text-lg text-right arabic-text text-emerald-800 dark:text-emerald-300 font-serif font-bold py-1 leading-relaxed">
                          <TtsHighlightedText text={dua.arabic} lang="ar" title={dua.title} segmentIndex={0} />
                        </p>
                      </div>

                      <div className="space-y-2 text-xs border-t border-slate-50 dark:border-slate-800/50 pt-2.5">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">
                          <span className="text-slate-400 font-medium text-[9px] block">উচ্চারণ:</span>
                          <TtsHighlightedText text={dua.pronunciation} lang="bn" title={dua.title} segmentIndex={1} />
                        </div>
                        <div className="font-semibold text-slate-600 dark:text-slate-300">
                          <span className="text-slate-400 font-medium text-[9px] block">অর্থ:</span>
                          <TtsHighlightedText text={dua.meaning} lang="bn" title={dua.title} segmentIndex={2} />
                        </div>
                      </div>

                      {dua.source && (
                        <p className="text-[9px] text-right text-slate-400 font-medium pt-1.5 border-t border-slate-50 dark:border-slate-800/30">
                          উৎস: {dua.source}
                        </p>
                      )}

                      {/* Inline Audio Player and AI TTS Player for each Dua */}
                      <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-50 dark:border-slate-800/40 gap-2">
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold shrink-0">দোয়া অডিও</span>
                        <div className="flex items-center gap-1.5">
                          {/* AI Speech TTS Play Button */}
                          <button
                            onClick={() => {
                              audioEngine.stopTrack(); // Stop background audio
                              TtsService.getInstance().play(dua.title, dua.categoryBangla, [
                                { text: dua.arabic, lang: 'ar' },
                                { text: dua.pronunciation, lang: 'bn' },
                                { text: dua.meaning, lang: 'bn' }
                              ]);
                            }}
                            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] font-black bg-gradient-to-r from-amber-500/10 to-amber-600/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 hover:from-amber-500/20 hover:to-amber-600/20 transition-all cursor-pointer"
                          >
                            ✨ AI রিডার (TTS)
                          </button>

                          {/* Recitation play button */}
                          <button
                            onClick={() => {
                              TtsService.getInstance().stop(); // Stop TTS
                              if (audioEngine.trackId === dua.id && audioEngine.isPlaying) {
                                audioEngine.pauseTrack();
                              } else {
                                audioEngine.playTrack(dua.id, dua.audioUrl, dua.title, 'দোয়া তিলাওয়াত');
                              }
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black transition-all cursor-pointer ${
                              audioEngine.trackId === dua.id && audioEngine.isPlaying
                                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-sm'
                                : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-500/10'
                            }`}
                          >
                            {audioEngine.trackId === dua.id && audioEngine.isPlaying ? (
                              <>
                                <Pause size={10} fill="currentColor" /> থামান
                              </>
                            ) : (
                              <>
                                <Play size={10} fill="currentColor" /> তিলাওয়াত
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-10 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/80">
                  <p className="text-xs text-slate-400 font-medium">কোনো দুআ খুঁজে পাওয়া যায়নি।</p>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="kursi-content"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-5"
          >
            {/* Ayatul Kursi Premium Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{AYATUL_KURSI.title}</h3>
                  <p className="text-[10px] text-slate-400 font-medium">{AYATUL_KURSI.surahInfo}</p>
                </div>
                <button
                  onClick={() => handleCopyDua('kursi', `${AYATUL_KURSI.title}\n${AYATUL_KURSI.arabic}\nউচ্চারণ: ${AYATUL_KURSI.pronunciation}\nঅর্থ: ${AYATUL_KURSI.translation}\nDeenix App`)}
                  className="p-1.5 text-slate-400 hover:text-emerald-600 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                >
                  {copiedDuaId === 'kursi' ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Audio player card inside */}
              <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white rounded-2xl p-4 space-y-3 relative overflow-hidden">
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10 select-none">
                  <Volume2 size={70} />
                </div>
                
                <div className="flex items-center justify-between gap-3 relative z-10">
                  <div>
                    <h4 className="text-xs font-bold text-gold-300">তিলাওয়াত ও অনুবাদ</h4>
                    <p className="text-[9px] text-emerald-100">শেখ মিশারি রশিদ আল-আফাসী</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* TTS Translation button */}
                    <button
                      onClick={() => {
                        audioEngine.stopTrack(); // Stop background audio
                        TtsService.getInstance().play(AYATUL_KURSI.title, 'আয়াতুল কুরসি অনুবাদ', [
                          { text: `আয়াতুল কুরসির উচ্চারণ: ${AYATUL_KURSI.pronunciation}`, lang: 'bn' },
                          { text: `অনুবাদ: ${AYATUL_KURSI.translation}`, lang: 'bn' }
                        ]);
                      }}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-[10px] font-black bg-white/10 hover:bg-white/25 text-amber-300 border border-white/15 transition-all cursor-pointer shadow-sm"
                    >
                      ✨ অনুবাদ রিডার (TTS)
                    </button>

                    <button
                      onClick={handlePlayKursi}
                      disabled={audioLoading}
                      className="w-9 h-9 bg-gold-500 text-slate-950 rounded-full flex items-center justify-center shadow hover:scale-105 transition-all cursor-pointer disabled:opacity-50"
                    >
                      {audioLoading ? (
                        <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                      ) : isAudioPlaying ? (
                        <Pause size={16} fill="currentColor" />
                      ) : (
                        <Play size={16} className="ml-0.5" fill="currentColor" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5 relative z-10">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={audioProgress}
                    onChange={handleProgressChange}
                    className="w-full accent-gold-400 bg-emerald-900/60 rounded-lg h-1 appearance-none cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] text-emerald-200">
                    <span>{isAudioPlaying ? 'তিলাওয়াত বাজছে...' : 'অডিও প্লেয়ার'}</span>
                    <span>সূরা আল-বাকারা ২৫৫</span>
                  </div>
                </div>

                {audioError && (
                  <div className="p-1.5 bg-red-950/40 border border-red-500/20 rounded-lg text-[8px] text-red-200 flex items-center gap-1 relative z-10">
                    <AlertCircle size={8} />
                    <span>{audioError}</span>
                  </div>
                )}
              </div>

              {/* Arabic scriptures */}
              <div className="bg-slate-50 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                <p className="arabic-text text-xl text-emerald-950 dark:text-emerald-300 font-serif font-bold tracking-wide leading-loose">
                  {AYATUL_KURSI.arabic}
                </p>
              </div>

              {/* Pronunciation & Translation */}
              <div className="space-y-3 text-xs">
                <div className="bg-slate-50/50 dark:bg-slate-950/10 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium mb-1">উচ্চারণ:</span>
                  <div className="font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                    <TtsHighlightedText text={AYATUL_KURSI.pronunciation} lang="bn" title={AYATUL_KURSI.title} segmentIndex={0} />
                  </div>
                </div>
                <div className="bg-slate-50/50 dark:bg-slate-950/10 p-3 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-medium mb-1">অনুবাদ:</span>
                  <div className="font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
                    <TtsHighlightedText text={AYATUL_KURSI.translation} lang="bn" title={AYATUL_KURSI.title} segmentIndex={1} />
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits of recitation */}
            <div className="bg-amber-500/5 dark:bg-amber-950/10 border border-amber-500/15 rounded-3xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
                <Info size={16} />
                <h4 className="text-xs font-bold uppercase tracking-wider">আয়াতুল কুরসির অফুরন্ত ফজিলত</h4>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold italic">
                "{AYATUL_KURSI.benefits}"
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
