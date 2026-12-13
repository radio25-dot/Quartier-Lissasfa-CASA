export type MapCategory = 'Tous' | 'Patrimoine' | 'Vie Locale' | 'Urbanisme' | 'Culture';

export type BlogCategory =
  | 'Tous'
  | 'Histoire'
  | 'Patrimoine'
  | 'Culture & Société'
  | 'Chronique Radio';

export interface TimelineChapter {
  index: string;
  period: string;
  title: string;
  subtitle: string;
  narrative: string;
  keyFact: string;
  locationRef: string;
}

export interface HeritagePlace {
  id: string;
  accessionCode: string;
  name: string;
  category: Exclude<MapCategory, 'Tous'>;
  era: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapPos: {
    x: number;
    y: number;
  };
  summary: string;
  historicalStory: string;
  culturalSignificance: string;
  visitorTip: string;
  image?: string;
  imageCaption?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  marginNote?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  accessionCode: string;
  category: Exclude<BlogCategory, 'Tous'>;
  title: string;
  subtitle: string;
  excerpt: string;
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  radioDuration: string;
  author: string;
  authorRole: string;
  coverImage?: string;
  coverCaption?: string;
  pullQuote: string;
  sections: ArticleSection[];
  seoKeywords: string[];
  isUserCreated?: boolean;
}
