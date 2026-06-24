/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Award, 
  Volume2, 
  VolumeX, 
  Timer, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Sparkles, 
  BookOpen, 
  HelpCircle, 
  History, 
  Bookmark, 
  ChevronRight, 
  Check,
  ChevronLeft
} from 'lucide-react';
import { generateQuestionBank, playBeep } from '../data/quizData';
import { Question, QuizAttempt, QuizProgress } from '../types';
import { toBengaliNumber } from '../lib/islamicUtils';

const CATEGORIES = [
  { id: 'quran', name: 'আল-কুরআন কুইজ', desc: 'কুরআনের ইতিহাস, আয়াত ও সূরা সংক্রান্ত প্রশ্নাবলি', icon: '📖', color: 'from-emerald-500 to-teal-600' },
  { id: 'hadith', name: 'হাদিস শরিফ কুইজ', desc: 'হাদিস সংকলন, রাবী ও বিভিন্ন হাদিসের বাণী', icon: '📜', color: 'from-blue-500 to-indigo-600' },
  { id: 'namaz', name: 'নামাজ ও সালাত কুইজ', desc: 'নামাজের ফরজ, ওয়াজিব ও বিধিবিধান সংক্রান্ত কুইজ', icon: '🕋', color: 'from-cyan-500 to-blue-600' },
  { id: 'dua', name: 'মাসনুন দুআ কুইজ', desc: 'দৈনন্দিন জীবনের প্রয়োজনীয় দোয়া ও এর গুরুত্ব', icon: '🤲', color: 'from-teal-500 to-emerald-600' },
  { id: 'prophets', name: 'নবীগণের জীবনী কুইজ', desc: 'কুরআনে বর্ণিত নবীদের ইতিহাস ও মোজেজা', icon: '✨', color: 'from-amber-500 to-orange-600' },
  { id: 'sahabah', name: 'সাহাবীগণের জীবনী কুইজ', desc: 'আশারা মুবাশশারা ও প্রসিদ্ধ সাহাবীদের গল্প', icon: '🌟', color: 'from-purple-500 to-indigo-600' },
  { id: 'knowledge', name: 'সাধারণ ইসলামিক জ্ঞান', desc: 'ইসলামের পঞ্চস্তম্ভ, হিজরী ক্যালেন্ডার ও ইতিহাস', icon: '🧭', color: 'from-red-500 to-rose-600' }
];

const BADGES = [
  { id: 'beginner', title: 'Beginner (নবীন)', desc: '১টি কুইজ সম্পন্ন করেছেন', icon: '🌱', req: 1 },
  { id: 'learner', title: 'Learner (শিক্ষার্থী)', desc: '৫টি কুইজ সম্পন্ন করেছেন', icon: '📚', req: 5 },
  { id: 'scholar', title: 'Scholar (গবেষক)', desc: '১৫টি কুইজ সম্পন্ন করেছেন', icon: '🎓', req: 15 },
  { id: 'expert', title: 'Expert (বিশেষজ্ঞ)', desc: '৩০টি কুইজ সম্পন্ন করেছেন', icon: '🏆', req: 30 },
  { id: 'perfect', title: 'Perfect Star (নিখুঁত)', desc: 'যেকোনো কুইজে ৫/৫ স্কোর পেয়েছেন', icon: '⭐', req: 'perfect' }
];

interface IslamicQuizProps {
  onBack: () => void;
}

