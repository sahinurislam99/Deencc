/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, Heart, Check, MessageSquare } from 'lucide-react';

interface RateAppModalProps {
  onClose: () => void;
}

export default function RateAppModal({ onClose }: RateAppModalProps) {
  const [rating, setRating] = useState(() => {
    return parseInt(localStorage.getItem('deenix_app_rating') || '0', 10);
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState(() => {
    return localStorage.getItem('deenix_app_feedback') || '';
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (rating === 0) {
      alert('অনুগ্রহ করে তারকা চিহ্ন নির্বাচন করুন!');
      return;
    }
    
    localStorage.setItem('deenix_app_rating', rating.toString());
    localStorage.setItem('deenix_app_feedback', feedback);
    setSubmitted(true);
  };

  return (
    <div className="absolute inset-0 bg-slate-900/40 dark:bg-slate-950/70 backdrop-blur-xs z-40 flex items-center justify-center p-4" id="rate-modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-slate-50 dark:bg-slate-950/50 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span className="text-xs font-extrabold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            ⭐ অ্যাপ মূল্যায়ন করুন (Rate App)
          </span>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-center">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                  <Star size={24} fill="currentColor" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">দেওনিক্স অ্যাপটি আপনার কেমন লেগেছে?</h4>
                  <p className="text-[10px] text-slate-400 font-bold leading-relaxed px-4">
                    আপনার অমূল্য রিভিউ আমাদের অ্যাপটিকে আরও উন্নত এবং গতিশীল করতে অনুপ্রেরণা জোগাবে।
                  </p>
                </div>

                {/* Stars container */}
                <div className="flex justify-center items-center gap-1.5 py-2">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isActive = hoverRating ? star <= hoverRating : star <= rating;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 text-amber-400 hover:scale-125 active:scale-95 transition-transform cursor-pointer"
                      >
                        <Star 
                          size={28} 
                          fill={isActive ? "currentColor" : "none"} 
                          strokeWidth={isActive ? 1.5 : 2}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Optional Feedback textarea */}
                <div className="space-y-1 text-left">
                  <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                    <MessageSquare size={10} /> কোনো পরামর্শ বা মন্তব্য (ঐচ্ছিক):
                  </span>
                  <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="অ্যাপ সম্পর্কে আপনার অনুভূতি বা পরামর্শ এখানে লিখুন..."
                    className="w-full h-16 p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-600 font-medium"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  onClick={handleSubmit}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer active:scale-95 transition-all shadow"
                >
                  মূল্যায়ন জমা দিন
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="gratitude"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 py-4"
              >
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <Heart size={28} fill="currentColor" />
                </div>

                <div className="space-y-1.5">
                  <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200">জাজাকাল্লাহু খাইরান!</h4>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 px-2 leading-relaxed">
                    আপনার সুন্দর রিভিউটি লোকাল মেমরিতে সংরক্ষিত হয়েছে। দেওনিক্স অ্যাপটির সাথে থাকার জন্য আপনাকে আন্তরিক ধন্যবাদ।
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="px-6 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl cursor-pointer hover:bg-emerald-700 transition-colors"
                >
                  ঠিক আছে
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
