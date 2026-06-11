export interface Language {
  name: string;
}
export interface Country {
  code: string;
  name: string;
  capital?: string ;
  emoji: string;
  continent: { code: string; name: string };
  currency: string[];
  languages: Language[];
}
