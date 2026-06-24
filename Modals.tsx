/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Compass, 
  MapPin, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Check, 
  ChevronDown, 
  Moon, 
  Sun, 
  Languages, 
  Download, 
  Upload, 
  Trash2, 
  Star, 
  Share2, 
  Copy, 
  Info, 
  Calendar, 
  Smartphone,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  RefreshCw,
  Mail,
  User,
  ShieldCheck,
  Award
} from 'lucide-react';
import { INDIA_LOCATION_DATA, UserLocation, StateInfo, DistrictInfo } from '../data/indiaLocationData';
import { toBengaliNumber, getBengaliHijriDate } from '../lib/islamicUtils';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

// Global Reusable Modal Wrapper
export function BaseModal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" id={`modal-${title.replace(/\s+/g, '-').toLowerCase()}`}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.35, bounce: 0.15 }}
            className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl relative flex flex-col overflow-hidden max-h-[85vh] z-10"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <span className="w-1.5 h-3 bg-emerald-600 rounded-full" />
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer active:scale-95"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// 2. Settings Modal
interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  userLocation: UserLocation;
  onLocationChange: (loc: UserLocation) => void;
  notificationConfig: { azanReminder: boolean; silentMode: boolean; vibration: boolean };
  onUpdateNotificationConfig: (config: any) => void;
  reminders: { [key: string]: boolean };
  onToggleReminder: (prayerKey: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  userLocation,
  onLocationChange,
  notificationConfig,
  onUpdateNotificationConfig,
  reminders,
  onToggleReminder,
  darkMode,
  setDarkMode
}: SettingsProps) {
  // Location selection states
  const [selectedState, setSelectedState] = useState(userLocation.state);
  const [selectedDistrict, setSelectedDistrict] = useState(userLocation.district);
  const [selectedArea, setSelectedArea] = useState(userLocation.area);
  const [customArea, setCustomArea] = useState('');
  const [isCustomAreaMode, setIsCustomAreaMode] = useState(false);
  const [selectedLang, setSelectedLang] = useState<'bn' | 'en'>('bn');

  // Azan playing preview states
  const [selectedAzan, setSelectedAzan] = useState<string>(() => {
    return localStorage.getItem('deenix_azan_sound_id') || 'makkah_1';
  });
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const previewAudioRef = useRef<HTMLAudioElement | null>(null);

  const AZAN_SOUNDS = [
    { id: 'makkah_1', name: 'মক্কার চমৎকার আজান (হাফেজ মোস্তফা)', url: 'https://download.quranicaudio.com/azan/makkah/azan1.mp3' },
    { id: 'makkah_2', name: 'কাবা শরিফ ঐতিহ্যবাহী আজান', url: 'https://download.quranicaudio.com/azan/makkah/azan2.mp3' },
  ];

  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    const stateData = INDIA_LOCATION_DATA.find(s => s.name === stateName);
    if (stateData && stateData.districts.length > 0) {
      const firstDist = stateData.districts[0];
      setSelectedDistrict(firstDist.name);
      if (firstDist.areas && firstDist.areas.length > 0) {
        setSelectedArea(firstDist.areas[0]);
        setIsCustomAreaMode(false);
      } else {
        setIsCustomAreaMode(true);
      }
    }
  };

  const handleDistrictChange = (distName: string) => {
    setSelectedDistrict(distName);
    const stateData = INDIA_LOCATION_DATA.find(s => s.name === selectedState);
    if (stateData) {
      const distData = stateData.districts.find(d => d.name === distName);
      if (distData && distData.areas && distData.areas.length > 0) {
        setSelectedArea(distData.areas[0]);
        setIsCustomAreaMode(false);
      } else {
        setIsCustomAreaMode(true);
      }
    }
  };

  const handleSaveLocation = () => {
    const finalArea = isCustomAreaMode ? (customArea.trim() || 'Custom Area') : selectedArea;
    const newLoc: UserLocation = {
      country: 'India',
      state: selectedState,
      district: selectedDistrict,
      area: finalArea
    };
    onLocationChange(newLoc);
    alert('অবস্থান সফলভাবে পরিবর্তন করা হয়েছে!');
  };

  // Preview Azan
  const togglePreviewAzan = (azanId: string, url: string) => {
    if (previewPlaying && selectedAzan === azanId) {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
      setPreviewPlaying(false);
    } else {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
      setSelectedAzan(azanId);
      localStorage.setItem('deenix_azan_sound_id', azanId);
      
      previewAudioRef.current = new Audio(url);
      previewAudioRef.current.volume = 0.5; // low volume preview
      setPreviewPlaying(true);
      
      previewAudioRef.current.play().catch(e => {
        console.error(e);
        setPreviewPlaying(false);
      });
      
      previewAudioRef.current.addEventListener('ended', () => {
        setPreviewPlaying(false);
      });
    }
  };

  useEffect(() => {
    return () => {
      if (previewAudioRef.current) {
        previewAudioRef.current.pause();
      }
    };
  }, []);

  // Backup & Restore
  const handleBackup = () => {
    try {
      const keys = [
        'deenix_dark_mode',
        'deenix_user_location',
        'deenix_favorites',
        'deenix_reminders',
        'deenix_notification_config',
        'deenix_manual_offsets',
        'deenix_custom_zikirs',
        'deenix_azan_sound_id'
      ];
      const data: { [key: string]: string | null } = {};
      keys.forEach(k => {
        data[k] = localStorage.getItem(k);
      });

      const jsonStr = JSON.stringify(data);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `deenix_backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      alert('ব্যাকআপ তৈরি করতে ব্যর্থ হয়েছে।');
    }
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        Object.keys(data).forEach(key => {
          if (data[key] !== null) {
            localStorage.setItem(key, data[key]);
          }
        });
        alert('ডেটা সফলভাবে রিস্টোর হয়েছে! অ্যাপটি এখন রিলোড হবে।');
        window.location.reload();
      } catch (err) {
        alert('ত্রুটি: ব্যাকআপ ফাইলটি সঠিক নয় বা করাপ্টেড!');
      }
    };
    reader.readAsText(file);
  };

  const handleClearData = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে সমস্ত কাস্টম ডেটা, যিকির এবং অবস্থান মুছতে চান? এটি পুনরুদ্ধার করা যাবে না।')) {
      if (window.confirm('পুনরায় নিশ্চিত করুন: সমস্ত অ্যাপ ডেটা মুছে ফেলা হবে!')) {
        localStorage.clear();
        alert('সমস্ত ডেটা মুছে ফেলা হয়েছে। অ্যাপটি রিসেট করা হচ্ছে।');
        window.location.reload();
      }
    }
  };

  const stateData = INDIA_LOCATION_DATA.find(s => s.name === selectedState) || INDIA_LOCATION_DATA[0];
  const distData = stateData.districts.find(d => d.name === selectedDistrict) || stateData.districts[0];

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="সেটিংস ও কনফিগারেশন">
      <div className="space-y-6 text-left" id="settings-panel-root">
        
        {/* 1. Location Settings Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <MapPin size={14} /> অবস্থান পরিবর্তন করুন
          </h4>
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3.5">
            {/* State Picker */}
            <div>
              <label className="text-[10px] text-slate-400 font-bold block mb-1">রাজ্য (State)</label>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:border-emerald-500 font-bold"
              >
                {INDIA_LOCATION_DATA.map(st => (
                  <option key={st.name} value={st.name}>{st.banglaName} ({st.name})</option>
                ))}
              </select>
            </div>

            {/* District Picker */}
            <div>
              <label className="text-[10px] text-slate-400 font-bold block mb-1">জেলা (District)</label>
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:border-emerald-500 font-bold"
              >
                {stateData.districts.map(dt => (
                  <option key={dt.name} value={dt.name}>{dt.banglaName} ({dt.name})</option>
                ))}
              </select>
            </div>

            {/* Area Picker */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[10px] text-slate-400 font-bold">এলাকা / গ্রাম (Area)</label>
                <button
                  type="button"
                  onClick={() => setIsCustomAreaMode(!isCustomAreaMode)}
                  className="text-[9px] font-black text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  {isCustomAreaMode ? 'তালিকা থেকে খুঁজুন' : 'নিজস্ব নাম লিখুন'}
                </button>
              </div>

              {isCustomAreaMode ? (
                <input
                  type="text"
                  placeholder="আপনার গ্রামের নাম লিখুন..."
                  value={customArea}
                  onChange={(e) => setCustomArea(e.target.value)}
                  className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:border-emerald-500 font-semibold"
                />
              ) : (
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-200 focus:border-emerald-500 font-bold"
                >
                  {(distData.areas || ["Default District Center"]).map(ar => (
                    <option key={ar} value={ar}>{ar}</option>
                  ))}
                </select>
              )}
            </div>

            <button
              onClick={handleSaveLocation}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2 rounded-xl transition-all cursor-pointer shadow-xs active:scale-98 flex items-center justify-center gap-1.5"
            >
              <Check size={14} className="stroke-[2.5px]" /> সংরক্ষণ করুন
            </button>
          </div>
        </div>

        {/* 2. Notification Config Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Volume2 size={14} /> নামাজ নোটিফিকেশন সেটিংস
          </h4>
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3">
            {/* Silent mode */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">নীরব মোড (Silent Mode)</h5>
                <p className="text-[9px] text-slate-400 font-medium">আজানের সমস্ত অডিও সাউন্ড এবং নোটিফিকেশন অ্যালার্ট বন্ধ থাকবে।</p>
              </div>
              <button
                onClick={() => onUpdateNotificationConfig({ silentMode: !notificationConfig.silentMode })}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                  notificationConfig.silentMode ? 'bg-red-500' : 'bg-slate-300 dark:bg-slate-800'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform duration-200 ${
                  notificationConfig.silentMode ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Vibration */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">কম্পন অ্যালার্ট (Vibration feedback)</h5>
                <p className="text-[9px] text-slate-400 font-medium">নামাজের সময় এবং বোতাম প্রেস বা যিকিরের সময় ভাইব্রেশন হবে।</p>
              </div>
              <button
                onClick={() => onUpdateNotificationConfig({ vibration: !notificationConfig.vibration })}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                  notificationConfig.vibration ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-800'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform duration-200 ${
                  notificationConfig.vibration ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Azan Notification active */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">আজান রিমাইন্ডার অন</h5>
                <p className="text-[9px] text-slate-400 font-medium">নামাজের ওয়াক্ত শুরু হওয়ার সাথে সাথে আজানের রিমাইন্ডার পাবেন।</p>
              </div>
              <button
                onClick={() => onUpdateNotificationConfig({ azanReminder: !notificationConfig.azanReminder })}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                  notificationConfig.azanReminder ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-800'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform duration-200 ${
                  notificationConfig.azanReminder ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Individual Prayer Toggles */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-[10px] text-slate-400 font-bold block mb-2">ওয়াক্তভিত্তিক রিমাইন্ডারসমূহ:</label>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(reminders).map((pKey) => (
                  <button
                    key={pKey}
                    onClick={() => onToggleReminder(pKey)}
                    className={`flex items-center justify-between p-2 rounded-xl text-xs font-bold border transition-all ${
                      reminders[pKey] 
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-500/20 text-emerald-700 dark:text-emerald-400' 
                        : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850 text-slate-400'
                    }`}
                  >
                    <span className="capitalize">{pKey === 'dhuhr' ? 'যোহর' : pKey === 'fajr' ? 'ফজর' : pKey === 'asr' ? 'আসর' : pKey === 'maghrib' ? 'মাগরিব' : pKey === 'isha' ? 'ইশা' : pKey}</span>
                    <span className="text-[9px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded-md">
                      {reminders[pKey] ? 'অন' : 'অফ'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Azan Selection Section */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <VolumeX size={14} /> আজানের সুর নির্বাচন
          </h4>
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-2">
            {AZAN_SOUNDS.map((sound) => {
              const isSelected = selectedAzan === sound.id;
              const isCurrentPlaying = previewPlaying && selectedAzan === sound.id;
              
              return (
                <div 
                  key={sound.id}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                    isSelected 
                      ? 'bg-emerald-50/50 dark:bg-slate-900 border-emerald-500/25 text-slate-800 dark:text-slate-100' 
                      : 'bg-white dark:bg-slate-900/60 border-slate-100 dark:border-slate-850 text-slate-500'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-3">
                    <h5 className="text-[11px] font-extrabold truncate">{sound.name}</h5>
                    <p className="text-[9px] text-slate-400 mt-0.5 font-medium">ওয়াক্ত শুরুর সাথে সাথে বাজবে</p>
                  </div>
                  
                  <div className="flex items-center gap-1.5">
                    {/* Play/Pause Preview */}
                    <button
                      onClick={() => togglePreviewAzan(sound.id, sound.url)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isCurrentPlaying 
                          ? 'bg-red-50 dark:bg-red-950 border-red-200 text-red-600' 
                          : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {isCurrentPlaying ? <Pause size={12} /> : <Play size={12} />}
                    </button>

                    {/* Active Check */}
                    <button
                      onClick={() => {
                        setSelectedAzan(sound.id);
                        localStorage.setItem('deenix_azan_sound_id', sound.id);
                      }}
                      className={`p-1.5 rounded-lg border transition-all ${
                        isSelected 
                          ? 'bg-emerald-600 border-emerald-600 text-white' 
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                      }`}
                    >
                      <Check size={12} className={isSelected ? 'stroke-[3px]' : ''} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. Display & Language Settings */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sun size={14} /> ডিসপ্লে ও ভাষা সেটিংস
          </h4>
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3">
            {/* Dark mode */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">ডার্ক মোড (Dark Mode)</h5>
                <p className="text-[9px] text-slate-400 font-medium">চোখের সুরক্ষায় এবং গভীর রাতের আরামদায়ক ব্যবহারের জন্য।</p>
              </div>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-colors duration-200 focus:outline-none cursor-pointer ${
                  darkMode ? 'bg-emerald-600' : 'bg-slate-300 dark:bg-slate-800'
                }`}
              >
                <div className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform duration-200 ${
                  darkMode ? 'translate-x-4.5' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Language Selection */}
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-xs font-extrabold text-slate-700 dark:text-slate-200">ভাষা নির্বাচন (Language)</h5>
                <p className="text-[9px] text-slate-400 font-medium">অ্যাপটির মূল কন্টেন্ট ও অনুবাদের ভাষা নির্ধারণ করুন।</p>
              </div>
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value as any)}
                className="text-[11px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 font-bold text-slate-700 dark:text-slate-300 cursor-pointer"
              >
                <option value="bn">বাংলা (Bengali)</option>
                <option value="en">English (ইংরেজি)</option>
              </select>
            </div>
          </div>
        </div>

        {/* 5. Backup, Restore & Reset */}
        <div className="space-y-3">
          <h4 className="text-xs font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Download size={14} /> ডেটা ব্যাকআপ ও রিসেট
          </h4>
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-3">
            <p className="text-[9px] text-slate-400 font-medium leading-relaxed">
              ডিউনিক্স আপনার গোপনীয়তাকে সম্মান করে, তাই আপনার তথ্য সুরক্ষিত অন-ডিভাইসে সংরক্ষিত থাকে। প্রয়োজনে আপনার যিকির সংখ্যা এবং সেটিংস ফাইল ব্যাকআপ নিয়ে রাখুন।
            </p>
            
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleBackup}
                className="flex items-center justify-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-850 py-2.5 px-3 rounded-xl text-[10px] font-black transition-all cursor-pointer active:scale-95"
              >
                <Download size={12} className="text-emerald-600" /> ব্যাকআপ ডাউনলোড
              </button>

              <label
                className="flex items-center justify-center gap-1.5 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-850 py-2.5 px-3 rounded-xl text-[10px] font-black transition-all cursor-pointer active:scale-95 text-center"
              >
                <Upload size={12} className="text-amber-500" /> রিস্টোর আপলোড
                <input
                  type="file"
                  accept=".json"
                  onChange={handleRestore}
                  className="hidden"
                />
              </label>
            </div>

            <button
              onClick={handleClearData}
              className="w-full flex items-center justify-center gap-1.5 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-950/30 py-2 rounded-xl text-[10px] font-black transition-all cursor-pointer active:scale-95 mt-1"
            >
              <Trash2 size={12} /> সমস্ত অ্যাপ ডেটা মুছুন (Reset App)
            </button>
          </div>
        </div>

      </div>
    </BaseModal>
  );
}

