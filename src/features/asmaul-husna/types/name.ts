export interface AllahName {
  id: number;
  arabic: string;
  transliterationEn: string;
  transliterationBn: string;
  meaningEn: string;
  meaningBn: string;
  explanationBn: string;
  audioUrl?: string;
}

export interface NamesProgress {
  total: number;
  memorized: number;
  percentage: number;
}
