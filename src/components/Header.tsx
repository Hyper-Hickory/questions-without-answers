'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Search, BookOpen, User, Feather } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import SearchModal from './SearchModal';
import { EssayMeta } from '@/types/essay';

interface HeaderProps {
  essays?: EssayMeta[];
}

export default function Header({ essays = [] }: HeaderProps) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navItems = [
    { label: 'Notebook', href: '/' },
    { label: 'Essays', href: '/essays' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <header className="w-full border-b border-stone-100 dark:border-stone-800/80 bg-white/80 dark:bg-stone-950/80 backdrop-blur-md sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo / Notebook Title */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-xl sm:text-2xl tracking-tight text-stone-900 dark:text-stone-100 font-semibold group-hover:text-stone-600 dark:group-hover:text-stone-300 transition">
              Questions Without Answers
            </span>
            <span className="text-[11px] font-serif italic text-stone-400 dark:text-stone-500 hidden sm:inline-block">
              A private notebook on existence, solitude & time
            </span>
          </Link>

          {/* Navigation & Utilities */}
          <div className="flex items-center space-x-6">
            <nav className="flex items-center space-x-5 text-sm font-medium text-stone-600 dark:text-stone-400">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition hover:text-stone-900 dark:hover:text-stone-100 font-sans ${
                      isActive
                        ? 'text-stone-900 dark:text-stone-100 font-semibold underline underline-offset-8 decoration-stone-400 dark:decoration-stone-600'
                        : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center space-x-2 pl-3 border-l border-stone-200 dark:border-stone-800">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
                title="Search notebook (Ctrl+K)"
                aria-label="Search notebook"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800 transition"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle dark mode"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        essays={essays}
      />
    </>
  );
}
