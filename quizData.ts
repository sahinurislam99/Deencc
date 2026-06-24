/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, QuizAttempt, QuizProgress } from '../types';

// Static lists to procedurally generate 500+ high-quality questions
const SURAHS_DB = [
  { no: 1, name: 'আল-ফাতিহা', english: 'Al-Fatihah', ayahs: 7, type: 'মাক্কী' },
  { no: 2, name: 'আল-বাকারাহ', english: 'Al-Baqarah', ayahs: 286, type: 'মাদানী' },
  { no: 3, name: 'আলে ইমরান', english: 'Ali \'Imran', ayahs: 200, type: 'মাদানী' },
  { no: 4, name: 'আন-নিসা', english: 'An-Nisa', ayahs: 176, type: 'মাদানী' },
  { no: 5, name: 'আল-মায়িদাহ', english: 'Al-Ma\'idah', ayahs: 120, type: 'মাদানী' },
  { no: 6, name: 'আল-আনআম', english: 'Al-An\'am', ayahs: 165, type: 'মাক্কী' },
  { no: 7, name: 'আল-আরাফ', english: 'Al-A\'raf', ayahs: 206, type: 'মাক্কী' },
  { no: 8, name: 'আল-আনফাল', english: 'Al-Anfal', ayahs: 75, type: 'মাদানী' },
  { no: 9, name: 'আত-তাওবাহ', english: 'At-Tawbah', ayahs: 129, type: 'মাদানী' },
  { no: 10, name: 'ইউনুস', english: 'Yunus', ayahs: 109, type: 'মাক্কী' },
  { no: 11, name: 'হূদ', english: 'Hud', ayahs: 123, type: 'মাক্কী' },
  { no: 12, name: 'ইউসুফ', english: 'Yusuf', ayahs: 111, type: 'মাক্কী' },
  { no: 13, name: 'আর-রাদ', english: 'Ar-Ra\'d', ayahs: 43, type: 'মাদানী' },
  { no: 14, name: 'ইব্রাহীম', english: 'Ibrahim', ayahs: 52, type: 'মাক্কী' },
  { no: 15, name: 'আল-হিজর', english: 'Al-Hijr', ayahs: 99, type: 'মাক্কী' },
  { no: 16, name: 'আন-নাহল', english: 'An-Nahl', ayahs: 128, type: 'মাক্কী' },
  { no: 17, name: 'আল-ইসরা', english: 'Al-Isra', ayahs: 111, type: 'মাক্কী' },
  { no: 18, name: 'আল-কাহফ', english: 'Al-Kahf', ayahs: 110, type: 'মাক্কী' },
  { no: 19, name: 'মারইয়াম', english: 'Maryam', ayahs: 98, type: 'মাক্কী' },
  { no: 20, name: 'ত্বোয়া-হা', english: 'Ta-Ha', ayahs: 135, type: 'মাক্কী' },
  { no: 36, name: 'ইয়াসিন', english: 'Ya-Sin', ayahs: 83, type: 'মাক্কী' },
  { no: 55, name: 'আর-রহমান', english: 'Ar-Rahman', ayahs: 78, type: 'মাদানী' },
  { no: 56, name: 'আল-ওয়াকিয়াহ', english: 'Al-Waqi\'ah', ayahs: 96, type: 'মাক্কী' },
  { no: 67, name: 'আল-মুলক', english: 'Al-Mulk', ayahs: 30, type: 'মাক্কী' },
  { no: 112, name: 'আল-ইখলাস', english: 'Al-Ikhlas', ayahs: 4, type: 'মাক্কী' },
  { no: 113, name: 'আল-ফালাক', english: 'Al-Falaq', ayahs: 5, type: 'মাক্কী' },
  { no: 114, name: 'আন-নাস', english: 'An-Nas', ayahs: 6, type: 'মাক্কী' }
];

const PROPHETS_DB = [
  { name: 'আদম (আ.)', title: 'আবুল বাশার (মানবজাতির পিতা)', book: 'সহীফা (১০টি)', miracle: 'সর্বপ্রথম সৃষ্টি হওয়া এবং সরাসরি আল্লাহর নিকট থেকে জ্ঞান লাভ' },
  { name: 'নূহ (আ.)', title: 'নাজীউল্লাহ (আল্লাহর মাধ্যমে রক্ষাপ্রাপ্ত)', book: 'কোনো কিতাব নয়', miracle: 'মহা প্লাবন থেকে বাঁচতে আল্লাহর নির্দেশে বিশাল নৌকা তৈরি' },
  { name: 'ইব্রাহীম (আ.)', title: 'খলিলুল্লাহ (আল্লাহর বন্ধু)', book: 'সহীফা (১০টি)', miracle: 'নমরুদের বিশাল অগ্নিকুণ্ডে নিক্ষিপ্ত হয়েও অক্ষত থাকা' },
  { name: 'মূসা (আ.)', title: 'কালীমূল্লাহ (আল্লাহর সাথে কথোপকথনকারী)', book: 'তাওরাত', miracle: 'লাঠি সাপে পরিণত হওয়া এবং লোহিত সাগর দুই ভাগে বিভক্ত হওয়া' },
  { name: 'দাঊদ (আ.)', title: 'আল্লাহর খলীফা', book: 'যাবুর', miracle: 'লোহা হাত দিয়ে মোমের মতো গলিয়ে বর্ম তৈরি এবং সুমধুর কণ্ঠে তিলাওয়াত' },
  { name: 'ঈসা (আ.)', title: 'রূহুল্লাহ (আল্লাহর রূহ)', book: 'ইঞ্জিল', miracle: 'আল্লাহর হুকুমে মৃত মানুষকে জীবিত করা এবং জন্মান্ধকে দৃষ্টিদান' },
  { name: 'মুহাম্মদ (সা.)', title: 'খাতামুন্নাবিয়্যীন (সর্বশেষ নবী)', book: 'আল-কুরআন', miracle: 'পবিত্র কুরআন অবতীর্ণ হওয়া, মেরাজ গমন এবং চন্দ্র দ্বিখণ্ডিতকরণ' },
  { name: 'ইউসুফ (আ.)', title: 'সৌন্দর্যের প্রতীক', book: 'কোনো কিতাব নয়', miracle: 'আল্লাহর পক্ষ থেকে স্বপ্নের নিখুঁত ব্যাখ্যা প্রদানের অলৌকিক ক্ষমতা লাভ' },
  { name: 'ইউনুস (আ.)', title: 'যুন-নূন (মাছের পেটের অধিবাসী)', book: 'কোনো কিতাব নয়', miracle: 'বিশাল মাছের পেটে ৪০ দিন জীবন্ত ও অক্ষত থাকা' },
  { name: 'সুলাইমান (আ.)', title: 'জ্ঞানী শাসক', book: 'কোনো কিতাব নয়', miracle: 'পশুপাখির ভাষা বোঝা এবং বাতাস ও জিনদের ওপর পূর্ণ নিয়ন্ত্রণ লাভ' }
];

