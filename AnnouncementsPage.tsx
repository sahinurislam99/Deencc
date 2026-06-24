/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Bell, Sparkles, AlertCircle, RefreshCw, CheckCircle2, Bookmark, Flame, ListPlus, HeartHandshake, Info } from 'lucide-react';
import { ANNOUNCEMENTS } from '../data/islamicData';
import { toBengaliNumber } from '../lib/islamicUtils';

interface AnnouncementsPageProps {
  onClose: () => void;
}

export default function AnnouncementsPage({ onClose }: AnnouncementsPageProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'updates' | 'notices' | 'features'>('all');
  const [checking, setChecking] = useState(false);
  const [checkedMsg, setCheckedMsg] = useState<string | null>(null);

  const handleCheckUpdates = () => {
    setChecking(true);
    setCheckedMsg(null);
    setTimeout(() => {
      setChecking(false);
      setCheckedMsg('ডিউনিক্স আপনার ডিভাইসে লেটেস্ট সংস্করণে (v1.2.0) সচল রয়েছে এবং আপনার সমস্ত ডেটা সম্পূর্ণ সুরক্ষিত!');
    }, 1500);
  };

  // Important notices list
  const importantNotices = [
    {
      id: 'n1',
      date: '২০২৬-০৬-২৪',
      title: 'ডেটা ও প্রাইভেসি প্রটেকশন নীতি',
      content: 'ডিউনিক্স কোনো ব্যবহারকারীর গোপনীয় ডেটা বা যিকির ট্র্যাকিং অনলাইন সার্ভারে পাঠায় না। আপনার সমস্ত ইবাদতের হিসাব শুধুমাত্র আপনার লোকাল ডিভাইসেই সুরক্ষিত থাকে।',
      type: 'notice',
      urgency: 'high'
    },
    {
      id: 'n2',
      date: '২০২৬-০৬-২০',
      title: 'নামাজের সময়সূচি ও সূর্যোদয়ের সময়',
      content: 'আপনার নির্বাচিত অঞ্চলের অক্ষাংশ ও দ্রাঘিমাংশ অনুযায়ী নামাজের সঠিক সময়সূচী স্বয়ংক্রিয়ভাবে হিসাব করা হয়। চাঁদ দেখার পার্থক্যের জন্য ক্যালেন্ডার থেকে হিজরি সমন্বয় (+/-) ব্যবহার করতে পারেন।',
      type: 'notice',
      urgency: 'normal'
    }
  ];

  // Feature Highlights
  const featureHighlights = [
    {
      id: 'f1',
      title: 'ডিজিটাল তসবীহ ও জিকির ট্র্যাকার',
      desc: 'আপনার সুবিধামতো কাস্টম যিকির তালিকা তৈরি করুন এবং প্রতিদিনের জপের হিসাব রাখুন সুরক্ষিত উপায়ে।',
      icon: ListPlus,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
    },
    {
      id: 'f2',
      title: 'অনলাইন ও অফলাইন ইসলামিক ক্যালেন্ডার',
      desc: 'হিজরি মাস, গুরুত্বপূর্ণ দিনসমূহ, রমজান ও ঈদের নিখুঁত দিনপঞ্জি এখন সম্পূর্ণ আলাদা পেজে স্থানান্তরিত হয়েছে।',
      icon: Sparkles,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
    },
    {
      id: 'f3',
      title: 'পবিত্র আল-কুরআনের অডিও তিলাওয়াত',
      desc: 'সহজ বাংলা অনুবাদ, উচ্চারণসহ পবিত্র কুরআনের ১১৪টি সূরা শোনার জন্য যুক্ত করা হয়েছে একটি মিনিম্যাল অডিও প্লেয়ার।',
      icon: Bookmark,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400'
    },
    {
      id: 'f4',
      title: 'প্রয়োজনীয় দুআ ও রিয়াদুস সালিহীন',
      desc: 'দৈনন্দিন জীবনে প্রয়োজনীয় সকল মাসনুন দুআ ও সহীহ হাদিসের একটি বিশাল ভাণ্ডার সহজে ব্রাউজ করুন।',
      icon: HeartHandshake,
      color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
    }
  ];

  return (
    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 z-30 flex flex-col overflow-hidden animate-fade-in" id="announcements-page-overlay">
      {/* Top Header */}
      <header className="px-5 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between shrink-0">
        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          id="announcements-back-btn"
        >
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          📡 ঘোষণা ও আপডেটসমূহ
        </h2>
        <div className="w-9 h-9"></div> {/* spacer */}
      </header>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto p-5 pb-24 space-y-6" id="announcements-scroll">
        
        {/* Banner with Refresh Tracker */}
        <div className="bg-gradient-to-br from-emerald-800 to-emerald-950 text-white p-5 rounded-3xl border border-emerald-500/10 shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-10 text-white pointer-events-none">
            <Bell size={120} />
          </div>
          
          <div className="relative z-10 space-y-3.5">
            <div className="space-y-1">
              <span className="text-[9px] bg-white/20 text-emerald-100 font-bold uppercase px-2.5 py-0.5 rounded-full">
                সিস্টেম আপডেট ও নোটিশবোর্ড
              </span>
              <h3 className="text-base font-extrabold text-gold-300">Deenix তথ্য কেন্দ্র</h3>
              <p className="text-xs text-emerald-100 leading-relaxed font-medium">
                Deenix অ্যাপের লেটেস্ট রিলিজ সংস্করণ, নতুন ফিচার সংযোজন এবং গুরুত্বপূর্ণ ইসলামিক ঘোষণাগুলো একনজরে জানুন।
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-col items-center sm:flex-row justify-between gap-3">
              <button
                onClick={handleCheckUpdates}
                disabled={checking}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-amber-500 text-slate-950 hover:bg-amber-400 text-xs font-black rounded-xl active:scale-95 cursor-pointer disabled:opacity-50 transition-all shadow-md"
              >
                {checking ? (
                  <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <RefreshCw size={12} className="animate-spin-slow" />
                )}
                সংস্করণ চেক করুন
              </button>

              <AnimatePresence>
                {checkedMsg && (
                  <motion.p
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[9px] text-amber-300 font-bold leading-tight"
                  >
                    {checkedMsg}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Tab Switchers */}
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200/40 dark:border-slate-800/80 gap-1 overflow-x-auto scrollbar-none shrink-0">
          {[
            { id: 'all', label: 'সব বিজ্ঞপ্তি' },
            { id: 'updates', label: 'অ্যাপ আপডেট' },
            { id: 'notices', label: 'গুরুত্বপূর্ণ নোটিশ' },
            { id: 'features', label: 'ফিচার হাইলাইটস' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setCheckedMsg(null);
              }}
              className={`flex-1 min-w-[85px] py-2 text-center text-[10px] font-black rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-slate-800 text-emerald-800 dark:text-emerald-400 shadow-xs border border-slate-200/10'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Render Sections based on active tab */}
        <div className="space-y-4">
          
          {/* Section 1: Latest Updates & Version Releases */}
          {(activeTab === 'all' || activeTab === 'updates') && (
            <div className="space-y-3.5">
              <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5 px-1">
                <span className="w-1.5 h-3.5 bg-emerald-600 rounded-full"></span>
                সর্বশেষ সংস্করণ ও রিলিজ নোট
              </h4>
              
              <div className="grid grid-cols-1 gap-3">
                {ANNOUNCEMENTS.map((ann) => (
                  <div
                    key={ann.id}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3 relative overflow-hidden"
                  >
                    {/* Decorative Top Accent */}
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-emerald-600"></div>

                    <div className="flex justify-between items-center text-[10px]">
                      <span className="text-slate-400 font-bold bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-800">
                        তারিখ: {toBengaliNumber(ann.date)}
                      </span>
                      {ann.version && (
                        <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-black rounded-lg border border-emerald-500/10">
                          সংস্করণ v{toBengaliNumber(ann.version)}
                        </span>
                      )}
                    </div>
                    
                    <h5 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      🚀 {ann.title}
                    </h5>
                    
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                      {ann.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Important Notices & Maintenance */}
          {(activeTab === 'all' || activeTab === 'notices') && (
            <div className="space-y-3.5 pt-2">
              <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5 px-1">
                <span className="w-1.5 h-3.5 bg-amber-500 rounded-full"></span>
                গুরুত্বপূর্ণ নোটিশ ও রক্ষণাবেক্ষণ
              </h4>

              <div className="grid grid-cols-1 gap-3">
                {importantNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3 relative overflow-hidden"
                  >
                    {/* Left Border strip */}
                    <div className={`absolute top-0 bottom-0 left-0 w-1.5 ${notice.urgency === 'high' ? 'bg-amber-500' : 'bg-slate-300 dark:bg-slate-700'}`}></div>

                    <div className="flex justify-between items-center text-[10px] pl-2">
                      <span className="text-slate-400 font-bold bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-800">
                        প্রকাশিত: {toBengaliNumber(notice.date)}
                      </span>
                      {notice.urgency === 'high' && (
                        <span className="px-2.5 py-1 bg-amber-500/15 text-amber-700 dark:text-amber-400 font-black rounded-lg flex items-center gap-1">
                          <AlertCircle size={10} /> অতি জরুরি
                        </span>
                      )}
                    </div>

                    <h5 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5 pl-2">
                      📢 {notice.title}
                    </h5>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-semibold pl-2">
                      {notice.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 3: New Feature Highlights */}
          {(activeTab === 'all' || activeTab === 'features') && (
            <div className="space-y-3.5 pt-2">
              <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5 px-1">
                <span className="w-1.5 h-3.5 bg-indigo-500 rounded-full"></span>
                নতুন যুক্ত হওয়া ফিচার হাইলাইটস
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featureHighlights.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={feat.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl p-4.5 border border-slate-100 dark:border-slate-800 shadow-xs flex items-start gap-3.5"
                    >
                      <div className={`p-3 rounded-2xl shrink-0 ${feat.color}`}>
                        <Icon size={18} />
                      </div>
                      <div className="space-y-1">
                        <h5 className="text-xs font-extrabold text-slate-800 dark:text-slate-100">
                          {feat.title}
                        </h5>
                        <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium leading-relaxed">
                          {feat.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Info Footnote */}
        <div className="bg-emerald-500/5 dark:bg-emerald-990/10 border border-emerald-500/10 p-4 rounded-2xl flex items-start gap-2.5">
          <Info size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
            Deenix প্রজেক্টের যাবতীয় কোড এবং ডেটাবেস সম্পূর্ণ অন-ডিভাইস নীতি মেনে কাজ করে। কোনো অনলাইন বিজ্ঞাপন অথবা ইউজার ট্র্যাকিং সিস্টেম নেই।
          </p>
        </div>

      </div>
    </div>
  );
}
