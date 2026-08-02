import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EssayCard from '@/components/EssayCard';
import { getAllEssays } from '@/lib/essays';

export const metadata = {
  title: 'Essays Archive',
  description: 'Complete index of all philosophical entries in the notebook.',
};

export default function EssaysArchivePage() {
  const essays = getAllEssays();

  // Extract all unique tags
  const allTags = Array.from(
    new Set(essays.flatMap((essay) => essay.tags || []))
  );

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 w-full py-12">
        <header className="mb-10 pb-8 border-b border-stone-200/60 dark:border-stone-800">
          <span className="text-xs font-mono text-stone-400 dark:text-stone-500 uppercase tracking-widest block mb-2">
            Index of Inquiries
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight">
            All Essays
          </h1>
          <p className="font-serif italic text-stone-600 dark:text-stone-400 mt-2">
            A chronological timeline of reflections, doubts, and unexpressed thoughts.
          </p>
        </header>

        {/* List of Essays */}
        <div className="space-y-6">
          {essays.map((essay) => (
            <EssayCard key={essay.slug} essay={essay} totalEssays={essays.length} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
