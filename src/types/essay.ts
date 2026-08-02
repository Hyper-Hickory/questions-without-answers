export interface EssayMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readingTime: string;
  order: number;
  tags: string[];
  excerpt: string;
  confidence?: string;
  willFutureMeAgree?: string;
  author?: string;
  age?: number;
}

export interface Essay extends EssayMeta {
  content: string;
}
