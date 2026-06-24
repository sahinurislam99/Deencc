/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PrayerTime {
  name: string;
  banglaName: string;
  time: string; // HH:MM
  icon: string;
}

export interface CityData {
  id: string;
  name: string;
  banglaName: string;
  offsetMinutes: number; // Offset from standard Dhaka time
}

export interface NameOfAllah {
  number: number;
  arabic: string;
  transliteration: string;
  banglaMeaning: string;
  englishMeaning: string;
  benefits?: string;
}

export interface Dua {
  id: string;
  category: 'daily' | 'morning_evening' | 'sleeping' | 'travel' | 'home' | 'masjid' | 'food';
  categoryBangla: string;
  title: string;
  arabic: string;
  pronunciation: string;
  meaning: string;
  source?: string;
}

export interface Surah {
  id: string;
  number: number;
  nameEnglish: string;
  nameBangla: string;
  nameArabic: string;
  versesCount: number;
  revelationPlace: 'Makkah' | 'Madinah' | 'মক্কী' | 'মাদানী';
  verses: {
    number: number;
    arabic: string;
    pronunciation: string;
    translation: string;
  }[];
  audioUrl: string;
}

export interface SalahStep {
  id: string;
  stepNo: number;
  title: string;
  description: string;
  imagePlaceholder?: string; // Icon identifier
  actions: {
    instruction: string;
    arabic?: string;
    pronunciation?: string;
    meaning?: string;
  }[];
}

export interface JanazaStep {
  title: string;
  instruction: string;
  arabic?: string;
  pronunciation?: string;
  meaning?: string;
}

export interface CustomZikir {
  id: string;
  arabic: string;
  banglaName: string;
  translation: string;
  count: number;
  target: number;
  createdAt: string;
  history: {
    date: string;
    count: number;
  }[];
}

export interface Hadith {
  id: string;
  narrator: string;
  textBangla: string;
  textArabic?: string;
  source: string;
}

export interface AppAnnouncement {
  id: string;
  date: string;
  title: string;
  content: string;
  type: 'update' | 'announcement' | 'event';
  version?: string;
}

export interface GlobalAudioEngine {
  trackId: string | null;
  isPlaying: boolean;
  loading: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  error: string | null;
  playTrack: (trackId: string, url: string, title: string, subtitle: string) => void;
  pauseTrack: () => void;
  stopTrack: () => void;
  seekTrack: (time: number) => void;
  setVolume: (volume: number) => void;
}

// Advanced Islamic Quiz System Interfaces
export interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  date: string;
  category: string;
  score: number;
  total: number;
  correctAnswers: number;
  wrongAnswers: number;
  questions: {
    question: string;
    selectedOption: string;
    correctOption: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface QuizProgress {
  bestScores: Record<string, number>; // category -> score
  completedCount: number;
  history: QuizAttempt[];
  unlockedBadges: string[];
}

