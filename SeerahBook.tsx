/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  Bookmark, 
  Maximize2, 
  Minimize2, 
  Moon, 
  Sun, 
  BookMarked,
  X,
  Compass,
  Sparkles
} from 'lucide-react';
import { toBengaliNumber } from '../lib/islamicUtils';
import { TtsService } from '../lib/ttsService';
import TtsHighlightedText from './TtsHighlightedText';

interface Chapter {
  id: number;
  title: string;
  subTitle: string;
  content: string[];
}

const SEERAH_CHAPTERS: Chapter[] = [
  {
    id: 1,
    title: 'জন্ম ও শৈশবকাল',
    subTitle: 'পবিত্র মক্কা নগরীতে রহমত হিসেবে আগমন',
    content: [
      '৫৭০ খ্রিষ্টাব্দে (১২ই রবিউল আউয়াল সোমবার), মরুভূমির তপ্ত বালুকা বেষ্টিত পবিত্র মক্কা নগরীর বিখ্যাত কুরাইশ বংশের বনু হাশিম গোত্রে সর্বকালের সর্বশ্রেষ্ঠ মানব হযরত মুহাম্মদ ﷺ জন্মগ্রহণ করেন।',
      'তাঁর জন্মের পূর্বেই তাঁর পিতা আবদুল্লাহ ইন্তেকাল করেন এবং জন্মের মাত্র ছয় বছর বয়সে তাঁর স্নেহময়ী মাতা আমিনা ওফাত লাভ করেন। মাতা আমিনার ওফাতের পর তাঁর লালন-পালনের দায়িত্ব নেন তাঁর স্নেহশীল দাদা আবদুল মুত্তালিব।',
      'আরব সমাজের তৎকালীন প্রচলিত রীতি অনুযায়ী, শিশুকাল থেকেই মুহাম্মদ ﷺ-কে মরুভূমির মুক্ত ও বিশুদ্ধ বাতাসে বড় করার উদ্দেশ্যে বনু সাদ গোত্রের ধাত্রী বিবি হালিমার কোলে তুলে দেওয়া হয়।',
      'ধাত্রী হালিমার ঘরে কাটে তাঁর শৈশবের প্রথম ৫টি বছর। সেখানে থাকার সময় কুদরত অনুযায়ী তাঁর বুক চিরে ধুয়ে পবিত্র করার ঘটনা (শাক্কুস সাদর) ঘটে, যা তাঁর নবুওয়াত-পূর্ব এক অলৌকিক নিদর্শন ছিল।'
    ]
  },
  {
    id: 2,
    title: 'পারিবারিক বংশ পরিচয়',
    subTitle: 'বনু হাশিম ও কুরাইশ বংশের আভিজাত্য',
    content: [
      'রাসূলুল্লাহ ﷺ-এর বংশধারা মানব ইতিহাসের সবচেয়ে অভিজাত ও সম্মানিত বংশধারা হিসেবে স্বীকৃত। তাঁর পিতা ছিলেন আবদুল্লাহ এবং মাতা আমিনা।',
      'তাঁর কুরাইশ বংশের হাশিমী ধারাটি মক্কার কাবার রক্ষক ও তদারককারী হিসেবে সম্মানিত ছিল। দাদা আবদুল মুত্তালিব ছিলেন মক্কার প্রধান নেতা, যিনি মক্কাবাসীদের কাছে পরম শ্রদ্ধেয় ছিলেন।',
      'আবদুল মুত্তালিবের মৃত্যুর পর মুহাম্মদ ﷺ-এর অভিভাবকত্বের দায়িত্ব গ্রহণ করেন তাঁর পিতৃব্য আবু তালিব। চাচা আবু তালিব নিজের সন্তানদের চেয়েও মুহাম্মদ ﷺ-কে ভালোবাসতেন।',
      'চাচা আবু তালিবের সাথেই তিনি ব্যবসা ও জীবনের প্রথম ব্যবহারিক পাঠ নেন। আবু তালিবের আর্থিক অস্বচ্ছলতা থাকায় মুহাম্মদ ﷺ মেষ চড়াতেন এবং মক্কার পাহাড়-পর্বতে একা সময় কাটাতে ভালোবাসতেন।'
    ]
  },
  {
    id: 3,
    title: 'যৌবনকাল ও আল-আমিন খেতাব',
    subTitle: 'সত্যবাদিতা, বিশ্বস্ততা ও চরিত্রের উজ্জ্বল দৃষ্টান্ত',
    content: [
      'কৈশোর ও যৌবনে পা রাখার পর থেকেই মুহাম্মদ ﷺ তাঁর অনুপম চরিত্র ও নিষ্কলুষ আচরণের কারণে মক্কাবাসীদের মাঝে এক অনন্য নক্ষত্র হিসেবে আত্মপ্রকাশ করেন।',
      'সমাজে যখন অন্যায়, মারামারি ও অবিচার চরম সীমায়, তখন তিনি মানুষের পাশে দাঁড়াতে ও শান্তি প্রতিষ্ঠার জন্য সমমনা বন্ধুদের নিয়ে গড়ে তোলেন শান্তিসংঘ "হিলফুল ফুজুল"।',
      'তাঁর চরম সত্যবাদিতা, আমানতদারী এবং ন্যায়পরায়ণতার কারণে সমাজের সকলেই তাঁকে "আল-আমিন" (বিশ্বস্ত) এবং "আস-সাদিক" (সত্যবাদী) উপাধিতে ভূষিত করে।',
      'পবিত্র কাবা গৃহ পুনর্নির্মাণের পর ঐতিহ্যবাহী কালো পাথর (হাজরে আসওয়াদ) স্থাপন নিয়ে কুরাইশ গোত্রগুলোর মধ্যে যুদ্ধের উপক্রম হলে, মুহাম্মদ ﷺ অত্যন্ত চমত্কার ও শান্তিপূর্ণ উপায়ে চাদরের সাহায্যে সেই বিরোধের মীমাংসা করেন।'
    ]
  },
  {
    id: 4,
    title: 'মা খাদিজাহ (রাঃ)-এর সাথে বিবাহ',
    subTitle: 'এক নতুন মোড় ও দাম্পত্য সুখের সূচনা',
    content: [
      'মুহাম্মদ ﷺ-এর চারিত্রিক মাধুর্য ও সততার খ্যাতি ছড়িয়ে পড়লে, মক্কার ধনাঢ্য ও মহীয়সী নারী বিবি খাদিজাতুল কোবরা (রাঃ) তাঁকে নিজের বাণিজ্য কাফেলার প্রধান হিসেবে নিযুক্ত করেন।',
      'বাণিজ্যে মুহাম্মদ ﷺ-এর অসাধারণ সততা ও অস্বাভাবিক লাভ দেখে খাদিজা (রাঃ) অত্যন্ত মুগ্ধ হন এবং তাঁর বিশ্বস্ত দাস মায়সারার মুখে প্রশংসা শুনে তিনি নিজ থেকে মুহাম্মদ ﷺ-কে বিয়ের প্রস্তাব দেন।',
      'তৎকালীন সময়ে মুহাম্মদ ﷺ-এর বয়স ছিল ২৫ বছর এবং বিবি খাদিজা (রাঃ)-এর বয়স ছিল ৪০ বছর। তাঁদের এই বিবাহ ছিল অত্যন্ত সুখের ও বরকতময়।',
      'মা খাদিজা (রাঃ) নবীজির জীবনের সবচেয়ে কঠিন সময়ে তাঁর পরম আশ্রয়দাত্রী ও সান্ত্বনার উৎস ছিলেন। তিনি রাসূলুল্লাহ ﷺ-এর প্রথম ইসলাম গ্রহণকারী মহীয়সী স্ত্রী।'
    ]
  },
  {
    id: 5,
    title: 'প্রথম ওহী লাভ ও নবুওয়াত',
    subTitle: 'হেরা গুহায় পরম সত্যের আলো',
    content: [
      'বয়স বাড়ার সাথে সাথে মুহাম্মদ ﷺ-এর অন্তরে সৃষ্টির রহস্য নিয়ে ব্যাকুলতা বাড়তে থাকে। তিনি মক্কা থেকে কিছুটা দূরে জাবালে নূরের "হেরা গুহায়" নিরিবিলিতে ধ্যানমগ্ন হতেন।',
      '৬১০ খ্রিষ্টাব্দে, যখন তাঁর বয়স ৪০ বছর, রমজান মাসের এক পবিত্র রজনীতে আল্লাহর নির্দেশে ফিরিশতা জিবরাঈল (আ.) হেরা গুহায় অবতীর্ণ হন।',
      'জিবরাঈল (আ.) নবীজিকে জড়িয়ে ধরে বলেন— "ইকরা!" (পড়ুন)। নবীজি বলেন— "আমি তো পড়তে জানি না।" জিবরাঈল পুনরায় আলিঙ্গন করে পড়ার তাগিদ দেন।',
      'অবশেষে অবতীর্ণ হয় পবিত্র কুরআনের প্রথম বাণী: "পাঠ করুন আপনার পালনকর্তার নামে যিনি সৃষ্টি করেছেন।" (সূরা আলাক: ১)। এর মাধ্যমেই শুরু হয় নবুওয়াতের পবিত্র যাত্রা।'
    ]
  },
  {
    id: 6,
    title: 'ইসলামের প্রাথমিক দাওয়াত ও চরম নির্যাতন',
    subTitle: 'ধৈর্য ও অবিচলতার জ্বলন্ত ইতিহাস',
    content: [
      'ওহী লাভের পর প্রথম তিন বছর রাসূলুল্লাহ ﷺ অত্যন্ত গোপনে তাঁর নিকটাত্মীয় ও বন্ধুদের মাঝে তাওহীদের বাণী প্রচার শুরু করেন। বিবি খাদিজা, আবু বকর, আলী ও যায়েদ (রা.) সর্বপ্রথম ইসলাম গ্রহণ করেন।',
      'পরবর্তীতে আল্লাহর নির্দেশে তিনি সাফা পাহাড়ের চূড়ায় দাঁড়িয়ে মক্কাবাসীদের প্রকাশ্যে ইসলামের দাওয়াত দেন। এক আল্লাহর ইবাদত ও মূর্তিপূজা বর্জনের ঘোষণা দিতেই কুরাইশরা তাঁর ঘোর শত্রুতে পরিণত হয়।',
      'কুরাইশরা নবীজি ও তাঁর অনুসারীদের ওপর অবর্ণনীয় শারীরিক ও মানসিক নির্যাতন শুরু করে। তাঁকে পাগল, জাদুকর ও কবি বলে উপহাস করা হতে থাকে।',
      'এমনকি কাফেররা মুসলমানদের তিন বছর "শিআবে আবু তালিব" নামক গিরিপথে অবরুদ্ধ করে রাখে, যেখানে ক্ষুধার্ত শিশুরা গাছের পাতা খেয়ে বেঁচে ছিল। কিন্তু নবীজি তাঁর দাওয়াত থেকে এক চুলও নড়েননি।'
    ]
  },
  {
    id: 7,
    title: 'মদীনায় ঐতিহাসিক হিজরত',
    subTitle: 'একটি নতুন ইসলামী রাষ্ট্রের বীজ বপন',
    content: [
      'মক্কার কুরাইশদের নির্যাতন যখন সহ্যের বাইরে চলে যায় এবং তারা নবীজিকে হত্যার চূড়ান্ত নীল নকশা করে, তখন আল্লাহর নির্দেশে ৬২২ খ্রিষ্টাব্দে তিনি প্রিয় জন্মভূমি মক্কা ত্যাগ করে ইয়াসরিবের (মদীনা) উদ্দেশ্যে হিজরত করেন।',
      'হিজরতের রাতে কাফেররা তাঁর ঘর ঘেরাও করলেও তিনি আল্লাহর কুদরতে তাদের চোখের সামনে দিয়ে ধূলিকণা ছিটিয়ে নিরাপদে বের হয়ে যান এবং পরম বন্ধু আবু বকর (রা.)-কে নিয়ে সওর গুহায় আশ্রয় নেন।',
      'মদীনার মানুষ নবীজিকে পরম ভালোবাসায় বরণ করে নেয় এবং ইয়াসরিবের নাম পরিবর্তন করে রাখা হয় "মদিনাতুন নবী" বা নবীর শহর।',
      'সেখানে তিনি আনসার ও মুহাজিরদের মাঝে ভ্রাতৃত্বের বন্ধন তৈরি করেন এবং ইহুদি ও অমুসলিমদের নিয়ে ঐতিহাসিক "মদীনা সনদ" স্বাক্ষর করেন, যা বিশ্বের প্রথম লিখিত সংবিধান।'
    ]
  },
  {
    id: 8,
    title: 'ইসলামের প্রধান প্রধান যুদ্ধসমূহ',
    subTitle: 'সত্য ও মিথ্যার সম্মুখ সমর',
    content: [
      'মদীনায় শান্তিতে বসবাস করার সময়েও মক্কার কুরাইশরা মুসলমানদের নিশ্চিহ্ন করার ষড়যন্ত্র জারি রাখে। ফলে আত্মরক্ষার্থে মুসলমানদের তরবারি হাতে নিতে হয়।',
      '২ হিজরিতে সংঘটিত হয় ঐতিহাসিক "বদরের যুদ্ধ"। মাত্র ৩১৩ জন নিরস্ত্র মুসলমান আল্লাহর গায়েবী সাহায্যে ১০০০ সুসজ্জিত কাফের বাহিনীকে শোচনীয়ভাবে পরাজিত করেন।',
      '৩ হিজরিতে ঘটে ওহুদের যুদ্ধ, যেখানে সাময়িক বিপর্যয় ঘটলেও মুসলমানরা ধৈর্য ধারণ করে। এরপর ৫ হিজরিতে পরিখার যুদ্ধে কাফেরদের সম্মিলিত জোট মদীনা আক্রমণ করে চরম ব্যর্থ হয়।',
      'রাসূলুল্লাহ ﷺ-এর যুদ্ধনীতি ছিল অত্যন্ত মানবিক। তিনি নারী, শিশু, বৃদ্ধ ও বেসামরিক নাগরিকদের হত্যা করতে এবং গাছপালা কাটতে ও উপাসনালয় ধ্বংস করতে কঠোরভাবে নিষেধ করেছিলেন।'
    ]
  },
  {
    id: 9,
    title: 'হুদায়বিয়ার সন্ধি ও মক্কা বিজয়',
    subTitle: 'শান্তির বিজয় ও শত্রুদের ক্ষমা',
    content: [
      '৬ হিজরিতে রাসূলুল্লাহ ﷺ ১৪০০ সাহাবী নিয়ে উমরার উদ্দেশ্যে মক্কার দিকে রওনা হন। কিন্তু কুরাইশরা বাধা দিলে হুদায়বিয়া নামক স্থানে এক আপাত অসম্মানজনক চুক্তিতে স্বাক্ষর করেন নবীজি, যা "হুদায়বিয়ার সন্ধি" নামে পরিচিত।',
      'বাহ্যিকভাবে এটি মুসলমানদের বিপক্ষে মনে হলেও পবিত্র কুরআন একে "স্পষ্ট বিজয়" (ফাতহুম মুবিন) হিসেবে ঘোষণা করে এবং এর ফলে আরবে ইসলামের আলো দাবানলের মতো ছড়িয়ে পড়ে।',
      'পরবর্তীতে কাফেররা চুক্তি ভঙ্গ করলে, ৮ হিজরিতে রাসূলুল্লাহ ﷺ ১০,০০০ সাহাবীর এক বিশাল বাহিনী নিয়ে রক্তপাতহীনভাবে পবিত্র মক্কা জয় করেন।',
      'মক্কা বিজয়ের পর নবীজি ﷺ কুরাইশদের সেইসব চরম শত্রুদের সাধারণ ক্ষমা ঘোষণা করেন, যারা তাঁকে নির্মম নির্যাতন করেছিল। তাঁর এই অতুলনীয় ক্ষমা দেখে দলে দলে মানুষ ইসলাম গ্রহণ করে।'
    ]
  },
  {
    id: 10,
    title: 'বিদায় হজ ও ঐতিহাসিক ভাষণ',
    subTitle: 'আরাফাতের ময়দানে শেষ নির্দেশ',
    content: [
      '১০ হিজরি সনে রাসূলুল্লাহ ﷺ তাঁর জীবনের একমাত্র ও শেষ হজ সম্পাদন করেন, যা ইতিহাসে "বিদায় হজ" নামে সুপরিচিত। জাবালে রহমতের পাদদেশে সোয়া লক্ষাধিক সাহাবীর সামনে তিনি এক ঐতিহাসিক ভাষণ দেন।',
      'ভাষণে তিনি বলেন: "হে লোকসকল! মনে রেখো তোমাদের রক্ত ও সম্পদ আজকের এই দিন ও এই মাসের মতোই পবিত্র। মনে রেখো, অনারবের ওপর আরবের এবং কালোর ওপর সাদার কোনো শ্রেষ্ঠত্ব নেই; শ্রেষ্ঠত্বের একমাত্র মাপকাঠি তাকওয়া।"',
      'তিনি আরো ঘোষণা করেন: "আমি তোমাদের কাছে দুটি জিনিস রেখে যাচ্ছি, যা আঁকড়ে ধরলে তোমরা কখনোই পথভ্রষ্ট হবে না— আল্লাহর কিতাব (কুরআন) এবং আমার সুন্নাহ।"',
      'নারীদের অধিকার, শ্রমিকের অধিকার রক্ষা এবং সুদ প্রথাকে চিরতরে বাতিল ঘোষণা করে তিনি তাঁর নবুওয়াতের দায়িত্ব সমাপ্ত করেন। আকাশ কেঁপে ওঠে সাহাবীদের রোনাজারিতে।'
    ]
  },
  {
    id: 11,
    title: 'প্রিয় নবীজির ইন্তেকাল',
    subTitle: 'পৃথিবীর সবচেয়ে বেদনার দিন',
    content: [
      'বিদায় হজ থেকে মদীনায় ফিরে আসার কিছুদিন পর ১১ হিজরির সফর মাসের শেষে রাসূলুল্লাহ ﷺ মারাত্নক অসুস্থ হয়ে পড়েন। তিনি প্রচণ্ড জ্বরে আক্রান্ত হন।',
      'অসুস্থতার শেষ দিনগুলোতে তিনি মা আয়েশা (রাঃ)-এর হুজরায় অবস্থান করেন। অত্যন্ত শারীরিক দুর্বলতা সত্ত্বেও তিনি সাহাবীদের নামাজে ইমামতির নির্দেশ দেন এবং নামাজ ও দাস-দাসীদের প্রতি যত্নবান হওয়ার অসিয়ত করেন।',
      'অবশেষে ১২ই রবিউল আউয়াল সোমবার (৬৩২ খ্রিষ্টাব্দে), পরম রবের সান্নিধ্যে ফিরে যাওয়ার আকুতি নিয়ে তিনি ইন্তেকাল করেন। ওফাতের সময় তাঁর পবিত্র মুখ থেকে শেষ বাণী নিঃসৃত হচ্ছিল— "আল্লাহুম্মা আর-রাফীকুল আলা" (হে আল্লাহ, আমার পরম সুউচ্চ বন্ধু)।',
      'নবীজির ইন্তেকালের খবরে মদীনা জুড়ে কান্নার রোল পড়ে যায়। ওমর (রা.) শোকে পাথর হয়ে তরবারি হাতে নেন, কিন্তু পরম ধীরস্থির আবু বকর (রা.) কুরআন তিলাওয়াত করে সকলকে সান্ত্বনা দেন।'
    ]
  },
  {
    id: 12,
    title: 'নবীজির জীবন থেকে শিক্ষা',
    subTitle: 'উত্তম চরিত্রের জীবন্ত প্রতিচ্ছবি',
    content: [
      'রাসূলুল্লাহ ﷺ-এর সম্পূর্ণ জীবন ছিল পবিত্র কুরআনের এক বাস্তব ও জীবন্ত রূপ। তিনি কেবল একজন নবী ছিলেন না, বরং একাধারে ছিলেন রাষ্ট্রনায়ক, সেনাপতি, বিচারক, আদর্শ স্বামী ও পিতা।',
      'তাঁর সমগ্র জীবনের সবচেয়ে বড় শিক্ষা হলো— বিনয়, ক্ষমাশীলতা, অন্যের প্রতি দয়া এবং শত বিপদেও আল্লাহর ওপর অবিচল আস্থা (তাওয়াক্কুল)।',
      'রাসূলুল্লাহ ﷺ বলেছেন: "নিশ্চয়ই আমাকে প্রেরণ করা হয়েছে উত্তম চরিত্রের পূর্ণতা সাধনের জন্য।" (মুসনাদে আহমাদ)।',
      'আজ দেওনিক্স অ্যাপের মাধ্যমে আমরা যদি নবীজির জীবনী পাঠ করে অন্তত একটি শিক্ষাও আমাদের দৈনন্দিন জীবনে ধারণ করতে পারি, তবেই আমাদের এই ক্ষুদ্র প্রচেষ্টা সফল হবে।'
    ]
  }
];

