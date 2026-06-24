/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Bell, 
  Moon, 
  Sun, 
  Trash2, 
  Download, 
  Upload, 
  Volume2, 
  VolumeX, 
  Play, 
  Pause, 
  Check, 
  Copy,
  Languages,
  RotateCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { INDIA_LOCATION_DATA, UserLocation, StateInfo, DistrictInfo } from '../data/indiaLocationData';
import { toBengaliNumber } from '../lib/islamicUtils';
import { GlobalAudioEngine } from '../types';

interface SettingsPageProps {
  onClose: () => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  currentLocation: UserLocation;
  onLocationChange: (loc: UserLocation) => void;
  reminders: { [key: string]: boolean };
  onToggleReminder: (prayerKey: string) => void;
  notificationConfig: { azanReminder: boolean, silentMode: boolean, vibration: boolean };
  onUpdateNotificationConfig: (config: any) => void;
  asrMethod: 'shafi' | 'hanafi';
  onAsrMethodChange: (method: 'shafi' | 'hanafi') => void;
  hijriOffset: number;
  onHijriOffsetChange: (offset: number) => void;
  audioEngine: GlobalAudioEngine;
}

const AZAN_SOUNDS = [
  { id: 'makkah', name: 'মক্কা আল-হারাম আজান', url: 'https://download.quranicaudio.com/azan/makkah/azan1.mp3' },
  { id: 'madinah', name: 'মদিনা আন-নববী আজান', url: 'https://download.quranicaudio.com/azan/madinah/azan1.mp3' },
  { id: 'al_aqsa', name: 'পবিত্র আল-আকসা আজান', url: 'https://download.quranicaudio.com/azan/makkah/azan2.mp3' },
];