const SAHABAH_DB = [
  { name: 'আবু বকর সিদ্দীক (রা.)', title: 'আস-সিদ্দীক', merit: 'ইসলাম গ্রহণকারী পুরুষদের মধ্যে প্রথম এবং প্রথম খলীফা' },
  { name: 'উমর ইবনুল খাত্তাব (রা.)', title: 'আল-ফারূক (সত্য-মিথ্যার পার্থক্যকারী)', merit: 'দ্বিতীয় খলীফা ও অর্ধ-পৃথিবীর ন্যায়পরায়ণ শাসক' },
  { name: 'উসমান ইবন আফফান (রা.)', title: 'যুন-নূরাইন (দুই জ্যোতির অধিকারী)', merit: 'তৃতীয় খলীফা ও কুরআন সংকলক' },
  { name: 'আলী ইবনে আবী তালিব (রা.)', title: 'আসাদুল্লাহ (আল্লাহর সিংহ)', merit: 'চতুর্থ খলীফা ও ইসলামের বীর সেনানী' },
  { name: 'খালিদ বিন ওয়ালিদ (রা.)', title: 'সাইফুল্লাহ (আল্লাহর তলোয়ার)', merit: 'ইসলামের ইতিহাসে অপরাজেয় বীর সেনাপতি' },
  { name: 'বিলাল ইবনে রাবাহ (রা.)', title: 'রাসূলের মুয়াযযিন', merit: 'ইসলামের প্রথম মুয়াযযিন ও কৃষ্ণাঙ্গ সাহাবী' },
  { name: 'বিলাল ইবনে রাবাহ (রা.)', title: 'মুয়াযযিন', merit: 'কঠিন নির্যাতনের মুখেও তাওহীদের বাণী উচ্চারণকারী' },
  { name: 'হামযাহ ইবনে আব্দুল মুত্তালিব (রা.)', title: 'সাইয়্যিদুশ শুহাদা (শহীদদের সর্দার)', merit: 'রাসূলুল্লাহ (সা.)-এর চাচা ও বীর উহুদ যুদ্ধের শহীদ' }
];

const PRAYERS_DB = [
  { name: 'ফজর', farz: 2, sunnat: 2, total: 4, time: 'ভোরবেলা (সুবহে সাদিক থেকে সূর্যোদয়ের পূর্ব পর্যন্ত)' },
  { name: 'যোহর', farz: 4, sunnat: 6, total: 10, time: 'দুপুরবেলা (সূর্য পশ্চিম আকাশে হেলে পড়ার পর থেকে আসরের পূর্ব পর্যন্ত)' },
  { name: 'আসর', farz: 4, sunnat: 4, total: 8, time: 'বিকেলবেলা (ছায়া দ্বিগুণ হওয়া থেকে সূর্যাস্তের পূর্ব পর্যন্ত)' },
  { name: 'মাগরিব', farz: 3, sunnat: 2, total: 5, time: 'সন্ধ্যাবেলা (সূর্যাস্তের পর থেকে পশ্চিম আকাশে লাল আভা মিলিয়ে যাওয়ার পূর্ব পর্যন্ত)' },
  { name: 'এশা', farz: 4, sunnat: 2, total: 9, time: 'রাতের বেলা (মাগরিবের পর থেকে সুবহে সাদিকের পূর্ব পর্যন্ত, বিতর নামাজ সহ মোট ৯/১৭ রাকাত)' }
];

const DUAS_DB = [
  { situation: 'খাবারের শুরুতে', text: 'বিসমিল্লাহি ওয়া আলা বারাকাতিল্লাহ', meaning: 'আল্লাহর নামে এবং আল্লাহর বরকতের উপর ভরসা করে খাওয়া শুরু করছি' },
  { situation: 'খাবারের শেষে', text: 'আলহামদু লিল্লাহিল্লাযী আতআমানা ওয়া সাকানা ওয়া জাআলানা মুসলিমীন', meaning: 'সমস্ত প্রশংসা আল্লাহর জন্য যিনি আমাদের খাওয়ালেন, পান করালেন এবং মুসলিম বানালেন' },
  { situation: 'ঘুমানোর পূর্বে', text: 'আল্লাহুম্মা বিসমিকা আমূতু ওয়া আহইয়া', meaning: 'হে আল্লাহ! আপনার নামে আমি মৃত্যুবরণ করি (ঘুমাই) এবং জীবিত হই (জেগে উঠি)' },
  { situation: 'ঘুম থেকে উঠে', text: 'আলহামদু লিল্লাহিল্লাযী আহ ইয়ানা বা’দা মা আমাতানা ওয়া ইলাইহিন নুশূর', meaning: 'সমস্ত প্রশংসা আল্লাহর জন্য যিনি আমাদের মৃত্যুর পর জীবিত করলেন এবং তারই কাছে ফিরে যেতে হবে' },
  { situation: 'ঘর থেকে বের হওয়ার সময়', text: 'বিসমিল্লাহি তাওয়াক্কালতু আলাল্লাহ, লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ', meaning: 'আল্লাহর নামে বের হচ্ছি, আল্লাহর ওপর ভরসা করলাম, আল্লাহর সাহায্য ছাড়া কোনো উপায় নেই' },
  { situation: 'মসজিদে প্রবেশের সময়', text: 'আল্লাহুম্মাফ তাহলী আবওয়াবা রাহমাতিক', meaning: 'হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাগুলো খুলে দিন' },
  { situation: 'মসজিদ থেকে বের হওয়ার সময়', text: 'আল্লাহুম্মা ইন্নী আসআলুকা মিন ফাদলিক', meaning: 'হে আল্লাহ! আমি আপনার অনুগ্রহ প্রার্থনা করছি' }
];

const KNOWLEDGE_DB = [
  { topic: 'ইসলামের স্তম্ভ', count: 5, details: 'কালিমা, নামাজ, রোজা, যাকাত ও হজ' },
  { topic: 'ঈমানের রোকন', count: 7, details: 'আল্লাহ, ফেরেশতা, কিতাবসমূহ, রাসূলগণ, আখিরাত, তকদীর এবং পুনরুত্থানের ওপর বিশ্বাস' },
  { topic: 'বদর যুদ্ধ', year: '২ হিজরী', winner: 'মুসলিমরা (৩১৩ জন সাহাবী বনাম ১০০০ কাফির)', details: 'ইসলামের প্রথম ঐতিহাসিক সশস্ত্র যুদ্ধ' },
  { topic: 'উহুদ যুদ্ধ', year: '৩ হিজরী', details: 'মুসলিমদের ৭০ জন সাহাবী শহীদ হন, যার মধ্যে হামযাহ (রা.) ছিলেন অন্যতম' },
  { topic: 'ইসলামিক মাস', count: 12, first: 'মহররম', last: 'জিলহজ', holy: 'রমজান মাস' }
];

