'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 mt-16 transition-colors duration-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 flex flex-col space-y-6">
        
        {/* Quote / Epigraph */}
        <div className="text-center max-w-xl mx-auto space-y-1.5">
          <p className="font-serif italic text-sm text-stone-700 dark:text-stone-300">
            &ldquo;Be patient toward all that is unsolved in your heart and try to love the questions themselves.&rdquo;
          </p>
          <span className="block text-xs font-mono text-stone-500 dark:text-stone-400">
            — Rainer Maria Rilke
          </span>
        </div>

        <div className="w-10 h-[1px] bg-stone-200 dark:border-stone-800 mx-auto" />

        {/* Footer Navigation & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-stone-600 dark:text-stone-400">
          <div>
            <span>Questions Without Answers</span> &bull; <span>Written by Bipin Kuruvilla</span>
          </div>

          <div className="flex items-center space-x-5">
            <Link href="/" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
              Home
            </Link>
            <Link href="/essays" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
              Archive
            </Link>
            <Link href="/timeline" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
              Timeline
            </Link>
            <Link href="/about" className="hover:text-stone-900 dark:hover:text-stone-100 transition">
              About
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1 hover:text-stone-900 dark:hover:text-stone-100 transition"
              title="Scroll to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="text-center text-[11px] text-stone-500 dark:text-stone-500 font-mono">
          Version 1.0 &bull; Computer Engineering Student, Mumbai &bull; Built with Next.js 15
        </div>
      </div>
    </footer>
  );
}
