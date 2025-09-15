export interface Language {
  id: string;
  name: string;
  nativeName: string;
}

export type Status = 'idle' | 'loading' | 'success' | 'error';
