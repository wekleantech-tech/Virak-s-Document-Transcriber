export interface Language {
  id: string;
  name: string;
  nativeName: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface TranscriptionHistoryItem {
  id: number;
  fileName: string;
  text: string;
  date: string;
}
