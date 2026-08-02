import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllEssays } from '@/lib/essays';
import { BookOpen, MapPin, GraduationCap, Clock } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'About Bipin & Questions Without Answers',
  description: 'Hi, I am Bipin, a Computer Engineering student from Mumbai. This is my personal notebook.',
};

export default function AboutPage() {
  const essays = getAllEssays();

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 w-full py-10 sm:py-14">
        
        {/* Author Header */}
        <header className="mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center space-x-3 text-xs font-mono text-stone-500 dark:text-stone-400 mb-3">
            <span className="flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5" />
              Computer Engineering
            </span>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              Mumbai, India
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight mb-2">
            About Bipin
          </h1>
          <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
            Author &bull; Version 1.0 &bull; Written at age 20
          </p>
        </header>

        {/* Bipin's Personal Introduction */}
        <article className="prose-essay font-serif text-lg sm:text-xl text-stone-900 dark:text-stone-100 leading-relaxed space-y-6">
          <p className="font-medium text-2xl text-stone-900 dark:text-stone-100">
            Hi. I&apos;m Bipin.
          </p>

          <p>
            I&apos;m a Computer Engineering student from Mumbai.
          </p>

          <p>
            Most people keep journals about what happened during their day. I somehow ended up keeping one about the questions that refuse to leave my mind.
          </p>

          <p>
            This website isn&apos;t here because I think I&apos;ve figured anything out. It&apos;s here because writing helps me understand what I think.
          </p>

          <p>
            Some ideas will probably stay. Others I hope I&apos;ll completely disagree with in a few years.
          </p>

          <p>
            If that happens, this website has done exactly what I wanted it to do.
          </p>

          <p className="font-semibold text-stone-900 dark:text-stone-100 pt-2">
            Welcome.
          </p>

          <div className="w-full h-[1px] bg-stone-200 dark:bg-stone-800 my-8" />

          <h2 className="font-serif text-2xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight pt-2">
            A Small Disclaimer.
          </h2>

          <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200">
            If you&apos;ve made it here, there&apos;s a good chance you came from my Instagram bio.
          </p>

          <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200">
            This isn&apos;t a blog, a self-help page, or an attempt to convince anyone of anything. It&apos;s simply a place where I write down questions that refuse to leave my mind.
          </p>

          <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200">
            Some of these thoughts came from books. Some from random late-night overthinking. Many came from conversations with close friends like <strong className="font-mono text-sm text-stone-900 dark:text-stone-100">#jedop</strong> and <strong className="font-mono text-sm text-stone-900 dark:text-stone-100">#royalrubalcava</strong>, who unknowingly challenged the way I looked at the world.
          </p>

          <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200">
            Everything written here reflects where my thinking stands <strong>at the time of writing</strong>. Nothing is meant to be absolute. In fact, I hope future versions of myself disagree with some of these pages, because changing your mind after honestly questioning yourself is a sign that you&apos;ve learned something.
          </p>

          <div className="my-6 p-6 rounded-xl bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 space-y-3 font-sans text-base">
            <p className="font-serif italic font-medium text-lg text-stone-900 dark:text-stone-100">
              So if you decide to keep reading, I only ask one thing:
            </p>
            <ul className="space-y-2 font-mono text-sm text-stone-800 dark:text-stone-200 pl-2">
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

          <p className="text-base sm:text-lg text-stone-800 dark:text-stone-200">
            And if you leave with more questions than answers, then this page has done exactly what I hoped it would.
          </p>

          <div className="pt-6">
            <Link
              href="/essays"
              className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-sans font-medium hover:bg-stone-700 dark:hover:bg-stone-300 transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Journal Entries</span>
            </Link>
          </div>

        </article>
      </main>

      <Footer />
    </div>
  );
}
