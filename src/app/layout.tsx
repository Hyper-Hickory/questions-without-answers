import type { Metadata } from 'next';
import { Newsreader, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Questions Without Answers — A Private Notebook',
    template: '%s | Questions Without Answers',
  },
  description:
    'A private philosophical notebook exploring existence, solitude, language, time, and the beauty of unresolved inquiries.',
  keywords: ['Philosophy', 'Notebook', 'Essays', 'Solitude', 'Existence', 'Meditation'],
  authors: [{ name: 'Anonymous Thinker' }],
  openGraph: {
    title: 'Questions Without Answers',
    description: 'A private philosophical notebook exploring existence, solitude, and unresolved inquiries.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="font-sans min-h-screen flex flex-col bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 antialiased selection:bg-stone-200 dark:selection:bg-stone-800">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
