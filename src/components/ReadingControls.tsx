'use client';

import React, { useState } from 'react';
import { useTheme } from './ThemeProvider';
import { Copy, Check, Type, Share2, Bookmark } from 'lucide-react';

export default function ReadingControls() {
  const { fontStyle, setFontStyle, fontSize, setFontSize } = useTheme();
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const sizes: Array<'sm' | 'base' | 'lg' | 'xl'> = ['sm', 'base', 'lg', 'xl'];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 my-6 bg-zinc-100/90 dark:bg-zinc-900/60 border border-zinc-300 dark:border-zinc-800 rounded-lg text-xs font-mono text-zinc-900 dark:text-zinc-200">
      
      {/* Font Family Switcher */}
      <div className="flex items-center space-x-2">
        <span className="text-zinc-700 dark:text-zinc-400 font-semibold flex items-center gap-1">
          <Type className="w-3.5 h-3.5" /> Font:
        </span>
        <div className="inline-flex rounded-md p-0.5 bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700">
          <button
            onClick={() => setFontStyle('serif')}
            className={`px-2.5 py-1 rounded text-xs transition font-serif ${
              fontStyle === 'serif'
                ? 'bg-black text-white dark:bg-zinc-100 dark:text-black font-bold shadow-xs'
                : 'text-zinc-800 hover:text-black dark:text-zinc-300 dark:hover:text-white font-medium'
            }`}
          >
            Serif
          </button>
          <button
            onClick={() => setFontStyle('sans')}
            className={`px-2.5 py-1 rounded text-xs transition font-sans ${
              fontStyle === 'sans'
                ? 'bg-black text-white dark:bg-zinc-100 dark:text-black font-bold shadow-xs'
                : 'text-zinc-800 hover:text-black dark:text-zinc-300 dark:hover:text-white font-medium'
            }`}
          >
            Sans
          </button>
        </div>
      </div>

      {/* Font Size Adjuster */}
      <div className="flex items-center space-x-2">
        <span className="text-zinc-700 dark:text-zinc-400 font-semibold">Size:</span>
        <div className="inline-flex rounded-md p-0.5 bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setFontSize(s)}
              className={`px-2 py-1 rounded text-xs uppercase transition ${
                fontSize === s
                  ? 'bg-black text-white dark:bg-zinc-100 dark:text-black font-bold shadow-xs'
                  : 'text-zinc-800 hover:text-black dark:text-zinc-300 dark:hover:text-white font-medium'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Share & Bookmark Actions */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setBookmarked(!bookmarked)}
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded border font-medium transition ${
            bookmarked
              ? 'border-black bg-black text-white dark:border-zinc-300 dark:bg-zinc-100 dark:text-black'
              : 'border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-black dark:text-white'
          }`}
          title="Bookmark this entry"
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
          <span>{bookmarked ? 'Saved' : 'Save'}</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-black dark:text-white font-medium transition"
          title="Copy link to essay"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
              <span className="text-emerald-700 dark:text-emerald-400 font-bold">Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
}