export default function SeerahBook() {
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);
  const [currentPageInChapter, setCurrentPageInChapter] = useState(0);
  
  // Custom reading theme: 'paper' | 'sepia' | 'dark'
  const [theme, setTheme] = useState<'paper' | 'sepia' | 'dark'>(() => {
    const saved = localStorage.getItem('deenix_seerah_theme');
    return (saved as any) || 'sepia';
  });

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [bookmarkedPage, setBookmarkedPage] = useState<{ chapter: number; page: number } | null>(() => {
    const saved = localStorage.getItem('deenix_seerah_bookmark');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('deenix_seerah_theme', theme);
  }, [theme]);

  // Handle continuing reading from bookmark
  const handleContinueReading = () => {
    if (bookmarkedPage) {
      setCurrentChapterIndex(bookmarkedPage.chapter);
      setCurrentPageInChapter(bookmarkedPage.page);
    }
  };

  // Toggle bookmarking the current page
  const handleToggleBookmark = () => {
    if (bookmarkedPage?.chapter === currentChapterIndex && bookmarkedPage?.page === currentPageInChapter) {
      localStorage.removeItem('deenix_seerah_bookmark');
      setBookmarkedPage(null);
    } else {
      const bookmark = { chapter: currentChapterIndex, page: currentPageInChapter };
      localStorage.setItem('deenix_seerah_bookmark', JSON.stringify(bookmark));
      setBookmarkedPage(bookmark);
    }
  };

  const activeChapter = SEERAH_CHAPTERS[currentChapterIndex];
  const maxPages = activeChapter.content.length;

  const handleNextPage = () => {
    if (currentPageInChapter < maxPages - 1) {
      setCurrentPageInChapter(prev => prev + 1);
    } else if (currentChapterIndex < SEERAH_CHAPTERS.length - 1) {
      // Go to next chapter
      setCurrentChapterIndex(prev => prev + 1);
      setCurrentPageInChapter(0);
    }
  };

  const handlePrevPage = () => {
    if (currentPageInChapter > 0) {
      setCurrentPageInChapter(prev => prev - 1);
    } else if (currentChapterIndex > 0) {
      // Go to previous chapter's last page
      const prevIdx = currentChapterIndex - 1;
      setCurrentChapterIndex(prevIdx);
      setCurrentPageInChapter(SEERAH_CHAPTERS[prevIdx].content.length - 1);
    }
  };

  const handleSelectChapter = (idx: number) => {
    setCurrentChapterIndex(idx);
    setCurrentPageInChapter(0);
  };

  // Compute theme classes
  const themeClasses = {
    paper: 'bg-[#FAF9F6] text-slate-800 border-slate-200/60 shadow-inner',
    sepia: 'bg-[#F4ECD8] text-amber-950 border-amber-900/10 shadow-inner',
    dark: 'bg-[#18181B] text-slate-200 border-slate-850 shadow-inner'
  };

  const isBookmarked = bookmarkedPage?.chapter === currentChapterIndex && bookmarkedPage?.page === currentPageInChapter;

  return (
    <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 flex flex-col justify-between overflow-y-auto' : ''}`} id="seerah-book-root">
      
      {/* Upper bar with quick actions */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-1.5 text-xs font-black text-slate-700 dark:text-slate-200">
          <BookOpen size={16} className="text-emerald-600" />
          <span>সীরাতুন নবী ﷺ (৩ডি ফ্লিপ বুক)</span>
        </div>

        <div className="flex items-center gap-2">
          {/* TTS Listen Button */}
          <button
            onClick={() => {
              TtsService.getInstance().play(
                `${activeChapter.title} - পৃষ্ঠা ${currentPageInChapter + 1}`,
                `সীরাতুন নবী ﷺ`,
                [
                  { text: activeChapter.content[currentPageInChapter], lang: 'bn' }
                ]
              );
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[10px] font-black hover:from-emerald-500/20 hover:to-emerald-600/20 transition-all cursor-pointer shadow-sm"
            title="পৃষ্ঠাটি অডিও শুনুন (AI TTS)"
          >
            🔊 শুনুন
          </button>

          {/* Theme switcher */}
          <button
            onClick={() => setTheme(theme === 'paper' ? 'sepia' : theme === 'sepia' ? 'dark' : 'paper')}
            className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 dark:text-slate-300 transition-all cursor-pointer"
            title="পড়ার থিম পরিবর্তন"
          >
            {theme === 'paper' ? <Sun size={15} /> : theme === 'sepia' ? <Moon size={15} /> : <BookOpen size={15} />}
          </button>

          {/* Bookmark Trigger */}
          <button
            onClick={handleToggleBookmark}
            className={`p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-all cursor-pointer ${
              isBookmarked ? 'text-amber-500' : 'text-slate-400'
            }`}
            title="বর্তমান পৃষ্ঠা বুকমার্ক করুন"
          >
            <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>

          {/* Fullscreen Trigger */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-all cursor-pointer"
            title="পূর্ণ পর্দা জুড়ে পড়ুন"
          >
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </div>

      {/* Bookmark helper banner if saved bookmark exists but not on it */}
      {bookmarkedPage && !isBookmarked && (
        <motion.div 
          initial={{ opacity: 0, y: -5 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5 flex items-center justify-between text-[10px] text-amber-800 dark:text-amber-400"
        >
          <span className="font-semibold flex items-center gap-1">
            <BookMarked size={12} /> আপনার একটি সংরক্ষিত বুকমার্ক রয়েছে (অধ্যায় {toBengaliNumber(bookmarkedPage.chapter + 1)})
          </span>
          <button 
            onClick={handleContinueReading}
            className="px-2.5 py-1 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 active:scale-95 cursor-pointer"
          >
            পড়া শুরু করুন
          </button>
        </motion.div>
      )}

      {/* Chapters Fast Navigator */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col gap-2">
        <span className="text-[9px] font-black uppercase text-slate-400 block tracking-widest">অধ্যায় সূচিপত্র</span>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {SEERAH_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              onClick={() => handleSelectChapter(idx)}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shrink-0 transition-all cursor-pointer border ${
                currentChapterIndex === idx
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-xs'
                  : 'bg-slate-50 dark:bg-slate-950 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-850 hover:bg-slate-100'
              }`}
            >
              {toBengaliNumber(ch.id)}. {ch.title}
            </button>
          ))}
        </div>
      </div>

      {/* Realistic 3D-styled Interactive Flip Book Canvas */}
      <div className="relative w-full max-w-lg mx-auto" style={{ perspective: '1200px' }}>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentChapterIndex}-${currentPageInChapter}`}
            initial={{ rotateY: 30, opacity: 0.8, scale: 0.98 }}
            animate={{ rotateY: 0, opacity: 1, scale: 1 }}
            exit={{ rotateY: -30, opacity: 0.8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`w-full min-h-[340px] rounded-2xl border p-6 flex flex-col justify-between relative shadow-2xl overflow-hidden ${themeClasses[theme]}`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Elegant Golden Corner Ornaments */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold-500/30 rounded-tl"></div>
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold-500/30 rounded-tr"></div>
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold-500/30 rounded-bl"></div>
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold-500/30 rounded-br"></div>

            {/* Central Book Binding Spine Shadow simulation */}
            <div className="absolute top-0 bottom-0 left-[2%] w-1 bg-gradient-to-r from-black/5 to-transparent pointer-events-none"></div>

            {/* Book Content Header */}
            <div className="space-y-1.5 relative z-10">
              <div className="flex justify-between items-center text-[9px] font-black tracking-widest uppercase opacity-60">
                <span>অধ্যায় {toBengaliNumber(activeChapter.id)}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-extrabold">সীরাত গ্রন্থ</span>
              </div>
              <h3 className="text-sm font-black tracking-tight flex items-center gap-1">
                <Sparkles size={12} className="text-gold-500" />
                {activeChapter.title}
              </h3>
              <p className="text-[10px] opacity-75 font-serif italic border-b border-slate-500/10 pb-2">
                {activeChapter.subTitle}
              </p>
            </div>

            {/* Realistic Paper Text block */}
            <div className="flex-1 py-4 flex flex-col justify-center relative z-10">
              <p className="text-xs font-semibold leading-relaxed font-serif text-justify indent-6">
                <TtsHighlightedText 
                  text={activeChapter.content[currentPageInChapter]} 
                  lang="bn" 
                  title={`${activeChapter.title} - পৃষ্ঠা ${currentPageInChapter + 1}`} 
                  segmentIndex={0} 
                />
              </p>
            </div>

            {/* Book Footer / Page Numbers */}
            <div className="flex justify-between items-center text-[10px] font-bold opacity-60 pt-2.5 border-t border-slate-500/10 relative z-10">
              <span>পৃষ্ঠা {toBengaliNumber(currentPageInChapter + 1)} / {toBengaliNumber(maxPages)}</span>
              <span>হিজরি ১৪৪৮ • Deenix</span>
            </div>

            {/* Ribbon Bookmark visual indicator inside the page */}
            {isBookmarked && (
              <div className="absolute top-0 right-6 w-3 h-8 bg-amber-500 rounded-b-sm shadow-md animate-bounce pointer-events-none z-20"></div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Paper Thickness Stack Simulation Lines on Left & Right sides */}
        <div className="absolute right-0 bottom-1 top-1 w-1 bg-slate-300 dark:bg-slate-800 rounded-r opacity-50 shadow pointer-events-none"></div>
        <div className="absolute left-0 bottom-1 top-1 w-1 bg-slate-300 dark:bg-slate-800 rounded-l opacity-50 shadow pointer-events-none"></div>
      </div>

      {/* Paper turning controls */}
      <div className="flex justify-between items-center max-w-lg mx-auto">
        <button
          onClick={handlePrevPage}
          disabled={currentChapterIndex === 0 && currentPageInChapter === 0}
          className="flex items-center gap-1 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-bold rounded-xl shadow-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer disabled:opacity-30 active:scale-95 transition-all"
        >
          <ChevronLeft size={14} /> পূর্ববর্তী পৃষ্ঠা
        </button>

        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          অধ্যায় {toBengaliNumber(currentChapterIndex + 1)}
        </span>

        <button
          onClick={handleNextPage}
          disabled={currentChapterIndex === SEERAH_CHAPTERS.length - 1 && currentPageInChapter === maxPages - 1}
          className="flex items-center gap-1 px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl shadow hover:bg-emerald-700 cursor-pointer disabled:opacity-30 active:scale-95 transition-all"
        >
          পরবর্তী পৃষ্ঠা <ChevronRight size={14} />
        </button>
      </div>

      {/* Beautiful Book Jacket / Backcover visual ornament */}
      <div className="text-center py-2 relative z-10">
        <p className="text-[9px] text-slate-400 font-bold tracking-wider">
          রাসূলুল্লাহ ﷺ-এর জীবনচরিত আমাদের ইহকাল ও পরকালের পরম পাথেয়।
        </p>
      </div>

    </div>
  );
}