// 3. Islamic Calendar Modal
interface CalendarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function IslamicCalendarModal({ isOpen, onClose }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Dual months names
  const englishMonths = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const banglaMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];

  const banglaWeekDays = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

  // Islamic Events database for 1447 - 1448 AH (2026 CE)
  const ISLAMIC_EVENTS_2026 = [
    { name: 'শবে মেরাজ (Shab-e-Meraj)', hijriDate: '২৭ রজব, ১৪৪৭', engDate: '১৫ ফেব্রুয়ারি, ২০২৬', status: 'passed' },
    { name: 'শবে বরাত (Shab-e-Barat)', hijriDate: '১৫ শাবান, ১৪৪৭', engDate: '৫ মার্চ, ২০২৬', status: 'passed' },
    { name: 'পবিত্র রমজান শুরু (Ramadan Begins)', hijriDate: '১ রমজান, ১৪৪৭', engDate: '২০ মার্চ, ২০২৬', status: 'passed' },
    { name: 'শবে কদর (Shab-e-Qadr)', hijriDate: '২৭ রমজান, ১৪৪৭', engDate: '১৫ এপ্রিল, ২০২৬', status: 'passed' },
    { name: 'পবিত্র ঈদুল ফিতর (Eid-ul-Fitr)', hijriDate: '১ শাওয়াল, ১৪৪৭', engDate: '১৯ মার্চ, ২০২৬', status: 'passed' },
    { name: 'আরাফাহ দিবস (Day of Arafah)', hijriDate: '৯ জিলহজ্জ, ১৪৪৭', engDate: '২৪ জুন, ২০২৬', status: 'active', isToday: true },
    { name: 'পবিত্র ঈদুল আজহা (Eid-ul-Adha)', hijriDate: '১০ জিলহজ্জ, ১৪৪৭', engDate: '২৫ জুন, ২০২৬', status: 'upcoming', isTomorrow: true },
    { name: 'মহররম (নতুন হিজরি বছর ১৪৪৮ শুরু)', hijriDate: '১ মহররম, ১৪৪৮', engDate: '১৬ জুলাই, ২০২৬', status: 'upcoming' },
    { name: 'পবিত্র আশুরা (Ashura Day)', hijriDate: '১০ মহররম, ১৪৪৮', engDate: '২৫ জুলাই, ২০২৬', status: 'upcoming' },
    { name: 'ঈদে মিলাদুন্নবী (Milad-un-Nabi)', hijriDate: '১২ রবিউল আউয়াল, ১৪৪৮', engDate: '২৪ সেপ্টেম্বর, ২০২৬', status: 'upcoming' },
  ];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const activeYear = currentDate.getFullYear();
  const activeMonth = currentDate.getMonth();
  const totalDays = getDaysInMonth(activeYear, activeMonth);
  const startDayOffset = getFirstDayOfMonth(activeYear, activeMonth);

  // Generate calendar cells
  const cells = [];
  // Offsets from previous month
  for (let i = 0; i < startDayOffset; i++) {
    cells.push(null);
  }
  // Days of current month
  for (let d = 1; d <= totalDays; d++) {
    cells.push(new Date(activeYear, activeMonth, d));
  }

  // Parse Hijri date to get the numeric day value only
  const getHijriDayNumOnly = (date: Date): string => {
    try {
      const hijriStr = getBengaliHijriDate(date);
      const firstWord = hijriStr.split(' ')[0];
      return firstWord; // E.g. "৯"
    } catch(e) {
      return '১';
    }
  };

  const today = new Date();
  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="ইসলামিক ও ইংরেজি ক্যালেন্ডার">
      <div className="space-y-5 text-left" id="islamic-calendar-root">
        
        {/* Calendar Nav Header */}
        <div className="flex items-center justify-between bg-emerald-50 dark:bg-slate-950 border border-emerald-100 dark:border-slate-800/85 p-3 rounded-2xl">
          <button
            onClick={handlePrevMonth}
            className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-slate-900 text-emerald-800 dark:text-emerald-400 transition-colors shadow-xs cursor-pointer active:scale-95"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="text-center">
            <h4 className="text-xs font-black text-slate-800 dark:text-slate-100 font-sans tracking-wide">
              {banglaMonths[activeMonth]} {toBengaliNumber(activeYear)}
            </h4>
            <p className="text-[9px] text-emerald-700 dark:text-emerald-400 font-extrabold mt-0.5">
              {englishMonths[activeMonth]} {activeYear}
            </p>
          </div>

          <button
            onClick={handleNextMonth}
            className="p-1.5 rounded-xl hover:bg-white dark:hover:bg-slate-900 text-emerald-800 dark:text-emerald-400 transition-colors shadow-xs cursor-pointer active:scale-95"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Calendar Grid Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-3 border border-slate-100 dark:border-slate-850 shadow-xs">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
            {banglaWeekDays.map((day, idx) => (
              <span 
                key={day} 
                className={`text-[10px] font-extrabold ${idx === 5 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'}`}
              >
                {day}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1.5">
            {cells.map((cellDate, idx) => {
              if (cellDate === null) {
                return <div key={`empty-${idx}`} className="aspect-square bg-slate-50/20 dark:bg-slate-950/10 rounded-xl" />;
              }

              const isCurrentToday = isSameDay(cellDate, today);
              const hijriDay = getHijriDayNumOnly(cellDate);

              return (
                <div
                  key={cellDate.toISOString()}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center relative p-1.5 border transition-all ${
                    isCurrentToday 
                      ? 'bg-gradient-to-tr from-emerald-600 to-emerald-700 text-white border-emerald-600 shadow-md shadow-emerald-600/10' 
                      : 'bg-slate-50/50 dark:bg-slate-950/20 hover:bg-slate-100 dark:hover:bg-slate-900 border-slate-100 dark:border-slate-850 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {/* English date (top left) */}
                  <span className={`text-[10px] font-black ${isCurrentToday ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>
                    {toBengaliNumber(cellDate.getDate())}
                  </span>
                  
                  {/* Hijri date (bottom right) */}
                  <span className={`text-[8px] font-bold ${isCurrentToday ? 'text-gold-300' : 'text-emerald-600 dark:text-emerald-500'}`}>
                    {hijriDay}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2026/1447 Islamic Festivals list */}
        <div className="space-y-2">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={11} className="text-amber-500" /> গুরুত্বপূর্ণ ইসলামিক দিন ও উৎসবসমূহ
          </h5>
          
          <div className="max-h-48 overflow-y-auto space-y-2 border border-slate-100 dark:border-slate-850 p-2 rounded-2xl bg-slate-50 dark:bg-slate-950/40 scrollbar-thin">
            {ISLAMIC_EVENTS_2026.map((ev, idx) => {
              const highlight = ev.isToday ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900/60 ring-2 ring-gold-500/10' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-850';
              return (
                <div key={idx} className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all ${highlight}`}>
                  <div className="min-w-0 pr-2">
                    <h6 className="font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      {ev.isToday && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping shrink-0" />}
                      {ev.isTomorrow && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />}
                      {ev.name}
                    </h6>
                    <p className="text-[9px] text-slate-400 mt-0.5 font-medium">ইংরেজি: {ev.engDate} • হিজরি: {ev.hijriDate}</p>
                  </div>
                  
                  <span className={`text-[8px] px-2 py-0.5 font-bold rounded-full ${
                    ev.isToday 
                      ? 'bg-amber-500 text-white font-extrabold' 
                      : ev.isTomorrow 
                        ? 'bg-emerald-600 text-white font-extrabold animate-pulse'
                        : ev.status === 'passed' 
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400' 
                          : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                  }`}>
                    {ev.isToday ? 'আজ' : ev.isTomorrow ? 'আগামীকাল' : ev.status === 'passed' ? 'অতিক্রান্ত' : 'আসন্ন'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </BaseModal>
  );
}

// 4. Daily Hadith Modal
interface HadithProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DailyHadithModal({ isOpen, onClose }: HadithProps) {
  const HADITHS = [
    {
      arabic: 'قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم ‏"‏ لاَ يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ ‏"‏',
      bangla: 'রাসূলুল্লাহ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন, "যার অন্তরে তিল পরিমাণ অহংকার থাকবে, সে জান্নাতে প্রবেশ করবে না।"',
      english: 'The Messenger of Allah (peace be upon him) said: "He who has in his heart the weight of a mustard seed of pride shall not enter Paradise."',
      reference: 'সহীহ মুসলিম, হাদিস নং ৯১'
    },
    {
      arabic: '‏"‏ الدِّينُ النَّصِيحَةُ ‏"‏',
      bangla: 'রাসূলুল্লাহ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন, "ইসলাম হচ্ছে একে অপরের কল্যাণ কামনা করার নাম।"',
      english: 'The Prophet (peace be upon him) said: "The religion is advice (sincerity/well-wishing)."',
      reference: 'সহীহ মুসলিম, হাদিস নং ৫৫'
    },
    {
      arabic: '‏"‏ اِتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ ‏"‏',
      bangla: 'রাসূলুল্লাহ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন, "তুমি যেখানেই থাকো না কেন আল্লাহকে ভয় করো এবং কোনো পাপ হয়ে গেলে তার পরপরই একটি নেক কাজ করো, যা পূর্বের পাপকে মুছে দেবে। আর মানুষের সাথে সুন্দর আচরণ করো।"',
      english: 'The Prophet (peace be upon him) said: "Fear Allah wherever you are, and follow up a bad deed with a good deed which will wipe it out, and behave well towards the people."',
      reference: 'সুনানে তিরমিজী, হাদিস নং ১৯৮৭'
    },
    {
      arabic: '‏"‏ اَلْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ ‏"‏',
      bangla: 'রাসূলুল্লাহ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন, "প্রকৃত মুসলিম সেই ব্যক্তি, যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে।"',
      english: 'The Prophet (peace be upon him) said: "A true Muslim is the one from whose tongue and hands other Muslims are safe."',
      reference: 'সহীহ বুখারী, হাদিস নং ১০'
    },
    {
      arabic: '‏"‏ مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ ‏"‏',
      bangla: 'রাসূলুল্লাহ (সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম) বলেছেন, "যে ব্যক্তি দুনিয়াতে কোনো মুমিনের একটি কষ্ট দূর করে দেবে, আল্লাহ কিয়ামতের দিন তার কষ্টসমূহ থেকে একটি কষ্ট দূর করে দেবেন।"',
      english: 'The Prophet (peace be upon him) said: "He who relieves a believer from one of the difficulties of this world, Allah will relieve him from one of the difficulties of the Day of Resurrection."',
      reference: 'সহীহ মুসলিম, হাদিস নং ২৬৯৯'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Pick a random Hadith on load
      const randIdx = Math.floor(Math.random() * HADITHS.length);
      setCurrentIndex(randIdx);
      setCopied(false);
    }
  }, [isOpen]);

  const handleNextHadith = () => {
    setCurrentIndex(prev => (prev + 1) % HADITHS.length);
    setCopied(false);
  };

  const handleCopy = () => {
    const active = HADITHS[currentIndex];
    const fullText = `হাদিস শরীফ:\n\n${active.arabic}\n\nঅনুবাদ: ${active.bangla}\n\nরেফারেন্স: ${active.reference}\n\nডিউনিক্স (Deenix) অ্যাপ থেকে সংগৃহীত।`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const active = HADITHS[currentIndex];

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="আজকের হাদিস (Hadith of the Day)">
      <div className="space-y-5 text-center py-2" id="hadith-modal-content">
        
        {/* Beautiful display board */}
        <div className="bg-gradient-to-tr from-emerald-800 to-emerald-950 text-white rounded-3xl p-6 border border-emerald-700 relative overflow-hidden shadow-lg shadow-emerald-950/15 islamic-pattern">
          {/* Accent Quranic bracket */}
          <span className="absolute -top-10 -right-10 text-9xl text-white/5 font-serif select-none pointer-events-none">❝</span>

          {/* Arabic */}
          <p className="text-sm font-extrabold font-serif text-gold-300 leading-relaxed tracking-wide text-center" dir="rtl">
            {active.arabic}
          </p>

          {/* Spacer bar */}
          <div className="w-12 h-0.5 bg-gold-500/40 mx-auto my-4 rounded-full" />

          {/* Bangla Meaning */}
          <p className="text-xs font-black text-slate-100 leading-relaxed text-left">
            {active.bangla}
          </p>

          {/* English Meaning */}
          <p className="text-[10px] text-slate-300 italic mt-3 text-left leading-relaxed font-sans font-medium">
            "{active.english}"
          </p>

          {/* Reference */}
          <p className="text-[9px] text-gold-400 font-bold tracking-wider mt-4 text-right uppercase">
            — {active.reference}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2.5">
          <button
            onClick={handleCopy}
            className="flex-1 flex items-center justify-center gap-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 py-2.5 rounded-xl text-xs font-black text-slate-700 dark:text-slate-350 transition-all cursor-pointer active:scale-95"
          >
            {copied ? (
              <>
                <Check size={14} className="text-emerald-600 stroke-[3px]" />
                কপি করা হয়েছে!
              </>
            ) : (
              <>
                <Copy size={14} />
                হাদিস কপি করুন
              </>
            )}
          </button>

          <button
            onClick={handleNextHadith}
            className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs active:scale-95"
          >
            <RefreshCw size={14} className="animate-spin-once" />
            পরবর্তী হাদিস
          </button>
        </div>

      </div>
    </BaseModal>
  );
}

// 5. Rate App Modal
interface RateProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RateAppModal({ isOpen, onClose }: RateProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoveredStar, setHoveredStar] = useState<number>(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRating(0);
      setHoveredStar(0);
      setFeedbackText('');
      setSubmitted(false);
    }
  }, [isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      alert('দয়া করে রেটিং দেওয়ার জন্য যেকোনো স্টার সিলেক্ট করুন।');
      return;
    }
    setSubmitted(true);
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="অ্যাপ মূল্যায়ন করুন (Rate App)">
      <div className="space-y-4 py-2" id="rate-app-modal-content">
        
        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-5 text-center">
            <span className="text-4xl block">⭐</span>
            <div className="space-y-1">
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">ডিউনিক্স আপনার উপকারে আসছে কি?</h4>
              <p className="text-[10px] text-slate-400 font-medium">৫-স্টার রেটিং দিয়ে আমাদের দ্বীনি প্রচেষ্টাকে সাপোর্ট করুন!</p>
            </div>

            {/* Stars Selector */}
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((starNum) => (
                <button
                  type="button"
                  key={starNum}
                  onClick={() => setRating(starNum)}
                  onMouseEnter={() => setHoveredStar(starNum)}
                  onMouseLeave={() => setHoveredStar(0)}
                  className="p-1 transition-transform hover:scale-125 cursor-pointer"
                >
                  <Star
                    size={32}
                    fill={(hoveredStar || rating) >= starNum ? '#f59e0b' : 'none'}
                    className={(hoveredStar || rating) >= starNum ? 'text-amber-500' : 'text-slate-300 dark:text-slate-700'}
                  />
                </button>
              ))}
            </div>

            {/* Star Feedback messages */}
            {rating > 0 && (
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold animate-fade-in">
                {rating <= 3 
                  ? 'আপনার কোনো পরামর্শ থাকলে লিখুন, আমরা অ্যাপটি আরও উন্নত করতে কাজ করছি।' 
                  : 'আলহামদুলিল্লাহ! আপনার চমৎকার সমর্থনের জন্য জাজাকাল্লাহু খাইরান।'}
              </p>
            )}

            {/* Comments Field */}
            <div className="space-y-1.5 text-left">
              <label className="text-[10px] text-slate-400 font-bold">মতামত ও পরামর্শ (ঐচ্ছিক):</label>
              <textarea
                placeholder="অ্যাপ সম্পর্কে আপনার যেকোনো সৎ পরামর্শ বা মতামত লিখুন..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full text-xs p-3 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 focus:border-emerald-500/40 focus:outline-none min-h-[80px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-xs active:scale-98"
            >
              রেটিং প্রদান করুন
            </button>
          </form>
        ) : (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-5 space-y-4"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <Check size={32} className="stroke-[3px]" />
            </div>
            
            <div className="space-y-1">
              <h4 className="text-xs font-black text-slate-800 dark:text-slate-100">মূল্যায়ন সম্পন্ন হয়েছে!</h4>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed px-4">
                {rating >= 4 
                  ? 'আলহামদুলিল্লাহ! আপনার ৫-স্টার মূল্যায়নের জন্য অশেষ ধন্যবাদ। আল্লাহ আপনার এই ভালোবাসার প্রতিদান দিন।' 
                  : 'আপনার মূল্যবান মতামতের জন্য ধন্যবাদ! আপনার পরামর্শ অনুযায়ী ডিউনিক্সকে আরও উন্নত করা হবে ইনশাআল্লাহ।'}
              </p>
            </div>

            <button
              onClick={onClose}
              className="px-6 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs font-extrabold py-2 rounded-xl transition-colors cursor-pointer active:scale-95"
            >
              বন্ধ করুন
            </button>
          </motion.div>
        )}

      </div>
    </BaseModal>
  );
}

