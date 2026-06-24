/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  RotateCcw, 
  Settings, 
  Volume2, 
  VolumeX, 
  Fingerprint, 
  Trash2, 
  Plus, 
  Trophy, 
  Sparkles,
  Info
} from 'lucide-react';
import { toBengaliNumber } from '../lib/islamicUtils';

interface TasbihPhrase {
  arabic: string;
  pronunciation: string;
  meaning: string;
}

const TASBIH_PHRASES: TasbihPhrase[] = [
  { arabic: 'سُبْحَانَ اللَّهِ', pronunciation: 'সুবহানাল্লাহ', meaning: 'আল্লাহ পরম পবিত্র' },
  { arabic: 'الْحَمْدُ لِلَّهِ', pronunciation: 'আলহামদুলিল্লাহ', meaning: 'সমস্ত প্রশংসা আল্লাহর' },
  { arabic: 'اللَّهُ أَكْبَرُ', pronunciation: 'আল্লাহু আকবার', meaning: 'আল্লাহ সবচেয়ে মহান' },
  { arabic: 'أَسْتَغْفِرُ اللَّهَ', pronunciation: 'আস্তাগফিরুল্লাহ', meaning: 'আমি আল্লাহর ক্ষমা প্রার্থনা করছি' },
  { arabic: 'لَا إِلَهَ إِلَّا اللَّهُ', pronunciation: 'লা ইলাহা ইল্লাল্লাহ', meaning: 'আল্লাহ ছাড়া কোনো উপাস্য নেই' },
];

