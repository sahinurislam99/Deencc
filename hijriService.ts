/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { toBengaliNumber } from './islamicUtils';

export interface HijriDateParts {
  day: number;
  monthName: string;
  year: number;
  formatted: string;
}

// Translate English Hijri month names to Bengali
export function translateHijriMonthToBengali(monthEng: string): string {
  const normalized = monthEng.toLowerCase();
  
  const monthMap: { [key: string]: string } = {
    'muharram': 'মহররম',
    'safar': 'সফর',
    'rabi al-awwal': 'রবিউল আউয়াল',
    'rabi i': 'রবিউল আউয়াল',
    'rabi\' al-awwal': 'রবিউল আউয়াল',
    'rabi al-thani': 'রবিউস সানি',
    'rabi ii': 'রবিউস সানি',
    'rabi\' al-thani': 'রবিউস সানি',
    'jumada al-awwal': 'জমাদিউল আউয়াল',
    'jumada i': 'জমাদিউল আউয়াল',
    'jumada\' al-awwal': 'জমাদিউল আউয়াল',
    'jumada al-thani': 'জমাদিউস সানি',
    'jumada ii': 'জমাদিউস সানি',
    'jumada\' al-thani': 'জমাদিউস সানি',
    'rajab': 'রজব',
    'shaban': 'শাবান',
    'sha\'ban': 'শাবান',
    'ramadan': 'রমজান',
    'ramadhan': 'রমজান',
    'shawwal': 'শাওয়াল',
    'dhu al-qadah': 'জিলকদ',
    'dhu al-qi\'dah': 'জিলকদ',
    'dhul-qadah': 'জিলকদ',
    'dhul-qi\'dah': 'জিলকদ',
    'dhu al-hijjah': 'জিলহজ্জ',
    'dhul-hijjah': 'জিলহজ্জ',
  };

  for (const key of Object.keys(monthMap)) {
    if (normalized.includes(key)) {
      return monthMap[key];
    }
  }

  return 'মহররম'; // default fallback
}

// Format Date object to DD-MM-YYYY
function formatDateDDMMYYYY(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

// Local Umm al-Qura calculation as the verified local fallback
export function getUmmAlQuraFallback(date: Date): HijriDateParts {
  try {
    const formatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    const formatted = formatter.format(date); // e.g. "9 Dhu al-Hijjah 1447 AH"
    const cleanFormatted = formatted.replace(/,/g, '');
    const parts = cleanFormatted.split(' ');
    
    const day = parseInt(parts[0], 10);
    let year = 1447;
    for (let i = parts.length - 1; i >= 0; i--) {
      const val = parseInt(parts[i], 10);
      if (!isNaN(val) && val > 1000) {
        year = val;
        break;
      }
    }
    
    const monthParts = parts.filter((p, i) => i > 0 && isNaN(parseInt(p, 10)) && p !== 'AH' && p !== 'ERA0');
    const monthEng = monthParts.join(' ');
    const monthBng = translateHijriMonthToBengali(monthEng);
    
    return {
      day: isNaN(day) ? 1 : day,
      monthName: monthBng,
      year: year,
      formatted: `${toBengaliNumber(isNaN(day) ? 1 : day)} ${monthBng}, ${toBengaliNumber(year)} হিজরি`
    };
  } catch (e) {
    // Mathematical approximation fallback
    const sysTime = date.getTime();
    const landmarkSec = 1782345600000; // June 24, 2026 approx
    const daysDiff = Math.floor((sysTime - landmarkSec) / (24 * 60 * 60 * 1000));
    
    let hDay = 9 + daysDiff;
    let hYear = 1447;
    let hMonthIdx = 11; // 11 is Dhul Hijjah
    const monthNames = [
      'মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি',
      'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান',
      'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ্জ'
    ];
    
    while (hDay <= 0) {
      hMonthIdx = (hMonthIdx - 1 + 12) % 12;
      if (hMonthIdx === 11) hYear--;
      hDay += 30;
    }
    while (hDay > 30) {
      hDay -= 30;
      hMonthIdx = (hMonthIdx + 1) % 12;
      if (hMonthIdx === 0) hYear++;
    }
    
    const monthBng = monthNames[hMonthIdx];
    return {
      day: hDay,
      monthName: monthBng,
      year: hYear,
      formatted: `${toBengaliNumber(hDay)} ${monthBng}, ${toBengaliNumber(hYear)} হিজরি`
    };
  }
}

// Fetch Hijri date from trusted online calendar source
export async function fetchOnlineHijriDate(date: Date, offsetDays: number = 0): Promise<HijriDateParts> {
  const adjustedDate = new Date(date.getTime() + offsetDays * 24 * 60 * 60 * 1000);
  const dateStr = formatDateDDMMYYYY(adjustedDate);
  const cacheKey = `deenix_hijri_cache_${dateStr}`;

  try {
    // Attempt fetching from the open Aladhan Hijri API
    const response = await fetch(`https://api.aladhan.com/v1/gToH/${dateStr}`);
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    const json = await response.json();
    if (json.code === 200 && json.data && json.data.hijri) {
      const hData = json.data.hijri;
      const day = parseInt(hData.day, 10);
      const year = parseInt(hData.year, 10);
      const monthEng = hData.month.en || hData.month.en_US || '';
      const monthBng = translateHijriMonthToBengali(monthEng);

      const result: HijriDateParts = {
        day: isNaN(day) ? 1 : day,
        monthName: monthBng,
        year: isNaN(year) ? 1447 : year,
        formatted: `${toBengaliNumber(isNaN(day) ? 1 : day)} ${monthBng}, ${toBengaliNumber(isNaN(year) ? 1447 : year)} হিজরি`
      };

      // Store in localStorage cache
      localStorage.setItem(cacheKey, JSON.stringify(result));
      return result;
    } else {
      throw new Error('Invalid API response format');
    }
  } catch (error) {
    console.warn('Failed to fetch online Hijri date, using fallback:', error);
    
    // Check local cache first as backup
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (parseErr) {
        // Fall back to Umm al-Qura
      }
    }
    
    // Verified local fallback (Umm al-Qura)
    return getUmmAlQuraFallback(adjustedDate);
  }
}
