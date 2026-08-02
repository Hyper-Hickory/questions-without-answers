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
    <div className="flex flex-wrap items-center justify-between gap-4 py-3 px-4 my-6 bg-stone-50/80 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800 rounded-lg text-xs font-mono text-stone-600 dark:text-stone-400">
      
      {/* Font Family Switcher */}
      <div className="flex items-center space-x-2">
        <span className="text-stone-400 flex items-center gap-1">
          <Type className="w-3.5 h-3.5" /> Font:
        </span>
        <div className="inline-flex rounded-md p-0.5 bg-stone-200/60 dark:bg-stone-800">
          <button
            onClick={() => setFontStyle('serif')}
            className={`px-2.5 py-1 rounded text-xs transition font-serif ${
              fontStyle === 'serif'
                ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            Serif
          </button>
          <button
            onClick={() => setFontStyle('sans')}
            className={`px-2.5 py-1 rounded text-xs transition font-sans ${
              fontStyle === 'sans'
                ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
            }`}
          >
            Sans
          </button>
        </div>
      </div>

      {/* Font Size Adjuster */}
      <div className="flex items-center space-x-2">
        <span className="text-stone-400">Size:</span>
        <div className="inline-flex rounded-md p-0.5 bg-stone-200/60 dark:bg-stone-800">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setFontSize(s)}
              className={`px-2 py-1 rounded text-xs uppercase transition ${
                fontSize === s
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-stone-100 shadow-xs font-semibold'
                  : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-200'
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
          className={`flex items-center space-x-1.5 px-2.5 py-1 rounded border transition ${
            bookmarked
              ? 'border-stone-400 dark:border-stone-600 bg-stone-200/50 dark:bg-stone-800 text-stone-900 dark:text-stone-100'
              : 'border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800'
          }`}
          title="Bookmark this entry"
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
          <span>{bookmarked ? 'Saved' : 'Save'}</span>
        </button>

        <button
          onClick={handleCopyLink}
          className="flex items-center space-x-1.5 px-2.5 py-1 rounded border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
          title="Copy link to essay"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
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
