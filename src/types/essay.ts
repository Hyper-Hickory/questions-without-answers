export interface EssayMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  readingTime: string;
  order: number;
  tags: string[];
  excerpt: string;
}

export interface Essay extends EssayMeta {
  content: string;
}
