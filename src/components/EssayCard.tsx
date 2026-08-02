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
    <article className="group relative border border-zinc-300 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-zinc-500 bg-white dark:bg-zinc-900/40 rounded-xl p-5 sm:p-7 transition-all duration-200 shadow-2xs hover:shadow-xs">
      
      {/* Top Header metadata */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-700 dark:text-zinc-400 mb-3 font-medium">
        <span className="flex items-center space-x-2">
          <span className="font-bold text-black dark:text-zinc-100">
            Entry {formattedIndex}
          </span>
          <span>/</span>
          <span>{totalEssays < 10 ? `0${totalEssays}` : totalEssays}</span>
        </span>
        
        <div className="flex items-center space-x-3">
          <span className="font-medium text-zinc-800 dark:text-zinc-300">{essay.date}</span>
          <span>&bull;</span>
          <span className="flex items-center gap-1 font-medium text-zinc-800 dark:text-zinc-300">
            <Clock className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-400" />
            {essay.readingTime}
          </span>
        </div>
      </div>

      {/* Title & Subtitle */}
      <Link href={`/essays/${essay.slug}`} className="block group-hover:opacity-95 transition">
        <h3 className="font-serif text-xl sm:text-2xl font-bold text-black dark:text-zinc-100 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 tracking-tight transition flex items-start justify-between gap-4">
          <span>{essay.title}</span>
          <ArrowUpRight className="w-5 h-5 text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0 mt-1" />
        </h3>

        {essay.subtitle && (
          <p className="font-serif italic text-base text-zinc-800 dark:text-zinc-300 mt-1 line-clamp-2 font-medium">
            {essay.subtitle}
          </p>
        )}
      </Link>

      {/* Excerpt */}
      <p className="text-sm text-zinc-900 dark:text-zinc-200 mt-3 leading-relaxed font-sans line-clamp-3">
        {essay.excerpt}
      </p>

      {/* Bottom Tags */}
      {essay.tags && essay.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mt-5 pt-3 border-t border-zinc-200 dark:border-zinc-800">
          <Tag className="w-3 h-3 text-zinc-600 dark:text-zinc-400" />
          {essay.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono text-zinc-800 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded font-medium border border-zinc-200 dark:border-zinc-700"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
