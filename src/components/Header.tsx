'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Search } from 'lucide-react';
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
    { label: 'Timeline', href: '/timeline' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <header className="w-full border-b border-zinc-300 dark:border-zinc-800 bg-white/95 dark:bg-zinc-950/90 backdrop-blur-md sticky top-0 z-40 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          {/* Logo / Notebook Title */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-lg sm:text-xl tracking-tight text-black dark:text-zinc-100 font-bold group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition">
              Questions Without Answers
            </span>
            <span className="text-[11px] font-mono text-zinc-700 dark:text-zinc-400 font-medium">
              By Bipin Kuruvilla
            </span>
          </Link>

          {/* Navigation & Utilities */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            <nav className="flex items-center space-x-3 sm:space-x-5 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-300">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`transition hover:text-black dark:hover:text-white font-sans ${
                      isActive
                        ? 'text-black dark:text-white font-bold underline underline-offset-8 decoration-zinc-900 dark:decoration-zinc-300'
                        : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center space-x-1 pl-2 sm:pl-4 border-l border-zinc-300 dark:border-zinc-800">
              {/* Search Toggle */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 rounded-md text-zinc-800 hover:text-black dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
                title="Search entries (Ctrl+K)"
                aria-label="Search entries"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-1.5 rounded-md text-zinc-800 hover:text-black dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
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