export default function IslamicQuiz({ onBack }: IslamicQuizProps) {
  // State for whole system
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Game states
  const [activeSet, setActiveSet] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0); // 0 to 4
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({}); // question index -> chosen answer index
  const [isCompleted, setIsCompleted] = useState(false);
  
  // User settings
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);
  const timerInterval = useRef<NodeJS.Timeout | null>(null);

  // Stats / Progress tracking
  const [progress, setProgress] = useState<QuizProgress>(() => {
    const saved = localStorage.getItem('deenix_quiz_progress_v2');
    return saved ? JSON.parse(saved) : {
      bestScores: {},
      completedCount: 0,
      history: [],
      unlockedBadges: []
    };
  });

  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  // Generate question bank once on load
  useEffect(() => {
    const bank = generateQuestionBank();
    setQuestions(bank);
  }, []);

  // Sync progress to LocalStorage
  useEffect(() => {
    localStorage.setItem('deenix_quiz_progress_v2', JSON.stringify(progress));
  }, [progress]);

  // Start a new quiz set
  const startQuiz = (category: string) => {
    if (soundEnabled) playBeep('click');
    setSelectedCategory(category);
    
    // Filter questions by category
    const catQuestions = questions.filter(q => q.category === category);
    
    // Pick 5 random questions
    const shuffled = [...catQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);
    
    setActiveSet(selected);
    setCurrentIdx(0);
    setSelectedAnswers({});
    setIsCompleted(false);
    setTimeLeft(30);
    setNewlyUnlockedBadge(null);
  };

  // Timer logic
  useEffect(() => {
    if (selectedCategory && !isCompleted && timerEnabled && timeLeft > 0) {
      timerInterval.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            // Auto lock incorrect if timer finishes
            handleAnswerSelect(-1); // -1 is unanswered
            if (soundEnabled) playBeep('wrong');
            
            // Go to next question automatically after brief delay or stay here
            setTimeout(() => {
              if (currentIdx < 4) {
                setCurrentIdx(prevIdx => prevIdx + 1);
                setTimeLeft(30);
              } else {
                finishQuiz();
              }
            }, 1200);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [selectedCategory, currentIdx, isCompleted, timerEnabled, timeLeft]);

  // Handle option select
  const handleAnswerSelect = (optionIndex: number) => {
    if (selectedAnswers[currentIdx] !== undefined) return; // Answer already locked
    
    const isCorrect = optionIndex === activeSet[currentIdx].correctIndex;
    
    setSelectedAnswers(prev => ({
      ...prev,
      [currentIdx]: optionIndex
    }));

    if (soundEnabled) {
      playBeep(isCorrect ? 'correct' : 'wrong');
    }
  };

  const nextQuestion = () => {
    if (soundEnabled) playBeep('click');
    if (currentIdx < 4) {
      setCurrentIdx(prev => prev + 1);
      setTimeLeft(30);
    } else {
      finishQuiz();
    }
  };

  const prevQuestion = () => {
    if (soundEnabled) playBeep('click');
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 1);
      setTimeLeft(30);
    }
  };

  // Compile final results & rewards
  const finishQuiz = () => {
    if (timerInterval.current) clearInterval(timerInterval.current);
    
    // Calculate stats
    let score = 0;
    const questionsBreakdown = activeSet.map((q, idx) => {
      const selectedIdx = selectedAnswers[idx] ?? -1;
      const isCorrect = selectedIdx === q.correctIndex;
      if (isCorrect) score++;
      
      return {
        question: q.question,
        selectedOption: selectedIdx === -1 ? 'উত্তর দেওয়া হয়নি (সময় শেষ)' : q.options[selectedIdx],
        correctOption: q.options[q.correctIndex],
        isCorrect,
        explanation: q.explanation
      };
    });

    const isPerfect = score === 5;
    const newCompletedCount = progress.completedCount + 1;
    
    // Update category best score
    const currentBest = progress.bestScores[selectedCategory!] || 0;
    const updatedBestScores = {
      ...progress.bestScores,
      [selectedCategory!]: Math.max(currentBest, score)
    };

    // Check Badge Unlockings
    const unlockedList = [...progress.unlockedBadges];
    let justUnlocked: string | null = null;

    BADGES.forEach(badge => {
      if (!unlockedList.includes(badge.id)) {
        if (badge.req === 'perfect' && isPerfect) {
          unlockedList.push(badge.id);
          justUnlocked = badge.title;
        } else if (typeof badge.req === 'number' && newCompletedCount >= badge.req) {
          unlockedList.push(badge.id);
          justUnlocked = badge.title;
        }
      }
    });

    if (soundEnabled) {
      playBeep('success');
    }

    // Save attempt
    const newAttempt: QuizAttempt = {
      date: new Date().toLocaleDateString('bn-BD', { hour: '2-digit', minute: '2-digit' }),
      category: CATEGORIES.find(c => c.id === selectedCategory)?.name || 'ইসলামিক কুইজ',
      score,
      total: 5,
      correctAnswers: score,
      wrongAnswers: 5 - score,
      questions: questionsBreakdown
    };

    setProgress(prev => ({
      bestScores: updatedBestScores,
      completedCount: newCompletedCount,
      history: [newAttempt, ...prev.history].slice(0, 30), // keep last 30
      unlockedBadges: unlockedList
    }));

    setNewlyUnlockedBadge(justUnlocked);
    setIsCompleted(true);
  };

  const quitQuiz = () => {
    if (soundEnabled) playBeep('click');
    setSelectedCategory(null);
    setActiveSet([]);
    setIsCompleted(false);
  };

  const getPercentage = (score: number) => {
    return (score / 5) * 100;
  };

  const getQuizFeedBack = (score: number) => {
    if (score === 5) return { text: 'মাশাআল্লাহ! আপনি চমৎকার উত্তর দিয়েছেন!', bg: 'text-emerald-600 dark:text-emerald-400' };
    if (score >= 3) return { text: 'আলহামদুলিল্লাহ! আপনার প্রস্তুতি বেশ ভালো।', bg: 'text-teal-600 dark:text-teal-400' };
    return { text: 'আবার চেষ্টা করুন, ইনশাআল্লাহ আরও ভালো করবেন।', bg: 'text-amber-600 dark:text-amber-400' };
  };

  return (
    <div className="space-y-4 pb-24" id="quiz-system-section">
      {/* Header Controls */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
        <button
          onClick={selectedCategory ? quitQuiz : onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <ArrowLeft size={16} /> {selectedCategory ? 'কুইজ ত্যাগ করুন' : 'ফিরে যান'}
        </button>

        <div className="flex items-center gap-2">
          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-1.5 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 transition-all cursor-pointer"
            title={soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          
          {/* Timer Toggle */}
          <button
            onClick={() => setTimerEnabled(!timerEnabled)}
            className={`p-1.5 rounded-xl transition-all cursor-pointer ${
              timerEnabled 
                ? 'bg-emerald-500/10 text-emerald-600' 
                : 'bg-slate-50 dark:bg-slate-950 text-slate-400'
            }`}
            title={timerEnabled ? 'টাইমার নিষ্ক্রিয় করুন' : 'টাইমার সক্রিয় করুন'}
          >
            <Timer size={16} />
          </button>
        </div>
      </div>

      {/* Main Container rendering */}
      {!selectedCategory ? (
        // --- 1. QUIZ CATEGORY SELECTOR VIEW ---
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          {/* Header Card */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-500 rounded-3xl p-5 text-white shadow-md relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-y-4 translate-x-4">
              <Trophy size={160} />
            </div>
            
            <div className="relative z-10 space-y-2">
              <span className="text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest">
                ইসলামিক কুইজ জোন
              </span>
              <h1 className="text-lg font-black">ইসলামিক কুইজ প্রতিযোগিতা</h1>
              <p className="text-xs text-white/80 font-medium">
                আপনার মেধা যাচাই ও দ্বীন চর্চার জন্য ক্যাটাগরি অনুযায়ী ৫টি করে প্রশ্নের উত্তর দিন।
              </p>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <Trophy size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase">সম্পন্ন কুইজ</p>
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {toBengaliNumber(progress.completedCount)} বার
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl flex items-center gap-3" onClick={() => setShowHistory(!showHistory)}>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <Award size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-extrabold uppercase">অর্জিত ব্যাজ</p>
                <p className="text-sm font-black text-slate-800 dark:text-slate-100">
                  {toBengaliNumber(progress.unlockedBadges.length)}টি / ৫
                </p>
              </div>
            </div>
          </div>

          {/* Toggle History vs Categories */}
          <div className="flex gap-2 bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl">
            <button
              onClick={() => setShowHistory(false)}
              className={`flex-1 text-xs py-2 font-black rounded-xl cursor-pointer transition-all ${
                !showHistory 
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' 
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              📖 ক্যাটাগরিসমূহ
            </button>
            <button
              onClick={() => setShowHistory(true)}
              className={`flex-1 text-xs py-2 font-black rounded-xl cursor-pointer transition-all ${
                showHistory 
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs' 
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            >
              📊 কুইজ হিস্ট্রি
            </button>
          </div>

          {/* Render Categories List */}
          {!showHistory ? (
            <div className="space-y-2">
              {CATEGORIES.map(cat => {
                const bestScore = progress.bestScores[cat.id] ?? null;
                return (
                  <button
                    key={cat.id}
                    onClick={() => startQuiz(cat.id)}
                    className="w-full flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-xs hover:border-emerald-500/20 active:scale-98 transition-all text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-950 flex items-center justify-center shrink-0">
                        {cat.icon}
                      </div>
                      <div>
                        <h3 className="text-xs font-black text-slate-700 dark:text-slate-200">{cat.name}</h3>
                        <p className="text-[9px] text-slate-400 font-medium">{cat.desc}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {bestScore !== null && (
                        <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                          সেরা: {toBengaliNumber(bestScore)}/৫
                        </span>
                      )}
                      <ChevronRight size={14} className="text-slate-300" />
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            // --- QUIZ HISTORY & BADGES VIEW ---
            <div className="space-y-4">
              {/* Badges Section */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-3">
                <h3 className="text-xs font-black text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                  <Award size={16} className="text-amber-500" /> অর্জিত ইসলামিক মেডেল ও ব্যাজ
                </h3>
                
                <div className="grid grid-cols-2 gap-2">
                  {BADGES.map(badge => {
                    const isUnlocked = progress.unlockedBadges.includes(badge.id);
                    return (
                      <div 
                        key={badge.id} 
                        className={`p-3 rounded-xl border flex flex-col items-center justify-center text-center space-y-1.5 transition-all ${
                          isUnlocked 
                            ? 'bg-emerald-500/5 border-emerald-500/10 text-slate-700 dark:text-slate-200' 
                            : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-850 opacity-40'
                        }`}
                      >
                        <span className="text-2xl">{badge.icon}</span>
                        <div className="space-y-0.5">
                          <p className="text-[10px] font-extrabold leading-none">{badge.title}</p>
                          <p className="text-[8px] text-slate-400 font-medium leading-none">{badge.desc}</p>
                        </div>
                        {isUnlocked ? (
                          <span className="text-[8px] bg-emerald-500 text-white font-extrabold px-1.5 py-0.5 rounded-full">
                            আনলকড
                          </span>
                        ) : (
                          <span className="text-[8px] bg-slate-200 dark:bg-slate-800 text-slate-500 font-bold px-1.5 py-0.5 rounded-full">
                            লকড
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Past History Logs */}
              <div className="space-y-2">
                <h3 className="text-xs font-black text-slate-700 dark:text-slate-200 flex items-center gap-1.5 px-1">
                  <History size={16} className="text-blue-500" /> সাম্প্রতিক কুইজ ফলাফল
                </h3>

                {progress.history.length === 0 ? (
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-2xl text-center">
                    <p className="text-xs text-slate-400 font-bold">এখনো কোনো কুইজে অংশগ্রহণ করেননি।</p>
                  </div>
                ) : (
                  progress.history.map((h, index) => (
                    <div key={index} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3.5 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="text-xs font-black text-slate-700 dark:text-slate-200">{h.category}</p>
                        <p className="text-[9px] text-slate-400 font-semibold">{h.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${
                          h.score >= 4 
                            ? 'bg-emerald-500/10 text-emerald-600' 
                            : h.score >= 2 
                              ? 'bg-amber-500/10 text-amber-600' 
                              : 'bg-rose-500/10 text-rose-600'
                        }`}>
                          {toBengaliNumber(h.score)} / ৫
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </motion.div>
      ) : !isCompleted ? (
        // --- 2. ACTIVE QUIZ SESSION VIEW ---
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {/* Active Category Header */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3.5 rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[9px] font-extrabold uppercase bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full">
                {CATEGORIES.find(c => c.id === selectedCategory)?.name}
              </span>
              <h2 className="text-xs font-black text-slate-700 dark:text-slate-300 mt-1">
                প্রশ্ন: {toBengaliNumber(currentIdx + 1)} / ৫
              </h2>
            </div>

            {/* Visual Circular Timer */}
            {timerEnabled && (
              <div className="flex items-center gap-1.5 font-mono text-xs font-black bg-slate-50 dark:bg-slate-950 px-2.5 py-1 rounded-xl">
                <Timer size={14} className={timeLeft <= 8 ? 'text-red-500 animate-bounce' : 'text-emerald-500'} />
                <span className={timeLeft <= 8 ? 'text-red-500' : 'text-slate-700 dark:text-slate-300'}>
                  {timeLeft} সে.
                </span>
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
            <motion.div 
              className="bg-emerald-500 h-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentIdx + 1) / 5) * 100}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>

          {/* Question Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-3xl shadow-sm min-h-[160px] flex flex-col justify-between relative overflow-hidden">
            {/* Background design accents */}
            <div className="absolute top-0 right-0 p-8 text-slate-50 dark:text-slate-950 pointer-events-none">
              <HelpCircle size={100} />
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="text-sm font-black text-slate-800 dark:text-slate-100 leading-relaxed">
                {activeSet[currentIdx]?.question}
              </h3>
            </div>
          </div>

          {/* Options List */}
          <div className="space-y-2.5">
            {activeSet[currentIdx]?.options.map((option, optIdx) => {
              const selectedOpt = selectedAnswers[currentIdx];
              const isSelected = selectedOpt === optIdx;
              const hasAnswered = selectedOpt !== undefined;
              const isCorrectAnswer = optIdx === activeSet[currentIdx].correctIndex;
              
              let buttonStyle = 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/20';
              let iconElement = null;

              if (hasAnswered) {
                if (isCorrectAnswer) {
                  buttonStyle = 'bg-emerald-500/10 border-emerald-500/40 text-emerald-800 dark:text-emerald-400 font-extrabold';
                  iconElement = <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />;
                } else if (isSelected) {
                  buttonStyle = 'bg-red-500/10 border-red-500/40 text-red-800 dark:text-red-400 font-extrabold';
                  iconElement = <XCircle size={16} className="text-red-600 shrink-0" />;
                } else {
                  buttonStyle = 'bg-slate-50 dark:bg-slate-950/40 border-slate-100 dark:border-slate-850 opacity-60 text-slate-400';
                }
              }

              return (
                <button
                  key={optIdx}
                  onClick={() => handleAnswerSelect(optIdx)}
                  disabled={hasAnswered}
                  className={`w-full flex items-center justify-between p-4 border rounded-2xl text-xs font-black text-left cursor-pointer transition-all duration-200 active:scale-99 ${buttonStyle}`}
                >
                  <span className="leading-relaxed">{option}</span>
                  {iconElement}
                </button>
              );
            })}
          </div>

          {/* Explanation Overlay when Answered */}
          {selectedAnswers[currentIdx] !== undefined && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-500/10 p-4 rounded-2xl space-y-1"
            >
              <h4 className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                <Sparkles size={12} /> উত্তর ব্যাখ্যা
              </h4>
              <p className="text-[10px] font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeSet[currentIdx]?.explanation}
              </p>
            </motion.div>
          )}

          {/* Previous / Next Actions */}
          <div className="flex justify-between items-center gap-3">
            <button
              onClick={prevQuestion}
              disabled={currentIdx === 0}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-black rounded-2xl text-slate-500 disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft size={16} /> পূর্ববর্তী
            </button>

            {selectedAnswers[currentIdx] !== undefined && (
              <button
                onClick={nextQuestion}
                className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white text-xs font-black rounded-2xl shadow-sm cursor-pointer"
              >
                {currentIdx < 4 ? 'পরবর্তী প্রশ্ন' : 'ফলাফল দেখুন'} <ChevronRight size={16} />
              </button>
            )}
          </div>
        </motion.div>
      ) : (
        // --- 3. QUIZ COMPLETED / RESULTS VIEW ---
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          {/* Unlocked Badge Alert Popup Overlay */}
          {newlyUnlockedBadge && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-r from-amber-500 to-yellow-600 p-4 rounded-3xl text-white text-center space-y-1.5 shadow-md"
            >
              <span className="text-3xl animate-bounce block">✨🏅✨</span>
              <h3 className="text-xs font-black">অভিনন্দন! নতুন মেডেল অর্জিত হয়েছে!</h3>
              <p className="text-[10px] font-bold text-white/90">
                আপনি সফলভাবে কুইজটির মাধ্যমে "{newlyUnlockedBadge}" ব্যাজটি আনলক করেছেন।
              </p>
            </motion.div>
          )}

          {/* score dashboard card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 relative">
              <Trophy size={40} />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                {CATEGORIES.find(c => c.id === selectedCategory)?.name}
              </span>
              <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                আপনার স্কোর: {toBengaliNumber(progress.history[0]?.score ?? 0)} / ৫
              </h2>
              <p className={`text-xs font-bold ${getQuizFeedBack(progress.history[0]?.score ?? 0).bg}`}>
                {getQuizFeedBack(progress.history[0]?.score ?? 0).text}
              </p>
            </div>

            {/* micro details row */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="bg-emerald-50/50 dark:bg-emerald-950/20 p-2 rounded-xl">
                <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-black">সঠিক উত্তর</p>
                <p className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                  {toBengaliNumber(progress.history[0]?.correctAnswers ?? 0)}টি
                </p>
              </div>
              <div className="bg-red-50/50 dark:bg-red-950/20 p-2 rounded-xl">
                <p className="text-[9px] text-red-600 dark:text-red-400 font-black">ভুল উত্তর</p>
                <p className="text-xs font-black text-red-700 dark:text-red-300">
                  {toBengaliNumber(progress.history[0]?.wrongAnswers ?? 0)}টি
                </p>
              </div>
              <div className="bg-blue-50/50 dark:bg-blue-950/20 p-2 rounded-xl">
                <p className="text-[9px] text-blue-600 dark:text-blue-400 font-black">শতকরা হার</p>
                <p className="text-xs font-black text-blue-700 dark:text-blue-300">
                  {toBengaliNumber(getPercentage(progress.history[0]?.score ?? 0))}%
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons: Retry vs Next Set */}
          <div className="flex gap-3">
            <button
              onClick={() => startQuiz(selectedCategory!)}
              className="flex-1 flex items-center justify-center gap-1.5 py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-750 text-xs font-black rounded-2xl text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw size={14} /> পুনরায় খেলুন
            </button>

            <button
              onClick={() => startQuiz(selectedCategory!)}
              className="flex-1 flex items-center justify-center gap-1.5 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white text-xs font-black rounded-2xl shadow-sm cursor-pointer"
            >
              <Sparkles size={14} /> নতুন প্রশ্ন সেট
            </button>
          </div>

          {/* Question Breakdown and Explanations */}
          <div className="space-y-3">
            <h3 className="text-xs font-black text-slate-700 dark:text-slate-300 px-1">
              বিস্তারিত পর্যালোচনা ও ব্যাখ্যা
            </h3>

            {progress.history[0]?.questions.map((item, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl space-y-3"
              >
                <div className="flex gap-2 items-start">
                  <span className={`w-5 h-5 rounded-full text-[10px] font-black flex items-center justify-center shrink-0 ${
                    item.isCorrect 
                      ? 'bg-emerald-500/15 text-emerald-600' 
                      : 'bg-red-500/15 text-red-600'
                  }`}>
                    {toBengaliNumber(idx + 1)}
                  </span>
                  <h4 className="text-xs font-black text-slate-800 dark:text-slate-200 leading-relaxed">
                    {item.question}
                  </h4>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-slate-50 dark:border-slate-850 pt-2.5">
                  <div className="space-y-0.5">
                    <span className="text-slate-400 font-semibold block">আপনার উত্তর:</span>
                    <span className={`font-black flex items-center gap-1 ${
                      item.isCorrect ? 'text-emerald-600' : 'text-rose-600'
                    }`}>
                      {item.isCorrect ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                      {item.selectedOption}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-slate-400 font-semibold block">সঠিক উত্তর:</span>
                    <span className="text-emerald-600 font-black flex items-center gap-1">
                      <CheckCircle2 size={12} /> {item.correctOption}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850 text-[10px] font-semibold text-slate-500 dark:text-slate-400 leading-relaxed">
                  💡 {item.explanation}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
