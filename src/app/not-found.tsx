import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import { getAllEssays } from '@/lib/essays';

export default function NotFound() {
  const essays = getAllEssays();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-2xl mx-auto px-4 text-center flex flex-col items-center justify-center py-20">
        <div className="p-4 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 mb-6">
          <HelpCircle className="w-8 h-8" />
        </div>

        <span className="font-mono text-xs text-stone-400 dark:text-stone-500 uppercase tracking-widest mb-2">
          Page 404 &bull; Missing Entry
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 mb-4">
          This page does not exist in the notebook.
        </h1>

        <p className="font-serif italic text-stone-600 dark:text-stone-400 mb-8 max-w-md">
          Perhaps it was torn out, never written, or exists only as an unanswered question in another volume.
        </p>

        <Link
          href="/"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-sans font-medium hover:bg-stone-700 dark:hover:bg-stone-300 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Table of Contents</span>
        </Link>
      </main>

      <Footer />
    </div>
  );
}
