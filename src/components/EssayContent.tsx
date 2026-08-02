'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTheme } from './ThemeProvider';

interface EssayContentProps {
  content: string;
}

export default function EssayContent({ content }: EssayContentProps) {
  const { fontStyle, fontSize } = useTheme();

  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'sm':
        return 'text-base sm:text-lg leading-relaxed';
      case 'lg':
        return 'text-xl sm:text-2xl leading-relaxed';
      case 'xl':
        return 'text-2xl sm:text-3xl leading-relaxed';
      case 'base':
      default:
        return 'text-lg sm:text-xl leading-relaxed';
    }
  };

  const fontFamilyClass = fontStyle === 'serif' ? 'font-serif' : 'font-sans';

  return (
    <article
      className={`prose-essay ${fontFamilyClass} ${getFontSizeClass()} text-black dark:text-zinc-100 transition-all duration-200 space-y-6 sm:space-y-8`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-black dark:text-white mt-10 mb-4 tracking-tight border-b border-zinc-300 dark:border-zinc-800 pb-2">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-black dark:text-white mt-8 mb-3 tracking-tight">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="font-serif text-lg sm:text-xl font-bold text-black dark:text-white mt-6 mb-2 tracking-tight">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-6 leading-relaxed tracking-normal font-normal text-black dark:text-zinc-100">
              {children}
            </p>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-8 pl-6 py-3 border-l-3 border-black dark:border-zinc-400 font-serif italic text-black dark:text-zinc-100 bg-zinc-100/70 dark:bg-zinc-900/40 rounded-r-lg font-medium">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-outside pl-6 mb-6 space-y-2 text-black dark:text-zinc-100">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-outside pl-6 mb-6 space-y-2 text-black dark:text-zinc-100">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="pl-1 text-black dark:text-zinc-100">{children}</li>
          ),
          hr: () => (
            <div className="my-12 flex items-center justify-center space-x-3 text-zinc-400 dark:text-zinc-600">
              <span>&bull;</span>
              <span>&bull;</span>
              <span>&bull;</span>
            </div>
          ),
          code: ({ className, children }) => {
            return (
              <code className="bg-zinc-100 dark:bg-zinc-800 text-black dark:text-white px-1.5 py-0.5 rounded text-sm font-mono border border-zinc-300 dark:border-zinc-700 font-semibold">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-6 p-4 rounded-lg bg-zinc-950 text-white font-mono text-sm overflow-x-auto border border-zinc-800 shadow-xs">
              {children}
            </pre>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-black dark:text-white font-semibold underline underline-offset-4 decoration-zinc-900 hover:decoration-black dark:decoration-zinc-400 dark:hover:decoration-white transition"
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          ),
          strong: ({ children }) => (
            <strong className="font-bold text-black dark:text-white">
              {children}
            </strong>
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
