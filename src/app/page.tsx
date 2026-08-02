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
        <section className="py-6 sm:py-8 border-b border-zinc-300 dark:border-zinc-800 mb-10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-mono text-zinc-800 dark:text-zinc-300 font-medium">
            <span className="flex items-center gap-1.5 font-bold text-black dark:text-white">
              <Feather className="w-3.5 h-3.5" />
              Written by Bipin Kuruvilla &bull; Age 20
            </span>
            <span className="bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded text-black dark:text-white font-semibold border border-zinc-300 dark:border-zinc-700">
              Version 1.0 &bull; Mumbai, India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-black dark:text-white leading-tight mb-4">
            Questions Without Answers
          </h1>

          {/* Bipin's Personal Note */}
          <div className="prose-essay font-serif text-base sm:text-lg text-black dark:text-zinc-100 leading-relaxed space-y-3 mb-6 max-w-3xl">
            <p className="font-normal text-black dark:text-zinc-100">
              Hi. I&apos;m Bipin, a Computer Engineering student from Mumbai. Most people keep journals about what happened during their day—I somehow ended up keeping one about the questions that refuse to leave my mind.
            </p>
            <p className="text-zinc-900 dark:text-zinc-200 italic text-sm sm:text-base font-medium">
              This website isn&apos;t here because I think I&apos;ve figured anything out. It&apos;s here because writing helps me understand what I think. Some ideas will probably stay; others I hope I&apos;ll completely disagree with in a few years.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-900 dark:text-zinc-300 pt-3 border-t border-zinc-200 dark:border-zinc-800 font-medium">
            <span className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-black dark:text-white" />
              6 Journal Entries
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-black dark:text-white" />
              ~{totalMinutes} min read
            </span>
            <span>&bull;</span>
            <Link
              href="/about"
              className="underline underline-offset-4 hover:text-black dark:hover:text-white transition font-bold text-black dark:text-white"
            >
              Read About &amp; Disclaimer &rarr;
            </Link>
          </div>
        </section>

        {/* Essays Listing */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-black dark:text-white tracking-tight">
              Journal Entries
            </h2>
            <Link
              href="/essays"
              className="text-xs font-mono text-black dark:text-zinc-300 hover:text-zinc-700 dark:hover:text-white transition underline underline-offset-4 font-bold"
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
        <section className="my-12 p-6 rounded-xl bg-zinc-100/90 dark:bg-zinc-900/30 border border-zinc-300 dark:border-zinc-800 text-center space-y-2">
          <p className="font-serif text-base italic text-black dark:text-zinc-100 font-medium">
            &ldquo;If you leave with more questions than answers, then this page has done exactly what I hoped it would.&rdquo;
          </p>
          <p className="text-xs font-mono text-zinc-800 dark:text-zinc-300 font-semibold">
            Bipin Kuruvilla &bull; Questions Without Answers
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
