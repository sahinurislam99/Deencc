/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { TtsService, TtsState } from '../lib/ttsService';

interface TtsHighlightedTextProps {
  text: string;
  lang: 'ar' | 'bn' | 'en';
  title: string;
  segmentIndex: number;
  className?: string;
}

export default function TtsHighlightedText({ text, lang, title, segmentIndex, className = "" }: TtsHighlightedTextProps) {
  const [state, setState] = useState<TtsState>(TtsService.getInstance()['state']);

  useEffect(() => {
    return TtsService.getInstance().subscribe((newState) => {
      setState(newState);
    });
  }, []);

  const isActiveSegment = state.isPlaying && state.activeTitle === title && state.currentSegmentIndex === segmentIndex;

  if (!isActiveSegment) {
    return <span className={className}>{text}</span>;
  }

  // Highlight word if active and we have a valid word index
  if (state.currentWordIndex >= 0 && state.currentWordIndex <= text.length) {
    const wordStart = state.currentWordIndex;
    const wordEnd = wordStart + state.state.currentWordLength; // Or fallback
    const end = wordEnd > wordStart ? wordEnd : text.indexOf(' ', wordStart);
    
    const actualEnd = end !== -1 ? Math.min(end, text.length) : text.length;
    
    const before = text.substring(0, wordStart);
    const word = text.substring(wordStart, actualEnd);
    const after = text.substring(actualEnd);

    return (
      <span className={`${className} bg-emerald-500/10 dark:bg-emerald-500/20 border-l-4 border-emerald-500 pl-2.5 py-1 rounded-r-xl block transition-all duration-300 tts-active-segment`}>
        {before}
        <mark className="bg-amber-400 dark:bg-amber-400 text-slate-900 font-extrabold px-1 py-0.5 rounded-md tts-word-highlight shadow-[0_2px_8px_rgba(245,158,11,0.3)] animate-pulse">
          {word}
        </mark>
        {after}
      </span>
    );
  }

  return (
    <span className={`${className} bg-emerald-500/10 dark:bg-emerald-500/20 border-l-4 border-emerald-500 pl-2.5 py-1 rounded-r-xl block transition-all duration-300 tts-active-segment`}>
      {text}
    </span>
  );
}
