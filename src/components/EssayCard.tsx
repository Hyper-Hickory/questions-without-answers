import React from 'react';
import Link from 'next/link';
import { Clock, ArrowUpRight, Tag } from 'lucide-react';
import { EssayMeta } from '@/types/essay';

interface EssayCardProps {
  essay: EssayMeta;
  totalEssays?: number;
}

export default function EssayCard({ essay, totalEssays = 6 }: EssayCardProps) {
  const formattedIndex = essay.order < 10 ? `0${essay.order}` : `${essay.order}`;

  return (
    <article className="group relative border border-stone-200/80 dark:border-stone-800/80 hover:border-stone-400 dark:hover:border-stone-600 bg-white dark:bg-stone-900/40 rounded-xl p-6 sm:p-8 transition-all duration-300 shadow-xs hover:shadow-md">
      
      {/* Top Header metadata */}
      <div className="flex items-center justify-between text-xs font-mono text-stone-400 dark:text-stone-500 mb-4">
        <span className="flex items-center space-x-2">
          <span className="font-semibold text-stone-700 dark:text-stone-300">
            Essay {formattedIndex}
          </span>
          <span>/</span>
          <span>{totalEssays < 10 ? `0${totalEssays}` : totalEssays}</span>
        </span>
        
        <div className="flex items-center space-x-3">
          <span>{essay.date}</span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {essay.readingTime}
          </span>
        </div>
      </div>

      {/* Title & Subtitle */}
      <Link href={`/essays/${essay.slug}`} className="block group-hover:opacity-95 transition">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-stone-900 dark:text-stone-100 group-hover:text-stone-700 dark:group-hover:text-stone-200 tracking-tight transition flex items-start justify-between gap-4">
          <span>{essay.title}</span>
          <ArrowUpRight className="w-5 h-5 text-stone-300 dark:text-stone-600 group-hover:text-stone-900 dark:group-hover:text-stone-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0 mt-1" />
        </h3>

        {essay.subtitle && (
          <p className="font-serif italic text-base text-stone-600 dark:text-stone-400 mt-1.5 line-clamp-2">
            {essay.subtitle}
          </p>
        )}
      </Link>

      {/* Excerpt */}
      <p className="text-sm text-stone-600 dark:text-stone-400 mt-4 leading-relaxed font-sans line-clamp-3">
        {essay.excerpt}
      </p>

      {/* Bottom Tags */}
      {essay.tags && essay.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-6 pt-4 border-t border-stone-100 dark:border-stone-800/60">
          <Tag className="w-3 h-3 text-stone-400" />
          {essay.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/80 px-2 py-0.5 rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
