'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, X, BookOpen, Tag, ArrowRight } from 'lucide-react';
import { EssayMeta } from '@/types/essay';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  essays: EssayMeta[];
}

export default function SearchModal({ isOpen, onClose, essays }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim() === '' 
    ? essays 
    : essays.filter((essay) => {
        const q = query.toLowerCase();
        return (
          essay.title.toLowerCase().includes(q) ||
          essay.subtitle.toLowerCase().includes(q) ||
          essay.excerpt.toLowerCase().includes(q) ||
          essay.tags.some((t) => t.toLowerCase().includes(q))
        );
      });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-stone-900/40 dark:bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-stone-100 dark:border-stone-800">
          <Search className="w-5 h-5 text-stone-400 mr-3 shrink-0" />
          <input
            type="text"
            placeholder="Search notebook entries by title, idea, or tag..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none text-base font-serif"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-3">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-stone-400 dark:text-stone-500 font-serif">
              No notebook entries match your search query.
            </div>
          ) : (
            filtered.map((essay) => (
              <Link
                key={essay.slug}
                href={`/essays/${essay.slug}`}
                onClick={onClose}
                className="group block p-3.5 rounded-lg border border-transparent hover:border-stone-200 dark:hover:border-stone-800 hover:bg-stone-50/80 dark:hover:bg-stone-800/50 transition"
              >
                <div className="flex items-center justify-between text-xs font-mono text-stone-400 mb-1">
                  <span>Essay 0{essay.order}</span>
                  <span>{essay.readingTime}</span>
                </div>
                <h4 className="font-serif text-lg font-medium text-stone-900 dark:text-stone-100 group-hover:text-stone-600 dark:group-hover:text-stone-300 transition flex items-center justify-between">
                  {essay.title}
                  <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition text-stone-400" />
                </h4>
                <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-1 mt-0.5">
                  {essay.subtitle || essay.excerpt}
                </p>
                {essay.tags && essay.tags.length > 0 && (
                  <div className="flex items-center gap-1.5 mt-2">
                    <Tag className="w-3 h-3 text-stone-400" />
                    {essay.tags.map((tag) => (
                      <span key={tag} className="text-[11px] font-mono text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-1.5 py-0.5 rounded">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-stone-50 dark:bg-stone-950/60 border-t border-stone-100 dark:border-stone-800 text-xs text-stone-400 font-mono flex items-center justify-between">
          <span>{filtered.length} entries found</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
