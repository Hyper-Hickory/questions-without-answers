import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EssayCard from '@/components/EssayCard';
import { getAllEssays } from '@/lib/essays';
import { BookOpen, Compass, Feather } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const essays = getAllEssays();

  const totalMinutes = essays.reduce((acc, essay) => {
    const mins = parseInt(essay.readingTime) || 4;
    return acc + mins;
  }, 0);

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 w-full py-8 sm:py-10">
        
        {/* Compact Hero Section */}
        <section className="py-6 sm:py-8 border-b border-stone-200 dark:border-stone-800 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono text-stone-500 dark:text-stone-400">
            <span className="flex items-center gap-1.5">
              <Feather className="w-3.5 h-3.5" />
              Written by Bipin Kuruvilla &bull; Age 20
            </span>
            <span className="bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded text-stone-700 dark:text-stone-300">
              Version 1.0 &bull; Mumbai, India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 leading-tight mb-4">
            Questions Without Answers
          </h1>

          {/* Bipin's Personal Note */}
          <div className="prose-essay font-serif text-base sm:text-lg text-stone-800 dark:text-stone-200 leading-relaxed space-y-3 mb-6 max-w-3xl">
            <p>
              Hi. I&apos;m Bipin, a Computer Engineering student from Mumbai. Most people keep journals about what happened during their day—I somehow ended up keeping one about the questions that refuse to leave my mind.
            </p>
            <p className="text-stone-600 dark:text-stone-400 italic text-sm sm:text-base">
              This website isn&apos;t here because I think I&apos;ve figured anything out. It&apos;s here because writing helps me understand what I think. Some ideas will probably stay; others I hope I&apos;ll completely disagree with in a few years.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-stone-600 dark:text-stone-400 pt-2 border-t border-stone-100 dark:border-stone-800/80">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-stone-500" />
              6 Journal Entries
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-stone-500" />
              ~{totalMinutes} min read
            </span>
            <span>&bull;</span>
            <Link
              href="/about"
              className="underline underline-offset-4 hover:text-stone-900 dark:hover:text-stone-100 transition font-medium"
            >
              Read About &amp; Disclaimer &rarr;
            </Link>
          </div>
        </section>

        {/* Essays Listing */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-medium text-stone-900 dark:text-stone-100 tracking-tight">
              Journal Entries
            </h2>
            <Link
              href="/essays"
              className="text-xs font-mono text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition underline underline-offset-4"
            >
              View Archive &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {essays.map((essay) => (
              <EssayCard key={essay.slug} essay={essay} totalEssays={essays.length} />
            ))}
          </div>
        </section>

        {/* Quiet Closing Quote */}
        <section className="my-12 p-6 rounded-xl bg-stone-50/80 dark:bg-stone-900/30 border border-stone-200 dark:border-stone-800 text-center space-y-2">
          <p className="font-serif text-base italic text-stone-800 dark:text-stone-200">
            &ldquo;If you leave with more questions than answers, then this page has done exactly what I hoped it would.&rdquo;
          </p>
          <p className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Bipin Kuruvilla &bull; Questions Without Answers
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
