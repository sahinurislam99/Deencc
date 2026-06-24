/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Clock, 
  HeartHandshake, 
  Bookmark, 
  Menu, 
  Moon, 
  Sun,
  VolumeX,
  Smartphone,
  MoreVertical,
  BookOpen,
  Calendar,
  Settings,
  Share2,
  Star,
  Info,
  Compass,
  Sparkles,
  HelpCircle,
  ListPlus,
  BookMarked,
  Gift
} from 'lucide-react';

import { INDIA_LOCATION_DATA, getIndiaPrayerTimes, UserLocation } from './data/indiaLocationData';
import { getBengaliHijriDate } from './lib/islamicUtils';
import { fetchOnlineHijriDate } from './lib/hijriService';
import { GlobalAudioEngine } from './types';

import HomeTab from './components/HomeTab';
import QuranTab from './components/QuranTab';
import PrayerTab from './components/PrayerTab';
import DuasTab from './components/DuasTab';
import MoreTab from './components/MoreTab';

import IslamicCalendar from './components/IslamicCalendar';
import SettingsPage from './components/SettingsPage';
import AboutApp from './components/AboutApp';
import DailyHadithModal from './components/DailyHadithModal';
import RateAppModal from './components/RateAppModal';
import AnnouncementsPage from './components/AnnouncementsPage';


