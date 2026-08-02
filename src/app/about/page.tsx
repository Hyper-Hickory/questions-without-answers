import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllEssays } from '@/lib/essays';
import { BookOpen, Feather } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'A Small Disclaimer — About',
  description: 'A small disclaimer and background on Questions Without Answers.',
};

export default function AboutPage() {
  const essays = getAllEssays();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 w-full py-12 sm:py-16">
        
        {/* Header */}
        <header className="mb-10 pb-8 border-b border-stone-200/60 dark:border-stone-800">
          <span className="text-xs font-mono text-stone-400 dark:text-stone-500 uppercase tracking-widest block mb-2">
            Manifesto &amp; Disclaimer
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight mb-3">
            A Small Disclaimer.
          </h1>
          <p className="font-mono text-xs text-stone-400 dark:text-stone-500">
            Version 1.0 &bull; Written at age 20
          </p>
        </header>

        {/* User's Exact Wording */}
        <article className="prose-essay font-serif text-lg sm:text-xl text-stone-800 dark:text-stone-200 leading-relaxed space-y-6">
          <p>
            If you&apos;ve made it here, there&apos;s a good chance you came from my Instagram bio.
          </p>

          <p className="font-medium text-stone-900 dark:text-stone-100 text-xl">
            Welcome.
          </p>

          <p>
            This isn&apos;t a blog, a self-help page, or an attempt to convince anyone of anything.
          </p>

          <p>
            It&apos;s simply a place where I write down questions that refuse to leave my mind.
          </p>

          <p>
            Some of these thoughts came from books. Some from random late-night overthinking. Many came from conversations with close friends like <strong className="font-mono text-base font-semibold text-stone-700 dark:text-stone-300">#jedop</strong> and <strong className="font-mono text-base font-semibold text-stone-700 dark:text-stone-300">#royalrubalcava</strong>, who unknowingly challenged the way I looked at the world.
          </p>

          <p>
            Everything written here reflects where my thinking stands <strong>at the time of writing</strong>. Nothing is meant to be absolute. In fact, I hope future versions of myself disagree with some of these pages, because changing your mind after honestly questioning yourself is a sign that you&apos;ve learned something.
          </p>

          <p>
            If I question an idea, a belief, or a way of thinking, it isn&apos;t because I think I&apos;ve found the truth. It&apos;s because I find the question worth asking.
          </p>

          <div className="my-8 p-6 sm:p-8 rounded-xl bg-stone-50 dark:bg-stone-900/40 border border-stone-200/80 dark:border-stone-800 space-y-3 font-sans text-base text-stone-800 dark:text-stone-200">
            <p className="font-serif italic font-medium text-lg text-stone-900 dark:text-stone-100">
              So if you decide to keep reading, I only ask one thing:
            </p>
            <ul className="space-y-2 font-mono text-sm pl-2">
              <li className="flex items-center space-x-2">
                <span className="text-stone-400">&bull;</span>
                <span>Be curious.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-stone-400">&bull;</span>
                <span>Question what I&apos;ve written.</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-stone-400">&bull;</span>
                <span>Question what you already believe.</span>
              </li>
            </ul>
          </div>

          <p>
            And if you leave with more questions than answers, then this page has done exactly what I hoped it would.
          </p>

          <p className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100 pt-4">
            Welcome to <em>Questions Without Answers</em>.
          </p>

          <div className="pt-8">
            <Link
              href="/essays"
              className="inline-flex items-center space-x-2 px-5 py-3 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-sans font-medium hover:bg-stone-700 dark:hover:bg-stone-300 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Begin Reading the Entries</span>
            </Link>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}
