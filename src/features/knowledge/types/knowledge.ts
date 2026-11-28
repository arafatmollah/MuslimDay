export type KnowledgeCategory =
  | 'aqeedah'
  | 'salah'
  | 'quran'
  | 'hadith'
  | 'fasting'
  | 'zakat'
  | 'seerah'
  | 'manners';

export interface KnowledgeArticle {
  id: string;
  titleBn: string;
  titleEn: string;
  category: KnowledgeCategory;
  categoryNameBn: string;
  readTimeMinutes: number;
  summaryBn: string;
  contentBn: string;
  references: string[];
  isFeatured?: boolean;
}
