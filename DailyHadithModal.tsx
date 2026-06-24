/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Shuffle, Copy, Check, BookOpen, Quote, Volume2 } from 'lucide-react';
import { HADITHS } from '../data/islamicData';
import { TtsService } from '../lib/ttsService';
import TtsHighlightedText from './TtsHighlightedText';

interface DailyHadithModalProps {
  onClose: () => void;
}

export default function DailyHadithModal({ onClose }: DailyHadithModalProps) {
  const [hadithIndex, setHadithIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Select a random Hadith on mount
    setHadithIndex(Math.floor(Math.random() * HADITHS.length));
  }, []);

  const currentHadith = HADITHS[hadithIndex];

  const handleShuffle = () => {
    TtsService.getInstance().stop(); // Stop current speech
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * HADITHS.length);
    } while (nextIdx === hadithIndex && HADITHS.length > 1);
    setHadithIndex(nextIdx);
    setCopied(false);
  };

  const handleCopy = () => {
    const text = `হাদিস: ${currentHadith.textBangla}\nবর্ণনাকারী: ${currentHadith.narrator}\nউৎস: ${currentHadith.source} - দেওনিক্স অ্যাপ`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTtsPlay = () => {
    const segments = [];
    if (currentHadith.textArabic) {
      segments.push({ text: currentHadith.textArabic, lang: 'ar' as const });
    }
    segments.push({ text: currentHadith.textBangla, lang: 'bn' as const });
    segments.push({ text: `বর্ণনাকারী: ${currentHadith.narrator}`, lang: 'bn' as const });
    segments.push({ text: `হাদিসের উৎস: ${currentHadith.source}`, lang: 'bn' as const });

    TtsService.getInstance().play(
      `হাদিস (${currentHadith.source})`,
      currentHadith.narrator,
      segments
    );
  };

  const handleClose = () => {
    TtsService.getInstance().stop(); // Stop current speech
    onClose();
  };

  return (
    <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-xs z-40 flex items-center justify-center p-4" id="hadith-modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[85%]"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
            <BookOpen size={16} />
            <h3 className="text-xs font-extrabold">আজকের হাদিস</h3>
          </div>
          
          <div className="flex items-center gap-1.5">
            {/* AI TTS One-tap Listen Button */}
            <button
              onClick={handleTtsPlay}
              className="flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-550/10 hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-[10px] font-extrabold border border-emerald-500/15 cursor-pointer transition-all"
              title="হাদিসটি অডিও শুনুন"
            >
              <Volume2 size={11} /> শুনুন (TTS)
            </button>
            
            <button
              onClick={handleClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-center relative">
          {/* Decorative watermark icon */}
          <div className="absolute top-2 left-6 text-emerald-500/5 dark:text-emerald-400/5 select-none pointer-events-none">
            <Quote size={80} />
          </div>

          <div className="space-y-4 relative z-10">
            {/* Arabic Text if exists */}
            {currentHadith.textArabic && (
              <p className="text-lg text-slate-800 dark:text-slate-100 font-bold font-serif leading-loose" dir="rtl">
                <TtsHighlightedText 
                  text={currentHadith.textArabic} 
                  lang="ar" 
                  title={`হাদিস (${currentHadith.source})`} 
                  segmentIndex={0} 
                />
              </p>
            )}

            {/* Bangla Translation */}
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed text-justify px-2">
              “<TtsHighlightedText 
                text={currentHadith.textBangla} 
                lang="bn" 
                title={`হাদিস (${currentHadith.source})`} 
                segmentIndex={currentHadith.textArabic ? 1 : 0} 
              />”
            </div>

            {/* Narrator and Source attribution */}
            <div className="space-y-1 pt-2 border-t border-slate-50 dark:border-slate-850">
              <span className="text-[10px] text-slate-400 font-extrabold block">বর্ণনাকারী:</span>
              <div className="text-[11px] font-black text-emerald-700 dark:text-emerald-400">
                <TtsHighlightedText 
                  text={currentHadith.narrator} 
                  lang="bn" 
                  title={`হাদিস (${currentHadith.source})`} 
                  segmentIndex={currentHadith.textArabic ? 2 : 1} 
                />
              </div>
              
              <div className="inline-block px-3 py-0.5 bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-full text-[9px] font-bold text-slate-500 mt-1">
                উৎস: {currentHadith.source}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer actions */}
        <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2">
          {/* Next Hadith Shuffle */}
          <button
            onClick={handleShuffle}
            className="py-2.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
          >
            <Shuffle size={12} /> অন্য হাদিস
          </button>

          {/* Copy Hadith */}
          <button
            onClick={handleCopy}
            className="py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'কপি হয়েছে' : 'কপি করুন'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
