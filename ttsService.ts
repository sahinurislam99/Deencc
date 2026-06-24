/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TtsSegment {
  text: string;
  lang: 'ar' | 'bn' | 'en';
  label?: string;
}

export type TtsReadingMode = 'ar' | 'bn' | 'ar_bn' | 'ar_bn_en';

export interface TtsState {
  isPlaying: boolean;
  isPaused: boolean;
  currentSegmentIndex: number;
  currentWordIndex: number;
  currentWordLength: number;
  speed: number; // 0.5 to 2.0
  selectedArabicVoice: string;
  selectedBengaliVoice: string;
  selectedEnglishVoice: string;
  readingMode: TtsReadingMode;
  segments: TtsSegment[];
  activeTitle: string;
  activeSubtitle: string;
}

export class TtsService {
  private static instance: TtsService;
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private stateChangeListeners: ((state: TtsState) => void)[] = [];
  
  private state: TtsState = {
    isPlaying: false,
    isPaused: false,
    currentSegmentIndex: -1,
    currentWordIndex: -1,
    currentWordLength: 0,
    speed: 1.0,
    selectedArabicVoice: '',
    selectedBengaliVoice: '',
    selectedEnglishVoice: '',
    readingMode: 'ar_bn',
    segments: [],
    activeTitle: '',
    activeSubtitle: ''
  };

  private constructor() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      this.synth = window.speechSynthesis;
      // Load saved preferences
      const savedSpeed = localStorage.getItem('deenix_tts_speed');
      const savedMode = localStorage.getItem('deenix_tts_mode');
      const savedArVoice = localStorage.getItem('deenix_tts_voice_ar');
      const savedBnVoice = localStorage.getItem('deenix_tts_voice_bn');
      const savedEnVoice = localStorage.getItem('deenix_tts_voice_en');

      if (savedSpeed) this.state.speed = parseFloat(savedSpeed);
      if (savedMode) this.state.readingMode = savedMode as TtsReadingMode;
      if (savedArVoice) this.state.selectedArabicVoice = savedArVoice;
      if (savedBnVoice) this.state.selectedBengaliVoice = savedBnVoice;
      if (savedEnVoice) this.state.selectedEnglishVoice = savedEnVoice;

