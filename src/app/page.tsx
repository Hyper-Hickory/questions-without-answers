import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EssayCard from '@/components/EssayCard';
import { getAllEssays } from '@/lib/essays';
import { BookOpen, Compass, Feather } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const essays = getAllEssays();

  // Calculate total reading time
  const totalMinutes = essays.reduce((acc, essay) => {
    const mins = parseInt(essay.readingTime) || 4;
    return acc + mins;
  }, 0);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 w-full py-12">
        {/* Hero / Disclaimer Preview */}
        <section className="py-10 sm:py-14 border-b border-stone-200/60 dark:border-stone-800/80 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-stone-100 dark:bg-stone-800/80 text-stone-600 dark:text-stone-300 text-xs font-mono mb-6">
            <Feather className="w-3.5 h-3.5" />
            <span>Version 1.0 &bull; Written at age 20</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 leading-[1.15] mb-6">
            Questions Without Answers
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl text-stone-600 dark:text-stone-400 max-w-2xl leading-relaxed mb-6">
            &ldquo;This isn&apos;t a blog, a self-help page, or an attempt to convince anyone of anything. It&apos;s simply a place where I write down questions that refuse to leave my mind.&rdquo;
          </p>

          <p className="text-sm font-sans text-stone-500 dark:text-stone-400 mb-8 max-w-xl">
            Reflections inspired by books, late-night overthinking, and conversations with close friends like <span className="font-mono text-stone-700 dark:text-stone-300">#jedop</span> and <span className="font-mono text-stone-700 dark:text-stone-300">#royalrubalcava</span>.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-stone-400" />
              6 Philosophical Questions
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-stone-400" />
              ~{totalMinutes} min total read
            </span>
            <span>&bull;</span>
            <Link
              href="/about"
              className="underline underline-offset-4 hover:text-stone-900 dark:hover:text-stone-100 transition"
            >
              Read Disclaimer &rarr;
            </Link>
          </div>
        </section>

        {/* Essays List Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-medium text-stone-900 dark:text-stone-100 tracking-tight">
              Journal Entries
            </h2>
            <Link
              href="/essays"
              className="text-xs font-mono text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition underline underline-offset-4"
            >
              View Full Timeline &rarr;
            </Link>
          </div>

          {/* Grid of Essay Cards */}
          <div className="grid grid-cols-1 gap-6">
            {essays.map((essay) => (
              <EssayCard key={essay.slug} essay={essay} totalEssays={essays.length} />
            ))}
          </div>
        </section>

        {/* Footer Callout */}
        <section className="my-16 p-8 rounded-xl bg-stone-50 dark:bg-stone-900/30 border border-stone-200/60 dark:border-stone-800 text-center space-y-3">
          <p className="font-serif text-lg italic text-stone-700 dark:text-stone-300">
            &ldquo;If you leave with more questions than answers, then this page has done exactly what I hoped it would.&rdquo;
          </p>
          <p className="text-xs font-mono text-stone-400 dark:text-stone-500">
            Version 1.0 &bull; Questions Without Answers
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
