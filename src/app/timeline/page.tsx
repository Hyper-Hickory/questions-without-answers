import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllEssays } from '@/lib/essays';
import { GitBranch, Clock, Calendar, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Notebook Timeline & Version History',
  description: 'A timeline tracking the evolution of Questions Without Answers across versions and age milestones.',
};

export default function TimelinePage() {
  const essays = getAllEssays();

  const versions = [
    {
      version: 'Version 1.0',
      status: 'Current Version',
      date: 'August 2026',
      age: 'Age 20',
      location: 'Mumbai, India',
      title: 'The Initial Inquiries',
      description:
        'Published 6 core questions exploring morality, belief systems, human behavior, systemic suffering, debates, and Jiddu Krishnamurti.',
      isCurrent: true,
      highlights: [
        'Question I: Is Anything Truly Right or Wrong?',
        'Question II: Why Do We Believe What We Believe?',
        'Question III: Understanding vs. Defending',
        'Question IV: Are We Actually Good People?',
        'Question V: The Point of Conversation',
        'Question VI: The End of Version 1',
      ],
    },
    {
      version: 'Version 1.1',
      status: 'Planned Reflection',
      date: 'Mid-2027',
      age: 'Age 21',
      location: 'Mumbai, India',
      title: 'Margin Notes & Re-reading',
      description:
        'Annotating Version 1.0 with margin notes. Adding commentary on which assumptions aged well and which began to fracture.',
      isCurrent: false,
      highlights: [
        'Adding inline margin notes to Version 1.0 entries',
        'Reviewing confidence scores on morality and goodness',
      ],
    },
    {
      version: 'Version 2.0',
      status: 'Future Milestone',
      date: '2028 - 2029',
      age: 'Age 22–23',
      location: 'Unwritten',
      title: 'Post-Graduation Reflections',
      description:
        'Re-evaluating all six questions after completing Computer Engineering, entering the industry, and encountering new environments.',
      isCurrent: false,
      highlights: [
        'Rewriting or challenging Version 1.0 conclusions',
        'Adding new questions on technology, human connection, and purpose',
      ],
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between">
      <Header essays={essays} />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 w-full py-10 sm:py-14">
        
        {/* Header */}
        <header className="mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
          <span className="text-xs font-mono text-stone-500 dark:text-stone-400 uppercase tracking-widest block mb-2">
            Evolution &amp; Version History
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-stone-900 dark:text-stone-100 tracking-tight mb-3">
            Notebook Timeline
          </h1>
          <p className="font-serif italic text-base sm:text-lg text-stone-600 dark:text-stone-400">
            This notebook is designed to change. Here is a record of where my thinking stands today and how it will evolve over time.
          </p>
        </header>

        {/* Timeline List */}
        <div className="relative border-l-2 border-stone-200 dark:border-stone-800 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12 my-8">
          {versions.map((v, idx) => (
            <div key={v.version} className="relative group">
              {/* Timeline Bullet */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  v.isCurrent
                    ? 'bg-stone-900 dark:bg-stone-100 border-stone-900 dark:border-stone-100'
                    : 'bg-white dark:bg-stone-950 border-stone-400 dark:border-stone-600'
                }`}
              >
                {v.isCurrent && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-stone-950" />
                )}
              </div>

              {/* Version Card */}
              <div className="p-6 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/40 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <span className="font-bold text-stone-900 dark:text-stone-100 text-sm">
                    {v.version}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] ${
                      v.isCurrent
                        ? 'bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-semibold'
                        : 'bg-stone-50 dark:bg-stone-900 text-stone-500'
                    }`}
                  >
                    {v.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {v.date}
                  </span>
                  <span>&bull;</span>
                  <span>{v.age}</span>
                  <span>&bull;</span>
                  <span>{v.location}</span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-stone-900 dark:text-stone-100">
                  {v.title}
                </h3>

                <p className="font-sans text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {v.description}
                </p>

                {v.highlights && (
                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800/60">
                    <ul className="space-y-1.5 font-mono text-xs text-stone-600 dark:text-stone-400">
                      {v.highlights.map((h) => (
                        <li key={h} className="flex items-center space-x-2">
                          <span className="text-stone-400">&bull;</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Back to Entries Button */}
        <div className="pt-6 text-center">
          <Link
            href="/essays"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 text-sm font-sans font-medium hover:bg-stone-700 dark:hover:bg-stone-300 transition"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Current Entries (Version 1.0)</span>
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
