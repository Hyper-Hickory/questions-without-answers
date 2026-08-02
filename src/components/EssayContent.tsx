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
      className={`prose-essay ${fontFamilyClass} ${getFontSizeClass()} text-stone-800 dark:text-stone-200 transition-all duration-200 space-y-6 sm:space-y-8`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100 mt-10 mb-4 tracking-tight border-b border-stone-200/60 dark:border-stone-800 pb-2">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="font-serif text-xl sm:text-2xl font-medium text-stone-900 dark:text-stone-100 mt-8 mb-3 tracking-tight">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="font-serif text-lg sm:text-xl font-medium text-stone-900 dark:text-stone-100 mt-6 mb-2 tracking-tight">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="mb-6 leading-relaxed tracking-normal font-normal text-stone-800 dark:text-stone-200">
              {children}
            </p>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-8 pl-6 py-2 border-l-2 border-stone-400 dark:border-stone-500 font-serif italic text-stone-700 dark:text-stone-300 bg-stone-50/50 dark:bg-stone-900/30 rounded-r-lg">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="list-disc list-outside pl-6 mb-6 space-y-2 text-stone-800 dark:text-stone-200">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal list-outside pl-6 mb-6 space-y-2 text-stone-800 dark:text-stone-200">
              {children}
            </ol>
          ),
          li: ({ children }) => (
            <li className="pl-1">{children}</li>
          ),
          hr: () => (
            <div className="my-12 flex items-center justify-center space-x-3 text-stone-300 dark:text-stone-700">
              <span>&bull;</span>
              <span>&bull;</span>
              <span>&bull;</span>
            </div>
          ),
          code: ({ className, children }) => {
            const match = /language-(\w+)/.exec(className || '');
            return (
              <code className="bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-1.5 py-0.5 rounded text-sm font-mono border border-stone-200/60 dark:border-stone-700">
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-6 p-4 rounded-lg bg-stone-900 text-stone-100 font-mono text-sm overflow-x-auto border border-stone-800 shadow-sm">
              {children}
            </pre>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              className="text-stone-900 dark:text-stone-100 font-medium underline underline-offset-4 decoration-stone-400 hover:decoration-stone-900 dark:decoration-stone-600 dark:hover:decoration-stone-100 transition"
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}
