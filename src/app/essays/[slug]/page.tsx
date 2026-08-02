import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import ReadingControls from '@/components/ReadingControls';
import EssayContent from '@/components/EssayContent';
import { getEssayBySlug, getAdjacentEssays, getAllEssays } from '@/lib/essays';
import { Clock, ArrowLeft, ArrowRight, Tag, Feather, UserCheck, HelpCircle } from 'lucide-react';
import type { Metadata } from 'next';

interface EssayPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const essays = getAllEssays();
  return essays.map((essay) => ({
    slug: essay.slug,
  }));
}

export async function generateMetadata({ params }: EssayPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const essay = getEssayBySlug(resolvedParams.slug);

  if (!essay) {
    return {
      title: 'Essay Not Found',
    };
  }

  return {
    title: essay.title,
    description: essay.subtitle || essay.excerpt,
    openGraph: {
      title: essay.title,
      description: essay.subtitle || essay.excerpt,
      type: 'article',
      publishedTime: essay.date,
    },
  };
}

export default async function EssayDetailPage({ params }: EssayPageProps) {
  const resolvedParams = await params;
  const essay = getEssayBySlug(resolvedParams.slug);
  const allEssays = getAllEssays();

  if (!essay) {
    notFound();
  }

  const { prev, next } = getAdjacentEssays(essay.slug);
  const formattedIndex = essay.order < 10 ? `0${essay.order}` : `${essay.order}`;
  const totalEssays = allEssays.length < 10 ? `0${allEssays.length}` : `${allEssays.length}`;

  return (
    <div className="min-h-screen flex flex-col justify-between relative">
      <ReadingProgressBar />
      <Header essays={allEssays} />

      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 w-full py-8 sm:py-12">
        {/* Top Back Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/essays"
            className="inline-flex items-center space-x-2 text-xs font-mono text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Notebook Index</span>
          </Link>

          <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
            Entry {formattedIndex} of {totalEssays}
          </span>
        </div>

        {/* Article Header */}
        <header className="mb-8 pb-6 border-b border-stone-200 dark:border-stone-800">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-stone-600 dark:text-stone-400 mb-3">
            <span className="bg-stone-100 dark:bg-stone-800 px-2.5 py-0.5 rounded text-stone-800 dark:text-stone-200 font-semibold">
              Entry {formattedIndex}
            </span>
            <span>&bull;</span>
            <span>By Bipin Kuruvilla</span>
            <span>&bull;</span>
            <time dateTime={essay.date}>{essay.date}</time>
            <span>&bull;</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-stone-400" />
              {essay.readingTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-100 leading-tight mb-3">
            {essay.title}
          </h1>

          {essay.subtitle && (
            <p className="font-serif italic text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed">
              {essay.subtitle}
            </p>
          )}

          {essay.tags && essay.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mt-4">
              <Tag className="w-3.5 h-3.5 text-stone-400" />
              {essay.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Reader Customization Controls */}
        <ReadingControls />

        {/* Essay Markdown Content Body */}
        <div className="py-4">
          <EssayContent content={essay.content} />
        </div>

        {/* Personal Reflection & End Metadata Block */}
        <div className="my-10 p-6 sm:p-7 rounded-xl bg-stone-50 dark:bg-stone-900/40 border border-stone-200 dark:border-stone-800 space-y-4">
          <div className="flex items-center justify-between border-b border-stone-200/80 dark:border-stone-800 pb-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
              <Feather className="w-3.5 h-3.5" />
              Entry Reflection &amp; Metadata
            </span>
            <span className="font-mono text-xs text-stone-500 dark:text-stone-400">
              Version 1.0
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
            <div className="space-y-1">
              <span className="text-stone-500 dark:text-stone-400 block">Written:</span>
              <span className="font-medium text-stone-900 dark:text-stone-100">{essay.date}</span>
            </div>

            <div className="space-y-1">
              <span className="text-stone-500 dark:text-stone-400 block">Author:</span>
              <span className="font-medium text-stone-900 dark:text-stone-100">Bipin Kuruvilla (Age {essay.age || 20})</span>
            </div>

            <div className="space-y-1">
              <span className="text-stone-500 dark:text-stone-400 block">Current Confidence:</span>
              <span className="font-medium text-stone-900 dark:text-stone-100">{essay.confidence || 'Evolving (35%)'}</span>
            </div>

            <div className="space-y-1">
              <span className="text-stone-500 dark:text-stone-400 block">Will Future Me Agree?:</span>
              <span className="font-medium text-stone-900 dark:text-stone-100 italic">{essay.willFutureMeAgree || "Probably not — and that's the point."}</span>
            </div>
          </div>
        </div>

        {/* Previous and Next Navigation */}
        <nav
          aria-label="Essay navigation"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-stone-200 dark:border-stone-800"
        >
          {/* Previous Essay */}
          {prev ? (
            <Link
              href={`/essays/${prev.slug}`}
              className="group p-4 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition flex flex-col justify-between space-y-2"
            >
              <div className="flex items-center space-x-2 text-xs font-mono text-stone-500 dark:text-stone-400">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition text-stone-700 dark:text-stone-300" />
                <span>Previous Entry (0{prev.order})</span>
              </div>
              <h4 className="font-serif text-base font-medium text-stone-900 dark:text-stone-100 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition line-clamp-2">
                {prev.title}
              </h4>
            </Link>
          ) : (
            <div className="p-4 rounded-xl border border-stone-100 dark:border-stone-900/40 opacity-40 flex flex-col justify-between space-y-2">
              <span className="text-xs font-mono text-stone-400">Previous Entry</span>
              <span className="font-serif text-xs italic text-stone-400">Beginning of Notebook</span>
            </div>
          )}

          {/* Next Essay */}
          {next ? (
            <Link
              href={`/essays/${next.slug}`}
              className="group p-4 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition flex flex-col justify-between space-y-2 sm:text-right"
            >
              <div className="flex items-center sm:justify-end space-x-2 text-xs font-mono text-stone-500 dark:text-stone-400">
                <span>Next Entry (0{next.order})</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition text-stone-700 dark:text-stone-300" />
              </div>
              <h4 className="font-serif text-base font-medium text-stone-900 dark:text-stone-100 group-hover:text-stone-700 dark:group-hover:text-stone-300 transition line-clamp-2">
                {next.title}
              </h4>
            </Link>
          ) : (
            <div className="p-4 rounded-xl border border-stone-100 dark:border-stone-900/40 opacity-40 flex flex-col justify-between space-y-2 sm:text-right">
              <span className="text-xs font-mono text-stone-400">Next Entry</span>
              <span className="font-serif text-xs italic text-stone-400">Latest Entry in Notebook</span>
            </div>
          )}
        </nav>
      </main>

      <Footer />
    </div>
  );
}
