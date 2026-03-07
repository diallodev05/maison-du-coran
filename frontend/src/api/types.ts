/**
 * Types for Quran API (api.quran.com v4) responses.
 */

export interface QuranVerse {
  id: number;
  verse_number: number;
  verse_key: string;
  verse_index?: number;
  text_uthmani?: string;
  text_uthmani_simple?: string;
  juz_number: number;
  page_number: number;
  audio?: {
    url: string;
    segments?: [number, number, number, number][];
  };
  translations?: {
    id: number;
    resource_id: number;
    text: string;
    language_name?: string;
  }[];
  words?: QuranWord[];
}

export interface QuranWord {
  id: number;
  position: number;
  text: string;
  audio_url: string | null;
  translation?: { text: string; language_name: string };
  transliteration?: { text: string | null; language_name: string };
  char_type_name: string;
}

export interface VersesResponse {
  verses: QuranVerse[];
  pagination: {
    per_page: number;
    current_page: number;
    next_page: number | null;
    total_pages: number;
    total_records: number;
  };
}

export interface Recitation {
  id: number;
  reciter_name: string;
  style: string;
  translated_name?: { name: string; language_name: string };
}