      // Auto-populate default voices once they load
      this.synth.onvoiceschanged = () => {
        this.initializeDefaultVoices();
      };
      this.initializeDefaultVoices();
    }
  }

  public static getInstance(): TtsService {
    if (!TtsService.instance) {
      TtsService.instance = new TtsService();
    }
    return TtsService.instance;
  }

  private initializeDefaultVoices() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();
    
    if (!this.state.selectedArabicVoice) {
      const arVoice = voices.find(v => v.lang.startsWith('ar'))?.name || '';
      this.state.selectedArabicVoice = arVoice;
    }
    if (!this.state.selectedBengaliVoice) {
      const bnVoice = voices.find(v => v.lang.startsWith('bn'))?.name || '';
      this.state.selectedBengaliVoice = bnVoice;
    }
    if (!this.state.selectedEnglishVoice) {
      const enVoice = voices.find(v => v.lang.startsWith('en'))?.name || '';
      this.state.selectedEnglishVoice = enVoice;
    }
    this.notify();
  }

  public getVoices(): SpeechSynthesisVoice[] {
    if (!this.synth) return [];
    return this.synth.getVoices();
  }

  public getAvailableLanguages(): { [key: string]: SpeechSynthesisVoice[] } {
    const voices = this.getVoices();
    const result: { [key: string]: SpeechSynthesisVoice[] } = {
      ar: [],
      bn: [],
      en: []
    };
    voices.forEach(v => {
      const lang = v.lang.toLowerCase();
      if (lang.startsWith('ar')) {
        result.ar.push(v);
      } else if (lang.startsWith('bn')) {
        result.bn.push(v);
      } else if (lang.startsWith('en')) {
        result.en.push(v);
      }
    });
    return result;
  }

  public subscribe(listener: (state: TtsState) => void): () => void {
    this.stateChangeListeners.push(listener);
    listener({ ...this.state });
    return () => {
      this.stateChangeListeners = this.stateChangeListeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.stateChangeListeners.forEach(l => l({ ...this.state }));
  }

  public setSpeed(speed: number) {
    this.state.speed = Math.max(0.5, Math.min(2.0, speed));
    localStorage.setItem('deenix_tts_speed', this.state.speed.toString());
    this.notify();
    
    // If speaking, adjust dynamically by restarting current segment
    if (this.state.isPlaying && !this.state.isPaused) {
      const idx = this.state.currentSegmentIndex;
      this.speakSegment(idx);
    }
  }

  public setReadingMode(mode: TtsReadingMode) {
    this.state.readingMode = mode;
    localStorage.setItem('deenix_tts_mode', mode);
    this.notify();
  }

  public setVoice(lang: 'ar' | 'bn' | 'en', voiceName: string) {
    if (lang === 'ar') {
      this.state.selectedArabicVoice = voiceName;
      localStorage.setItem('deenix_tts_voice_ar', voiceName);
    } else if (lang === 'bn') {
      this.state.selectedBengaliVoice = voiceName;
      localStorage.setItem('deenix_tts_voice_bn', voiceName);
    } else {
      this.state.selectedEnglishVoice = voiceName;
      localStorage.setItem('deenix_tts_voice_en', voiceName);
    }
    this.notify();
  }

  public pause() {
    if (this.synth && this.state.isPlaying && !this.state.isPaused) {
      this.synth.pause();
      this.state.isPaused = true;
      this.notify();
    }
  }

  public resume() {
    if (this.synth && this.state.isPlaying && this.state.isPaused) {
      this.synth.resume();
      this.state.isPaused = false;
      this.notify();
    }
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.state.isPlaying = false;
    this.state.isPaused = false;
    this.state.currentSegmentIndex = -1;
    this.state.currentWordIndex = -1;
    this.state.currentWordLength = 0;
    this.currentUtterance = null;
    this.notify();
  }

  public play(title: string, subtitle: string, rawSegments: TtsSegment[]) {
    this.stop();
    
    // Filter segments based on current reading mode
    const filteredSegments = rawSegments.filter(seg => {
      if (this.state.readingMode === 'ar') return seg.lang === 'ar';
      if (this.state.readingMode === 'bn') return seg.lang === 'bn';
      if (this.state.readingMode === 'ar_bn') return seg.lang === 'ar' || seg.lang === 'bn';
      return true; // ar_bn_en
    });

    if (filteredSegments.length === 0) return;

    this.state.segments = filteredSegments;
    this.state.activeTitle = title;
    this.state.activeSubtitle = subtitle;
    this.state.isPlaying = true;
    this.state.isPaused = false;
    
    this.speakSegment(0);
  }

  private speakSegment(index: number) {
    if (!this.synth || index < 0 || index >= this.state.segments.length) {
      this.stop();
      return;
    }

    this.synth.cancel();

    const segment = this.state.segments[index];
    this.state.currentSegmentIndex = index;
    this.state.currentWordIndex = -1;
    this.state.currentWordLength = 0;
    this.notify();

    // Clean text: replace standard filters or cleanups for pronunciation
    const utterance = new SpeechSynthesisUtterance(segment.text);
    this.currentUtterance = utterance;

    // Set voice
    const voices = this.synth.getVoices();
    let preferredVoiceName = '';
    let langCode = 'en-US';

    if (segment.lang === 'ar') {
      preferredVoiceName = this.state.selectedArabicVoice;
      langCode = 'ar-SA';
    } else if (segment.lang === 'bn') {
      preferredVoiceName = this.state.selectedBengaliVoice;
      langCode = 'bn-BD';
    } else {
      preferredVoiceName = this.state.selectedEnglishVoice;
      langCode = 'en-US';
    }

    const voice = voices.find(v => v.name === preferredVoiceName) || voices.find(v => v.lang.startsWith(segment.lang));
    if (voice) {
      utterance.voice = voice;
    } else {
      utterance.lang = langCode;
    }

    utterance.rate = this.state.speed;
    utterance.volume = 1.0;

    utterance.onboundary = (event) => {
      if (event.name === 'word') {
        this.state.currentWordIndex = event.charIndex;
        this.state.currentWordLength = event.charLength || 0;
        this.notify();
        
        // Auto-scroll elements that have marking class
        this.triggerAutoScroll();
      }
    };

    utterance.onend = () => {
      if (this.state.currentSegmentIndex === index) {
        // Go to next segment
        const nextIdx = index + 1;
        if (nextIdx < this.state.segments.length) {
          this.speakSegment(nextIdx);
        } else {
          this.stop();
        }
      }
    };

    utterance.onerror = (e) => {
      console.error('TTS Playback error', e);
      // Gracefully advance or stop
      const nextIdx = index + 1;
      if (nextIdx < this.state.segments.length) {
        this.speakSegment(nextIdx);
      } else {
        this.stop();
      }
    };

    this.synth.speak(utterance);
  }

  private triggerAutoScroll() {
    // Find highlighted word or container and scroll to it smoothly
    setTimeout(() => {
      const activeElement = document.querySelector('.tts-word-highlight, .tts-active-segment');
      if (activeElement) {
        activeElement.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
          inline: 'nearest'
        });
      }
    }, 50);
  }

  // Local caching metadata system for "Offline TTS" mode
  public getCachedSpeeches(): string[] {
    const list = localStorage.getItem('deenix_tts_cache_list');
    return list ? JSON.parse(list) : [];
  }

  public cacheSpeech(title: string) {
    const cached = this.getCachedSpeeches();
    if (!cached.includes(title)) {
      const updated = [...cached, title];
      localStorage.setItem('deenix_tts_cache_list', JSON.stringify(updated));
    }
  }

  public isSpeechCached(title: string): boolean {
    return this.getCachedSpeeches().includes(title);
  }
}