export default function SettingsPage({
  onClose,
  darkMode,
  onToggleDarkMode,
  currentLocation,
  onLocationChange,
  reminders,
  onToggleReminder,
  notificationConfig,
  onUpdateNotificationConfig,
  asrMethod,
  onAsrMethodChange,
  hijriOffset,
  onHijriOffsetChange,
  audioEngine
}: SettingsPageProps) {
  // Hierarchical states for Location Selection
  const [selectedState, setSelectedState] = useState(currentLocation.state);
  const [selectedDistrict, setSelectedDistrict] = useState(currentLocation.district);
  const [selectedArea, setSelectedArea] = useState(currentLocation.area);

  const availableStates = INDIA_LOCATION_DATA;
  const activeStateInfo = availableStates.find(s => s.name === selectedState) || availableStates[0];
  const availableDistricts = activeStateInfo.districts;
  const activeDistrictInfo = availableDistricts.find(d => d.name === selectedDistrict) || availableDistricts[0];
  const availableAreas = activeDistrictInfo.areas || ["Sadar"];

  // Handle cascading state updates
  const handleStateChange = (stateName: string) => {
    setSelectedState(stateName);
    const stateInfo = availableStates.find(s => s.name === stateName);
    if (stateInfo && stateInfo.districts.length > 0) {
      const firstDist = stateInfo.districts[0];
      setSelectedDistrict(firstDist.name);
      const areas = firstDist.areas || [];
      setSelectedArea(areas[0] || "Sadar");
    }
  };

  const handleDistrictChange = (distName: string) => {
    setSelectedDistrict(distName);
    const distInfo = activeStateInfo.districts.find(d => d.name === distName);
    if (distInfo && distInfo.areas && distInfo.areas.length > 0) {
      setSelectedArea(distInfo.areas[0]);
    } else {
      setSelectedArea("Sadar");
    }
  };

  const handleApplyLocation = () => {
    onLocationChange({
      country: 'India',
      state: selectedState,
      district: selectedDistrict,
      area: selectedArea
    });
    alert('নতুন লোকেশন সফলভাবে সেট করা হয়েছে!');
  };

  // Azan Playback States
  const [selectedAzanId, setSelectedAzanId] = useState(() => {
    return localStorage.getItem('deenix_azan_sound_id') || 'makkah';
  });

  const activeAzan = AZAN_SOUNDS.find(s => s.id === selectedAzanId) || AZAN_SOUNDS[0];
  const isThisAzanActive = audioEngine.trackId === `azan_${selectedAzanId}`;
  const isAzanPlaying = isThisAzanActive && audioEngine.isPlaying;
  const soundLoading = isThisAzanActive && audioEngine.loading;

  // Play/Pause Selected Azan
  const togglePlayAzan = () => {
    if (isThisAzanActive) {
      audioEngine.pauseTrack();
    } else {
      audioEngine.playTrack(`azan_${selectedAzanId}`, activeAzan.url, activeAzan.name, 'টেস্ট আজান প্লেব্যাক');
    }
  };

  const handleAzanSelectChange = (id: string) => {
    setSelectedAzanId(id);
    localStorage.setItem('deenix_azan_sound_id', id);
    audioEngine.stopTrack();
  };

  // Language state
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('deenix_app_language') || 'bn';
  });

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('deenix_app_language', lang);
    alert(lang === 'bn' ? 'ভাষা বাংলা নির্বাচন করা হয়েছে।' : 'English language has been set.');
  };

  // Local data backup & restore
  const [backupString, setBackupString] = useState('');
  const [copiedBackup, setCopiedBackup] = useState(false);
  const [restoreInput, setRestoreInput] = useState('');

  // Generate local backup payload
  const handleGenerateBackup = () => {
    const keys = [
      'deenix_user_location',
      'deenix_reminders',
      'deenix_favorites',
      'deenix_notification_config',
      'deenix_manual_offsets',
      'deenix_custom_zikirs',
      'deenix_tasbih_count',
      'deenix_tasbih_total',
      'deenix_tasbih_phrase_idx',
      'deenix_tasbih_target',
    ];
    const data: { [key: string]: string | null } = {};
    keys.forEach((k) => {
      data[k] = localStorage.getItem(k);
    });

    const payload = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
    setBackupString(payload);
  };

  const handleCopyBackup = () => {
    navigator.clipboard.writeText(backupString);
    setCopiedBackup(true);
    setTimeout(() => setCopiedBackup(false), 2000);
  };

  const handleRestoreBackup = () => {
    if (!restoreInput.trim()) return;
    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(restoreInput.trim()))));
      Object.keys(decoded).forEach((key) => {
        if (decoded[key] !== null) {
          localStorage.setItem(key, decoded[key]);
        }
      });
      alert('সফলভাবে আপনার লোকাল ডেটা রিস্টোর করা হয়েছে! অ্যাপটি এখন রিলোড হবে।');
      window.location.reload();
    } catch (e) {
      alert('ভুল ব্যাকআপ কোড! অনুগ্রহ করে সঠিক কোডটি কপি করে পেস্ট করুন।');
    }
  };

  const handleClearAllData = () => {
    if (window.confirm('সতর্কতা: এটি আপনার সমস্ত ট্র্যাকিং রেকর্ড, ফেভারিট লোকেশন এবং যিকির হিস্ট্রি চিরতরে মুছে দেবে! আপনি কি নিশ্চিত?')) {
      localStorage.clear();
      alert('সমস্ত লোকাল ডেটা মুছে ফেলা হয়েছে!');
      window.location.reload();
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 z-30 flex flex-col" id="settings-page-overlay">
      {/* Top Header */}
      <header className="px-5 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          ⚙️ সেটিংস (Settings)
        </h2>
        <div className="w-9 h-9"></div> {/* spacer */}
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* SECTION 1: CHANGE LOCATION */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <MapPin size={14} className="text-emerald-600 dark:text-emerald-400" />
            লোকেশন পরিবর্তন করুন
          </h3>

          <div className="space-y-3.5 text-xs">
            {/* Country Fixed */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block">দেশ (Country)</span>
              <select disabled className="w-full px-3 py-2.5 bg-slate-100 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-bold text-slate-500">
                <option>India (ভারত)</option>
              </select>
            </div>

            {/* State Selection */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block">রাজ্য (State)</span>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-semibold focus:outline-none"
              >
                {availableStates.map(state => (
                  <option key={state.name} value={state.name}>{state.banglaName} ({state.name})</option>
                ))}
              </select>
            </div>

            {/* District Selection */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block">জেলা (District)</span>
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-semibold focus:outline-none"
              >
                {availableDistricts.map(dist => (
                  <option key={dist.name} value={dist.name}>{dist.banglaName} ({dist.name})</option>
                ))}
              </select>
            </div>

            {/* Area/Village Selection */}
            <div className="space-y-1">
              <span className="text-[10px] text-slate-400 font-bold block">এলাকা/গ্রাম (Area)</span>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-semibold focus:outline-none"
              >
                {availableAreas.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>

            {/* Apply Button */}
            <button
              onClick={handleApplyLocation}
              className="w-full py-2.5 bg-emerald-600 text-white font-bold rounded-xl cursor-pointer hover:bg-emerald-700 active:scale-98 transition-all text-center"
            >
              লোকেশন পরিবর্তন সংরক্ষণ করুন
            </button>
          </div>
        </div>

        {/* SECTION 1.5: ISLAMIC SETTINGS */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <span className="text-emerald-600 dark:text-emerald-400">🕌</span>
            ইসলামিক মাসয়ালা ও হিজরি ক্যালেন্ডার (Islamic Jurisprudence)
          </h3>

          {/* Asr Hanafi/Shafi Option */}
          <div className="space-y-2">
            <span className="text-[10px] text-slate-400 font-bold block">আসর নামাজের ওয়াক্ত নির্ধারণ:</span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => onAsrMethodChange('shafi')}
                className={`py-2 px-3 rounded-xl border font-bold cursor-pointer transition-all text-center ${
                  asrMethod === 'shafi'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                স্ট্যান্ডার্ড / শাফিঈ (ছায়া ১ গুণ)
              </button>
              <button
                onClick={() => onAsrMethodChange('hanafi')}
                className={`py-2 px-3 rounded-xl border font-bold cursor-pointer transition-all text-center ${
                  asrMethod === 'hanafi'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                হানাফি (ছায়া ২ গুণ)
              </button>
            </div>
          </div>

          {/* Hijri Day Offset Adjuster */}
          <div className="space-y-2 pt-2 border-t border-slate-50 dark:border-slate-800/40">
            <span className="text-[10px] text-slate-400 font-bold block">চাঁদ দেখার তারতম্য অনুযায়ী হিজরি তারিখ সমন্বয় (Hijri Offset):</span>
            <div className="grid grid-cols-5 gap-1.5 text-xs text-center">
              {[-2, -1, 0, 1, 2].map((offset) => (
                <button
                  key={offset}
                  onClick={() => onHijriOffsetChange(offset)}
                  className={`py-2 rounded-xl border font-extrabold cursor-pointer transition-all ${
                    hijriOffset === offset
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {offset === 0 ? 'ডিফল্ট' : offset > 0 ? `+${offset} দিন` : `${offset} দিন`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SECTION 2: NOTIFICATIONS AND SOUNDS */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <Bell size={14} className="text-emerald-600 dark:text-emerald-400" />
            নামাজের সময় রিমাইন্ডার ও আজান
          </h3>

          {/* Toggle buttons per prayer */}
          <div className="space-y-3">
            <span className="text-[10px] text-slate-400 font-bold block">ব্যক্তিগত নোটিফিকেশন টগল:</span>
            {[
              { key: 'fajr', label: 'ফজর (Fajr)' },
              { key: 'dhuhr', label: 'যোহর (Dhuhr)' },
              { key: 'asr', label: 'আসর (Asr)' },
              { key: 'maghrib', label: 'মাগরিব (Maghrib)' },
              { key: 'isha', label: 'এশা (Isha)' },
            ].map((p) => (
              <div key={p.key} className="flex items-center justify-between py-1 border-b border-slate-50 dark:border-slate-800/40 last:border-none">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{p.label}</span>
                <button
                  onClick={() => onToggleReminder(p.key)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                    reminders[p.key] ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    reminders[p.key] ? 'translate-x-5' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>

          {/* Audio selection and preview */}
          <div className="space-y-3.5 pt-3 border-t border-slate-50 dark:border-slate-800/60">
            <span className="text-[10px] text-slate-400 font-bold block">আজানের সুর নির্বাচন (Azan Sound Selection):</span>
            
            <div className="flex gap-2">
              <select
                value={selectedAzanId}
                onChange={(e) => handleAzanSelectChange(e.target.value)}
                className="flex-1 px-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl font-semibold text-xs focus:outline-none"
              >
                {AZAN_SOUNDS.map(sound => (
                  <option key={sound.id} value={sound.id}>{sound.name}</option>
                ))}
              </select>

              {/* Play/Pause Sound Preview */}
              <button
                onClick={togglePlayAzan}
                disabled={soundLoading}
                className="px-4.5 bg-gold-500 hover:bg-gold-600 text-slate-950 rounded-xl flex items-center justify-center cursor-pointer transition-all active:scale-95 disabled:opacity-50"
              >
                {soundLoading ? (
                  <span className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                ) : isAzanPlaying ? (
                  <Pause size={14} fill="currentColor" />
                ) : (
                  <Play size={14} fill="currentColor" className="ml-0.5" />
                )}
              </button>
            </div>
          </div>

          {/* Silent and vibrate */}
          <div className="space-y-3 pt-3 border-t border-slate-50 dark:border-slate-800/60 text-xs">
            <div className="flex items-center justify-between py-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">নীরব মোড (Silent Mode)</span>
              <button
                onClick={() => onUpdateNotificationConfig({ silentMode: !notificationConfig.silentMode })}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                  notificationConfig.silentMode ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  notificationConfig.silentMode ? 'translate-x-5' : 'translate-x-0'
                }`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between py-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">ভাইব্রেশন (Vibration options)</span>
              <button
                onClick={() => onUpdateNotificationConfig({ vibration: !notificationConfig.vibration })}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                  notificationConfig.vibration ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-800'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  notificationConfig.vibration ? 'translate-x-5' : 'translate-x-0'
                }`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 3: DARK MODE & APPEARANCE */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <Moon size={14} className="text-emerald-600 dark:text-emerald-400" />
            থিম ও প্রদর্শন (Appearance)
          </h3>

          <div className="flex items-center justify-between text-xs py-1">
            <span className="font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              {darkMode ? <Moon size={14} className="text-gold-500" /> : <Sun size={14} className="text-slate-400" />}
              ডার্ক থিম (Dark Mode / Light Mode)
            </span>
            <button
              onClick={onToggleDarkMode}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                darkMode ? 'bg-emerald-600' : 'bg-slate-200 dark:bg-slate-800'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                darkMode ? 'translate-x-5' : 'translate-x-0'
              }`}></div>
            </button>
          </div>
        </div>

        {/* SECTION 4: LANGUAGE SELECTION */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <Languages size={14} className="text-emerald-600 dark:text-emerald-400" />
            ভাষা নির্বাচন (Language Selection)
          </h3>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => handleLanguageChange('bn')}
              className={`py-2 px-4 rounded-xl border font-bold cursor-pointer transition-all text-center ${
                language === 'bn' 
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              বাংলা (Bengali)
            </button>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`py-2 px-4 rounded-xl border font-bold cursor-pointer transition-all text-center ${
                language === 'en' 
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              English (ইংরেজি)
            </button>
          </div>
        </div>

        {/* SECTION 5: BACKUP & RESTORE */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pb-2 border-b border-slate-50 dark:border-slate-800/60">
            <Download size={14} className="text-emerald-600 dark:text-emerald-400" />
            ব্যাকআপ ও ডেটা রিস্টোর (Backup & Restore)
          </h3>

          <div className="space-y-4 text-xs">
            {/* Generate button */}
            <div className="space-y-2">
              <button
                onClick={handleGenerateBackup}
                className="w-full py-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-slate-600 dark:text-slate-300 font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer hover:bg-slate-100"
              >
                <Download size={12} /> লোকাল ব্যাকআপ জেনারেট করুন
              </button>

              {backupString && (
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2">
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed break-all font-mono select-all">
                    {backupString}
                  </p>
                  <button
                    onClick={handleCopyBackup}
                    className="w-full py-1.5 bg-emerald-600 text-white text-[10px] font-bold rounded-lg flex items-center justify-center gap-1 cursor-pointer"
                  >
                    {copiedBackup ? <Check size={10} /> : <Copy size={10} />}
                    {copiedBackup ? 'কপি হয়েছে' : 'ব্যাকআপ কোড কপি করুন'}
                  </button>
                </div>
              )}
            </div>

            {/* Paste Restore */}
            <div className="space-y-2 pt-2 border-t border-slate-50 dark:border-slate-800/50">
              <span className="text-[10px] text-slate-400 font-bold block">ব্যাকআপ রিস্টোর করুন:</span>
              <textarea
                value={restoreInput}
                onChange={(e) => setRestoreInput(e.target.value)}
                placeholder="আপনার কপি করা ব্যাকআপ কোডটি এখানে পেস্ট করুন..."
                className="w-full h-16 p-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl text-[10px] font-mono focus:outline-none"
              ></textarea>
              <button
                onClick={handleRestoreBackup}
                className="w-full py-2 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-850 text-emerald-600 dark:text-emerald-400 font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
              >
                <Upload size={12} /> ব্যাকআপ রিস্টোর (Restore)
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 6: CLEAR ALL DATA */}
        <div className="bg-red-500/5 border border-red-500/10 rounded-3xl p-5 space-y-4">
          <h3 className="text-xs font-extrabold text-red-600 dark:text-red-400 flex items-center gap-1.5 pb-2 border-b border-red-500/10">
            <Trash2 size={14} />
            ডেটা নিষ্কাশন (Purge Local Data)
          </h3>
          
          <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            আপনার ডিভাইসে জমা হওয়া সমস্ত লোকাল ডাটা রিমুভ করতে নিচের লাল বাটনে চাপুন। এটি করা হলে আপনার জিকির ও ফেভারিট সেটিং সব ডিফল্ট হয়ে যাবে।
          </p>

          <button
            onClick={handleClearAllData}
            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 transition-all"
          >
            <Trash2 size={14} /> সমস্ত অ্যাপ ডেটা মুছে ফেলুন
          </button>
        </div>

      </div>
    </div>
  );
}
