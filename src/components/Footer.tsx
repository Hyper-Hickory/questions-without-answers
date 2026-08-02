'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-stone-200/60 dark:border-stone-800/80 bg-white dark:bg-stone-950 mt-20 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col space-y-8">
        
        {/* Epigraph Quote */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <p className="font-serif italic text-sm sm:text-base text-stone-600 dark:text-stone-400">
            &ldquo;Live the questions now. Perhaps you will then gradually, without noticing it, live along some distant day into the answer.&rdquo;
          </p>
          <span className="block text-xs font-mono text-stone-400 dark:text-stone-500">
            — Rainer Maria Rilke
          </span>
        </div>

        <div className="w-12 h-[1px] bg-stone-200 dark:bg-stone-800 mx-auto" />

        {/* Footer Navigation & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-500 dark:text-stone-400">
          <div>
            <span>Questions Without Answers</span> &bull; <span>A Private Notebook</span>
          </div>

          <div className="flex items-center space-x-6">
            <Link href="/" className="hover:text-stone-900 dark:hover:text-stone-200 transition">
              Home
            </Link>
            <Link href="/essays" className="hover:text-stone-900 dark:hover:text-stone-200 transition">
              Archive
            </Link>
            <Link href="/about" className="hover:text-stone-900 dark:hover:text-stone-200 transition">
              About
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 hover:text-stone-900 dark:hover:text-stone-200 transition"
              title="Scroll to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-center text-[11px] text-stone-400 dark:text-stone-600 font-mono">
          &copy; {new Date().getFullYear()} Questions Without Answers. Built with Next.js 15 &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
