/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PrayerTime } from '../types';

// Convert English numbers to Bengali numbers
export function toBengaliNumber(num: number | string): string {
  const englishDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  
  return num
    .toString()
    .split('')
    .map((char) => {
      const index = englishDigits.indexOf(char);
      return index !== -1 ? bengaliDigits[index] : char;
    })
    .join('');
}

// Convert 24-hour time "HH:MM" to 12-hour format with AM/PM in Bengali
export function formatTime12h(timeStr: string): string {
  if (!timeStr) return '';
  const [hoursStr, minutesStr] = timeStr.split(':');
  const hours = parseInt(hoursStr, 10);
  const mins = parseInt(minutesStr, 10);
  
  let period = '';
  if (hours >= 4 && hours < 12) {
    period = 'সকাল';
  } else if (hours >= 12 && hours < 16) {
    period = 'দুপুর';
  } else if (hours >= 16 && hours < 18) {
    period = 'বিকাল';
  } else if (hours >= 18 && hours < 20) {
    period = 'সন্ধ্যা';
  } else {
    period = 'রাত';
  }
  
  const displayHours = hours % 12 || 12;
  const minsStr = mins.toString().padStart(2, '0');
  
  return `${period} ${toBengaliNumber(displayHours)}:${toBengaliNumber(minsStr)}`;
}

// Translate English month names to Bengali
export function getBengaliDate(date: Date): string {
  const days = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  const months = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  
  const dayName = days[date.getDay()];
  const dateNum = date.getDate();
  const monthName = months[date.getMonth()];
  const year = date.getFullYear();
  
  return `${dayName}, ${toBengaliNumber(dateNum)} ${monthName} ${toBengaliNumber(year)}`;
}

// Get Hijri Date in Bengali with optional manual offset
export function getBengaliHijriDate(date: Date, offsetDays: number = 0): string {
  const parts = getHijriDateParts(date, offsetDays);
  return parts.formatted;
}

export interface HijriDateParts {
  day: number;
  monthName: string;
  year: number;
  formatted: string;
}

