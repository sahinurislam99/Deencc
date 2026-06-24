/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clock, 
  MapPin, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  ChevronDown, 
  Settings, 
  Plus, 
  Minus, 
  Bell, 
  BellOff, 
  AlertCircle,
  Sparkles,
  RotateCcw,
  Star,
  Search,
  X,
  Check,
  Smartphone
} from 'lucide-react';
import { INDIA_LOCATION_DATA, UserLocation, StateInfo, DistrictInfo } from '../data/indiaLocationData';
import { formatTime12h, toBengaliNumber, getActivePrayer } from '../lib/islamicUtils';

interface PrayerTabProps {
  prayerTimes: { [key: string]: string };
  userLocation: UserLocation;
  onLocationChange: (loc: UserLocation) => void;
  manualOffsets: { [key: string]: number };
  onOffsetChange: (prayerKey: string, value: number) => void;
  onResetOffsets: () => void;
  reminders: { [key: string]: boolean };
  onToggleReminder: (prayerKey: string) => void;
  notificationConfig: { azanReminder: boolean, silentMode: boolean, vibration: boolean };
  onUpdateNotificationConfig: (config: any) => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  favorites: UserLocation[];
}

export default function PrayerTab({
  prayerTimes,
  userLocation,
  onLocationChange,
  manualOffsets,
  onOffsetChange,
  onResetOffsets,
  reminders,
  onToggleReminder,
  notificationConfig,
  onUpdateNotificationConfig,
  isFavorite,
  onToggleFavorite,
  favorites
}: PrayerTabProps) {
  const [activePrayerKey, setActivePrayerKey] = useState<string>('');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Location selectors collapse state
  const [showLocationPanel, setShowLocationPanel] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [customAreaText, setCustomAreaText] = useState('');
  const [isAddingCustomArea, setIsAddingCustomArea] = useState(false);

  // Offset/Fine-tuner display state
  const [showAdjustments, setShowAdjustments] = useState(false);

  // Audio Player State
  const [isAzanPlaying, setIsAzanPlaying] = useState(false);
  const [azanLoading, setAzanLoading] = useState(false);
  const [azanError, setAzanError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Vibration visual simulator
  const [isVibrating, setIsVibrating] = useState(false);

  // Constants
  const azanAudioUrl = 'https://download.quranicaudio.com/azan/makkah/azan1.mp3';

  // Tick timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      setActivePrayerKey(getActivePrayer(now, prayerTimes));
    }, 1000);

    setActivePrayerKey(getActivePrayer(new Date(), prayerTimes));
    return () => clearInterval(timer);
  }, [prayerTimes]);

  // Handle Azan Play/Pause
  const handlePlayAzan = () => {
    if (notificationConfig.silentMode) {
      setAzanError('সতর্কতা: আপনার নীরব মোড (Silent Mode) সচল আছে। আজান শুনতে নীরব মোড বন্ধ করুন।');
      return;
    }

    if (isAzanPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsAzanPlaying(false);
    } else {
      setAzanLoading(true);
      setAzanError(null);
      
      // Simulate physical vibration if enabled
      if (notificationConfig.vibration) {
        setIsVibrating(true);
        setTimeout(() => setIsVibrating(false), 2000);
      }

      if (!audioRef.current) {
        audioRef.current = new Audio(azanAudioUrl);
        audioRef.current.preload = 'auto';
        
        // Listeners
        audioRef.current.addEventListener('canplaythrough', () => {
          setAzanLoading(false);
        });
        
        audioRef.current.addEventListener('ended', () => {
          setIsAzanPlaying(false);
        });
        
        audioRef.current.addEventListener('error', (e) => {
          console.error("Azan play error", e);
          setAzanLoading(false);
          setAzanError('আজান অডিও ফাইলটি লোড করা যায়নি। ইন্টারনেট সংযোগ পুনরায় পরীক্ষা করুন।');
          setIsAzanPlaying(false);
        });
      }

      audioRef.current.play()
        .then(() => {
          setAzanLoading(false);
          setIsAzanPlaying(true);
        })
        .catch(err => {
          console.error("Audio playback error", err);
          setAzanLoading(false);
          setAzanError('ব্রাউজার পলিসি বা অডিও সোর্সের কারণে আজান বাজানো সম্ভব হয়নি। দয়া করে পুনরায় চাপুন।');
          setIsAzanPlaying(false);
        });
    }
  };

  // Trigger brief vibration test
  const handleTestVibration = () => {
    if (notificationConfig.vibration) {
      setIsVibrating(true);
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
      setTimeout(() => setIsVibrating(false), 1500);
    }
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Filter States and Districts based on Search Query
  const searchResults: { state: StateInfo, district: DistrictInfo }[] = [];
  if (searchQuery.trim().length > 0) {
    const normalizedQuery = searchQuery.toLowerCase();
    INDIA_LOCATION_DATA.forEach(state => {
      if (state.name.toLowerCase().includes(normalizedQuery) || state.banglaName.includes(normalizedQuery)) {
        // match state -> add all its districts as options
        state.districts.forEach(dist => {
          if (searchResults.length < 5) {
            searchResults.push({ state, district: dist });
          }
        });
      } else {
        // match district name
        state.districts.forEach(dist => {
          if (dist.name.toLowerCase().includes(normalizedQuery) || dist.banglaName.includes(normalizedQuery)) {
            if (searchResults.length < 5) {
              searchResults.push({ state, district: dist });
            }
          }
        });
      }
    });
  }

  // Get active state object
  const activeStateObj = INDIA_LOCATION_DATA.find(s => s.name === userLocation.state) || INDIA_LOCATION_DATA[0];
  // Get active district object
  const activeDistrictObj = activeStateObj.districts.find(d => d.name === userLocation.district) || activeStateObj.districts[0];

  const handleStateChange = (stateName: string) => {
    const newStateObj = INDIA_LOCATION_DATA.find(s => s.name === stateName) || INDIA_LOCATION_DATA[0];
    const defaultDistrict = newStateObj.districts[0];
    const defaultArea = defaultDistrict.areas && defaultDistrict.areas.length > 0 
      ? defaultDistrict.areas[0] 
      : 'Sadar Area';

    onLocationChange({
      country: 'India',
      state: stateName,
      district: defaultDistrict.name,
      area: defaultArea
    });
    setIsAddingCustomArea(false);
  };

  const handleDistrictChange = (districtName: string) => {
    const newDistrictObj = activeStateObj.districts.find(d => d.name === districtName) || activeStateObj.districts[0];
    const defaultArea = newDistrictObj.areas && newDistrictObj.areas.length > 0 
      ? newDistrictObj.areas[0] 
      : 'Sadar Area';

    onLocationChange({
      ...userLocation,
      district: districtName,
      area: defaultArea
    });
    setIsAddingCustomArea(false);
  };

  const handleAreaChange = (areaName: string) => {
    onLocationChange({
      ...userLocation,
      area: areaName
    });
  };

  const handleSaveCustomArea = () => {
    if (customAreaText.trim().length > 0) {
      onLocationChange({
        ...userLocation,
        area: customAreaText.trim()
      });
      setCustomAreaText('');
      setIsAddingCustomArea(false);
    }
  };

  const handleSearchResultClick = (stateName: string, districtName: string) => {
    const targetState = INDIA_LOCATION_DATA.find(s => s.name === stateName);
    if (targetState) {
      const targetDist = targetState.districts.find(d => d.name === districtName);
      const defaultArea = targetDist && targetDist.areas && targetDist.areas.length > 0 
        ? targetDist.areas[0] 
        : 'Sadar Area';

      onLocationChange({
        country: 'India',
        state: stateName,
        district: districtName,
        area: defaultArea
      });
      setSearchQuery('');
    }
  };

  const prayerList = [
    { key: 'fajr', label: 'ফজর (Fajr)', description: 'ভোর', isPrayer: true },
    { key: 'sunrise', label: 'সূর্যোদয় (Sunrise)', description: 'নামায নিষেধ', isPrayer: false },
    { key: 'dhuhr', label: 'যোহর (Dhuhr)', description: 'দুপুর', isPrayer: true },
    { key: 'asr', label: 'আসর (Asr)', description: 'বিকাল', isPrayer: true },
    { key: 'maghrib', label: 'মাগরিব (Maghrib)', description: 'সন্ধ্যা', isPrayer: true },
    { key: 'isha', label: 'এশা (Isha)', description: 'রাত', isPrayer: true },
  ];

  return (
    <div className={`pb-24 pt-4 px-4 max-w-md mx-auto space-y-5 transition-transform ${isVibrating ? 'animate-shake' : ''}`} id="prayer-tab-root">
      
      {/* 1. Header Location Selector Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-4.5 shadow-sm border border-slate-150 dark:border-slate-800/80 space-y-3.5" id="prayer-location-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <MapPin size={16} />
            </div>
            <div>
              <span className="text-[9px] text-slate-400 font-bold block uppercase">নির্বাচিত অবস্থান</span>
              <span className="text-sm font-extrabold text-slate-800 dark:text-slate-200">
                {userLocation.area}, {userLocation.district}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Quick Star Toggle */}
            <button
              onClick={onToggleFavorite}
              className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                isFavorite 
                  ? 'bg-gold-500 text-slate-950 border-gold-400' 
                  : 'text-slate-400 border-slate-100 dark:border-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800/40'
              }`}
            >
              <Star size={13} fill={isFavorite ? 'currentColor' : 'none'} />
            </button>

            <button
              onClick={() => setShowLocationPanel(!showLocationPanel)}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5 cursor-pointer"
            >
              অবস্থান পরিবর্তন <ChevronDown size={12} className={`transition-transform ${showLocationPanel ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Saved Favorites Quick Pills */}
        {favorites.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-50 dark:border-slate-800/40 pt-2.5">
            <span className="text-[8px] text-slate-400 font-bold shrink-0 uppercase mr-1">প্রিয়:</span>
            {favorites.map((fav, i) => (
              <button
                key={i}
                onClick={() => onLocationChange(fav)}
                className={`text-[10px] px-2.5 py-1 rounded-full border transition-all shrink-0 cursor-pointer ${
                  fav.area === userLocation.area && fav.district === userLocation.district
                    ? 'bg-emerald-600 border-emerald-600 text-white font-extrabold shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-850 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                }`}
              >
                📍 {fav.area}
              </button>
            ))}
          </div>
        )}

        {/* Collapse Location Editor Form */}
        <AnimatePresence>
          {showLocationPanel && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-slate-100 dark:border-slate-800/60 pt-3.5 space-y-3.5 text-xs"
            >
              {/* Search Bar */}
              <div className="relative">
                <Search size={14} className="absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="জেলা বা রাজ্য সার্চ করুন (যেমন: Bardhaman, Delhi)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:border-emerald-600 focus:outline-none font-sans font-medium text-slate-800 dark:text-slate-100"
                />
                {searchQuery.length > 0 && (
                  <button onClick={() => setSearchQuery('')} className="absolute right-3 top-2.5 p-0.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full cursor-pointer">
                    <X size={12} className="text-slate-400" />
                  </button>
                )}

                {/* Instant Search Suggestions Dropdown */}
                {searchQuery.trim().length > 0 && (
                  <div className="absolute z-30 left-0 right-0 mt-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl shadow-xl overflow-hidden divide-y divide-slate-150/50 dark:divide-slate-800/40">
                    {searchResults.length > 0 ? (
                      searchResults.map((result, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSearchResultClick(result.state.name, result.district.name)}
                          className="w-full text-left px-4 py-2.5 hover:bg-emerald-600/10 text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-between font-medium"
                        >
                          <div>
                            <span className="font-extrabold text-slate-800 dark:text-slate-100 block">{result.district.banglaName} / {result.district.name}</span>
                            <span className="text-[10px] text-slate-400">{result.state.banglaName} • {result.state.name}</span>
                          </div>
                          <ChevronDown size={12} className="rotate-270 text-slate-400" />
                        </button>
                      ))
                    ) : (
                      <div className="p-4 text-center text-slate-400 font-medium font-sans">
                        কোনো জেলা বা রাজ্য পাওয়া যায়নি
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dropdown Hierarchy Grid */}
              <div className="grid grid-cols-2 gap-3">
                {/* 1. Country Selection (fixed/focused on India) */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase">দেশ (Country)</label>
                  <div className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 rounded-xl font-bold text-slate-500 flex items-center justify-between">
                    <span>🇮🇳 India (ভারত)</span>
                    <Check size={12} className="text-emerald-600" />
                  </div>
                </div>

                {/* 2. State Selection */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase">রাজ্য (State)</label>
                  <div className="relative">
                    <select
                      value={userLocation.state}
                      onChange={(e) => handleStateChange(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl appearance-none focus:outline-none focus:border-emerald-600 font-bold text-slate-700 dark:text-slate-300"
                    >
                      {INDIA_LOCATION_DATA.map((state) => (
                        <option key={state.name} value={state.name}>{state.banglaName}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* 3. District Selection */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase">জেলা (District)</label>
                  <div className="relative">
                    <select
                      value={userLocation.district}
                      onChange={(e) => handleDistrictChange(e.target.value)}
                      className="w-full pl-3 pr-8 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl appearance-none focus:outline-none focus:border-emerald-600 font-bold text-slate-700 dark:text-slate-300"
                    >
                      {activeStateObj.districts.map((dist) => (
                        <option key={dist.name} value={dist.name}>{dist.banglaName}</option>
                      ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* 4. Area/Village Selection */}
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-400 font-extrabold uppercase">এলাকা (Area / Village)</label>
                  {!isAddingCustomArea ? (
                    <div className="relative">
                      <select
                        value={userLocation.area}
                        onChange={(e) => {
                          if (e.target.value === 'ADD_CUSTOM') {
                            setIsAddingCustomArea(true);
                          } else {
                            handleAreaChange(e.target.value);
                          }
                        }}
                        className="w-full pl-3 pr-8 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl appearance-none focus:outline-none focus:border-emerald-600 font-bold text-slate-700 dark:text-slate-300"
                      >
                        {activeDistrictObj.areas?.map((area) => (
                          <option key={area} value={area}>{area}</option>
                        ))}
                        <option value="ADD_CUSTOM" className="text-emerald-600 font-extrabold">+ অন্য এলাকা যোগ করুন</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-2.5 text-slate-400 pointer-events-none" />
                    </div>
                  ) : (
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        placeholder="নাম লিখুন..."
                        value={customAreaText}
                        onChange={(e) => setCustomAreaText(e.target.value)}
                        className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none text-xs font-bold"
                      />
                      <button
                        onClick={handleSaveCustomArea}
                        className="px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold cursor-pointer shrink-0"
                      >
                        যোগ
                      </button>
                      <button
                        onClick={() => setIsAddingCustomArea(false)}
                        className="px-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Today's Prayers List */}
      <div className="space-y-2.5" id="prayer-list-wrapper">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <span className="w-1.5 h-3 bg-emerald-600 rounded-full"></span>
            সালাতের নিখুঁত সময়সূচি
          </h3>
          <button
            onClick={() => setShowAdjustments(!showAdjustments)}
            className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <Settings size={12} /> সময় পরিবর্তন (Fine-Tune)
          </button>
        </div>

        {/* Dynamic Adjustments Panel */}
        <AnimatePresence>
          {showAdjustments && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden bg-emerald-500/5 dark:bg-emerald-950/10 border border-emerald-500/10 rounded-2xl p-4 space-y-3 text-xs"
            >
              <div className="flex items-center justify-between pb-2 border-b border-emerald-500/10">
                <span className="font-bold text-slate-700 dark:text-slate-300">মসজিদের সাথে সময় মেলান (মিনিট)</span>
                <button
                  onClick={onResetOffsets}
                  className="text-[10px] font-bold text-red-600 dark:text-red-400 flex items-center gap-0.5"
                >
                  <RotateCcw size={10} /> রিসেট
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {prayerList.map((p) => (
                  <div key={p.key} className="flex items-center justify-between bg-white dark:bg-slate-950 p-2 rounded-xl border border-slate-100 dark:border-slate-800/50">
                    <span className="font-semibold text-slate-600 dark:text-slate-400 truncate">{p.key === 'sunrise' ? 'সূর্যোদয়' : p.label.split(' ')[0]}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onOffsetChange(p.key, (manualOffsets[p.key] || 0) - 1)}
                        className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 cursor-pointer text-slate-600 dark:text-slate-400"
                      >
                        <Minus size={10} />
                      </button>
                      <span className="font-mono font-bold w-6 text-center text-emerald-700 dark:text-emerald-400">
                        {toBengaliNumber((manualOffsets[p.key] || 0) >= 0 ? `+${manualOffsets[p.key] || 0}` : manualOffsets[p.key] || 0)}
                      </span>
                      <button
                        onClick={() => onOffsetChange(p.key, (manualOffsets[p.key] || 0) + 1)}
                        className="p-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 cursor-pointer text-slate-600 dark:text-slate-400"
                      >
                        <Plus size={10} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Times Cards Grid */}
        <div className="space-y-2">
          {prayerList.map((p) => {
            const isActive = activePrayerKey === p.key;
            const timeValue = prayerTimes[p.key];
            const hasAdjustment = (manualOffsets[p.key] || 0) !== 0;

            return (
              <div
                key={p.key}
                className={`relative flex items-center justify-between px-4 py-3.5 rounded-2xl shadow-xs transition-all duration-300 border ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-800 to-emerald-950 text-white border-gold-500/30 shadow-md animate-pulse-gold z-10'
                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800/85 hover:border-emerald-500/10'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold-400 rounded-l-2xl"></div>
                )}

                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center ${
                    isActive 
                      ? 'bg-gold-500/20 text-gold-300' 
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400'
                  }`}>
                    {isActive ? '✨' : '🕌'}
                  </div>
                  <div>
                    <h4 className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>
                      {p.label}
                    </h4>
                    <span className={`text-[9px] font-medium block ${isActive ? 'text-emerald-200' : 'text-slate-400'}`}>
                      {p.description} {hasAdjustment && `(অফসেট ${manualOffsets[p.key] > 0 ? '+' : ''}${manualOffsets[p.key]} মি.)`}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`font-mono text-sm font-extrabold ${isActive ? 'text-gold-300' : 'text-slate-700 dark:text-slate-300'}`}>
                    {formatTime12h(timeValue)}
                  </span>
                  
                  {p.isPrayer && (
                    <button
                      onClick={() => onToggleReminder(p.key)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? reminders[p.key] ? 'text-gold-300 bg-gold-500/20' : 'text-emerald-400'
                          : reminders[p.key]
                            ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'text-slate-300 hover:text-slate-400'
                      }`}
                      title={reminders[p.key] ? 'রিমাইন্ডার সচল' : 'রিমাইন্ডার বন্ধ'}
                    >
                      {reminders[p.key] ? <Bell size={14} /> : <BellOff size={14} />}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Notification Profiles Controls (Silent, Vibration, Azan play test) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-150 dark:border-slate-800/80 space-y-4" id="prayer-notifications-settings">
        <div className="flex items-center gap-1.5 border-b border-slate-50 dark:border-slate-800/40 pb-2.5">
          <span className="w-1.5 h-3 bg-gold-500 rounded-full"></span>
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 uppercase tracking-wider">রিমাইন্ডার ও নোটিফিকেশন কনফিগারেশন</h4>
        </div>

        {/* Toggles List */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          {/* Silent Mode option */}
          <button
            onClick={() => {
              onUpdateNotificationConfig({ silentMode: !notificationConfig.silentMode });
              if (isAzanPlaying) {
                if (audioRef.current) audioRef.current.pause();
                setIsAzanPlaying(false);
              }
            }}
            className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
              notificationConfig.silentMode
                ? 'bg-red-500/5 dark:bg-red-950/10 border-red-500/30 text-red-600 dark:text-red-400 font-extrabold'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-850/60 text-slate-600 dark:text-slate-400'
            }`}
          >
            <div className="flex items-center gap-2">
              <VolumeX size={14} />
              <span>নীরব মোড (Silent)</span>
            </div>
            <span className={`w-2 h-2 rounded-full ${notificationConfig.silentMode ? 'bg-red-500 animate-pulse' : 'bg-slate-300'}`}></span>
          </button>

          {/* Vibration option */}
          <button
            onClick={() => {
              onUpdateNotificationConfig({ vibration: !notificationConfig.vibration });
              // Quick test vibration feedback
              if (!notificationConfig.vibration) {
                setTimeout(() => handleTestVibration(), 100);
              }
            }}
            className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer ${
              notificationConfig.vibration
                ? 'bg-amber-500/5 dark:bg-amber-950/10 border-amber-500/30 text-amber-600 dark:text-amber-400 font-extrabold'
                : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-850/60 text-slate-600 dark:text-slate-400'
            }`}
          >
            <div className="flex items-center gap-2">
              <Smartphone size={14} />
              <span>কম্পন (Vibration)</span>
            </div>
            <span className={`w-2 h-2 rounded-full ${notificationConfig.vibration ? 'bg-amber-500 animate-pulse' : 'bg-slate-300'}`}></span>
          </button>
        </div>

        {/* Azan siren play/pause widget */}
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-2xl p-4.5 border border-gold-500/20 relative overflow-hidden flex items-center justify-between gap-4">
          <div className="space-y-1 relative z-10 max-w-[70%]">
            <span className="text-[8px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 bg-gold-500/20 text-gold-300 rounded-full">আজান রিমাইন্ডার টেস্ট</span>
            <h5 className="text-xs font-bold text-white">মক্কার কাবা শরীফের আজান শুনুন</h5>
            <p className="text-[9px] text-emerald-100/80 leading-relaxed font-semibold">সালাতের পূর্বে চমৎকার সুরেলা আজান শোনার জন্য রিমাইন্ডার টেস্ট করুন।</p>
          </div>

          <div className="flex flex-col items-center gap-1 shrink-0 relative z-10">
            <button
              onClick={handlePlayAzan}
              disabled={azanLoading}
              className={`w-11 h-11 flex items-center justify-center rounded-full bg-gold-500 text-slate-950 shadow-md transition-all hover:scale-105 cursor-pointer disabled:opacity-50 ${isAzanPlaying ? 'animate-bounce' : ''}`}
            >
              {azanLoading ? (
                <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
              ) : isAzanPlaying ? (
                <Pause size={18} fill="currentColor" />
              ) : (
                <Play size={18} className="ml-0.5" fill="currentColor" />
              )}
            </button>
            <span className="text-[8px] text-gold-300 font-extrabold">
              {isAzanPlaying ? 'বাজছে...' : 'টেস্ট প্লে'}
            </span>
          </div>
        </div>

        {/* Azan Error Info */}
        {azanError && (
          <div className="p-2.5 bg-red-950/40 border border-red-500/20 rounded-xl flex items-center gap-1.5 text-[9px] text-red-200 leading-tight font-medium">
            <AlertCircle size={11} className="shrink-0 text-red-400" />
            <p>{azanError}</p>
          </div>
        )}
      </div>

    </div>
  );
}