export default function TasbihTab() {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem('deenix_tasbih_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [totalCount, setTotalCount] = useState<number>(() => {
    const saved = localStorage.getItem('deenix_tasbih_total');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [activePhraseIndex, setActivePhraseIndex] = useState<number>(() => {
    const saved = localStorage.getItem('deenix_tasbih_phrase_idx');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [target, setTarget] = useState<number>(() => {
    const saved = localStorage.getItem('deenix_tasbih_target');
    return saved ? parseInt(saved, 10) : 33; // Default target is 33
  });

  const [vibrationEnabled, setVibrationEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem('deenix_tasbih_vibrate');
    return saved ? saved === 'true' : true;
  });

  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [isCompletedAlert, setIsCompletedAlert] = useState(false);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('deenix_tasbih_count', count.toString());
    localStorage.setItem('deenix_tasbih_total', totalCount.toString());
    localStorage.setItem('deenix_tasbih_phrase_idx', activePhraseIndex.toString());
    localStorage.setItem('deenix_tasbih_target', target.toString());
    localStorage.setItem('deenix_tasbih_vibrate', vibrationEnabled.toString());
  }, [count, totalCount, activePhraseIndex, target, vibrationEnabled]);

  // Click Counter handler
  const handleTap = (e: MouseEvent<HTMLDivElement>) => {
    // Check target hit alert
    const newCount = count + 1;
    let targetReached = false;
    
    if (target > 0 && newCount === target) {
      targetReached = true;
      setIsCompletedAlert(true);
      setTimeout(() => setIsCompletedAlert(false), 2500);
    } else if (target > 0 && newCount > target) {
      // Loop over or keep counting? Let's auto-reset to 1 or continue counting.
      // Usually, Tasbih users want to wrap around or reset. Let's make it alert and wrap.
    }

    setCount(newCount);
    setTotalCount(prev => prev + 1);

    // Vibrate
    if (vibrationEnabled && navigator.vibrate) {
      try {
        if (targetReached) {
          navigator.vibrate([100, 50, 100]); // double pulse on target completion
        } else {
          navigator.vibrate(40); // single brief click pulse
        }
      } catch (err) {
        console.warn('Vibration not supported or blocked:', err);
      }
    }

    // Capture click coordinates inside target circular body for ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setRipples(prev => [...prev, { id: Date.now(), x, y }]);
  };

  // Remove stale ripples after animation finishes
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples(prev => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  const handleReset = () => {
    setCount(0);
    setIsCompletedAlert(false);
    if (vibrationEnabled && navigator.vibrate) {
      try {
        navigator.vibrate(100);
      } catch (e) {}
    }
  };

  const handleResetTotal = () => {
    if (window.confirm('আপনি কি মোট সংখ্যাটি মুছে জিরো করতে চান?')) {
      setTotalCount(0);
      setCount(0);
    }
  };

  const activePhrase = TASBIH_PHRASES[activePhraseIndex];

  // SVG circular progress calculation
  // Circle radius: 80, strokeWidth: 8
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const progressPercent = target > 0 ? Math.min((count / target) * 100, 100) : 0;
  const strokeDashoffset = target > 0 ? circumference - (progressPercent / 100) * circumference : circumference;

  return (
    <div className="pb-24 pt-4 px-4 max-w-md mx-auto space-y-6" id="tasbih-tab-root">
      
      {/* Session Tracker Summary */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800" id="tasbih-stats">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-50 dark:bg-amber-950/40 rounded-xl text-amber-500">
            <Trophy size={16} />
          </div>
          <div>
            <span className="text-[9px] text-slate-400 font-medium block">সর্বমোট পঠিত তসবীহ</span>
            <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {toBengaliNumber(totalCount)} বার
            </span>
          </div>
        </div>
        
        <button
          onClick={handleResetTotal}
          className="p-2 text-slate-400 hover:text-red-500 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer"
          title="মোট সংখ্যা রিসেট"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {/* Target & Settings select row */}
      <div className="flex gap-2 justify-between items-center" id="tasbih-controls">
        {/* Targets selector */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 px-3.5 py-1.5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] text-slate-400 font-bold">লক্ষ্য:</span>
          {[33, 99, 100, 0].map((t) => (
            <button
              key={t}
              onClick={() => {
                setTarget(t);
                setCount(0);
              }}
              className={`px-2 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer transition-all ${
                target === t
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {t === 0 ? '∞' : toBengaliNumber(t)}
            </button>
          ))}
        </div>

        {/* Haptic control */}
        <button
          onClick={() => setVibrationEnabled(!vibrationEnabled)}
          className={`p-2.5 rounded-2xl shadow-sm border transition-all cursor-pointer ${
            vibrationEnabled
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-500/10'
              : 'bg-white dark:bg-slate-900 text-slate-400 border-slate-100 dark:border-slate-800'
          }`}
          title={vibrationEnabled ? 'ভাইব্রেশন সচল' : 'ভাইব্রেশন বন্ধ'}
        >
          {vibrationEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </div>

      {/* Main interactive counter area */}
      <div className="flex flex-col items-center justify-center py-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6 relative overflow-hidden" id="tasbih-screen">
        
        {/* Glowing aura when target reached */}
        <AnimatePresence>
          {isCompletedAlert && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-emerald-500/5 dark:bg-emerald-950/10 flex flex-col items-center justify-center z-20"
            >
              <div className="bg-emerald-600 text-white rounded-full p-2 animate-bounce">
                <Sparkles size={24} />
              </div>
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-2">মাশাআল্লাহ! সেট পূর্ণ হয়েছে।</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active Phrase info */}
        <div className="text-center space-y-1.5 px-4 min-h-[75px] flex flex-col justify-center">
          <p className="arabic-text text-2xl text-emerald-800 dark:text-emerald-400 font-bold font-serif leading-none">
            {activePhrase.arabic}
          </p>
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-200">
            {activePhrase.pronunciation}
          </h4>
          <span className="text-[10px] text-slate-400 font-medium block">
            {activePhrase.meaning}
          </span>
        </div>

        {/* Massive circular counter target */}
        <div
          onClick={handleTap}
          className="relative w-48 h-48 rounded-full bg-slate-50 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-850 flex items-center justify-center shadow-inner cursor-pointer select-none group active:scale-[0.97] transition-transform"
        >
          {/* Custom SVG circle progress */}
          <svg className="absolute -rotate-90 w-[190px] h-[190px] pointer-events-none" viewBox="0 0 190 190">
            {/* Background ring */}
            <circle
              cx="95"
              cy="95"
              r={radius}
              fill="transparent"
              stroke="#e2e8f0"
              strokeWidth="4"
              className="dark:stroke-slate-800"
            />
            {/* Foreground progress */}
            <circle
              cx="95"
              cy="95"
              r={radius}
              fill="transparent"
              stroke="#d4af37" // gold
              strokeWidth="5"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-150"
            />
          </svg>

          {/* Central counter content */}
          <div className="text-center z-10 space-y-0.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">জপ সংখ্যা</span>
            <span className="text-4xl font-black font-mono text-slate-800 dark:text-slate-100 block">
              {toBengaliNumber(count)}
            </span>
            {target > 0 && (
              <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold block">
                লক্ষ্য: {toBengaliNumber(target)}
              </span>
            )}
          </div>

          {/* Touch finger icon */}
          <div className="absolute bottom-5 text-slate-300 dark:text-slate-700 group-hover:text-gold-500/50 transition-colors">
            <Fingerprint size={18} />
          </div>

          {/* Render click ripples */}
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              className="absolute bg-emerald-500/20 dark:bg-gold-500/10 rounded-full animate-ping pointer-events-none"
              style={{
                left: ripple.x - 20,
                top: ripple.y - 20,
                width: 40,
                height: 40,
                animationDuration: '0.6s'
              }}
            ></span>
          ))}
        </div>

        {/* Reset / Action row */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-850 text-xs font-bold text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <RotateCcw size={12} /> গণনা রিসেট
          </button>
        </div>
      </div>

      {/* Phrases Quick Picker Panel */}
      <div className="space-y-2" id="tasbih-picker-panel">
        <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 px-1 flex items-center gap-1.5">
          <span className="w-1.5 h-3 bg-emerald-600 rounded-full"></span>
          তাসবীহ শব্দমালা পরিবর্তন করুন
        </h3>
        
        <div className="space-y-1.5">
          {TASBIH_PHRASES.map((phrase, idx) => {
            const isActive = activePhraseIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setActivePhraseIndex(idx);
                  setCount(0); // auto reset counter for new phrase
                }}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl border transition-all text-left cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500/30 text-emerald-800 dark:text-emerald-400 font-bold shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex-1">
                  <h4 className="text-xs font-extrabold flex items-center gap-1.5">
                    {phrase.pronunciation}
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse"></span>}
                  </h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                    {phrase.meaning}
                  </p>
                </div>
                <span className="font-serif arabic-text text-base text-emerald-800 dark:text-emerald-300 font-bold">
                  {phrase.arabic}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