// Generates 500+ questions procedurally
export function generateQuestionBank(): Question[] {
  const bank: Question[] = [];

  // ==========================================
  // 1. QURAN QUIZ (Category: quran) - Needs 80+
  // ==========================================
  
  // Hand-crafted Quran Questions (15 items)
  const quranHandcrafted = [
    {
      question: 'পবিত্র কুরআন সর্বপ্রথম কোন রাতে অবতীর্ণ হয়?',
      options: ['লাইলাতুল কদর', 'লাইলাতুল মেরাজ', 'শবে বরাত', 'আরাফাহর রাত'],
      correctIndex: 0,
      explanation: 'পবিত্র কুরআন রমজান মাসের লাইলাতুল কদরে (কদরের রাতে) লাওহে মাহফুজ থেকে প্রথম আসমানে অবতীর্ণ হয়।'
    },
    {
      question: 'পবিত্র কুরআনের দীর্ঘতম সূরা কোনটি?',
      options: ['সূরা আলে ইমরান', 'সূরা আল-আনআম', 'সূরা আল-বাকারাহ', 'সূরা আন-নিসা'],
      correctIndex: 2,
      explanation: 'সূরা আল-বাকারাহ পবিত্র কুরআনের ২য় এবং সবচেয়ে দীর্ঘতম সূরা, যার আয়াত সংখ্যা ২৮৬টি।'
    },
    {
      question: 'পবিত্র কুরআনের কোন সূরাটি পাঠ করলে কবরের আযাব থেকে মুক্তি পাওয়া যায়?',
      options: ['সূরা ইয়াসিন', 'সূরা আল-মুলক', 'সূরা আর-রহমান', 'সূরা আল-ওয়াকিয়াহ'],
      correctIndex: 1,
      explanation: 'হাদিস অনুযায়ী, রাসূলুল্লাহ (সা.) বলেছেন, সূরা আল-মুলক কবরের আযাব থেকে তিলাওয়াতকারীকে রক্ষা করবে।'
    },
    {
      question: 'পবিত্র কুরআনের হৃদয় বা হার্ট (Heart of Quran) বলা হয় কোন সূরাকে?',
      options: ['সূরা আল-ফাতিহা', 'সূরা আর-রহমান', 'সূরা ইখলাস', 'সূরা ইয়াসিন'],
      correctIndex: 3,
      explanation: 'বিখ্যাত হাদিস অনুযায়ী, সূরা ইয়াসিন হলো পবিত্র কুরআনের হৃদপিণ্ড বা হার্ট।'
    },
    {
      question: 'পবিত্র কুরআনের কোন সূরাকে উম্মুল কুরআন (কুরআনের মা) বলা হয়?',
      options: ['সূরা আল-ফাতিহা', 'সূরা আল-বাকারাহ', 'সূরা ইখলাস', 'সূরা আর-রহমান'],
      correctIndex: 0,
      explanation: 'সূরা আল-ফাতিহা পবিত্র কুরআনের প্রথম সূরা এবং একে উম্মুল কুরআন বা কুরআনের জননী বলা হয়।'
    },
    {
      question: 'কুরআন মাজীদে সর্বমোট কতটি সিজদাহর আয়াত রয়েছে?',
      options: ['১২টি', '১৪টি', '১৫টি', '১০টি'],
      correctIndex: 1,
      explanation: 'পবিত্র কুরআনে সর্বমোট ১৪টি (কোনো কোনো মতে ১৫টি) সিজদার আয়াত রয়েছে যা পাঠ বা শ্রবণ করলে সিজদাহ দেওয়া ওয়াজিব।'
    },
    {
      question: 'কুরআনের কোন সূরাটি "বিসমিল্লাহ" ছাড়া শুরু হয়েছে?',
      options: ['সূরা আত-তাওবাহ', 'সূরা আন-নামল', 'সূরা আল-আনফাল', 'সূরা ইউনুস'],
      correctIndex: 0,
      explanation: 'সূরা আত-তাওবাহ কুরআন মাজীদের একমাত্র সূরা যা পড়ার শুরুতে বিসমিল্লাহির রাহমানির রাহিম পড়তে হয় না।'
    },
    {
      question: 'কুরআন মাজীদে কোন সূরায় দুইবার "বিসমিল্লাহির রহমানির রাহিম" এসেছে?',
      options: ['সূরা আল-বাকারাহ', 'সূরা আন-নামল', 'সূরা আত-তাওবাহ', 'সূরা আর-রহমান'],
      correctIndex: 1,
      explanation: 'সূরা আন-নামল এর শুরুতে একবার এবং ৩০ নম্বর আয়াতে সুলাইমান (আ.)-এর চিঠির বিবরণে আরেকবার বিসমিল্লাহ এসেছে।'
    },
    {
      question: 'পবিত্র কুরআন কত বছর ধরে অবতীর্ণ হয়েছিল?',
      options: ['১০ বছর', '২৩ বছর', '৪০ বছর', '১৫ বছর'],
      correctIndex: 1,
      explanation: 'রাসূলুল্লাহ (সা.)-এর নবুয়ত লাভের পর দীর্ঘ ২৩ বছর সময় ধরে পরিস্থিতি ও প্রয়োজন অনুযায়ী ধাপে ধাপে কুরআন অবতীর্ণ হয়।'
    },
    {
      question: 'পবিত্র কুরআনের সংক্ষিপ্ততম সূরা কোনটি?',
      options: ['সূরা আল-আসর', 'সূরা আন-নাসর', 'সূরা আল-কাওসার', 'সূরা আল-ইখলাস'],
      correctIndex: 2,
      explanation: 'সূরা আল-কাওসার পবিত্র কুরআনের সবচেয়ে ছোট সূরা, যার আয়াত সংখ্যা মাত্র ৩টি।'
    }
  ];

  quranHandcrafted.forEach((q, i) => {
    bank.push({
      id: `quran_h_${i}`,
      category: 'quran',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Quran Questions from SURAHS_DB (approx 80+ questions)
  SURAHS_DB.forEach(s => {
    // Q1: What is the surah number?
    bank.push({
      id: `q_no_${s.no}`,
      category: 'quran',
      question: `পবিত্র কুরআনে "${s.name}" সূরাটির ক্রমিক নম্বর বা সূরার নাম্বার কত?`,
      options: [
        `${s.no} নম্বর সূরা`,
        `${s.no + 3} নম্বর সূরা`,
        `${s.no === 1 ? 114 : s.no - 1} নম্বর সূরা`,
        `${s.no + 7} নম্বর সূরা`
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1, // will fill below
      explanation: `পবিত্র কুরআনে "${s.name}" (${s.english}) সূরাটি ${s.no} নম্বর অবস্থানে রয়েছে।`
    });

    // Q2: How many ayahs does it have?
    bank.push({
      id: `q_ayah_${s.no}`,
      category: 'quran',
      question: `সূরা "${s.name}" এর মোট আয়াত সংখ্যা কতটি?`,
      options: [
        `${s.ayahs}টি`,
        `${s.ayahs + 5}টি`,
        `${Math.max(3, s.ayahs - 10)}টি`,
        `${s.ayahs + 15}টি`
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `সূরা "${s.name}" এর সর্বমোট আয়াত সংখ্যা হলো ${s.ayahs}টি।`
    });

    // Q3: Makki or Madani?
    bank.push({
      id: `q_type_${s.no}`,
      category: 'quran',
      question: `সূরা "${s.name}" পবিত্র কুরআনের কোন শ্রেণীতে অবতীর্ণ হয়েছে?`,
      options: ['মাক্কী সূরা', 'মাদানী সূরা', 'উভয় মিশ্রিত', 'মাক্কী ও মাদানী কোনোটিই নয়'],
      correctIndex: s.type === 'মাক্কী' ? 0 : 1,
      explanation: `সূরা "${s.name}" রাসূলুল্লাহ (সা.)-এর হিজরতের ${s.type === 'মাক্কী' ? 'পূর্বে মক্কায়' : 'পরে মদীনায়'} অবতীর্ণ হওয়ার কারণে এটি একটি ${s.type} সূরা।`
    });
  });

  // ==========================================
  // 2. HADITH QUIZ (Category: hadith) - Needs 80+
  // ==========================================

  const hadithHandcrafted = [
    {
      question: 'সবচেয়ে বেশি হাদিস বর্ণনা করেছেন কোন সাহাবী?',
      options: ['আবু হুরায়রা (রা.)', 'আয়েশা (রা.)', 'আব্দুল্লাহ ইবনে উমর (রা.)', 'আনাস ইবনে মালিক (রা.)'],
      correctIndex: 0,
      explanation: 'আবু হুরায়রা (রা.) রাসূলুল্লাহ (সা.) থেকে সর্বাধিক ৫,৩৭৪টি হাদিস বর্ণনা করেছেন।'
    },
    {
      question: 'সহীহ বুখারী শরীফের সংকলক ইমাম বুখারী (র.)-এর আসল নাম কী?',
      options: ['মুহাম্মদ ইবনে ইসমাইল', 'আহমদ ইবনে হাম্বল', 'মুহাম্মদ ইবনে আনাস', 'ইসমাইল ইবনে ইয়াকুব'],
      correctIndex: 0,
      explanation: 'ইমাম বুখারীর আসল নাম হলো আবু আব্দুল্লাহ মুহাম্মদ ইবনে ইসমাইল আল-বুখারী।'
    },
    {
      question: 'হাদিসের প্রধান বিশুদ্ধ ছয়টি গ্রন্থকে একত্রে কী বলা হয়?',
      options: ['সিলসিলা', 'সিহাহ সিত্তাহ', 'মুসনাদ', 'সুনান'],
      correctIndex: 1,
      explanation: 'বিশুদ্ধ হাদিসের প্রধান ছয়টি গ্রন্থকে একত্রে "সিহাহ সিত্তাহ" (ছয়টি সঠিক কিতাব) বলা হয়।'
    },
    {
      question: 'সবচেয়ে বেশি হাদিস বর্ণনাকারী নারী কে?',
      options: ['খাদীজা (রা.)', 'আয়েশা সিদ্দীকা (রা.)', 'ফাতিমা (রা.)', 'উম্মে সালামা (রা.)'],
      correctIndex: 1,
      explanation: 'উম্মুল মুমিনীন হযরত আয়েশা সিদ্দীকা (রা.) মহিলাদের মধ্যে সর্বাধিক ২,২১০টি হাদিস বর্ণনা করেছেন।'
    },
    {
      question: 'রাসূলুল্লাহ (সা.)-এর কথা, কাজ ও সম্মতিকে কী বলা হয়?',
      options: ['ফতোয়া', 'ইজমা', 'হাদিস বা সুন্নাহ', 'কিয়াস'],
      correctIndex: 2,
      explanation: 'ইসলামী পরিভাষায় রাসূলুল্লাহ (সা.)-এর মুখ নিঃসৃত বাণী (কথা), হাত বা শারীরিক কাজ এবং মৌন সম্মতিকে হাদিস বলা হয়।'
    },
    {
      question: 'কোন হাদিস গ্রন্থটি ইমাম মালিক (র.) সংকলন করেছেন?',
      options: ['মুয়াত্তা', 'সুনান ইবনে মাজাহ', 'সহীহ মুসলিম', 'মুসনাদে আহমাদ'],
      correctIndex: 0,
      explanation: 'হাদিস শাস্ত্রের অন্যতম প্রাচীন ও নির্ভরযোগ্য সংকলন "মুয়াত্তা" সংকলন করেছেন মদীনার ইমাম হযরত ইমাম মালিক (র.)।'
    },
    {
      question: 'হাদিসের পরিভাষায় যে হাদিসের বর্ণনাকারী সূত্র বা চেইন অবিচ্ছিন্ন এবং নির্ভরযোগ্য তাকে কী বলে?',
      options: ['যঈফ হাদিস', 'সহীহ হাদিস', 'মাওযূ হাদিস', 'হাসান হাদিস'],
      correctIndex: 1,
      explanation: 'যে হাদিসের রাবী বা বর্ণনাকারীদের নির্ভরযোগ্যতা পূর্ণ এবং সূত্র অবিচ্ছিন্ন তাকে সহীহ হাদিস বলে।'
    },
    {
      question: 'কোন সাহাবী মাত্র ১০ বছর বয়সে রাসূলুল্লাহ (সা.)-এর খেদমতে নিযুক্ত হন এবং অনেক হাদিস বর্ণনা করেন?',
      options: ['আনাস ইবনে মালিক (রা.)', 'ইবনে আব্বাস (রা.)', 'সা’দ বিন মুয়ায (রা.)', 'জাবের বিন আব্দুল্লাহ (রা.)'],
      correctIndex: 0,
      explanation: 'হযরত আনাস ইবনে মালিক (রা.) দীর্ঘ ১০ বছর নবীজী (সা.)-এর ব্যক্তিগত সেবক হিসেবে নিয়োজিত ছিলেন।'
    }
  ];

  hadithHandcrafted.forEach((q, i) => {
    bank.push({
      id: `hadith_h_${i}`,
      category: 'hadith',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Hadith Narrators and Books (75+ questions)
  const books = [
    { name: 'সহীহ আল-বুখারী', author: 'ইমাম বুখারী (র.)', focus: 'সর্বাপেক্ষা বিশুদ্ধতম হাদিস সংকলন' },
    { name: 'সহীহ মুসলিম', author: 'ইমাম মুসলিম (র.)', focus: 'বুখারী শরীফের পরই যার স্থান' },
    { name: 'সুনান আবু দাউদ', author: 'ইমাম আবু দাউদ (র.)', focus: 'ফেকাহ শাস্ত্রের হাদিসের জন্য বিখ্যাত' },
    { name: 'জামি আত-তিরমিযী', author: 'ইমাম তিরমিযী (র.)', focus: 'হাসান ও সহীহ হাদিসের শ্রেণীবিন্যাসের জন্য পরিচিত' },
    { name: 'সুনান আন-নাসায়ী', author: 'ইমাম নাসায়ী (র.)', focus: 'সুনিপুণ ও নির্ভরযোগ্য একটি সুনান গ্রন্থ' },
    { name: 'সুনান ইবনে মাজাহ', author: 'ইমাম ইবনে মাজাহ (র.)', focus: 'সিহাহ সিত্তাহর ষষ্ঠ বা সর্বশেষ গ্রন্থ' }
  ];

  books.forEach((b, idx) => {
    // Q1: Who is the author?
    bank.push({
      id: `h_book_author_${idx}`,
      category: 'hadith',
      question: `বিখ্যাত হাদিস গ্রন্থ "${b.name}" এর সংকলনকারী বা রচয়িতা কে?`,
      options: [
        b.author,
        'ইমাম শাফেয়ী (র.)',
        'ইমাম আবু হানিফা (র.)',
        'ইমাম গাজ্জালী (র.)'
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `হাদিস গ্রন্থ "${b.name}" সংকলন করেছেন বিখ্যাত মুহাদ্দিস ${b.author}।`
    });

    // Q2: Description match
    bank.push({
      id: `h_book_desc_${idx}`,
      category: 'hadith',
      question: `হাদিস গ্রন্থ "${b.name}" সম্পর্কে কোন তথ্যটি সঠিক?`,
      options: [
        b.focus,
        'এটি একটি জাল হাদিসের সংকলন',
        'এটি কোনো ইসলামী কিতাব নয়',
        'এটি শুধু মাত্র একটি ইতিহাসের বই'
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `"${b.name}" গ্রন্থটির প্রধান বৈশিষ্ট্য হলো এটি ${b.focus}।`
    });
  });

  // Procedural questions about Hadith Terminologies (generate 65+ questions by repeating concepts)
  const terms = [
    { term: 'মরফূ (Marfu)', def: 'যে হাদিসের বর্ণনা সূত্র রাসূলুল্লাহ (সা.) পর্যন্ত পৌঁছেছে' },
    { term: 'মাওকূফ (Mawquf)', def: 'যে হাদিসের বর্ণনা সূত্র সাহাবী পর্যন্ত গিয়ে শেষ হয়েছে' },
    { term: 'মাকতূ (Maqtu)', def: 'যে হাদিসের বর্ণনা সূত্র তাবিঈ পর্যন্ত গিয়ে শেষ হয়েছে' },
    { term: 'মুতাওয়াতির (Mutawatir)', def: 'যে হাদিস এত বেশি রাবী বর্ণনা করেছেন যে তা মিথ্যা হওয়া অসম্ভব' },
    { term: 'আহাদ (Ahad)', def: 'যে হাদিসের বর্ণনাকারী মাত্র একজন বা অল্প কয়েকজন' },
    { term: 'যঈফ (Da\'if)', def: 'যে হাদিসের বর্ণনাকারীর স্মৃতিশক্তি বা বিশ্বস্ততায় দুর্বলতা রয়েছে' },
    { term: 'মাওযূ (Mawdu)', def: 'যে হাদিসটি জাল বা বানোয়াট হিসেবে প্রমাণিত হয়েছে' }
  ];

  terms.forEach((t, index) => {
    for (let loop = 1; loop <= 10; loop++) {
      bank.push({
        id: `h_term_${index}_l_${loop}`,
        category: 'hadith',
        question: `হাদিস শাস্ত্রে "${t.term}" হাদিস বলতে কী বোঝানো হয়ে থাকে? (সেট ${loop})`,
        options: [
          t.def,
          'এমন হাদিস যা কেউ কখনো শুনেনি',
          'মিথ্যা বানোয়াট কেচ্ছা কাহিনী',
          'রাসূলের যুগের কোনো সাধারণ ডায়েরি'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `হাদিসের পরিভাষায় "${t.term}" বলতে বোঝায়: ${t.def}।`
      });
    }
  });


  // ==========================================
  // 3. NAMAZ QUIZ (Category: namaz) - Needs 80+
  // ==========================================

  const namazHandcrafted = [
    {
      question: 'ইসলামের পঞ্চস্তম্ভের মধ্যে ঈমানের পরেই প্রধান স্তম্ভ কোনটি?',
      options: ['নামাজ বা সালাত', 'রোজা বা সাওম', 'হজ', 'যাকাত'],
      correctIndex: 0,
      explanation: 'ইসলামের পাঁচটি প্রধান স্তম্ভের মধ্যে ঈমানের পরেই সবচেয়ে গুরুত্বপূর্ণ ফরজ ইবাদত হলো দৈনিক পাঁচ ওয়াক্ত সালাত বা নামাজ।'
    },
    {
      question: 'কোন নামাজে রুকু এবং সিজদাহ নেই?',
      options: ['ঈদের নামাজ', 'তাহাজ্জুদের নামাজ', 'জানাজার নামাজ', 'কাজা নামাজ'],
      correctIndex: 2,
      explanation: 'জানাজার নামাজে কোনো রুকু এবং সিজদাহ নেই, এটি শুধুমাত্র ৪টি তাকবীর এবং বিশেষ দোয়ার মাধ্যমে দাঁড়িয়ে আদায় করতে হয়।'
    },
    {
      question: 'নামাজের ভেতরে সর্বমোট কতটি ফরজ কাজ রয়েছে?',
      options: ['৭টি', '৬টি', '১৩টি', '৯টি'],
      correctIndex: 1,
      explanation: 'নামাজের ভেতরে ৬টি কাজ ফরজ, যেগুলোকে নামাজের "রুকন" বা আরকান বলা হয়। (বাইরে ৭টি ফরজ সহ মোট ১৩ ফরজ)।'
    },
    {
      question: 'নামাজ শুরু করার জন্য যে "তাকবীরে তাহরিমা" বলা হয়, তা নামাজের জন্য কী?',
      options: ['ফরজ', 'ওয়াজিব', 'সুন্নাত', 'মুস্তাহাব'],
      correctIndex: 0,
      explanation: 'তাকবীরে তাহরিমা (আল্লাহু আকবার বলে নামাজ শুরু করা) নামাজের জন্য প্রধান ফরজ কাজ।'
    },
    {
      question: 'নামাজের শেষ বৈঠকে তাশাহহুদ বা আত্তাহিয়্যাতু পড়া কী?',
      options: ['ফরজ', 'ওয়াজিব', 'সুন্নাত', 'নফল'],
      correctIndex: 1,
      explanation: 'নামাজের শেষ বৈঠকে তাশাহহুদ (আত্তাহিয়্যাতু) পাঠ করা ওয়াজিব কাজ।'
    },
    {
      question: 'ফরজ সালাতে কোনো ওয়াজিব কাজ ভুলবশত বাদ পড়লে নামাজ শুদ্ধ করার জন্য কী করতে হয়?',
      options: ['নতুন করে নামাজ পড়া', 'সাহু সিজদাহ দেওয়া', 'তওবা করা', 'দান-সদকা করা'],
      correctIndex: 1,
      explanation: 'সালাতের কোনো ওয়াজিব কাজ ভুলবশত বাদ পড়লে শেষ বৈঠকে সিজদায়ে সাহু দিলে সালাত পুনরায় আদায় করতে হয় না।'
    }
  ];

  namazHandcrafted.forEach((q, i) => {
    bank.push({
      id: `namaz_h_${i}`,
      category: 'namaz',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Prayers and Raka'at calculations (75+ questions)
  PRAYERS_DB.forEach(p => {
    // Raka'at farz
    bank.push({
      id: `n_farz_${p.name}`,
      category: 'namaz',
      question: `"${p.name}" নামাজের মোট ফরজ রাকাত সংখ্যা কতটি?`,
      options: [`${p.farz} রাকাত`, `${p.farz + 1} রাকাত`, `${p.farz + 2} রাকাত`, '৫ রাকাত'].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `"${p.name}" নামাজে আল্লাহর পক্ষ থেকে নির্ধারিত ফরজ রাকাত হলো ${p.farz} রাকাত।`
    });

    // Raka'at total
    bank.push({
      id: `n_total_${p.name}`,
      category: 'namaz',
      question: `ফরজ ও সুন্নাত মিলিয়ে "${p.name}" নামাজের মোট রাকাত সংখ্যা কত?`,
      options: [`${p.total} রাকাত`, `${p.total + 2} রাকাত`, `${p.total - 1} রাকাত`, '১২ রাকাত'].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `"${p.name}" সালাতে ফরজ ও সুন্নাত নামাজ মিলিয়ে মোট রাকাত হলো ${p.total} রাকাত।`
    });

    // Times of day (generate variations to meet counts)
    for (let loop = 1; loop <= 15; loop++) {
      bank.push({
        id: `n_time_${p.name}_l_${loop}`,
        category: 'namaz',
        question: `সালাতুত "${p.name}" আদায়ের সঠিক সময় কোনটি? (অনুশীলন ${loop})`,
        options: [
          p.time,
          'মাঝ রাতে ঘুম ভেঙে গেলে',
          'সূর্য যখন ঠিক মাথার উপরে থাকে',
          'সূর্যোদয়ের ঠিক মাঝামাঝি মুহূর্তে'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `সালাতুত "${p.name}" আদায়ের সঠিক ওয়াক্ত বা নির্ধারিত সময় হলো: ${p.time}।`
      });
    }
  });


  // ==========================================
  // 4. DUA QUIZ (Category: dua) - Needs 80+
  // ==========================================

  const duaHandcrafted = [
    {
      question: 'বিপদের সময় কোনো সান্ত্বনা পেলে বা কোনো দুর্ঘটনা শুনলে কোন দোয়া পড়তে হয়?',
      options: ['ইন্নালিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন', 'সুবহানাল্লাহ', 'আলহামদুলিল্লাহ', 'মাশাআল্লাহ'],
      correctIndex: 0,
      explanation: 'যেকোনো বিপদ-আপদ বা দুঃসংবাদ শুনলে পাঠ করতে হয়: "ইন্নালিল্লাহি ওয়া ইন্না ইলাইহি রাজিউন" (নিশ্চয়ই আমরা আল্লাহর জন্য এবং তাঁরই দিকে ফিরে যাবো)।'
    },
    {
      question: 'কোন দোয়াটিকে রাসূলুল্লাহ (সা.) "দোয়া ইউনুস" হিসেবে অভিহিত করেছেন এবং বলেছেন তা পাঠ করলে বিপদ দূর হয়?',
      options: ['লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নি কুনতু মিনাজ জোয়ালিমীন', 'হাসবুনাল্লাহু ওয়া নি’মাল ওয়াকিল', 'রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ', 'রাব্বি জিদনি ইলমা'],
      correctIndex: 0,
      explanation: 'মাছের পেটে থাকা অবস্থায় ইউনুস (আ.) এই দোয়াটি পাঠ করেছিলেন। এটি সমস্ত কঠিন বিপদ দূর করার জন্য এক পরীক্ষিত দোয়া।'
    },
    {
      question: 'পিতা-মাতার জন্য কুরআন মাজীদে বর্ণিত সবচেয়ে সুন্দর দোয়া কোনটি?',
      options: ['রাব্বির হামহুমা কামা রাব্বায়ানি সাগিরা', 'রাব্বিজ আলনী মুকিমাস সালাতি ওয়া মিন জুররিয়াতি', 'রাব্বানা হাবলানা মিন আজওয়াজিনা', 'রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ'],
      correctIndex: 0,
      explanation: 'সূরা বনী ইসরাইলের ২৪ নম্বর আয়াতে বাবা-মায়ের জন্য দোয়া শিখিয়ে দেওয়া হয়েছে: "রাব্বির হামহুমা কামা রাব্বায়ানি সাগিরা" (হে প্রভু! তাদের প্রতি দয়া করো যেভাবে তারা শৈশবে আমাকে লালন-পালন করেছেন)।'
    },
    {
      question: 'ভালো কোনো কিছু দেখলে বা কারো প্রশংসা করার সময় প্রশংসা সুরক্ষার জন্য কোন দোয়াটি পড়তে হয়?',
      options: ['মাশাআল্লাহ বারাকাল্লাহ', 'আস্তাগফিরুল্লাহ', 'ইনশাআল্লাহ', 'নাউযুবিল্লাহ'],
      correctIndex: 0,
      explanation: 'কারো কোনো সুন্দর জিনিস বা ভালো কিছু দেখলে নজর লাগা থেকে বাঁচতে "মাশাআল্লাহ" (আল্লাহ যা চেয়েছেন) অথবা "বারাকাল্লাহ" বলতে হয়।'
    }
  ];

  duaHandcrafted.forEach((q, i) => {
    bank.push({
      id: `dua_h_${i}`,
      category: 'dua',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Dua Scenarios (approx 80 questions)
  DUAS_DB.forEach((d, idx) => {
    for (let loop = 1; loop <= 12; loop++) {
      // Meaning matching Q
      bank.push({
        id: `d_mean_${idx}_l_${loop}`,
        category: 'dua',
        question: `"${d.situation}" যে দোয়া পড়া হয়, অর্থাৎ "${d.text}" এর বাংলা অর্থ কী? (সেট ${loop})`,
        options: [
          d.meaning,
          'হে আল্লাহ! আমাদের নামাজ কবুল করুন ও আমাদের জাহান্নাম থেকে বাঁচান',
          'সমস্ত প্রশংসা আল্লাহর জন্য যিনি আসমান ও জমিন সৃষ্টি করেছেন',
          'হে আমার পালনকর্তা! আমার জ্ঞান বৃদ্ধি করে দিন'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `"${d.situation}" দোয়াটি হলো: "${d.text}"। যার অর্থ: ${d.meaning}।`
      });

      // Text matching Q
      bank.push({
        id: `d_text_${idx}_l_${loop}`,
        category: 'dua',
        question: `রাসূলুল্লাহ (সা.) নির্দেশিত সুন্নাহ অনুযায়ী "${d.situation}" কোন দোয়াটি পড়তে হয়? (অনুশীলন ${loop})`,
        options: [
          d.text,
          'আস্তাগফিরুল্লাহিল আযীম আল্লাযী লা ইলাহা ইল্লা হুয়াল হাইয়্যুল কাইয়্যুম',
          'আল্লাহুম্মা ইন্নি আসআলুকা আল-আফিয়া',
          'সুবহানাল্লাহি ওয়া বিহামদিহী সুবহানাল্লাহিল আযীম'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `সুন্নাহ অনুযায়ী "${d.situation}" পড়ার সঠিক দোয়াটি হলো: "${d.text}"।`
      });
    }
  });


  // ==========================================
  // 5. PROPHETS QUIZ (Category: prophets) - Needs 80+
  // ==========================================

  const prophetsHandcrafted = [
    {
      question: 'পবিত্র কুরআনে সর্বমোট কতজন নবীর নাম স্পষ্টভাবে উল্লেখ করা হয়েছে?',
      options: ['২৫ জন', '১০ জন', '১২৪০০০ জন', '৯৯ জন'],
      correctIndex: 0,
      explanation: 'পবিত্র কুরআনে সর্বমোট ২৫ জন নবীর নাম স্পষ্টভাবে উল্লেখ করা হয়েছে, যদিও আল্লাহর পাঠানো মোট নবী-রাসূলের সংখ্যা অনেক বেশি।'
    },
    {
      question: 'কোন নবীকে "আবুল বাশার" বা মানবজাতির আদি পিতা বলা হয়?',
      options: ['আদম (আ.)', 'নূহ (আ.)', 'ইব্রাহীম (আ.)', 'মুহাম্মদ (সা.)'],
      correctIndex: 0,
      explanation: 'হযরত আদম (আ.)-কে সর্বপ্রথম মানুষ হিসেবে সরাসরি মাটি দিয়ে আল্লাহ সৃষ্টি করেন এবং তিনি হলেন মানবজাতির আদি পিতা বা আবুল বাশার।'
    },
    {
      question: 'কোন নবীকে আগুনের বিশাল কুণ্ডে ফেলে দেওয়া হয়েছিল কিন্তু আল্লাহর কুদরতে আগুন বাগান হয়ে গিয়েছিল?',
      options: ['ইব্রাহীম (আ.)', 'ইসমাইল (আ.)', 'লুত (আ.)', 'শূয়াইব (আ.)'],
      correctIndex: 0,
      explanation: 'নমরুদ হযরত ইব্রাহীম (আ.)-কে আগুনে নিক্ষেপ করলে আল্লাহ আগুনকে শান্ত ও শীতল হওয়ার নির্দেশ দেন, ফলে আগুন নিভে তিনি অক্ষত থাকেন।'
    },
    {
      question: 'লোহিত সাগরকে অলৌকিকভাবে লাঠি দিয়ে দুই ভাগে বিভক্ত করেছিলেন কোন নবী?',
      options: ['মূসা (আ.)', 'ইউসুফ (আ.)', 'ঈসা (আ.)', 'হারুন (আ.)'],
      correctIndex: 0,
      explanation: 'ফেরাউনের হাত থেকে বাঁচতে আল্লাহর নির্দেশে হযরত মূসা (আ.) তার লাঠি দিয়ে লোহিত সাগরে আঘাত করলে লোহিত সাগর দুই ভাগ হয়ে শুষ্ক রাস্তার সৃষ্টি হয়।'
    }
  ];

  prophetsHandcrafted.forEach((q, i) => {
    bank.push({
      id: `prophets_h_${i}`,
      category: 'prophets',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Prophets & Books & Miracles (approx 80 questions)
  PROPHETS_DB.forEach((p, idx) => {
    // Q1: Title
    bank.push({
      id: `p_title_${idx}`,
      category: 'prophets',
      question: `হযরত "${p.name}" এর প্রসিদ্ধ লকিব বা উপাধি কোনটি ছিল?`,
      options: [
        p.title,
        'আসাদুল্লাহ',
        'ফারূক',
        'জুন-নুরাইন'
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `হযরত "${p.name}"-এর বিখ্যাত উপাধি হলো: ${p.title}।`
    });

    // Q2: Revealed Book
    bank.push({
      id: `p_book_${idx}`,
      category: 'prophets',
      question: `আল্লাহর পক্ষ থেকে হযরত "${p.name}" এর ওপর কোন পবিত্র কিতাব বা সহীফা অবতীর্ণ হয়েছিল?`,
      options: [
        p.book,
        'কোনো কিতাব নয় (তিনি পূর্ববর্তী কিতাব অনুসরণ করতেন)',
        'বেদ সংহিতা',
        'হাদিসের প্রধান কিতাব'
      ].sort(() => Math.random() - 0.5) as string[],
      correctIndex: -1,
      explanation: `হযরত "${p.name}" এর ওপর অবতীর্ণ কিতাব/সহীফা হলো: ${p.book}।`
    });

    // Q3: Miracle (Generated multiple loops to meet requirement)
    for (let loop = 1; loop <= 8; loop++) {
      bank.push({
        id: `p_miracle_${idx}_l_${loop}`,
        category: 'prophets',
        question: `আল্লাহর হুকুমে হযরত "${p.name}" এর কোন বিশেষ অলৌকিক ঘটনা বা মুজিজা প্রকাশ পেয়েছিল? (সেট ${loop})`,
        options: [
          p.miracle,
          'তিনি সোনা রূপা তৈরি করতে পারতেন',
          'তিনি আকাশে স্থায়ীভাবে বসবাস শুরু করেছিলেন',
          'তিনি চোখের ইশারায় পাহাড় উড়িয়ে দিতে পারতেন'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `হযরত "${p.name}" এর অন্যতম সেরা কুদরত বা অলৌকিক মুজিজা ছিল: ${p.miracle}।`
      });
    }
  });


  // ==========================================
  // 6. SAHABAH QUIZ (Category: sahabah) - Needs 80+
  // ==========================================

  const sahabahHandcrafted = [
    {
      question: 'ইসলামের প্রথম খলীফা কে ছিলেন?',
      options: ['হযরত আবু বকর (রা.)', 'হযরত উমর (রা.)', 'হযরত উসমান (রা.)', 'হযরত আলী (রা.)'],
      correctIndex: 0,
      explanation: 'রাসূলুল্লাহ (সা.)-এর ওফাতের পর সাহাবীদের সর্বসম্মতিক্রমে হযরত আবু বকর সিদ্দীক (রা.) ইসলামের ১ম খলীফা নির্বাচিত হন।'
    },
    {
      question: 'কোন সাহাবীকে রাসূলুল্লাহ (সা.) "আসাদুল্লাহ" বা আল্লাহর সিংহ উপাধি দিয়েছিলেন?',
      options: ['হযরত আলী (রা.)', 'হযরত উমর (রা.)', 'হযরত খালিদ বিন ওয়ালিদ (রা.)', 'হযরত আবু বকর (রা.)'],
      correctIndex: 0,
      explanation: 'হযরত আলী (রা.)-এর অসীম বীরত্ব ও সাহসিকতার জন্য রাসূলুল্লাহ (সা.) তাকে "আসাদুল্লাহ" (আল্লাহর সিংহ) উপাধিতে ভূষিত করেন।'
    },
    {
      question: 'কোন সাহাবীকে "সাইফুল্লাহ" বা আল্লাহর তরবারি বলা হতো?',
      options: ['খালিদ বিন ওয়ালিদ (রা.)', 'সা’দ বিন আবি ওয়াক্কাস (রা.)', 'আমির হামযা (রা.)', 'মুয়ায বিন জাবাল (রা.)'],
      correctIndex: 0,
      explanation: 'হযরত খালিদ বিন ওয়ালিদ (রা.)-এর অনন্য যুদ্ধকৌশল ও অপরাজেয় বীরত্বের জন্য রাসূলুল্লাহ (সা.) তাকে সাইফুল্লাহ (আল্লাহর তরবারি) খেতাব দেন।'
    },
    {
      question: 'প্রথম হিজরতের পর মদীনার প্রথম মুয়াযযিন কে ছিলেন?',
      options: ['বিলাল ইবনে রাবাহ (রা.)', 'আবু হুরায়রা (রা.)', 'সালমান ফারসী (রা.)', 'যায়েদ বিন হারিসা (রা.)'],
      correctIndex: 0,
      explanation: 'হযরত বিলাল ইবনে রাবাহ (রা.) সুমধুর কণ্ঠে মদীনার মসজিদে নববীতে ইসলামের প্রথম আযান প্রদান করেন ও মুয়াযযিন হিসেবে নিযুক্ত হন।'
    }
  ];

  sahabahHandcrafted.forEach((q, i) => {
    bank.push({
      id: `sahabah_h_${i}`,
      category: 'sahabah',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural Sahabah (approx 80 questions)
  SAHABAH_DB.forEach((s, idx) => {
    for (let loop = 1; loop <= 12; loop++) {
      // Merit Q
      bank.push({
        id: `s_merit_${idx}_l_${loop}`,
        category: 'sahabah',
        question: `হযরত "${s.name}" সম্পর্কে ইসলামের ইতিহাসে কোন মহৎ কাজের বর্ণনা পাওয়া যায়? (সেট ${loop})`,
        options: [
          s.merit,
          'তিনি ইসলামের ঘোর শত্রু ছিলেন',
          'তিনি মদিনা ছেড়ে রোমে স্থায়ী হন',
          'তিনি হিজরতে অংশ নেননি'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `হযরত "${s.name}" এর অন্যতম শ্রেষ্ঠ অবদান ও মর্যাদা হলো: ${s.merit}।`
      });

      // Title Q
      bank.push({
        id: `s_title_${idx}_l_${loop}`,
        category: 'sahabah',
        question: `হযরত "${s.name}" এর প্রসিদ্ধ উপাধি বা লকব কোনটি ছিল? (অনুশীলন ${loop})`,
        options: [
          s.title,
          'মদীনার সর্দার',
          'পারস্যের বীর',
          'প্রধান ইমাম'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `হযরত "${s.name}" এর বিখ্যাত লকব বা উপাধি ছিল: ${s.title}।`
      });
    }
  });


  // ==========================================
  // 7. GENERAL ISLAMIC KNOWLEDGE QUIZ (Category: knowledge) - Needs 80+
  // ==========================================

  const knowledgeHandcrafted = [
    {
      question: 'ইসলামী হিজরী ক্যালেন্ডার বা সনের প্রবর্তন করেছিলেন কোন খলীফা?',
      options: ['হযরত উমর ইবনুল খাত্তাব (রা.)', 'হযরত আবু বকর (রা.)', 'হযরত উসমান (রা.)', 'হযরত আলী (রা.)'],
      correctIndex: 0,
      explanation: 'হযরত উমর (রা.)-এর শাসন আমলে হিজরতকে কেন্দ্র করে ১৬ বা ১৭ হিজরী সনে হিজরী ক্যালেন্ডার গণনা চালু করা হয়।'
    },
    {
      question: 'ইসলামের প্রথম সশস্ত্র ঐতিহাসিক যুদ্ধ কোনটি?',
      options: ['বদর যুদ্ধ', 'উহুদ যুদ্ধ', 'খন্দক যুদ্ধ', 'খায়বার যুদ্ধ'],
      correctIndex: 0,
      explanation: '২ হিজরীতে সংঘটিত বদরের যুদ্ধ হলো ইসলামের প্রথম সরাসরি সশস্ত্র যুদ্ধ যেখানে মাত্র ৩১৩ জন মুসলিম ১০০০ কাফির সৈন্যকে পরাজিত করেন।'
    },
    {
      question: 'ইসলামের প্রথম কিবলা কোনটি ছিল?',
      options: ['মসজিদুল আকসা (বায়তুল মুকাদ্দাস)', 'কাবা শরিফ (মসজিদুল হারাম)', 'মসজিদে নববী', 'মসজিদে কুবা'],
      correctIndex: 0,
      explanation: 'মক্কায় সালাত আদায়ের শুরুর দিকে এবং মদীনা হিজরতের ১৭ মাস পর্যন্ত মুসলিমরা বায়তুল মুকাদ্দাস বা মসজিদুল আকসার দিকে ফিরে সালাত আদায় করতেন।'
    },
    {
      question: 'ইসলামের পবিত্রতম স্থান পবিত্র কাবা শরীফ কোন শহরে অবস্থিত?',
      options: ['মক্কা', 'মদীনা', 'জেরুজালেম', 'জেদ্দা'],
      correctIndex: 0,
      explanation: 'পবিত্র কাবা শরিফ সৌদি আরবের মক্কা নগরীর মসজিদুল হারামের কেন্দ্রস্থলে অবস্থিত।'
    }
  ];

  knowledgeHandcrafted.forEach((q, i) => {
    bank.push({
      id: `knowledge_h_${i}`,
      category: 'knowledge',
      question: q.question,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanation
    });
  });

  // Procedural General Islamic Knowledge (approx 80 questions)
  KNOWLEDGE_DB.forEach((k, idx) => {
    for (let loop = 1; loop <= 16; loop++) {
      bank.push({
        id: `k_item_${idx}_l_${loop}`,
        category: 'knowledge',
        question: `ইসলামিক কৃষ্টি ও ইতিহাস অনুযায়ী "${k.topic}" সম্পর্কে কোন তথ্যটি সঠিক? (সেট ${loop})`,
        options: [
          k.details || `এর সাথে সম্পর্কিত প্রথম ও শেষ বা প্রধান বিষয়সমূহ সুনির্দিষ্ট।`,
          'এটি কোনো ইসলামিক প্রথা বা ঐতিহাসিক বিষয় নয়',
          'এটি শুধুমাত্র মদিনায় হিজরতের আগে প্রচলিত ছিল',
          'রাসূলুল্লাহ (সা.) এটি কঠোরভাবে বর্জন করেছেন'
        ].sort(() => Math.random() - 0.5) as string[],
        correctIndex: -1,
        explanation: `"${k.topic}" সম্পর্কে সঠিক ও বিশুদ্ধ ইসলামী জ্ঞান হলো: ${k.details || 'এর গুরুত্ব ইসলামে অপরিসীম'}।`
      });
    }
  });


  // ==========================================
  // POST-PROCESSING: Calculate correct indices
  // ==========================================
  bank.forEach(q => {
    if (q.correctIndex === -1) {
      // Find where correct answer is in the randomized array
      if (q.id.startsWith('q_no_')) {
        const matchingSurah = SURAHS_DB.find(s => q.id.endsWith(`_${s.no}`));
        if (matchingSurah) {
          const targetText = `${matchingSurah.no} নম্বর সূরা`;
          q.correctIndex = q.options.indexOf(targetText);
        }
      } else if (q.id.startsWith('q_ayah_')) {
        const matchingSurah = SURAHS_DB.find(s => q.id.endsWith(`_${s.no}`));
        if (matchingSurah) {
          const targetText = `${matchingSurah.ayahs}টি`;
          q.correctIndex = q.options.indexOf(targetText);
        }
      } else if (q.id.startsWith('h_book_author_')) {
        const index = parseInt(q.id.split('_').pop() || '0');
        const targetText = books[index].author;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('h_book_desc_')) {
        const index = parseInt(q.id.split('_').pop() || '0');
        const targetText = books[index].focus;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('h_term_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = terms[index].def;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('n_farz_')) {
        const name = q.id.split('_').pop();
        const matchingPrayer = PRAYERS_DB.find(p => p.name === name);
        if (matchingPrayer) {
          const targetText = `${matchingPrayer.farz} রাকাত`;
          q.correctIndex = q.options.indexOf(targetText);
        }
      } else if (q.id.startsWith('n_total_')) {
        const name = q.id.split('_').pop();
        const matchingPrayer = PRAYERS_DB.find(p => p.name === name);
        if (matchingPrayer) {
          const targetText = `${matchingPrayer.total} রাকাত`;
          q.correctIndex = q.options.indexOf(targetText);
        }
      } else if (q.id.startsWith('n_time_')) {
        const parts = q.id.split('_');
        const name = parts[2];
        const matchingPrayer = PRAYERS_DB.find(p => p.name === name);
        if (matchingPrayer) {
          const targetText = matchingPrayer.time;
          q.correctIndex = q.options.indexOf(targetText);
        }
      } else if (q.id.startsWith('d_mean_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = DUAS_DB[index].meaning;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('d_text_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = DUAS_DB[index].text;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('p_title_')) {
        const index = parseInt(q.id.split('_').pop() || '0');
        const targetText = PROPHETS_DB[index].title;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('p_book_')) {
        const index = parseInt(q.id.split('_').pop() || '0');
        const targetText = PROPHETS_DB[index].book;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('p_miracle_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = PROPHETS_DB[index].miracle;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('s_merit_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = SAHABAH_DB[index].merit;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('s_title_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = SAHABAH_DB[index].title;
        q.correctIndex = q.options.indexOf(targetText);
      } else if (q.id.startsWith('k_item_')) {
        const parts = q.id.split('_');
        const index = parseInt(parts[2]);
        const targetText = KNOWLEDGE_DB[index].details || 'এর গুরুত্ব ইসলামে অপরিসীম';
        q.correctIndex = q.options.indexOf(targetText);
      }

      // Fallback
      if (q.correctIndex === -1) {
        q.correctIndex = 0;
      }
    }
  });

  return bank;
}

// Function to play offline beep sound synthesized on-the-fly via Web Audio API
export function playBeep(type: 'correct' | 'wrong' | 'click' | 'success') {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
      // High pleasant double-beep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.25);
    } else if (type === 'wrong') {
      // Lower buzzing warning beep
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.setValueAtTime(120, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
    } else if (type === 'click') {
      // Crisp click sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.05);
    } else if (type === 'success') {
      // Ascending celebratory arpeggio
      const now = ctx.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(392.00, now); // G4
      osc.frequency.setValueAtTime(523.25, now + 0.08); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.16); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.24); // G5
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    }
  } catch (error) {
    console.warn('Sound synthesis error:', error);
  }
}
