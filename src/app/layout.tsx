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
    default: 'Questions Without Answers — By Bipin Kuruvilla',
    template: '%s | Questions Without Answers',
  },
  description:
    'A private notebook by Bipin Kuruvilla, Computer Engineering student from Mumbai, exploring questions on morality, belief, solitude, and existence.',
  keywords: ['Philosophy', 'Notebook', 'Essays', 'Bipin Kuruvilla', 'Mumbai', 'Questions'],
  authors: [{ name: 'Bipin Kuruvilla' }],
  openGraph: {
    title: 'Questions Without Answers — By Bipin Kuruvilla',
    description: 'A private notebook exploring questions on morality, belief, solitude, and existence.',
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
      className={`dark ${newsreader.variable} ${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans min-h-screen flex flex-col bg-[#0c0d0e] text-zinc-100 antialiased selection:bg-zinc-800">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
