export interface JournalEntry {
  id: string;
  date: string;
  title: string;
  content: string;
  gratitude?: string;
  mood?: string;
  tags?: string;
  createdAt: string;
  updatedAt: string;
}