// Get accurate Hijri date parts with manual offset support
export function getHijriDateParts(date: Date, offsetDays: number = 0): HijriDateParts {
  // Apply manual offset (convert days to milliseconds)
  const adjustedDate = new Date(date.getTime() + offsetDays * 24 * 60 * 60 * 1000);
  const dayStr = adjustedDate.getDate().toString().padStart(2, '0');
  const monthStr = (adjustedDate.getMonth() + 1).toString().padStart(2, '0');
  const yearStr = adjustedDate.getFullYear();
  const cacheKey = `deenix_hijri_cache_${dayStr}-${monthStr}-${yearStr}`;
  
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch (e) {
      // Continue to local Umm al-Qura calculation if parsing fails
    }
  }

  try {
    const formatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    const formatted = formatter.format(adjustedDate); // e.g., "8 Dhu al-Hijjah 1447 AH"
    
    // Parse the English values
    const cleanFormatted = formatted.replace(/,/g, '');
    const parts = cleanFormatted.split(' ');
    
    const day = parseInt(parts[0], 10);
    // Find the numeric year (before "AH" or at the end)
    let year = 1447;
    for (let i = parts.length - 1; i >= 0; i--) {
      const val = parseInt(parts[i], 10);
      if (!isNaN(val) && val > 1000) {
        year = val;
        break;
      }
    }
    
    // Combine month string
    const monthParts = parts.filter((p, i) => i > 0 && isNaN(parseInt(p, 10)) && p !== 'AH' && p !== 'ERA0');
    const monthEng = monthParts.join(' ').toLowerCase();
    
    // Hijri Month Translation Map
    const monthMap: { [key: string]: string } = {
      'muharram': 'মহররম',
      'safar': 'সফর',
      'rabi al-awwal': 'রবিউল আউয়াল',
      'rabi I': 'রবিউল আউয়াল',
      'rabi al-thani': 'রবিউস সানি',
      'rabi ii': 'রবিউস সানি',
      'jumada al-awwal': 'জমাদিউল আউয়াল',
      'jumada i': 'জমাদিউল আউয়াল',
      'jumada al-thani': 'জমাদিউস সানি',
      'jumada ii': 'জমাদিউস সানি',
      'rajab': 'রজব',
      'shaban': 'শাবান',
      'sha\'ban': 'শাবান',
      'ramadan': 'রমজান',
      'shawwal': 'শাওয়াল',
      'dhu al-qadah': 'জিলকদ',
      'dhu al-qi\'dah': 'জিলকদ',
      'dhu al-hijjah': 'জিলহজ্জ',
    };
    
    let monthBng = 'মহররম'; // default fallback
    for (const key of Object.keys(monthMap)) {
      if (monthEng.includes(key)) {
        monthBng = monthMap[key];
        break;
      }
    }
    
    return {
      day: isNaN(day) ? 1 : day,
      monthName: monthBng,
      year: year,
      formatted: `${toBengaliNumber(isNaN(day) ? 1 : day)} ${monthBng}, ${toBengaliNumber(year)} হিজরি`
    };
  } catch (e) {
    // Fallback static or simple mathematical approximation
    const sysTime = date.getTime() + offsetDays * 24 * 60 * 60 * 1000;
    // Simple math offset relative to a known landmark (e.g., June 24, 2026 = 9 Dhul Hijjah 1447)
    const landmarkSec = 1782345600000; // June 24, 2026 approx
    const daysDiff = Math.floor((sysTime - landmarkSec) / (24 * 60 * 60 * 1000));
    
    // Estimated cycles
    let hDay = 9 + daysDiff;
    let hYear = 1447;
    let hMonthIdx = 11; // 0-indexed, 11 is Dhul Hijjah
    const monthNames = [
      'মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি',
      'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান',
      'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ্জ'
    ];
    
    // Simple norm
    while (hDay <= 0) {
      hMonthIdx = (hMonthIdx - 1 + 12) % 12;
      if (hMonthIdx === 11) hYear--;
      hDay += 30; // approximate month length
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

// Get standard Islamic greeting based on time of day
export function getIslamicGreeting(hour: number): { arabic: string; bangla: string; subtext: string } {
  if (hour >= 4 && hour < 11) {
    return {
      arabic: 'صَبَاحُ الْخَيْرِ',
      bangla: 'শুভ সকাল',
      subtext: 'আপনার দিনটি বরকতময় হোক।'
    };
  } else if (hour >= 11 && hour < 15) {
    return {
      arabic: 'السَّلَامُ عَلَيْكُمْ',
      bangla: 'আসসালামু আলাইকুম',
      subtext: 'নামায ও যিকিরের মাধ্যমে প্রশান্তি খুঁজুন।'
    };
  } else if (hour >= 15 && hour < 18) {
    return {
      arabic: 'مَسَاءُ الْخَيْرِ',
      bangla: 'শুভ অপরাহ্ন',
      subtext: 'ধৈর্য ও ইবাদতের মাধ্যমে সময় কাটান।'
    };
  } else {
    return {
      arabic: 'السَّلَامُ عَلَيْكُمْ',
      bangla: 'আসসালামু আলাইকুম',
      subtext: 'দিনের শেষে ইস্তিগফার ও ইবাদতে নিমগ্ন হোন।'
    };
  }
}

// Calculate countdown to next prayer
export interface CountdownResult {
  name: string;
  banglaName: string;
  hours: number;
  minutes: number;
  seconds: number;
  timeString: string;
}

export function getNextPrayerCountdown(
  currentDate: Date,
  times: { [key: string]: string }
): CountdownResult {
  const currentMinutes = currentDate.getHours() * 60 + currentDate.getMinutes();
  const currentSeconds = currentDate.getSeconds();
  
  const prayerOrder = [
    { key: 'fajr', bangla: 'ফজর', name: 'Fajr' },
    { key: 'sunrise', bangla: 'সূর্যোদয়', name: 'Sunrise' }, // useful to track but not a prayer
    { key: 'dhuhr', bangla: 'যোহর', name: 'Dhuhr' },
    { key: 'asr', bangla: 'আসর', name: 'Asr' },
    { key: 'maghrib', bangla: 'মাগরিব', name: 'Maghrib' },
    { key: 'isha', bangla: 'এশা', name: 'Isha' },
  ];
  
  // Find next prayer today
  for (const prayer of prayerOrder) {
    const [hStr, mStr] = times[prayer.key].split(':');
    const prayerMinutes = parseInt(hStr, 10) * 60 + parseInt(mStr, 10);
    
    if (prayerMinutes > currentMinutes || (prayerMinutes === currentMinutes && currentSeconds < 0)) {
      const diffMin = prayerMinutes - currentMinutes - 1;
      const diffSec = 60 - currentSeconds;
      const hours = Math.floor(diffMin / 60);
      const minutes = diffMin % 60;
      
      return {
        name: prayer.name,
        banglaName: prayer.bangla,
        hours,
        minutes,
        seconds: diffSec === 60 ? 0 : diffSec,
        timeString: times[prayer.key],
      };
    }
  }
  
  // If no prayer is left today, next prayer is Fajr tomorrow
  const [fajrHStr, fajrMStr] = times['fajr'].split(':');
  const fajrMinutes = parseInt(fajrHStr, 10) * 60 + parseInt(fajrMStr, 10);
  
  const minutesTillMidnight = 24 * 60 - currentMinutes;
  const totalDiffMin = minutesTillMidnight + fajrMinutes - 1;
  const diffSec = 60 - currentSeconds;
  
  const hours = Math.floor(totalDiffMin / 60);
  const minutes = totalDiffMin % 60;
  
  return {
    name: 'Fajr',
    banglaName: 'ফজর (আগামীকাল)',
    hours,
    minutes,
    seconds: diffSec === 60 ? 0 : diffSec,
    timeString: times['fajr'],
  };
}

// Returns the active prayer based on current time
export function getActivePrayer(
  currentDate: Date,
  times: { [key: string]: string }
): string {
  const currentMinutes = currentDate.getHours() * 60 + currentDate.getMinutes();
  
  const getMinutes = (timeStr: string) => {
    const [h, m] = timeStr.split(':');
    return parseInt(h, 10) * 60 + parseInt(m, 10);
  };
  
  const fajr = getMinutes(times.fajr);
  const sunrise = getMinutes(times.sunrise);
  const dhuhr = getMinutes(times.dhuhr);
  const asr = getMinutes(times.asr);
  const maghrib = getMinutes(times.maghrib);
  const isha = getMinutes(times.isha);
  
  if (currentMinutes >= fajr && currentMinutes < sunrise) return 'fajr';
  if (currentMinutes >= sunrise && currentMinutes < dhuhr) return 'sunrise';
  if (currentMinutes >= dhuhr && currentMinutes < asr) return 'dhuhr';
  if (currentMinutes >= asr && currentMinutes < maghrib) return 'asr';
  if (currentMinutes >= maghrib && currentMinutes < isha) return 'maghrib';
  // Between Isha and Midnight, or Midnight and Fajr
  return 'isha';
}

/**
 * Calculates the Qibla bearing (direction) in degrees from North (clockwise)
 * for any given latitude and longitude.
 * Mecca coordinates: Latitude 21.4225° N, Longitude 39.8262° E
 */
export function calculateQiblaAngle(lat: number, lng: number): number {
  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180;
  const meccaLatRad = (21.4225 * Math.PI) / 180;
  const meccaLngRad = (39.8262 * Math.PI) / 180;

  const dLng = meccaLngRad - lngRad;

  const y = Math.sin(dLng);
  const x =
    Math.cos(latRad) * Math.tan(meccaLatRad) -
    Math.sin(latRad) * Math.cos(dLng);

  let qiblaAngle = (Math.atan2(y, x) * 180) / Math.PI;

  // Normalize bearing to 0-360 degrees
  qiblaAngle = (qiblaAngle + 360) % 360;

  return qiblaAngle;
}

