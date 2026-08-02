import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Essay, EssayMeta } from '@/types/essay';

const essaysDirectory = path.join(process.cwd(), 'content/essays');

export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

export function getAllEssays(): EssayMeta[] {
  if (!fs.existsSync(essaysDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(essaysDirectory);
  const allEssaysData = fileNames
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '').replace(/^\d+-/, '');
      const fullPath = path.join(essaysDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      const { data, content } = matter(fileContents);
      const readingTime = calculateReadingTime(content);

      return {
        slug,
        title: data.title || 'Untitled',
        subtitle: data.subtitle || '',
        date: data.date || '',
        order: Number(data.order) || 99,
        tags: data.tags || [],
        excerpt: data.excerpt || content.slice(0, 160) + '...',
        readingTime,
        author: data.author || 'Bipin Kuruvilla',
        age: Number(data.age) || 20,
        confidence: data.confidence || 'Evolving (30%)',
        willFutureMeAgree: data.willFutureMeAgree || "Probably not — and that's the point.",
      } as EssayMeta;
    });

  return allEssaysData.sort((a, b) => a.order - b.order);
}

export function getEssayBySlug(slug: string): Essay | null {
  if (!fs.existsSync(essaysDirectory)) {
    return null;
  }

  const fileNames = fs.readdirSync(essaysDirectory);
  const matchingFile = fileNames.find((fileName) => {
    const fileSlug = fileName.replace(/\.md$/, '').replace(/^\d+-/, '');
    return fileSlug === slug || fileName.replace(/\.md$/, '') === slug;
  });

  if (!matchingFile) {
    return null;
  }

  const fullPath = path.join(essaysDirectory, matchingFile);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const readingTime = calculateReadingTime(content);

  const cleanSlug = matchingFile.replace(/\.md$/, '').replace(/^\d+-/, '');

  return {
    slug: cleanSlug,
    title: data.title || 'Untitled',
    subtitle: data.subtitle || '',
    date: data.date || '',
    order: Number(data.order) || 99,
    tags: data.tags || [],
    excerpt: data.excerpt || content.slice(0, 160) + '...',
    readingTime,
    author: data.author || 'Bipin Kuruvilla',
    age: Number(data.age) || 20,
    confidence: data.confidence || 'Evolving (30%)',
    willFutureMeAgree: data.willFutureMeAgree || "Probably not — and that's the point.",
    content,
  };
}

export function getAdjacentEssays(currentSlug: string): {
  prev: EssayMeta | null;
  next: EssayMeta | null;
} {
  const essays = getAllEssays();
  const index = essays.findIndex((e) => e.slug === currentSlug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  const prev = index > 0 ? essays[index - 1] : null;
  const next = index < essays.length - 1 ? essays[index + 1] : null;

  return { prev, next };
}