// 6. Share App Modal
interface ShareProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ShareAppModal({ isOpen, onClose }: ShareProps) {
  const [copied, setCopied] = useState(false);
  const shareLink = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`আসসালামু আলাইকুম, নামাজ, তসবীহ ও যিকির ট্র্যাকিংয়ের চমৎকার ইবাদত সঙ্গী 'Deenix Pro' অ্যাপটি ব্যবহার করে দেখুন:\n${shareLink}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Deenix Pro - Islamic Assistant',
        text: 'নামাজ, তসবীহ ও যিকির ট্র্যাকিংয়ের চমৎকার ইবাদত সঙ্গী ডিউনিক্স অ্যাপটি ব্যবহার করে দেখুন।',
        url: shareLink,
      }).catch(err => console.log(err));
    } else {
      handleCopyLink();
    }
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="অ্যাপ শেয়ার করুন (Share App)">
      <div className="space-y-5 text-center py-2" id="share-app-modal-content">
        <span className="text-4xl block">📢</span>
        
        <div className="space-y-1">
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">দ্বীনি দাওয়াত ছড়িয়ে দিন</h4>
          <p className="text-[10px] text-slate-400 font-medium leading-relaxed px-5">
            বন্ধু ও পরিবারের সাথে ডিউনিক্স শেয়ার করে দ্বীনের কাজকে সহজ করুন। রাসুলুল্লাহ (সা.) বলেছেন, "যে ব্যক্তি ভালো কাজের নির্দেশ দেয়, সেও সমপরিমাণ সওয়াব পায়।"
          </p>
        </div>

        {/* Share Banner card */}
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 text-left flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-tr from-emerald-700 to-emerald-900 rounded-xl text-gold-400 flex items-center justify-center font-bold text-lg shadow-sm border border-gold-500/10">
            🕌
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">Deenix Pro - Offline Islamic App</h5>
            <p className="text-[9px] text-slate-400 mt-0.5 truncate font-medium">{shareLink}</p>
          </div>
        </div>

        {/* Share inputs and actions */}
        <div className="space-y-2.5">
          <div className="flex bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-1 items-center justify-between pl-3 pr-1">
            <span className="text-[10px] text-slate-400 truncate pr-3 select-all font-semibold">{shareLink}</span>
            <button
              onClick={handleCopyLink}
              className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-[10px] font-black px-3.5 py-1.5 rounded-lg border border-slate-150 dark:border-slate-700 transition-colors cursor-pointer"
            >
              {copied ? 'কপিড!' : 'লিংক কপি'}
            </button>
          </div>

          <button
            onClick={handleNativeShare}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-xs active:scale-98 flex items-center justify-center gap-1.5"
          >
            <Share2 size={14} /> সোশ্যাল মিডিয়ায় শেয়ার করুন
          </button>
        </div>

      </div>
    </BaseModal>
  );
}

// 7. About App Modal
interface AboutProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutAppModal({ isOpen, onClose }: AboutProps) {
  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="অ্যাপ সম্পর্কে (About App)">
      <div className="space-y-5 text-left py-2" id="about-app-modal-content">
        
        {/* Brand visual header */}
        <div className="text-center space-y-2.5 py-4 bg-emerald-50 dark:bg-slate-950 border border-emerald-100 dark:border-slate-800/80 rounded-3xl">
          <div className="w-14 h-14 bg-gradient-to-tr from-emerald-700 to-emerald-900 rounded-2xl text-gold-400 flex items-center justify-center text-3xl shadow-lg shadow-emerald-900/10 mx-auto border border-gold-500/20">
            🕌
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-800 dark:text-slate-100">Deenix Pro</h4>
            <p className="text-[9px] text-slate-400 font-bold tracking-wider">সংস্করণ v1.2.0 (স্ট্যাবল)</p>
          </div>
        </div>

        {/* App description text */}
        <div className="space-y-1">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">পরিচিতি ও উদ্দেশ্য</h5>
          <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
            ডিউনিক্স (Deenix) একটি সম্পূর্ণ বিজ্ঞাপন-মুক্ত, ট্র্যাকিং-মুক্ত এবং নির্ভরযোগ্য ইসলামিক লাইফস্টাইল ও ইবাদত সহায়ক অ্যাপ্লিকেশন। এটি আপনার দৈনন্দিন নামাজ শিক্ষা, আল্লাহর ৯৯ নাম উচ্চারণ, তসবীহ জপ, কাস্টম যিকির ট্র্যাকিং, জানাজা গাইড ও দুআ শিক্ষার পরম নির্ভরযোগ্য সঙ্গী হিসেবে তৈরি করা হয়েছে।
          </p>
        </div>

        {/* Developer Info card */}
        <div className="space-y-2">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">ডেভলপার পরিচিতি</h5>
          <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 space-y-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-amber-500/10 text-gold-600 dark:text-gold-400 flex items-center justify-center shadow-xs">
                <User size={16} />
              </div>
              <div>
                <h6 className="text-xs font-black text-slate-800 dark:text-slate-100">Sahinur Islam</h6>
                <p className="text-[9px] text-slate-400 font-bold">প্রতিষ্ঠাতা ও প্রধান প্রকৌশলী, Deenix</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-slate-150 dark:border-slate-850">
              <Mail size={12} className="text-slate-400 shrink-0" />
              <a 
                href="mailto:topgamers8888@gmail.com" 
                className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline truncate"
              >
                topgamers8888@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Privacy details */}
        <div className="space-y-2">
          <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider">নিরাপত্তা ও প্রাইভেসি পলিসি</h5>
          <div className="flex gap-2.5 items-start bg-slate-50 dark:bg-slate-950/40 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850">
            <ShieldCheck size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">
              ডিউনিক্স আপনার কোনো ব্যক্তিগত তথ্য বা সূক্ষ্ম লোকেশন কোনো সার্ভারে পাঠায় না। আপনার সমস্ত কাস্টম যিকির সংখ্যা, লোকেশন অবজেক্ট এবং সেটিংস আপনার ডিভাইসের <code className="bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded font-mono text-[9px] text-slate-700 dark:text-slate-200">localStorage</code>-এ সুরক্ষিত থাকে।
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-slate-700 dark:text-slate-300 text-xs font-extrabold py-2 rounded-xl transition-all cursor-pointer active:scale-95 text-center"
        >
          বন্ধ করুন
        </button>

      </div>
    </BaseModal>
  );
}
