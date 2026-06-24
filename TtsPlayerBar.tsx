/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  Square, 
  Settings2, 
  Languages, 
  Download, 
  Check, 
  Volume2, 
  Sparkles, 
  ChevronUp, 
  ChevronDown, 
  Sliders, 
  HelpCircle,
  CloudLightning,
  CheckCircle2,
  VolumeX
} from 'lucide-react';
import { TtsService, TtsState, TtsReadingMode } from '../lib/ttsService';

interface TtsPlayerBarProps {
  onStopAudioEngine?: () => void;
}

export default function TtsPlayerBar({ onStopAudioEngine }: TtsPlayerBarProps) {
  const [state, setState] = useState<TtsState>(TtsService.getInstance()['state']);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSettingsToast, setShowSettingsToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const ttsService = TtsService.getInstance();

  useEffect(() => {
    const unsubscribe = ttsService.subscribe((newState) => {
      setState(newState);
      // Auto-stop other audio playback when TTS starts playing
      if (newState.isPlaying && !newState.isPaused && onStopAudioEngine) {
        onStopAudioEngine();
      }
    });
    return unsubscribe;
  }, [onStopAudioEngine]);

  if (!state.isPlaying) return null;

  const handlePlayPause = () => {
    if (state.isPaused) {
      ttsService.resume();
    } else {
      ttsService.pause();
    }
  };

  const handleStop = () => {
    ttsService.stop();
  };

  const handleSpeedChange = (speed: number) => {
    ttsService.setSpeed(speed);
    showToast(`গতি ${speed}x করা হয়েছে`);
  };

  const handleModeChange = (mode: TtsReadingMode) => {
    ttsService.setReadingMode(mode);
    showToast(`পড়ার মোড পরিবর্তন করা হয়েছে`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setShowSettingsToast(true);
    setTimeout(() => setShowSettingsToast(false), 2000);
  };

  // Cache speech offline mock activation
  const handleCacheOffline = () => {
    ttsService.cacheSpeech(state.activeTitle);
    showToast(`"${state.activeTitle}" দ্রুত ব্যবহারের জন্য সফলভাবে ক্যাশড হয়েছে!`);
  };

  const isCached = ttsService.isSpeechCached(state.activeTitle);

  // Available voices lists
  const availableVoices = ttsService.getAvailableLanguages();
  const speeds = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];

  const getReadingModeLabel = (mode: TtsReadingMode) => {
    switch (mode) {
      case 'ar': return 'শুধু আরবি';
      case 'bn': return 'শুধু বাংলা অর্থ';
      case 'ar_bn': return 'আরবি + বাংলা অর্থ';
      case 'ar_bn_en': return 'আরবি + বাংলা + ইংরেজি';
    }
  };

  return (
    <motion.div 
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 80, opacity: 0 }}
      className="fixed bottom-[74px] left-3 right-3 bg-slate-900/95 dark:bg-slate-950/95 border border-slate-800 text-white rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.35)] z-40 flex flex-col overflow-hidden backdrop-blur-md max-w-md mx-auto"
      id="tts-player-floating-bar"
    >
      {/* Mini Bar View */}
      <div className="flex items-center justify-between p-3.5" id="tts-mini-player-header">
        <div 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-3 min-w-0 flex-1 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 flex items-center justify-center border border-emerald-500/30 shrink-0 text-emerald-400">
            <Volume2 size={18} className={state.isPaused ? '' : 'animate-bounce'} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">
                AI ভয়েস রিডার
              </span>
              {isCached && (
                <span className="text-[9px] font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <Download size={8} /> মেমরি ক্যাশড
                </span>
              )}
            </div>
            <h4 className="text-xs font-extrabold text-slate-100 truncate mt-0.5">
              {state.activeTitle}
            </h4>
            <p className="text-[10px] font-semibold text-slate-400 truncate flex items-center gap-1">
              <span>{state.activeSubtitle}</span>
              <span>•</span>
              <span className="text-emerald-400/80">ধাপ {state.currentSegmentIndex + 1}/{state.segments.length}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Play/Pause */}
          <button
            onClick={handlePlayPause}
            className="w-8 h-8 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-all cursor-pointer"
            id="tts-play-pause-btn"
          >
            {state.isPaused ? <Play size={14} className="ml-0.5" /> : <Pause size={14} />}
          </button>

          {/* Stop / Close */}
          <button
            onClick={handleStop}
            className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            id="tts-stop-btn"
          >
            <Square size={12} className="fill-current" />
          </button>

          {/* Expand Toggle */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-all cursor-pointer"
            id="tts-expand-toggle-btn"
          >
            {isExpanded ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
          </button>
        </div>
      </div>

      {/* Expanded Controls Panel */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-slate-800/80 bg-slate-950/40"
            id="tts-expanded-controls"
          >
            <div className="p-4 space-y-4 text-xs font-semibold text-slate-300">
              
              {/* Reading Mode Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Languages size={12} /> পড়ার মোড (Reading Mode)
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {(['ar', 'bn', 'ar_bn', 'ar_bn_en'] as TtsReadingMode[]).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => handleModeChange(mode)}
                      className={`py-1.5 px-2 rounded-xl border text-left text-[10px] font-bold transition-all truncate flex items-center justify-between cursor-pointer ${
                        state.readingMode === mode 
                          ? 'bg-emerald-600/10 border-emerald-500/40 text-emerald-400' 
                          : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-800/50'
                      }`}
                    >
                      <span>{getReadingModeLabel(mode)}</span>
                      {state.readingMode === mode && <Check size={10} />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Speed Slider / Selector */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Sliders size={12} /> পড়ার গতি (Speech Rate)
                </label>
                <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-xl border border-slate-800/50">
                  {speeds.map((sp) => (
                    <button
                      key={sp}
                      onClick={() => handleSpeedChange(sp)}
                      className={`flex-1 py-1 rounded-lg text-[10px] font-bold transition-all text-center cursor-pointer ${
                        state.speed === sp 
                          ? 'bg-emerald-600 text-white shadow-sm' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {sp}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Offline Cache & Caching Trigger */}
              <div className="flex items-center justify-between bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                <div className="space-y-0.5">
                  <h5 className="text-[10px] font-extrabold text-emerald-400 flex items-center gap-1">
                    <CloudLightning size={10} /> ইনস্ট্যান্ট প্লেব্যাক (Instant Playback)
                  </h5>
                  <p className="text-[9px] text-slate-400 leading-relaxed">
                    ডিভাইসের লোকাল স্পিচ ক্যাশে সেভ করুন, সুপার-ফাস্ট চলবে।
                  </p>
                </div>
                <button
                  onClick={handleCacheOffline}
                  disabled={isCached}
                  className={`py-1.5 px-3 rounded-xl flex items-center gap-1.5 text-[10px] font-black transition-all cursor-pointer ${
                    isCached 
                      ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                >
                  {isCached ? <Check size={12} /> : <Download size={12} />}
                  {isCached ? 'ক্যাশড হয়েছে' : 'ক্যাশ করুন'}
                </button>
              </div>

              {/* Voice Tuning (Advanced) */}
              <div className="space-y-2.5 pt-1 border-t border-slate-800/50">
                <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                  <Sparkles size={11} className="text-amber-400" /> কাস্টম ভয়েস নির্বাচন
                </span>
                
                <div className="space-y-2 text-[10px]">
                  {/* Bengali voice */}
                  {availableVoices.bn.length > 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400 shrink-0">বাংলা ভয়েস:</span>
                      <select
                        value={state.selectedBengaliVoice}
                        onChange={(e) => ttsService.setVoice('bn', e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded-lg py-1 px-1.5 text-slate-300 max-w-[200px] outline-none"
                      >
                        {availableVoices.bn.map(v => (
                          <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Arabic voice */}
                  {availableVoices.ar.length > 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400 shrink-0">আরবি ভয়েস:</span>
                      <select
                        value={state.selectedArabicVoice}
                        onChange={(e) => ttsService.setVoice('ar', e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded-lg py-1 px-1.5 text-slate-300 max-w-[200px] outline-none"
                      >
                        {availableVoices.ar.map(v => (
                          <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* English voice */}
                  {availableVoices.en.length > 0 && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400 shrink-0">ইংরেজি ভয়েস:</span>
                      <select
                        value={state.selectedEnglishVoice}
                        onChange={(e) => ttsService.setVoice('en', e.target.value)}
                        className="bg-slate-900 border border-slate-800 rounded-lg py-1 px-1.5 text-slate-300 max-w-[200px] outline-none"
                      >
                        {availableVoices.en.map(v => (
                          <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating alert/settings toast */}
      <AnimatePresence>
        {showSettingsToast && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-md z-50 flex items-center gap-1"
          >
            <CheckCircle2 size={10} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
