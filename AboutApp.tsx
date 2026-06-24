/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Info, Mail, Shield, User, Award } from 'lucide-react';
import { toBengaliNumber } from '../lib/islamicUtils';

interface AboutAppProps {
  onClose: () => void;
}

export default function AboutApp({ onClose }: AboutAppProps) {
  return (
    <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950 z-30 flex flex-col" id="about-app-overlay">
      {/* Top Header */}
      <header className="px-5 py-3.5 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
        <button
          onClick={onClose}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
        >
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
          ℹ️ অ্যাপ পরিচিতি (About)
        </h2>
        <div className="w-9 h-9"></div> {/* spacer */}
      </header>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-5 space-y-6">
        
        {/* Logo and Brand Identity Card */}
        <div className="bg-gradient-to-br from-emerald-850 via-emerald-950 to-slate-950 rounded-3xl p-6 text-center border border-gold-500/20 shadow-lg relative overflow-hidden">
          {/* Ornamental background shapes */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 space-y-3">
            {/* Elegant Golden App Icon */}
            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-400 to-gold-600 rounded-2xl flex items-center justify-center shadow-lg border border-gold-400/30">
              <span className="text-3xl text-slate-950 select-none font-bold">D</span>
            </div>
            
            <div className="space-y-1">
              <h3 className="text-xl font-black text-white tracking-wide">Deenix</h3>
              <p className="text-[10px] text-gold-400 font-extrabold tracking-widest uppercase">
                সংস্করণ: {toBengaliNumber('1.2.0')} (v1.2.0)
              </p>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-semibold max-w-xs mx-auto">
              মুসলিম উম্মাহর দৈনন্দিন ইবাদতকে সহজ করার জন্য একটি আধুনিক ও পরিচ্ছন্ন ইসলামিক অ্যাসিস্ট্যান্ট অ্যাপ্লিকেশন।
            </p>
          </div>
        </div>

        {/* Developer Attribution Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <User size={14} className="text-emerald-600 dark:text-emerald-400" />
            ডেভেলপার পরিচিতি
          </h4>

          <div className="flex gap-4 items-center">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-800">
              <Award size={20} className="text-gold-500" />
            </div>
            <div className="space-y-0.5">
              <span className="text-xs font-black text-slate-800 dark:text-slate-200">সাহিনুর ইসলাম (Sahinur Islam)</span>
              <p className="text-[10px] text-slate-400 font-bold">প্রধান ডেভেলপার ও প্রতিষ্ঠাতা, Deenix</p>
            </div>
          </div>
        </div>

        {/* Privacy Policy Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Shield size={14} className="text-emerald-600 dark:text-emerald-400" />
            গোপনীয়তা নীতি (Privacy Policy)
          </h4>

          <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed space-y-2 font-semibold">
            <p>
              দেওনিক্স (Deenix) ব্যবহারকারীর গোপনীয়তাকে সর্বোচ্চ মূল্য দেয়। আমাদের অ্যাপ্লিকেশনটি সম্পূর্ণভাবে নিরাপদ এবং অন-ডিভাইস সুরক্ষা নীতিতে কাজ করার জন্য ডিজাইন করা হয়েছে।
            </p>
            <p>
              <strong>কোনো অ্যাকাউন্ট প্রয়োজন নেই:</strong> অ্যাপটি ব্যবহার করার জন্য আপনাকে কোনো অ্যাকাউন্ট তৈরি করতে বা লগইন করতে হবে না।
            </p>
            <p>
              <strong>ডেটা সংগ্রহ করা হয় না:</strong> আপনার সেটিংস, ট্র্যাকিং রিমাইন্ডার, প্রিয় তসবীহ ও জিকিরের হিস্ট্রি আপনার ফোনের লোকাল ব্রাউজারের মেমরিতে (localStorage) অত্যন্ত নিরাপদভাবে সংরক্ষিত থাকে। আমাদের সার্ভারে কোনো ধরণের ডেটা আপলোড বা সংগ্রহ করা হয় না।
            </p>
            <p>
              <strong>লোকেশন ডেটা:</strong> নামাজ হিসাবের জন্য আপনার দেয়া জেলা বা রাজ্য শুধুমাত্র আপনার ফোনে নামাজ গণনার সমীকরণ সম্পন্ন করে এবং এটি কোনো ইন্টারনেট বা জিপিএস ট্র্যাকার দিয়ে বাইরে পাঠানো হয় না।
            </p>
          </div>
        </div>

        {/* Contact Information Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 border border-slate-100 dark:border-slate-800 shadow-xs space-y-3.5">
          <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <Mail size={14} className="text-emerald-600 dark:text-emerald-400" />
            যোগাযোগ ও সহায়তা
          </h4>

          <div className="space-y-2">
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold leading-relaxed">
              অ্যাপ নিয়ে যেকোনো প্রশ্ন, মতামত, বা পরামর্শ দিতে আমাদের সরাসরি ইমেইল করতে পারেন।
            </p>
            
            <a 
              href="mailto:support@deenix.app"
              className="flex items-center gap-2.5 p-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-950/40 dark:hover:bg-slate-950/80 rounded-2xl border border-slate-100 dark:border-slate-850 text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
            >
              <Mail size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>support@deenix.app</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