export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'quran' | 'prayer' | 'duas' | 'more'>('home');
  const [activeSubSection, setActiveSubSection] = useState<string | null>(null);

  // Controlled subtab state for Duas
  const [duasSubTab, setDuasSubTab] = useState<'duas' | 'kursi'>('duas');

  // Menu popup state
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Overlay state: 'settings' | 'hadith' | 'calendar' | 'about' | 'rate' | 'announcements' | null
  const [currentOverlay, setCurrentOverlay] = useState<'settings' | 'hadith' | 'calendar' | 'about' | 'rate' | 'announcements' | null>(null);

  // Smart floating bottom navigation state & ref
  const mainRef = useRef<HTMLDivElement>(null);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollTop = useRef(0);
  const scrollThreshold = 10;

  const handleScroll = (e: React.UIEvent<HTMLElement>) => {
    // Keep navigation visible at all times per Navigation Fix (Important) request
    if (!isNavVisible) {
      setIsNavVisible(true);
    }
  };

  const handleMainInteraction = () => {
    if (!isNavVisible) {
      setIsNavVisible(true);
    }
  };

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTop = 0;
    }
    setIsNavVisible(true);
    lastScrollTop.current = 0;
  }, [activeTab]);

  const handleMenuOption = (optionId: string) => {
    setIsMenuOpen(false);
    switch (optionId) {
      case 'home':
        setCurrentOverlay(null);
        handleNavigate('home');
        break;
      case 'quran':
        setCurrentOverlay(null);
        handleNavigate('quran');
        break;
      case 'prayer':
        setCurrentOverlay(null);
        handleNavigate('prayer');
        break;
      case 'duas':
        setCurrentOverlay(null);
        handleNavigate('duas');
        setDuasSubTab('duas');
        break;
      case 'kursi':
        setCurrentOverlay(null);
        handleNavigate('duas');
        setDuasSubTab('kursi');
        break;
      case 'surahs':
        setCurrentOverlay(null);
        handleNavigate('quran');
        break;
      case 'janaza':
        setCurrentOverlay(null);
        handleNavigate('more', 'janaza');
        break;
      case 'names':
        setCurrentOverlay(null);
        handleNavigate('more', 'names');
        break;
      case 'tasbih':
        setCurrentOverlay(null);
        handleNavigate('more', 'tasbih');
        break;
      case 'zikir_tracker':
        setCurrentOverlay(null);
        handleNavigate('more', 'zikir_tracker');
        break;
      case 'hadith':
        setCurrentOverlay('hadith');
        break;
      case 'calendar':
        setCurrentOverlay('calendar');
        break;
      case 'settings':
        setCurrentOverlay('settings');
        break;
      case 'about':
        setCurrentOverlay('about');
        break;
      default:
        break;
    }
  };


  // Persistence: Dark Mode
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('deenix_dark_mode');
    return saved ? saved === 'true' : false;
  });

  // Persistence: Hierarchical Location Selection (Country -> State -> District -> Area/Village)
  const [currentLocation, setCurrentLocation] = useState<UserLocation>(() => {
    const saved = localStorage.getItem('deenix_user_location');
    return saved ? JSON.parse(saved) : {
      country: 'India',
      state: 'West Bengal',
      district: 'Paschim Bardhaman',
      area: 'Arati Gram'
    };
  });

  // Persistence: Saved Favorite Locations list
  const [favorites, setFavorites] = useState<UserLocation[]>(() => {
    const saved = localStorage.getItem('deenix_favorites');
    return saved ? JSON.parse(saved) : [
      { country: 'India', state: 'West Bengal', district: 'Paschim Bardhaman', area: 'Arati Gram' },
      { country: 'India', state: 'West Bengal', district: 'Kolkata', area: 'Kolkata Sadar' }
    ];
  });

  // Persistence: Individual Notification Reminders per Prayer
  const [reminders, setReminders] = useState<{ [key: string]: boolean }>(() => {
    const saved = localStorage.getItem('deenix_reminders');
    return saved ? JSON.parse(saved) : { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };
  });

  // Persistence: Advanced Sound/Vibration Notification Config
  const [notificationConfig, setNotificationConfig] = useState(() => {
    const saved = localStorage.getItem('deenix_notification_config');
    return saved ? JSON.parse(saved) : {
      azanReminder: true,
      silentMode: false,
      vibration: true
    };
  });

  // Persistence: Manual Adjustments (Offsets)
  const [manualOffsets, setManualOffsets] = useState<{ [key: string]: number }>(() => {
    const saved = localStorage.getItem('deenix_manual_offsets');
    return saved ? JSON.parse(saved) : { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
  });

  // Persistence: Asr Method (Shafi/Standard vs Hanafi)
  const [asrMethod, setAsrMethod] = useState<'shafi' | 'hanafi'>(() => {
    return (localStorage.getItem('deenix_asr_method') as 'shafi' | 'hanafi') || 'shafi';
  });

  // Persistence: Hijri Adjustment Offset (in days, e.g. -2, -1, 0, +1, +2)
  const [hijriOffset, setHijriOffset] = useState<number>(() => {
    const saved = localStorage.getItem('deenix_hijri_offset');
    return saved ? parseInt(saved, 10) : 0;
  });

  const [hijriSyncTrigger, setHijriSyncTrigger] = useState<number>(0);

  const handleAsrMethodChange = (method: 'shafi' | 'hanafi') => {
    setAsrMethod(method);
    localStorage.setItem('deenix_asr_method', method);
  };

  const handleHijriOffsetChange = (offset: number) => {
    setHijriOffset(offset);
    localStorage.setItem('deenix_hijri_offset', offset.toString());
    // Force recalculate and refresh views
    setHijriSyncTrigger(prev => prev + 1);
  };

  // Centralized Global Audio Player Engine State
  const [audioState, setAudioState] = useState<{
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    volume: number;
    trackId: string | null;
    title: string;
    subtitle: string;
    url: string;
    loading: boolean;
    error: string | null;
  }>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.8,
    trackId: null,
    title: '',
    subtitle: '',
    url: '',
    loading: false,
    error: null
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync audio progress and loading
  useEffect(() => {
    if (!audioState.url) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      return;
    }

    // If url changed, load new Audio
    if (!audioRef.current || audioRef.current.src !== audioState.url) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const audio = new Audio(audioState.url);
      audio.volume = audioState.volume;
      audioRef.current = audio;

      audio.addEventListener('loadstart', () => {
        setAudioState(prev => ({ ...prev, loading: true, error: null }));
      });

      audio.addEventListener('canplay', () => {
        setAudioState(prev => ({ ...prev, loading: false }));
      });

      audio.addEventListener('timeupdate', () => {
        setAudioState(prev => ({ 
          ...prev, 
          currentTime: audio.currentTime, 
          duration: audio.duration || 0 
        }));
      });

      audio.addEventListener('ended', () => {
        setAudioState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
      });

      audio.addEventListener('error', () => {
        setAudioState(prev => ({ 
          ...prev, 
          loading: false, 
          isPlaying: false, 
          error: 'অডিও চালানো যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ চেক করুন।' 
        }));
      });

      // Play
      audio.play()
        .then(() => {
          setAudioState(prev => ({ ...prev, isPlaying: true }));
        })
        .catch(() => {
          setAudioState(prev => ({ 
            ...prev, 
            isPlaying: false, 
            error: 'প্লেব্যাকে ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।' 
          }));
        });
    }
  }, [audioState.url]);

  // Sync volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = audioState.volume;
    }
  }, [audioState.volume]);

  // Sync Play/Pause action
  const handlePlayPauseToggle = () => {
    if (!audioRef.current) return;
    if (audioState.isPlaying) {
      audioRef.current.pause();
      setAudioState(prev => ({ ...prev, isPlaying: false }));
    } else {
      audioRef.current.play()
        .then(() => {
          setAudioState(prev => ({ ...prev, isPlaying: true }));
        })
        .catch(() => {});
    }
  };

  // Stop / Close Track
  const handleStopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setAudioState({
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: audioState.volume,
      trackId: null,
      title: '',
      subtitle: '',
      url: '',
      loading: false,
      error: null
    });
  };

  // Seek
  const handleSeekAudio = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setAudioState(prev => ({ ...prev, currentTime: time }));
    }
  };

  // Play a specific track globally
  const handlePlayGlobalTrack = (trackId: string, url: string, title: string, subtitle: string) => {
    setAudioState(prev => ({
      ...prev,
      trackId,
      url,
      title,
      subtitle,
      currentTime: 0,
      duration: 0,
      loading: true,
      error: null
    }));
  };

  // Native MediaSession Background Playback & Lock Screen Controls integration
  useEffect(() => {
    if ('mediaSession' in navigator && audioState.trackId) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: audioState.title,
        artist: audioState.subtitle || 'Deenix Islamic App',
        album: 'Deenix Devotional Audio',
        artwork: [
          { src: 'https://cdn-icons-png.flaticon.com/512/3661/3661502.png', sizes: '512x512', type: 'image/png' }
        ]
      });

      navigator.mediaSession.setActionHandler('play', () => {
        if (audioRef.current) {
          audioRef.current.play().then(() => {
            setAudioState(prev => ({ ...prev, isPlaying: true }));
          });
        }
      });

      navigator.mediaSession.setActionHandler('pause', () => {
        if (audioRef.current) {
          audioRef.current.pause();
          setAudioState(prev => ({ ...prev, isPlaying: false }));
        }
      });

      navigator.mediaSession.setActionHandler('stop', () => {
        handleStopAudio();
      });

      navigator.mediaSession.setActionHandler('seekto', (details) => {
        if (details.seekTime !== undefined && audioRef.current) {
          audioRef.current.currentTime = details.seekTime;
          setAudioState(prev => ({ ...prev, currentTime: details.seekTime! }));
        }
      });
    }
  }, [audioState.trackId, audioState.title, audioState.subtitle]);

  const globalAudioEngine: GlobalAudioEngine = {
    trackId: audioState.trackId,
    isPlaying: audioState.isPlaying,
    loading: audioState.loading,
    volume: audioState.volume,
    currentTime: audioState.currentTime,
    duration: audioState.duration,
    error: audioState.error,
    playTrack: handlePlayGlobalTrack,
    pauseTrack: handlePlayPauseToggle,
    stopTrack: handleStopAudio,
    seekTrack: handleSeekAudio,
    setVolume: (v: number) => setAudioState(prev => ({ ...prev, volume: v }))
  };

  // Clean up global audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Apply dark mode class to html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('deenix_dark_mode', darkMode.toString());
  }, [darkMode]);

  // Sync Hijri date from internet-based trusted service daily & on mount
  useEffect(() => {
    let active = true;
    const syncHijri = async () => {
      try {
        const today = new Date();
        // Automatically fetch and sync current date and nearby offsets to cache them
        // This ensures maximum accuracy when the app starts and settings change
        await fetchOnlineHijriDate(today, 0);
        if (!active) return;
        setHijriSyncTrigger(prev => prev + 1);

        // Fetch remaining offsets in the background to warm the cache for settings
        for (const offset of [-2, -1, 1, 2]) {
          await fetchOnlineHijriDate(today, offset);
        }
        if (!active) return;
        setHijriSyncTrigger(prev => prev + 1);
      } catch (err) {
        console.error('Failed to sync online Hijri dates:', err);
      }
    };

    syncHijri();
    return () => {
      active = false;
    };
  }, []);

  // Save current location changes
  const handleLocationChange = (loc: UserLocation) => {
    setCurrentLocation(loc);
    localStorage.setItem('deenix_user_location', JSON.stringify(loc));
  };

  // Toggle favorite status of location
  const isFavorite = (loc: UserLocation) => {
    return favorites.some(f => 
      f.country === loc.country && 
      f.state === loc.state && 
      f.district === loc.district && 
      f.area === loc.area
    );
  };

  const handleToggleFavorite = (loc: UserLocation) => {
    let updated;
    if (isFavorite(loc)) {
      updated = favorites.filter(f => 
        !(f.country === loc.country && f.state === loc.state && f.district === loc.district && f.area === loc.area)
      );
    } else {
      updated = [...favorites, loc];
    }
    setFavorites(updated);
    localStorage.setItem('deenix_favorites', JSON.stringify(updated));
  };

  // Toggle dynamic reminders
  const handleToggleReminder = (prayerKey: string) => {
    const updated = { ...reminders, [prayerKey]: !reminders[prayerKey] };
    setReminders(updated);
    localStorage.setItem('deenix_reminders', JSON.stringify(updated));
  };

  // Save and edit offsets
  const handleOffsetChange = (prayerKey: string, value: number) => {
    // Limit adjustments to +/- 30 minutes for safety
    const clamped = Math.min(Math.max(value, -30), 30);
    const updated = { ...manualOffsets, [prayerKey]: clamped };
    setManualOffsets(updated);
    localStorage.setItem('deenix_manual_offsets', JSON.stringify(updated));
  };

  const handleResetOffsets = () => {
    const cleared = { fajr: 0, sunrise: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
    setManualOffsets(cleared);
    localStorage.setItem('deenix_manual_offsets', JSON.stringify(cleared));
  };

  // Update sound and vibration config
  const handleUpdateNotificationConfig = (newConfig: any) => {
    const updated = { ...notificationConfig, ...newConfig };
    setNotificationConfig(updated);
    localStorage.setItem('deenix_notification_config', JSON.stringify(updated));
  };

  // Helper: Deep link routing from Home tab
  const handleNavigate = (tab: any, subSection?: string) => {
    if (tab === 'hadith' || tab === 'calendar' || tab === 'settings') {
      setCurrentOverlay(tab);
      return;
    }
    if (tab === 'updates' || tab === 'announcements') {
      setCurrentOverlay('announcements');
      return;
    }
    setActiveTab(tab);
    if (subSection) {
      setActiveSubSection(subSection);
    } else {
      setActiveSubSection(null);
    }
  };

  // Resolve current coordinates based on state & district
  const findDistrictCoords = (stateName: string, districtName: string) => {
    const state = INDIA_LOCATION_DATA.find(s => s.name === stateName);
    if (state) {
      const dist = state.districts.find(d => d.name === districtName);
      if (dist) {
        return { latitude: dist.latitude, longitude: dist.longitude };
      }
      return { latitude: state.latitude, longitude: state.longitude };
    }
    // Default fallback (West Bengal / Paschim Bardhaman center)
    return { latitude: 23.57, longitude: 87.26 };
  };

  const coords = findDistrictCoords(currentLocation.state, currentLocation.district);

  // Dynamic prayer times calculated using geographic coordinates (offline-first & astronomical accuracy)
  const calculatedTimes = getIndiaPrayerTimes(new Date(), coords.latitude, coords.longitude, asrMethod);

  // Apply manual fine-tuning offsets
  const finalPrayerTimes = { ...calculatedTimes };
  Object.keys(manualOffsets).forEach((key) => {
    const offset = manualOffsets[key] || 0;
    if (offset !== 0) {
      const timeVal = calculatedTimes[key as keyof typeof calculatedTimes];
      if (timeVal) {
        const [h, m] = timeVal.split(':');
        let totalMins = parseInt(h, 10) * 60 + parseInt(m, 10) + offset;
        
        // Wrap around minutes boundary
        if (totalMins < 0) totalMins += 24 * 60;
        
        const newH = Math.floor(totalMins / 60) % 24;
        const newM = totalMins % 60;
        
        finalPrayerTimes[key as keyof typeof finalPrayerTimes] = 
          `${newH.toString().padStart(2, '0')}:${newM.toString().padStart(2, '0')}`;
      }
    }
  });

  return (
    <div className="min-h-screen w-full bg-slate-100 dark:bg-slate-950 flex items-center justify-center sm:py-6" id="deenix-app-outer">
      
      {/* Mobile container centered on desktops */}
      <div className="w-full max-w-md min-h-screen sm:min-h-[850px] sm:max-h-[900px] sm:rounded-3xl shadow-2xl relative bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden sm:border border-slate-200 dark:border-slate-800" id="deenix-mobile-shell">
        
        {/* Top Header Nav */}
        <header 
          className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-5 py-3.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 shadow-xs"
          id="app-top-header"
        >
          <div className="flex items-center gap-2">
            {/* Elegant Golden Dome Emblem */}
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-700 to-emerald-900 text-gold-400 flex items-center justify-center shadow-md shadow-emerald-900/10 border border-gold-500/20">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L15 8L21 9L16.5 13.5L18 19.5L12 16L6 19.5L7.5 13.5L3 9L9 8Z" opacity="0.1"/>
                <path d="M12 4C9.5 4 7 6.5 7 9C7 11.5 12 19 12 19C12 19 17 11.5 17 9C17 6.5 14.5 4 12 4ZM12 11C10.9 11 10 10.1 10 9C10 7.9 10.9 7 12 7C13.1 7 14 7.9 14 9C14 10.1 13.1 11 12 11Z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1">
                Deenix <span className="text-[9px] px-1.5 py-0.25 bg-gold-500/20 text-gold-600 dark:text-gold-400 font-bold rounded-full font-sans">PRO</span>
              </h1>
              <p className="text-[9px] text-slate-400 font-semibold block">{getBengaliHijriDate(new Date(), hijriOffset)}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Sound Profile and Vibration Badges */}
            {notificationConfig.silentMode && (
              <span className="p-1.5 text-red-600 bg-red-100 dark:bg-red-950/40 rounded-lg text-xs" title="নীরব মোড সক্রিয়">
                <VolumeX size={14} />
              </span>
            )}
            {notificationConfig.vibration && !notificationConfig.silentMode && (
              <span className="p-1.5 text-amber-600 bg-amber-100 dark:bg-amber-950/40 rounded-lg text-xs" title="কম্পন সক্রিয়">
                <Smartphone size={14} />
              </span>
            )}

            {/* Mode toggler button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title={darkMode ? 'লাইট মোড অন করুন' : 'ডার্ক মোড অন করুন'}
            >
              {darkMode ? <Sun size={18} className="text-gold-400" /> : <Moon size={18} className="text-slate-600" />}
            </button>

            {/* 3-Dot Menu Dropdown */}
            <div className="relative animate-fade-in" id="three-dot-menu-container">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
                title="মেনু"
              >
                <MoreVertical size={18} />
              </button>

              <AnimatePresence>
                {isMenuOpen && (
                  <>
                    {/* Backdrop to close menu on click outside */}
                    <div 
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsMenuOpen(false)}
                    />
                    
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-xl py-2 z-50 overflow-y-auto max-h-[380px] scrollbar-thin"
                    >
                      {[
                        { id: 'home', label: '🏠 হোম (Home)', icon: Home },
                        { id: 'prayer', label: '⏰ নামাজের সময় (Prayer)', icon: Clock },
                        { id: 'duas', label: '🤲 প্রয়োজনীয় দুআ (Duas)', icon: HeartHandshake },
                        { id: 'kursi', label: '✨ আয়াতুল কুরসি (Kursi)', icon: Sparkles },
                        { id: 'surahs', label: '📖 ছোট সূরাসমূহ (Surahs)', icon: BookOpen },
                        { id: 'janaza', label: '⚰️ জানাজা গাইড (Janaza)', icon: HelpCircle },
                        { id: 'names', label: '🌟 আল্লাহর ৯৯ নাম (Names)', icon: Sparkles },
                        { id: 'tasbih', label: '📿 ডিজিটাল তসবীহ (Tasbih)', icon: Bookmark },
                        { id: 'zikir_tracker', label: '📊 জিকির ট্র্যাকার (Zikir)', icon: ListPlus },
                        { id: 'hadith', label: '📜 আজকের হাদিস (Hadith)', icon: BookMarked },
                        { id: 'calendar', label: '📅 ইসলামিক ক্যালেন্ডার', icon: Calendar },
                        { id: 'settings', label: '⚙️ সেটিংস (Settings)', icon: Settings },
                        { id: 'about', label: 'ℹ️ অ্যাপ পরিচিতি (About)', icon: Info },
                      ].map((opt) => {
                        const Icon = opt.icon;
                        return (
                          <button
                            key={opt.id}
                            onClick={() => handleMenuOption(opt.id)}
                            className="w-full px-4 py-2.5 text-left text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-emerald-500/5 dark:hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-400 flex items-center gap-2.5 transition-colors cursor-pointer"
                          >
                            <Icon size={14} className="text-slate-400 shrink-0" />
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dynamic Center Contents */}
        <main 
          ref={mainRef}
          onScroll={handleScroll}
          onClick={handleMainInteraction}
          onTouchStart={handleMainInteraction}
          className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 scrollbar-thin pb-28"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              {activeTab === 'home' && (
                <HomeTab 
                  onNavigate={handleNavigate} 
                  prayerTimes={finalPrayerTimes} 
                  userLocation={currentLocation}
                  isFavorite={isFavorite(currentLocation)}
                  onToggleFavorite={() => handleToggleFavorite(currentLocation)}
                  favorites={favorites}
                  onSelectLocation={handleLocationChange}
                  hijriOffset={hijriOffset}
                />
              )}
              {activeTab === 'prayer' && (
                <PrayerTab 
                  prayerTimes={finalPrayerTimes} 
                  userLocation={currentLocation}
                  onLocationChange={handleLocationChange}
                  manualOffsets={manualOffsets}
                  onOffsetChange={handleOffsetChange}
                  onResetOffsets={handleResetOffsets}
                  reminders={reminders}
                  onToggleReminder={handleToggleReminder}
                  notificationConfig={notificationConfig}
                  onUpdateNotificationConfig={handleUpdateNotificationConfig}
                  isFavorite={isFavorite(currentLocation)}
                  onToggleFavorite={() => handleToggleFavorite(currentLocation)}
                  favorites={favorites}
                />
              )}
              {activeTab === 'duas' && <DuasTab initialSubTab={duasSubTab} audioEngine={globalAudioEngine} />}
              {activeTab === 'quran' && <QuranTab audioEngine={globalAudioEngine} />}
              {activeTab === 'more' && (
                <MoreTab 
                  activeSubSection={activeSubSection} 
                  onClearSubSection={() => setActiveSubSection(null)} 
                  audioEngine={globalAudioEngine}
                  onNavigate={handleNavigate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Permanently Fixed Solid Bottom Navigation (Viewport Attached) */}
        <div 
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            zIndex: 99999
          }}
          className="flex justify-center bg-white dark:bg-slate-900 border-t border-slate-200/85 dark:border-slate-800/80 shadow-[0_-4px_16px_rgba(0,0,0,0.04)] dark:shadow-[0_-8px_32px_rgba(0,0,0,0.25)]"
          id="app-bottom-nav-container"
        >
          <nav 
            className="w-full max-w-md flex justify-around items-center py-2 px-3 pb-4 pt-2.5"
            id="app-bottom-nav"
          >
            {[
              { id: 'home', label: 'হোম', icon: Home },
              { id: 'prayer', label: 'নামাজ', icon: Clock },
              { id: 'quran', label: 'কুরআন', icon: BookOpen, isFAB: true },
              { id: 'duas', label: 'দুআ', icon: HeartHandshake },
              { id: 'more', label: 'অন্যান্য', icon: Menu },
            ].map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              
              if (tab.isFAB) {
                return (
                  <div key={tab.id} className="relative flex flex-col items-center justify-center -mt-6">
                    <button
                      onClick={() => {
                        handleNavigate(tab.id as any);
                      }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-lg hover:scale-105 active:scale-95 duration-200 border-2 border-white dark:border-slate-900 ${
                        isActive 
                          ? 'bg-gradient-to-tr from-emerald-600 to-teal-500 text-white ring-4 ring-emerald-500/10' 
                          : 'bg-gradient-to-tr from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                      title="কুরআন মাজীদ"
                    >
                      <IconComponent size={20} className={isActive ? 'stroke-[2.5px] text-white animate-pulse' : 'stroke-[2px]'} />
                    </button>
                    <span 
                      className={`text-[9px] mt-1 font-bold transition-all ${
                        isActive 
                          ? 'text-emerald-800 dark:text-emerald-400 font-extrabold' 
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </div>
                );
              }

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    if (tab.id === 'duas') {
                      setDuasSubTab('duas'); // reset to normal duas when tapping bottom bar
                    }
                    handleNavigate(tab.id as any);
                  }}
                  className="flex flex-col items-center justify-center w-14 py-1 rounded-2xl transition-all relative cursor-pointer group"
                >
                  <div 
                    className={`p-1.5 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-emerald-600/10 dark:bg-emerald-400/10 text-emerald-700 dark:text-emerald-400' 
                        : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300'
                    }`}
                  >
                    <IconComponent size={20} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'} />
                  </div>
                  <span 
                    className={`text-[9px] mt-1 font-bold transition-all ${
                      isActive 
                        ? 'text-emerald-800 dark:text-emerald-400 font-extrabold' 
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {tab.label}
                  </span>

                  {/* Golden active dot indicator */}
                  {isActive && (
                    <motion.span 
                      layoutId="activeTabDot"
                      className="absolute top-0 w-1 h-1 rounded-full bg-gold-500"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Dynamic Interactive Overlays inside the mobile frame shell */}
        <AnimatePresence>
          {currentOverlay === 'calendar' && (
            <IslamicCalendar 
              onClose={() => setCurrentOverlay(null)} 
              hijriOffset={hijriOffset}
              onHijriOffsetChange={handleHijriOffsetChange}
            />
          )}
          {currentOverlay === 'settings' && (
            <SettingsPage 
              onClose={() => setCurrentOverlay(null)}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
              currentLocation={currentLocation}
              onLocationChange={handleLocationChange}
              reminders={reminders}
              onToggleReminder={handleToggleReminder}
              notificationConfig={notificationConfig}
              onUpdateNotificationConfig={handleUpdateNotificationConfig}
              asrMethod={asrMethod}
              onAsrMethodChange={handleAsrMethodChange}
              hijriOffset={hijriOffset}
              onHijriOffsetChange={handleHijriOffsetChange}
              audioEngine={globalAudioEngine}
            />
          )}
          {currentOverlay === 'about' && (
            <AboutApp onClose={() => setCurrentOverlay(null)} />
          )}
          {currentOverlay === 'hadith' && (
            <DailyHadithModal onClose={() => setCurrentOverlay(null)} />
          )}
          {currentOverlay === 'rate' && (
            <RateAppModal onClose={() => setCurrentOverlay(null)} />
          )}
          {currentOverlay === 'announcements' && (
            <AnnouncementsPage onClose={() => setCurrentOverlay(null)} />
          )}
        </AnimatePresence>

        {/* Global Floating Player Bar (Spotify style) */}
        <AnimatePresence>
          {audioState.trackId && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="absolute bottom-16 left-4 right-4 bg-slate-900/95 dark:bg-slate-950/95 border border-slate-800 text-white p-3.5 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.3)] z-20 flex flex-col gap-2 backdrop-blur-md"
              id="global-audio-player-bar"
            >
              {/* Progress Slider Bar */}
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono font-bold text-slate-400">
                  {formatDuration(audioState.currentTime)}
                </span>
                <input
                  type="range"
                  min="0"
                  max={audioState.duration || 100}
                  value={audioState.currentTime}
                  onChange={(e) => handleSeekAudio(parseFloat(e.target.value))}
                  className="flex-1 accent-gold-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                />
                <span className="text-[9px] font-mono font-bold text-slate-400">
                  {formatDuration(audioState.duration)}
                </span>
              </div>

              {/* Controls and Track info row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-700 to-emerald-950 flex items-center justify-center border border-emerald-500/10 shrink-0">
                    <span className="text-xs animate-pulse">🔊</span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[11px] font-extrabold text-slate-100 truncate">
                      {audioState.title}
                    </h4>
                    <p className="text-[9px] font-bold text-slate-400 truncate">
                      {audioState.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {/* Volume icon and slider */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] text-slate-400">🔈</span>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={audioState.volume}
                      onChange={(e) => setAudioState(prev => ({ ...prev, volume: parseFloat(e.target.value) }))}
                      className="w-12 h-1 accent-emerald-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>

                  {/* Play/Pause Button */}
                  <button
                    onClick={handlePlayPauseToggle}
                    className="p-1.5 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-white font-extrabold transition-all cursor-pointer"
                  >
                    {audioState.loading ? (
                      <span className="text-[9px] block w-4 h-4 text-center">⏳</span>
                    ) : audioState.isPlaying ? (
                      <span className="text-[9px] block w-4 h-4 text-center">⏸</span>
                    ) : (
                      <span className="text-[9px] block w-4 h-4 text-center">▶</span>
                    )}
                  </button>

                  {/* Stop / Close Button */}
                  <button
                    onClick={handleStopAudio}
                    className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 font-extrabold transition-all cursor-pointer"
                    title="বন্ধ করুন"
                  >
                    <span className="text-[9px] block w-4 h-4 text-center">⏹</span>
                  </button>
                </div>
              </div>

              {audioState.error && (
                <div className="text-[9px] text-red-400 font-bold mt-1 text-center bg-red-950/20 py-1 rounded">
                  {audioState.error}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

function formatDuration(sec: number): string {
  if (isNaN(sec) || !isFinite(sec)) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

